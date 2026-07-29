'use client';

import { useEffect, useRef, useState, useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Sun, Moon,
  TrendingUp, Clock, Hash, ChevronLeft,
} from 'lucide-react';
import { SECTIONS } from '@/shared/lib/sections-data';
import { useSectionStore, SectionId } from '@/shared/lib/section-store';
import { toast } from 'sonner';

/* ============================================================
   StatsDashboard - Shows user's saved readings count across sections
   ============================================================ */
const STORAGE_KEYS: { section: SectionId; keys: string[]; label: string; icon: typeof Sun }[] = [
  { section: 'basir', keys: ['basir-chat-history'], label: 'محادثات بصير', icon: Sun },
  { section: 'altarot', keys: ['altarot-readings'], label: 'قراءات التاروت', icon: Sun },
  { section: 'tafsiralahlam', keys: ['tafsir-history-v1'], label: 'تفسيرات الأحلام', icon: Moon },
  { section: 'qiraatalkaf', keys: ['qiraatalkaf-history-v1'], label: 'قراءات الكف', icon: Sun },
  { section: 'qiraatalfanjan', keys: ['qiraatalfanjan-history-v1'], label: 'قراءات الفنجان', icon: Sun },
  { section: 'wheel', keys: ['wheel-history-v1'], label: 'دورات العجلة', icon: TrendingUp },
  { section: 'treasure', keys: ['treasure-analyses-v1'], label: 'تحليلات الكنوز', icon: Hash },
  { section: 'sodfa', keys: ['sodfa-favorites'], label: 'مفضلة صدفة', icon: Sun },
];

export function StatsDashboard() {
  const [counts, setCounts] = useState<Record<string, number>>({});
  const setSection = useSectionStore((s) => s.setSection);

  useEffect(() => {
    const update = () => {
      const newCounts: Record<string, number> = {};
      STORAGE_KEYS.forEach(({ section, keys }) => {
        let count = 0;
        keys.forEach((k) => {
          try {
            const v = localStorage.getItem(k);
            if (v) {
              const parsed = JSON.parse(v);
              if (Array.isArray(parsed)) count += parsed.length;
              else if (typeof parsed === 'object' && parsed !== null) count += Object.keys(parsed).length;
              else count += 1;
            }
          } catch {
            /* ignore */
          }
        });
        newCounts[section] = count;
      });
      setCounts(newCounts);
    };
    update();
    const onStorage = () => update();
    const onVisibility = () => { if (document.visibilityState === 'visible') update(); };
    window.addEventListener('storage', onStorage);
    document.addEventListener('visibilitychange', onVisibility);
    return () => {
      window.removeEventListener('storage', onStorage);
      document.removeEventListener('visibilitychange', onVisibility);
    };
  }, []);

  const totalReadings = Object.values(counts).reduce((a, b) => a + b, 0);
  const hasActivity = totalReadings > 0;

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="text-center mb-6">
        <h2 className="text-section-title text-white mb-2">رحلتك معنا</h2>
        <p className="text-gray-400 text-sm">
          {hasActivity
            ? `إجمالي ${totalReadings} نشاط في حسابك`
            : 'ابدأ رحلتك الروحانية اليوم'}
        </p>
      </div>

      <div className="glass-card p-6 sm:p-8">
        {hasActivity ? (
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {STORAGE_KEYS.map(({ section, label, icon: Icon }) => {
              const count = counts[section] || 0;
              if (count === 0) return null;
              const sectionMeta = SECTIONS.find((s) => s.id === section);
              return (
              <Link
                key={section}
                href={`/${section}`}
                onClick={(e) => {
                  if (e.button === 0 && !e.ctrlKey && !e.metaKey) {
                    e.preventDefault();
                    setSection(section);
                  }
                }}
                className="relative p-4 rounded-2xl bg-white/[0.02] border border-white/5 hover:border-white/15 text-start group block hover:scale-105 hover:-translate-y-1 transition-transform"
              >
                <div
                  className={`w-10 h-10 rounded-lg ${sectionMeta?.iconClass ?? 'icon-grad-basir'} flex items-center justify-center mb-3 shadow-lg`}
                >
                  <Icon className="w-5 h-5 text-white" />
                </div>
                <div className="text-2xl font-bold text-white mb-1">{count}</div>
                <div className="text-xs text-gray-400">{label}</div>
                {count > 0 && (
                  <div className="absolute top-3 end-3 w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
                )}
              </Link>
              );
            })}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-amber-500/20 flex items-center justify-center">
              <Clock className="w-8 h-8 text-purple-300" />
            </div>
            <p className="text-gray-400 mb-4">لم تبدأ رحلتك بعد</p>
            <div className="flex flex-wrap items-center justify-center gap-2">
              <Link
                href="/basir"
                onClick={(e) => {
                  if (e.button === 0 && !e.ctrlKey && !e.metaKey) {
                    e.preventDefault();
                    setSection('basir');
                  }
                }}
                className="px-4 py-2 rounded-xl bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-purple-500/30 hover:scale-105 transition-transform inline-block"
              >
                ابدأ مع بصير
              </Link>
              <Link
                href="/altarot"
                onClick={(e) => {
                  if (e.button === 0 && !e.ctrlKey && !e.metaKey) {
                    e.preventDefault();
                    setSection('altarot');
                  }
                }}
                className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-semibold hover:bg-white/10 transition-colors inline-block"
              >
                اسحب بطاقة تاروت
              </Link>
            </div>
          </div>
        )}
      </div>
    </motion.div>
  );
}

