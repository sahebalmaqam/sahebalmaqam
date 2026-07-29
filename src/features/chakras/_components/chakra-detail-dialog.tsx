'use client';

import {
  CheckCircle2,
  AlertCircle,
  Sun,
  Gem,
} from 'lucide-react';
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogDescription } from '@/shared/ui/dialog';
import type { Chakra } from '../_types/chakras.types';
import { ELEMENT_ICONS } from '../_constants/chakras.constants';

interface ChakraDetailDialogProps {
  chakra: Chakra | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}

export function ChakraDetailDialog({ chakra, open, onOpenChange }: ChakraDetailDialogProps) {
  if (!chakra) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-2">
            <div
              className="w-16 h-16 rounded-full flex items-center justify-center text-2xl font-bold text-white"
              style={{ background: chakra.color, boxShadow: `0 0 30px ${chakra.color}80` }}
            >
              {chakra.position}
            </div>
            <div>
              <DialogTitle className="text-2xl text-gold">{chakra.name}</DialogTitle>
              <DialogDescription className="text-gray-400 text-sm">
                {chakra.sanskritName} • {chakra.colorName} • {chakra.element}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4 mt-4">
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="glass-card p-3 text-center">
              <div className="text-xs text-gray-400 mb-1">الموقع</div>
              <div className="text-xs text-white font-semibold">{chakra.location.split('،')[0]}</div>
            </div>
            <div className="glass-card p-3 text-center">
              <div className="text-xs text-gray-400 mb-1">العنصر</div>
              <div className="text-xs text-white font-semibold flex items-center justify-center gap-1">
                {ELEMENT_ICONS[chakra.element]} {chakra.element}
              </div>
            </div>
            <div className="glass-card p-3 text-center">
              <div className="text-xs text-gray-400 mb-1">اللون</div>
              <div className="text-xs font-semibold flex items-center justify-center gap-1.5">
                <span className="w-3 h-3 rounded-full inline-block" style={{ background: chakra.color }} />
                {chakra.colorName}
              </div>
            </div>
            <div className="glass-card p-3 text-center">
              <div className="text-xs text-gray-400 mb-1">التردد</div>
              <div className="text-xs text-white font-semibold">{chakra.frequency} هرتز</div>
            </div>
          </div>

          <div className="glass-card p-4">
            <h4 className="text-gold font-semibold mb-1 text-sm">الموقع التفصيلي</h4>
            <p className="text-gray-300 text-xs">{chakra.location}</p>
          </div>

          <div>
            <h4 className="text-gold font-semibold mb-2 text-sm">الأعضاء المرتبطة</h4>
            <div className="flex flex-wrap gap-2">
              {chakra.organs.map((o) => (
                <span key={o} className="tag-chip text-xs">{o}</span>
              ))}
            </div>
          </div>

          <div className="grid md:grid-cols-2 gap-3">
            <div className="glass-card p-4 border-emerald-500/20">
              <h4 className="text-emerald-400 font-semibold mb-2 text-sm flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> عند التوازن
              </h4>
              <ul className="space-y-1.5">
                {chakra.balancedTraits.map((t, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <span className="text-emerald-400 mt-0.5">◆</span>
                    <span>{t}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="glass-card p-4 border-rose-500/20">
              <h4 className="text-rose-400 font-semibold mb-2 text-sm flex items-center gap-2">
                <AlertCircle className="w-4 h-4" /> عند عدم التوازن
              </h4>
              <ul className="space-y-1.5">
                {chakra.imbalancedSymptoms.map((s, i) => (
                  <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                    <span className="text-rose-400 mt-0.5">◆</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="glass-card p-4">
            <h4 className="text-purple-300 font-semibold mb-2 text-sm flex items-center gap-2">
              <Sun className="w-4 h-4" /> تقنيات التوازن
            </h4>
            <ul className="space-y-1.5">
              {chakra.balancingTechniques.map((t, i) => (
                <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                  <span className="text-purple-400 mt-0.5">{i + 1}.</span>
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="glass-card p-4 border-yellow-500/20">
            <h4 className="text-yellow-300 font-semibold mb-2 text-sm flex items-center gap-2">
              <Sun className="w-4 h-4" /> تأكيدات الشاكرا
            </h4>
            <div className="space-y-2">
              {chakra.affirmations.map((a, i) => (
                <div key={i} className="text-xs text-gray-300 italic p-2 rounded-lg bg-yellow-500/5 border border-yellow-500/10">
                  «{a}»
                </div>
              ))}
            </div>
          </div>

          <div>
            <h4 className="text-gold font-semibold mb-2 text-sm flex items-center gap-2">
              <Gem className="w-4 h-4" /> الأحجار المناسبة
            </h4>
            <div className="flex flex-wrap gap-2">
              {chakra.crystals.map((c) => (
                <span key={c} className="px-3 py-1.5 rounded-lg text-xs font-medium" style={{ background: `${chakra.color}20`, color: chakra.color, border: `1px solid ${chakra.color}40` }}>
                  {c}
                </span>
              ))}
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
