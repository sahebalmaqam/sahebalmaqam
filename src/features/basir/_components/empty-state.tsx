'use client';

import { motion } from 'framer-motion';
import { BasirAvatar } from './basir-avatar';
import { WELCOME_LINES, QUICK_PROMPTS } from '../_constants/basir.constants';

export function EmptyState({ onPick }: { onPick: (prompt: string) => void }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="flex flex-col items-center text-center py-8 px-4"
      dir="rtl"
    >
      <motion.div
        animate={{ y: [0, -8, 0] }}
        transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
        className="mb-5"
      >
        <BasirAvatar size={72} />
      </motion.div>

      <h3 className="text-2xl sm:text-3xl font-bold text-gradient-gold mb-3">
        بصير ينتظر سؤالك
      </h3>

      <div className="max-w-xl space-y-2 mb-6">
        {WELCOME_LINES.map((line, idx) => (
          <motion.p
            key={idx}
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 + idx * 0.12, duration: 0.5 }}
            className="text-gray-300 text-sm sm:text-base leading-relaxed"
          >
            {line}
          </motion.p>
        ))}
      </div>

      <p className="text-xs text-gray-500 mb-3">ابدأ بأحد هذه الإشارات</p>

      <div className="flex flex-wrap items-center justify-center gap-2 max-w-2xl">
        {QUICK_PROMPTS.slice(0, 4).map((prompt, idx) => (
          <motion.button
            key={prompt}
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 + idx * 0.07, duration: 0.3 }}
            onClick={() => onPick(prompt)}
            className="tag-chip hover:text-amber-200 hover:border-amber-400/30"
          >
            {prompt}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
}
