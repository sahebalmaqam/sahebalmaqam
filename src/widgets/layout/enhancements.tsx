'use client';

import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, Settings, X, History } from 'lucide-react';
import { toast } from 'sonner';
import { useIsRtl } from '@/shared/hooks/use-rtl';

/* ============================================================
   FloatingActions - FAB with search + settings shortcuts
   ============================================================ */
export function FloatingActions({ onOpenSearch, onOpenSettings, onOpenHistory }: { onOpenSearch: () => void; onOpenSettings: () => void; onOpenHistory: () => void }) {
  const [expanded, setExpanded] = useState(false);
  const isRtl = useIsRtl();

  const slideX = isRtl ? -20 : 20;

  return (
    <div className="fixed bottom-6 end-6 z-[45] flex flex-col items-end rtl:items-start gap-3">
      <AnimatePresence>
        {expanded && (
          <>
            <motion.button
              initial={{ opacity: 0, scale: 0, x: slideX }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0, x: slideX }}
              transition={{ delay: 0.15 }}
              onClick={onOpenSettings}
              className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-all shadow-lg"
              aria-label="الإعدادات"
              title="الإعدادات"
            >
              <Settings className="w-5 h-5" />
            </motion.button>
            <motion.button
              initial={{ opacity: 0, scale: 0, x: slideX }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0, x: slideX }}
              transition={{ delay: 0.1 }}
              onClick={onOpenHistory}
              className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-all shadow-lg"
              aria-label="سجل القراءات"
              title="سجل القراءات"
            >
              <History className="w-5 h-5" />
            </motion.button>
            <motion.button
              initial={{ opacity: 0, scale: 0, x: slideX }}
              animate={{ opacity: 1, scale: 1, x: 0 }}
              exit={{ opacity: 0, scale: 0, x: slideX }}
              transition={{ delay: 0.05 }}
              onClick={onOpenSearch}
              className="w-12 h-12 rounded-full bg-white/5 backdrop-blur-xl border border-white/10 flex items-center justify-center text-gray-300 hover:text-white hover:bg-white/10 transition-all shadow-lg"
              aria-label="البحث"
              title="البحث السريع"
            >
              <Search className="w-5 h-5" />
            </motion.button>
          </>
        )}
      </AnimatePresence>
      <button
        onClick={() => setExpanded(!expanded)}
        className="fab"
        aria-label={expanded ? 'إغلاق' : 'القائمة السريعة'}
      >
        <AnimatePresence mode="wait">
          {expanded ? (
            <motion.div key="close" initial={{ rotate: -90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: 90, opacity: 0 }}>
              <X className="w-6 h-6 text-white" />
            </motion.div>
          ) : (
            <motion.div key="settings" initial={{ rotate: 90, opacity: 0 }} animate={{ rotate: 0, opacity: 1 }} exit={{ rotate: -90, opacity: 0 }}>
              <Settings className="w-6 h-6 text-white" />
            </motion.div>
          )}
        </AnimatePresence>
      </button>
    </div>
  );
}

/* ============================================================
   WelcomeBackToast - Shows welcome back + daily streak on first mount
   ============================================================ */
export function WelcomeBackToast() {
  const shownRef = useRef(false);

  useEffect(() => {
    if (shownRef.current) return;
    shownRef.current = true;

    const VISIT_KEY = 'last-visit';
    const STREAK_KEY = 'visit-streak';
    const today = new Date().toDateString();

    let lastVisit: string | null = null;
    try {
      lastVisit = localStorage.getItem(VISIT_KEY);
    } catch { return; }

    if (lastVisit === today) return; // Already welcomed today

    const yesterday = new Date(Date.now() - 86400000).toDateString();
    let streak = 1;
    try {
      const parsed = parseInt(localStorage.getItem(STREAK_KEY) || '0', 10);
      const currentStreak = Number.isFinite(parsed) ? parsed : 0;

      if (lastVisit === yesterday) {
        streak = currentStreak + 1;
      } else {
        streak = 1;
      }

      localStorage.setItem(VISIT_KEY, today);
      localStorage.setItem(STREAK_KEY, String(streak));
    } catch { return; }

    // Show welcome toast after a short delay
    const timer = setTimeout(() => {
      if (streak > 1) {
        toast.success(`أهلاً بعودتك! مواصلتك اليومية ${streak} أيام متتالية ✨`, {
          duration: 5000,
          position: 'top-center',
        });
      } else {
        toast.success('أهلاً بك في صاحب المقام ✨', {
          duration: 4000,
          position: 'top-center',
        });
      }
    }, 1500);

    return () => clearTimeout(timer);
  }, []);

  return null;
}

/* ============================================================
   KeyboardShortcuts - Global Cmd/Ctrl+K for search, Cmd/Ctrl+, for settings
   ============================================================ */
export function KeyboardShortcuts({ onOpenSearch, onOpenSettings, onOpenHistory }: { onOpenSearch: () => void; onOpenSettings: () => void; onOpenHistory: () => void }) {
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      // Cmd/Ctrl + K → Search
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        onOpenSearch();
      }
      // Cmd/Ctrl + , → Settings
      if ((e.metaKey || e.ctrlKey) && e.key === ',') {
        e.preventDefault();
        onOpenSettings();
      }
      // Cmd/Ctrl + H → Reading History
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'h') {
        e.preventDefault();
        onOpenHistory();
      }
    };
    window.addEventListener('keydown', handler);
    return () => window.removeEventListener('keydown', handler);
  }, [onOpenSearch, onOpenSettings, onOpenHistory]);

  return null;
}
