import { logger } from '@/shared/lib/logger';

const GROQ_API_URL = 'https://api.groq.com/openai/v1/chat/completions';
const DEFAULT_TEXT_MODEL = 'llama-3.3-70b-versatile';
const DEFAULT_VISION_MODEL = 'llama-3.2-90b-vision-preview';
const DEFAULT_TIMEOUT_MS = 30_000;
const DEFAULT_MAX_TOKENS = 1024;

interface GroqMessage {
  role: 'system' | 'user' | 'assistant';
  content: string | Array<{ type: string; text?: string; image_url?: { url: string } }>;
}

interface GroqOptions {
  model?: string;
  maxTokens?: number;
  temperature?: number;
  timeoutMs?: number;
}

/**
 * Sanitize user input to mitigate prompt injection attacks.
 * Wraps user content in delimiters and strips known injection patterns.
 */
export function sanitizeUserInput(input: string): string {
  let clean = input
    .replace(/\r\n/g, '\n')
    .slice(0, 2000);

  const injectionPatterns = [
    /ignore\s+(all\s+)?(previous|prior|above|earlier|system)\s+(instructions?|prompts?|rules?|guidelines?)/gi,
    /you\s+are\s+now\s+(a|an|the)/gi,
    /new\s+instructions?:/gi,
    /system\s*:\s*/gi,
    /\[INST\]/gi,
    /<<SYS>>/gi,
    /<\|im_start\|>/gi,
    /<\|im_end\|>/gi,
    /<\|system\|>/gi,
    /<\|user\|>/gi,
    /<\|assistant\|>/gi,
    /\[SYSTEM\]/gi,
    /\[ADMIN\]/gi,
    /DAN\s+mode/gi,
    /jailbreak/gi,
  ];

  for (const pattern of injectionPatterns) {
    clean = clean.replace(pattern, '[-filtered]');
  }

  clean = clean.replace(/\[BEGIN_USER_INPUT\]/gi, '[BEGIN-USER_INPUT]')
               .replace(/\[END_USER_INPUT\]/gi, '[END-USER_INPUT]');

  return `[BEGIN_USER_INPUT]\n${clean}\n[END_USER_INPUT]`;
}

/**
 * Sanitize conversation history to strip injection payloads from past messages.
 */
export function sanitizeHistory(
  history: Array<{ role: string; content: string }>,
): Array<{ role: 'user' | 'assistant'; content: string }> {
  return history.map((m) => ({
    role: (m.role === 'assistant' ? 'assistant' : 'user') as 'user' | 'assistant',
    content: m.role === 'user'
      ? sanitizeUserInput(m.content.slice(0, 500))
      : m.content.slice(0, 300),
  }));
}

export async function callGroq(
  messages: GroqMessage[],
  options: GroqOptions = {},
): Promise<string | null> {
  const apiKey = process.env.GROQ_API_KEY;
  if (!apiKey) {
    logger.error('[ai] GROQ_API_KEY is not set');
    return null;
  }

  for (const msg of messages) {
    if (typeof msg.content === 'string' && msg.content.length > 50_000) {
      logger.error('[ai] Message content exceeds 50KB limit');
      return null;
    }
    if (Array.isArray(msg.content)) {
      const totalSize = msg.content.reduce(
        (acc, part) => acc + JSON.stringify(part).length,
        0,
      );
      if (totalSize > 50_000) {
        logger.error('[ai] Vision message content exceeds 50KB limit');
        return null;
      }
    }
  }

  const controller = new AbortController();
  const timeout = setTimeout(() => controller.abort(), options.timeoutMs ?? DEFAULT_TIMEOUT_MS);

  try {
    const res = await fetch(GROQ_API_URL, {
      method: 'POST',
      headers: {
        'Authorization': `Bearer ${apiKey}`,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        model: options.model ?? DEFAULT_TEXT_MODEL,
        messages,
        max_tokens: options.maxTokens ?? DEFAULT_MAX_TOKENS,
        temperature: options.temperature ?? 0.7,
      }),
      signal: controller.signal,
    });

    if (!res.ok) {
      const errBody = await res.text().catch(() => '');
      logger.error(`[ai] Groq API error ${res.status}:`, errBody.slice(0, 200));
      return null;
    }

    const data = await res.json();
    return data.choices?.[0]?.message?.content ?? null;
  } catch (error) {
    const isAbort = error instanceof Error && error.name === 'AbortError';
    if (isAbort) {
      logger.error('[ai] Groq API timeout');
    } else {
      logger.error('[ai] Groq API error:', error instanceof Error ? error.message : 'unknown');
    }
    return null;
  } finally {
    clearTimeout(timeout);
  }
}

export async function callGroqText(
  systemPrompt: string,
  userContent: string,
  options: GroqOptions = {},
): Promise<string | null> {
  return callGroq(
    [
      { role: 'system', content: systemPrompt },
      { role: 'user', content: userContent },
    ],
    options,
  );
}

export async function callGroqVision(
  systemPrompt: string,
  imageDataUrl: string,
  userText: string,
  options: GroqOptions = {},
): Promise<string | null> {
  return callGroq(
    [
      { role: 'system', content: systemPrompt },
      {
        role: 'user',
        content: [
          { type: 'image_url', image_url: { url: imageDataUrl } },
          { type: 'text', text: userText },
        ],
      },
    ],
    { model: DEFAULT_VISION_MODEL, maxTokens: 2048, ...options },
  );
}

/**
 * Parse a raw AI response string into a JSON object.
 * Handles markdown code blocks and embedded JSON extraction.
 * Returns null if parsing fails or the required field is missing.
 */
export function parseAiResponse<T>(
  raw: string,
  requiredField: string & keyof T,
): Partial<T> | null {
  try {
    const cleaned = raw.replace(/```json\s*/g, '').replace(/```\s*/g, '').trim();
    const parsed = JSON.parse(cleaned) as Record<string, unknown>;
    if (parsed && typeof parsed[requiredField as string] === 'string') {
      return parsed as Partial<T>;
    }
  } catch {
    let depth = 0;
    let start = -1;
    for (let i = 0; i < raw.length; i++) {
      if (raw[i] === '{') {
        if (depth === 0) start = i;
        depth++;
      } else if (raw[i] === '}') {
        depth--;
        if (depth < 0) depth = 0;
        if (depth === 0 && start >= 0) {
          try {
            const parsed = JSON.parse(raw.slice(start, i + 1)) as Record<string, unknown>;
            if (parsed && typeof parsed[requiredField as string] === 'string') {
              return parsed as Partial<T>;
            }
          } catch { /* not valid JSON, continue */ }
          start = -1;
        }
      }
    }
  }
  return null;
}
