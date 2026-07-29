'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Home,
  Sun, Circle,
  Compass,
  Wind,
  Flame,
  Mountain,
  TreePine,
  Check,
  X,
  RefreshCw,
  Calculator,
  BookOpen,
  Leaf,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  FENGSHUI_ELEMENTS,
  BAGUA_AREAS,
  ROOM_GUIDES,
  DIRECTION_MEANINGS,
  ELEMENT_CYCLES,
  YIN_YANG_BALANCE,
  calculateKuaNumber,
  getKuaGroup,
  toArabicNumeral,
  type FengshuiElement,
  type BaguaArea,
  type RoomGuide,
} from '@/shared/lib/data/fengshui-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/shared/ui/select';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Badge } from '@/shared/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/dialog';
import { toast } from 'sonner';
import { cn } from '@/shared/lib/utils';

const sectionMeta = getSection('fengshui')!;

/* ============================================================
   Element Card (Tab 1 & Tab 4)
   ============================================================ */
function ElementCard({
  element,
  onClick,
}: {
  element: FengshuiElement;
  onClick?: () => void;
}) {
  return (
    <motion.button
      initial={{ opacity: 0, y: 20, scale: 0.95 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -6, scale: 1.02 }}
      onClick={onClick}
      className="group glass-card p-5 text-start relative overflow-hidden w-full"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${element.colorHex}, transparent 70%)`,
        }}
      />
      <div
        className="w-14 h-14 rounded-2xl flex items-center justify-center mb-3 font-bold text-2xl"
        style={{
          background: `linear-gradient(135deg, ${element.colorHex}40, ${element.colorHex}10)`,
          boxShadow: `0 0 20px ${element.colorHex}40`,
          color: element.colorHex,
        }}
      >
        <Leaf className="w-7 h-7" />
      </div>
      <h3 className="text-lg font-bold text-gold mb-1">{element.name}</h3>
      <p className="text-[11px] text-gray-400 mb-2">العنصر الخامس في الفنغ شوي</p>
      <div className="flex flex-wrap gap-1 mt-2">
        {element.properties.slice(0, 3).map((p) => (
          <span key={p} className="tag-chip text-[10px] py-0.5 px-2">
            {p}
          </span>
        ))}
      </div>
      <p className="text-xs text-gray-400 mt-3 line-clamp-2 leading-relaxed">
        {element.description}
      </p>
    </motion.button>
  );
}

function ElementDetailDialog({
  element,
  open,
  onOpenChange,
}: {
  element: FengshuiElement | null;
  open: boolean;
  onOpenChange: (v: boolean) => void;
}) {
  if (!element) return null;
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
        <DialogHeader>
          <div className="flex items-center gap-4 mb-2">
            <div
              className="w-16 h-16 rounded-2xl flex items-center justify-center"
              style={{
                background: `linear-gradient(135deg, ${element.colorHex}40, ${element.colorHex}10)`,
                boxShadow: `0 0 30px ${element.colorHex}50`,
              }}
            >
              <Leaf className="w-8 h-8" style={{ color: element.colorHex }} />
            </div>
            <div>
              <DialogTitle className="text-2xl text-gold">
                {element.name}
              </DialogTitle>
              <DialogDescription className="text-gray-400 text-sm">
                {element.englishName} - {element.color}
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>
        <div className="space-y-4" >
          <p className="text-gray-300 leading-relaxed text-sm">
            {element.description}
          </p>

          <div className="grid grid-cols-2 gap-3">
            <InfoBox label="الاتجاه" value={element.direction} />
            <InfoBox label="الفصل" value={element.season} />
            <InfoBox label="الشكل" value={element.shape} />
            <InfoBox label="اللون" value={element.color} />
          </div>

          <div className="glass-card p-4">
            <h4 className="text-gold font-semibold mb-2 text-sm">الخصائص الطاقية</h4>
            <div className="flex flex-wrap gap-2">
              {element.properties.map((p) => (
                <span key={p} className="tag-chip text-[11px]">
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-card p-4">
            <h4 className="text-gold font-semibold mb-2 text-sm">المواد المناسبة</h4>
            <div className="flex flex-wrap gap-2">
              {element.materials.map((m) => (
                <span key={m} className="text-xs text-gray-300 px-2 py-1 rounded bg-purple-500/10 border border-purple-500/20">
                  {m}
                </span>
              ))}
            </div>
          </div>

          <div className="glass-card p-4">
            <h4 className="text-gold font-semibold mb-2 text-sm">النباتات المناسبة</h4>
            <div className="flex flex-wrap gap-2">
              {element.plants.map((p) => (
                <span key={p} className="text-xs text-gray-300 px-2 py-1 rounded bg-emerald-500/10 border border-emerald-500/20">
                  {p}
                </span>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <div className="glass-card p-3 border-emerald-500/20">
              <p className="text-[10px] text-emerald-300 mb-1">يغذي</p>
              <p className="text-sm text-white font-semibold">{element.nourishes}</p>
            </div>
            <div className="glass-card p-3 border-sky-500/20">
              <p className="text-[10px] text-sky-300 mb-1">يغذيه</p>
              <p className="text-sm text-white font-semibold">{element.nourishedBy}</p>
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

function InfoBox({ label, value }: { label: string; value: string }) {
  return (
    <div className="glass-card p-3">
      <p className="text-[10px] text-gray-400 mb-1">{label}</p>
      <p className="text-sm text-white font-semibold">{value}</p>
    </div>
  );
}

/* ============================================================
   TAB 1: Feng Shui Basics
   ============================================================ */
function BasicsTab() {
  const [selectedElement, setSelectedElement] = React.useState<FengshuiElement | null>(null);

  return (
    <div className="space-y-8" >
      {/* Intro */}
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">أساسيات فنغ شوي</h2>
        <p className="text-gray-400 text-sm max-w-2xl mx-auto">
          علم صيني عمره آلاف السنين ينظم طاقة المكان ليحضر للمقيم فيه الصحة والوفرة والانسجام
        </p>
      </div>

      {/* What is Feng Shui */}
      <div className="glass-card glow-border p-6">
        <h3 className="text-lg font-bold text-gold mb-3 flex items-center gap-2">
          <Sun className="w-5 h-5" /> ما هو فنغ شوي؟
        </h3>
        <p className="text-gray-300 leading-relaxed text-sm">
          فنغ شوي كلمة صينية تعني الريح والماء، وهما عنصران يحملان طاقة الحياة أو ما يسمى تشي. هذا العلم
          القديم يدرس تأثير المكان على الإنسان، وكيف ينساب التشي في الفراغ ليجلب الصحة والوفرة
          والانسجام، أو ليحبس ويسبب المرض والركود. قواعد فنغ شوي بسيطة في جوهرها، تطبق بترتيب الأثاث
          واختيار الألوان والاتجاهات وفهم العناصر الخمسة ودوراتها. كل بيت له خريطة طاقية خاصة، وكل
          إنسان له اتجاهاته المحظوظة وفق رقم الكوا الخاص به. من يطبق فنغ شوي بوعي يحول بيته إلى مكان
          للشفاء والوفرة والعلاقات المتزنة.
        </p>
      </div>

      {/* 5 Elements Grid */}
      <div>
        <h3 className="text-lg font-bold text-gold mb-3 text-center">العناصر الخمسة</h3>
        <p className="text-gray-400 text-xs text-center mb-4 max-w-2xl mx-auto">
          الخشب والنار والأرض والمعدن والماء، كل عنصر يحمل طاقة ولونا واتجاها، تتدفق في دورة الإنتاج والتحكم
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {FENGSHUI_ELEMENTS.map((el) => (
            <ElementCard
              key={el.id}
              element={el}
              onClick={() => setSelectedElement(el)}
            />
          ))}
        </div>
      </div>

      {/* Bagua Map */}
      <div>
        <h3 className="text-lg font-bold text-gold mb-3 text-center">خريطة الباجوا الثمانية</h3>
        <p className="text-gray-400 text-xs text-center mb-4 max-w-2xl mx-auto">
          ثمانية أركان في بيتك تحكم كل جوانب حياتك من المال إلى الحب إلى الصحة إلى المسيرة
        </p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {BAGUA_AREAS.map((area, i) => (
            <BaguaCard key={area.id} area={area} index={i} />
          ))}
        </div>
      </div>

      {/* Element Cycles */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-gold mb-4 text-center">دورات العناصر الخمسة</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h4 className="text-sm font-semibold text-emerald-300 mb-3 flex items-center gap-2">
              <RefreshCw className="w-4 h-4" /> دورة الإنتاج (التغذية)
            </h4>
            <div className="space-y-2">
              {ELEMENT_CYCLES.generating.map((g, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                  <span className="px-2 py-1 rounded bg-emerald-500/15 border border-emerald-500/30">
                    {g.from}
                  </span>
                  <span className="text-gold">←</span>
                  <span className="px-2 py-1 rounded bg-emerald-500/15 border border-emerald-500/30">
                    {g.to}
                  </span>
                  <span className="text-gray-400 me-auto">{g.explanation}</span>
                </div>
              ))}
            </div>
          </div>
          <div>
            <h4 className="text-sm font-semibold text-rose-300 mb-3 flex items-center gap-2">
              <X className="w-4 h-4" /> دورة التحكم (الإضعاف)
            </h4>
            <div className="space-y-2">
              {ELEMENT_CYCLES.controlling.map((g, i) => (
                <div key={i} className="flex items-center gap-2 text-xs text-gray-300">
                  <span className="px-2 py-1 rounded bg-rose-500/15 border border-rose-500/30">
                    {g.from}
                  </span>
                  <span className="text-gold">→</span>
                  <span className="px-2 py-1 rounded bg-rose-500/15 border border-rose-500/30">
                    {g.to}
                  </span>
                  <span className="text-gray-400 me-auto">{g.explanation}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Yin Yang */}
      <div className="glass-card p-6">
        <h3 className="text-lg font-bold text-gold mb-4 text-center">توازن الين واليانغ</h3>
        <p className="text-gray-300 leading-relaxed text-sm mb-5 text-center">
          {YIN_YANG_BALANCE.balance}
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="glass-card p-4 border-purple-500/20">
            <h4 className="text-purple-300 font-semibold mb-2 flex items-center gap-2">
              <Sun className="w-4 h-4" /> {YIN_YANG_BALANCE.yin.name}
            </h4>
            <p className="text-xs text-gray-400 mb-3 leading-relaxed">
              {YIN_YANG_BALANCE.yin.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {YIN_YANG_BALANCE.yin.qualities.slice(0, 4).map((q) => (
                <span key={q} className="text-[10px] text-purple-200 px-2 py-0.5 rounded bg-purple-500/10 border border-purple-500/20">
                  {q}
                </span>
              ))}
            </div>
          </div>
          <div className="glass-card p-4 border-amber-500/20">
            <h4 className="text-amber-300 font-semibold mb-2 flex items-center gap-2">
              <Flame className="w-4 h-4" /> {YIN_YANG_BALANCE.yang.name}
            </h4>
            <p className="text-xs text-gray-400 mb-3 leading-relaxed">
              {YIN_YANG_BALANCE.yang.description}
            </p>
            <div className="flex flex-wrap gap-1.5">
              {YIN_YANG_BALANCE.yang.qualities.slice(0, 4).map((q) => (
                <span key={q} className="text-[10px] text-amber-200 px-2 py-0.5 rounded bg-amber-500/10 border border-amber-500/20">
                  {q}
                </span>
              ))}
            </div>
          </div>
        </div>
      </div>

      <ElementDetailDialog
        element={selectedElement}
        open={!!selectedElement}
        onOpenChange={(v) => !v && setSelectedElement(null)}
      />
    </div>
  );
}

function BaguaCard({ area, index }: { area: BaguaArea; index: number }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-30px' }}
      transition={{ duration: 0.4, delay: index * 0.05 }}
      whileHover={{ y: -4 }}
      className="glass-card p-4 relative overflow-hidden"
      
    >
      <div className="flex items-center gap-2 mb-2">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500/30 to-pink-500/20 flex items-center justify-center text-gold">
          <Compass className="w-5 h-5" />
        </div>
        <div>
          <h4 className="text-sm font-bold text-gold">{area.arabicName}</h4>
          <p className="text-[10px] text-gray-400">{area.arabicDirection}</p>
        </div>
      </div>
      <p className="text-[11px] text-gray-400 leading-relaxed mb-2 line-clamp-3">
        {area.description}
      </p>
      <div className="flex flex-wrap gap-1">
        <Badge className="bg-purple-500/15 text-purple-200 border-purple-500/30 text-[9px]">
          {area.arabicElement}
        </Badge>
        <Badge className="bg-amber-500/15 text-amber-200 border-amber-500/30 text-[9px]">
          {area.color.split(' ')[0]}
        </Badge>
      </div>
    </motion.div>
  );
}

/* ============================================================
   TAB 2: Room Guide
   ============================================================ */
function RoomGuideTab() {
  const [selectedRoom, setSelectedRoom] = React.useState<RoomGuide | null>(null);

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">دليل الغرف</h2>
        <p className="text-gray-400 text-sm max-w-2xl mx-auto">
          قواعد فنغ شوي لكل غرفة من غرف بيتك، من المدخل إلى المطبخ إلى غرفة النوم
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {ROOM_GUIDES.map((room, i) => (
          <motion.button
            key={room.id}
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            whileInView={{ opacity: 1, y: 0, scale: 1 }}
            viewport={{ once: true, margin: '-30px' }}
            transition={{ duration: 0.4, delay: i * 0.05 }}
            whileHover={{ y: -6, scale: 1.02 }}
            onClick={() => setSelectedRoom(room)}
            className="group glass-card p-5 text-start relative overflow-hidden w-full"
          >
            <div
              className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
              style={{
                background: 'radial-gradient(circle at center, #8b5cf6, transparent 70%)',
              }}
            />
            <div className="flex items-start justify-between mb-3">
              <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-purple-500/30 to-amber-500/20 flex items-center justify-center">
                <Home className="w-6 h-6 text-gold" />
              </div>
              <Badge className="bg-emerald-500/15 text-emerald-200 border-emerald-500/30 text-[9px]">
                {room.colors[0]}
              </Badge>
            </div>
            <h3 className="text-lg font-bold text-gold mb-2">{room.arabicName}</h3>
            <p className="text-xs text-gray-400 line-clamp-3 leading-relaxed mb-3">
              {room.importance}
            </p>
            <div className="flex items-center gap-2 text-[10px] text-purple-300">
              <Check className="w-3 h-3" />
              <span>{room.doList.length} توصيات</span>
              <span className="mx-1">•</span>
              <X className="w-3 h-3 text-rose-400" />
              <span>{room.dontList.length} محظورات</span>
            </div>
          </motion.button>
        ))}
      </div>

      <Dialog open={!!selectedRoom} onOpenChange={(v) => !v && setSelectedRoom(null)}>
        <DialogContent className="max-w-2xl bg-[#0f0f1a] border-purple-500/30 text-white modal-scroll max-h-[90vh] overflow-x-hidden overflow-y-auto">
          {selectedRoom && (
            <>
              <DialogHeader>
                <DialogTitle className="text-2xl text-gold flex items-center gap-2">
                  <Home className="w-6 h-6" />
                  {selectedRoom.arabicName}
                </DialogTitle>
                <DialogDescription className="text-gray-400 text-sm">
                  دليل فنغ شوي لـ{selectedRoom.name}
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4" >
                <p className="text-gray-300 leading-relaxed text-sm">{selectedRoom.importance}</p>

                <div className="glass-card p-4 border-emerald-500/20">
                  <h4 className="text-emerald-300 font-semibold mb-3 text-sm flex items-center gap-2">
                    <Check className="w-4 h-4" /> افعَل
                  </h4>
                  <ul className="space-y-2">
                    {selectedRoom.doList.map((item, i) => (
                      <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                        <span className="text-emerald-400 mt-0.5">●</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="glass-card p-4 border-rose-500/20">
                  <h4 className="text-rose-300 font-semibold mb-3 text-sm flex items-center gap-2">
                    <X className="w-4 h-4" /> لا تفعل
                  </h4>
                  <ul className="space-y-2">
                    {selectedRoom.dontList.map((item, i) => (
                      <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                        <span className="text-rose-400 mt-0.5">●</span>
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div className="glass-card p-4">
                    <h4 className="text-gold font-semibold mb-2 text-sm">الألوان الموصى بها</h4>
                    <div className="flex flex-wrap gap-2">
                      {selectedRoom.colors.map((c) => (
                        <span key={c} className="text-[11px] text-gray-300 px-2 py-1 rounded bg-amber-500/10 border border-amber-500/20">
                          {c}
                        </span>
                      ))}
                    </div>
                  </div>
                  <div className="glass-card p-4">
                    <h4 className="text-gold font-semibold mb-2 text-sm">الأثاث المناسب</h4>
                    <ul className="space-y-1">
                      {selectedRoom.furniture.map((f, i) => (
                        <li key={i} className="text-xs text-gray-300">• {f}</li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div className="glass-card p-4 border-purple-500/20">
                  <h4 className="text-purple-300 font-semibold mb-2 text-sm">نصائح إضافية</h4>
                  <ul className="space-y-1">
                    {selectedRoom.tips.map((t, i) => (
                      <li key={i} className="text-xs text-gray-300 flex items-start gap-2">
                        <Circle className="w-3 h-3 text-purple-300 mt-0.5" />
                        <span>{t}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

/* ============================================================
   TAB 3: Kua Calculator
   ============================================================ */
function KuaCalculatorTab() {
  const [year, setYear] = React.useState('');
  const [gender, setGender] = React.useState<'male' | 'female' | ''>('');
  const [result, setResult] = React.useState<{
    kua: number;
    group: ReturnType<typeof getKuaGroup>;
  } | null>(null);

  const handleCalculate = () => {
    const y = parseInt(year, 10);
    if (!y || y < 1900 || y > 2100) {
      toast.error('أدخل سنة ميلاد صحيحة بين 1900 و 2100');
      return;
    }
    if (!gender) {
      toast.error('اختر الجنس');
      return;
    }
    const kua = calculateKuaNumber(y, gender as 'male' | 'female');
    const group = getKuaGroup(kua);
    setResult({ kua, group });
    toast.success(`رقم الكوا الخاص بك هو ${toArabicNumeral(kua)}`);
  };

  const handleReset = () => {
    setYear('');
    setGender('');
    setResult(null);
  };

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">حاسبة الاتجاه</h2>
        <p className="text-gray-400 text-sm max-w-2xl mx-auto">
          احسب رقم الكوا الخاص بك من تاريخ ميلادك لمعرفة اتجاهاتك الأربعة المحظوظة وغير المحظوظة
        </p>
      </div>

      <div className="glass-card glow-border p-6">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-4">
          <div>
            <label className="text-sm text-gray-300 mb-2 block">سنة الميلاد</label>
            <Input
              value={year}
              onChange={(e) => setYear(e.target.value)}
              placeholder="1990"
              type="number"
              className="glass-input h-12 text-lg"
              
            />
          </div>
          <div>
            <label className="text-sm text-gray-300 mb-2 block">الجنس</label>
            <Select value={gender} onValueChange={(v) => setGender(v as 'male' | 'female')}>
              <SelectTrigger className="glass-input h-12 text-lg">
                <SelectValue placeholder="اختر الجنس" />
              </SelectTrigger>
              <SelectContent >
                <SelectItem value="male">ذكر</SelectItem>
                <SelectItem value="female">أنثى</SelectItem>
              </SelectContent>
            </Select>
          </div>
          <div className="flex items-end">
            <Button
              onClick={handleCalculate}
              className="btn-gradient-gold h-12 w-full font-semibold"
            >
              <Calculator className="w-4 h-4 ms-2" />
              احسب رقم الكوا
            </Button>
          </div>
        </div>
        {result && (
          <Button
            onClick={handleReset}
            variant="outline"
            className="h-10 px-6 border-purple-500/40 hover:bg-purple-500/10"
          >
            <RefreshCw className="w-4 h-4 ms-2" />
            حساب جديد
          </Button>
        )}
      </div>

      <AnimatePresence mode="wait">
        {result && result.group && (
          <motion.div
            key={result.kua}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-6"
          >
            {/* Kua Number Big */}
            <div className="glass-card glow-border p-8 text-center">
              <p className="text-gray-400 text-sm mb-3">رقم الكوا الخاص بك</p>
              <div
                className="text-7xl font-bold text-gradient-gold mb-3 inline-block"
                style={{ textShadow: '0 0 30px rgba(240,192,64,0.4)' }}
              >
                {toArabicNumeral(result.kua)}
              </div>
              <div className="flex items-center justify-center gap-3 mt-2">
                <Badge className="bg-purple-500/20 text-purple-200 border-purple-500/40">
                  المجموعة {result.group.arabicGroup}
                </Badge>
              </div>
            </div>

            {/* Compass diagram */}
            <CompassDiagram kuaGroup={result.group} />

            {/* Auspicious Directions */}
            <div>
              <h3 className="text-lg font-bold text-emerald-300 mb-3 flex items-center gap-2">
                <Check className="w-5 h-5" /> الاتجاهات المحظوظة الأربعة
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {result.group.auspicious.map((d, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-4 border-emerald-500/30"
                  >
                    <div className="text-xs text-emerald-300 mb-1">{d.type}</div>
                    <h4 className="text-lg font-bold text-gold mb-2">{d.arabic}</h4>
                    <p className="text-[11px] text-gray-400 leading-relaxed">{d.meaning}</p>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Inauspicious Directions */}
            <div>
              <h3 className="text-lg font-bold text-rose-300 mb-3 flex items-center gap-2">
                <X className="w-5 h-5" /> الاتجاهات غير المحظوظة
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {result.group.inauspicious.map((d, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ delay: i * 0.1 }}
                    className="glass-card p-4 border-rose-500/30"
                  >
                    <div className="text-xs text-rose-300 mb-1">{d.type}</div>
                    <h4 className="text-lg font-bold text-gold mb-2">{d.arabic}</h4>
                    <p className="text-[11px] text-gray-400 leading-relaxed">{d.meaning}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Direction Meanings Reference */}
      {!result && (
        <div>
          <h3 className="text-lg font-bold text-gold mb-3 text-center">معاني الاتجاهات الثمانية</h3>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {DIRECTION_MEANINGS.map((d, i) => (
              <motion.div
                key={d.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.05 }}
                className="glass-card p-4 text-center"
              >
                <Compass className="w-5 h-5 text-gold mx-auto mb-2" />
                <h4 className="text-sm font-bold text-gold mb-1">{d.arabicName}</h4>
                <p className="text-[10px] text-gray-400 mb-2">{d.arabicAngle}</p>
                <p className="text-[10px] text-gray-500 leading-relaxed line-clamp-2">
                  {d.meaning}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function CompassDiagram({ kuaGroup }: { kuaGroup: NonNullable<ReturnType<typeof getKuaGroup>> }) {
  // 8 directions in clock positions
  const positions = [
    { dir: 'North', arabic: 'الشمال', cls: 'top-1/2 left-2 -translate-y-1/2' },
    { dir: 'Northeast', arabic: 'الشمال الشرقي', cls: 'top-3/4 left-1/4' },
    { dir: 'East', arabic: 'الشرق', cls: 'top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2' },
    { dir: 'Southeast', arabic: 'الجنوب الشرقي', cls: 'top-1/4 left-1/4' },
    { dir: 'South', arabic: 'الجنوب', cls: 'top-2 left-1/2 -translate-x-1/2' },
    { dir: 'Southwest', arabic: 'الجنوب الغربي', cls: 'top-1/4 right-1/4' },
    { dir: 'West', arabic: 'الغرب', cls: 'top-1/2 right-2 -translate-y-1/2' },
    { dir: 'Northwest', arabic: 'الشمال الغربي', cls: 'top-3/4 right-1/4' },
  ];

  const isAuspicious = (dir: string) =>
    kuaGroup.auspicious.some((a) => a.direction === dir);
  const getDirType = (dir: string) => {
    const a = kuaGroup.auspicious.find((x) => x.direction === dir);
    const b = kuaGroup.inauspicious.find((x) => x.direction === dir);
    return a?.type || b?.type || '';
  };

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-bold text-gold mb-4 text-center">بوصلة الاتجاهات</h3>
      <div className="relative w-72 h-72 mx-auto">
        {/* Outer circle */}
        <div className="absolute inset-0 rounded-full border-4 border-purple-500/30" />
        {/* Inner glow */}
        <div
          className="absolute inset-4 rounded-full"
          style={{
            background: 'radial-gradient(circle, rgba(139,92,246,0.15) 0%, transparent 70%)',
          }}
        />
        {/* Center */}
        <div className="absolute top-1/2 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-gradient-to-br from-purple-500/40 to-amber-500/30 flex items-center justify-center">
          <Compass className="w-8 h-8 text-gold" />
        </div>
        {/* Directions */}
        {positions.map((p) => {
          const ausp = isAuspicious(p.dir);
          return (
            <div
              key={p.dir}
              className={cn('absolute z-10 flex flex-col items-center', p.cls)}
            >
              <div
                className={cn(
                  'w-10 h-10 rounded-full flex items-center justify-center text-[10px] font-bold border-2',
                  ausp
                    ? 'bg-emerald-500/30 border-emerald-400 text-emerald-200'
                    : 'bg-rose-500/30 border-rose-400 text-rose-200'
                )}
              >
                {p.arabic.charAt(0)}
              </div>
              <div className={cn(
                'text-[8px] mt-1 whitespace-nowrap font-semibold',
                ausp ? 'text-emerald-300' : 'text-rose-300'
              )}>
                {getDirType(p.dir)}
              </div>
            </div>
          );
        })}
      </div>
      <div className="flex items-center justify-center gap-4 mt-4 text-xs">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-emerald-500/40 border border-emerald-400" />
          <span className="text-emerald-300">محظوظ</span>
        </div>
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 rounded-full bg-rose-500/40 border border-rose-400" />
          <span className="text-rose-300">غير محظوظ</span>
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   TAB 4: Five Elements Tool
   ============================================================ */
function FiveElementsTab() {
  const [selectedElement, setSelectedElement] = React.useState<FengshuiElement | null>(null);

  return (
    <div className="space-y-6" >
      <div className="text-center">
        <h2 className="text-2xl font-bold text-gold mb-2">أداة العناصر الخمسة</h2>
        <p className="text-gray-400 text-sm max-w-2xl mx-auto">
          اختر عنصرك المهيمن لتحصل على توصيات شخصية للألوان والمواد والنباتات والتعديلات في مساحتك
        </p>
      </div>

      <div className="glass-card p-4">
        <p className="text-xs text-gray-300 mb-3 text-center">
          حدد عنصرك المهيمن بمراجعة اللون والاتجاه والشكل الذي تشعر بانجذابك إليه
        </p>
        <div className="grid grid-cols-2 sm:grid-cols-5 gap-2">
          {FENGSHUI_ELEMENTS.map((el) => (
            <motion.button
              key={el.id}
              whileHover={{ y: -4 }}
              onClick={() => setSelectedElement(el)}
              className={cn(
                'glass-card p-3 text-center transition-all',
                selectedElement?.id === el.id
                  ? 'border-2 border-gold bg-purple-500/20'
                  : 'opacity-70 hover:opacity-100'
              )}
            >
              <div
                className="w-10 h-10 rounded-full mx-auto mb-2 flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${el.colorHex}50, ${el.colorHex}20)`,
                  boxShadow: `0 0 15px ${el.colorHex}60`,
                }}
              >
                <Leaf className="w-5 h-5" style={{ color: el.colorHex }} />
              </div>
              <p className="text-xs font-semibold text-gold">{el.name}</p>
            </motion.button>
          ))}
        </div>
      </div>

      <AnimatePresence mode="wait">
        {selectedElement ? (
          <motion.div
            key={selectedElement.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="space-y-4"
          >
            {/* Header */}
            <div
              className="glass-card glow-border p-6 text-center"
              style={{
                background: `linear-gradient(135deg, ${selectedElement.colorHex}15, transparent)`,
              }}
            >
              <div
                className="w-16 h-16 rounded-2xl mx-auto mb-3 flex items-center justify-center"
                style={{
                  background: `linear-gradient(135deg, ${selectedElement.colorHex}40, ${selectedElement.colorHex}10)`,
                  boxShadow: `0 0 30px ${selectedElement.colorHex}50`,
                }}
              >
                <Leaf className="w-8 h-8" style={{ color: selectedElement.colorHex }} />
              </div>
              <h3 className="text-2xl font-bold text-gold mb-1">{selectedElement.name}</h3>
              <p className="text-xs text-gray-400 mb-2">
                {selectedElement.englishName} - عنصر {selectedElement.season}
              </p>
              <p className="text-sm text-gray-300 leading-relaxed max-w-2xl mx-auto">
                {selectedElement.description}
              </p>
            </div>

            {/* Recommendations Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <RecommendationCard
                title="الألوان المناسبة لك"
                icon={<Sun className="w-4 h-4" />}
                items={[selectedElement.color, ...selectedElement.secondaryColors]}
                accentColor={selectedElement.colorHex}
              />
              <RecommendationCard
                title="المواد الطبيعية"
                icon={<Mountain className="w-4 h-4" />}
                items={selectedElement.materials}
                accentColor={selectedElement.colorHex}
              />
              <RecommendationCard
                title="النباتات المقترحة"
                icon={<TreePine className="w-4 h-4" />}
                items={selectedElement.plants}
                accentColor={selectedElement.colorHex}
              />
              <RecommendationCard
                title="الخصائص الطاقية"
                icon={<Sun className="w-4 h-4" />}
                items={selectedElement.properties}
                accentColor={selectedElement.colorHex}
              />
            </div>

            {/* Adjustments */}
            <div className="glass-card p-5">
              <h4 className="text-gold font-semibold mb-3 text-sm flex items-center gap-2">
                <Wind className="w-4 h-4" /> تعديلات مقترحة لمساحتك
              </h4>
              <div className="space-y-3 text-xs">
                <AdjustmentRow
                  label="الاتجاه المناسب لك"
                  value={selectedElement.direction}
                />
                <AdjustmentRow
                  label="الشكل الهندسي المفضل"
                  value={selectedElement.shape}
                />
                <AdjustmentRow
                  label="الفصل الأقوى لك"
                  value={selectedElement.season}
                />
                <AdjustmentRow
                  label="العنصر الذي يغذيك"
                  value={selectedElement.nourishedBy}
                  positive
                />
                <AdjustmentRow
                  label="العنصر الذي تضعفه"
                  value={selectedElement.weakens}
                  warning
                />
              </div>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center py-12"
          >
            <BookOpen className="w-16 h-16 mx-auto text-purple-400/50 mb-3" />
            <p className="text-gray-400 text-sm">
              اختر عنصرك المهيمن من الأعلى لتبدأ
            </p>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function RecommendationCard({
  title,
  icon,
  items,
  accentColor,
}: {
  title: string;
  icon: React.ReactNode;
  items: string[];
  accentColor: string;
}) {
  return (
    <div className="glass-card p-4">
      <h4 className="text-gold font-semibold mb-3 text-sm flex items-center gap-2">
        <span style={{ color: accentColor }}>{icon}</span>
        {title}
      </h4>
      <div className="flex flex-wrap gap-2">
        {items.map((it, i) => (
          <span
            key={i}
            className="text-[11px] text-gray-200 px-2.5 py-1 rounded-lg border"
            style={{
              background: `${accentColor}15`,
              borderColor: `${accentColor}40`,
            }}
          >
            {it}
          </span>
        ))}
      </div>
    </div>
  );
}

function AdjustmentRow({
  label,
  value,
  positive,
  warning,
}: {
  label: string;
  value: string;
  positive?: boolean;
  warning?: boolean;
}) {
  return (
    <div className="flex items-center justify-between border-b border-purple-500/10 pb-2">
      <span className="text-gray-400">{label}</span>
      <span
        className={cn(
          'font-semibold',
          positive ? 'text-emerald-300' : warning ? 'text-amber-300' : 'text-gold'
        )}
      >
        {value}
      </span>
    </div>
  );
}

/* ============================================================
   MAIN: FengshuiSection
   ============================================================ */
export function FengshuiSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <BookOpen className="w-3 h-3 text-purple-300" /> أساسيات فنغ شوي
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Home className="w-3 h-3 text-amber-300" /> دليل الغرف
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Compass className="w-3 h-3 text-pink-300" /> حاسبة الاتجاه
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Leaf className="w-3 h-3 text-emerald-300" /> العناصر الخمسة
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="basics" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="basics"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <BookOpen className="w-4 h-4" />
            <span className="hidden sm:inline">أساسيات فنغ شوي</span>
            <span className="sm:hidden">الأساسيات</span>
          </TabsTrigger>
          <TabsTrigger
            value="rooms"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Home className="w-4 h-4" />
            <span className="hidden sm:inline">دليل الغرف</span>
            <span className="sm:hidden">الغرف</span>
          </TabsTrigger>
          <TabsTrigger
            value="kua"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Compass className="w-4 h-4" />
            <span className="hidden sm:inline">حاسبة الاتجاه</span>
            <span className="sm:hidden">الاتجاه</span>
          </TabsTrigger>
          <TabsTrigger
            value="elements"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Leaf className="w-4 h-4" />
            <span className="hidden sm:inline">العناصر الخمسة</span>
            <span className="sm:hidden">العناصر</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="basics" className="mt-6">
          <BasicsTab />
        </TabsContent>
        <TabsContent value="rooms" className="mt-6">
          <RoomGuideTab />
        </TabsContent>
        <TabsContent value="kua" className="mt-6">
          <KuaCalculatorTab />
        </TabsContent>
        <TabsContent value="elements" className="mt-6">
          <FiveElementsTab />
        </TabsContent>
      </Tabs>
    </div>
  );
}
