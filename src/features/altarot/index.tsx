'use client';

import { memo, useState, useEffect, useMemo, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Sun, Circle,
  RotateCcw,
  Save,
  Eye,
  Heart,
  Briefcase,
  HeartPulse,
  Coins,
  Wand2,
  Library,
  Search,
  Gem,
  Compass,
  Users,
  BookOpen,
  Sparkles,
  Lightbulb,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import { toast } from 'sonner';
import { cn } from '@/shared/lib/utils';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/dialog';

import { Badge } from '@/shared/ui/badge';
import {
  TAROT_SPREADS,
  TAROT_CARDS,
  drawReading,
  SUIT_INFO,
  type TarotSpread,
  type TarotCard,
  type DrawnCard,
  type SuitType,
} from '@/shared/lib/data/tarot-data';
import { getTarotImagePath, getTarotBackPath } from '@/shared/lib/data/tarot-images';
import { ShareButton } from '@/shared/ui/share-button';

const SECTION_META = getSection('altarot')!; // guaranteed: static lookup for valid SectionId

/* ============================================================
 *  Card Back (وجه البطاقة الخلفي — التصميم الزخرفي)
 * ============================================================ */

const CardBack = memo(function CardBack() {
  return (
    <div className="relative w-full h-full rounded-xl overflow-hidden border-2 border-amber-400/40 shadow-2xl">
      <img
        src={getTarotBackPath()}
        alt="ظهر البطاقة"
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />
      {/* Overlay gradient for depth */}
      <div className="absolute inset-0 bg-black/10" />
    </div>
  );
});

/* ============================================================
 *  Card Face (وجه البطاقة الأمامي — اسم البطاقة ومعناها)
 * ============================================================ */

function getSuitSymbol(suit: SuitType): string {
  if (suit === 'major') return '✦';
  return SUIT_INFO[suit].symbol;
}

function getSuitColor(suit: SuitType): string {
  switch (suit) {
    case 'cups': return 'text-cyan-300';
    case 'pentacles': return 'text-emerald-300';
    case 'swords': return 'text-slate-300';
    case 'wands': return 'text-orange-300';
    case 'major': default: return 'text-amber-200';
  }
}

const SUIT_BORDER: Record<string, string> = {
  major: 'border-amber-400/60',
  cups: 'border-cyan-400/60',
  pentacles: 'border-emerald-400/60',
  swords: 'border-slate-400/60',
  wands: 'border-orange-400/60',
};

const CardFace = memo(function CardFace({ card, isReversed }: { card: DrawnCard['card']; isReversed: boolean }) {
  const imgSrc = getTarotImagePath(card.id, card.suit, card.number);

  return (
    <div
      className={cn(
        'relative w-full h-full rounded-xl overflow-hidden border-2 shadow-2xl',
        SUIT_BORDER[card.suit] || 'border-amber-400/60',
      )}
    >
      <img
        src={imgSrc}
        alt={card.name}
        className="absolute inset-0 w-full h-full object-cover"
        draggable={false}
      />

      {/* Bottom gradient overlay for text readability */}
      <div className="absolute bottom-0 start-0 end-0 h-1/3 bg-gradient-to-t from-black/85 via-black/50 to-transparent" />

      {/* Reversed badge */}
      {isReversed && (
        <div className="absolute top-1.5 end-1.5">
          <span className="text-[8px] px-1.5 py-0.5 rounded-full bg-rose-600/40 text-rose-200 border border-rose-400/50 font-semibold backdrop-blur-sm [transform:rotate(180deg)]">
            ↺ مقلوبة
          </span>
        </div>
      )}

      {/* Card name - bottom */}
      <div className="absolute bottom-1.5 start-0 end-0 text-center px-1">
        <h4 className="text-[11px] sm:text-xs font-bold text-amber-200 leading-tight drop-shadow-lg">
          {card.name}
        </h4>
      </div>
    </div>
  );
});

/* ============================================================
 *  Flip Card Component
 * ============================================================ */

interface FlipCardProps {
  drawn: DrawnCard;
  isFlipped: boolean;
  index: number;
  onClick?: () => void;
}

function FlipCardItem({ drawn, isFlipped, index, onClick }: FlipCardProps) {
  const clickable = Boolean(onClick);
  return (
    <motion.div
      initial={{ opacity: 0, y: 30, scale: 0.9 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      transition={{ duration: 0.5, delay: index * 0.15 }}
      className="flex flex-col items-center gap-3"
    >
      {/* The flip card */}
      <div
        className={cn(
          'flip-card card-3d w-[180px] aspect-[9/16] sm:w-[200px]',
          isFlipped && 'flipped',
          clickable && 'cursor-pointer ring-1 ring-amber-400/20 rounded-xl'
        )}
        onClick={clickable ? onClick : undefined}
        role={clickable ? 'button' : undefined}
        tabIndex={clickable ? 0 : undefined}
        onKeyDown={
          clickable
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClick?.();
                }
              }
            : undefined
        }
        aria-label={
          clickable ? `عرض تفاصيل بطاقة ${drawn.card.name}` : undefined
        }
        title={clickable ? 'اضغط لعرض التفاصيل الكاملة' : undefined}
      >
        <div className="flip-card-inner">
          <div className="flip-card-front">
            <CardBack />
          </div>
          <div
            className="flip-card-back"
            style={{
              transform: `rotateY(180deg) ${drawn.isReversed ? 'rotate(180deg)' : ''}`,
            }}
          >
            <CardFace card={drawn.card} isReversed={drawn.isReversed} />
          </div>
        </div>
      </div>

      {/* Position label - always visible below card */}
      <div className="text-center">
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-500/15 border border-violet-400/30">
          <span className="text-[11px] sm:text-xs text-violet-200 font-semibold">
            {drawn.position}
          </span>
        </div>
      </div>

      {/* Card info (visible after flip) */}
      <AnimatePresence>
        {isFlipped && (
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="text-center min-h-[2.5rem]"
          >
            <p className="text-sm font-bold text-amber-200">{drawn.card.name}</p>
            <p className="text-[10px] text-violet-300/70">
              {drawn.isReversed ? 'مقلوبة' : 'معتدلة'}
              {clickable && (
                <span className="text-amber-300/60"> • اضغط للتفاصيل</span>
              )}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

/* ============================================================
 *  Interpretation Display (عرض التفسير لكل بطاقة)
 * ============================================================ */

interface CardInterpretationProps {
  drawn: DrawnCard;
  index: number;
}

const CardInterpretation = memo(function CardInterpretation({ drawn, index }: CardInterpretationProps) {
  const [activeTab, setActiveTab] = useState<'general' | 'love' | 'career' | 'health' | 'finance' | 'marriage' | 'travel' | 'family' | 'study' | 'spirituality' | 'finalAdvice' | 'directSymbolism'>('general');
  const isReversed = drawn.isReversed;
  const meaning = isReversed ? drawn.card.reversedMeaning : drawn.card.uprightMeaning;

  const getValue = (upright: string, reversed?: string) => {
    return isReversed && reversed ? reversed : upright;
  };

  const tabs: { id: typeof activeTab; label: string; icon: React.ReactNode; value: string }[] = [
    { id: 'general', label: 'عام', icon: <Sun className="w-3.5 h-3.5" />, value: meaning },
    { id: 'love', label: 'الحب', icon: <Heart className="w-3.5 h-3.5" />, value: getValue(drawn.card.love, drawn.card.reversedLove) },
    { id: 'career', label: 'العمل', icon: <Briefcase className="w-3.5 h-3.5" />, value: getValue(drawn.card.career, drawn.card.reversedCareer) },
    { id: 'health', label: 'الصحة', icon: <HeartPulse className="w-3.5 h-3.5" />, value: getValue(drawn.card.health, drawn.card.reversedHealth) },
    { id: 'finance', label: 'المال', icon: <Coins className="w-3.5 h-3.5" />, value: getValue(drawn.card.finance, drawn.card.reversedFinance) },
    ...(drawn.card.marriage ? [{ id: 'marriage' as const, label: 'الزواج', icon: <Gem className="w-3.5 h-3.5" />, value: getValue(drawn.card.marriage, drawn.card.reversedMarriage) }] : []),
    ...(drawn.card.travel ? [{ id: 'travel' as const, label: 'السفر', icon: <Compass className="w-3.5 h-3.5" />, value: getValue(drawn.card.travel, drawn.card.reversedTravel) }] : []),
    ...(drawn.card.family ? [{ id: 'family' as const, label: 'العائلة والأسرة والأطفال', icon: <Users className="w-3.5 h-3.5" />, value: getValue(drawn.card.family, drawn.card.reversedFamily) }] : []),
    ...(drawn.card.study ? [{ id: 'study' as const, label: 'الدراسة والتعلم', icon: <BookOpen className="w-3.5 h-3.5" />, value: getValue(drawn.card.study, drawn.card.reversedStudy) }] : []),
    ...(drawn.card.spirituality ? [{ id: 'spirituality' as const, label: 'الروحانية والتأمل', icon: <Sparkles className="w-3.5 h-3.5" />, value: getValue(drawn.card.spirituality, drawn.card.reversedSpirituality) }] : []),
    ...(drawn.card.finalAdvice ? [{ id: 'finalAdvice' as const, label: 'النصيحة النهائية', icon: <Lightbulb className="w-3.5 h-3.5" />, value: getValue(drawn.card.finalAdvice, drawn.card.reversedFinalAdvice) }] : []),
    ...(drawn.card.directSymbolism ? [{ id: 'directSymbolism' as const, label: 'الرمزية المعنى المباشر', icon: <Eye className="w-3.5 h-3.5" />, value: drawn.card.directSymbolism }] : []),
  ];

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: index * 0.1 }}
      className="glass-card glow-border p-4 sm:p-5"
    >
      {/* Header */}
      <div className="flex flex-wrap items-start gap-3 mb-4">
        <div
          className={cn(
            'w-10 h-10 rounded-xl flex items-center justify-center text-lg font-bold shrink-0',
            drawn.card.arcana === 'major'
              ? 'bg-gradient-to-br from-amber-400 to-amber-600 text-black'
              : 'bg-gradient-to-br from-violet-500 to-purple-700 text-white'
          )}
        >
          {drawn.card.arcana === 'major'
            ? drawn.card.number
            : getSuitSymbol(drawn.card.suit)}
        </div>
        <div className="flex-1 min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <h5 className="text-base sm:text-lg font-bold text-amber-200">
              {drawn.card.name}
            </h5>
            <span className="text-[10px] text-violet-300/60 italic">({drawn.card.nameEn})</span>
          </div>
          <p className="text-xs text-violet-300/70 mt-0.5">
            <span className="font-semibold text-violet-200">الموقع:</span> {drawn.position}
            <span className="mx-2 text-violet-400/30">•</span>
            <span
              className={cn(
                'font-semibold',
                isReversed ? 'text-rose-300' : 'text-emerald-300'
              )}
            >
              {isReversed ? 'مقلوبة' : 'معتدلة'}
            </span>
          </p>
        </div>
      </div>

      {/* Tabs */}
      <div className="flex flex-wrap gap-1.5 mb-3">
        {tabs.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={cn(
              'inline-flex items-center gap-1 px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
              activeTab === tab.id
                ? 'bg-violet-500/30 text-amber-200 border border-violet-400/40'
                : 'bg-white/[0.03] text-violet-300/70 border border-white/5 hover:bg-white/5'
            )}
          >
            {tab.icon}
            {tab.label}
          </button>
        ))}
      </div>

      {/* Active tab content */}
      <div className="bg-black/20 rounded-lg p-3 sm:p-4 border border-white/5">
        <p className="text-sm text-gray-200 leading-relaxed">
          {tabs.find((t) => t.id === activeTab)?.value}
        </p>
      </div>

      {/* Symbolism footnote */}
      <div className="mt-3 pt-3 border-t border-white/5">
        <p className="text-[11px] text-violet-300/60 italic leading-relaxed">
          <span className="font-semibold text-violet-200">الرمزية:</span> {drawn.card.symbolism}
        </p>
      </div>
    </motion.div>
  );
});

