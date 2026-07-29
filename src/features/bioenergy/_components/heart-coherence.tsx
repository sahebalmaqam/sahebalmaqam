'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Activity } from 'lucide-react';

const TECHNIQUES = [
  { name: 'التنفس القلبي', desc: 'ركز على منطقة القلب وتنفس بعمق 5 ثوانٍ شهيقاً و5 ثوانٍ زفيراً', duration: '5 دقائق' },
  { name: 'الامتنان القلبي', desc: 'استحضر شعور الامتنان لشيء أو شخص في حياتك واشعر به في قلبك', duration: '3 دقائق' },
  { name: 'إرسال الحب', desc: 'تخيل نوراً وردياً يخرج من قلبك ويتجه إلى شخص تحبه أو حتى شخص تمر معه بصعوبة', duration: '5 دقائق' },
  { name: 'التجذر القلبي', desc: 'تخيل جذوراً من نور تخرج من قلبك وتمتد في الأرض لتثبتك', duration: '7 دقائق' },
];

export function HeartCoherence() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/[0.03] backdrop-blur-xl rounded-2xl border border-white/[0.06] p-6 md:p-8 mb-8">
        <div className="flex items-center gap-3 mb-6">
          <Heart className="w-6 h-6 text-rose-400" />
          <h2 className="text-2xl font-bold text-white">انسجام القلب</h2>
        </div>
        <p className="text-gray-400 mb-6">
          تقنيات معهد هارتماث (HeartMath) لتحقيق انسجام بين القلب والدماغ
        </p>
        <div className="grid gap-4">
          {TECHNIQUES.map((t, i) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-white/[0.02] rounded-xl p-5 border border-white/[0.04]"
            >
              <div className="flex items-center justify-between mb-2">
                <h3 className="font-semibold text-white">{t.name}</h3>
                <span className="text-xs text-emerald-400/80 bg-emerald-400/10 px-2 py-0.5 rounded-full">{t.duration}</span>
              </div>
              <p className="text-sm text-gray-400">{t.desc}</p>
            </motion.div>
          ))}
        </div>
        <div className="flex items-center gap-2 mt-6 text-xs text-gray-500">
          <Activity className="w-3.5 h-3.5" />
          <span>مستندة إلى أبحاث معهد HeartMath في تنظيم ضربات القلب</span>
        </div>
      </div>
    </div>
  );
}
