'use client';

import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, X, Sun, CornerDownLeft } from 'lucide-react';
import { useSectionStore, SectionId } from '@/shared/lib/section-store';
import { SECTIONS } from '@/shared/lib/sections-data';
import { useBodyScrollLock } from '@/shared/hooks/use-body-scroll-lock';

// Lazy-loaded data cache - only loaded when search modal opens
let _zodiac: Array<{ id: string; name: string; symbol: string; dates: string; element: string; rulingPlanet: string; positiveTraits: string[] }> | null = null;
let _tarot: Array<{ id: string; name: string; nameEn: string; arcana: string; element: string; planet: string; symbolism: string }> | null = null;
let _dreams: Array<{ id: string; name: string; category: string; keywords: string[]; generalMeaning: string }> | null = null;
let _coffee: Array<{ id: string; name: string; category: string; generalMeaning: string }> | null = null;
let _treasure: Array<{ id: string; name: string; category: string; description: string; meaning: string }> | null = null;
let _sodfa: Array<{ id: string; name: string; country: string; city: string; job: string; bio: string; interests: string[] }> | null = null;

async function loadData() {
  if (!_zodiac) {
    const [z, t, d, c, tr, s] = await Promise.all([
      import('@/shared/lib/data/zodiac-data'),
      import('@/shared/lib/data/tarot-data'),
      import('@/shared/lib/data/dream-symbols'),
      import('@/shared/lib/data/coffee-symbols'),
      import('@/shared/lib/data/treasure-symbols'),
      import('@/shared/lib/data/sodfa-profiles'),
    ]);
    _zodiac = z.ZODIAC_SIGNS || [];
    _tarot = t.TAROT_CARDS || [];
    _dreams = d.DREAM_SYMBOLS || [];
    _coffee = c.COFFEE_SYMBOLS || [];
    _treasure = tr.TREASURE_SYMBOLS || [];
    _sodfa = s.SODFA_PROFILES || [];
  }
  return { zodiac: _zodiac, tarot: _tarot, dreams: _dreams, coffee: _coffee, treasure: _treasure, sodfa: _sodfa };
}

/* ============================================================
   Arabic Text Normalization
   ============================================================ */
function normalizeArabic(text: string | undefined | null): string {
  if (!text) return '';
  return text
    .toString()
    .toLowerCase()
    // remove tashkeel/diacritics
    .replace(/[\u0610-\u061A\u064B-\u065F\u0670\u06D6-\u06DC\u06DF-\u06E8\u06EA-\u06ED]/g, '')
    // normalize alef variants -> plain alef
    .replace(/[\u0622\u0623\u0625]/g, '\u0627')
    // ta marbuta -> ha
    .replace(/\u0629/g, '\u0647')
    // alef maqsura -> ya
    .replace(/\u0649/g, '\u064A')
    .replace(/\s+/g, ' ')
    .trim();
}

/* ============================================================
   Types
   ============================================================ */
interface SearchResultItem {
  id: string;
  title: string;
  subtitle: string;
  category: CategoryKey;
  sectionId: SectionId;
  icon: string;
  score: number;
}

interface ResultGroup {
  category: CategoryKey;
  sectionId: SectionId;
  start: number; // flat offset
  items: SearchResultItem[];
}

type CategoryKey =
  | 'sections'
  | 'zodiac'
  | 'tarot'
  | 'dreams'
  | 'coffee'
  | 'treasure'
  | 'profiles';

const CATEGORY_LABELS: Record<CategoryKey, { label: string; emoji: string }> = {
  sections: { label: 'الأقسام', emoji: '🧭' },
  zodiac: { label: 'الأبراج', emoji: '♈' },
  tarot: { label: 'بطاقات التاروت', emoji: '🃏' },
  dreams: { label: 'رموز الأحلام', emoji: '🌙' },
  coffee: { label: 'رموز الفنجان', emoji: '☕' },
  treasure: { label: 'رموز الكنوز', emoji: '🏺' },
  profiles: { label: 'الأعضاء', emoji: '💍' },
};

/* ============================================================
   Scoring & search
   ============================================================ */
