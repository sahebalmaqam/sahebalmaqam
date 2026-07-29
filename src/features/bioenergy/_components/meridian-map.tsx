'use client';

import React from 'react';
import { motion } from 'framer-motion';

const MERIDIANS = [
  { name: 'الرئة', time: '3-5 صباحاً', element: 'معدن', emoji: '🫁', color: 'text-cyan-400' },
  { name: 'الأمعاء الغليظة', time: '5-7 صباحاً', element: 'معدن', emoji: '🫃', color: 'text-cyan-400' },
  { name: 'المعدة', time: '7-9 صباحاً', element: 'تراب', emoji: '🍽️', color: 'text-amber-400' },
  { name: 'الطحال', time: '9-11 صباحاً', element: 'تراب', emoji: '🫘', color: 'text-amber-400' },
  { name: 'القلب', time: '11-1 ظهراً', element: 'نار', emoji: '❤️', color: 'text-rose-400' },
  { name: 'الأمعاء الدقيقة', time: '1-3 ظهراً', element: 'نار', emoji: '🔄', color: 'text-rose-400' },
  { name: 'المثانة', time: '3-5 مساءً', element: 'ماء', emoji: '🫧', color: 'text-blue-400' },
  { name: 'الكلى', time: '5-7 مساءً', element: 'ماء', emoji: '🫘', color: 'text-blue-400' },
  { name: 'التامور', time: '7-9 مساءً', element: 'نار', emoji: '💗', color: 'text-rose-400' },
  { name: 'الثلاثي', time: '9-11 مساءً', element: 'نار', emoji: '🔱', color: 'text-rose-400' },
  { name: 'المرارة', time: '11-1 صباحاً', element: 'خشب', emoji: '🧪', color: 'text-emerald-400' },
  { name: 'الكبد', time: '1-3 صباحاً', element: 'خشب', emoji: '🫁', color: 'text-emerald-400' },
];

export function MeridianMap() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/[0.03] backdrop-blur-xl rounded-2xl border border-white/[0.06] p-6 md:p-8 mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">المريديانات الإثنا عشر</h2>
        <p className="text-gray-400 mb-6">خطوط الطاقة الرئيسية في الجسم حسب الطب الصيني التقليدي</p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">
          {MERIDIANS.map((m, i) => (
            <motion.div
              key={m.name}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.05 }}
              className="bg-white/[0.03] rounded-xl p-4 border border-white/[0.04] hover:border-white/[0.1] transition-all"
            >
              <div className="flex items-center gap-2 mb-1">
                <span className="text-lg">{m.emoji}</span>
                <span className="font-medium text-white">{m.name}</span>
              </div>
              <div className="text-sm text-gray-500">
                <span className={m.color}>{m.element}</span> · {m.time}
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </div>
  );
}
