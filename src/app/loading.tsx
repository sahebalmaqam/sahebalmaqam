'use client';

import { motion } from 'framer-motion';

export default function Loading() {
  return (
    <div
      dir="rtl"
      role="status"
      aria-live="polite"
      aria-label="جاري التحميل"
      style={{
        minHeight: '100vh',
        background: '#0a0a0f',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
      }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.8 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="glow-border"
        style={{ textAlign: 'center' }}
      >
        <div
          style={{
            width: 80,
            height: 80,
            margin: '0 auto 1.5rem',
            borderRadius: 24,
            background: 'linear-gradient(135deg, #8b5cf6, #6366f1, #f0c040)',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            boxShadow: '0 0 40px rgba(139, 92, 246, 0.4)',
          }}
        >
          <svg width="36" height="36" viewBox="0 0 24 24" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <path d="M12 6v6l4 2" />
          </svg>
        </div>

        <motion.div
          animate={{ opacity: [0.5, 1, 0.5] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
          style={{
            color: '#a0a0b0',
            fontSize: '0.95rem',
            fontFamily: 'var(--font-cairo), sans-serif',
          }}
        >
          جاري التحميل...
        </motion.div>
      </motion.div>
    </div>
  );
}
