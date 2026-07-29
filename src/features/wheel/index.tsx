'use client';

import { useState, useEffect, useMemo, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Dices,
  Briefcase,
  Heart,
  Coins,
  HeartPulse,
  Plane,
  Users,
  Circle,
  RefreshCw,
  Save,
  History,
  Trash2,
  Clock,
  Lightbulb,
  TrendingUp,
  Minus,
  AlertTriangle,
  type LucideIcon,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import { useIsRtl } from '@/shared/hooks/use-rtl';
import { useBodyScrollLock } from '@/shared/hooks/use-body-scroll-lock';
import {
  WHEEL_MODES,
  WHEEL_SEGMENTS,
  SEGMENT_ANGLE,
  getWheelModeById,
  type WheelMode,
  type WheelOutcome,
  type WheelSentiment,
} from '@/shared/lib/data/wheel-data';
import { cn } from '@/shared/lib/utils';
import { toast } from 'sonner';

const SECTION_META = getSection('wheel')!; // guaranteed: static lookup for valid SectionId

/* ============================================================
 *  Icon map (mode.icon string -> lucide component)
 * ============================================================ */
const ICON_MAP: Record<string, LucideIcon> = {
  Briefcase,
  Heart,
  Coins,
  HeartPulse,
  Plane,
  Users,
  Circle,
};

/* ============================================================
 *  Sentiment visual config
 * ============================================================ */
const SENTIMENT_CONFIG: Record<
  WheelSentiment,
  {
    label: string;
    color: string;
    bg: string;
    border: string;
    text: string;
    icon: LucideIcon;
  }
> = {
  positive: {
    label: 'إيجابي',
    color: '#10b981',
    bg: 'rgba(16, 185, 129, 0.12)',
    border: 'rgba(16, 185, 129, 0.4)',
    text: 'text-emerald-300',
    icon: TrendingUp,
  },
  neutral: {
    label: 'محايد',
    color: '#f0c040',
    bg: 'rgba(240, 192, 64, 0.12)',
    border: 'rgba(240, 192, 64, 0.4)',
    text: 'text-amber-300',
    icon: Minus,
  },
  challenging: {
    label: 'تحذيري',
    color: '#f43f5e',
    bg: 'rgba(244, 63, 94, 0.12)',
    border: 'rgba(244, 63, 94, 0.4)',
    text: 'text-rose-300',
    icon: AlertTriangle,
  },
};

/* ============================================================
 *  History persistence (localStorage)
 * ============================================================ */
const HISTORY_KEY = 'wheel-history-v1';
const MAX_HISTORY = 10;

interface HistoryItem {
  id: string;
  modeId: string;
  modeName: string;
  modeIcon: string;
  modeColor: string;
  outcomeText: string;
  sentiment: WheelSentiment;
  advice: string;
  timeframe: string;
  timestamp: number;
}

function readHistory(): HistoryItem[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.slice(0, MAX_HISTORY);
  } catch {
    return [];
  }
}

function writeHistory(items: HistoryItem[]) {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(items.slice(0, MAX_HISTORY)));
    window.dispatchEvent(new Event('wheel-history-changed'));
  } catch {
    /* ignore */
  }
}

/* ============================================================
 *  SVG wheel geometry helpers
 * ============================================================ */
const CX = 200;
const CY = 200;
const R = 180;
const TEXT_R = 0.62 * R;

/** Build SVG arc path for a single wheel slice (clockwise from top). */
function slicePath(index: number): string {
  const startAngle = index * SEGMENT_ANGLE;
  const endAngle = (index + 1) * SEGMENT_ANGLE;
  const sa = (startAngle * Math.PI) / 180;
  const ea = (endAngle * Math.PI) / 180;
  const x1 = CX + R * Math.sin(sa);
  const y1 = CY - R * Math.cos(sa);
  const x2 = CX + R * Math.sin(ea);
  const y2 = CY - R * Math.cos(ea);
  // largeArc = 0 because each slice is 45° (< 180°), sweep = 1 (clockwise)
  return `M ${CX} ${CY} L ${x1} ${y1} A ${R} ${R} 0 0 1 ${x2} ${y2} Z`;
}

