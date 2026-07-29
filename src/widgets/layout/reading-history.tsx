'use client';

import { useEffect, useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  History, Trash2, Search, Hand,
  Coffee, Dices, MapPin, MessageCircle, X, Calendar,
  Filter, Wand, CloudMoon,
} from 'lucide-react';
import { useSectionStore, SectionId } from '@/shared/lib/section-store';
import { toast } from 'sonner';
import { useBodyScrollLock } from '@/shared/hooks/use-body-scroll-lock';

/* ============================================================
   Types
   ============================================================ */
interface UnifiedReading {
  id: string;
  section: SectionId;
  sectionName: string;
  icon: React.ReactNode;
  accentColor: string;
  timestamp: number;
  title: string;
  preview: string;
  raw: unknown;
}

/* ============================================================
   Storage keys per section (verified from actual source files)
   ============================================================ */
const SECTION_CONFIG: {
  section: SectionId;
  name: string;
  icon: React.ReactNode;
  color: string;
  keys: string[];
  isArrayCollection?: boolean;
  titleField: (item: Record<string, unknown>) => string;
  previewField: (item: Record<string, unknown>) => string;
  timestampField: (item: Record<string, unknown>) => number;
}[] = [
  {
    section: 'basir',
    name: 'بصير',
    icon: <MessageCircle className="w-5 h-5" />,
    color: '#f59e0b',
    keys: ['basir-chat-history'],
    // Basir stores an array of messages - treat the WHOLE array as ONE reading
    isArrayCollection: true,
    titleField: () => 'محادثة مع بصير',
    previewField: (item) => {
      if (Array.isArray(item)) {
        const lastMsg = item[item.length - 1];
        return typeof lastMsg?.content === 'string' ? lastMsg.content.slice(0, 120) : '';
      }
      return '';
    },
    // Use a fixed timestamp (0) to avoid snapshot instability - basir history doesn't track timestamps
    timestampField: () => 0,
  },
  {
    section: 'altarot',
    name: 'التاروت',
    icon: <Wand className="w-5 h-5" />,
    color: '#a78bfa',
    keys: ['altarot-readings'],
    titleField: (item) => String(item.spread || item.question || 'قراءة تاروت'),
    previewField: (item) => {
      if (item?.interpretation) return String(item.interpretation).slice(0, 150);
      if (item?.cards && Array.isArray(item.cards)) {
        try {
          const cards = typeof item.cards === 'string' ? JSON.parse(item.cards) : item.cards;
          return Array.isArray(cards) ? cards.map((c: Record<string, unknown>) => c?.name || '').filter(Boolean).join('، ').slice(0, 150) : '';
        } catch { return ''; }
      }
      return '';
    },
    timestampField: (item) => {
      const d = item.createdAt || item.date || item.timestamp;
      if (!d) return 0;
      const ts = new Date(String(d)).getTime();
      return isNaN(ts) ? 0 : ts;
    },
  },
  {
    section: 'tafsiralahlam',
    name: 'تفسير الأحلام',
    icon: <CloudMoon className="w-5 h-5" />,
    color: '#6d28d9',
    keys: ['tafsir-history-v1'],
    titleField: (item) => item?.dreamText ? `حلم: ${String(item.dreamText).slice(0, 50)}...` : 'تفسير حلم',
    previewField: (item) => item?.interpretation ? String(item.interpretation).slice(0, 150) : '',
    timestampField: (item) => Number(item.timestamp || item.createdAt) || 0,
  },
  {
    section: 'qiraatalkaf',
    name: 'قراءة الكف',
    icon: <Hand className="w-5 h-5" />,
    color: '#fb923c',
    keys: ['qiraatalkaf-history-v1'],
    titleField: () => 'قراءة كف',
    previewField: (item) => item.analysis ? String(item.analysis).slice(0, 150) : '',
    timestampField: (item) => Number(item.timestamp) || 0,
  },
  {
    section: 'qiraatalfanjan',
    name: 'قراءة الفنجان',
    icon: <Coffee className="w-5 h-5" />,
    color: '#b45309',
    keys: ['qiraatalfanjan-history-v1'],
    titleField: () => 'قراءة فنجان',
    previewField: (item) => item.analysis ? String(item.analysis).slice(0, 150) : '',
    timestampField: (item) => Number(item.timestamp) || 0,
  },
  {
    section: 'wheel',
    name: 'عجلة الحظ',
    icon: <Dices className="w-5 h-5" />,
    color: '#ec4899',
    keys: ['wheel-history-v1'],
    titleField: (item) => item.modeName ? `عجلة ${String(item.modeName)}` : 'دورة عجلة',
    previewField: (item) => item.outcomeText ? String(item.outcomeText).slice(0, 150) : '',
    timestampField: (item) => Number(item.timestamp) || 0,
  },
  {
    section: 'treasure',
    name: 'إشارات الكنوز',
    icon: <MapPin className="w-5 h-5" />,
    color: '#fbbf24',
    keys: ['treasure-analyses-v1'],
    titleField: (item) => item.location ? `تحليل: ${String(item.location).slice(0, 50)}` : 'تحليل إشارة',
    previewField: (item) => item.analysis ? String(item.analysis).slice(0, 150) : '',
    timestampField: (item) => Number(item.timestamp) || 0,
  },
];