function scoreMatch(haystack: string | undefined | null, query: string): number {
  if (!haystack || !query) return 0;
  const h = normalizeArabic(haystack);
  const q = normalizeArabic(query);
  if (!q) return 0;
  if (h === q) return 100;
  if (h.startsWith(q)) return 80;
  if (h.includes(` ${q}`)) return 60;
  if (h.includes(q)) return 40;
  return 0;
}

function buildItem(
  id: string,
  title: string,
  subtitle: string,
  category: CategoryKey,
  sectionId: SectionId,
  icon: string,
  fields: Array<string | string[] | undefined>,
  query: string
): SearchResultItem | null {
  let maxScore = 0;
  for (const field of fields) {
    if (Array.isArray(field)) {
      for (const f of field) {
        const s = scoreMatch(f, query);
        if (s > maxScore) maxScore = s;
      }
    } else {
      const s = scoreMatch(field, query);
      if (s > maxScore) maxScore = s;
    }
  }
  if (maxScore === 0) return null;
  return { id, title, subtitle, category, sectionId, icon, score: maxScore };
}

const MAX_PER_CATEGORY = 5;
const MAX_TOTAL = 30;

async function searchAll(query: string): Promise<ResultGroup[]> {
  const trimmed = query.trim();
  if (!trimmed) return [];

  const groups: ResultGroup[] = [];

  // Load all data lazily
  const data = await loadData();

  // 1. Sections
  try {
    const items: SearchResultItem[] = [];
    for (const s of SECTIONS) {
      const item = buildItem(
        s.id,
        s.name,
        s.shortDesc,
        'sections',
        s.id,
        '🧭',
        [s.name, s.shortDesc, s.longDesc, s.tags],
        trimmed
      );
      if (item) items.push(item);
    }
    items.sort((a, b) => b.score - a.score);
    if (items.length) {
      groups.push({ category: 'sections', sectionId: 'home', start: 0, items: items.slice(0, MAX_PER_CATEGORY) });
    }
  } catch {
    /* ignore */
  }

  // 2. Zodiac
  try {
    const items: SearchResultItem[] = [];
    for (const z of data.zodiac ?? []) {
      const item = buildItem(
        z.id,
        `${z.symbol} ${z.name}`,
        z.dates,
        'zodiac',
        'alabraj',
        z.symbol,
        [z.name, z.symbol, z.dates, z.element, z.rulingPlanet, z.positiveTraits],
        trimmed
      );
      if (item) items.push(item);
    }
    items.sort((a, b) => b.score - a.score);
    if (items.length) {
      groups.push({ category: 'zodiac', sectionId: 'alabraj', start: 0, items: items.slice(0, MAX_PER_CATEGORY) });
    }
  } catch {
    /* ignore */
  }

  // 3. Tarot
  try {
    const items: SearchResultItem[] = [];
    for (const t of data.tarot ?? []) {
      const item = buildItem(
        t.id,
        t.name,
        t.nameEn,
        'tarot',
        'altarot',
        t.arcana === 'major' ? '✨' : '🃏',
        [t.name, t.nameEn, t.element, t.planet, t.symbolism],
        trimmed
      );
      if (item) items.push(item);
    }
    items.sort((a, b) => b.score - a.score);
    if (items.length) {
      groups.push({ category: 'tarot', sectionId: 'altarot', start: 0, items: items.slice(0, MAX_PER_CATEGORY) });
    }
  } catch {
    /* ignore */
  }

  // 4. Dream symbols
  try {
    const items: SearchResultItem[] = [];
    for (const d of data.dreams ?? []) {
      const item = buildItem(
        d.id,
        d.name,
        d.category,
        'dreams',
        'tafsiralahlam',
        '🌙',
        [d.name, d.keywords, d.generalMeaning],
        trimmed
      );
      if (item) items.push(item);
    }
    items.sort((a, b) => b.score - a.score);
    if (items.length) {
      groups.push({ category: 'dreams', sectionId: 'tafsiralahlam', start: 0, items: items.slice(0, MAX_PER_CATEGORY) });
    }
  } catch {
    /* ignore */
  }

  // 5. Coffee symbols
  try {
    const items: SearchResultItem[] = [];
    for (const c of data.coffee ?? []) {
      const item = buildItem(
        c.id,
        c.name,
        c.category,
        'coffee',
        'qiraatalfanjan',
        '☕',
        [c.name, c.category, c.generalMeaning],
        trimmed
      );
      if (item) items.push(item);
    }
    items.sort((a, b) => b.score - a.score);
    if (items.length) {
      groups.push({ category: 'coffee', sectionId: 'qiraatalfanjan', start: 0, items: items.slice(0, MAX_PER_CATEGORY) });
    }
  } catch {
    /* ignore */
  }

  // 6. Treasure symbols
  try {
    const items: SearchResultItem[] = [];
    for (const t of data.treasure ?? []) {
      const item = buildItem(
        t.id,
        t.name,
        t.category,
        'treasure',
        'treasure',
        '🏺',
        [t.name, t.category, t.description, t.meaning],
        trimmed
      );
      if (item) items.push(item);
    }
    items.sort((a, b) => b.score - a.score);
    if (items.length) {
      groups.push({ category: 'treasure', sectionId: 'treasure', start: 0, items: items.slice(0, MAX_PER_CATEGORY) });
    }
  } catch {
    /* ignore */
  }

  // 7. Sodfa profiles
  try {
    const items: SearchResultItem[] = [];
    for (const p of data.sodfa ?? []) {
      const item = buildItem(
        p.id,
        p.name,
        `${p.country} • ${p.job}`,
        'profiles',
        'sodfa',
        '💍',
        [p.name, p.country, p.city, p.job, p.bio, p.interests],
        trimmed
      );
      if (item) items.push(item);
    }
    items.sort((a, b) => b.score - a.score);
    if (items.length) {
      groups.push({ category: 'profiles', sectionId: 'sodfa', start: 0, items: items.slice(0, MAX_PER_CATEGORY) });
    }
  } catch {
    /* ignore */
  }

  // Compute flat offsets + cap total to MAX_TOTAL
  let offset = 0;
  const capped: ResultGroup[] = [];
  for (const g of groups) {
    if (offset >= MAX_TOTAL) break;
    const remaining = MAX_TOTAL - offset;
    const items = g.items.slice(0, remaining);
    capped.push({ ...g, start: offset, items });
    offset += items.length;
  }
  return capped;
}

