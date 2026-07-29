'use client';

import * as React from 'react';
import { motion } from 'framer-motion';
import {
  ScrollText,
  BookOpen,
  Eye,
  Heart,
  Flame,
  Lightbulb,
  CheckCircle2,
  Link2,
  RefreshCw,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  CONTRACT_CONCEPTS,
  CONTRACT_TYPES,
  CONTRACT_IDENTIFICATIONS,
  CONTRACT_TRANSFORMATION,
  toArabicNumeral,
  type ContractConcept,
  type ContractType,
  type ContractIdentification,
  type ContractTransformation,
} from '@/shared/lib/data/astro-contracts-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';

import { Badge } from '@/shared/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/dialog';
import { toast } from 'sonner';

const sectionMeta = getSection('astrocontracts')!;

const ICONS: Record<string, React.ReactNode> = {
  Eye: <Eye className="w-6 h-6" />,
  Heart: <Heart className="w-6 h-6" />,
  BookOpen: <BookOpen className="w-6 h-6" />,
  Flame: <Flame className="w-6 h-6" />,
  ScrollText: <ScrollText className="w-6 h-6" />,
};

/* ============================================================
   Contract Concept Card (Tab 1)
   ============================================================ */
function ConceptCard({ data, index }: { data: ContractConcept; index: number }) {
  const [open, setOpen] = React.useState(false);
  return (
    <>
      <motion.button
        initial={{ opacity: 0, y: 20, scale: 0.95 }}
        whileInView={{ opacity: 1, y: 0, scale: 1 }}
        viewport={{ once: true, margin: '-30px' }}
        transition={{ duration: 0.4, delay: index * 0.05 }}
        whileHover={{ y: -6, scale: 1.02 }}
        onClick={() => setOpen(true)}
        className="group glass-card p-5 text-start relative overflow-hidden w-full"
        
      >
        <div
          className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
          style={{
            background: `radial-gradient(circle at center, ${data.color}, transparent 70%)`,
          }}
        />
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
          style={{
            background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
            border: `1px solid ${data.color}50`,
          }}
        >
          <ScrollText className="w-5 h-5" style={{ color: data.color }} />
        </div>
        <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
        <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{data.description}</p>
      </motion.button>

      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
          <DialogHeader>
            <DialogTitle className="text-2xl text-gold flex items-center gap-2">
              <ScrollText className="w-6 h-6" style={{ color: data.color }} />
              {data.arabicName}
            </DialogTitle>
          </DialogHeader>
          <div className="space-y-4" >
            <div className="glass-card p-4">
              <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
            </div>
            <div className="glass-card p-4">
              <h4 className="text-gold mb-2 text-sm font-bold flex items-center gap-2">
                <Lightbulb className="w-4 h-4" /> التفصيل
              </h4>
              <p className="text-gray-300 text-sm leading-relaxed">{data.detail}</p>
            </div>
            <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
              <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4" /> العلامات
              </h4>
              <ul className="space-y-2">
                {data.signs.map((s, i) => (
                  <li key={i} className="text-sm text-gray-200 flex items-start gap-2">
                    <span style={{ color: data.color }}>◆</span>
                    <span>{s}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}

/* ============================================================
   Contract Type Card (Tab 2)
   ============================================================ */
function ContractTypeCard({
  data,
  index,
  onClick,
}: {
  data: ContractType;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      className="group glass-card p-5 text-start relative overflow-hidden w-full"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${data.color}, transparent 70%)`,
        }}
      />
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
        style={{
          background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
          border: `1px solid ${data.color}50`,
        }}
      >
        <Link2 className="w-5 h-5" style={{ color: data.color }} />
      </div>
      <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{data.description}</p>
      <div className="flex items-center gap-2 mt-3">
        <Badge
          className="text-[10px]"
          style={{
            background: `${data.color}20`,
            color: data.color,
            border: `1px solid ${data.color}40`,
          }}
        >
          {data.duration}
        </Badge>
      </div>
    </motion.button>
  );
}

function ContractTypeDialog({
  data,
  open,
  onOpenChange,
}: {
  data: ContractType | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <Link2 className="w-6 h-6" style={{ color: data.color }} />
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">{data.duration}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold">الخصائص</h4>
            <ul className="space-y-2">
              {data.characteristics.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span style={{ color: data.color }}>◆</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold">العلامات</h4>
            <ul className="space-y-2">
              {data.signs.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span style={{ color: data.color }}>✦</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-2 text-sm font-bold">الدرس</h4>
            <p className="text-gray-200 text-sm leading-relaxed">{data.lesson}</p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================
   Contract Identification Card (Tab 3)
   ============================================================ */
function IdentificationCard({
  data,
  index,
  onClick,
}: {
  data: ContractIdentification;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      className="group glass-card p-5 text-start relative overflow-hidden w-full"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${data.color}, transparent 70%)`,
        }}
      />
      <div
        className="w-12 h-12 rounded-xl flex items-center justify-center mb-3"
        style={{
          background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
          border: `1px solid ${data.color}50`,
        }}
      >
        <Eye className="w-5 h-5" style={{ color: data.color }} />
      </div>
      <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">{data.description}</p>
    </motion.button>
  );
}

function IdentificationDialog({
  data,
  open,
  onOpenChange,
}: {
  data: ContractIdentification | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            <Eye className="w-6 h-6" style={{ color: data.color }} />
            {data.arabicName}
          </DialogTitle>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
              <Lightbulb className="w-4 h-4" /> الطرق
            </h4>
            <ul className="space-y-2">
              {data.methods.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span style={{ color: data.color }}>◆</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-3 text-sm font-bold">العلامات</h4>
            <ul className="space-y-2">
              {data.signs.map((s, i) => (
                <li key={i} className="text-sm text-gray-200 flex items-start gap-2">
                  <span style={{ color: data.color }}>✦</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================
   Transformation Card (Tab 4)
   ============================================================ */
function TransformationCard({
  data,
  index,
  onClick,
}: {
  data: ContractTransformation;
  index: number;
  onClick: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      className="group glass-card p-5 text-start relative overflow-hidden w-full"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${data.color}, transparent 70%)`,
        }}
      />
      <div className="flex items-start justify-between mb-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center"
          style={{
            background: `linear-gradient(135deg, ${data.color}40, ${data.color}20)`,
            border: `1px solid ${data.color}50`,
          }}
        >
          {ICONS[data.icon]}
        </div>
        <Badge
          className="text-[10px]"
          style={{
            background: `${data.color}20`,
            color: data.color,
            border: `1px solid ${data.color}40`,
          }}
        >
          {data.duration}
        </Badge>
      </div>
      <h3 className="text-lg font-bold text-gold mb-2">{data.arabicName}</h3>
      <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed">{data.description}</p>
    </motion.button>
  );
}

function TransformationDialog({
  data,
  open,
  onOpenChange,
}: {
  data: ContractTransformation | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!data) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <DialogTitle className="text-2xl text-gold flex items-center gap-2">
            {ICONS[data.icon]}
            {data.arabicName}
          </DialogTitle>
          <DialogDescription className="text-gray-400">المدة - {data.duration}</DialogDescription>
        </DialogHeader>
        <div className="space-y-4" >
          <div className="glass-card p-4">
            <p className="text-gray-300 leading-relaxed text-sm">{data.description}</p>
          </div>
          <div className="glass-card p-4">
            <h4 className="text-gold mb-3 text-sm font-bold flex items-center gap-2">
              <CheckCircle2 className="w-4 h-4" /> الخطوات
            </h4>
            <ul className="space-y-2">
              {data.steps.map((s, i) => (
                <li key={i} className="text-sm text-gray-300 flex items-start gap-2">
                  <span
                    className="w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold flex-shrink-0"
                    style={{ background: `${data.color}20`, color: data.color }}
                  >
                    {toArabicNumeral(i + 1)}
                  </span>
                  <span className="pt-0.5">{s}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="glass-card p-4 border-e-2" style={{ borderColor: data.color }}>
            <h4 className="text-gold mb-3 text-sm font-bold">الفوائد</h4>
            <ul className="space-y-2">
              {data.benefits.map((s, i) => (
                <li key={i} className="text-sm text-gray-200 flex items-start gap-2">
                  <span style={{ color: data.color }}>✦</span>
                  <span>{s}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

/* ============================================================
   Tabs
   ============================================================ */
function ConceptsTab() {
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <ScrollText className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          العقود الروحية اتفاقات قبل الميلاد. روحك اختارت دروسها وعلاقاتها. فهم العقد يمنحك وعيا وحرية.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 gap-4">
        {CONTRACT_CONCEPTS.map((c, i) => (
          <ConceptCard key={c.id} data={c} index={i} />
        ))}
      </div>
    </div>
  );
}

function TypesTab() {
  const [selected, setSelected] = React.useState<ContractType | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Link2 className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          ستة أنواع من العقود الروحية. كل نوع له خصائصه ودرسه. تعرف على نوع علاقاتك لتفهم عقودك.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CONTRACT_TYPES.map((t, i) => (
          <ContractTypeCard key={t.id} data={t} index={i} onClick={() => setSelected(t)} />
        ))}
      </div>
      <ContractTypeDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

function IdentificationTab() {
  const [selected, setSelected] = React.useState<ContractIdentification | null>(null);
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <Eye className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          خمس طرق للتعرف على عقودك. من تحليل الأنماط إلى القراءة الأكاشية. كل طريقة تكشف طبقة من وعيك.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CONTRACT_IDENTIFICATIONS.map((id, i) => (
          <IdentificationCard key={id.id} data={id} index={i} onClick={() => setSelected(id)} />
        ))}
      </div>
      <IdentificationDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

function TransformationTab() {
  const [selected, setSelected] = React.useState<ContractTransformation | null>(null);
  const handleOpen = (data: ContractTransformation) => {
    setSelected(data);
    toast.info(`تقنية - ${data.arabicName}`);
  };
  return (
    <div className="space-y-6">
      <div className="glass-card p-4 text-sm text-gray-300 flex items-center gap-2">
        <RefreshCw className="w-5 h-5 text-purple-300 flex-shrink-0" />
        <p>
          خمس خطوات لتحويل أي عقد. من الوعي إلى إعادة الكتابة. اتبعها بترتيب لتحرر عقودك وتعيش أحرى.
        </p>
      </div>
      <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {CONTRACT_TRANSFORMATION.map((t, i) => (
          <TransformationCard key={t.id} data={t} index={i} onClick={() => handleOpen(t)} />
        ))}
      </div>
      <TransformationDialog
        data={selected}
        open={!!selected}
        onOpenChange={(v) => !v && setSelected(null)}
      />
    </div>
  );
}

/* ============================================================
   MAIN: AstroContractsSection
   ============================================================ */
export function AstroContractsSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <ScrollText className="w-3 h-3 text-purple-300" /> المفهوم
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Link2 className="w-3 h-3 text-pink-300" /> الأنواع
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Eye className="w-3 h-3 text-yellow-300" /> التعرف
          </span>
          <span className="tag-chip flex items-center gap-1">
            <RefreshCw className="w-3 h-3 text-green-300" /> التحويل
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="concepts" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="concepts"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <ScrollText className="w-4 h-4" />
            <span className="hidden sm:inline">المفهوم</span>
            <span className="sm:hidden">المفهوم</span>
          </TabsTrigger>
          <TabsTrigger
            value="types"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Link2 className="w-4 h-4" />
            <span className="hidden sm:inline">أنواع العقود</span>
            <span className="sm:hidden">الأنواع</span>
          </TabsTrigger>
          <TabsTrigger
            value="identification"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Eye className="w-4 h-4" />
            <span className="hidden sm:inline">التعرف على عقودك</span>
            <span className="sm:hidden">التعرف</span>
          </TabsTrigger>
          <TabsTrigger
            value="transformation"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <RefreshCw className="w-4 h-4" />
            <span className="hidden sm:inline">تحويل العقود</span>
            <span className="sm:hidden">التحويل</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="concepts" className="mt-6">
          <ConceptsTab />
        </TabsContent>
        <TabsContent value="types" className="mt-6">
          <TypesTab />
        </TabsContent>
        <TabsContent value="identification" className="mt-6">
          <IdentificationTab />
        </TabsContent>
        <TabsContent value="transformation" className="mt-6">
          <TransformationTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