/* ============================================================
   FeaturedZodiacCard - Quick zodiac picker that links to Alabraj
   ============================================================ */
const QUICK_ZODIAC = [
  { id: 'aries', symbol: '♈', name: 'الحمل', color: '#ef4444' },
  { id: 'taurus', symbol: '♉', name: 'الثور', color: '#10b981' },
  { id: 'gemini', symbol: '♊', name: 'الجوزاء', color: '#f59e0b' },
  { id: 'cancer', symbol: '♋', name: 'السرطان', color: '#06b6d4' },
  { id: 'leo', symbol: '♌', name: 'الأسد', color: '#f97316' },
  { id: 'virgo', symbol: '♍', name: 'العذراء', color: '#84cc16' },
  { id: 'libra', symbol: '♎', name: 'الميزان', color: '#ec4899' },
  { id: 'scorpio', symbol: '♏', name: 'العقرب', color: '#7c3aed' },
  { id: 'sagittarius', symbol: '♐', name: 'القوس', color: '#3b82f6' },
  { id: 'capricorn', symbol: '♑', name: 'الجدي', color: '#64748b' },
  { id: 'aquarius', symbol: '♒', name: 'الدلو', color: '#0ea5e9' },
  { id: 'pisces', symbol: '♓', name: 'الحوت', color: '#14b8a6' },
];

export function FeaturedZodiacCard() {
  const setSection = useSectionStore((s) => s.setSection);
  const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearTimeout(timerRef.current);
    };
  }, []);

  // useSyncExternalStore to safely read localStorage without setState-in-effect
  const savedZodiac = useSyncExternalStore(
    (cb) => {
      window.addEventListener('storage', cb);
      window.addEventListener('user-zodiac-changed', cb);
      return () => {
        window.removeEventListener('storage', cb);
        window.removeEventListener('user-zodiac-changed', cb);
      };
    },
    () => localStorage.getItem('user-zodiac'),
    () => null
  );

  const handlePick = (id: string) => {
    localStorage.setItem('user-zodiac', id);
    window.dispatchEvent(new Event('user-zodiac-changed'));
    toast.success(`تم حفظ برجك! تم اختياره لتوقعاتك اليومية`);
    if (timerRef.current) clearTimeout(timerRef.current);
    timerRef.current = setTimeout(() => setSection('alabraj'), 800);
  };

  const savedSign = QUICK_ZODIAC.find((z) => z.id === savedZodiac);

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6 }}
    >
      <div className="glass-card p-6 sm:p-8 relative overflow-hidden">
        {/* Decorative sun rays */}
        <div className="absolute -top-20 -start-20 w-60 h-60 rounded-full bg-gradient-radial from-amber-500/10 via-purple-500/5 to-transparent blur-3xl" />

        <div className="relative">
          <div className="flex items-center gap-3 mb-6">
            <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-sky-500 to-blue-600 flex items-center justify-center shadow-lg shadow-sky-500/30">
              <Sun className="w-6 h-6 text-white" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-gold">برجك الفلكي</h3>
              <p className="text-xs text-gray-400 mt-0.5">
                {savedSign
                  ? `برجك المحفوظ: ${savedSign.name}`
                  : 'اختر برجك لتوقعات يومية مخصصة'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-4 sm:grid-cols-6 gap-3">
            {QUICK_ZODIAC.map((z, i) => (
              <motion.button
                key={z.id}
                initial={{ opacity: 0, scale: 0.8 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04 }}
                whileHover={{ scale: 1.1, y: -2 }}
                onClick={() => handlePick(z.id)}
                className={`relative p-3 rounded-xl border transition-all text-center group ${
                  savedZodiac === z.id
                    ? 'bg-white/10 border-white/30'
                    : 'bg-white/[0.02] border-white/5 hover:border-white/15'
                }`}
                style={
                  savedZodiac === z.id
                    ? { boxShadow: `0 0 20px ${z.color}40` }
                    : undefined
                }
                title={z.name}
              >
                <div
                  className="text-3xl mb-1 transition-transform group-hover:scale-110"
                  style={{ color: z.color }}
                >
                  {z.symbol}
                </div>
                <div className="text-[10px] text-gray-400">{z.name}</div>
                {savedZodiac === z.id && (
                  <motion.div
                    layoutId="zodiac-active"
                    className="absolute -top-1 -end-1 w-3 h-3 rounded-full bg-emerald-400 ring-2 ring-[#0a0a0f]"
                  />
                )}
              </motion.button>
            ))}
          </div>

          <div className="mt-6 pt-6 border-t border-white/5 flex items-center justify-between">
            <span className="text-xs text-gray-500">حاسبة البرج الكاملة</span>
            <Link
            href="/alabraj"
            onClick={(e) => {
              if (e.button === 0 && !e.ctrlKey && !e.metaKey) {
                e.preventDefault();
                setSection('alabraj');
              }
            }}
            className="text-sm text-sky-300 hover:text-sky-200 transition-colors flex items-center gap-1.5 group"
          >
            حاسبة الميلاد
              <ChevronLeft className="w-4 h-4 group-hover:translate-x-1 rtl:group-hover:-translate-x-1 transition-transform rtl:rotate-180" />
            </Link>
          </div>
        </div>
      </div>
    </motion.div>
  );
}

