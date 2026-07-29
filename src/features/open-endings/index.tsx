'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart,
  Sun,
  Scroll,
  Feather,
  Infinity,
  BookOpen,
  Clock,
  AlertTriangle,
  CheckCircle2,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  CYCLE_TYPES,
  CLOSURE_STAGES,
  CLOSURE_RITUALS,
  CLOSURE_JOURNAL_PROMPTS,
  toArabicNumeral,
  type CycleType,
  type ClosureStage,
  type ClosureRitual,
} from '@/shared/lib/data/open-endings-data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { Badge } from '@/shared/ui/badge';

const sectionMeta = getSection('openendings')!;

function CycleTypeCard({ item, index }: { item: CycleType; index: number }) {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass-card p-5 text-start relative overflow-hidden"
      
    >
      <div className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
        style={{ background: 'radial-gradient(circle at var(--gradient-origin), #14b8a6, transparent 70%)' }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-teal-500 to-purple-600">
          <Infinity className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{item.arabicName}</h3>
          <p className="text-[10px] text-gray-400">{item.duration}</p>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{item.description}</p>

      <div className="space-y-2.5">
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2.5">
          <p className="text-[10px] text-amber-300 font-bold mb-1 flex items-center gap-1">
            <AlertTriangle className="w-3 h-3" /> التكلفة الطاقية
          </p>
          <p className="text-xs text-gray-200">{item.energeticCost}</p>
        </div>

        <div>
          <p className="text-[10px] text-purple-300 font-bold mb-1.5 flex items-center gap-1">
            <Clock className="w-3 h-3" /> علامات عدم الاكتمال
          </p>
          <ul className="space-y-1 text-xs text-gray-300">
            {item.signsOfIncompletion.map((s, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-purple-400 mt-1">◆</span>
                <span>{s}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <p className="text-[10px] text-emerald-300 font-bold mb-1.5">طريقة الإغلاق</p>
          <p className="text-xs text-gray-200 bg-emerald-500/10 rounded-lg p-2.5 border border-emerald-500/20">
            {item.closureMethod}
          </p>
        </div>

        <div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-[10px] text-teal-300 hover:text-teal-200 transition-colors flex items-center gap-1"
          >
            {expanded ? 'إخفاء الطقس' : 'عرض خطوات الطقس'}
            <span className={`transition-transform ${expanded ? 'rotate-180' : ''}`}>▾</span>
          </button>
          <AnimatePresence>
            {expanded && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="space-y-1 text-xs text-gray-300 mt-1 overflow-hidden"
              >
                {item.closureRitual.map((r, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-teal-400 mt-1">✦</span>
                    <span>{r}</span>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3">
          <p className="text-[10px] text-purple-300 font-bold mb-1 flex items-center gap-1">
            <Sun className="w-3 h-3" /> تأكيد الشفاء
          </p>
          <p className="text-xs text-gold italic">«{item.affirmation}»</p>
        </div>
      </div>
    </motion.div>
  );
}

function CycleTypesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          كل دورة مفتوحة في حياتك تحمل طاقة عالقة تحتاج إلى إغلاق واعٍ. اكتشف أنواع الدورات التي قد تكون ما زالت تؤثر فيك.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CYCLE_TYPES.map((item, idx) => (
          <CycleTypeCard key={item.id} item={item} index={idx} />
        ))}
      </div>
    </div>
  );
}

function ClosureStageCard({ item, index }: { item: ClosureStage; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      className="glass-card p-5 text-start relative overflow-hidden"
      
    >
      <div className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
        style={{ background: 'radial-gradient(circle at var(--gradient-origin), #a855f7, transparent 70%)' }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-purple-500 to-violet-700">
          <span className="text-white font-bold text-lg">{toArabicNumeral(item.order)}</span>
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{item.arabicName}</h3>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{item.description}</p>

      <div className="space-y-2.5">
        <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2.5">
          <p className="text-[10px] text-amber-300 font-bold mb-1 flex items-center gap-1">
            <Heart className="w-3 h-3" /> العمل العاطفي
          </p>
          <p className="text-xs text-gray-200">{item.emotionalWork}</p>
        </div>

        <div>
          <p className="text-[10px] text-emerald-300 font-bold mb-1.5">الممارسات</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {item.practices.map((p, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-emerald-400 mt-1">◆</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="bg-teal-500/10 border border-teal-500/20 rounded-lg p-2.5">
          <p className="text-[10px] text-teal-300 font-bold mb-1 flex items-center gap-1">
            <CheckCircle2 className="w-3 h-3" /> كيف تعرف أنها اكتملت
          </p>
          <p className="text-xs text-gray-200">{item.howToKnowComplete}</p>
        </div>
      </div>
    </motion.div>
  );
}

function ClosureStagesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          عملية الإغلاق تمر بسبع مراحل، كل مرحلة تحمل عملاً عاطفياً وممارسات محددة. اعرف أين أنت في رحلتك.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CLOSURE_STAGES.map((item, idx) => (
          <ClosureStageCard key={item.id} item={item} index={idx} />
        ))}
      </div>
    </div>
  );
}

function ClosureRitualCard({ item, index }: { item: ClosureRitual; index: number }) {
  const [expanded, setExpanded] = React.useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      className="glass-card p-5 text-start relative overflow-hidden"
      
    >
      <div className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
        style={{ background: 'radial-gradient(circle at var(--gradient-origin), #f59e0b, transparent 70%)' }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center bg-gradient-to-br from-amber-500 to-orange-600">
          <Scroll className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{item.arabicName}</h3>
          <Badge className="bg-amber-500/20 text-amber-200 border border-amber-500/30 text-[9px]">
            {item.idealMoonPhase}
          </Badge>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{item.purpose}</p>

      <div className="space-y-2.5">
        <div>
          <p className="text-[10px] text-orange-300 font-bold mb-1">المواد اللازمة</p>
          <div className="flex flex-wrap gap-1.5">
            {item.materials.map((m, i) => (
              <Badge key={i} className="bg-gray-700/50 text-gray-300 border border-gray-600/30 text-[9px]">
                {m}
              </Badge>
            ))}
          </div>
        </div>

        <div>
          <p className="text-[10px] text-purple-300 font-bold mb-1">التحضير</p>
          <ul className="space-y-1 text-xs text-gray-300">
            {item.preparation.map((p, i) => (
              <li key={i} className="flex items-start gap-1.5">
                <span className="text-purple-400 mt-1">◆</span>
                <span>{p}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <button
            onClick={() => setExpanded(!expanded)}
            className="text-[10px] text-amber-300 hover:text-amber-200 transition-colors flex items-center gap-1"
          >
            {expanded ? 'إخفاء الخطوات' : 'عرض الخطوات'}
            <span className={`transition-transform ${expanded ? 'rotate-180' : ''}`}>▾</span>
          </button>
          <AnimatePresence>
            {expanded && (
              <motion.ul
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: 'auto', opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                className="space-y-1 text-xs text-gray-300 mt-1 overflow-hidden"
              >
                {item.steps.map((s, i) => (
                  <li key={i} className="flex items-start gap-1.5">
                    <span className="text-amber-400 mt-1">{toArabicNumeral(i + 1)}.</span>
                    <span>{s}</span>
                  </li>
                ))}
              </motion.ul>
            )}
          </AnimatePresence>
        </div>

        {expanded && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="bg-teal-500/10 border border-teal-500/20 rounded-lg p-2.5"
          >
            <p className="text-[10px] text-teal-300 font-bold mb-1">بعد الطقس</p>
            <ul className="space-y-1 text-xs text-gray-300">
              {item.followUp.map((f, i) => (
                <li key={i} className="flex items-start gap-1.5">
                  <span className="text-teal-400 mt-1">◆</span>
                  <span>{f}</span>
                </li>
              ))}
            </ul>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}

function ClosureRitualsTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          طقوس الإغلاق هي أدوات عملية لتحرير الطاقة العالقة. اختر الطقس الذي يناسب حالتك واتبع خطواته.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {CLOSURE_RITUALS.map((item, idx) => (
          <ClosureRitualCard key={item.id} item={item} index={idx} />
        ))}
      </div>
    </div>
  );
}

function JournalPromptsTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          أسئلة عميقة لمساعدتك على استكشاف مشاعرك وتسريع عملية الإغلاق. اكتب بإخلاص ودون تصفية.
        </p>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CLOSURE_JOURNAL_PROMPTS.map((prompt, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.3, delay: (idx % 10) * 0.05 }}
            className="glass-card p-4 text-start relative overflow-hidden group cursor-default"
            
          >
            <div className="absolute -inset-1 -z-10 opacity-10 blur-2xl group-hover:opacity-20 transition-opacity"
              style={{ background: 'radial-gradient(circle at var(--gradient-origin), #14b8a6, transparent 70%)' }}
            />
            <div className="flex items-start gap-2">
              <Feather className="w-4 h-4 text-teal-400 mt-0.5 flex-shrink-0" />
              <p className="text-xs text-gray-200 leading-relaxed">{prompt}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function OpenEndingsSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Infinity className="w-3 h-3 text-teal-300" /> أنواع الدورات
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Sun className="w-3 h-3 text-purple-300" /> مراحل الإغلاق
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Scroll className="w-3 h-3 text-amber-300" /> طقوس الإغلاق
          </span>
          <span className="tag-chip flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-emerald-300" /> أسئلة اليوميات
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="cycles" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="cycles"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Infinity className="w-4 h-4" />
            <span className="hidden sm:inline">أنواع الدورات</span>
            <span className="sm:hidden">الدورات</span>
          </TabsTrigger>
          <TabsTrigger
            value="stages"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">مراحل الإغلاق</span>
            <span className="sm:hidden">المراحل</span>
          </TabsTrigger>
          <TabsTrigger
            value="rituals"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Scroll className="w-4 h-4" />
            <span className="hidden sm:inline">طقوس الإغلاق</span>
            <span className="sm:hidden">الطقوس</span>
          </TabsTrigger>
          <TabsTrigger
            value="journal"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">أسئلة اليوميات</span>
            <span className="sm:hidden">اليوميات</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="cycles" className="mt-6">
          <CycleTypesTab />
        </TabsContent>
        <TabsContent value="stages" className="mt-6">
          <ClosureStagesTab />
        </TabsContent>
        <TabsContent value="rituals" className="mt-6">
          <ClosureRitualsTab />
        </TabsContent>
        <TabsContent value="journal" className="mt-6">
          <JournalPromptsTab />
        </TabsContent>
      </Tabs>

      <div className="mt-10 text-center text-[11px] text-gray-500 max-w-2xl mx-auto">
        الإغلاق ليس نهاية القصة بل بداية فصل جديد. كل نهاية تحمل في طياتها بذرة بداية أجمل.
      </div>
    </div>
  );
}