/** Position + rotation for a slice's text label (tangential rotation). */
function textTransform(index: number): { x: number; y: number; rotation: number } {
  const centerAngle = index * SEGMENT_ANGLE + SEGMENT_ANGLE / 2; // slice center
  const angleRad = (centerAngle * Math.PI) / 180;
  const x = CX + TEXT_R * Math.sin(angleRad);
  const y = CY - TEXT_R * Math.cos(angleRad);
  return { x, y, rotation: centerAngle };
}

/** Compute next rotation given current rotation and chosen segment index. */
function computeNextRotation(currentRotation: number, segmentIndex: number): number {
  // Target modulo: rotate so the chosen slice's center aligns with the top pointer.
  // Slice `i` center is at angle (22.5 + i*45) clockwise from top.
  // To bring it to top, rotate by -(22.5 + i*45) ≡ (360 - 22.5 - i*45) mod 360.
  const targetMod = (360 - segmentIndex * SEGMENT_ANGLE - SEGMENT_ANGLE / 2 + 360) % 360;
  const currentMod = ((currentRotation % 360) + 360) % 360;
  let delta = (targetMod - currentMod + 360) % 360;
  // Add at least 5 full spins for drama
  delta += 360 * 5;
  return currentRotation + delta;
}

/* ============================================================
 *  Color helpers - darken/lighten hex colors
 * ============================================================ */
function hexToRgb(hex: string): { r: number; g: number; b: number } {
  const clean = hex.replace('#', '');
  const r = parseInt(clean.substring(0, 2), 16);
  const g = parseInt(clean.substring(2, 4), 16);
  const b = parseInt(clean.substring(4, 6), 16);
  return { r, g, b };
}

