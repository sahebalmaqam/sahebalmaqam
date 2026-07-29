'use client';

import { motion } from 'framer-motion';
import { Circle } from 'lucide-react';
import { BasirAvatar } from './basir-avatar';
import type { ChatMessage } from '../_types/basir.types';

interface MessageBubbleProps {
  message: ChatMessage;
}

export function MessageBubble({ message }: MessageBubbleProps) {
  const isUser = message.role === 'user';

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 16, scale: 0.96 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.35, ease: [0.4, 0, 0.2, 1] }}
      className={`flex items-start gap-3 ${isUser ? 'justify-start' : 'justify-end'}`}
      dir="rtl"
    >
      {!isUser && <BasirAvatar size={36} />}

      <div
        className={`relative max-w-[80%] sm:max-w-[70%] px-4 py-3 rounded-2xl text-sm sm:text-[15px] leading-relaxed whitespace-pre-wrap break-words ${
          isUser
            ? 'btn-gradient-purple text-white rounded-tr-sm shadow-lg rtl:rounded-tr-2xl rtl:rounded-tl-sm'
            : 'glass-card text-gray-100 rounded-tl-sm rtl:rounded-tl-2xl rtl:rounded-tr-sm'
        }`}
      >
        {message.content}
      </div>

      {isUser && (
        <div
          className="shrink-0 w-9 h-9 rounded-full flex items-center justify-center bg-white/5 border border-white/10 text-purple-300"
          aria-hidden="true"
        >
          <Circle className="w-4 h-4" />
        </div>
      )}
    </motion.div>
  );
}
