import type { ChatMessage } from '../_types/basir.types';
import { STORAGE_KEY, MAX_HISTORY } from '../_constants/basir.constants';

export function makeId(): string {
  if (typeof crypto !== 'undefined' && 'randomUUID' in crypto) {
    return crypto.randomUUID();
  }
  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

export function loadHistory(): ChatMessage[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed
      .filter(
        (m) =>
          m &&
          (m.role === 'user' || m.role === 'assistant') &&
          typeof m.content === 'string'
      )
      .slice(-MAX_HISTORY)
      .map((m: ChatMessage) => ({
        role: m.role,
        content: m.content,
        id: typeof m.id === 'string' ? m.id : makeId(),
      }));
  } catch {
    return [];
  }
}

export function saveHistory(messages: ChatMessage[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify(messages.slice(-MAX_HISTORY))
    );
  } catch {
    /* storage might be full / disabled — fail silently */
  }
}