/* ============================================================
   Helpers
   ============================================================ */
function loadReadings(): UnifiedReading[] {
  const all: UnifiedReading[] = [];

  SECTION_CONFIG.forEach((cfg) => {
    cfg.keys.forEach((key) => {
      try {
        const raw = localStorage.getItem(key);
        if (!raw) return;
        const parsed = JSON.parse(raw);

        // If isArrayCollection, treat the whole array as a single reading
        if (cfg.isArrayCollection) {
          const items = Array.isArray(parsed) ? parsed : [parsed];
          if (items.length === 0) return;
          const itemsAsRecord = items as unknown as Record<string, unknown>;
          const ts = cfg.timestampField(itemsAsRecord);
          all.push({
            id: `${cfg.section}-${key}`,
            section: cfg.section,
            sectionName: cfg.name,
            icon: cfg.icon,
            accentColor: cfg.color,
            timestamp: ts,
            title: cfg.titleField(itemsAsRecord) || cfg.name,
            preview: cfg.previewField(itemsAsRecord) || '',
            raw: items,
          });
          return;
        }

        const items = Array.isArray(parsed) ? parsed : [parsed];

        items.forEach((item: Record<string, unknown>, idx: number) => {
          if (!item || typeof item !== 'object') return;
          const ts = cfg.timestampField(item);
          const itemId = String(item.id || `${key}-${idx}`);
          all.push({
            id: `${cfg.section}-${itemId}`,
            section: cfg.section,
            sectionName: cfg.name,
            icon: cfg.icon,
            accentColor: cfg.color,
            timestamp: ts,
            title: cfg.titleField(item) || cfg.name,
            preview: cfg.previewField(item) || '',
            raw: item,
          });
        });
      } catch {
        /* ignore malformed */
      }
    });
  });

  // Sort by timestamp descending
  all.sort((a, b) => b.timestamp - a.timestamp);
  return all;
}

/* ============================================================
   Formatting Helpers
   ============================================================ */
function formatDate(ts: number): string {
  try {
    return new Date(ts).toLocaleString('ar-EG-u-nu-latn', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
    });
  } catch {
    return '';
  }
}

/* ============================================================
   ReadingHistoryModal
   ============================================================ */
interface ReadingHistoryModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ReadingHistoryModal({ open, onOpenChange }: ReadingHistoryModalProps) {
  const [readings, setReadings] = useState<UnifiedReading[]>([]);
  const [filter, setFilter] = useState<SectionId | 'all'>('all');
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState<UnifiedReading | null>(null);
  const [hiddenIds, setHiddenIds] = useState<Set<string>>(new Set());

  // Load readings when modal opens (deferred to avoid setState-in-effect lint)
  useEffect(() => {
    if (!open) return;
    const id = setTimeout(() => setReadings(loadReadings()), 0);
    return () => clearTimeout(id);
  }, [open]);

  // Only show readings not in hiddenIds
  const visibleReadings = useMemo(() => readings.filter((r) => !hiddenIds.has(r.id)), [readings, hiddenIds]);

  const filtered = useMemo(() => {
    let result = visibleReadings;
    if (filter !== 'all') {
      result = result.filter((r) => r.section === filter);
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase();
      result = result.filter(
        (r) => r.title.toLowerCase().includes(q) || r.preview.toLowerCase().includes(q)
      );
    }
    return result;
  }, [visibleReadings, filter, search]);