/* ============================================================
 *  Combined Reading (القراءة المجمعة)
 * ============================================================ */

const READING_INTROS = [
  'تكشف لك البطاقات رسالة روحية عميقة،',
  'وفق ما ظهر في القراءة،',
  'حسب التوزيع الذي اخترته،',
  'بحسب ما رصدته البطاقة،',
];

function CombinedReading({ cards }: { cards: DrawnCard[] }) {
  const [intro] = useState(() => READING_INTROS[Math.floor(Math.random() * READING_INTROS.length)]);

  const reading = useMemo(() => {
    if (!cards.length) return '';
    const cardDescriptions = cards.map((d) => {
      const meaning = d.isReversed ? d.card.reversedMeaning : d.card.uprightMeaning;
      const delimiter = meaning.includes('،') ? '،' : meaning.includes('.') ? '.' : null;
      const firstSentence = delimiter ? meaning.split(delimiter)[0] : meaning;
      const status = d.isReversed ? 'مقلوبة' : 'معتدلة';
      return `في موقع «${d.position}» ظهرت بطاقة ${d.card.name} (${status})، وترمز إلى ${firstSentence}.`;
    });
    const closing =
      'تذكّر أن التاروت مرآة لطاقتك الحالية، وأنت سيد قراراتك. اجعل هذه القراءة منارة لإضاءة طريقك، لا قيداً يحدّ من إرادتك.';
    return `${intro} ${cardDescriptions.join(' ')} ${closing}`;
  }, [cards, intro]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card glow-border-gold p-5 sm:p-7"
    >
      <div className="flex items-center gap-2 mb-4">
        <Wand2 className="w-5 h-5 text-amber-300" />
        <h3 className="text-lg sm:text-xl font-bold text-gold">
          القراءة المجمعة
        </h3>
      </div>
      <p className="text-sm sm:text-base text-gray-200 leading-loose text-start">
        {reading}
      </p>
    </motion.div>
  );
}

/* ============================================================
 *  Celtic Cross Layout (الصليب السلتي — التوزيع التقليدي)
 *  Renders the 10 cards in the traditional Celtic Cross pattern:
 *  - Central cross formation (cards 1-6) with card 2 rotated 90°
 *  - Vertical "staff" on the right (cards 7-10, bottom→top)
 * ============================================================ */

interface CelticPositionMeta {
  num: number;
  meaning: string;
}

/** دلالات المواضع العشرة في الصليب السلتي التقليدي */
const CELTIC_POSITION_META: CelticPositionMeta[] = [
  { num: 1, meaning: 'حالتك الراهنة والموقف الذي تعيشه الآن' },
  { num: 2, meaning: 'التحدي أو العائق الرئيسي الذي يواجهك' },
  { num: 3, meaning: 'أحداث الماضي القريب التي شكّلت وضعك الحالي' },
  { num: 4, meaning: 'ما ينتظرك في المستقبل القريب' },
  { num: 5, meaning: 'ما يحيط بوعيك وأفكارك الواعية' },
  { num: 6, meaning: 'ما يخفيه عقلك الباطن ومشاعرك العميقة' },
  { num: 7, meaning: 'نصيحتك لنفسك والموقف الذي ينبغي اتخاذه' },
  { num: 8, meaning: 'العوامل والأشخاص المحيطين بك ومؤثراتهم' },
  { num: 9, meaning: 'ما تطمع إليه وما تخشاه في آنٍ واحد' },
  { num: 10, meaning: 'المصير والنتيجة النهائية المحتومة' },
];

interface CelticCardSlotProps {
  drawn: DrawnCard;
  meta: CelticPositionMeta;
  isFlipped: boolean;
  index: number;
  onClick?: () => void;
  /** When true, the slot is rendered without the badge/label header (used for the rotated challenge card overlay). */
  isOverlay?: boolean;
  /** When true, the card itself is rotated 90° (for mobile rendering of the challenge card). */
  isRotated?: boolean;
  /** Compact sizing used by the overlay (smaller card to fit within card 1's bounds). */
  overlay?: boolean;
}

