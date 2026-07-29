'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { AlertTriangle, Sparkles } from 'lucide-react';

const STAGES = [
  { stage: 1, name: 'التطهير', desc: 'تنظيف الشاكرات السفلية وإزالة الانسدادات الطاقية', duration: 'عدة أسابيع' },
  { stage: 2, name: 'الإحماء', desc: 'تدفق الطاقة في القناة المركزية مع أحاسيس الحرارة والوخز', duration: 'عدة أشهر' },
  { stage: 3, name: 'الصحوة', desc: 'ارتفاع الكونداليني عبر الشاكرات مع تجارب بصيرة عميقة', duration: 'متغير' },
  { stage: 4, name: 'الاتحاد', desc: 'وصول الكونداليني للتاج وتحقيق حالة الوعي المتسامي', duration: 'نادر' },
];

export function KundaliniGuide() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/[0.03] backdrop-blur-xl rounded-2xl border border-white/[0.06] p-6 md:p-8 mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">صحوة الكونداليني</h2>
        <p className="text-gray-400 mb-6">دليل شامل لأربع مراحل لصحوة طاقة الكونداليني</p>

        <div className="flex items-start gap-3 p-4 bg-amber-500/10 border border-amber-500/20 rounded-xl mb-6">
          <AlertTriangle className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
          <p className="text-sm text-amber-300/90">
            صحوة الكونداليني عملية قوية. يُنصح بالتوجيه من معلم مختص وعدم استعجال العملية.
          </p>
        </div>

        <div className="space-y-4">
          {STAGES.map((s, i) => (
            <motion.div
              key={s.stage}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: i * 0.1 }}
              className="relative flex gap-4 p-4 bg-white/[0.02] rounded-xl border border-white/[0.04]"
            >
              <div className="flex items-center justify-center w-10 h-10 rounded-full bg-gradient-to-br from-rose-400 to-emerald-400 text-white font-bold text-sm shrink-0">
                {s.stage}
              </div>
              <div>
                <div className="flex items-center gap-2 mb-1">
                  <h3 className="font-semibold text-white">{s.name}</h3>
                  <span className="text-xs text-gray-500">({s.duration})</span>
                </div>
                <p className="text-sm text-gray-400">{s.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>

        <div className="flex items-center justify-center gap-2 mt-6 text-sm text-gray-500">
          <Sparkles className="w-4 h-4 text-emerald-400" />
          <span>الكونداليني طاقة روحية كامنة في قاعدة العمود الفقري</span>
        </div>
      </div>
    </div>
  );
}
