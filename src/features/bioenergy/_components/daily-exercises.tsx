'use client';

import React from 'react';
import { motion } from 'framer-motion';
import { Footprints, Shield, Wind, Sun, Zap } from 'lucide-react';

const EXERCISES = [
  { name: 'التجذر', icon: Footprints, color: 'text-amber-400', desc: 'قف حافياً على الأرض وتخيل جذوراً من قدميك تمتد في الأرض' },
  { name: 'التوسيط', icon: Sun, color: 'text-yellow-400', desc: 'تخيل عموداً من نور يمتد من قاعدة عمودك الفقري إلى عنان السماء' },
  { name: 'التنقية', icon: Wind, color: 'text-cyan-400', desc: 'تنفس بعمق وتخيل كل طاقة سلبية تخرج مع الزفير' },
  { name: 'الحماية', icon: Shield, color: 'text-violet-400', desc: 'تخيل شرنقة من نور أبيض تحيط بك وتحميك من الطاقات السلبية' },
  { name: 'التوازن', icon: Zap, color: 'text-emerald-400', desc: 'تنفس في كل شاكرا من الأسفل للأعلى ولوناً بلونها' },
];

export function DailyExercises() {
  return (
    <div className="max-w-4xl mx-auto">
      <div className="bg-white/[0.03] backdrop-blur-xl rounded-2xl border border-white/[0.06] p-6 md:p-8 mb-8">
        <h2 className="text-2xl font-bold text-white mb-2">تمارين الطاقة اليومية</h2>
        <p className="text-gray-400 mb-6">خمس تمارين أساسية لبدء يومك بطاقة متجددة</p>
        <div className="grid gap-4">
          {EXERCISES.map((ex, i) => {
            const Icon = ex.icon;
            return (
              <motion.div
                key={ex.name}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className="flex items-start gap-4 p-4 bg-white/[0.02] rounded-xl border border-white/[0.04]"
              >
                <div className="flex items-center justify-center w-10 h-10 rounded-full bg-white/[0.04] shrink-0">
                  <Icon className={`w-5 h-5 ${ex.color}`} />
                </div>
                <div>
                  <h3 className="font-semibold text-white mb-1">{ex.name}</h3>
                  <p className="text-sm text-gray-400">{ex.desc}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
