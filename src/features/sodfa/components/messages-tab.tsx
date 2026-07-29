'use client';

import * as React from 'react';
import {
  Mail,
  MessageCircle,
  Phone,
  Send,
  Loader2,
} from 'lucide-react';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Avatar, AvatarImage, AvatarFallback } from '@/shared/ui/avatar';
import { toast } from 'sonner';
import { get, post } from '../lib/api';
import type { ConversationData, MessageData } from '../types';

export function MessagesTab({
  onStartCall,
  currentUserId,
}: {
  onStartCall: (conversationId: string, otherUserName: string) => void;
  currentUserId: string;
}) {
  const [conversations, setConversations] = React.useState<ConversationData[]>([]);
  const [activeConv, setActiveConv] = React.useState<string | null>(null);
  const [messages, setMessages] = React.useState<MessageData[]>([]);
  const [newMessage, setNewMessage] = React.useState('');
  const [loading, setLoading] = React.useState(true);
  const [sending, setSending] = React.useState(false);
  const messagesEndRef = React.useRef<HTMLDivElement>(null);
  const activeConvRef = React.useRef<string | null>(null);
  const [convUsers, setConvUsers] = React.useState<Record<string, { name: string; avatar: string }>>({});

  const fetchConversations = React.useCallback(async (signal?: AbortSignal) => {
    const { data } = await get<{ success: boolean; conversations: ConversationData[] }>('/api/sodfa/conversations', signal);
    if (data?.conversations) {
      setConversations(data.conversations);
      const userMap: Record<string, { name: string; avatar: string }> = {};
      data.conversations.forEach((c) => {
        userMap[c.id] = { name: c.otherUserName, avatar: c.otherUserAvatar };
      });
      setConvUsers((prev) => ({ ...prev, ...userMap }));
    }
  }, []);

  const fetchMessages = React.useCallback(async (convId: string, signal?: AbortSignal) => {
    const { data } = await get<{ success: boolean; messages: MessageData[] }>(`/api/sodfa/messages?conversationId=${convId}`, signal);
    if (data?.messages) {
      if (activeConvRef.current === convId) {
        setMessages([...data.messages].reverse());
      }
    }
  }, []);

  React.useEffect(() => {
    activeConvRef.current = activeConv;
  }, [activeConv]);

  React.useEffect(() => {
    const controller = new AbortController();
    fetchConversations(controller.signal).finally(() => {
      setLoading(false);
    });
    return () => {
      controller.abort();
    };
  }, [fetchConversations]);

  const fetchingRef = React.useRef(false);

  React.useEffect(() => {
    if (activeConv) {
      const controller = new AbortController();
      let interval: ReturnType<typeof setInterval> | null = null;
      const poll = async () => {
        if (fetchingRef.current) return;
        fetchingRef.current = true;
        try {
          await fetchMessages(activeConv, controller.signal);
        } finally {
          fetchingRef.current = false;
        }
      };
      const start = () => {
        if (interval) return;
        poll();
        interval = setInterval(poll, 5000);
      };
      const stop = () => {
        if (interval) { clearInterval(interval); interval = null; }
      };
      if (document.visibilityState === 'visible') start();
      const onVisibility = () => { if (document.visibilityState === 'visible') start(); else stop(); };
      document.addEventListener('visibilitychange', onVisibility);
      return () => {
        stop();
        controller.abort();
        document.removeEventListener('visibilitychange', onVisibility);
        fetchingRef.current = false;
      };
    }
    setMessages([]);
    return undefined;
  }, [activeConv, fetchMessages]);

  React.useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages]);

  const sendMessage = async () => {
    if (!newMessage.trim() || !activeConv || sending) return;
    const content = newMessage.trim();
    setSending(true);
    setNewMessage('');
    const { error } = await post('/api/sodfa/messages', { conversationId: activeConv, content });
    setSending(false);
    if (error) { toast.error(error); setNewMessage(content); return; }
    fetchMessages(activeConv);
    fetchConversations();
  };

  return (
    <div className="flex flex-col md:flex-row rtl:flex-row-reverse gap-4 h-[600px]">
      <div className="w-full md:w-[300px] shrink-0 glass-card overflow-hidden flex flex-col">
        <div className="p-3 border-b border-white/10">
          <h3 className="text-sm font-bold text-pink-300 flex items-center gap-2">
            <MessageCircle className="w-4 h-4" /> المحادثات
          </h3>
        </div>
        <div className="flex-1 overflow-y-auto">
          {loading ? (
            <div className="p-4 text-center text-gray-400">
              <Loader2 className="w-5 h-5 mx-auto animate-spin" />
            </div>
          ) : conversations.length === 0 ? (
            <div className="p-4 text-center text-gray-400 text-sm">لا توجد محادثات بعد</div>
          ) : (
            conversations.map((conv) => (
              <button
                key={conv.id}
                onClick={() => setActiveConv(conv.id)}
                className={`w-full flex items-start gap-3 p-3 text-start transition-colors hover:bg-white/[0.03] border-b border-white/5 ${activeConv === conv.id ? 'bg-pink-500/10 border-e-2 border-e-pink-500' : ''}`}
              >
                <Avatar className="w-10 h-10 rounded-xl shrink-0">
                  <AvatarImage src={conv.otherUserAvatar} alt={conv.otherUserName} />
                  <AvatarFallback className="rounded-xl bg-gradient-to-br from-pink-500 to-fuchsia-600 text-white">
                    {conv.otherUserName.charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <div className="min-w-0 flex-1 text-start">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-bold text-foreground truncate">{conv.otherUserName}</span>
                    {conv.unreadCount > 0 && (
                      <span className="bg-pink-500 text-white text-[10px] rounded-full px-1.5 py-0.5 min-w-[18px] text-center">
                        {conv.unreadCount}
                      </span>
                    )}
                  </div>
                  <p className="text-[11px] text-gray-500 truncate mt-0.5">{conv.lastMessage}</p>
                </div>
              </button>
            ))
          )}
        </div>
      </div>

      <div className="flex-1 glass-card flex flex-col overflow-hidden">
        {!activeConv ? (
          <div className="flex-1 flex items-center justify-center text-gray-500">
            <div className="text-center">
              <Mail className="w-12 h-12 mx-auto mb-3 opacity-30" />
              <p>اختر محادثة للبدء</p>
            </div>
          </div>
        ) : (
          <>
            <div className="p-3 border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Avatar className="w-8 h-8 rounded-lg">
                  <AvatarImage src={convUsers[activeConv]?.avatar} alt={convUsers[activeConv]?.name} />
                  <AvatarFallback className="rounded-lg bg-gradient-to-br from-pink-500 to-fuchsia-600 text-white text-xs">
                    {(convUsers[activeConv]?.name || '').charAt(0)}
                  </AvatarFallback>
                </Avatar>
                <span className="text-sm font-bold text-foreground">{convUsers[activeConv]?.name || 'المستخدم'}</span>
              </div>
              <Button
                size="sm"
                variant="outline"
                onClick={() => onStartCall(activeConv, convUsers[activeConv]?.name || 'المستخدم')}
                className="bg-white/5 border-white/10 text-foreground hover:bg-white/10"
              >
                <Phone className="w-3.5 h-3.5 ms-1" /> اتصال
              </Button>
            </div>
            <div className="flex-1 overflow-y-auto p-4 space-y-3" aria-live="polite" role="log">
              {messages.length === 0 ? (
                <div className="text-center text-gray-500 text-sm py-8">لا توجد رسائل بعد. أرسل أول رسالة.</div>
              ) : (
                messages.map((msg) => {
                  const isMe = msg.senderId === currentUserId;
                  return (
                    <div key={msg.id} className={`flex ${isMe ? 'justify-start' : 'justify-end'} gap-2`}>
                      <div
                        className={`max-w-[80%] rounded-xl px-3 py-2 text-sm ${
                          isMe
                            ? 'bg-gradient-to-r rtl:bg-gradient-to-l from-pink-500 to-fuchsia-600 text-white rounded-br-sm rtl:rounded-br-2xl rtl:rounded-bl-sm'
                            : 'bg-white/[0.05] border border-white/10 text-foreground rounded-bl-sm rtl:rounded-bl-2xl rtl:rounded-br-sm'
                        }`}
                      >
                        <p>{msg.content}</p>
                        <div className={`flex items-center gap-1 mt-1 ${isMe ? 'justify-start' : 'justify-end'}`}>
                          <span className="text-[10px] opacity-60">
                            {new Date(msg.createdAt).toLocaleTimeString('ar-SA-u-nu-latn', { hour: '2-digit', minute: '2-digit' })}
                          </span>
                          {isMe && (
                            <span className="text-[10px]">{msg.readAt ? '??' : '?'}</span>
                          )}
                        </div>
                      </div>
                    </div>
                  );
                })
              )}
              <div ref={messagesEndRef} />
            </div>
            <div className="p-3 border-t border-white/10 flex gap-2">
              <Input
                value={newMessage}
                onChange={(e) => setNewMessage(e.target.value)}
                onKeyDown={(e) => { if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendMessage(); } }}
                placeholder="اكتب رسالتك..."
                aria-label="اكتب رسالتك"
                className="bg-white/5 border-white/10 text-foreground placeholder:text-gray-500"
              />
              <Button
                onClick={sendMessage}
                disabled={!newMessage.trim() || sending}
                className="bg-gradient-to-r rtl:bg-gradient-to-l from-pink-500 to-fuchsia-600 text-white border-0"
                aria-label="إرسال"
              >
                {sending ? <Loader2 className="w-4 h-4 animate-spin" /> : <Send className="w-4 h-4 rtl:-scale-x-100" />}
                <span className="sr-only">إرسال</span>
              </Button>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
