'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Hand,
  Upload,
  Camera,
  X,
  Sun,
  Trash2,
  History,
  BookOpen,
  AlertCircle,
  CheckCircle2,
  Brain,
  Lightbulb,
  ShieldAlert,
  Eye,
  RefreshCw,
  ChevronLeft,
  Info,
} from 'lucide-react';
import { toast } from 'sonner';

import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/shared/ui/tabs';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/dialog';
import {
  PALM_LINES,
  PALM_MOUNTS,
  PALM_FINGERS,
  PALM_SIGNS,
  HAND_TYPES,
  getPalmLineById,
  type PalmLine,
} from '@/shared/lib/data/palmistry-data';
import { ShareButton } from '@/shared/ui/share-button';
import { cn } from '@/shared/lib/utils';
import { resizeDataUrl } from '@/shared/lib/image-utils';

// ============================================================
//  Constants
// ============================================================

const sectionMeta = getSection('qiraatalkaf')!; // guaranteed: static lookup for valid SectionId

const MAX_IMAGE_BYTES = 5 * 1024 * 1024; // 5MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/jpg', 'image/png', 'image/webp'];
const HISTORY_KEY = 'qiraatalkaf-history-v1';
const HISTORY_EVENT = 'qiraatalkaf-history-changed';

interface DetectedLine {
  name: string;
  finding: string;
  interpretation: string;
}

interface AnalysisResult {
  analysis: string;
  lines: DetectedLine[];
  personality: string;
  advice: string;
  disclaimer: string;
}

interface SavedReading extends AnalysisResult {
  id: string;
  timestamp: number;
  thumb: string; // small data URL preview
}

// ============================================================
//  localStorage helpers (used via useSyncExternalStore)
// ============================================================

function readHistory(): SavedReading[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.filter(
      (x): x is SavedReading =>
        x &&
        typeof x === 'object' &&
        typeof x.id === 'string' &&
        typeof x.timestamp === 'number' &&
        typeof x.analysis === 'string'
    );
  } catch {
    return [];
  }
}

function writeHistory(items: SavedReading[]): void {
  if (typeof window === 'undefined') return;
  try {
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(items));
    window.dispatchEvent(new Event(HISTORY_EVENT));
  } catch {
    /* ignore quota errors */
  }
}

function subscribeHistory(callback: () => void): () => void {
  if (typeof window === 'undefined') return () => {};
  const handler = () => callback();
  window.addEventListener(HISTORY_EVENT, handler);
  window.addEventListener('storage', handler);
  return () => {
    window.removeEventListener(HISTORY_EVENT, handler);
    window.removeEventListener('storage', handler);
  };
}

let cachedSnapshot: SavedReading[] = [];
let hasSnapshot = false;
function getHistorySnapshot(): SavedReading[] {
  if (!hasSnapshot) {
    cachedSnapshot = readHistory();
    hasSnapshot = true;
  }
  return cachedSnapshot;
}
function refreshHistorySnapshot(): SavedReading[] {
  cachedSnapshot = readHistory();
  hasSnapshot = true;
  return cachedSnapshot;
}

// ============================================================
//  Helpers
// ============================================================

function formatArabicDate(ts: number): string {
  try {
    return new Date(ts).toLocaleString('ar-EG-u-nu-latn', {
      dateStyle: 'medium',
      timeStyle: 'short',
    });
  } catch {
    return String(new Date(ts));
  }
}

function fileToDataUrl(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onerror = () => reject(new Error('فشل قراءة الملف'));
    reader.onload = () => {
      const result = reader.result;
      if (typeof result === 'string') resolve(result);
      else reject(new Error('صيغة غير متوقعة'));
    };
    reader.readAsDataURL(file);
  });
}

function validateImageFile(file: File): string | null {
  if (!ACCEPTED_TYPES.includes(file.type)) {
    return 'صيغة الصورة غير مدعومة. الرجاء استخدام JPEG أو PNG أو WebP.';
  }
  if (file.size > MAX_IMAGE_BYTES) {
    return `حجم الصورة ${(
      file.size /
      (1024 * 1024)
    ).toFixed(1)} ميجابايت. الحد الأقصى 5 ميجابايت.`;
  }
  return null;
}

// resizeDataUrl imported from shared/lib/image-utils

// ============================================================
//  Palm SVG illustration component
// ============================================================