/* ============================================================
   Popular suggestions (empty state)
   ============================================================ */
const POPULAR_SUGGESTIONS: { label: string; section: SectionId; emoji: string }[] = [
  { label: 'الأبراج', section: 'alabraj', emoji: '♈' },
  { label: 'التاروت', section: 'altarot', emoji: '🃏' },
  { label: 'بصير', section: 'basir', emoji: '✨' },
  { label: 'الأحلام', section: 'tafsiralahlam', emoji: '🌙' },
  { label: 'الفنجان', section: 'qiraatalfanjan', emoji: '☕' },
  { label: 'عجلة الحظ', section: 'wheel', emoji: '🎡' },
];

/* ============================================================
   GlobalSearchModal
   ============================================================ */
export function GlobalSearchModal({
  open,
  onOpenChange,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const [query, setQuery] = useState('');
  const [debouncedQuery, setDebouncedQuery] = useState('');
  const [activeIndex, setActiveIndex] = useState(0);
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // 200ms debounce
  useEffect(() => {
    const t = setTimeout(() => setDebouncedQuery(query), 200);
    return () => clearTimeout(t);
  }, [query]);

  // Autofocus when opened
  useEffect(() => {
    if (!open) return;
    const t = setTimeout(() => inputRef.current?.focus(), 80);
    return () => clearTimeout(t);
  }, [open]);

  // Lock body scroll while open
  useBodyScrollLock(open);

  // Reset internal state after the close animation finishes (event handler, not effect)
  const handleExitComplete = useCallback(() => {
    setQuery('');
    setDebouncedQuery('');
    setActiveIndex(0);
  }, []);

  const [rawGroups, setRawGroups] = useState<ResultGroup[]>([]);

  useEffect(() => {
    if (!debouncedQuery.trim()) return;

    let cancelled = false;
    searchAll(debouncedQuery).then((results) => {
      if (!cancelled) setRawGroups(results);
    }).catch(() => {});

    return () => { cancelled = true; };
  }, [debouncedQuery]);

  const groups = useMemo(
    () => (debouncedQuery.trim() ? rawGroups : []),
    [debouncedQuery, rawGroups],
  );

  const totalCount = useMemo(() => {
    const effectiveGroups = debouncedQuery.trim() ? groups : [];
    return effectiveGroups.reduce((sum, g) => sum + g.items.length, 0);
  }, [debouncedQuery, groups]);

  // Reset active index when the query changes — React-recommended render-time adjustment
  // (avoids setState-in-effect cascading renders).
  const [prevQuery, setPrevQuery] = useState(debouncedQuery);
  if (debouncedQuery !== prevQuery) {
    setPrevQuery(debouncedQuery);
    setActiveIndex(0);
  }

  // Scroll active row into view
  useEffect(() => {
    if (!listRef.current || totalCount === 0) return;
    const el = listRef.current.querySelector<HTMLElement>(`[data-idx="${activeIndex}"]`);
    if (el) el.scrollIntoView({ block: 'nearest' });
  }, [activeIndex, totalCount]);

  const navigate = useCallback(
    (sectionId: SectionId) => {
      try {
        useSectionStore.getState().setSection(sectionId);
      } catch {
        /* noop */
      }
      onOpenChange(false);
    },
    [onOpenChange]
  );

  const handleKeyDown = (e: React.KeyboardEvent<HTMLDivElement>) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      onOpenChange(false);
      return;
    }
    if (totalCount === 0) return;
    if (e.key === 'ArrowDown') {
      e.preventDefault();
      setActiveIndex((i) => (i + 1) % totalCount);
    } else if (e.key === 'ArrowUp') {
      e.preventDefault();
      setActiveIndex((i) => (i - 1 + totalCount) % totalCount);
    } else if (e.key === 'Enter') {
      e.preventDefault();
      // find item at activeIndex across groups
      let remaining = activeIndex;
      for (const g of groups) {
        if (remaining < g.items.length) {
          const item = g.items[remaining];
          if (item) navigate(item.sectionId);
          return;
        }
        remaining -= g.items.length;
      }
    }
  };

  return (
    <AnimatePresence onExitComplete={handleExitComplete}>
      {open && (
        <motion.div
          className="fixed inset-0 z-[90] flex items-start justify-center p-3 sm:p-6 md:pt-[12vh]"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.18 }}
          role="dialog"
          aria-modal="true"
          aria-label="البحث الشامل"
          dir="rtl"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/80 backdrop-blur-md"
            onClick={() => onOpenChange(false)}
            aria-hidden
          />

          {/* Modal */}
          <motion.div
            className="glass-card modal-scroll relative z-10 w-full max-w-2xl rounded-2xl shadow-2xl max-h-[90vh] overflow-y-auto overflow-x-hidden"
            initial={{ opacity: 0, scale: 0.96, y: -8 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: -8 }}
            transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
            onKeyDown={handleKeyDown}
          >
            {/* Search header */}
            <div className="border-b border-white/10 p-3 sm:p-4">
              <div className="relative">
                <Search
                  className="pointer-events-none absolute end-3 top-1/2 h-5 w-5 -translate-y-1/2 text-gold"
                  aria-hidden
                />
                <input
                  ref={inputRef}
                  type="text"
                  value={query}
                  onChange={(e) => setQuery(e.target.value)}
                  placeholder="ابحث في كل الأقسام..."
                  className="glass-input h-12 pe-11! ps-10! text-base sm:text-lg"
                  aria-label="حقل البحث"
                  autoComplete="off"
                  spellCheck={false}
                />
                <button
                  type="button"
                  onClick={() => onOpenChange(false)}
                  className="absolute start-2 top-1/2 -translate-y-1/2 rounded-md p-1.5 text-white/60 transition-colors hover:bg-white/5 hover:text-white"
                  aria-label="إغلاق البحث"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Results body */}
            <div ref={listRef} className="modal-scroll max-h-[60vh] overflow-y-auto overflow-x-hidden px-2 py-2 sm:px-3">
              {debouncedQuery.trim() === '' ? (
                <EmptyState onPick={(s) => navigate(s)} />
              ) : totalCount === 0 ? (
                <NoResultsState />
              ) : (
                <div className="flex flex-col gap-3">
                  {groups.map((group) => {
                    const meta = CATEGORY_LABELS[group.category];
                    return (
                      <section key={group.category} className="flex flex-col">
                        <div className="flex items-center gap-2 px-3 py-1.5 text-xs font-semibold text-white/50">
                          <span aria-hidden>{meta?.emoji}</span>
                          <span>{meta?.label || group.category}</span>
                          <span className="text-white/30">({group.items.length})</span>
                        </div>
                        <ul role="listbox" aria-label={meta?.label}>
                          {group.items.map((item, i) => {
                            const flatIdx = group.start + i;
                            const isActive = flatIdx === activeIndex;
                            return (
                              <li key={`${item.category}-${item.id}`} role="option" aria-selected={isActive}>
                                <button
                                  type="button"
                                  data-idx={flatIdx}
                                  onClick={() => navigate(item.sectionId)}
                                  onMouseEnter={() => setActiveIndex(flatIdx)}
                                  className={`flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-start transition-colors ${
                                    isActive ? 'bg-white/10' : 'hover:bg-white/5'
                                  }`}
                                >
                                  <span
                                    className="flex h-8 w-8 shrink-0 items-center justify-center rounded-md bg-white/5 text-base"
                                    aria-hidden
                                  >
                                    {item.icon}
                                  </span>
                                  <span className="flex min-w-0 flex-1 flex-col">
                                    <span className="truncate text-sm font-medium text-white">{item.title}</span>
                                    {item.subtitle && (
                                      <span className="truncate text-xs text-white/50">{item.subtitle}</span>
                                    )}
                                  </span>
                                  <span className="tag-chip shrink-0 cursor-default">{meta?.label}</span>
                                  {isActive && (
                                    <CornerDownLeft className="h-4 w-4 shrink-0 text-gold rtl:rotate-180" aria-hidden />
                                  )}
                                </button>
                              </li>
                            );
                          })}
                        </ul>
                      </section>
                    );
                  })}
                </div>
              )}
            </div>

            {/* Footer keyboard hints */}
            <div className="flex items-center justify-between gap-2 border-t border-white/10 px-4 py-2.5 text-[11px] text-white/50 sm:px-5">
              <div className="flex flex-wrap items-center gap-3">
                <span className="flex items-center gap-1.5">
                  <kbd className="kbd">↑</kbd>
                  <kbd className="kbd">↓</kbd>
                  <span>للتنقل</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="kbd">Enter</kbd>
                  <span>للاختيار</span>
                </span>
                <span className="flex items-center gap-1.5">
                  <kbd className="kbd">Esc</kbd>
                  <span>للإغلاق</span>
                </span>
              </div>
              <span className="hidden sm:inline" aria-live="polite">
                {totalCount > 0 ? `${totalCount} نتيجة` : ''}
              </span>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ============================================================
   Empty state — popular suggestions
   ============================================================ */
