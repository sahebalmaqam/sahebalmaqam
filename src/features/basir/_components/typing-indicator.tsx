'use client';

import { motion } from 'framer-motion';
import { BasirAvatar } from './basir-avatar';

export function TypingIndicator() {
  return (
    <div className="flex items-start gap-3 justify-end" dir="rtl">
      <BasirAvatar size={36} />
      <div className="glass-card px-4 py-3 rounded-2xl rounded-tr-sm rtl:rounded-tr-2xl rtl:rounded-tl-sm max-w-[80%]">
        <div className="flex items-center gap-1.5 py-1">
          {[0, 1, 2].map((i) => (
            <motion.span
              key={i}
              className="w-2 h-2 rounded-full bg-amber-400/80"
              animate={{ opacity: [0.3, 1, 0.3], y: [0, -3, 0] }}
              transition={{
                duration: 1.1,
                repeat: Infinity,
                delay: i * 0.18,
                ease: 'easeInOut',
              }}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