function PalmDiagram({
  highlightLine,
  highlightFinger,
  showMounts = false,
  showSigns = false,
  showHandTypes = false,
  activeMountId,
  activeSignId,
  activeHandTypeId,
  size = 280,
}: {
  highlightLine?: string;
  highlightFinger?: string;
  showMounts?: boolean;
  showSigns?: boolean;
  showHandTypes?: boolean;
  activeMountId?: string | null;
  activeSignId?: string | null;
  activeHandTypeId?: string | null;
  size?: number;
}) {
  const vbW = 200;
  const vbH = 250;
  const uid = React.useId().replace(/:/g, '');

  const FINGER_REGIONS: Record<string, {
    path: string;
    outlinePath: string;
    labelX: number;
    labelY: number;
    gradAngle: number;
  }> = {
    thumb: {
      path: 'M 42 38 C 36 45, 32 62, 34 82 C 36 92, 44 96, 54 93 C 50 82, 44 62, 46 44 C 47 38, 50 34, 55 36 Z',
      outlinePath: 'M 55 36 C 50 34, 47 38, 46 44 C 44 62, 50 82, 54 93 C 44 96, 36 92, 34 82 C 32 62, 36 45, 42 38 C 46 33, 52 32, 55 36 Z',
      labelX: 44,
      labelY: 66,
      gradAngle: 135,
    },
    index: {
      path: 'M 72 56 C 68 44, 70 30, 78 24 C 84 20, 92 24, 94 32 C 96 44, 94 56, 90 62 C 84 68, 74 64, 72 56 Z',
      outlinePath: 'M 72 56 C 74 64, 84 68, 90 62 C 94 56, 96 44, 94 32 C 92 24, 84 20, 78 24 C 70 30, 68 44, 72 56 Z',
      labelX: 83,
      labelY: 44,
      gradAngle: 180,
    },
    middle: {
      path: 'M 96 56 C 93 42, 95 28, 102 22 C 108 18, 116 22, 119 30 C 122 42, 120 56, 116 62 C 110 68, 98 64, 96 56 Z',
      outlinePath: 'M 96 56 C 98 64, 110 68, 116 62 C 120 56, 122 42, 119 30 C 116 22, 108 18, 102 22 C 95 28, 93 42, 96 56 Z',
      labelX: 107,
      labelY: 42,
      gradAngle: 180,
    },
    ring: {
      path: 'M 120 56 C 117 44, 119 30, 126 24 C 132 20, 142 24, 144 32 C 146 44, 144 56, 140 62 C 134 68, 122 64, 120 56 Z',
      outlinePath: 'M 120 56 C 122 64, 134 68, 140 62 C 144 56, 146 44, 144 32 C 142 24, 132 20, 126 24 C 119 30, 117 44, 120 56 Z',
      labelX: 132,
      labelY: 44,
      gradAngle: 180,
    },
    little: {
      path: 'M 150 72 C 147 62, 150 50, 157 46 C 164 43, 173 48, 175 56 C 177 66, 175 80, 171 90 C 165 100, 153 94, 150 82 Z',
      outlinePath: 'M 150 72 C 153 94, 165 100, 171 90 C 175 80, 177 66, 175 56 C 173 48, 164 43, 157 46 C 150 50, 147 62, 150 72 Z',
      labelX: 163,
      labelY: 70,
      gradAngle: 135,
    },
  };

  const SIGN_SHAPES: Record<string, { cx: number; cy: number; render: (c: string, isActive: boolean) => React.ReactNode }> = {
    star: {
      cx: 82, cy: 72,
      render: (c, act) => (
        <g>
          <polygon points="82,64 84.5,69 90,69.5 86,73.5 87,79 82,76 77,79 78,73.5 74,69.5 79.5,69"
            fill={c} fillOpacity={act ? 0.6 : 0.35} stroke={c} strokeWidth={act ? 1.2 : 0.8} strokeOpacity={act ? 1 : 0.8} />
          <circle cx="82" cy="72" r={act ? 1.5 : 1.2} fill={c} opacity="0.9" />
        </g>
      ),
    },
    cross: {
      cx: 122, cy: 88,
      render: (c, act) => (
        <g>
          <line x1="117" y1="88" x2="127" y2="88" stroke={c} strokeWidth={act ? 2 : 1.4} strokeLinecap="round" opacity={act ? 1 : 0.85} />
          <line x1="122" y1="83" x2="122" y2="93" stroke={c} strokeWidth={act ? 2 : 1.4} strokeLinecap="round" opacity={act ? 1 : 0.85} />
          <circle cx="122" cy="88" r={act ? 8 : 6} fill="none" stroke={c} strokeWidth="0.5" strokeOpacity={act ? 0.6 : 0.4} />
        </g>
      ),
    },
    triangle: {
      cx: 102, cy: 125,
      render: (c, act) => (
        <g>
          <polygon points="102,118 108,130 96,130"
            fill={c} fillOpacity={act ? 0.45 : 0.25} stroke={c} strokeWidth={act ? 1.2 : 0.9} strokeOpacity={act ? 0.9 : 0.8} strokeLinejoin="round" />
          <circle cx="102" cy="125" r={act ? 1.3 : 1} fill={c} opacity="0.9" />
        </g>
      ),
    },
    square: {
      cx: 142, cy: 145,
      render: (c, act) => (
        <g>
          <rect x="137" y="140" width="10" height="10" rx="1.2" fill={c} fillOpacity={act ? 0.35 : 0.2} stroke={c} strokeWidth={act ? 1.2 : 0.9} strokeOpacity={act ? 0.9 : 0.8} />
          <circle cx="142" cy="145" r={act ? 1.3 : 1} fill={c} opacity="0.9" />
        </g>
      ),
    },
    grille: {
      cx: 62, cy: 105,
      render: (c, act) => (
        <g>
          <rect x="56" y="99" width="12" height="12" rx="1" fill={c} fillOpacity={act ? 0.22 : 0.12} stroke={c} strokeWidth={act ? 1 : 0.7} strokeOpacity={act ? 0.7 : 0.5} />
          {[59, 62, 65].map((x) => <line key={`v${x}`} x1={x} y1={99} x2={x} y2={111} stroke={c} strokeWidth="0.5" opacity="0.5" />)}
          {[102, 105, 108].map((y) => <line key={`h${y}`} x1={56} y1={y} x2={68} y2={y} stroke={c} strokeWidth="0.5" opacity="0.5" />)}
        </g>
      ),
    },
    island: {
      cx: 112, cy: 155,
      render: (c, act) => (
        <g>
          <ellipse cx="112" cy="155" rx={act ? 8 : 7} ry={act ? 6 : 5} fill={c} fillOpacity={act ? 0.25 : 0.15} stroke={c} strokeWidth={act ? 1.2 : 0.9} strokeOpacity={act ? 0.8 : 0.7} />
          <ellipse cx="112" cy="155" rx={act ? 4 : 3.5} ry={act ? 3 : 2.5} fill={c} fillOpacity="0.1" stroke={c} strokeWidth="0.5" strokeOpacity="0.4" />
        </g>
      ),
    },
    circle: {
      cx: 158, cy: 78,
      render: (c, act) => (
        <g>
          <circle cx="158" cy="78" r={act ? 8 : 6.5} fill={c} fillOpacity={act ? 0.25 : 0.15} stroke={c} strokeWidth={act ? 1.3 : 1} strokeOpacity={act ? 0.9 : 0.8} />
          <circle cx="158" cy="78" r={act ? 4 : 3} fill={c} fillOpacity="0.1" stroke={c} strokeWidth="0.5" strokeOpacity="0.4" />
          <circle cx="158" cy="78" r={act ? 1.3 : 1} fill={c} opacity="0.9" />
        </g>
      ),
    },
    trident: {
      cx: 92, cy: 105,
      render: (c, act) => (
        <g>
          <line x1="92" y1="98" x2="92" y2="112" stroke={c} strokeWidth={act ? 1.6 : 1.2} strokeLinecap="round" opacity={act ? 1 : 0.85} />
          <line x1="88" y1="98" x2="88" y2="105" stroke={c} strokeWidth={act ? 1.2 : 0.9} strokeLinecap="round" opacity={act ? 0.9 : 0.7} />
          <line x1="96" y1="98" x2="96" y2="105" stroke={c} strokeWidth={act ? 1.2 : 0.9} strokeLinecap="round" opacity={act ? 0.9 : 0.7} />
          {[88, 92, 96].map((x) => <circle key={x} cx={x} cy={97} r={act ? 1.5 : 1.2} fill={c} opacity={act ? 0.9 : 0.8} />)}
        </g>
      ),
    },
  };

  const STANDARD_PALM_PATH = 'M 60 30 C 50 25, 38 35, 40 55 C 42 70, 48 80, 52 92 C 38 92, 25 100, 22 120 C 18 145, 30 175, 50 195 C 70 215, 100 225, 130 220 C 160 215, 185 195, 190 170 C 195 145, 185 125, 175 115 C 178 95, 175 70, 165 55 C 158 45, 145 40, 138 48 C 135 35, 125 30, 115 35 C 112 30, 102 28, 95 35 C 90 28, 80 28, 75 35 C 68 28, 62 28, 60 30 Z';

  const HAND_PALM_PATHS: Record<string, string> = {
    'earth-hand':
      'M 55 50 C 44 46, 22 52, 24 72 C 26 86, 34 94, 40 104 C 24 104, 10 116, 10 134 C 6 158, 20 184, 44 200 C 66 216, 100 224, 132 220 C 162 216, 190 198, 192 176 C 196 154, 188 136, 180 126 C 182 108, 178 86, 170 74 C 162 64, 150 58, 144 62 C 142 54, 134 50, 126 54 C 124 48, 114 46, 108 50 C 104 44, 94 44, 88 50 C 82 44, 74 44, 55 50 Z',
    'air-hand':
      'M 55 34 C 44 30, 22 36, 24 56 C 26 70, 34 80, 40 90 C 24 90, 10 102, 10 122 C 6 148, 20 178, 44 196 C 66 214, 100 224, 132 220 C 162 216, 190 198, 192 176 C 196 154, 188 136, 180 126 C 182 106, 178 82, 170 68 C 162 58, 150 50, 144 54 C 142 42, 134 36, 126 40 C 124 34, 114 32, 108 38 C 104 32, 94 32, 88 38 C 82 32, 74 32, 55 34 Z',
    'water-hand':
      'M 62 28 C 52 24, 42 32, 44 52 C 46 66, 52 76, 56 88 C 42 88, 30 96, 28 116 C 24 142, 36 172, 54 190 C 72 208, 96 218, 124 214 C 154 210, 180 192, 186 168 C 192 144, 182 124, 172 114 C 175 94, 172 70, 162 56 C 155 46, 142 40, 135 46 C 133 34, 123 28, 113 33 C 110 28, 100 26, 94 33 C 89 26, 79 26, 74 33 C 67 26, 63 28, 62 28 Z',
    'fire-hand':
      'M 62 40 C 52 36, 42 44, 44 64 C 46 78, 52 86, 56 96 C 42 96, 30 104, 28 124 C 24 150, 36 180, 54 198 C 72 216, 96 226, 124 222 C 154 218, 180 200, 186 176 C 192 152, 182 132, 172 122 C 175 102, 172 78, 162 64 C 155 54, 142 48, 135 54 C 133 44, 123 40, 113 44 C 110 38, 100 36, 94 42 C 89 36, 79 36, 74 42 C 67 36, 63 40, 62 40 Z',
  };

  const activePalmPath =
    showHandTypes && activeHandTypeId && HAND_PALM_PATHS[activeHandTypeId]
      ? HAND_PALM_PATHS[activeHandTypeId]
      : STANDARD_PALM_PATH;

  return (
    <svg
      viewBox={`0 0 ${vbW} ${vbH}`}
      style={{ width: '100%', height: size, display: 'block' }}
      aria-label="رسم توضيحي للكف"
      role="img"
      className="select-none"
    >
      <defs>
        <radialGradient id={`pf${uid}`} cx="50%" cy="45%" r="58%">
          <stop offset="0%" stopColor="#5a4535" stopOpacity="0.95" />
          <stop offset="30%" stopColor="#4a3528" stopOpacity="0.95" />
          <stop offset="55%" stopColor="#3a2518" stopOpacity="0.95" />
          <stop offset="80%" stopColor="#2a1810" stopOpacity="0.95" />
          <stop offset="100%" stopColor="#0e0a08" stopOpacity="0.95" />
        </radialGradient>
        <radialGradient id={`pfg${uid}`} cx="50%" cy="45%" r="60%">
          <stop offset="0%" stopColor="rgba(240,192,64,0.08)" />
          <stop offset="100%" stopColor="rgba(240,192,64,0)" />
        </radialGradient>
        <filter id={`lg${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="2.5" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id={`fg${uid}`} x="-50%" y="-50%" width="200%" height="200%">
          <feGaussianBlur stdDeviation="4" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id={`sg${uid}`} x="-60%" y="-60%" width="220%" height="220%">
          <feGaussianBlur stdDeviation="2" result="b" />
          <feMerge><feMergeNode in="b" /><feMergeNode in="SourceGraphic" /></feMerge>
        </filter>
        <filter id={`ds${uid}`} x="-10%" y="-10%" width="120%" height="120%">
          <feDropShadow dx="0" dy="1" stdDeviation="1.5" floodColor="#000" floodOpacity="0.5" />
        </filter>
        <clipPath id={`pc${uid}`}>
          <path d={activePalmPath} />
        </clipPath>
        {Object.entries(FINGER_REGIONS).map(([id, r]) => (
          <linearGradient key={id} id={`frg${uid}${id}`} x1="0%" y1="0%" x2="100%" y2="100%"
            gradientTransform={`rotate(${r.gradAngle}, 0.5, 0.5)`}>
            <stop offset="0%" stopColor={PALM_FINGERS.find((f) => f.id === id)?.color ?? '#f0c040'} stopOpacity="0.45" />
            <stop offset="100%" stopColor={PALM_FINGERS.find((f) => f.id === id)?.color ?? '#f0c040'} stopOpacity="0.05" />
          </linearGradient>
        ))}
      </defs>

      {/* ── Decorative Islamic frame ── */}
      <g opacity="0.18">
        {[0, 45, 90, 135, 180, 225, 270, 315].map((a) => {
          const rad = (a * Math.PI) / 180;
          const cx = 100 + Math.cos(rad) * 108;
          const cy = 125 + Math.sin(rad) * 118;
          return (
            <g key={a} transform={`translate(${cx},${cy}) rotate(${a})`}>
              <polygon points="0,-3.5 2.5,0 0,3.5 -2.5,0" fill="#f0c040" opacity="0.5" />
            </g>
          );
        })}
        <circle cx="100" cy="125" r="115" fill="none" stroke="#f0c040" strokeWidth="0.3" strokeDasharray="2 6" />
        <circle cx="100" cy="125" r="120" fill="none" stroke="#f0c040" strokeWidth="0.2" />
      </g>

      {/* ── Palm shadow ── */}
      <path
        d={activePalmPath}
        fill="rgba(0,0,0,0.3)" transform="translate(1.5, 2)" filter={`url(#ds${uid})`}
      />

      {/* ── Palm shape ── */}
      <path
        d={activePalmPath}
        fill={`url(#pf${uid})`}
        stroke="rgba(240,192,64,0.5)"
        strokeWidth="1"
      />
      <path
        d={activePalmPath}
        fill={`url(#pfg${uid})`}
      />

      {/* ── Finger separation lines ── */}
      <line x1="52" y1="92" x2="58" y2="55" stroke="rgba(240,192,64,0.12)" strokeWidth="0.6" />
      <line x1="175" y1="115" x2="168" y2="58" stroke="rgba(240,192,64,0.12)" strokeWidth="0.6" />

      {/* ── Finger highlight regions ── */}
      {highlightFinger && FINGER_REGIONS[highlightFinger] && (() => {
        const r = FINGER_REGIONS[highlightFinger]!;
        const fc = PALM_FINGERS.find((f) => f.id === highlightFinger)?.color ?? '#f0c040';
        const fid = `frg${uid}${highlightFinger}`;
        return (
          <g>
            <path d={r.path} fill={`url(#${fid})`} filter={`url(#fg${uid})`} opacity="0.8">
              <animate attributeName="opacity" values="0.6;0.9;0.6" dur="2.5s" repeatCount="indefinite" />
            </path>
            <path d={r.path} fill="none" stroke={fc} strokeWidth="1.8" opacity="0.7" strokeDasharray="5 3">
              <animate attributeName="strokeDashoffset" values="0;16" dur="1.2s" repeatCount="indefinite" />
            </path>
            <path d={r.outlinePath} fill="none" stroke={fc} strokeWidth="0.4" opacity="0.35" />
          </g>
        );
      })()}

      {/* ── Palm lines ── */}
      {PALM_LINES.map((line) => {
        const isHL = highlightLine === line.id;
        const dimmed = highlightLine && !isHL;
        return (
          <g key={line.id} opacity={dimmed ? 0.08 : 1} style={{ transition: 'opacity 0.5s ease-in-out' }} clipPath={`url(#pc${uid})`}>
            {isHL && (
              <>
                <path d={line.svgPath} stroke={line.color} strokeWidth="18" fill="none" strokeLinecap="round" opacity="0.12" filter={`url(#lg${uid})`}>
                  <animate attributeName="opacity" values="0.08;0.18;0.08" dur="2s" repeatCount="indefinite" />
                </path>
                <path d={line.svgPath} stroke="white" strokeWidth="10" fill="none" strokeLinecap="round" opacity="0.06" filter={`url(#lg${uid})`} />
              </>
            )}
            <path d={line.svgPath} stroke="#0a0604" strokeWidth={isHL ? 6 : 4} fill="none" strokeLinecap="round" strokeLinejoin="round" opacity={isHL ? 0.55 : 0.4} />
            <path d={line.svgPath} stroke={line.color} strokeWidth={isHL ? 3.8 : 2.6} fill="none" strokeLinecap="round" strokeLinejoin="round" style={{ transition: 'stroke-width 0.4s ease-in-out' }} />
            <path d={line.svgPath} stroke="white" strokeWidth={isHL ? 1.4 : 0.7} fill="none" strokeLinecap="round" opacity={isHL ? 0.6 : 0.2} />
          </g>
        );
      })}

      {/* ── Mounts ── */}
      {showMounts &&
        PALM_MOUNTS.map((m) => {
          const isActive = activeMountId === m.id;
          const dimmed = activeMountId && !isActive;
          return (
            <g key={m.id} opacity={dimmed ? 0.12 : 1} style={{ transition: 'opacity 0.5s ease-in-out' }} clipPath={`url(#pc${uid})`}>
              {isActive && (
                <>
                  <circle cx={m.cx} cy={m.cy} r="22" fill={m.color} opacity="0.1" filter={`url(#fg${uid})`}>
                    <animate attributeName="r" values="20;24;20" dur="2s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.08;0.15;0.08" dur="2s" repeatCount="indefinite" />
                  </circle>
                  <circle cx={m.cx} cy={m.cy} r="16" fill="none" stroke={m.color} strokeWidth="0.4" strokeDasharray="2 3" opacity="0.4">
                    <animateTransform attributeName="transform" type="rotate" from={`0 ${m.cx} ${m.cy}`} to={`360 ${m.cx} ${m.cy}`} dur="8s" repeatCount="indefinite" />
                  </circle>
                </>
              )}
              <circle cx={m.cx} cy={m.cy} r={isActive ? 14 : 11} fill={m.color} opacity={isActive ? 0.22 : 0.1} stroke={m.color} strokeOpacity={isActive ? 0.65 : 0.25} strokeWidth={isActive ? 1 : 0.7} />
              <circle cx={m.cx} cy={m.cy} r={isActive ? 5 : 3.5} fill={m.color} opacity={isActive ? 1 : 0.75} />
              {isActive && (
                <>
                  <circle cx={m.cx} cy={m.cy} r="2" fill="white" opacity="0.75" />
                </>
              )}
            </g>
          );
        })}

      {/* ── Sign markers ── */}
      {showSigns &&
        PALM_SIGNS.map((s) => {
          const sh = SIGN_SHAPES[s.id];
          if (!sh) return null;
          const isAct = activeSignId === s.id;
          const dimmed = activeSignId && !isAct;
          const rareColor =
            s.rarity === 'very-rare' ? '#f0c040'
            : s.rarity === 'rare' ? '#a78bfa'
            : '#94a3b8';
          return (
            <g key={s.id} opacity={dimmed ? 0.2 : 1} style={{ transition: 'opacity 0.4s ease-in-out' }}>
              {isAct && (
                <circle cx={sh.cx} cy={sh.cy} r="16" fill={rareColor} opacity="0.15" filter={`url(#fg${uid})`}>
                  <animate attributeName="r" values="14;18;14" dur="1.8s" repeatCount="indefinite" />
                  <animate attributeName="opacity" values="0.1;0.22;0.1" dur="1.8s" repeatCount="indefinite" />
                </circle>
              )}
              <circle cx={sh.cx} cy={sh.cy} r={isAct ? 11 : 9} fill={rareColor} opacity={isAct ? 0.12 : 0.05}>
                <animate attributeName="r" values={isAct ? '10;13;10' : '8;10;8'} dur={isAct ? '1.8s' : '3s'} repeatCount="indefinite" />
                <animate attributeName="opacity" values={isAct ? '0.08;0.18;0.08' : '0.03;0.08;0.03'} dur={isAct ? '1.8s' : '3s'} repeatCount="indefinite" />
              </circle>
              {sh.render(rareColor, isAct)}
            </g>
          );
        })}

      {/* ── Hand type overlay ── */}
      {showHandTypes && activeHandTypeId && (() => {
        const ht = HAND_TYPES.find((t) => t.id === activeHandTypeId);
        if (!ht) return null;
        return (
          <g clipPath={`url(#pc${uid})`} filter={`url(#fg${uid})`}>
            {/* Element aura glow */}
            <ellipse cx="100" cy="130" rx="70" ry="80" fill={ht.color} opacity="0.04">
              <animate attributeName="opacity" values="0.03;0.07;0.03" dur="3s" repeatCount="indefinite" />
            </ellipse>

            {/* Finger length arrows */}
            {[
              { id: 'index', cx: 83, topY: 26 },
              { id: 'middle', cx: 107, topY: 18 },
              { id: 'ring', cx: 132, topY: 26 },
              { id: 'little', cx: 163, topY: 46 },
            ].map((f) => (
              <g key={f.id}>
                <line x1={f.cx} y1={f.topY} x2={f.cx} y2={f.topY - 10} stroke={ht.color} strokeWidth="1.2" strokeLinecap="round" opacity="0.5" />
                <polygon points={`${f.cx},${f.topY - 14} ${f.cx - 2.5},${f.topY - 9} ${f.cx + 2.5},${f.topY - 9}`} fill={ht.color} opacity="0.5" />
              </g>
            ))}

            {/* Thumb indicator */}
            <g>
              <line x1="48" y1="56" x2="40" y2="48" stroke={ht.color} strokeWidth="1" strokeLinecap="round" opacity="0.4" />
            </g>
          </g>
        );
      })()}
    </svg>
  );
}

// ============================================================
//  Loading Palm Animation
// ============================================================

function PalmLoader({ label }: { label: string }) {
  return (
    <motion.div
      className="flex flex-col items-center justify-center gap-6 py-12"
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
    >
      <div className="relative w-32 h-32 flex items-center justify-center">
        <motion.div
          className="absolute inset-0 rounded-full border-2 border-purple-500/30"
          animate={{ rotate: 360 }}
          transition={{ duration: 3, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          className="absolute inset-2 rounded-full border-2 border-amber-500/30 border-t-amber-400"
          animate={{ rotate: -360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
        />
        <motion.div
          animate={{ scale: [1, 1.12, 1], rotate: [0, 8, -8, 0] }}
          transition={{ duration: 2.4, repeat: Infinity, ease: 'easeInOut' }}
        >
          <Hand className="w-14 h-14 text-amber-400" />
        </motion.div>
        {/* Orbiting dots */}
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute w-2 h-2 rounded-full bg-purple-400"
            style={{ top: '50%', insetInlineStart: '50%' }}
            animate={{
              x: [
                Math.cos((i / 3) * Math.PI * 2) * 56,
                Math.cos((i / 3) * Math.PI * 2 + Math.PI) * 56,
                Math.cos((i / 3) * Math.PI * 2) * 56,
              ],
              y: [
                Math.sin((i / 3) * Math.PI * 2) * 56,
                Math.sin((i / 3) * Math.PI * 2 + Math.PI) * 56,
                Math.sin((i / 3) * Math.PI * 2) * 56,
              ],
              opacity: [0.4, 1, 0.4],
            }}
            transition={{ duration: 2.6, repeat: Infinity, ease: 'easeInOut' }}
          />
        ))}
      </div>
      <motion.p
        className="text-gold text-base font-medium text-center max-w-xs"
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.8, repeat: Infinity }}
      >
        {label}
      </motion.p>
    </motion.div>
  );
}

// ============================================================
//  Tab 1: Analyze Palm
// ============================================================

function AnalyzeTab() {
  const [imageData, setImageData] = React.useState<string>('');
  const [loading, setLoading] = React.useState(false);
  const [result, setResult] = React.useState<AnalysisResult | null>(null);
  const [dragOver, setDragOver] = React.useState(false);
  const [cameraOpen, setCameraOpen] = React.useState(false);

  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const abortRef = React.useRef<AbortController | null>(null);

  // Cleanup on unmount — abort any in-flight request.
  React.useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  // Reset to allow re-upload of same file.
  const resetInput = () => {
    if (fileInputRef.current) fileInputRef.current.value = '';
  };

  const handleFile = React.useCallback(async (file: File) => {
    const error = validateImageFile(file);
    if (error) {
      toast.error(error);
      return;
    }
    try {
      const dataUrl = await fileToDataUrl(file);
      // Downscale to keep request small and improve VLM accuracy.
      const resized = await resizeDataUrl(dataUrl, 1024, 0.85);
      setImageData(resized);
      setResult(null);
    } catch {
      toast.error('تعذّر تحميل الصورة. حاول مرة أخرى.');
    }
  }, []);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    resetInput();
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleAnalyze = async () => {
    if (!imageData) {
      toast.error('الرجاء رفع صورة الكف أولاً.');
      return;
    }
    setLoading(true);
    setResult(null);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    const toastId = toast.loading('يحلّل الخبير كفّك...');
    try {
      const res = await fetch('/api/qiraatalkaf/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ image: imageData }),
        signal: controller.signal,
      });
      const data = await res.json();
      if (!res.ok) {
        const msg =
          data?.error ?? 'حدث خطأ أثناء التحليل. حاول مرة أخرى.';
        toast.error(msg, { id: toastId });
        return;
      }
      toast.success('تمّت قراءة كفّك بنجاح', { id: toastId });
      setResult(data as AnalysisResult);

      // Save to history (smaller thumbnail).
      try {
        const thumb = await resizeDataUrl(imageData, 220, 0.6);
        const newReading: SavedReading = {
          ...(data as AnalysisResult),
          id: `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`,
          timestamp: Date.now(),
          thumb,
        };
        const current = refreshHistorySnapshot();
        const next = [newReading, ...current].slice(0, 20);
        writeHistory(next);
        refreshHistorySnapshot();
      } catch {
        /* ignore save errors */
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      const msg =
        err instanceof Error
          ? err.message
          : 'تعذّر الاتصال بالخادم. حاول مرة أخرى.';
      toast.error(`فشل التحليل: ${msg}`, { id: toastId });
    } finally {
      setLoading(false);
    }
  };

  const handleReset = () => {
    setImageData('');
    setResult(null);
    resetInput();
  };

  return (
    <div className="space-y-6" >
      <input
        ref={fileInputRef}
        type="file"
        accept={ACCEPTED_TYPES.join(',')}
        onChange={handleInputChange}
        className="hidden"
        aria-label="رفع صورة الكف"
      />

      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="loader"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <PalmLoader label="يتأمّل الخبير خطوط كفّك..." />
          </motion.div>
        ) : result ? (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
          >
            <AnalysisResultView
              result={result}
              imageData={imageData}
              onReset={handleReset}
            />
          </motion.div>
        ) : (
          <motion.div
            key="upload"
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="space-y-6"
          >
            {/* Upload zone */}
            <div
              onDragOver={(e) => {
                e.preventDefault();
                setDragOver(true);
              }}
              onDragLeave={() => setDragOver(false)}
              onDrop={handleDrop}
              className={`
                glass-card relative overflow-hidden cursor-pointer
                transition-all duration-300 p-6 sm:p-10
                ${dragOver ? 'glow-border border-2 border-dashed border-purple-500/60' : 'border-2 border-dashed border-white/10'}
              `}
              onClick={() => fileInputRef.current?.click()}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  fileInputRef.current?.click();
                }
              }}
              aria-label="رفع صورة الكف"
            >
              <div className="absolute inset-0 bg-gradient-to-br from-purple-600/5 via-transparent to-amber-500/5 pointer-events-none" />

              {imageData ? (
                <div className="relative flex flex-col items-center gap-5">
                  <div className="relative p-3 rounded-2xl bg-gradient-to-br from-purple-500/20 via-amber-500/10 to-purple-700/20 border border-amber-400/30">
                    <div className="absolute -inset-1 bg-gradient-to-r rtl:bg-gradient-to-l from-purple-600/30 to-amber-500/30 rounded-2xl blur-lg -z-10" />
                    <img
                      src={imageData}
                      alt="صورة الكف المرفوعة"
                      className="max-h-72 sm:max-h-80 rounded-xl object-contain"
                    />
                  </div>
                  <p className="text-sm text-gray-400 text-center">
                    اضغط على الصورة لتغييرها، أو استخدم الأزرار بالأسفل
                  </p>
                </div>
              ) : (
                <div className="relative flex flex-col items-center gap-4 text-center">
                  <motion.div
                    animate={{ y: [0, -6, 0] }}
                    transition={{
                      duration: 2.4,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="w-20 h-20 rounded-2xl icon-grad-kaf flex items-center justify-center shadow-lg"
                  >
                    <Upload className="w-10 h-10 text-white" />
                  </motion.div>
                  <div>
                    <h3 className="text-lg sm:text-xl font-bold text-gold mb-2">
                      ارفع صورة كفّك لتحليلها
                    </h3>
                    <p className="text-sm text-gray-400 max-w-md mx-auto leading-relaxed">
                      اسحب الصورة إلى هنا، أو اضغط لاختيارها من جهازك.
                      <br />
                      <span className="text-xs">
                        صيغ مدعومة: JPEG, PNG, WebP — حد أقصى 5 ميجابايت.
                      </span>
                    </p>
                  </div>
                </div>
              )}
            </div>

            {/* Action buttons */}
            <div className="flex flex-wrap items-center justify-center gap-3">
              <Button
                onClick={handleAnalyze}
                disabled={!imageData}
                className="btn-gradient-purple h-12 px-8 text-base font-bold"
                size="lg"
              >
                <Sun className="w-5 h-5 ms-2" />
                حلّل الكف
              </Button>
              <Button
                onClick={() => setCameraOpen(true)}
                variant="outline"
                className="h-12 px-6 border-amber-500/40 text-amber-300 hover:bg-amber-500/10 hover:text-amber-200"
                size="lg"
              >
                <Camera className="w-5 h-5 ms-2" />
                استخدم الكاميرا
              </Button>
              {imageData && (
                <Button
                  onClick={handleReset}
                  variant="ghost"
                  className="h-12 px-6 text-gray-400 hover:text-white"
                  size="lg"
                >
                  <X className="w-5 h-5 ms-2" />
                  مسح
                </Button>
              )}
            </div>

            {/* Tips */}
            <div className="glass-card p-5 border-e-2 border-amber-400/50">
              <div className="flex items-start gap-3">
                <Info className="w-5 h-5 text-amber-400 mt-1 shrink-0" />
                <div className="text-sm text-gray-300 leading-relaxed space-y-2">
                  <p className="font-bold text-gold">نصائح للحصول على أفضل قراءة:</p>
                  <ul className="space-y-1 list-disc list-inside marker:text-amber-400">
                    <li>صوّر كفّك في إضاءة جيّدة، مع وضوح الخطوط.</li>
                    <li>يُفضّل تصوير اليد اليمنى للرجال، واليسرى للنساء (تقليديًا).</li>
                    <li>اجعل راحة اليد مفتوحة بالكامل، والأصابع مفرودة.</li>
                    <li>اقترب بالكاميرا بحيث تشغل الكف معظم الصورة.</li>
                  </ul>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <CameraCaptureDialog
        open={cameraOpen}
        onOpenChange={setCameraOpen}
        onCapture={async (dataUrl) => {
          const resized = await resizeDataUrl(dataUrl, 1024, 0.85);
          setImageData(resized);
          setResult(null);
        }}
      />
    </div>
  );
}