function EmptyState({ onPick }: { onPick: (s: SectionId) => void }) {
  return (
    <div className="flex flex-col items-center gap-4 px-4 py-10 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/5">
        <Sun className="h-6 w-6 text-gold" />
      </div>
      <div>
        <p className="text-sm font-medium text-white">ابحث في كل أقسام صاحب المقام</p>
        <p className="mt-1 text-xs text-white/50">جرّب أحد هذه الاقتراحات الشائعة</p>
      </div>
      <div className="flex flex-wrap items-center justify-center gap-2">
        {POPULAR_SUGGESTIONS.map((s) => (
          <button key={s.section} type="button" onClick={() => onPick(s.section)} className="tag-chip">
            <span aria-hidden>{s.emoji}</span>
            <span>{s.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   No results state
   ============================================================ */
function NoResultsState() {
  return (
    <div className="flex flex-col items-center gap-3 px-4 py-12 text-center">
      <div className="flex h-14 w-14 items-center justify-center rounded-full bg-white/5">
        <Sun className="h-6 w-6 text-white/30" />
      </div>
      <p className="text-sm font-medium text-white">لم يتم العثور على نتائج</p>
      <p className="text-xs text-white/50">حاول بكلمات مختلفة أو تحقق من الإملاء</p>
    </div>
  );
}

export default GlobalSearchModal;
