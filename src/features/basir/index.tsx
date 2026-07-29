'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { AnimatePresence } from 'framer-motion';
import { Send, Trash2 } from 'lucide-react';
import { toast } from 'sonner';
import { Textarea } from '@/shared/ui/textarea';
import { Button } from '@/shared/ui/button';
import { SectionHeader } from '@/shared/ui/section-header';
import { SECTIONS } from '@/shared/lib/sections-data';
import type { ChatMessage, BasirChatResponse } from './_types/basir.types';
import { QUICK_PROMPTS } from './_constants/basir.constants';
import { makeId, loadHistory, saveHistory } from './_lib/basir-helpers';
import { BasirAvatar } from './_components/basir-avatar';
import { TypingIndicator } from './_components/typing-indicator';
import { MessageBubble } from './_components/message-bubble';
import { EmptyState } from './_components/empty-state';

const basirSection = SECTIONS.find((s) => s.id === 'basir')!;

export function BasirSection() {
  const [messages, setMessages] = useState<ChatMessage[]>(() => loadHistory());
  const [input, setInput] = useState('');
  const [isLoading, setIsLoading] = useState(false);

  const scrollRef = useRef<HTMLDivElement>(null);
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  /* ---- persist to localStorage ---- */
  useEffect(() => {
    saveHistory(messages);
  }, [messages]);

  /* ---- auto-scroll to bottom ---- */
  const scrollToBottom = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' });
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isLoading, scrollToBottom]);

  /* ---- cleanup abort controller on unmount ---- */
  useEffect(() => {
    return () => { abortRef.current?.abort(); };
  }, []);

  /* ---- send a message ---- */
  const sendMessage = useCallback(
    async (raw: string) => {
      const text = raw.trim();
      if (!text || isLoading) return;

      const userMsg: ChatMessage = {
        role: 'user',
        content: text,
        id: makeId(),
      };

      const nextMessages = [...messages, userMsg];
      setMessages((prev) => [...prev, userMsg]);
      setInput('');
      setIsLoading(true);

      // Reset textarea height
      if (textareaRef.current) {
        textareaRef.current.style.height = 'auto';
      }

      try {
        abortRef.current?.abort();
        const controller = new AbortController();
        abortRef.current = controller;

        const historyPayload = nextMessages
          .slice(-20)
          .map((m) => ({ role: m.role, content: m.content }));

        const res = await fetch('/api/basir/chat', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ message: text, history: historyPayload }),
          signal: controller.signal,
        });

        const data = (await res.json()) as BasirChatResponse;

        if (!res.ok || !data.response) {
          const errMsg =
            data.error ||
            'تعذّر الاتصال ببصير في هذه اللحظة، حاول مرة أخرى بعد لحظات.';
          throw new Error(errMsg);
        }

        const aiMsg: ChatMessage = {
          role: 'assistant',
          content: data.response,
          id: makeId(),
        };

        setMessages((prev) => [...prev, aiMsg]);
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') return;
        const msg =
          err instanceof Error
            ? err.message
            : 'حدث خطأ غير متوقع أثناء الاتصال ببصير.';
        toast.error(msg);
      } finally {
        setIsLoading(false);
        // Refocus input
        if (textareaRef.current) {
          textareaRef.current.focus();
        }
      }
    },
    [isLoading, messages]
  );

  /* ---- keyboard handler ---- */
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      void sendMessage(input);
    }
  };

  /* ---- quick prompt click ---- */
  const handleQuickPrompt = (prompt: string) => {
    void sendMessage(prompt);
  };

  /* ---- clear chat ---- */
  const handleClear = () => {
    if (messages.length === 0) {
      toast.info('المحادثة فارغة بالفعل');
      return;
    }
    setMessages([]);
    saveHistory([]);
    toast.success('تم مسح المحادثة');
  };

  /* ---- auto-grow textarea ---- */
  const handleInputChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    const el = e.target;
    el.style.height = 'auto';
    el.style.height = `${Math.min(el.scrollHeight, 160)}px`;
  };

  return (
    <div className="relative" >
      <SectionHeader section={basirSection}>
        <div className="w-full max-w-3xl mx-auto mt-10">
          {/* Chat container */}
          <div className="glass-card glow-border relative overflow-hidden">
            {/* Top bar: title + clear */}
            <div className="flex items-center justify-between gap-3 px-4 sm:px-6 py-3 border-b border-white/5 bg-white/[0.02]">
              <div className="flex items-center gap-3">
                <BasirAvatar size={36} />
                <div>
                  <p className="text-sm font-semibold text-gold leading-tight">
                    بصير
                  </p>
                  <p className="text-[11px] text-gray-400 leading-tight">
                    {isLoading ? 'يكتب الآن...' : 'مرشدٌ روحيٌّ رقميٌّ'}
                  </p>
                </div>
              </div>

              <Button
                variant="ghost"
                size="sm"
                onClick={handleClear}
                disabled={isLoading || messages.length === 0}
                className="text-gray-400 hover:text-red-300 hover:bg-red-500/10 gap-1.5 text-xs"
                aria-label="مسح المحادثة"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span className="hidden sm:inline">مسح المحادثة</span>
              </Button>
            </div>

            {/* Messages area */}
            <div
              ref={scrollRef}
              className="max-h-[60vh] overflow-y-auto px-4 sm:px-6 py-5 space-y-5"
              aria-live="polite"
              role="log"
              style={{
                scrollbarWidth: 'thin',
                scrollbarColor: 'rgba(139, 92, 246, 0.5) rgba(255, 255, 255, 0.03)',
              }}
            >
              {messages.length === 0 && !isLoading ? (
                <EmptyState onPick={handleQuickPrompt} />
              ) : (
                <AnimatePresence initial={false}>
                  {messages.map((m) => (
                    <MessageBubble key={m.id} message={m} />
                  ))}
                  {isLoading && <TypingIndicator />}
                </AnimatePresence>
              )}
            </div>

            {/* Quick prompts (only when there are messages, since empty state has its own) */}
            {messages.length > 0 && (
              <div className="px-4 sm:px-6 pt-2 pb-1 border-t border-white/5 bg-white/[0.02]">
                <div className="flex flex-wrap gap-1.5 py-2 max-h-24 overflow-y-auto">
                  {QUICK_PROMPTS.map((prompt) => (
                    <button
                      key={prompt}
                      onClick={() => handleQuickPrompt(prompt)}
                      disabled={isLoading}
                      className="tag-chip disabled:opacity-40 disabled:cursor-not-allowed hover:text-amber-200 hover:border-amber-400/30 text-[11px]"
                    >
                      {prompt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input area */}
            <div className="px-4 sm:px-6 py-4 border-t border-white/5 bg-white/[0.02]">
              <div className="flex items-end gap-2 sm:gap-3">
                <Textarea
                  ref={textareaRef}
                  value={input}
                  onChange={handleInputChange}
                  onKeyDown={handleKeyDown}
                  placeholder="اكتب لبصير... (Enter للإرسال، Shift+Enter لسطر جديد)"
                  rows={1}
                  disabled={isLoading}
                  className="min-h-[48px] max-h-[160px] resize-none bg-white/[0.04] border-white/10 text-white placeholder:text-gray-500 focus-visible:border-amber-400/40 focus-visible:ring-amber-400/20 rounded-xl text-sm sm:text-[15px] leading-relaxed"
                  aria-label="رسالة إلى بصير"
                />
                <Button
                  onClick={() => void sendMessage(input)}
                  disabled={isLoading || input.trim().length === 0}
                  className="btn-gradient-gold shrink-0 rounded-xl h-12 px-4 sm:px-5 gap-1.5 font-semibold"
                  aria-label="إرسال"
                >
                  <Send className="w-4 h-4 rtl:-scale-x-100" />
                  <span className="hidden sm:inline">أرسل</span>
                </Button>
              </div>

              <p className="text-[10px] text-gray-500 mt-2 text-center sm:text-start">
                بصير مرشدٌ للتأمل والانعكاس الداخلي، وليس بديلاً عن استشارةٍ
                متخصصةٍ عند الحاجة.
              </p>
            </div>
          </div>
        </div>
      </SectionHeader>
    </div>
  );
}