  const handleDelete = (reading: UnifiedReading) => {
    setHiddenIds((prev) => new Set(prev).add(reading.id));
    // Actually remove from localStorage
    try {
      const cfg = SECTION_CONFIG.find((c) => c.section === reading.section);
      if (cfg) {
        for (const key of cfg.keys) {
          const raw = localStorage.getItem(key);
          if (!raw) continue;
          const parsed = JSON.parse(raw);
          if (cfg.isArrayCollection) {
            // For basir: clear the entire chat history
            localStorage.removeItem(key);
          } else if (Array.isArray(parsed)) {
            const filtered = parsed.filter((item: Record<string, unknown>, index: number) => {
              const itemId = String(item.id || `${key}-${index}`);
              return `${reading.section}-${itemId}` !== reading.id;
            });
            if (filtered.length === 0) {
              localStorage.removeItem(key);
            } else {
              localStorage.setItem(key, JSON.stringify(filtered));
            }
          }
        }
      }
    } catch { /* best effort */ }
    toast.success('تم حذف القراءة');
  };

  const handleClearAll = () => {
    if (!confirm('هل أنت متأكد من حذف جميع القراءات المعروضة؟')) return;
    // Clear relevant localStorage keys
    try {
      for (const cfg of SECTION_CONFIG) {
        if (filter === 'all' || filter === cfg.section) {
          for (const key of cfg.keys) {
            localStorage.removeItem(key);
          }
        }
      }
    } catch { /* best effort */ }
    setHiddenIds(new Set(visibleReadings.map((r) => r.id)));
    toast.success('تم مسح السجل');
  };

  const sectionsWithCounts = useMemo(() => {
    const counts: Record<string, number> = {};
    visibleReadings.forEach((r) => {
      counts[r.section] = (counts[r.section] || 0) + 1;
    });
    return SECTION_CONFIG.filter((c) => (counts[c.section] ?? 0) > 0).map((c) => ({
      ...c,
      count: counts[c.section]!,
    }));
  }, [visibleReadings]);

  // Lock body scroll when modal is open
  useBodyScrollLock(open);

