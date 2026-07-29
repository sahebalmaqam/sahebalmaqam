'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import { Heart, Briefcase, Circle, Sparkles } from 'lucide-react';
import {
  ZODIAC_SIGNS,
  ELEMENTS,
  getSignById,
  type ZodiacSign,
  type ZodiacElement,
} from '@/shared/lib/data/zodiac-data';
import { Badge } from '@/shared/ui/badge';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/dialog';
import { cn } from '@/shared/lib/utils';

export function ElementBadge({ element }: { element: ZodiacElement }) {
  const meta = ELEMENTS[element];
  return (
    <span
      className={cn(
        'inline-flex items-center gap-1 px-2.5 py-1 rounded-full border text-[11px] font-medium',
        meta.bgClass,
        meta.textClass
      )}
    >
      <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: meta.color }} />
      {element}
    </span>
  );
}

export function ZodiacCard({
  sign,
  onClick,
  index,
}: {
  sign: ZodiacSign;
  onClick: () => void;
  index: number;
}) {
  const elementMeta = ELEMENTS[sign.element];
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      className="group glass-card p-5 text-start relative overflow-hidden cursor-pointer w-full"
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-25 blur-2xl transition-opacity duration-500"
        style={{ background: `radial-gradient(circle at center, ${elementMeta.color}, transparent 70%)` }}
      />
      <div className="flex items-start justify-between mb-3">
        <div
          className="text-5xl font-bold transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3"
          style={{ color: elementMeta.color, textShadow: `0 0 20px ${elementMeta.color}60` }}
        >
          {sign.symbol}
        </div>
        <ElementBadge element={sign.element} />
      </div>
      <h3 className="text-xl font-bold text-gold mb-1 group-hover:text-yellow-300 transition-colors">{sign.name}</h3>
      <p className="text-xs text-gray-400 mb-3">{sign.dates}</p>
      <div className="flex items-center gap-1.5 text-xs text-gray-300">
        <Circle className="w-3 h-3 text-purple-300" />
        <span>الكوكب الحاكم: {sign.rulingPlanet}</span>
      </div>
      <div className="absolute top-4 end-4 opacity-0 group-hover:opacity-100 transition-opacity">
        <div className="w-7 h-7 rounded-full flex items-center justify-center" style={{ backgroundColor: `${elementMeta.color}20` }}>
          <span className="text-xs rtl:scale-x-[-1]" style={{ color: elementMeta.color }}>{'←'}</span>
        </div>
      </div>
    </motion.button>
  );
}