/** A single position slot: badge + flip card + label/meaning */
function CelticCardSlot({
  drawn,
  meta,
  isFlipped,
  index,
  onClick,
  isOverlay = false,
  isRotated = false,
  overlay = false,
}: CelticCardSlotProps) {
  const clickable = Boolean(onClick);
  const isChallenge = meta.num === 2;

  // Standard card sizing — slightly smaller than the default FlipCardItem to fit the cross grid
  const cardSize = overlay
    ? 'w-[84px] aspect-[9/16] sm:w-[95px]'
    : 'w-[150px] aspect-[9/16] sm:w-[170px]';

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.85 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ duration: 0.45, delay: index * 0.12 }}
      className="flex flex-col items-center gap-2"
    >
      {/* The flip card (with optional 90° rotation for the challenge position) */}
      <div
        className={cn(
          'flip-card',
          // Skip the 3D hover tilt on the rotated challenge card so the rotation is preserved on hover
          !(isRotated || overlay) && 'card-3d',
          cardSize,
          isFlipped && 'flipped',
          isChallenge && 'ring-2 ring-rose-400/60 rounded-xl shadow-rose-500/10 shadow-lg',
          clickable && 'cursor-pointer ring-1 ring-amber-400/30 rounded-xl'
        )}
        style={isRotated ? { transform: 'rotate(90deg)' } : undefined}
        onClick={clickable ? onClick : undefined}
        role={clickable ? 'button' : undefined}
        tabIndex={clickable ? 0 : undefined}
        aria-label={
          clickable ? `عرض تفاصيل بطاقة ${drawn.card.name}` : undefined
        }
        title={clickable ? 'اضغط لعرض التفاصيل الكاملة' : undefined}
        onKeyDown={
          clickable
            ? (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  onClick?.();
                }
              }
            : undefined
        }
      >
        <div className="flip-card-inner">
          <div className="flip-card-front">
            <CardBack />
          </div>
          <div
            className="flip-card-back"
            style={{
              transform: `rotateY(180deg) ${drawn.isReversed ? 'rotate(180deg)' : ''}`,
            }}
          >
            <CardFace card={drawn.card} isReversed={drawn.isReversed} />
          </div>
        </div>
      </div>

      {/* Position badge + name — always visible below card (hidden for overlay challenge card) */}
      {!isOverlay && (
        <div className="flex flex-col items-center gap-1 text-center min-h-[2.5rem]">
          <div className="w-7 h-7 sm:w-8 sm:h-8 rounded-full bg-gradient-to-br from-violet-500 to-purple-700 flex items-center justify-center shadow-md ring-1 ring-violet-300/30">
            <span className="text-[11px] sm:text-xs font-bold text-white">
              {meta.num}
            </span>
          </div>
          <span className="text-[11px] sm:text-xs text-gold font-semibold leading-tight">
            {drawn.position}
          </span>
        </div>
      )}

      {/* Card info + meaning (visible after flip) */}
      <AnimatePresence>
        {isFlipped && (
          <motion.div
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className={cn(
              'text-center',
              overlay ? 'max-w-[130px]' : 'max-w-[170px]',
              !isOverlay && 'min-h-[3.5rem]'
            )}
          >
            <p className="text-xs font-bold text-amber-200 leading-tight">
              {drawn.card.name}
            </p>
            <p className="text-[10px] text-violet-300/70">
              {drawn.isReversed ? 'مقلوبة' : 'معتدلة'}
            </p>
            <p className="text-[10px] text-violet-200/60 leading-snug mt-1">
              {meta.meaning}
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

interface CelticCrossLayoutProps {
  cards: DrawnCard[];
  flippedIndices: Set<number>;
  readingState: 'drawing' | 'revealed';
  onCardClick: (card: TarotCard) => void;
  onCardFlip: (idx: number) => void;
}

/** Traditional Celtic Cross layout — cross formation + vertical staff */
function CelticCrossLayout({
  cards,
  flippedIndices,
  readingState,
  onCardClick,
  onCardFlip,
}: CelticCrossLayoutProps) {
  const handleClick = (idx: number) => {
    if (readingState === 'drawing') {
      if (flippedIndices.has(idx)) return undefined;
      return () => onCardFlip(idx);
    }
    if (readingState === 'revealed') return () => onCardClick(cards[idx]!.card);
    return undefined;
  };

  // Helper to render a standard slot
  const slot = (idx: number) => (
    <CelticCardSlot
      drawn={cards[idx]!}
      meta={CELTIC_POSITION_META[idx]!}
      isFlipped={flippedIndices.has(idx)}
      index={idx}
      onClick={handleClick(idx)}
    />
  );

  return (
    <div className="glass-card glow-border p-4 sm:p-6 lg:p-8 overflow-visible">
      {/* ====== Desktop / tablet: traditional cross + staff layout ====== */}
      <div className="hidden md:flex justify-center items-start gap-8 lg:gap-14">
        {/* Cross formation (3×3 grid) */}
        <div className="grid grid-cols-3 grid-rows-3 gap-3 lg:gap-5">
          {/* Row 1: card 5 — Crown / Conscious (above center) */}
          <div className="col-start-2 row-start-1 flex items-end justify-center">
            {slot(4)}
          </div>

          {/* Row 2: card 3 (left), card 1+2 (center), card 4 (right) */}
          <div className="col-start-1 row-start-2 flex items-center justify-center">
            {slot(2)}
          </div>

          {/* Center cell: card 1 (Present) + card 2 (Challenge) rotated overlapping */}
          <div className="col-start-2 row-start-2 relative flex items-center justify-center">
            {slot(0)}
            {/* Card 2 — Challenge, rotated 90°, overlapping card 1 */}
            <div className="absolute start-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 rtl:translate-x-1/2 z-20 pointer-events-none">
              {/* Position badge for the challenge card — placed to the side */}
              <div className="flex flex-col items-center gap-1 mb-1">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-rose-500 to-rose-700 flex items-center justify-center shadow-md ring-1 ring-rose-300/40 pointer-events-auto">
                  <span className="text-[10px] font-bold text-white">2</span>
                </div>
              </div>
              <div className="pointer-events-auto" style={{ transform: 'rotate(90deg)' }}>
                <CelticCardSlot
                  drawn={cards[1]!}
                  meta={CELTIC_POSITION_META[1]!}
                  isFlipped={flippedIndices.has(1)}
                  index={1}
                  isOverlay
                  overlay
                  onClick={handleClick(1)}
                />
              </div>
            </div>
          </div>

          <div className="col-start-3 row-start-2 flex items-center justify-center">
            {slot(3)}
          </div>

          {/* Row 3: card 6 — Unconscious (below center) */}
          <div className="col-start-2 row-start-3 flex items-start justify-center">
            {slot(5)}
          </div>
        </div>

        {/* Staff (vertical column on the right) — cards 10 (top) → 7 (bottom) */}
        <div className="flex flex-col gap-2 lg:gap-3">
          {slot(9)} {/* 10 — Final Outcome (top) */}
          {slot(8)} {/* 9 — Hopes & Fears */}
          {slot(7)} {/* 8 — External Influences */}
          {slot(6)} {/* 7 — Advice to Self (bottom) */}
        </div>
      </div>

      {/* ====== Mobile: simpler 2-column grid (all cards displayed normally) ====== */}
      <div className="md:hidden grid grid-cols-2 gap-3 max-w-md mx-auto">
        {cards.map((drawn, idx) => (
          <CelticCardSlot
            key={`mobile-${drawn.card.id}-${idx}`}
            drawn={drawn}
            meta={CELTIC_POSITION_META[idx]!}
            isFlipped={flippedIndices.has(idx)}
            index={idx}
            onClick={handleClick(idx)}
          />
        ))}
      </div>

      {/* Drawing indicator */}
      {readingState === 'drawing' && (
        <div className="text-center mt-6">
          <motion.div
            animate={{ opacity: [0.5, 1, 0.5] }}
            transition={{ duration: 1.5, repeat: Infinity }}
            className="inline-flex items-center gap-2 text-violet-300"
          >
            <Eye className="w-4 h-4" />
            <span className="text-sm">تنكشف البطاقات في مواضعها...</span>
          </motion.div>
        </div>
      )}

      {/* Position legend / overview */}
      <div className="mt-8 pt-5 border-t border-white/5">
        <div className="flex items-center gap-2 mb-4 justify-center">
          <Sun className="w-4 h-4 text-amber-300" />
          <h4 className="text-sm sm:text-base font-bold text-gold">
            دلالات المواضع العشرة في الصليب السلتي
          </h4>
        </div>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-2 text-xs">
          {CELTIC_POSITION_META.map((m) => (
            <div
              key={m.num}
              className={cn(
                'flex items-start gap-2 rounded-lg p-2.5 border',
                m.num === 2
                  ? 'bg-rose-500/5 border-rose-400/20'
                  : 'bg-white/[0.03] border-white/5'
              )}
            >
              <span
                className={cn(
                  'shrink-0 w-6 h-6 rounded-full flex items-center justify-center text-[10px] font-bold text-white',
                  m.num === 2
                    ? 'bg-gradient-to-br from-rose-500 to-rose-700'
                    : 'bg-gradient-to-br from-violet-500 to-purple-700'
                )}
              >
                {m.num}
              </span>
              <span className="text-violet-200/80 leading-snug">{m.meaning}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================
 *  Spread Selector Card
 * ============================================================ */

interface SpreadCardProps {
  spread: TarotSpread;
  onSelect: () => void;
}

const SpreadCard = memo(function SpreadCard({ spread, onSelect }: SpreadCardProps) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ y: -4 }}
      onClick={onSelect}
      className="glass-card p-5 text-start relative overflow-hidden transition-all cursor-pointer hover:glow-border hover:border-amber-400/40 border border-white/5 hover:bg-amber-500/5"
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 rounded-xl flex items-center justify-center shrink-0 bg-gradient-to-br from-amber-400 to-amber-600 text-black">
            <Sun className="w-5 h-5" />
          </div>
          <h4 className="text-base font-bold text-amber-200">{spread.name}</h4>
        </div>
        <span className="shrink-0 text-[10px] px-2 py-1 rounded-full bg-violet-500/15 border border-violet-400/30 text-violet-200">
          {spread.cardCount} بطاقة
        </span>
      </div>

      <p className="text-xs sm:text-sm text-gray-300/80 leading-relaxed mb-3">
        {spread.description}
      </p>

      {/* Positions preview */}
      <div className="flex flex-wrap gap-1.5">
        {spread.positions.slice(0, 5).map((pos, idx) => (
          <span
            key={idx}
            className="text-[10px] px-2 py-0.5 rounded bg-white/5 border border-white/5 text-violet-200/80"
          >
            {pos}
          </span>
        ))}
        {spread.positions.length > 5 && (
          <span className="text-[10px] px-2 py-0.5 text-violet-300/60">
            +{spread.positions.length - 5}
          </span>
        )}
      </div>
    </motion.button>
  );
});

/* ============================================================
 *  Card Detail Dialog (نافذة تفاصيل البطاقة)
 *  Reused by both the reading flow (clicking a revealed card) and
 *  the Card Library browser (clicking any card).
 * ============================================================ */

interface CardDetailDialogProps {
  card: TarotCard | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

function CardDetailDialog({ card, open, onOpenChange }: CardDetailDialogProps) {
  const isMajor = card?.arcana === 'major';
  const suitName = isMajor
    ? ''
    : SUIT_INFO[card?.suit as Exclude<SuitType, 'major'>]?.nameAr ?? '';

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="glass-card glow-border max-w-[700px] w-[95vw] max-h-[90vh] overflow-x-hidden overflow-y-auto modal-scroll p-0 gap-0"
        showCloseButton
      >
        {card ? (
        <div dir="rtl" className="flex flex-col min-h-0">
        {/* Header — card visual + meta */}
        <div className="p-5 sm:p-6 pb-4 border-b border-white/10 bg-gradient-to-b from-violet-950/40 to-transparent">
          <div className="flex flex-col sm:flex-row gap-5">
            {/* Large card visual */}
            <div className="w-[220px] aspect-[9/16] sm:w-[260px] shrink-0 mx-auto sm:mx-0">
              <div className="flip-card flipped w-full h-full">
                <div className="flip-card-inner">
                  <div className="flip-card-front">
                    <CardBack />
                  </div>
                  <div className="flip-card-back">
                    <CardFace card={card} isReversed={false} />
                  </div>
                </div>
              </div>
            </div>

            {/* Meta */}
            <div className="flex-1 min-w-0 text-start">
              <DialogHeader className="text-start space-y-1 sm:space-y-2">
                <DialogTitle className="text-2xl sm:text-3xl font-bold text-gold leading-tight">
                  {card.name}
                </DialogTitle>
                <DialogDescription className="text-sm text-violet-300/70 italic tracking-wide">
                  {card.nameEn}
                </DialogDescription>
              </DialogHeader>

              <div className="flex flex-wrap gap-1.5 mt-4 justify-end">
                <Badge
                  variant="outline"
                  className="border-amber-400/40 text-amber-200 bg-amber-500/10"
                >
                  {isMajor ? 'الأسرار الكبرى' : 'الأسرار الصغرى'}
                </Badge>
                {suitName && (
                  <Badge
                    variant="outline"
                    className="border-violet-400/40 text-violet-200 bg-violet-500/10"
                  >
                    {suitName}
                  </Badge>
                )}
                <Badge
                  variant="outline"
                  className="border-violet-400/30 text-violet-100/80 bg-white/5"
                >
                  رقم {card.number}
                </Badge>
              </div>

              <div className="flex flex-wrap gap-1.5 mt-2 justify-end">
                <Badge
                  variant="outline"
                  className="border-sky-400/30 text-sky-200 bg-sky-500/10"
                >
                  العنصر: {card.element}
                </Badge>
                <Badge
                  variant="outline"
                  className="border-amber-400/30 text-amber-200 bg-amber-500/10"
                >
                  الكوكب: {card.planet}
                </Badge>
              </div>
            </div>
          </div>
        </div>

        {/* All card sections — unified scroll (لا nested scroll) */}
        <div className="p-5 sm:p-6 space-y-5">
          {/* General — upright + reversed */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Sun className="w-4 h-4 text-amber-300" />
              <h3 className="text-sm font-bold text-amber-200">عام</h3>
              <span className="text-emerald-300 text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 me-auto">
                ↑ معتدلة
              </span>
            </div>
            <div className="bg-emerald-500/5 border border-emerald-400/20 rounded-lg p-4">
              <span className="text-[11px] text-emerald-200/60 block mb-2">
                المعنى المباشر للبطاقة
              </span>
              <p className="text-sm text-gray-200 leading-relaxed">
                {card.uprightMeaning}
              </p>
            </div>
            <div className="bg-rose-500/5 border border-rose-400/20 rounded-lg p-4">
              <span className="text-[11px] text-rose-200/60 block mb-2">
                ↺ المعنى عند الانعكاس
              </span>
              <p className="text-sm text-gray-200 leading-relaxed">
                {card.reversedMeaning}
              </p>
            </div>
          </div>

          {/* Love */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Heart className="w-4 h-4 text-rose-300" />
              <h3 className="text-sm font-bold text-rose-200">الحب</h3>
              <span className="text-emerald-300 text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 me-auto">
                ↑ معتدلة
              </span>
            </div>
            <div className="bg-emerald-500/5 border border-emerald-400/20 rounded-lg p-4">
              <span className="text-[11px] text-emerald-200/60 block mb-2">
                المعنى المباشر للبطاقة
              </span>
              <p className="text-sm text-gray-200 leading-relaxed">{card.love}</p>
            </div>
            {card.reversedLove ? (
              <div className="bg-rose-500/5 border border-rose-400/20 rounded-lg p-4">
                <span className="text-[11px] text-rose-200/60 block mb-2">
                  ↺ المعنى عند الانعكاس
                </span>
                <p className="text-sm text-gray-200 leading-relaxed">{card.reversedLove}</p>
              </div>
            ) : (
              <div className="bg-amber-500/5 border border-amber-400/20 rounded-lg p-4">
                <span className="text-[11px] text-amber-200/60 block mb-2">
                  ↺ عند الانعكاس: يُطبق المعنى العام للانعكاس الموضح في قسم "عام"
                </span>
              </div>
            )}
          </div>

          {/* Career */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Briefcase className="w-4 h-4 text-amber-300" />
              <h3 className="text-sm font-bold text-amber-200">العمل</h3>
              <span className="text-emerald-300 text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 me-auto">
                ↑ معتدلة
              </span>
            </div>
            <div className="bg-emerald-500/5 border border-emerald-400/20 rounded-lg p-4">
              <span className="text-[11px] text-emerald-200/60 block mb-2">
                المعنى المباشر للبطاقة
              </span>
              <p className="text-sm text-gray-200 leading-relaxed">{card.career}</p>
            </div>
            {card.reversedCareer ? (
              <div className="bg-rose-500/5 border border-rose-400/20 rounded-lg p-4">
                <span className="text-[11px] text-rose-200/60 block mb-2">
                  ↺ المعنى عند الانعكاس
                </span>
                <p className="text-sm text-gray-200 leading-relaxed">{card.reversedCareer}</p>
              </div>
            ) : (
              <div className="bg-amber-500/5 border border-amber-400/20 rounded-lg p-4">
                <span className="text-[11px] text-amber-200/60 block mb-2">
                  ↺ عند الانعكاس: يُطبق المعنى العام للانعكاس الموضح في قسم "عام"
                </span>
              </div>
            )}
          </div>

          {/* Health */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <HeartPulse className="w-4 h-4 text-emerald-300" />
              <h3 className="text-sm font-bold text-emerald-200">الصحة</h3>
              <span className="text-emerald-300 text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 me-auto">
                ↑ معتدلة
              </span>
            </div>
            <div className="bg-emerald-500/5 border border-emerald-400/20 rounded-lg p-4">
              <span className="text-[11px] text-emerald-200/60 block mb-2">
                المعنى المباشر للبطاقة
              </span>
              <p className="text-sm text-gray-200 leading-relaxed">{card.health}</p>
            </div>
            {card.reversedHealth ? (
              <div className="bg-rose-500/5 border border-rose-400/20 rounded-lg p-4">
                <span className="text-[11px] text-rose-200/60 block mb-2">
                  ↺ المعنى عند الانعكاس
                </span>
                <p className="text-sm text-gray-200 leading-relaxed">{card.reversedHealth}</p>
              </div>
            ) : (
              <div className="bg-amber-500/5 border border-amber-400/20 rounded-lg p-4">
                <span className="text-[11px] text-amber-200/60 block mb-2">
                  ↺ عند الانعكاس: يُطبق المعنى العام للانعكاس الموضح في قسم "عام"
                </span>
              </div>
            )}
          </div>

          {/* Finance */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Coins className="w-4 h-4 text-amber-300" />
              <h3 className="text-sm font-bold text-amber-200">المال</h3>
              <span className="text-emerald-300 text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 me-auto">
                ↑ معتدلة
              </span>
            </div>
            <div className="bg-emerald-500/5 border border-emerald-400/20 rounded-lg p-4">
              <span className="text-[11px] text-emerald-200/60 block mb-2">
                المعنى المباشر للبطاقة
              </span>
              <p className="text-sm text-gray-200 leading-relaxed">{card.finance}</p>
            </div>
            {card.reversedFinance ? (
              <div className="bg-rose-500/5 border border-rose-400/20 rounded-lg p-4">
                <span className="text-[11px] text-rose-200/60 block mb-2">
                  ↺ المعنى عند الانعكاس
                </span>
                <p className="text-sm text-gray-200 leading-relaxed">{card.reversedFinance}</p>
              </div>
            ) : (
              <div className="bg-amber-500/5 border border-amber-400/20 rounded-lg p-4">
                <span className="text-[11px] text-amber-200/60 block mb-2">
                  ↺ عند الانعكاس: يُطبق المعنى العام للانعكاس الموضح في قسم "عام"
                </span>
              </div>
            )}
          </div>

          {/* Marriage */}
          {card.marriage && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Gem className="w-4 h-4 text-pink-300" />
                <h3 className="text-sm font-bold text-pink-200">الزواج</h3>
                <span className="text-emerald-300 text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 me-auto">
                  ↑ معتدلة
                </span>
              </div>
              <div className="bg-emerald-500/5 border border-emerald-400/20 rounded-lg p-4">
                <span className="text-[11px] text-emerald-200/60 block mb-2">
                  المعنى المباشر للبطاقة
                </span>
                <p className="text-sm text-gray-200 leading-relaxed">{card.marriage}</p>
              </div>
              {card.reversedMarriage && (
                <div className="bg-rose-500/5 border border-rose-400/20 rounded-lg p-4">
                  <span className="text-[11px] text-rose-200/60 block mb-2">
                    ↺ المعنى عند الانعكاس
                  </span>
                  <p className="text-sm text-gray-200 leading-relaxed">{card.reversedMarriage}</p>
                </div>
              )}
            </div>
          )}

          {/* Travel */}
          {card.travel && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Compass className="w-4 h-4 text-sky-300" />
                <h3 className="text-sm font-bold text-sky-200">السفر</h3>
                <span className="text-emerald-300 text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 me-auto">
                  ↑ معتدلة
                </span>
              </div>
              <div className="bg-emerald-500/5 border border-emerald-400/20 rounded-lg p-4">
                <span className="text-[11px] text-emerald-200/60 block mb-2">
                  المعنى المباشر للبطاقة
                </span>
                <p className="text-sm text-gray-200 leading-relaxed">{card.travel}</p>
              </div>
              {card.reversedTravel && (
                <div className="bg-rose-500/5 border border-rose-400/20 rounded-lg p-4">
                  <span className="text-[11px] text-rose-200/60 block mb-2">
                    ↺ المعنى عند الانعكاس
                  </span>
                  <p className="text-sm text-gray-200 leading-relaxed">{card.reversedTravel}</p>
                </div>
              )}
            </div>
          )}

          {/* Family */}
          {card.family && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Users className="w-4 h-4 text-orange-300" />
                <h3 className="text-sm font-bold text-orange-200">العائلة والأسرة والأطفال</h3>
                <span className="text-emerald-300 text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 me-auto">
                  ↑ معتدلة
                </span>
              </div>
              <div className="bg-emerald-500/5 border border-emerald-400/20 rounded-lg p-4">
                <span className="text-[11px] text-emerald-200/60 block mb-2">
                  المعنى المباشر للبطاقة
                </span>
                <p className="text-sm text-gray-200 leading-relaxed">{card.family}</p>
              </div>
              {card.reversedFamily && (
                <div className="bg-rose-500/5 border border-rose-400/20 rounded-lg p-4">
                  <span className="text-[11px] text-rose-200/60 block mb-2">
                    ↺ المعنى عند الانعكاس
                  </span>
                  <p className="text-sm text-gray-200 leading-relaxed">{card.reversedFamily}</p>
                </div>
              )}
            </div>
          )}

          {/* Study */}
          {card.study && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <BookOpen className="w-4 h-4 text-indigo-300" />
                <h3 className="text-sm font-bold text-indigo-200">الدراسة والتعلم</h3>
                <span className="text-emerald-300 text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 me-auto">
                  ↑ معتدلة
                </span>
              </div>
              <div className="bg-emerald-500/5 border border-emerald-400/20 rounded-lg p-4">
                <span className="text-[11px] text-emerald-200/60 block mb-2">
                  المعنى المباشر للبطاقة
                </span>
                <p className="text-sm text-gray-200 leading-relaxed">{card.study}</p>
              </div>
              {card.reversedStudy && (
                <div className="bg-rose-500/5 border border-rose-400/20 rounded-lg p-4">
                  <span className="text-[11px] text-rose-200/60 block mb-2">
                    ↺ المعنى عند الانعكاس
                  </span>
                  <p className="text-sm text-gray-200 leading-relaxed">{card.reversedStudy}</p>
                </div>
              )}
            </div>
          )}

          {/* Spirituality */}
          {card.spirituality && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Sparkles className="w-4 h-4 text-yellow-300" />
                <h3 className="text-sm font-bold text-yellow-200">الروحانية والتأمل</h3>
                <span className="text-emerald-300 text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 me-auto">
                  ↑ معتدلة
                </span>
              </div>
              <div className="bg-emerald-500/5 border border-emerald-400/20 rounded-lg p-4">
                <span className="text-[11px] text-emerald-200/60 block mb-2">
                  المعنى المباشر للبطاقة
                </span>
                <p className="text-sm text-gray-200 leading-relaxed">{card.spirituality}</p>
              </div>
              {card.reversedSpirituality && (
                <div className="bg-rose-500/5 border border-rose-400/20 rounded-lg p-4">
                  <span className="text-[11px] text-rose-200/60 block mb-2">
                    ↺ المعنى عند الانعكاس
                  </span>
                  <p className="text-sm text-gray-200 leading-relaxed">{card.reversedSpirituality}</p>
                </div>
              )}
            </div>
          )}

          {/* Final Advice */}
          {card.finalAdvice && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Lightbulb className="w-4 h-4 text-amber-300" />
                <h3 className="text-sm font-bold text-amber-200">النصيحة النهائية</h3>
                <span className="text-emerald-300 text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 me-auto">
                  ↑ معتدلة
                </span>
              </div>
              <div className="bg-emerald-500/5 border border-emerald-400/20 rounded-lg p-4">
                <span className="text-[11px] text-emerald-200/60 block mb-2">
                  المعنى المباشر للبطاقة
                </span>
                <p className="text-sm text-gray-200 leading-relaxed">{card.finalAdvice}</p>
              </div>
              {card.reversedFinalAdvice && (
                <div className="bg-rose-500/5 border border-rose-400/20 rounded-lg p-4">
                  <span className="text-[11px] text-rose-200/60 block mb-2">
                    ↺ المعنى عند الانعكاس
                  </span>
                  <p className="text-sm text-gray-200 leading-relaxed">{card.reversedFinalAdvice}</p>
                </div>
              )}
            </div>
          )}

          {/* Direct Symbolism */}
          {card.directSymbolism && (
            <div className="space-y-3">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-violet-300" />
                <h3 className="text-sm font-bold text-violet-200">الرمزية المعنى المباشر للبطاقة</h3>
              </div>
              <div className="bg-emerald-500/5 border border-emerald-400/20 rounded-lg p-4">
                <span className="text-[11px] text-emerald-200/60 block mb-2">
                  المعنى المباشر للبطاقة
                </span>
                <p className="text-sm text-gray-200 leading-relaxed italic">{card.directSymbolism}</p>
              </div>
            </div>
          )}

          {/* Symbolism */}
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Eye className="w-4 h-4 text-violet-300" />
              <h3 className="text-sm font-bold text-violet-200">الرمزية</h3>
              <span className="text-emerald-300 text-xs font-bold px-2 py-0.5 rounded-full bg-emerald-500/15 me-auto">
                ↑ معتدلة
              </span>
            </div>
            <div className="bg-emerald-500/5 border border-emerald-400/20 rounded-lg p-4">
              <span className="text-[11px] text-emerald-200/60 block mb-2">
                المعنى المباشر للبطاقة
              </span>
              <p className="text-sm text-gray-200 leading-relaxed italic">{card.symbolism}</p>
            </div>
            <div className="bg-amber-500/5 border border-amber-400/20 rounded-lg p-4">
              <span className="text-[11px] text-amber-200/60 block mb-2">
                ↺ عند الانعكاس: يُطبق المعنى العام للانعكاس الموضح في قسم "عام"
              </span>
            </div>
          </div>
        </div>
        </div>
        ) : null}
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================
 *  Library Card (بطاقة المكتبة — تظهر وجهها الخلفي ثم تنقلب)
 * ============================================================ */

interface LibraryCardProps {
  card: TarotCard;
  index: number;
  onOpen: (card: TarotCard) => void;
}

const LibraryCard = memo(function LibraryCard({ card, index, onOpen }: LibraryCardProps) {
  const [flipped, setFlipped] = useState(false);
  const timerRef1 = useRef<number | null>(null);
  const timerRef2 = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (timerRef1.current) clearTimeout(timerRef1.current);
      if (timerRef2.current) clearTimeout(timerRef2.current);
    };
  }, []);

  const handleClick = () => {
    if (flipped) return;
    setFlipped(true);
    // Open dialog after the flip animation completes (0.8s CSS transition)
    timerRef1.current = window.setTimeout(() => onOpen(card), 800);
    // Reset flip after dialog is fully open (card is hidden behind overlay)
    timerRef2.current = window.setTimeout(() => setFlipped(false), 1400);
  };

  return (
    <motion.button
      type="button"
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: Math.min(index * 0.015, 0.4), duration: 0.3 }}
      whileHover={{ y: -4 }}
      onClick={handleClick}
      className={cn(
        'flip-card card-3d w-[90px] sm:w-[150px] lg:w-[170px] aspect-[9/16] block bg-transparent border-0 p-0 cursor-pointer',
        flipped && 'flipped'
      )}
      aria-label={`عرض بطاقة ${card.name}`}
      title={card.name}
    >
      <div className="flip-card-inner">
        <div className="flip-card-front">
          <CardBack />
        </div>
        <div className="flip-card-back">
          <CardFace card={card} isReversed={false} />
        </div>
      </div>
    </motion.button>
  );
});

