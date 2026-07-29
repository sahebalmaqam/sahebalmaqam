'use client';

import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { MeridianMap } from './_components/meridian-map';
import { KundaliniGuide } from './_components/kundalini-guide';
import { HeartCoherence } from './_components/heart-coherence';
import { DailyExercises } from './_components/daily-exercises';

const TABS = [
  { id: 'meridians', label: 'المريديانات' },
  { id: 'kundalini', label: 'الكونداليني' },
  { id: 'coherence', label: 'انسجام القلب' },
  { id: 'exercises', label: 'تمارين الطاقة' },
];

export function BioenergySection() {
  const [activeTab, setActiveTab] = useState('meridians');

  return (
    <>
      <section className="min-h-screen bg-gradient-to-b from-[#0a0a0f] via-emerald-950/20 to-[#0a0a0f] py-20">
        <div className="container mx-auto px-4">
          <motion.div initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
            <div className="text-center mb-12">
              <h1 className="text-4xl md:text-5xl font-bold bg-gradient-to-l from-emerald-400 to-rose-500 bg-clip-text text-transparent mb-4">
                الطاقة الحيوية
              </h1>
              <p className="text-gray-400 text-lg max-w-2xl mx-auto">
                المريديانات والكونداليني ومجال القلب وتمارين الطاقة اليومية
              </p>
            </div>

            <div className="flex flex-wrap justify-center gap-2 mb-12">
              {TABS.map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`px-6 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-l from-emerald-400 to-rose-500 text-white shadow-lg shadow-emerald-500/20'
                      : 'bg-white/5 text-gray-400 hover:bg-white/10 hover:text-gray-200 border border-white/5'
                  }`}
                >
                  {tab.label}
                </button>
              ))}
            </div>

            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {activeTab === 'meridians' && <MeridianMap />}
              {activeTab === 'kundalini' && <KundaliniGuide />}
              {activeTab === 'coherence' && <HeartCoherence />}
              {activeTab === 'exercises' && <DailyExercises />}
            </motion.div>
          </motion.div>
        </div>
      </section>
    </>
  );
}