// ============================================================
//  Camera Capture Dialog (getUserMedia)
// ============================================================

function CameraCaptureDialog({
  open,
  onOpenChange,
  onCapture,
}: {
  open: boolean;
  onOpenChange: (v: boolean) => void;
  onCapture: (dataUrl: string) => void;
}) {
  const videoRef = React.useRef<HTMLVideoElement>(null);
  const streamRef = React.useRef<MediaStream | null>(null);
  const [error, setError] = React.useState<string>('');
  const [ready, setReady] = React.useState(false);

  const stopStream = React.useCallback(() => {
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((t) => t.stop());
      streamRef.current = null;
    }
    setReady(false);
  }, []);

  React.useEffect(() => {
    if (!open) {
      stopStream();
      setError('');
      return;
    }
    let cancelled = false;
    (async () => {
      try {
        if (!navigator.mediaDevices?.getUserMedia) {
          setError('متصفّحك لا يدعم الكاميرا.');
          return;
        }
        const stream = await navigator.mediaDevices.getUserMedia({
          video: { facingMode: 'environment' },
          audio: false,
        });
        if (cancelled) {
          stream.getTracks().forEach((t) => t.stop());
          return;
        }
        streamRef.current = stream;
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          await videoRef.current.play().catch(() => undefined);
          setReady(true);
        }
      } catch (err) {
        const msg =
          err instanceof Error ? err.message : 'تعذّر الوصول إلى الكاميرا.';
        setError(`تعذّر تشغيل الكاميرا: ${msg}`);
      }
    })();
    return () => {
      cancelled = true;
      stopStream();
    };
  }, [open, stopStream]);

  const capture = () => {
    const video = videoRef.current;
    if (!video) return;
    const w = video.videoWidth || 720;
    const h = video.videoHeight || 960;
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    ctx.drawImage(video, 0, 0, w, h);
    const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
    canvas.width = 0;
    canvas.height = 0;
    onCapture(dataUrl);
    onOpenChange(false);
    toast.success('تم التقاط الصورة');
  };

  return (
    <Dialog
      open={open}
      onOpenChange={(v) => {
        if (!v) stopStream();
        onOpenChange(v);
      }}
    >
      <DialogContent
        className="bg-[#0f0f1a] border border-amber-500/30 text-white max-w-md overflow-x-hidden"
        dir="rtl"
      >
        <DialogHeader>
          <DialogTitle className="text-gold text-xl">
            التقاط صورة بالكاميرا
          </DialogTitle>
          <DialogDescription className="text-gray-400 text-sm">
            وجّه الكاميرا نحو راحة يدك المفتوحة، ثم اضغط "التقاط".
          </DialogDescription>
        </DialogHeader>

        <div className="space-y-4">
          {error ? (
            <div className="glass-card p-4 border-e-2 border-red-500/50 text-sm text-red-300">
              <AlertCircle className="w-5 h-5 ms-2 inline" />
              {error}
            </div>
          ) : (
            <div className="relative rounded-xl overflow-hidden bg-black aspect-[3/4] border border-amber-500/30">
              <video
                ref={videoRef}
                playsInline
                muted
                className="w-full h-full object-cover"
              />
              {/* Palm outline guide */}
              <div className="absolute inset-0 pointer-events-none flex items-center justify-center">
                <svg
                  viewBox="0 0 100 130"
                  className="w-2/3 h-2/3 opacity-50"
                  fill="none"
                  stroke="#f0c040"
                  strokeWidth="1"
                  strokeDasharray="3,3"
                >
                  <path d="M 30 15 C 22 12, 14 20, 16 32 C 18 42, 24 50, 26 60 C 16 60, 8 68, 6 82 C 4 100, 14 116, 30 124 C 48 130, 70 128, 84 118 C 94 108, 96 92, 90 80 C 92 70, 90 58, 84 50 C 86 38, 82 26, 74 22 C 70 14, 60 12, 54 18 C 50 10, 40 10, 36 18 C 32 12, 30 12, 30 15 Z" />
                </svg>
              </div>
            </div>
          )}

          <div className="flex items-center justify-end gap-2">
            <Button
              variant="outline"
              className="border-white/15 text-gray-300 hover:bg-white/5"
              onClick={() => onOpenChange(false)}
            >
              إلغاء
            </Button>
            <Button
              className="btn-gradient-gold font-bold"
              onClick={capture}
              disabled={!ready || !!error}
            >
              <Camera className="w-4 h-4 ms-2" />
              التقاط
            </Button>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ============================================================
//  Analysis Result View
// ============================================================

function AnalysisResultView({
  result,
  imageData,
  onReset,
}: {
  result: AnalysisResult;
  imageData: string;
  onReset: () => void;
}) {
  const { analysis, lines, personality, advice, disclaimer } = result;

  // Build a shareable summary of the palm reading
  const shareText = React.useMemo(() => {
    const parts: string[] = [analysis];
    if (lines.length > 0) {
      parts.push(
        'الخطوط المكتشفة:\n' +
          lines
            .map((l) => `• ${l.name}${l.interpretation ? `: ${l.interpretation}` : ''}`)
            .join('\n')
      );
    }
    if (personality) parts.push(`نظرة على شخصيتك: ${personality}`);
    if (advice) parts.push(`نصيحة الخبير: ${advice}`);
    return parts.filter(Boolean).join('\n\n');
  }, [analysis, lines, personality, advice]);

  return (
    <div className="space-y-5">
      {/* Header bar */}
      <div className="glass-card p-4 flex items-center justify-between gap-3 flex-wrap">
        <div className="flex items-center gap-2 text-amber-300">
          <CheckCircle2 className="w-5 h-5" />
          <span className="text-sm font-bold">اكتملت القراءة</span>
        </div>
        <div className="flex items-center gap-2">
          <ShareButton
            title="قراءة الكف"
            text={shareText}
            section="قراءة الكف"
            variant="full"
          />
          <Button
            onClick={onReset}
            variant="outline"
            size="sm"
            className="border-amber-500/30 text-amber-300 hover:bg-amber-500/10"
          >
            <RefreshCw className="w-4 h-4 ms-1" />
            قراءة جديدة
          </Button>
        </div>
      </div>

      {/* Image + overall analysis */}
      <div className="glass-card glow-border p-5 sm:p-7 relative overflow-hidden">
        <div className="absolute -top-10 -end-10 w-40 h-40 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
        <div className="absolute -bottom-10 -end-10 w-40 h-40 bg-purple-600/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative grid grid-cols-1 md:grid-cols-[200px_1fr] gap-5 items-start">
          <div className="relative p-2 rounded-2xl bg-gradient-to-br from-purple-500/20 via-amber-500/10 to-purple-700/20 border border-amber-400/30 mx-auto md:mx-0">
            <img
              src={imageData}
              alt="كفك"
              className="w-44 h-44 object-cover rounded-xl"
            />
          </div>
          <div>
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl icon-grad-kaf flex items-center justify-center">
                <Hand className="w-5 h-5 text-white" />
              </div>
              <h3 className="text-xl sm:text-2xl font-bold text-gold">
                التحليل العام
              </h3>
            </div>
            <p className="text-gray-200 leading-loose text-sm sm:text-base whitespace-pre-wrap">
              {analysis}
            </p>
          </div>
        </div>
      </div>

      {/* Detected lines grid */}
      {lines.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-3">
            <Eye className="w-5 h-5 text-purple-300" />
            <h3 className="text-lg font-bold text-gold">
              الخطوط المكتشفة ({lines.length})
            </h3>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {lines.map((line, idx) => {
              const meta = PALM_LINES.find(
                (p) =>
                  p.name === line.name || p.nameEn === line.name
              );
              const color = meta?.color ?? '#a78bfa';
              return (
                <motion.div
                  key={`${line.name}-${idx}`}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.05 }}
                   className="glass-card p-5 border-e-2"
                    style={{ borderInlineEndColor: `${color}80` }}
                >
                  <div className="flex items-center gap-2 mb-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ background: color }}
                    />
                    <h4 className="text-lg font-bold text-white">
                      {line.name}
                    </h4>
                  </div>
                  {line.finding && (
                    <div className="mb-2 text-xs text-amber-300/90 bg-amber-500/5 border border-amber-500/10 rounded-lg p-2">
                      <span className="font-bold">الملاحظة: </span>
                      {line.finding}
                    </div>
                  )}
                  {line.interpretation && (
                    <p className="text-sm text-gray-300 leading-relaxed">
                      {line.interpretation}
                    </p>
                  )}
                </motion.div>
              );
            })}
          </div>
        </div>
      )}

      {/* Personality */}
      {personality && (
        <div className="glass-card p-5 sm:p-6 border-e-2 border-purple-500/40">
          <div className="flex items-center gap-2 mb-3">
            <Brain className="w-5 h-5 text-purple-300" />
            <h3 className="text-lg font-bold text-gold">نظرة على شخصيتك</h3>
          </div>
          <p className="text-gray-200 leading-loose text-sm sm:text-base">
            {personality}
          </p>
        </div>
      )}

      {/* Advice */}
      {advice && (
        <div className="glass-card glow-border-gold p-5 sm:p-6">
          <div className="flex items-center gap-2 mb-3">
            <Lightbulb className="w-5 h-5 text-amber-400" />
            <h3 className="text-lg font-bold text-gold">نصيحة الخبير</h3>
          </div>
          <p className="text-gray-200 leading-loose text-sm sm:text-base">
            {advice}
          </p>
        </div>
      )}

      {/* Disclaimer */}
      <div className="glass-card p-4 border-e-2 border-amber-500/40 flex items-start gap-3">
        <ShieldAlert className="w-5 h-5 text-amber-400 mt-0.5 shrink-0" />
        <p className="text-xs text-gray-400 leading-relaxed">{disclaimer}</p>
      </div>
    </div>
  );
}