/* ============================================================
 *  Card Library Browser (مكتبة البطاقات — تصفّح كل البطاقات)
 * ============================================================ */

type ArcanaFilter = 'all' | 'major' | 'minor';
type SuitFilter = 'all' | Exclude<SuitType, 'major'>;

interface CardLibraryBrowserProps {
  onOpenCard: (card: TarotCard) => void;
}

function CardLibraryBrowser({ onOpenCard }: CardLibraryBrowserProps) {
  const [arcanaFilter, setArcanaFilter] = useState<ArcanaFilter>('all');
  const [suitFilter, setSuitFilter] = useState<SuitFilter>('all');
  const [search, setSearch] = useState('');

  const filteredCards = useMemo(() => {
    const q = search.trim().toLowerCase();
    return TAROT_CARDS.filter((card) => {
      if (arcanaFilter !== 'all' && card.arcana !== arcanaFilter) return false;
      if (suitFilter !== 'all' && card.suit !== suitFilter) return false;
      if (q) {
        const inAr = card.name.includes(search.trim());
        const inEn = card.nameEn.toLowerCase().includes(q);
        if (!inAr && !inEn) return false;
      }
      return true;
    });
  }, [arcanaFilter, suitFilter, search]);

  const handleArcanaChange = (value: ArcanaFilter) => {
    setArcanaFilter(value);
    // Reset suit filter when switching arcana to avoid empty results
    if (value === 'major') setSuitFilter('all');
  };

  const handleSuitChange = (value: SuitFilter) => {
    setSuitFilter(value);
    if (value !== 'all') setArcanaFilter('minor');
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.2 }}
    >
      <div className="text-center mb-8">
        <div className="inline-flex items-center justify-center w-14 h-14 rounded-2xl bg-gradient-to-br from-violet-500/20 to-amber-500/20 border border-amber-400/30 mb-3">
          <Library className="w-7 h-7 text-amber-300" />
        </div>
        <h2 className="text-2xl sm:text-3xl font-bold text-gold mb-2">
          مكتبة البطاقات
        </h2>
        <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto">
          تصفّح جميع بطاقات التاروت الـ78. اضغط على أي بطاقة لكشفها وعرض
          تفسيرها الكامل.
        </p>
      </div>

      {/* Filters */}
      <div className="glass-card p-4 sm:p-5 mb-6 space-y-4">
        {/* Search */}
        <div className="relative">
          <Search className="absolute end-3 top-1/2 -translate-y-1/2 w-4 h-4 text-violet-300/60 pointer-events-none" />
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ابحث باسم البطاقة (عربي أو إنجليزي)..."
            className="w-full bg-black/30 border border-white/10 rounded-lg py-2.5 pe-10 ps-4 text-sm text-gray-100 placeholder:text-violet-300/40 focus:outline-none focus:border-amber-400/40 focus:bg-black/50 transition-colors"
          />
        </div>

        {/* Arcana filter */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-violet-300/70 ms-1 shrink-0">
            النوع:
          </span>
          {(['all', 'major', 'minor'] as ArcanaFilter[]).map((a) => (
            <button
              key={a}
              type="button"
              onClick={() => handleArcanaChange(a)}
              className={cn(
                'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                arcanaFilter === a
                  ? 'bg-violet-500/30 text-amber-200 border border-violet-400/40'
                  : 'bg-white/[0.03] text-violet-300/70 border border-white/5 hover:bg-white/5'
              )}
            >
              {a === 'all' ? 'الكل' : a === 'major' ? 'الكبرى' : 'الصغرى'}
            </button>
          ))}
        </div>

        {/* Suit filter */}
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-xs text-violet-300/70 ms-1 shrink-0">
            العائلة:
          </span>
          <button
            type="button"
            onClick={() => setSuitFilter('all')}
            className={cn(
              'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
              suitFilter === 'all'
                ? 'bg-violet-500/30 text-amber-200 border border-violet-400/40'
                : 'bg-white/[0.03] text-violet-300/70 border border-white/5 hover:bg-white/5'
            )}
          >
            الكل
          </button>
          {(['cups', 'pentacles', 'swords', 'wands'] as const).map(
            (s) => (
              <button
                key={s}
                type="button"
                onClick={() => handleSuitChange(s)}
                className={cn(
                  'px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1',
                  suitFilter === s
                    ? 'bg-violet-500/30 text-amber-200 border border-violet-400/40'
                    : 'bg-white/[0.03] text-violet-300/70 border border-white/5 hover:bg-white/5'
                )}
              >
                <span className={getSuitColor(s)}>{SUIT_INFO[s].symbol}</span>
                {SUIT_INFO[s].nameAr}
              </button>
            )
          )}
        </div>

        <div className="text-xs text-violet-300/60 pt-1 flex items-center gap-1">
          <Circle className="w-3 h-3" />
          عرض {filteredCards.length} من أصل {TAROT_CARDS.length} بطاقة
        </div>
      </div>

      {/* Cards grid */}
      {filteredCards.length > 0 ? (
        <div className="grid grid-cols-3 sm:grid-cols-4 md:grid-cols-5 lg:grid-cols-6 gap-3 sm:gap-4 justify-items-center ps-1 pe-1 pb-4">
          {filteredCards.map((card, idx) => (
            <LibraryCard
              key={card.id}
              card={card}
              index={idx}
              onOpen={onOpenCard}
            />
          ))}
        </div>
      ) : (
        <div className="text-center py-16">
          <Library className="w-10 h-10 text-violet-400/30 mx-auto mb-3" />
          <p className="text-violet-300/60 text-sm">
            لا توجد بطاقات مطابقة لبحثك
          </p>
          <button
            type="button"
            onClick={() => {
              setSearch('');
              setArcanaFilter('all');
              setSuitFilter('all');
            }}
            className="mt-3 text-xs text-amber-300 hover:text-amber-200 underline underline-offset-4"
          >
            إعادة ضبط الفلاتر
          </button>
        </div>
      )}
    </motion.div>
  );
}

