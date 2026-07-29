'use client';

import { Flower2, Activity, Sun, Circle } from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { ChakrasInteractiveTab } from './_components/chakras-interactive-tab';
import { ChakraQuizTab } from './_components/chakra-quiz-tab';
import { BalancingTechniquesTab } from './_components/balancing-techniques-tab';

const sectionMeta = getSection('chakras')!;

export function ChakrasSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <SectionHeader
        section={sectionMeta}
      >
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Flower2 className="w-3 h-3 text-purple-300" /> 7 شاكرات تفاعلية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Activity className="w-3 h-3 text-emerald-300" /> اختبار 21 سؤالاً
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Circle className="w-3 h-3 text-yellow-300" /> 6 تقنيات التوازن
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="interactive" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger value="interactive" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Flower2 className="w-4 h-4" />
            <span className="hidden sm:inline">الشاكرات السبع</span>
            <span className="sm:hidden">الشاكرات</span>
          </TabsTrigger>
          <TabsTrigger value="quiz" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Activity className="w-4 h-4" />
            <span className="hidden sm:inline">اختبار الشاكرات</span>
            <span className="sm:hidden">الاختبار</span>
          </TabsTrigger>
          <TabsTrigger value="techniques" className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple">
            <Sun className="w-4 h-4" />
            <span className="hidden sm:inline">تقنيات التوازن</span>
            <span className="sm:hidden">التقنيات</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="interactive" className="mt-6">
          <ChakrasInteractiveTab />
        </TabsContent>
        <TabsContent value="quiz" className="mt-6">
          <ChakraQuizTab />
        </TabsContent>
        <TabsContent value="techniques" className="mt-6">
          <BalancingTechniquesTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
