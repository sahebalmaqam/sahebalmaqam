'use client';

import { CHAKRAS } from '@/shared/lib/data/chakras-data';

interface ChakraBodyDiagramProps {
  selectedId: string | null;
  onSelect: (id: string) => void;
}

const POSITIONS: Record<string, { cx: number; cy: number; r: number }> = {
  sahasrara: { cx: 150, cy: 50, r: 22 },
  ajna: { cx: 150, cy: 95, r: 18 },
  vishuddha: { cx: 150, cy: 145, r: 18 },
  anahata: { cx: 150, cy: 210, r: 22 },
  manipura: { cx: 150, cy: 270, r: 18 },
  svadhisthana: { cx: 150, cy: 325, r: 18 },
  muladhara: { cx: 150, cy: 380, r: 18 },
};

export function ChakraBodyDiagram({ selectedId, onSelect }: ChakraBodyDiagramProps) {
  return (
    <div className="flex justify-center" style={{ direction: 'ltr' }}>
      <svg
        viewBox="0 0 300 520"
        className="w-[260px] sm:w-[300px] h-auto"
        style={{ filter: 'drop-shadow(0 0 20px rgba(139,92,246,0.2))' }}
      >
        <defs>
          <linearGradient id="bodyGrad" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#8b5cf6" stopOpacity="0.15" />
            <stop offset="50%" stopColor="#6366f1" stopOpacity="0.10" />
            <stop offset="100%" stopColor="#a855f7" stopOpacity="0.15" />
          </linearGradient>
          <filter id="glow">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>

        <ellipse cx="150" cy="55" rx="35" ry="42" fill="url(#bodyGrad)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
        <rect x="138" y="92" width="24" height="20" fill="url(#bodyGrad)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
        <path d="M 110 112 Q 100 115 100 130 L 100 290 Q 100 305 110 310 L 190 310 Q 200 305 200 290 L 200 130 Q 200 115 190 112 Z" fill="url(#bodyGrad)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
        <path d="M 100 130 Q 70 160 60 280 L 75 290 Q 85 200 105 145 Z" fill="url(#bodyGrad)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
        <path d="M 200 130 Q 230 160 240 280 L 225 290 Q 215 200 195 145 Z" fill="url(#bodyGrad)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
        <path d="M 110 310 Q 95 330 100 365 L 200 365 Q 205 330 190 310 Z" fill="url(#bodyGrad)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
        <path d="M 110 365 Q 105 440 95 510 L 120 510 Q 125 440 130 365 Z" fill="url(#bodyGrad)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />
        <path d="M 190 365 Q 195 440 205 510 L 180 510 Q 175 440 170 365 Z" fill="url(#bodyGrad)" stroke="rgba(255,255,255,0.15)" strokeWidth="1.5" />

        <line x1="150" y1="100" x2="150" y2="370" stroke="rgba(139,92,246,0.2)" strokeWidth="1" strokeDasharray="3 5" />

        {CHAKRAS.map((c) => {
          const p = POSITIONS[c.id];
          if (!p) return null;
          const isSelected = selectedId === c.id;
          return (
            <g key={c.id} onClick={() => onSelect(c.id)} style={{ cursor: 'pointer' }}>
              <circle cx={p.cx} cy={p.cy} r={p.r + 6} fill="none" stroke={c.color} strokeWidth="1" opacity={isSelected ? 0.8 : 0.3} />
              <circle cx={p.cx} cy={p.cy} r={p.r} fill={c.color} opacity={isSelected ? 0.6 : 0.3} filter="url(#glow)" />
              <circle cx={p.cx} cy={p.cy} r={p.r - 4} fill={c.color} opacity={isSelected ? 1 : 0.85} stroke="#fff" strokeWidth={isSelected ? 2 : 0.5} strokeOpacity={isSelected ? 1 : 0.4} />
              <text x={p.cx} y={p.cy + 5} textAnchor="middle" fontSize="14" fontWeight="bold" fill="#fff" opacity={0.9}>{c.position}</text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