/* ============================================================
 *  Main Section Component
 * ============================================================ */

type ReadingState = 'select' | 'drawing' | 'revealed';
type SectionView = 'reading' | 'library';

export function AltarotSection() {
  const [selectedSpread, setSelectedSpread] = useState<TarotSpread | null>(null);
  const [drawnCards, setDrawnCards] = useState<DrawnCard[]>([]);
  const [readingState, setReadingState] = useState<ReadingState>('select');
  const [flippedIndices, setFlippedIndices] = useState<Set<number>>(new Set());
  const [savedReadingsCount, setSavedReadingsCount] = useState(0);
  const [view, setView] = useState<SectionView>('reading');
  const [dialogCard, setDialogCard] = useState<TarotCard | null>(null);

  // Load saved readings count from localStorage (deferred to avoid cascading renders)
  useEffect(() => {
    const id = window.setTimeout(() => {
      try {
        const stored = localStorage.getItem('altarot-readings');
        if (stored) {
          const arr = JSON.parse(stored);
          if (Array.isArray(arr)) setSavedReadingsCount(arr.length);
        }
      } catch {
        /* ignore */
      }
    }, 0);
    return () => window.clearTimeout(id);
  }, []);

  // Flip a single card when clicked (manual flip, no auto-flip)
  const flipTimerRef = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const drawnCardsLengthRef = useRef(0);
  useEffect(() => { drawnCardsLengthRef.current = drawnCards.length; }, [drawnCards.length]);

  // Cleanup flip timer on unmount
  useEffect(() => {
    return () => {
      clearTimeout(flipTimerRef.current);
    };
  }, []);
  const handleCardFlip = useCallback((idx: number) => {
    setFlippedIndices((prev) => {
      if (prev.has(idx)) return prev;
      return new Set(prev).add(idx);
    });
    clearTimeout(flipTimerRef.current);
    flipTimerRef.current = setTimeout(() => {
      setFlippedIndices((prev) => {
        if (prev.size === drawnCardsLengthRef.current) {
          queueMicrotask(() => setReadingState('revealed'));
        }
        return prev;
      });
    }, 800);
  }, []);

  const handleStartReading = useCallback((spread: TarotSpread) => {
    setSelectedSpread(spread);
    const drawn = drawReading(spread);
    setDrawnCards(drawn);
    setFlippedIndices(new Set());
    setReadingState('drawing');
  }, []);

  const handleReset = useCallback(() => {
    clearTimeout(flipTimerRef.current);
    setDrawnCards([]);
    setFlippedIndices(new Set());
    setReadingState('select');
    setSelectedSpread(null);
  }, []);

  const handleSaveReading = useCallback(() => {
    if (!drawnCards.length || !selectedSpread) return;
    try {
      const stored = localStorage.getItem('altarot-readings');
      const arr = stored ? JSON.parse(stored) : [];
      const newEntry = {
        id: Date.now().toString(),
        spreadId: selectedSpread.id,
        spread: selectedSpread.name,
        date: new Date().toISOString(),
        cards: drawnCards.map((d) => ({
          cardId: d.card.id,
          cardName: d.card.name,
          isReversed: d.isReversed,
          position: d.position,
        })),
      };
      const updated = [newEntry, ...arr];
      localStorage.setItem('altarot-readings', JSON.stringify(updated));
      setSavedReadingsCount(updated.length);
      toast.success('تم حفظ القراءة', {
        description: `تم حفظ قراءتك في الأرشيف (الإجمالي: ${updated.length}).`,
      });
    } catch {
      toast.error('تعذّر الحفظ', {
        description: 'حدث خطأ أثناء حفظ القراءة.',
      });
    }
  }, [drawnCards, selectedSpread]);

  // Build a shareable text representation of the current reading
  const shareableReadingText = useMemo(() => {
    if (!drawnCards.length) return '';
    const parts = drawnCards.map((d) => {
      const meaning = d.isReversed ? d.card.reversedMeaning : d.card.uprightMeaning;
      const status = d.isReversed ? 'مقلوبة' : 'معتدلة';
      return `في موقع «${d.position}» ظهرت بطاقة ${d.card.name} (${status})، وترمز إلى ${meaning}.`;
    });
    return parts.join('\n\n');
  }, [drawnCards]);

  return (
    <div className="relative" >
      <SectionHeader section={SECTION_META}>
        {/* Saved readings badge */}
        {savedReadingsCount > 0 && (
          <div className="mt-6 inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-amber-500/10 border border-amber-400/30">
            <Save className="w-3.5 h-3.5 text-amber-300" />
            <span className="text-xs text-amber-200">
              لديك {savedReadingsCount} قراءة محفوظة
            </span>
          </div>
        )}
      </SectionHeader>

      <div className="max-w-[1400px] mx-auto px-4 sm:px-6 lg:px-8 pb-16">
        {/* Top-level view toggle: reading vs. card library */}
        <div className="flex justify-center mb-8">
          <div className="inline-flex bg-white/[0.03] border border-white/10 rounded-xl p-1 gap-1">
            <button
              type="button"
              onClick={() => setView('reading')}
              className={cn(
                'inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all',
                view === 'reading'
                  ? 'bg-violet-500/30 text-amber-200 shadow-inner border border-violet-400/40'
                  : 'text-violet-300/70 hover:text-violet-200 border border-transparent'
              )}
              aria-pressed={view === 'reading'}
            >
              <Sun className="w-4 h-4" />
              القراءة
            </button>
            <button
              type="button"
              onClick={() => setView('library')}
              className={cn(
                'inline-flex items-center gap-2 px-4 sm:px-5 py-2 sm:py-2.5 rounded-lg text-xs sm:text-sm font-semibold transition-all',
                view === 'library'
                  ? 'bg-violet-500/30 text-amber-200 shadow-inner border border-violet-400/40'
                  : 'text-violet-300/70 hover:text-violet-200 border border-transparent'
              )}
              aria-pressed={view === 'library'}
            >
              <Library className="w-4 h-4" />
              مكتبة البطاقات
            </button>
          </div>
        </div>

        {/* PHASE 1: SPREAD SELECTION */}
        {view === 'reading' && readingState === 'select' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <div className="text-center mb-8">
              <h2 className="text-2xl sm:text-3xl font-bold text-gold mb-2">
                اختر توزيع القراءة
              </h2>
              <p className="text-sm sm:text-base text-gray-400 max-w-2xl mx-auto">
                كل توزيع يكشف زاوية مختلفة من حياتك. اختر ما يناسب سؤالك أو شعورك.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 mb-8">
              {TAROT_SPREADS.map((spread) => (
                <SpreadCard
                  key={spread.id}
                  spread={spread}
                  onSelect={() => handleStartReading(spread)}
                />
              ))}
            </div>

            {/* Stats / info row */}
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
              {[
                { value: '78', label: 'بطاقة تاروت' },
                { value: '22', label: 'سرّ أكبر' },
                { value: '56', label: 'سرّ أصغر' },
                { value: `${TAROT_SPREADS.length}`, label: 'توزيعات قراءة' },
              ].map((stat) => (
                <div
                  key={stat.label}
                  className="glass-card p-4 text-center"
                >
                  <div className="text-2xl sm:text-3xl font-bold text-gradient-gold">
                    {stat.value}
                  </div>
                  <div className="text-xs text-violet-300/70 mt-1">{stat.label}</div>
                </div>
              ))}
            </div>
          </motion.div>
        )}

        {/* PHASE 2 & 3: DRAWING / REVEALED */}
        {view === 'reading' && (readingState === 'drawing' || readingState === 'revealed') && (
          <div>
            {/* Cards display */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              className="mb-8"
            >
              <div className="text-center mb-6">
                <div className="inline-flex items-center gap-3 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-400/30">
                  <Circle className="w-4 h-4 text-amber-300" />
                  <span className="text-sm text-violet-200">
                    توزيع: <span className="font-bold text-amber-200">{selectedSpread?.name}</span>
                  </span>
                  <span className="w-px h-4 bg-violet-400/30" />
                  <motion.button
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={handleReset}
                    className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-violet-500/20 border border-violet-400/40 text-violet-200 hover:bg-violet-500/30 hover:text-white transition-all cursor-pointer"
                  >
                    <RotateCcw className="w-3 h-3" />
                    قراءة جديدة
                  </motion.button>
                </div>
              </div>

              {selectedSpread?.id === 'celtic-cross' ? (
                <CelticCrossLayout
                  cards={drawnCards}
                  flippedIndices={flippedIndices}
                  readingState={readingState === 'drawing' ? 'drawing' : 'revealed'}
                  onCardClick={setDialogCard}
                  onCardFlip={handleCardFlip}
                />
              ) : (
                <>
                  <div
                    className={cn(
                      'flex flex-wrap items-start justify-center gap-4 sm:gap-6 py-4',
                      drawnCards.length > 5 && 'max-w-full overflow-x-auto'
                    )}
                  >
                    {drawnCards.map((drawn, idx) => (
                      <FlipCardItem
                        key={`${drawn.card.id}-${idx}`}
                        drawn={drawn}
                        isFlipped={flippedIndices.has(idx)}
                        index={idx}
                        onClick={
                          readingState === 'drawing'
                            ? () => handleCardFlip(idx)
                            : readingState === 'revealed'
                              ? () => setDialogCard(drawn.card)
                              : undefined
                        }
                      />
                    ))}
                  </div>

                  {readingState === 'drawing' && (
                    <div className="text-center mt-6">
                      <motion.div
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-violet-500/10 border border-violet-400/30"
                      >
                        <Eye className="w-4 h-4 text-violet-300" />
                        <span className="text-sm text-violet-200">
                          {flippedIndices.size < drawnCards.length
                            ? `انقر على البطاقات لكشفها — ${flippedIndices.size}/${drawnCards.length}`
                            : 'اكتملت! جارٍ فتح التفسير...'}
                        </span>
                      </motion.div>
                    </div>
                  )}
                </>
              )}
            </motion.div>

            {/* Interpretations (only after revealed) */}
            {readingState === 'revealed' && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 0.3 }}
                className="space-y-6"
              >
                <div className="text-center">
                  <h3 className="text-2xl sm:text-3xl font-bold text-gradient-gold mb-2">
                    تفسير القراءة
                  </h3>
                  <p className="text-sm text-violet-300/70">
                    تصفّح تفسير كل بطاقة في موضعها حسب جانب الحياة — أو اضغط على أي
                    بطاقة بالأعلى لعرض التفاصيل الكاملة
                  </p>
                </div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                  {drawnCards.map((drawn, idx) => (
                    <CardInterpretation
                      key={`interp-${drawn.card.id}-${idx}`}
                      drawn={drawn}
                      index={idx}
                    />
                  ))}
                </div>

                {/* Combined reading */}
                <CombinedReading cards={drawnCards} />

                {/* Action buttons */}
                <div className="flex flex-wrap items-center justify-center gap-3 pt-4">
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleSaveReading}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold bg-amber-500/15 border border-amber-400/40 text-amber-200 hover:bg-amber-500/25 transition-all"
                  >
                    <Save className="w-4 h-4" />
                    احفظ القراءة
                  </motion.button>
                  <ShareButton
                    title="قراءة التاروت"
                    text={shareableReadingText}
                    section="التاروت"
                    variant="full"
                  />
                  <motion.button
                    whileHover={{ scale: 1.03 }}
                    whileTap={{ scale: 0.97 }}
                    onClick={handleReset}
                    className="inline-flex items-center gap-2 px-5 py-3 rounded-xl font-semibold btn-gradient-purple"
                  >
                    <RotateCcw className="w-4 h-4" />
                    قراءة جديدة
                  </motion.button>
                </div>
              </motion.div>
            )}
          </div>
        )}

        {/* CARD LIBRARY BROWSER */}
        {view === 'library' && (
          <CardLibraryBrowser onOpenCard={setDialogCard} />
        )}

        {/* Card Detail Dialog (used by both reading cards and library) */}
        <CardDetailDialog
          card={dialogCard}
          open={dialogCard !== null}
          onOpenChange={(o) => {
            if (!o) setDialogCard(null);
          }}
        />

        {/* Decorative footer note */}
        <div className="mt-16 text-center">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/[0.03] border border-white/5">
            <Circle className="w-3.5 h-3.5 text-violet-300" />
            <span className="text-xs text-gray-400">
              التاروت مرآة لوعيك، وأنت سيد مصيرك. {TAROT_CARDS.length} بطاقة، {TAROT_SPREADS.length} توزيعات، احتمالات لا نهائية.
            </span>
          </div>
        </div>
      </div>
    </div>
  );
}