function rgbToHex(r: number, g: number, b: number): string {
  const toHex = (n: number) => Math.max(0, Math.min(255, Math.round(n))).toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(b)}`;
}

function darken(hex: string, factor = 0.55): string {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r * factor, g * factor, b * factor);
}

function lighten(hex: string, factor = 0.25): string {
  const { r, g, b } = hexToRgb(hex);
  return rgbToHex(r + (255 - r) * factor, g + (255 - g) * factor, b + (255 - b) * factor);
}

/* ============================================================
 *  Mode Selector Card
 * ============================================================ */
function ModeCard({
  mode,
  selected,
  onSelect,
}: {
  mode: WheelMode;
  selected: boolean;
  onSelect: () => void;
}) {
  const Icon = ICON_MAP[mode.icon] ?? Circle;
  return (
    <button
      type="button"
      onClick={onSelect}
      aria-pressed={selected}
      aria-label={`اختيار وضع ${mode.name}`}
      className={cn(
        'group relative glass-card p-4 sm:p-5 text-center transition-all duration-300 cursor-pointer',
        'hover:translate-y-[-4px]',
        selected && 'glow-border ring-2 ring-offset-0 scale-[1.02]'
      )}
      style={
        selected
          ? {
              borderColor: `${mode.color}80`,
              boxShadow: `0 0 25px ${mode.color}40, inset 0 0 18px ${mode.color}20`,
            }
          : undefined
      }
    >
      {/* Color accent strip */}
      <div
        className="absolute top-0 start-0 end-0 h-1 rounded-t-[20px]"
        style={{
          background: `linear-gradient(90deg, transparent, ${mode.color}, transparent)`,
        }}
      />
      {/* Icon */}
      <div
        className={cn(
          'relative w-12 h-12 sm:w-14 sm:h-14 mx-auto mb-3 rounded-2xl flex items-center justify-center transition-transform duration-300 group-hover:scale-110',
          'bg-gradient-to-br',
          mode.gradient
        )}
        style={{ boxShadow: `0 0 18px ${mode.color}50` }}
      >
        <Icon className="w-6 h-6 sm:w-7 sm:h-7 text-white" />
      </div>
      <h3 className="text-base sm:text-lg font-bold text-white mb-1">{mode.name}</h3>
      <p className="text-[11px] sm:text-xs text-gray-400 line-clamp-2 leading-snug">
        {mode.description.split('،')[0]}
      </p>
      {selected && (
        <motion.div
          layoutId="mode-selector-glow"
          className="absolute -inset-0.5 rounded-[20px] pointer-events-none"
          style={{
            background: `linear-gradient(135deg, ${mode.color}20, transparent)`,
          }}
        />
      )}
    </button>
  );
}

/* ============================================================
 *  The Wheel (SVG)
 * ============================================================ */
interface WheelProps {
  mode: WheelMode;
  rotation: number;
  spinning: boolean;
  winningIndex: number | null;
  onTransitionEnd: (e: React.TransitionEvent) => void;
}

function Wheel({ mode, rotation, spinning, winningIndex, onTransitionEnd }: WheelProps) {
  const Icon = ICON_MAP[mode.icon] ?? Circle;
  const segments = useMemo(() => mode.outcomes, [mode]);

  // Pre-compute slice paths + text positions
  const slices = useMemo(
    () =>
      Array.from({ length: WHEEL_SEGMENTS }, (_, i) => {
        const path = slicePath(i);
        const { x, y, rotation: textRotation } = textTransform(i);
        return {
          path,
          textX: x,
          textY: y,
          textRotation,
          outcome: segments[i]!,
          isWinner: winningIndex === i,
        };
      }),
    [segments, winningIndex]
  );

  // Build unique gradient ids per mode to allow multiple wheels (although we only render one)
  const gradId = useMemo(() => `wheel-grad-${mode.id}`, [mode.id]);
  const glowId = useMemo(() => `wheel-glow-${mode.id}`, [mode.id]);

  const darkerColor = darken(mode.color, 0.45);
  const lighterColor = lighten(mode.color, 0.15);

  return (
    <div className="relative w-full max-w-[440px] mx-auto aspect-square">
      {/* Outer halo */}
      <div
        className="absolute -inset-4 rounded-full blur-2xl opacity-60 pointer-events-none"
        style={{
          background: `radial-gradient(circle, ${mode.color}30 0%, transparent 70%)`,
        }}
      />

      {/* Gold pointer (top, pointing down) */}
      <div className="absolute start-1/2 -translate-x-1/2 rtl:translate-x-1/2 -top-1 z-20 pointer-events-none">
        <svg width="48" height="56" viewBox="0 0 48 56" aria-hidden="true">
          <defs>
            <linearGradient id="pointer-grad" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="55%" stopColor="#f0c040" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <filter id="pointer-shadow" x="-50%" y="-50%" width="200%" height="200%">
              <feDropShadow dx="0" dy="3" stdDeviation="2" floodColor="#000" floodOpacity="0.55" />
            </filter>
          </defs>
          <path
            d="M 24 56 L 4 14 Q 4 4 14 4 L 34 4 Q 44 4 44 14 Z"
            fill="url(#pointer-grad)"
            stroke="#7c2d12"
            strokeWidth="1.5"
            filter="url(#pointer-shadow)"
          />
          {/* Center jewel */}
          <circle cx="24" cy="18" r="5" fill="#fef3c7" opacity="0.85" />
          <circle cx="24" cy="18" r="2" fill="#b45309" />
        </svg>
      </div>

      {/* SVG wheel */}
      <svg
        viewBox="0 0 400 400"
        className="relative w-full h-full"
        style={{ filter: `drop-shadow(0 0 24px ${mode.color}40)` }}
        aria-label={`عجلة ${mode.name}`}
      >
        <defs>
          {/* Radial highlight gradient for each slice color */}
          <radialGradient id={gradId} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={lighterColor} stopOpacity="1" />
            <stop offset="70%" stopColor={mode.color} stopOpacity="1" />
            <stop offset="100%" stopColor={darkerColor} stopOpacity="1" />
          </radialGradient>
          <radialGradient id={`${gradId}-dark`} cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={mode.color} stopOpacity="0.95" />
            <stop offset="70%" stopColor={darkerColor} stopOpacity="1" />
            <stop offset="100%" stopColor="#0a0a0f" stopOpacity="1" />
          </radialGradient>
          {/* Outer rim gold gradient */}
          <linearGradient id={`${gradId}-rim`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#fde68a" />
            <stop offset="40%" stopColor="#f0c040" />
            <stop offset="80%" stopColor="#d97706" />
            <stop offset="100%" stopColor="#92400e" />
          </linearGradient>
          {/* Glow filter for winning slice */}
          <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="6" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        {/* Rotating wheel group */}
        <g
          onTransitionEnd={onTransitionEnd}
          style={{
            transform: `rotate(${rotation}deg)`,
            transformOrigin: '200px 200px',
            transition: 'transform 5s cubic-bezier(0.16, 1, 0.3, 1)',
          }}
        >
          {/* Outer gold rim (thick) */}
          <circle
            cx={CX}
            cy={CY}
            r={R + 12}
            fill="none"
            stroke={`url(#${gradId}-rim)`}
            strokeWidth="10"
          />
          {/* Inner thin gold ring */}
          <circle
            cx={CX}
            cy={CY}
            r={R}
            fill="none"
            stroke="rgba(240, 192, 64, 0.65)"
            strokeWidth="1.5"
          />

          {/* Slices */}
          {slices.map((slice, i) => {
            const isEven = i % 2 === 0;
            const fill = isEven ? `url(#${gradId})` : `url(#${gradId}-dark)`;
            const isWinning = slice.isWinner && !spinning;
            return (
              <g key={i}>
                <path
                  d={slice.path}
                  fill={fill}
                  stroke="rgba(240, 192, 64, 0.45)"
                  strokeWidth="1.5"
                  filter={isWinning ? `url(#${glowId})` : undefined}
                  style={{
                    transition: 'opacity 0.4s ease',
                    opacity: winningIndex !== null && !spinning && !isWinning ? 0.55 : 1,
                  }}
                />
                {/* Text label */}
                <g
                  transform={`translate(${slice.textX}, ${slice.textY}) rotate(${slice.textRotation})`}
                >
                  <text
                    textAnchor="middle"
                    dominantBaseline="middle"
                    style={{
                      fontFamily: 'var(--font-cairo), Tajawal, sans-serif',
                      fontSize: '13px',
                      fontWeight: 700,
                      fill: '#fff',
                      paintOrder: 'stroke',
                      stroke: 'rgba(0,0,0,0.55)',
                      strokeWidth: 0.4,
                    }}
                  >
                    {slice.outcome!.text}
                  </text>
                </g>
                {/* Decorative dot at outer rim of each slice */}
                <circle
                  cx={CX + (R - 14) * Math.sin((i * SEGMENT_ANGLE + SEGMENT_ANGLE / 2) * Math.PI / 180)}
                  cy={CY - (R - 14) * Math.cos((i * SEGMENT_ANGLE + SEGMENT_ANGLE / 2) * Math.PI / 180)}
                  r="3.5"
                  fill="#f0c040"
                  stroke="#7c2d12"
                  strokeWidth="0.8"
                />
              </g>
            );
          })}

          {/* Center hub */}
          <circle cx={CX} cy={CY} r="32" fill="#0a0a0f" stroke={`url(#${gradId}-rim)`} strokeWidth="3" />
          <circle cx={CX} cy={CY} r="26" fill={`url(#${gradId})`} opacity="0.95" />
          <circle cx={CX} cy={CY} r="20" fill="#0a0a0f" />
          {/* Mode icon at center (use foreignObject for lucide) */}
          <foreignObject x={CX - 14} y={CY - 14} width="28" height="28">
            <div style={{ width: 28, height: 28, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
              <Icon style={{ width: 22, height: 22, color: mode.color }} />
            </div>
          </foreignObject>
        </g>

        {/* Decorative tick marks at the rim (outside rotating group, fixed) */}
        {Array.from({ length: 16 }).map((_, i) => {
          const a = (i * (360 / 16)) * Math.PI / 180;
          const x1 = CX + (R + 16) * Math.sin(a);
          const y1 = CY - (R + 16) * Math.cos(a);
          return (
            <circle key={`tick-${i}`} cx={x1} cy={y1} r="1.6" fill="#f0c040" opacity="0.6" />
          );
        })}
      </svg>
    </div>
  );
}

/* ============================================================
 *  Result Modal
 * ============================================================ */
interface ResultModalProps {
  open: boolean;
  mode: WheelMode;
  outcome: WheelOutcome | null;
  onClose: () => void;
  onSpinAgain: () => void;
  onSave: () => void;
  saved: boolean;
}

function ResultModal({
  open,
  mode,
  outcome,
  onClose,
  onSpinAgain,
  onSave,
  saved,
}: ResultModalProps) {
  const Icon = ICON_MAP[mode.icon] ?? Circle;
  const SentimentIcon = outcome ? SENTIMENT_CONFIG[outcome.sentiment].icon : Minus;
  const sentimentCfg = outcome ? SENTIMENT_CONFIG[outcome.sentiment] : SENTIMENT_CONFIG.neutral;

  // Lock body scroll when modal is open
  useBodyScrollLock(open && !!outcome);

  return (
    <AnimatePresence>
      {open && outcome && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          className="fixed inset-0 z-50 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-labelledby="wheel-result-title"
        >
          {/* Backdrop */}
          <div
            className="absolute inset-0 bg-black/70 backdrop-blur-md"
            onClick={onClose}
          />
          {/* Modal card */}
          <motion.div
            initial={{ scale: 0.85, y: 30, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.9, y: 20, opacity: 0 }}
            transition={{ type: 'spring', stiffness: 220, damping: 22, delay: 0.05 }}
            className="relative w-full max-w-md glass-card p-6 sm:p-8 modal-scroll max-h-[85vh] overflow-x-hidden overflow-y-auto"
            style={{
              borderColor: `${mode.color}50`,
              boxShadow: `0 0 60px ${mode.color}40, 0 20px 60px rgba(0,0,0,0.6)`,
            }}
          >
            {/* Glow halo */}
            <div
              className="absolute -inset-1 rounded-[20px] blur-2xl opacity-40 pointer-events-none -z-10"
              style={{ background: `radial-gradient(circle, ${mode.color}40 0%, transparent 70%)` }}
            />

            {/* Close button */}
            <button
              type="button"
              onClick={onClose}
              aria-label="إغلاق"
              className="absolute top-3 end-3 w-9 h-9 rounded-full bg-white/5 hover:bg-white/10 flex items-center justify-center text-gray-400 hover:text-white transition-colors"
            >
              ×
            </button>

            {/* Header: mode icon + name */}
            <div className="flex items-center gap-3 mb-5">
              <div
                className={cn(
                  'w-12 h-12 rounded-2xl flex items-center justify-center bg-gradient-to-br',
                  mode.gradient
                )}
                style={{ boxShadow: `0 0 18px ${mode.color}50` }}
              >
                <Icon className="w-6 h-6 text-white" />
              </div>
              <div>
                <p className="text-xs text-gray-400">نتيجة عجلة</p>
                <h3 id="wheel-result-title" className="text-xl font-bold text-white">
                  {mode.name}
                </h3>
              </div>
            </div>

            {/* Sentiment badge */}
            <div
              className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-bold mb-4"
              style={{
                background: sentimentCfg.bg,
                border: `1px solid ${sentimentCfg.border}`,
                color: sentimentCfg.color,
              }}
            >
              <SentimentIcon className="w-3.5 h-3.5" />
              {sentimentCfg.label}
            </div>

            {/* Result text - large */}
            <div
              className="text-center mb-5 py-5 px-4 rounded-2xl"
              style={{
                background: `linear-gradient(135deg, ${mode.color}18, transparent)`,
                border: `1px solid ${mode.color}40`,
              }}
            >
              <p
                className="text-2xl sm:text-3xl font-bold leading-tight"
                style={{ color: mode.color }}
              >
                {outcome.text}
              </p>
            </div>

            {/* Advice section */}
            <div className="mb-4">
              <div className="flex items-center gap-2 mb-2 text-gold">
                <Lightbulb className="w-4 h-4" />
                <span className="text-sm font-bold">نصيحة العجلة</span>
              </div>
              <p className="text-sm sm:text-base text-gray-200 leading-relaxed">
                {outcome.advice}
              </p>
            </div>

            {/* Timeframe badge */}
            <div className="flex items-center gap-2 mb-6">
              <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-white/10 text-sm">
                <Clock className="w-3.5 h-3.5 text-amber-300" />
                <span className="text-gray-300">الإطار الزمني:</span>
                <span className="text-white font-bold">{outcome.timeframe}</span>
              </div>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col sm:flex-row gap-3">
              <button
                type="button"
                onClick={onSpinAgain}
                className="flex-1 btn-gradient-purple px-5 py-3 rounded-xl font-bold text-white flex items-center justify-center gap-2 disabled:opacity-60"
              >
                <RefreshCw className="w-4 h-4" />
                أدر مرة أخرى
              </button>
              <button
                type="button"
                onClick={onSave}
                disabled={saved}
                className="flex-1 btn-gradient-gold px-5 py-3 rounded-xl font-bold flex items-center justify-center gap-2 disabled:opacity-60"
              >
                {saved ? (
                  <>
                    <Save className="w-4 h-4" />
                    تم الحفظ
                  </>
                ) : (
                  <>
                    <Save className="w-4 h-4" />
                    احفظ النتيجة
                  </>
                )}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ============================================================
 *  History Panel
 * ============================================================ */
interface HistoryPanelProps {
  history: HistoryItem[];
  onClear: () => void;
  onSelect: (item: HistoryItem) => void;
}

function HistoryPanel({ history, onClear, onSelect }: HistoryPanelProps) {
  return (
    <div className="glass-card p-4 sm:p-5">
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <History className="w-5 h-5 text-gold" />
          <h3 className="text-base font-bold text-white">سجل الدورات</h3>
          {history.length > 0 && (
            <span className="text-xs px-2 py-0.5 rounded-full bg-white/10 text-gray-300">
              {history.length}
            </span>
          )}
        </div>
        {history.length > 0 && (
          <button
            type="button"
            onClick={onClear}
            aria-label="مسح السجل"
            className="text-xs text-gray-400 hover:text-rose-300 transition-colors flex items-center gap-1"
          >
            <Trash2 className="w-3.5 h-3.5" />
            مسح
          </button>
        )}
      </div>

      {history.length === 0 ? (
        <div className="text-center py-8 text-gray-500 text-sm">
          <Dices className="w-10 h-10 mx-auto mb-2 opacity-30" />
          <p>لا توجد دورات سابقة بعد</p>
          <p className="text-xs mt-1">أدر العجلة لتبدأ رحلتك</p>
        </div>
      ) : (
        <div className="max-h-96 overflow-y-auto pe-1" >
          <div className="space-y-2.5">
            {history.map((item, _idx) => {
              const Icon = ICON_MAP[item.modeIcon] ?? Circle;
              const sentimentCfg = SENTIMENT_CONFIG[item.sentiment];
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelect(item)}
                  className="w-full text-start glass-card p-3 hover:glow-border transition-all duration-200 group"
                  style={{ borderColor: `${item.modeColor}30` }}
                >
                  <div className="flex items-start gap-3">
                    <div
                      className={cn(
                        'w-8 h-8 shrink-0 rounded-lg flex items-center justify-center bg-gradient-to-br',
                        'opacity-90 group-hover:opacity-100 transition-opacity'
                      )}
                      style={{
                        background: `linear-gradient(135deg, ${item.modeColor}, ${darken(item.modeColor, 0.5)})`,
                      }}
                    >
                      <Icon className="w-4 h-4 text-white" />
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between gap-2 mb-0.5">
                        <span className="text-xs text-gray-400">{item.modeName}</span>
                        <span
                          className="w-2 h-2 rounded-full shrink-0"
                          style={{ background: sentimentCfg.color }}
                          title={sentimentCfg.label}
                        />
                      </div>
                      <p className="text-sm font-bold text-white truncate group-hover:text-gold transition-colors">
                        {item.outcomeText}
                      </p>
                      <p className="text-[10px] text-gray-500 mt-0.5">
                        {new Date(item.timestamp).toLocaleString('ar-EG-u-nu-latn', {
                          day: 'numeric',
                          month: 'short',
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}

/* ============================================================
 *  Main WheelSection
 * ============================================================ */
export function WheelSection() {
  const isRtl = useIsRtl();
  const [selectedModeId, setSelectedModeId] = useState<string>(WHEEL_MODES[0]!.id);
  const [rotation, setRotation] = useState<number>(0);
  const [spinning, setSpinning] = useState<boolean>(false);
  const [winningIndex, setWinningIndex] = useState<number | null>(null);
  const [showResult, setShowResult] = useState<boolean>(false);
  const [savedThisResult, setSavedThisResult] = useState<boolean>(false);
  const [history, setHistory] = useState<HistoryItem[]>([]);
  const [hydrated, setHydrated] = useState<boolean>(false);
  const [previewItem, setPreviewItem] = useState<HistoryItem | null>(null);
  const spinTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const resultTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const selectedMode = useMemo(
    () => getWheelModeById(selectedModeId) ?? WHEEL_MODES[0]!,
    [selectedModeId]
  );

  // Hydrate history from localStorage (deferred to avoid setState-in-effect lint)
  useEffect(() => {
    const id = setTimeout(() => {
      setHistory(readHistory());
      setHydrated(true);
    }, 0);
    return () => clearTimeout(id);
  }, []);

  // Listen for history changes from other tabs / components
  useEffect(() => {
    const handler = () => setHistory(readHistory());
    if (typeof window !== 'undefined') {
      window.addEventListener('wheel-history-changed', handler);
      window.addEventListener('storage', handler);
    }
    return () => {
      if (typeof window !== 'undefined') {
        window.removeEventListener('wheel-history-changed', handler);
        window.removeEventListener('storage', handler);
      }
    };
  }, []);

  // Clean up spin timeout on unmount
  useEffect(() => {
    return () => {
      if (spinTimeoutRef.current) {
        clearTimeout(spinTimeoutRef.current);
      }
      if (resultTimerRef.current) {
        clearTimeout(resultTimerRef.current);
      }
    };
  }, []);

  const currentOutcome = useMemo(() => {
    if (winningIndex === null) return null;
    return selectedMode.outcomes[winningIndex] ?? null;
  }, [winningIndex, selectedMode]);

  const handleModeSelect = useCallback(
    (modeId: string) => {
      if (spinning) return;
      if (modeId === selectedModeId) return;
      setSelectedModeId(modeId);
      setWinningIndex(null);
      setShowResult(false);
      setSavedThisResult(false);
      setPreviewItem(null);
    },
    [spinning, selectedModeId]
  );

  const handleSpin = useCallback(() => {
    if (spinning) return;
    const winningIdx = Math.floor(Math.random() * WHEEL_SEGMENTS);
    const nextRotation = computeNextRotation(rotation, winningIdx);
    setWinningIndex(winningIdx);
    setRotation(nextRotation);
    setSpinning(true);
    setShowResult(false);
    setSavedThisResult(false);
    setPreviewItem(null);

    // Fallback safety: in case onTransitionEnd doesn't fire (e.g. reduced-motion),
    // still end the spin after 5.5s.
    if (spinTimeoutRef.current) clearTimeout(spinTimeoutRef.current);
    spinTimeoutRef.current = setTimeout(() => {
      setSpinning(false);
      setShowResult(true);
    }, 5400);
  }, [spinning, rotation]);

  const handleTransitionEnd = useCallback(
    (e: React.TransitionEvent) => {
      if (e.propertyName !== 'transform') return;
      if (!spinning) return;
      if (spinTimeoutRef.current) {
        clearTimeout(spinTimeoutRef.current);
        spinTimeoutRef.current = null;
      }
      setSpinning(false);
      if (resultTimerRef.current) clearTimeout(resultTimerRef.current);
      resultTimerRef.current = setTimeout(() => {
        setShowResult(true);
      }, 280);
    },
    [spinning]
  );

  const handleSave = useCallback(() => {
    if (!currentOutcome) return;
    const item: HistoryItem = {
      id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
      modeId: selectedMode.id,
      modeName: selectedMode.name,
      modeIcon: selectedMode.icon,
      modeColor: selectedMode.color,
      outcomeText: currentOutcome.text,
      sentiment: currentOutcome.sentiment,
      advice: currentOutcome.advice,
      timeframe: currentOutcome.timeframe,
      timestamp: Date.now(),
    };
    const next = [item, ...history].slice(0, MAX_HISTORY);
    setHistory(next);
    writeHistory(next);
    setSavedThisResult(true);
    toast.success('تم حفظ النتيجة في السجل', {
      description: `${selectedMode.name}: ${currentOutcome.text}`,
    });
  }, [currentOutcome, selectedMode, history]);

  const handleClearHistory = useCallback(() => {
    setHistory([]);
    writeHistory([]);
    toast.info('تم مسح سجل الدورات');
  }, []);

  const handleSelectHistory = useCallback((item: HistoryItem) => {
    setShowResult(false);
    setPreviewItem(item);
  }, []);

  const previewMode = previewItem
    ? getWheelModeById(previewItem.modeId) ?? selectedMode
    : null;
  const previewOutcome: WheelOutcome | null = previewItem
    ? {
        text: previewItem.outcomeText,
        sentiment: previewItem.sentiment,
        advice: previewItem.advice,
        timeframe: previewItem.timeframe,
      }
    : null;

  return (
    <section className="relative min-h-screen pb-16" >
      <SectionHeader section={SECTION_META}>
        <div className="mt-6 flex flex-wrap justify-center gap-2">
          <span className="tag-chip">7 أوضاع</span>
          <span className="tag-chip">56 نتيجة</span>
          <span className="tag-chip">دوران سلس</span>
        </div>
      </SectionHeader>

      <div className="max-w-7xl mx-auto px-4 sm:px-6">
        {/* Mode selector */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="mb-8"
        >
          <h2 className="text-section-title text-center mb-4 text-white">
            اختر <span className="text-gold">جانب الحياة</span> الذي تريد استشارته
          </h2>
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 xl:grid-cols-7 gap-3 sm:gap-4">
            {WHEEL_MODES.map((mode) => (
              <ModeCard
                key={mode.id}
                mode={mode}
                selected={mode.id === selectedModeId}
                onSelect={() => handleModeSelect(mode.id)}
              />
            ))}
          </div>
        </motion.div>

        {/* Main: wheel + history */}
        <div className="grid lg:grid-cols-[1fr_320px] gap-6 lg:gap-8 items-start">
          {/* Wheel area */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="glass-card p-6 sm:p-10"
            style={{ borderColor: `${selectedMode.color}30` }}
          >
            {/* Mode title */}
            <div className="text-center mb-6">
              <h3 className="text-2xl sm:text-3xl font-bold mb-2" style={{ color: selectedMode.color }}>
                {selectedMode.name}
              </h3>
              <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
                {selectedMode.description}
              </p>
            </div>

            {/* Wheel */}
            <Wheel
              mode={selectedMode}
              rotation={rotation}
              spinning={spinning}
              winningIndex={winningIndex}
              onTransitionEnd={handleTransitionEnd}
            />

            {/* Spin button */}
            <div className="mt-8 flex justify-center">
              <button
                type="button"
                onClick={handleSpin}
                disabled={spinning}
                aria-busy={spinning}
                aria-label={spinning ? 'جاري دوران العجلة' : 'أدر العجلة'}
                className={cn(
                  'relative px-8 sm:px-12 py-4 sm:py-5 rounded-2xl font-bold text-lg sm:text-xl',
                  'flex items-center gap-3 transition-all duration-300',
                  spinning
                    ? 'bg-white/5 text-gray-400 cursor-not-allowed'
                    : 'btn-gradient-gold pulse-glow hover:scale-105'
                )}
              >
                {spinning ? (
                  <>
                    <RefreshCw className="w-5 h-5 animate-spin" />
                    جاري الدوران...
                  </>
                ) : (
                  <>
                    <Dices className="w-5 h-5" />
                    أدر العجلة
                  </>
                )}
              </button>
            </div>

            {/* Helper text */}
            <p className="text-center text-xs text-gray-500 mt-4">
              {spinning
                ? 'العجلة تستقر على قدرٍ مكتوب...'
                : 'اضغط على الزر لتبدأ دوران العجلة وتكتشف نتيجتك'}
            </p>
          </motion.div>

          {/* History panel */}
          <motion.div
            initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.4 }}
            className="lg:sticky lg:top-6"
          >
            <HistoryPanel
              history={hydrated ? history : []}
              onClear={handleClearHistory}
              onSelect={handleSelectHistory}
            />
          </motion.div>
        </div>
      </div>

      {/* Result modal */}
      <ResultModal
        open={showResult && !!currentOutcome}
        mode={selectedMode}
        outcome={currentOutcome}
        onClose={() => setShowResult(false)}
        onSpinAgain={() => {
          setShowResult(false);
          setTimeout(() => handleSpin(), 200);
        }}
        onSave={handleSave}
        saved={savedThisResult}
      />

      {/* Preview modal (when clicking history item) */}
      <ResultModal
        open={!!previewItem}
        mode={previewMode ?? selectedMode}
        outcome={previewOutcome}
        onClose={() => setPreviewItem(null)}
        onSpinAgain={() => {
          setPreviewItem(null);
          setTimeout(() => handleSpin(), 200);
        }}
        onSave={() => {
          // Re-save the previewed item as a new entry
          if (!previewOutcome || !previewMode) return;
          const item: HistoryItem = {
            id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
            modeId: previewMode.id,
            modeName: previewMode.name,
            modeIcon: previewMode.icon,
            modeColor: previewMode.color,
            outcomeText: previewOutcome.text,
            sentiment: previewOutcome.sentiment,
            advice: previewOutcome.advice,
            timeframe: previewOutcome.timeframe,
            timestamp: Date.now(),
          };
          const next = [item, ...history].slice(0, MAX_HISTORY);
          setHistory(next);
          writeHistory(next);
          toast.success('تم إعادة حفظ النتيجة');
          setPreviewItem(null);
        }}
        saved={false}
      />

    </section>
  );
}

