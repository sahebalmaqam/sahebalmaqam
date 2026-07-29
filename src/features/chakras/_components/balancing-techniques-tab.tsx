'use client';

import { motion } from 'framer-motion';
import { BookOpen, Sun, Brain, Palette, Gem, Music, Activity, Circle } from 'lucide-react';
import { BALANCING_TECHNIQUES } from '@/shared/lib/data/chakras-data';

const TECHNIQUE_ICONS: Record<string, React.ReactNode> = {
  meditation: <Brain className="w-5 h-5" />,
  color: <Palette className="w-5 h-5" />,
  crystals: <Gem className="w-5 h-5" />,
  sound: <Music className="w-5 h-5" />,
  yoga: <Activity className="w-5 h-5" />,
  affirmations: <Sun className="w-5 h-5" />,
};

export function BalancingTechniquesTab() {
  return (
    <div className="space-y-6">
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">تقنيات التوازن</h2>
        <p className="text-gray-400 text-sm">سط طرق عملية لتنشيط شاكراتك وإعادة توازنها</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {BALANCING_TECHNIQUES.map((t, i) => (
          <motion.div
            key={t.id}
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.4, delay: i * 0.06 }}
            className="glass-card p-6 relative overflow-hidden"
          >
            <div className="absolute -top-10 -end-10 w-32 h-32 rounded-full blur-3xl opacity-30" style={{ background: t.color }} />
            <div className="relative">
              <div className="flex items-center gap-3 mb-3">
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center text-white"
                  style={{ background: `linear-gradient(135deg, ${t.color}, ${t.color}aa)`, boxShadow: `0 0 20px ${t.color}50` }}
                >
                  {TECHNIQUE_ICONS[t.id] ?? <Circle className="w-5 h-5" />}
                </div>
                <div>
                  <h3 className="text-lg font-bold text-gold">{t.name}</h3>
                  <p className="text-[11px] text-gray-400">{t.duration}</p>
                </div>
              </div>

              <p className="text-sm text-gray-300 leading-relaxed mb-4">{t.description}</p>

              <div className="space-y-2">
                <h4 className="text-xs text-purple-300 font-semibold flex items-center gap-1.5">
                  <BookOpen className="w-3.5 h-3.5" /> الخطوات
                </h4>
                <ol className="space-y-1.5">
                  {t.steps.map((s, si) => (
                    <li key={si} className="text-xs text-gray-300 flex items-start gap-2">
                      <span className="shrink-0 w-5 h-5 rounded-full flex items-center justify-center text-[10px] font-bold text-white" style={{ background: t.color }}>{si + 1}</span>
                      <span className="pt-0.5">{s}</span>
                    </li>
                  ))}
                </ol>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