  return (
    <>
    <AnimatePresence>
      {open && (
        <motion.div
          key="reading-history-main"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
          onClick={() => { setSelected(null); onOpenChange(false); }}
        >
          <motion.div
            initial={{ scale: 0.95, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.95, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card glow-border w-full max-w-3xl max-h-[85vh] overflow-y-auto overflow-x-hidden modal-scroll !flex !flex-col"
            role="dialog"
            aria-modal="true"
            aria-label="سجل القراءات"
            
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                  <History className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">سجل القراءات</h2>
                  <p className="text-xs text-gray-400">
                    {visibleReadings.length > 0
                      ? `${visibleReadings.length} قراءة محفوظة`
                      : 'لا توجد قراءات محفوظة بعد'}
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-2">
                {visibleReadings.length > 0 && (
                  <button
                    onClick={handleClearAll}
                    className="p-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 transition-colors"
                    aria-label="حذف الكل"
                    title="حذف الكل"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                )}
                <button
                  onClick={() => onOpenChange(false)}
                  className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
                  aria-label="إغلاق"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>
            </div>

            {/* Search + Filters */}
            {visibleReadings.length > 0 && (
              <div className="p-4 border-b border-white/5 space-y-3">
                <div className="relative">
                  <Search className="absolute end-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="ابحث في قراءاتك..."
                    className="glass-input pe-10"
                  />
                </div>
                <div className="flex items-center gap-2 flex-wrap">
                  <button
                    onClick={() => setFilter('all')}
                    className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                      filter === 'all'
                        ? 'bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600/30 to-blue-600/30 border border-purple-500/40 text-white'
                        : 'bg-white/[0.02] border border-white/5 text-gray-400 hover:bg-white/5'
                    }`}
                  >
                    <Filter className="w-3 h-3 inline ms-1" />
                    الكل ({visibleReadings.length})
                  </button>
                  {sectionsWithCounts.map((s) => (
                    <button
                      key={s.section}
                      onClick={() => setFilter(s.section)}
                      className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all flex items-center gap-1.5 ${
                        filter === s.section
                          ? 'bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600/30 to-blue-600/30 border border-purple-500/40 text-white'
                          : 'bg-white/[0.02] border border-white/5 text-gray-400 hover:bg-white/5'
                      }`}
                    >
                      <span style={{ color: s.color }}>{s.icon}</span>
                      {s.name} ({s.count})
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* List */}
            <div className="flex-1 overflow-y-auto overflow-x-hidden modal-scroll p-4">
              {visibleReadings.length === 0 ? (
                <EmptyState />
              ) : filtered.length === 0 ? (
                <div className="text-center py-12 text-gray-400">
                  <Search className="w-12 h-12 mx-auto mb-3 opacity-30" />
                  <p>لا توجد نتائج مطابقة</p>
                </div>
              ) : (
                <div className="space-y-3">
                  {filtered.map((reading, idx) => (
                    <motion.div
                      key={reading.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.03 }}
                      className="glass-card-premium p-4 hover:border-white/15 transition-all group cursor-pointer"
                      onClick={() => setSelected(reading)}
                    >
                      <div className="flex items-start gap-3">
                        <div
                          className="w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 shadow-lg"
                          style={{ backgroundColor: `${reading.accentColor}20`, color: reading.accentColor }}
                        >
                          {reading.icon}
                        </div>
                        <div className="flex-1 min-w-0">
                          <div className="flex items-center justify-between gap-2 mb-1">
                            <h4 className="text-sm font-semibold text-white truncate group-hover:text-gold transition-colors">
                              {reading.title}
                            </h4>
                            <span
                              className="text-[10px] px-2 py-0.5 rounded-full flex-shrink-0"
                              style={{ backgroundColor: `${reading.accentColor}15`, color: reading.accentColor }}
                            >
                              {reading.sectionName}
                            </span>
                          </div>
                          {reading.preview && (
                            <p className="text-xs text-gray-400 line-clamp-2 mb-2 leading-relaxed">
                              {reading.preview}
                            </p>
                          )}
                          <div className="flex items-center gap-1.5 text-[10px] text-gray-500">
                            <Calendar className="w-3 h-3" />
                            {formatDate(reading.timestamp)}
                          </div>
                        </div>
                        <button
                          onClick={(e) => {
                            e.stopPropagation();
                            handleDelete(reading);
                          }}
                          className="p-1.5 rounded-lg text-gray-500 hover:text-red-400 hover:bg-red-500/10 transition-colors opacity-0 group-hover:opacity-100"
                          aria-label="حذف"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </motion.div>
                  ))}
                </div>
              )}
            </div>

            {/* Footer */}
            {visibleReadings.length > 0 && (
              <div className="border-t border-white/5 p-3 text-center">
                <p className="text-xs text-gray-500">
                  القراءات محفوظة محلياً على جهازك
                </p>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>

    {/* Detail view modal (outside AnimatePresence to avoid key conflicts) */}
    <ReadingDetailModal reading={selected} onClose={() => setSelected(null)} />
    </>
  );
}

/* ============================================================
   Empty State
   ============================================================ */
function EmptyState() {
  const setSection = useSectionStore((s) => s.setSection);
  return (
    <div className="text-center py-16">
      <div className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500/20 to-amber-500/20 flex items-center justify-center">
        <History className="w-10 h-10 text-purple-300" />
      </div>
      <h3 className="text-lg font-semibold text-white mb-2">لا توجد قراءات محفوظة</h3>
      <p className="text-sm text-gray-400 mb-6 max-w-sm mx-auto">
        ابدأ رحلتك الروحانية اليوم. كل قراءة تقوم بها ستظهر هنا لتعود إليها لاحقاً.
      </p>
      <div className="flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={() => setSection('basir')}
          className="px-4 py-2 rounded-xl bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-purple-500/30 hover:scale-105 transition-transform"
        >
          تحدث مع بصير
        </button>
        <button
          onClick={() => setSection('altarot')}
          className="px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-semibold hover:bg-white/10 transition-colors"
        >
          اسحب بطاقة تاروت
        </button>
      </div>
    </div>
  );
}

/* ============================================================
   Detail Modal - shows full reading content
   ============================================================ */
function ReadingDetailModal({ reading, onClose }: { reading: UnifiedReading | null; onClose: () => void }) {
  // Lock body scroll when detail modal is open
  useBodyScrollLock(!!reading);

  const raw = reading?.raw as Record<string, unknown> | undefined;
  const fields: { label: string; value: string }[] = [];

  if (raw) {
  // Extract meaningful fields based on section
  switch (reading!.section) {
    case 'basir':
      if (Array.isArray(raw)) {
        fields.push({ label: 'عدد الرسائل', value: String(raw.length) });
        const userMsgs = raw.filter((m) => m?.role === 'user');
        if (userMsgs.length > 0) {
          fields.push({ label: 'آخر سؤال', value: String(userMsgs[userMsgs.length - 1]?.content || '').slice(0, 300) });
        }
        const aiMsgs = raw.filter((m) => m?.role === 'assistant');
        if (aiMsgs.length > 0) {
          fields.push({ label: 'آخر رد', value: String(aiMsgs[aiMsgs.length - 1]?.content || '').slice(0, 500) });
        }
      }
      break;
    case 'altarot':
      if (raw.spread) fields.push({ label: 'نوع القراءة', value: String(raw.spread) });
      if (raw.question) fields.push({ label: 'السؤال', value: String(raw.question) });
      if (raw.interpretation) fields.push({ label: 'التفسير', value: String(raw.interpretation) });
      if (raw.cards) {
        try {
          const cards = typeof raw.cards === 'string' ? JSON.parse(raw.cards) : raw.cards;
          if (Array.isArray(cards)) {
            fields.push({ label: 'البطاقات', value: cards.map((c: Record<string, unknown>) => c?.name || '').filter(Boolean).join('، ') });
          }
        } catch { /* ignore */ }
      }
      break;
    case 'tafsiralahlam':
      if (raw.dreamText) fields.push({ label: 'الحلم', value: String(raw.dreamText) });
      if (raw.interpretation) fields.push({ label: 'التفسير', value: String(raw.interpretation) });
      if (raw.advice) fields.push({ label: 'نصيحة', value: String(raw.advice) });
      if (raw.category) fields.push({ label: 'الفئة', value: String(raw.category) });
      if (raw.symbols && Array.isArray(raw.symbols)) {
        fields.push({ label: 'الرموز', value: raw.symbols.map((s: Record<string, unknown>) => s?.name || s).join('، ') });
      }
      break;
    case 'qiraatalkaf':
    case 'qiraatalfanjan':
    case 'treasure':
      if (raw.analysis) fields.push({ label: 'التحليل', value: String(raw.analysis) });
      if (raw.advice) fields.push({ label: 'نصيحة', value: String(raw.advice) });
      if (raw.location) fields.push({ label: 'الموقع', value: String(raw.location) });
      if (raw.symbols && Array.isArray(raw.symbols)) {
        fields.push({ label: 'الرموز', value: raw.symbols.map((s: Record<string, unknown>) => s?.name || s).join('، ') });
      }
      if (raw.lines && Array.isArray(raw.lines)) {
        fields.push({ label: 'الخطوط', value: raw.lines.map((l: Record<string, unknown>) => `${l?.name}: ${l?.finding || ''}`).join(' | ') });
      }
      break;
    case 'wheel':
      if (raw.modeName) fields.push({ label: 'الوضع', value: String(raw.modeName) });
      if (raw.outcomeText) fields.push({ label: 'النتيجة', value: String(raw.outcomeText) });
      if (raw.advice) fields.push({ label: 'نصيحة', value: String(raw.advice) });
      if (raw.timeframe) fields.push({ label: 'الإطار الزمني', value: String(raw.timeframe) });
      if (raw.sentiment) fields.push({ label: 'الطابع', value: String(raw.sentiment) });
      break;
  }

  } // end if (raw)

  return (
    <AnimatePresence>
      {reading && (
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-[70] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
        onClick={onClose}
      >
          <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          transition={{ type: 'spring', stiffness: 300, damping: 30 }}
          onClick={(e) => e.stopPropagation()}
          className="glass-card glow-border w-full max-w-lg max-h-[80vh] overflow-y-auto overflow-x-hidden modal-scroll !flex !flex-col"
          role="dialog"
          aria-modal="true"
          aria-label="تفاصيل القراءة"
          
        >
          {/* Header */}
          <div className="sticky top-0 z-10 flex items-center justify-between p-5 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl">
            <div className="flex items-center gap-3">
              <div
                className="w-10 h-10 rounded-xl flex items-center justify-center shadow-lg"
                style={{ backgroundColor: `${reading.accentColor}20`, color: reading.accentColor }}
              >
                {reading.icon}
              </div>
              <div>
                <h3 className="text-base font-bold text-white">{reading.title}</h3>
                <p className="text-xs text-gray-400">{formatDate(reading.timestamp)}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
              aria-label="إغلاق"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          {/* Content */}
          <div className="flex-1 overflow-y-auto overflow-x-hidden modal-scroll p-5 space-y-4">
            {fields.length === 0 ? (
              <p className="text-sm text-gray-400 text-center py-8">لا توجد تفاصيل إضافية</p>
            ) : (
              fields.map((field, idx) => (
                <div key={idx}>
                  <label className="block text-xs font-semibold text-gold mb-1.5">
                    {field.label}
                  </label>
                  <p className="text-sm text-gray-300 leading-relaxed whitespace-pre-wrap">
                    {field.value}
                  </p>
                </div>
              ))
            )}
          </div>
        </motion.div>
      </motion.div>
      )}
    </AnimatePresence>
  );
}