export function SignDetailDialog({
  sign,
  open,
  onOpenChange,
}: {
  sign: ZodiacSign | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  const elementMeta = sign ? ELEMENTS[sign.element] : null;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-3xl max-h-[90vh] overflow-x-hidden overflow-y-auto bg-[#0f0f1a] border-purple-500/30 modal-scroll">
        {sign && elementMeta && (
          <>
            <DialogHeader className="space-y-1">
              <div className="flex items-center gap-4">
                <div className="text-6xl font-bold" style={{ color: elementMeta.color, textShadow: `0 0 30px ${elementMeta.color}80` }}>{sign.symbol}</div>
                <div className="flex-1">
                  <DialogTitle className="text-3xl text-gold font-bold">برج {sign.name}</DialogTitle>
                  <DialogDescription className="text-gray-400 mt-1">{sign.dates} • الكوكب الحاكم: {sign.rulingPlanet}</DialogDescription>
                </div>
                <ElementBadge element={sign.element} />
              </div>
            </DialogHeader>

            <div className="space-y-5 mt-2">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="glass-card p-4 !rounded-xl">
                  <h4 className="text-emerald-300 font-semibold mb-2 text-sm flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-emerald-400" /> الصفات الإيجابية
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {sign.positiveTraits.map((t) => (
                      <Badge key={t} variant="outline" className="bg-emerald-500/10 border-emerald-500/30 text-emerald-200 text-[11px]">{t}</Badge>
                    ))}
                  </div>
                </div>
                <div className="glass-card p-4 !rounded-xl">
                  <h4 className="text-red-300 font-semibold mb-2 text-sm flex items-center gap-2">
                    <span className="w-2 h-2 rounded-full bg-red-400" /> الصفات السلبية
                  </h4>
                  <div className="flex flex-wrap gap-1.5">
                    {sign.negativeTraits.map((t) => (
                      <Badge key={t} variant="outline" className="bg-red-500/10 border-red-500/30 text-red-200 text-[11px]">{t}</Badge>
                    ))}
                  </div>
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <div className="glass-card p-4 !rounded-xl">
                  <p className="text-xs text-gray-400 mb-1.5">الألوان المحظوظة</p>
                  <div className="flex flex-wrap gap-1.5">
                    {sign.luckyColors.map((c) => (
                      <span key={c} className="text-xs px-2 py-0.5 rounded-full bg-purple-500/10 border border-purple-500/20 text-purple-200">{c}</span>
                    ))}
                  </div>
                </div>
                <div className="glass-card p-4 !rounded-xl">
                  <p className="text-xs text-gray-400 mb-1.5">الأرقام المحظوظة</p>
                  <div className="flex flex-wrap gap-1.5">
                    {sign.luckyNumbers.map((n) => (
                      <span key={n} className="w-7 h-7 rounded-full bg-gradient-to-br from-amber-500/20 to-yellow-500/20 border border-amber-500/30 text-amber-200 text-xs flex items-center justify-center font-bold">{n}</span>
                    ))}
                  </div>
                </div>
                <div className="glass-card p-4 !rounded-xl">
                  <p className="text-xs text-gray-400 mb-1.5">الحجر الكريم</p>
                  <p className="text-sm text-gold font-semibold">{sign.luckyStone}</p>
                </div>
              </div>

              <div className="glass-card p-4 !rounded-xl">
                <h4 className="text-purple-200 font-semibold mb-2 text-sm">الأبراج المتوافقة</h4>
                <div className="flex flex-wrap gap-2">
                  {sign.compatibleSigns.map((id) => {
                    const s = getSignById(id);
                    if (!s) return null;
                    return (
                      <span key={id} className="text-xs px-2.5 py-1 rounded-full bg-pink-500/10 border border-pink-500/30 text-pink-200 flex items-center gap-1">
                        <span style={{ color: ELEMENTS[s.element].color }}>{s.symbol}</span>
                        {s.name}
                      </span>
                    );
                  })}
                </div>
              </div>

              <div className="space-y-3">
                <ForecastBlock title="توقعات اليوم" text={sign.dailyForecast} accent="#0ea5e9" />
                <ForecastBlock title="توقعات الأسبوع" text={sign.weeklyForecast} accent="#8b5cf6" />
                <ForecastBlock title="توقعات الشهر" text={sign.monthlyForecast} accent="#f0c040" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                <AdviceBlock icon={<Heart className="w-4 h-4" />} title="الحب" text={sign.loveCompatibility} color="#ec4899" />
                <AdviceBlock icon={<Briefcase className="w-4 h-4" />} title="العمل" text={sign.careerAdvice} color="#10b981" />
                <AdviceBlock icon={<Sparkles className="w-4 h-4" />} title="الصحة" text={sign.healthAdvice} color="#0ea5e9" />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <ForecastBlock title="نصيحة اليوم" text={sign.dailyAdvice} accent="#f59e0b" />
                <div className="rounded-xl p-4 border bg-amber-500/10 border-amber-500/30">
                  <h4 className="font-semibold mb-2 text-sm flex items-center gap-2 text-amber-400">
                    <span className="w-1 h-4 rounded-full bg-amber-400" />
                    اليوم المحظوظ
                  </h4>
                  <p className="text-sm text-gray-300">{sign.luckyDay}</p>
                </div>
              </div>
            </div>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}

export function ForecastBlock({ title, text, accent }: { title: string; text: string; accent: string }) {
  return (
    <div className="rounded-xl p-4 border" style={{ background: `${accent}10`, borderColor: `${accent}30` }}>
      <h4 className="font-semibold mb-2 text-sm flex items-center gap-2" style={{ color: accent }}>
        <span className="w-1 h-4 rounded-full" style={{ backgroundColor: accent }} />
        {title}
      </h4>
      <p className="text-sm text-gray-300 leading-relaxed">{text}</p>
    </div>
  );
}

export function AdviceBlock({ icon, title, text, color }: { icon: React.ReactNode; title: string; text: string; color: string }) {
  return (
    <div className="glass-card p-4 !rounded-xl" style={{ borderColor: `${color}25` }}>
      <h4 className="font-semibold mb-2 text-sm flex items-center gap-2" style={{ color }}>
        {icon}
        {title}
      </h4>
      <p className="text-xs text-gray-300 leading-relaxed">{text}</p>
    </div>
  );
}

export function SignSelect({ label, value, onChange }: { label: string; value: string; onChange: (v: string) => void }) {
  return (
    <div className="space-y-2">
      <label className="text-sm text-gray-300 block">{label}</label>
      <Select value={value} onValueChange={onChange}>
        <SelectTrigger className="w-full bg-white/5 border-white/10 h-11">
          <SelectValue placeholder="اختر البرج" />
        </SelectTrigger>
        <SelectContent className="bg-[#0f0f1a] border-purple-500/30 max-h-72">
          {ZODIAC_SIGNS.map((s: ZodiacSign) => (
            <SelectItem key={s.id} value={s.id}>
              <span className="inline-flex items-center gap-2">
                <span style={{ color: ELEMENTS[s.element].color }}>{s.symbol}</span>
                {s.name}
              </span>
            </SelectItem>
          ))}
        </SelectContent>
      </Select>
    </div>
  );
}

export function SignBadge({ sign }: { sign: ZodiacSign }) {
  const elementMeta = ELEMENTS[sign.element];
  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className="w-16 h-16 rounded-full flex items-center justify-center text-3xl font-bold border-2"
        style={{ color: elementMeta.color, borderColor: `${elementMeta.color}40`, background: `${elementMeta.color}10` }}
      >
        {sign.symbol}
      </div>
      <span className="text-sm font-semibold text-gold">{sign.name}</span>
    </div>
  );
}

export function CompatibilityRing({ percentage }: { percentage: number }) {
  const uniqueId = React.useId();
  const gradientId = `compatGradient-${uniqueId}`;
  const glowId = `ringGlow-${uniqueId}`;

  const radius = 70;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference - (percentage / 100) * circumference;

  let strokeColor = '#ef4444';
  if (percentage >= 85) strokeColor = '#10b981';
  else if (percentage >= 70) strokeColor = '#8b5cf6';
  else if (percentage >= 55) strokeColor = '#f0c040';
  else if (percentage >= 40) strokeColor = '#fb923c';

  return (
    <div className="relative w-44 h-44">
      <svg className="w-full h-full -rotate-90" viewBox="0 0 180 180">
        <defs>
          <linearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor={strokeColor} stopOpacity="0.9" />
            <stop offset="50%" stopColor="#a78bfa" stopOpacity="1" />
            <stop offset="100%" stopColor={strokeColor} stopOpacity="0.9" />
          </linearGradient>
          <filter id={glowId} x="-50%" y="-50%" width="200%" height="200%">
            <feGaussianBlur stdDeviation="3" result="coloredBlur" />
            <feMerge>
              <feMergeNode in="coloredBlur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
        <circle cx="90" cy="90" r={radius} fill="none" stroke="rgba(255,255,255,0.08)" strokeWidth="10" />
        <motion.circle
          cx="90" cy="90" r={radius} fill="none" stroke={`url(#${gradientId})`} strokeWidth="10" strokeLinecap="round"
          strokeDasharray={circumference}
          initial={{ strokeDashoffset: circumference }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.2, ease: 'easeOut' }}
          filter={`url(#${glowId})`}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <motion.span
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.3, duration: 0.5 }}
          className="text-4xl font-bold"
          style={{ color: strokeColor, textShadow: `0 0 20px ${strokeColor}80` }}
        >
          {percentage}%
        </motion.span>
        <span className="text-xs text-gray-400 mt-1">نسبة التوافق</span>
      </div>
    </div>
  );
}

export function CompatibilitySection({ icon, title, text, color }: { icon: React.ReactNode; title: string; text: string; color: string }) {
  return (
    <div className="glass-card p-4 !rounded-xl" style={{ borderColor: `${color}25` }}>
      <h4 className="font-semibold mb-2 text-sm flex items-center gap-2" style={{ color }}>
        {icon}
        {title}
      </h4>
      <p className="text-xs text-gray-300 leading-relaxed">{text.replace(/^[^:]+:/, '').trim()}</p>
    </div>
  );
}
