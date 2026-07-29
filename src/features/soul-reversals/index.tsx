'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Moon,
  Shield,
  AlertTriangle,
  ChevronDown,
  Quote,
  Circle,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  REVERSAL_STAGES,
  REVERSAL_TRIGGERS,
  REVERSAL_PRACTICES,
  REVERSAL_QUOTES,
  toArabicNumeral,
  type ReversalStage,
  type ReversalTrigger,
  type ReversalPractice,
} from '@/shared/lib/data/soul-reversals-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import { Badge } from '@/shared/ui/badge';

const sectionMeta = getSection('soulreversals')!;

function StageCard({ item }: { item: ReversalStage }) {
  const [expanded, setExpanded] = React.useState(false);
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="glass-card p-5 text-start relative overflow-hidden cursor-pointer"
      
      onClick={() => setExpanded(!expanded)}
    >
      <div className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
        style={{ background: 'radial-gradient(circle at var(--gradient-origin), #a855f7, transparent 70%)' }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #a855f7, #7c3aed)' }}
        >
          <Moon className="w-5 h-5 text-white" />
        </div>
        <div className="flex-1">
          <div className="flex items-center gap-2">
            <h3 className="text-base font-bold text-gold">{item.arabicName}</h3>
            <Badge className="bg-purple-500/20 text-purple-200 border border-purple-500/30 text-[9px]">
              المرحلة {toArabicNumeral(item.order)}
            </Badge>
          </div>
          <p className="text-[10px] text-gray-400">{item.duration}</p>
        </div>
        <ChevronDown className={`w-4 h-4 text-gray-400 transition-transform ${expanded ? 'rotate-180' : ''}`} />
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{item.description}</p>

      <AnimatePresence>
        {expanded && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: 'auto', opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="overflow-hidden"
          >
            <div className="space-y-3 pt-2 border-t border-white/5">
              <div>
                <p className="text-[10px] text-orange-300 font-bold mb-1.5">الأعراض</p>
                <ul className="space-y-1 text-xs text-gray-300">
                  {item.symptoms.map((s, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-orange-400 mt-1">◆</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2.5">
                <p className="text-[10px] text-amber-300 font-bold mb-1">المهمة الروحية</p>
                <p className="text-xs text-gray-200 leading-relaxed">{item.spiritualTask}</p>
              </div>
              <div>
                <p className="text-[10px] text-emerald-300 font-bold mb-1.5">الدعم</p>
                <ul className="space-y-1 text-xs text-gray-300">
                  {item.support.map((s, i) => (
                    <li key={i} className="flex items-start gap-1.5">
                      <span className="text-emerald-400 mt-1">◆</span>
                      <span>{s}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <div className="bg-red-500/10 border border-red-500/20 rounded-lg p-2.5">
                <p className="text-[10px] text-red-300 font-bold mb-1 flex items-center gap-1">
                  <AlertTriangle className="w-3 h-3" /> تحذير
                </p>
                <p className="text-xs text-gray-200 leading-relaxed">{item.warning}</p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}

function StagesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          رحلة أنقلابات الروح في سبع مراحل من الصحوة الأولى إلى البزوغ والتكامل. كل مرحلة تحمل مهامها الروحية وأعراضها وتحذيراتها.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {REVERSAL_STAGES.map((item) => (
          <StageCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function TriggerCard({ item }: { item: ReversalTrigger }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="glass-card p-5 text-start relative overflow-hidden"
      
    >
      <div className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
        style={{ background: 'radial-gradient(circle at var(--gradient-origin), #f59e0b, transparent 70%)' }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #f59e0b, #d97706)' }}
        >
          <Circle className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{item.arabicName}</h3>
          <p className="text-[10px] text-gray-400">{item.ageRange}</p>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{item.description}</p>

      <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-2.5 mb-3">
        <p className="text-[10px] text-purple-300 font-bold mb-1">الارتباط الفلكي</p>
        <p className="text-xs text-gray-200">{item.astrologicalCorrelation}</p>
      </div>

      <div>
        <p className="text-[10px] text-emerald-300 font-bold mb-1.5">كيف تستعد</p>
        <ul className="space-y-1 text-xs text-gray-300">
          {item.howToPrepare.map((h, i) => (
            <li key={i} className="flex items-start gap-1.5">
              <span className="text-emerald-400 mt-1">◆</span>
              <span>{h}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.div>
  );
}

function TriggersTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          محفزات أنقلابات الروح من رجوع زحل إلى أزمة منتصف العمر إلى الفقدان والمرض. كل محفز يحمل رسالة وطريقا للاستعداد.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {REVERSAL_TRIGGERS.map((item) => (
          <TriggerCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function PracticeCard({ item }: { item: ReversalPractice }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4 }}
      className="glass-card p-5 text-start relative overflow-hidden"
      
    >
      <div className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
        style={{ background: 'radial-gradient(circle at var(--gradient-origin), #06b6d4, transparent 70%)' }}
      />
      <div className="flex items-center gap-3 mb-3">
        <div className="w-10 h-10 rounded-xl flex items-center justify-center"
          style={{ background: 'linear-gradient(135deg, #06b6d4, #0891b2)' }}
        >
          <Shield className="w-5 h-5 text-white" />
        </div>
        <div>
          <h3 className="text-base font-bold text-gold">{item.arabicName}</h3>
          <p className="text-[10px] text-gray-400">{item.duration}</p>
        </div>
      </div>

      <p className="text-xs text-gray-300 leading-relaxed mb-3">{item.description}</p>

      <div>
        <p className="text-[10px] text-orange-300 font-bold mb-1.5">الخطوات</p>
        <ul className="space-y-1 text-xs text-gray-300 mb-3">
          {item.steps.map((s, i) => (
            <li key={i} className="flex items-start gap-1.5">
              <span className="text-orange-400 mt-1">{toArabicNumeral(i + 1)}-</span>
              <span>{s}</span>
            </li>
          ))}
        </ul>
      </div>

      <div className="bg-emerald-500/10 border border-emerald-500/20 rounded-lg p-2.5">
        <p className="text-[10px] text-emerald-300 font-bold mb-1.5">الفوائد</p>
        <div className="flex flex-wrap gap-1.5">
          {item.benefits.map((b, i) => (
            <Badge key={i} className="bg-emerald-500/15 text-emerald-200 border border-emerald-500/20 text-[9px]">
              {b}
            </Badge>
          ))}
        </div>
      </div>
    </motion.div>
  );
}

function PracticesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          ممارسات عملية لدعم الرحلة من كتابة الظل إلى تأمل الاستسلام إلى طقس الموت الرمزي. أدوات للشفاء والتحول العميق.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {REVERSAL_PRACTICES.map((item) => (
          <PracticeCard key={item.id} item={item} />
        ))}
      </div>
    </div>
  );
}

function QuotesTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          حكم وأقوال منارة في ظلام أنقلابات الروح من الرومي وابن عربي ويونغ وكامو وغروف.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {REVERSAL_QUOTES.map((quote, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: (idx % 4) * 0.05 }}
            className="glass-card p-5 text-start relative overflow-hidden"
            
          >
            <div className="absolute -inset-1 -z-10 opacity-15 blur-2xl"
              style={{ background: 'radial-gradient(circle at var(--gradient-origin), #f0c040, transparent 70%)' }}
            />
            <div className="flex items-start gap-3">
              <Quote className="w-6 h-6 text-gold/40 flex-shrink-0 mt-1" />
              <p className="text-sm text-gray-200 leading-relaxed italic">«{quote}»</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

export function SoulReversalsSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Moon className="w-3 h-3 text-purple-300" /> مراحل الأنقلاب
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Circle className="w-3 h-3 text-amber-300" /> المحفزات
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Shield className="w-3 h-3 text-cyan-300" /> الممارسات
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Quote className="w-3 h-3 text-gold" /> حكم وأقوال
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="stages" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="stages"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Moon className="w-4 h-4" />
            <span className="hidden sm:inline">مراحل الأنقلاب</span>
            <span className="sm:hidden">المراحل</span>
          </TabsTrigger>
          <TabsTrigger
            value="triggers"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Circle className="w-4 h-4" />
            <span className="hidden sm:inline">محفزات الأنقلاب</span>
            <span className="sm:hidden">المحفزات</span>
          </TabsTrigger>
          <TabsTrigger
            value="practices"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Shield className="w-4 h-4" />
            <span className="hidden sm:inline">ممارسات الأنقلاب</span>
            <span className="sm:hidden">الممارسات</span>
          </TabsTrigger>
          <TabsTrigger
            value="quotes"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Quote className="w-4 h-4" />
            <span className="hidden sm:inline">حكم وأقوال</span>
            <span className="sm:hidden">الأقوال</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="stages" className="mt-6">
          <StagesTab />
        </TabsContent>
        <TabsContent value="triggers" className="mt-6">
          <TriggersTab />
        </TabsContent>
        <TabsContent value="practices" className="mt-6">
          <PracticesTab />
        </TabsContent>
        <TabsContent value="quotes" className="mt-6">
          <QuotesTab />
        </TabsContent>
      </Tabs>

      <div className="mt-10 text-center text-[11px] text-gray-500 max-w-2xl mx-auto">
        أنقلابات الروح ليست أزمة تمر بل ولادة جديدة تتطلب الصبر والشجاعة والرفقة الواعية. الظلام ليس عدوا بل رحم النور الجديد.
      </div>
    </div>
  );
}