// ============================================================
//  Tab 2: Palm Lines Guide
// ============================================================

function LearnTab() {
  const [activeLineId, setActiveLineId] = React.useState<string>(
    PALM_LINES[0]?.id || ''
  );
  const [activeMountId, setActiveMountId] = React.useState<string | null>(null);
  const [activeFingerId, setActiveFingerId] = React.useState<string | null>(null);
  const [activeHandTypeId, setActiveHandTypeId] = React.useState<string | null>(null);
  const [activeSignId, setActiveSignId] = React.useState<string | null>(null);
  const activeLine =
    getPalmLineById(activeLineId) ?? PALM_LINES[0]!;

  return (
    <div className="space-y-8" >
      {/* Interactive diagram + line selector */}
      <div>
        <div className="text-center mb-5">
          <h2 className="text-xl sm:text-2xl font-bold text-gold mb-2">
            خريطة خطوط الكفّ التفاعلية
          </h2>
          <p className="text-sm text-gray-400">
            اختر خطًا لرؤيته بارزًا في الرسم التوضيحي، وتعرّف على دلالاته
            التفصيلية.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="glass-card glow-border p-6 flex justify-center overflow-hidden">
            <PalmDiagram
              highlightLine={activeLine.id}
              size={420}
            />
          </div>

          <div className="space-y-2">
            {PALM_LINES.map((line, i) => {
              const isActive = line.id === activeLineId;
              return (
                <motion.button
                  key={line.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => setActiveLineId(line.id)}
                  className={cn(
                    'w-full glass-card p-3 flex items-center gap-3 text-start transition-all hover:translate-x-[4px] rtl:hover:-translate-x-[4px]',
                    isActive && 'glow-border'
                  )}
                  style={{
                    borderInlineStartWidth: '4px',
                    borderInlineStartStyle: 'solid',
                    borderInlineStartColor: line.color,
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm shrink-0"
                    style={{
                      background: line.color,
                      boxShadow: `0 0 15px ${line.color}60`,
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-white">{line.name}</div>
                    <div className="text-[11px] text-gray-400">
                      {line.nameEn}
                    </div>
                  </div>
                  <ChevronLeft className="w-4 h-4 text-gray-500 shrink-0 rtl:rotate-180" />
                </motion.button>
              );
            })}

            <div className="mt-4">
              <LineDetailCard line={activeLine} />
            </div>
          </div>
        </div>
      </div>

      {/* All lines grid */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Hand className="w-5 h-5 text-amber-400" />
          <h2 className="text-xl sm:text-2xl font-bold text-gold">
            الخطوط الرئيسية للكفّ
          </h2>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {PALM_LINES.map((line) => (
            <LineSummaryCard
              key={line.id}
              line={line}
              onActivate={() => {
                setActiveLineId(line.id);
                window.scrollTo({
                  top: 0,
                  behavior: 'smooth',
                });
              }}
            />
          ))}
        </div>
      </div>

      {/* Mounts accordion */}
      <div>
        <div className="flex items-center gap-2 mb-4">
          <Sun className="w-5 h-5 text-purple-300" />
          <h2 className="text-xl sm:text-2xl font-bold text-gold">
            مروج الكفّ (Mounts)
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="glass-card glow-border p-6 flex justify-center overflow-hidden">
            <PalmDiagram showMounts activeMountId={activeMountId} size={420} />
          </div>

          <div className="space-y-2">
            {PALM_MOUNTS.map((m, i) => {
              const isActive = activeMountId === m.id;
              return (
                <motion.button
                  key={m.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => setActiveMountId(isActive ? null : m.id)}
                  className={cn(
                    'w-full glass-card p-3 flex items-center gap-3 text-start transition-all hover:translate-x-[4px] rtl:hover:-translate-x-[4px]',
                    isActive && 'glow-border'
                  )}
                  style={{
                    borderInlineStartWidth: '4px',
                    borderInlineStartStyle: 'solid',
                    borderInlineStartColor: m.color,
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm shrink-0"
                    style={{
                      background: m.color,
                      boxShadow: `0 0 15px ${m.color}60`,
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-white">{m.name}</div>
                    <div className="text-[11px] text-gray-400">
                      {m.nameEn}
                    </div>
                  </div>
                  <ChevronLeft className="w-4 h-4 text-gray-500 shrink-0 rtl:rotate-180" />
                </motion.button>
              );
            })}
          </div>
        </div>

        <AnimatePresence>
          {activeMountId && (() => {
            const m = PALM_MOUNTS.find((x) => x.id === activeMountId);
            if (!m) return null;
            return (
              <motion.div
                key={m.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -10 }}
                className="glass-card glow-border p-5 mt-4"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-12 h-12 rounded-full flex items-center justify-center font-bold text-white text-lg shrink-0"
                    style={{
                      background: m.color,
                      boxShadow: `0 0 20px ${m.color}60`,
                    }}
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white">{m.name}</h3>
                    <p className="text-xs text-gray-400">{m.nameEn}</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-3">
                  <div className="glass-card p-3">
                    <p className="text-xs text-gray-400 mb-1">الموقع</p>
                    <p className="text-xs text-white">{m.location}</p>
                  </div>
                  <div className="glass-card p-3">
                    <p className="text-xs text-gray-400 mb-1">الدلالة</p>
                    <p className="text-xs text-white">{m.meaning}</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-3 mt-3">
                  <div className="glass-card p-3 border-emerald-500/20">
                    <p className="text-xs text-emerald-400 font-semibold mb-1">بارزة</p>
                    <p className="text-xs text-gray-300">{m.prominentInterpretation}</p>
                  </div>
                  <div className="glass-card p-3 border-purple-500/20">
                    <p className="text-xs text-purple-300 font-semibold mb-1">منبسطة</p>
                    <p className="text-xs text-gray-300">{m.flatInterpretation}</p>
                  </div>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </div>

      {/* Fingers interactive diagram */}
      <div>
        <div className="text-center mb-5">
          <h2 className="text-xl sm:text-2xl font-bold text-gold mb-2">
            الأصابع ودلالاتها
          </h2>
          <p className="text-sm text-gray-400">
            اختر إصبعًا لرؤيته بارزًا في الرسم التوضيحي، وتعرّف على دلالاته
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="glass-card glow-border p-4 sm:p-6 flex justify-center overflow-hidden relative">
            {activeFingerId && (() => {
              const fc = PALM_FINGERS.find((f) => f.id === activeFingerId)?.color ?? '#f0c040';
              return (
                <div className="absolute inset-0 pointer-events-none rounded-xl" style={{ background: `radial-gradient(ellipse at 50% 40%, ${fc}08, transparent 70%)` }} />
              );
            })()}
            <PalmDiagram
              highlightFinger={activeFingerId ?? undefined}
              size={420}
            />
          </div>

          <div className="space-y-2">
            {PALM_FINGERS.map((f, i) => {
              const isActive = f.id === activeFingerId;
              return (
                <motion.button
                  key={f.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => setActiveFingerId(isActive ? null : f.id)}
                  className={cn(
                    'w-full glass-card p-3 flex items-center gap-3 text-start transition-all duration-300 hover:translate-x-[4px] rtl:hover:-translate-x-[4px]',
                    isActive && 'glow-border'
                  )}
                  style={{
                    borderInlineStartWidth: '4px',
                    borderInlineStartStyle: 'solid',
                    borderInlineStartColor: f.color,
                    background: isActive ? `linear-gradient(90deg, ${f.color}12, transparent)` : undefined,
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-white text-sm shrink-0"
                    style={{
                      background: isActive ? f.color : `${f.color}40`,
                      boxShadow: isActive ? `0 0 20px ${f.color}50` : `0 0 8px ${f.color}20`,
                      transition: 'all 0.3s',
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-white">{f.name}</div>
                    <div className="text-[11px] text-gray-400">{f.nameEn}</div>
                  </div>
                  <ChevronLeft className={cn('w-4 h-4 shrink-0 rtl:rotate-180 transition-colors', isActive ? 'text-white' : 'text-gray-600')} />
                </motion.button>
              );
            })}
          </div>
        </div>

        <AnimatePresence>
          {activeFingerId && (() => {
            const f = PALM_FINGERS.find((x) => x.id === activeFingerId);
            if (!f) return null;
            return (
              <motion.div
                key={f.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="glass-card glow-border p-5 mt-5"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div
                    className="w-14 h-14 rounded-2xl flex items-center justify-center font-bold text-white text-xl shrink-0"
                    style={{
                      background: `linear-gradient(135deg, ${f.color}, ${f.color}cc)`,
                      boxShadow: `0 0 25px ${f.color}40`,
                    }}
                  />
                  <div>
                    <h3 className="text-lg font-bold text-white">{f.name}</h3>
                    <p className="text-xs text-gray-400">{f.nameEn}</p>
                  </div>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed mb-4">{f.meaning}</p>
                <div className="grid md:grid-cols-3 gap-3">
                  <div className="glass-card p-3 border-emerald-500/20">
                    <p className="text-xs text-emerald-400 font-semibold mb-1">قصيرة</p>
                    <p className="text-[11px] text-gray-300 leading-relaxed">{f.lengthMeaning.short}</p>
                  </div>
                  <div className="glass-card p-3 border-amber-500/20">
                    <p className="text-xs text-amber-300 font-semibold mb-1">متوسطة</p>
                    <p className="text-[11px] text-gray-300 leading-relaxed">{f.lengthMeaning.medium}</p>
                  </div>
                  <div className="glass-card p-3 border-purple-500/20">
                    <p className="text-xs text-purple-300 font-semibold mb-1">طويلة</p>
                    <p className="text-[11px] text-gray-300 leading-relaxed">{f.lengthMeaning.long}</p>
                  </div>
                </div>
                <div className="grid md:grid-cols-2 gap-3 mt-3">
                  <div className="glass-card p-3">
                    <p className="text-xs text-gray-400 font-semibold mb-1">الشكل</p>
                    <p className="text-[11px] text-gray-300 leading-relaxed">{f.shapeMeaning}</p>
                  </div>
                  <div className="glass-card p-3">
                    <p className="text-xs text-gray-400 font-semibold mb-1">الفالنحات</p>
                    <p className="text-[11px] text-gray-300 leading-relaxed">{f.phalangesInterpretation}</p>
                  </div>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </div>

      {/* Hand types interactive diagram */}
      <div>
        <div className="text-center mb-5">
          <h2 className="text-xl sm:text-2xl font-bold text-gold mb-2">
            أنواع اليد والعناصر
          </h2>
          <p className="text-sm text-gray-400">
            اختر نوع اليد لاستكشاف صاحبها والعنصر المسيطر داخل الرسم التوضيحي
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="glass-card glow-border p-6 flex justify-center overflow-hidden relative">
            {activeHandTypeId && (() => {
              const ht = HAND_TYPES.find((t) => t.id === activeHandTypeId);
              return ht ? (
                <div className="absolute inset-0 pointer-events-none rounded-xl" style={{ background: `radial-gradient(ellipse at 50% 40%, ${ht.color}08, transparent 70%)` }} />
              ) : null;
            })()}
            <PalmDiagram
              showHandTypes
              activeHandTypeId={activeHandTypeId}
              size={420}
            />
          </div>

          <div className="space-y-2">
            {HAND_TYPES.map((ht, i) => {
              const isActive = activeHandTypeId === ht.id;
              const elementSymbols: Record<string, string> = {
                'earth-hand': '🜃',
                'air-hand': '🜁',
                'water-hand': '🜄',
                'fire-hand': '🜂',
              };
              return (
                <motion.button
                  key={ht.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => setActiveHandTypeId(isActive ? null : ht.id)}
                  className={cn(
                    'w-full glass-card p-3 flex items-center gap-3 text-start transition-all hover:translate-x-[4px] rtl:hover:-translate-x-[4px]',
                    isActive && 'glow-border'
                  )}
                  style={{
                    borderInlineStartWidth: '4px',
                    borderInlineStartStyle: 'solid',
                    borderInlineStartColor: ht.color,
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shrink-0"
                    style={{
                      background: `${ht.color}30`,
                      color: ht.color,
                      boxShadow: isActive ? `0 0 15px ${ht.color}60` : 'none',
                    }}
                  >
                    {elementSymbols[ht.id] ?? ''}
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-white">{ht.name}</div>
                    <div className="text-[11px] text-gray-400">
                      {ht.nameEn} — العنصر: <span style={{ color: ht.color }}>{ht.element}</span>
                    </div>
                  </div>
                  <ChevronLeft className="w-4 h-4 text-gray-500 shrink-0 rtl:rotate-180" />
                </motion.button>
              );
            })}
          </div>
        </div>

        <AnimatePresence>
          {activeHandTypeId && (() => {
            const t = HAND_TYPES.find((x) => x.id === activeHandTypeId);
            if (!t) return null;
            const elementSymbols: Record<string, string> = {
              'earth-hand': '🜃',
              'air-hand': '🜁',
              'water-hand': '🜄',
              'fire-hand': '🜂',
            };
            const palmShapeLabel: Record<string, string> = {
              'earth-hand': 'كف مربع — أصابع قصيرة',
              'air-hand': 'كف مربع — أصابع طويلة',
              'water-hand': 'كف مستطيل — أصابع طويلة',
              'fire-hand': 'كف مستطيل — أصابع قصيرة',
            };
            return (
              <motion.div
                key={t.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="glass-card glow-border p-5 sm:p-6 relative overflow-hidden mt-5"
              >
                {/* Element background */}
                <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 50% 0%, ${t.color}10, transparent 60%)` }} />

                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-16 h-16 rounded-2xl flex items-center justify-center text-2xl shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${t.color}30, ${t.color}70)`,
                        boxShadow: `0 0 30px ${t.color}25`,
                      }}
                    >
                      {elementSymbols[t.id] ?? t.element[0]}
                    </div>
                    <div>
                      <h3 className="text-xl font-bold text-white">{t.name}</h3>
                      <p className="text-xs text-gray-400">
                        {t.nameEn} — العنصر: <span style={{ color: t.color }}>{t.element}</span>
                      </p>
                      <p className="text-[11px] mt-1" style={{ color: `${t.color}cc` }}>
                        {palmShapeLabel[t.id] ?? ''}
                      </p>
                    </div>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed mb-4">{t.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {t.traits.map((tr) => (
                      <Badge
                        key={tr}
                        variant="outline"
                        className="text-[11px] px-3 py-1"
                        style={{ borderColor: `${t.color}30`, color: `${t.color}cc`, background: `${t.color}08` }}
                      >
                        {tr}
                      </Badge>
                    ))}
                  </div>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </div>

      {/* Special signs interactive diagram */}
      <div>
        <div className="text-center mb-5">
          <h2 className="text-xl sm:text-2xl font-bold text-gold mb-2">
            العلامات الخاصة على الكفّ
          </h2>
          <p className="text-sm text-gray-400">
            اختر علامة لرؤيتها على الرسم التوضيحي واستكشاف دلالاتها
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
          <div className="glass-card glow-border p-4 sm:p-6 flex justify-center overflow-hidden relative">
            {activeSignId && (() => {
              const sc = PALM_SIGNS.find((s) => s.id === activeSignId);
              const rareColor = sc?.rarity === 'very-rare' ? '#f0c040' : sc?.rarity === 'rare' ? '#a78bfa' : '#94a3b8';
              return (
                <div className="absolute inset-0 pointer-events-none rounded-xl" style={{ background: `radial-gradient(ellipse at 50% 40%, ${rareColor}08, transparent 70%)` }} />
              );
            })()}
            <PalmDiagram
              showSigns
              activeSignId={activeSignId}
              size={420}
            />
          </div>

          <div className="space-y-2">
            {PALM_SIGNS.map((s, i) => {
              const isActive = s.id === activeSignId;
              const rareColor =
                s.rarity === 'very-rare' ? '#f0c040'
                : s.rarity === 'rare' ? '#a78bfa'
                : '#94a3b8';
              const rarityLabel = s.rarity === 'very-rare' ? 'نادرة جدًا' : s.rarity === 'rare' ? 'نادرة' : 'شائعة';
              return (
                <motion.button
                  key={s.id}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  onClick={() => setActiveSignId(isActive ? null : s.id)}
                  className={cn(
                    'w-full glass-card p-3 flex items-center gap-3 text-start transition-all duration-300 hover:translate-x-[4px] rtl:hover:-translate-x-[4px]',
                    isActive && 'glow-border'
                  )}
                  style={{
                    borderInlineStartWidth: '4px',
                    borderInlineStartStyle: 'solid',
                    borderInlineStartColor: rareColor,
                    background: isActive ? `linear-gradient(90deg, ${rareColor}12, transparent)` : undefined,
                  }}
                >
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center shrink-0"
                    style={{
                      background: isActive ? rareColor : `${rareColor}30`,
                      boxShadow: isActive ? `0 0 20px ${rareColor}40` : `0 0 8px ${rareColor}15`,
                      transition: 'all 0.3s',
                    }}
                  />
                  <div className="flex-1 min-w-0">
                    <div className="text-sm font-bold text-white">{s.name}</div>
                    <div className="text-[11px] text-gray-400">{s.nameEn}</div>
                  </div>
                  <Badge
                    variant="outline"
                    className="text-[10px] border-white/10 shrink-0"
                    style={{ color: rareColor, background: isActive ? `${rareColor}15` : undefined }}
                  >
                    {rarityLabel}
                  </Badge>
                </motion.button>
              );
            })}
          </div>
        </div>

        <AnimatePresence>
          {activeSignId && (() => {
            const s = PALM_SIGNS.find((x) => x.id === activeSignId);
            if (!s) return null;
            const rareColor =
              s.rarity === 'very-rare' ? '#f0c040'
              : s.rarity === 'rare' ? '#a78bfa'
              : '#94a3b8';
            const rarityLabel = s.rarity === 'very-rare' ? 'نادرة جدًا' : s.rarity === 'rare' ? 'نادرة' : 'شائعة';
            return (
              <motion.div
                key={s.id}
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -12 }}
                transition={{ duration: 0.35 }}
                className="glass-card glow-border p-5 sm:p-6 mt-5 relative overflow-hidden"
              >
                <div className="absolute inset-0 pointer-events-none" style={{ background: `radial-gradient(ellipse at 50% 0%, ${rareColor}10, transparent 60%)` }} />
                <div className="relative z-10">
                  <div className="flex items-center gap-4 mb-4">
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center shrink-0"
                      style={{
                        background: `linear-gradient(135deg, ${rareColor}30, ${rareColor}70)`,
                        boxShadow: `0 0 25px ${rareColor}30`,
                      }}
                    />
                    <div>
                      <h3 className="text-lg font-bold text-white">{s.name}</h3>
                      <p className="text-xs text-gray-400">{s.nameEn}</p>
                    </div>
                    <Badge
                      variant="outline"
                      className="text-[10px] border-white/10 ms-auto"
                      style={{ color: rareColor, background: `${rareColor}10` }}
                    >
                      {rarityLabel}
                    </Badge>
                  </div>
                  <p className="text-sm text-gray-300 leading-relaxed">{s.meaning}</p>
                </div>
              </motion.div>
            );
          })()}
        </AnimatePresence>
      </div>
    </div>
  );
}

// ============================================================
//  Line Detail Card (used in Learn tab)
// ============================================================

function LineDetailCard({ line }: { line: PalmLine }) {
  return (
    <div
      className="glass-card p-5 border-e-2"
      style={{ borderInlineEndColor: `${line.color}80` }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span
          className="w-3 h-3 rounded-full"
          style={{ background: line.color }}
        />
        <h3 className="text-lg font-bold text-white">
          {line.name}{' '}
          <span className="text-xs text-gray-500">({line.nameEn})</span>
        </h3>
      </div>
      <p className="text-xs text-amber-300/90 mb-2">
        <span className="font-bold">الموقع: </span>
        {line.location}
      </p>
      <p className="text-sm text-gray-300 leading-relaxed mb-3">
        {line.meaning}
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
        {[
          { label: 'قصير', value: line.lengthInterpretation.short },
          { label: 'متوسط', value: line.lengthInterpretation.medium },
          { label: 'طويل', value: line.lengthInterpretation.long },
        ].map((it) => (
          <div
            key={it.label}
            className="text-xs p-2 rounded-lg bg-white/5 border border-white/5"
          >
            <div className="text-amber-300 font-bold mb-1">
              الطول: {it.label}
            </div>
            <p className="text-gray-300 leading-relaxed">{it.value}</p>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 mb-3">
        {[
          { label: 'سطحي', value: line.depthInterpretation.shallow },
          { label: 'متوسط', value: line.depthInterpretation.medium },
          { label: 'عميق', value: line.depthInterpretation.deep },
        ].map((it) => (
          <div
            key={it.label}
            className="text-xs p-2 rounded-lg bg-white/5 border border-white/5"
          >
            <div className="text-amber-300 font-bold mb-1">
              العمق: {it.label}
            </div>
            <p className="text-gray-300 leading-relaxed">{it.value}</p>
          </div>
        ))}
      </div>

      <div className="space-y-2 text-xs text-gray-300">
        <p className="p-2 bg-white/5 rounded-lg">
          <span className="text-amber-300 font-bold">الانكسارات: </span>
          {line.breaksMeaning}
        </p>
        <p className="p-2 bg-white/5 rounded-lg">
          <span className="text-amber-300 font-bold">الفروع: </span>
          {line.branchesMeaning}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-3">
        <div className="text-xs p-3 rounded-lg bg-emerald-500/5 border border-emerald-500/15">
          <div className="text-emerald-400 font-bold mb-1.5 flex items-center gap-1">
            <CheckCircle2 className="w-3.5 h-3.5" /> علامات إيجابية
          </div>
          <ul className="space-y-1 list-disc list-inside marker:text-emerald-400 text-gray-300">
            {line.positiveSigns.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
        <div className="text-xs p-3 rounded-lg bg-red-500/5 border border-red-500/15">
          <div className="text-red-400 font-bold mb-1.5 flex items-center gap-1">
            <AlertCircle className="w-3.5 h-3.5" /> علامات تنبيهية
          </div>
          <ul className="space-y-1 list-disc list-inside marker:text-red-400 text-gray-300">
            {line.negativeSigns.map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </div>
      </div>
    </div>
  );
}

// ============================================================
//  Line Summary Card (compact, in Learn tab grid)
// ============================================================

function LineSummaryCard({
  line,
  onActivate,
}: {
  line: PalmLine;
  onActivate: () => void;
}) {
  return (
    <motion.button
      onClick={onActivate}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      whileHover={{ y: -4 }}
      className="glass-card p-5 text-start w-full"
      style={{ borderInlineEnd: `3px solid ${line.color}80` }}
    >
      <div className="flex items-center gap-2 mb-2">
        <span
          className="w-3 h-3 rounded-full"
          style={{ background: line.color }}
        />
        <h4 className="text-base font-bold text-white">{line.name}</h4>
        <span className="text-xs text-gray-500">({line.nameEn})</span>
      </div>
      <p className="text-xs text-amber-300/90 mb-2">{line.location}</p>
      <p className="text-sm text-gray-300 leading-relaxed line-clamp-3">
        {line.meaning}
      </p>
      <div className="mt-3 text-xs text-purple-300 flex items-center gap-1 font-bold">
        اعرض التفاصيل
        <ChevronLeft className="w-3.5 h-3.5 rtl:rotate-180" />
      </div>
    </motion.button>
  );
}

// ============================================================
//  Tab 3: History
// ============================================================

function HistoryTab() {
  // useSyncExternalStore pattern to avoid setState-in-effect lint error.
  const readings = React.useSyncExternalStore(
    subscribeHistory,
    getHistorySnapshot,
    () => [] as SavedReading[]
  );
  const [selected, setSelected] = React.useState<SavedReading | null>(null);

  const handleDelete = (id: string) => {
    const next = readings.filter((r) => r.id !== id);
    writeHistory(next);
    refreshHistorySnapshot();
    if (selected?.id === id) setSelected(null);
    toast.success('تم حذف القراءة.');
  };

  const handleClearAll = () => {
    if (readings.length === 0) return;
    writeHistory([]);
    refreshHistorySnapshot();
    setSelected(null);
    toast.success('تم مسح كل السجل.');
  };

  if (readings.length === 0) {
    return (
      <div
        className="glass-card p-10 text-center"
        
      >
        <motion.div
          animate={{ y: [0, -8, 0] }}
          transition={{ duration: 3, repeat: Infinity }}
          className="w-20 h-20 mx-auto mb-4 rounded-2xl icon-grad-kaf flex items-center justify-center"
        >
          <History className="w-10 h-10 text-white" />
        </motion.div>
        <h3 className="text-xl font-bold text-gold mb-2">لا توجد قراءات بعد</h3>
        <p className="text-gray-400 max-w-md mx-auto">
          عندما تحلّل صورة كفّك، ستظهر القراءة هنا لتعود إليها لاحقًا. تنتهي
          القراءات محفوظة في متصفّحك فقط.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-5" >
      <div className="glass-card p-4 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-purple-300">
          <History className="w-5 h-5" />
          <span className="text-sm font-bold">
            لديك {readings.length} قراءة محفوظة
          </span>
        </div>
        <Button
          onClick={handleClearAll}
          variant="outline"
          size="sm"
          className="border-red-500/30 text-red-300 hover:bg-red-500/10"
        >
          <Trash2 className="w-4 h-4 ms-1" />
          مسح الكل
        </Button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {readings.map((r) => (
          <motion.div
            key={r.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-4 flex flex-col gap-3"
          >
            <div className="flex gap-3 items-start">
              <img
                src={r.thumb}
                alt="كفّك"
                className="w-16 h-16 object-cover rounded-lg border border-amber-400/30 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="text-xs text-amber-300 font-bold mb-1">
                  {formatArabicDate(r.timestamp)}
                </div>
                <p className="text-xs text-gray-300 line-clamp-3 leading-relaxed">
                  {r.analysis}
                </p>
              </div>
            </div>
            <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/5">
              <Button
                size="sm"
                variant="ghost"
                className="text-purple-300 hover:bg-purple-500/10 hover:text-purple-200 h-8"
                onClick={() => setSelected(r)}
              >
                <Eye className="w-3.5 h-3.5 ms-1" />
                عرض
              </Button>
              <Button
                size="sm"
                variant="ghost"
                className="text-red-300 hover:bg-red-500/10 hover:text-red-200 h-8"
                onClick={() => handleDelete(r.id)}
              >
                <Trash2 className="w-3.5 h-3.5 ms-1" />
                حذف
              </Button>
            </div>
          </motion.div>
        ))}
      </div>

      <HistoryDetailDialog
        reading={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

// ============================================================
//  History Detail Dialog
// ============================================================

function HistoryDetailDialog({
  reading,
  open,
  onOpenChange,
}: {
  reading: SavedReading | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!reading) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="bg-[#0f0f1a] border border-amber-500/30 text-white max-w-3xl max-h-[85vh] overflow-x-hidden overflow-y-auto modal-scroll"
        dir="rtl"
      >
        <DialogHeader>
          <DialogTitle className="text-gold text-xl">
            قراءة مؤرّخة — {formatArabicDate(reading.timestamp)}
          </DialogTitle>
          <DialogDescription className="text-gray-400 text-sm">
            تفاصيل قراءة سابقة لكفّك.
          </DialogDescription>
        </DialogHeader>

        <AnalysisResultView
          result={reading}
          imageData={reading.thumb}
          onReset={() => onOpenChange(false)}
        />
      </DialogContent>
    </Dialog>
  );
}

// ============================================================
//  Main Section
// ============================================================

export function QiraatAlkafSection() {
  const [tab, setTab] = React.useState<string>('analyze');
  const readings = React.useSyncExternalStore(
    subscribeHistory,
    getHistorySnapshot,
    () => [] as SavedReading[]
  );

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 py-8">
      <SectionHeader section={sectionMeta}>
        {readings.length > 0 && (
          <Badge
            variant="outline"
            className="mt-4 border-amber-500/40 text-amber-300 bg-amber-500/5"
          >
            <History className="w-3 h-3 ms-1" />
            {readings.length} قراءة محفوظة
          </Badge>
        )}
      </SectionHeader>

      <Tabs
        value={tab}
        onValueChange={setTab}
        className="w-full"
        dir="rtl"
      >
        <TabsList className="grid grid-cols-3 w-full max-w-md mx-auto mb-6 bg-white/5 border border-white/10 h-auto p-1">
          <TabsTrigger
            value="analyze"
            className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 data-[state=active]:bg-amber-500/15 data-[state=active]:text-amber-200 text-xs sm:text-sm"
          >
            <Hand className="w-4 h-4" />
            <span>اقرأ كفّك</span>
          </TabsTrigger>
          <TabsTrigger
            value="learn"
            className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 data-[state=active]:bg-amber-500/15 data-[state=active]:text-amber-200 text-xs sm:text-sm"
          >
            <BookOpen className="w-4 h-4" />
            <span>دليل خطوط الكفّ</span>
          </TabsTrigger>
          <TabsTrigger
            value="history"
            className="flex flex-col sm:flex-row items-center gap-1 sm:gap-2 py-2 data-[state=active]:bg-amber-500/15 data-[state=active]:text-amber-200 text-xs sm:text-sm"
          >
            <History className="w-4 h-4" />
            <span>سجلّ القراءات</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="analyze" className="focus-visible:outline-none">
          <AnalyzeTab />
        </TabsContent>
        <TabsContent value="learn" className="focus-visible:outline-none">
          <LearnTab />
        </TabsContent>
        <TabsContent value="history" className="focus-visible:outline-none">
          <HistoryTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}

