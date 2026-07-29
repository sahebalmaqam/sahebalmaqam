'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Heart, User, Sun, Brain, Users, Briefcase, Clock,
  Scale, CheckCircle, XCircle, ChevronDown,
  ChevronUp, Sliders, Info, Lightbulb,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/shared/ui/tabs';
import { Button } from '@/shared/ui/button';
import { Input } from '@/shared/ui/input';
import { Textarea } from '@/shared/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/shared/ui/select';
import { Slider } from '@/shared/ui/slider';
import { cn } from '@/shared/lib/utils';
import {
  ZODIAC_TRAITS, ATTACHMENT_STYLES, GRIEF_STAGES, GREEN_FLAGS, RED_FLAGS,
  ACTION_PHASES, TIME_WINDOWS, COMMUNICATION_TYPES, RECONCILIATION_LEVELS,
  ELEMENT_COMPATIBILITY,
} from '@/shared/lib/data/door-of-return-data';

const sectionMeta = getSection('doorofreturn')!;

type FormData = {
  n1: string; n2: string;
  bd1: string; bd2: string;
  dur: string;
  brkDt: string; brkRsn: string;
  ended: string;
  st1: string; st2: string;
  rType: string; brkCnt: number;
  kids: boolean; circ: string;
  attach1: string; attach2: string;
  grief: string;
  pf: { ldr: boolean; lng: boolean; sngl: boolean; supp: boolean; mem: boolean; reg: boolean; betr: boolean; viol: boolean; val: boolean; alt: boolean; soc: boolean };
  comType: string;
  social: { circ: boolean; wrk: boolean; kids: boolean; supp: boolean };
  practical: { prop: boolean; debt: boolean; proj: boolean; pet: boolean; fi1: number; fi2: number; liv1: number; liv2: number };
  weeks: number;
  temporal: { seas: string; ann: boolean; hol: boolean };
  spiritual: { rel: number; fut: number; pri: number; drm: number; resp1: number; resp2: number; bnd1: number; bnd2: number; grw1: number; grw2: number; frg1: number; frg2: number; clr1: number; clr2: number };
  green: string[]; red: string[];
};

const DEFAULT_FORM: FormData = {
  n1: '', n2: '', bd1: '', bd2: '', dur: '', brkDt: '', brkRsn: '',
  ended: '', st1: '', st2: '', rType: '', brkCnt: 0, kids: false, circ: '',
  attach1: '', attach2: '', grief: '',
  pf: { ldr: false, lng: false, sngl: false, supp: false, mem: false, reg: false, betr: false, viol: false, val: false, alt: false, soc: false },
  comType: '',
  social: { circ: false, wrk: false, kids: false, supp: false },
  practical: { prop: false, debt: false, proj: false, pet: false, fi1: 5, fi2: 5, liv1: 5, liv2: 5 },
  weeks: 2,
  temporal: { seas: '', ann: false, hol: false },
  spiritual: { rel: 5, fut: 5, pri: 5, drm: 5, resp1: 5, resp2: 5, bnd1: 5, bnd2: 5, grw1: 5, grw2: 5, frg1: 5, frg2: 5, clr1: 5, clr2: 5 },
  green: [], red: [],
};

const elemOf = (sign: string): string => {
  const map: Record<string, string> = {
    الحمل: 'نار', الأسد: 'نار', القوس: 'نار',
    الثور: 'تراب', العذراء: 'تراب', الجدي: 'تراب',
    الجوزاء: 'هواء', الميزان: 'هواء', الدلو: 'هواء',
    السرطان: 'ماء', العقرب: 'ماء', الحوت: 'ماء',
  };
  return map[sign] ?? '';
};

const calcZodiac = (dateStr: string): string => {
  if (!dateStr) return '';
  const d = new Date(dateStr);
  const m = d.getMonth() + 1;
  const day = d.getDate();
  if ((m === 3 && day >= 21) || (m === 4 && day <= 19)) return 'الحمل';
  if ((m === 4 && day >= 20) || (m === 5 && day <= 20)) return 'الثور';
  if ((m === 5 && day >= 21) || (m === 6 && day <= 20)) return 'الجوزاء';
  if ((m === 6 && day >= 21) || (m === 7 && day <= 22)) return 'السرطان';
  if ((m === 7 && day >= 23) || (m === 8 && day <= 22)) return 'الأسد';
  if ((m === 8 && day >= 23) || (m === 9 && day <= 22)) return 'العذراء';
  if ((m === 9 && day >= 23) || (m === 10 && day <= 22)) return 'الميزان';
  if ((m === 10 && day >= 23) || (m === 11 && day <= 21)) return 'العقرب';
  if ((m === 11 && day >= 22) || (m === 12 && day <= 21)) return 'القوس';
  if ((m === 12 && day >= 22) || (m === 1 && day <= 19)) return 'الجدي';
  if ((m === 1 && day >= 20) || (m === 2 && day <= 18)) return 'الدلو';
  return 'الحوت';
};

const calcElementScore = (z1: string, z2: string): number => {
  if (!z1 || !z2) return 50;
  const e1 = elemOf(z1), e2 = elemOf(z2);
  return ELEMENT_COMPATIBILITY[e1]?.[e2] ?? 50;
};

const calcScore = (f: FormData): number => {
  const z1 = calcZodiac(f.bd1), z2 = calcZodiac(f.bd2);
  const elemScore = calcElementScore(z1, z2);
  const astro = elemScore;

  let psy = 50;
  if (f.attach1 === 'secure' || f.attach2 === 'secure') psy += 15;
  if (f.attach1 === 'anxious' || f.attach2 === 'anxious') psy -= 5;
  if (f.attach1 === 'avoidant' || f.attach2 === 'avoidant') psy -= 10;
  if (f.attach1 === 'disorganized' || f.attach2 === 'disorganized') psy -= 15;
  if (f.grief === 'bargaining') psy += 20;
  else if (f.grief === 'anger') psy += 5;
  else if (f.grief === 'denial' || f.grief === 'depression') psy -= 5;
  else if (f.grief === 'acceptance') psy -= 10;
  if (f.pf.ldr) psy += 10; if (f.pf.lng) psy += 8;
  if (f.pf.sngl) psy += 10; if (f.pf.supp) psy += 5;
  if (f.pf.mem) psy += 8; if (f.pf.reg) psy += 5;
  if (f.pf.betr) psy -= 25; if (f.pf.viol) psy -= 30;
  if (f.pf.val) psy -= 15; if (f.pf.alt) psy -= 20;
  if (f.pf.soc) psy -= 5;
  psy = Math.max(0, Math.min(100, psy));

  let soc = 50;
  if (f.comType === 'frequent') soc += 20;
  else if (f.comType === 'occasional') soc += 10;
  else if (f.comType === 'rare') soc -= 5;
  else if (f.comType === 'formal') soc -= 10;
  else if (f.comType === 'none') soc -= 20;
  if (f.social.circ) soc += 15;
  if (f.social.wrk) soc += 5;
  if (f.social.kids) soc += 25;
  if (f.social.supp) soc += 10;
  soc = Math.max(0, Math.min(100, soc));

  let prac = 50;
  if (f.practical.prop) prac += 15;
  if (f.practical.debt) prac += 10;
  if (f.practical.proj) prac += 10;
  if (f.practical.pet) prac += 5;
  prac = Math.max(0, Math.min(100, prac));

  let time = 50;
  if (f.weeks <= 1) time = 20;
  else if (f.weeks <= 4) time = 85;
  else if (f.weeks <= 12) time = 55;
  else if (f.weeks <= 24) time = 30;
  else time = 15;
  if (f.temporal.ann) time += 10;
  if (f.temporal.hol) time += 10;

  let spir = 50;
  spir = (spir + f.spiritual.rel * 3 + f.spiritual.fut * 3 + f.spiritual.pri * 2 + f.spiritual.drm * 2) / 10;
  const readAvg = (f.spiritual.resp1 + f.spiritual.resp2 + f.spiritual.bnd1 + f.spiritual.bnd2 + f.spiritual.grw1 + f.spiritual.grw2 + f.spiritual.frg1 + f.spiritual.frg2 + f.spiritual.clr1 + f.spiritual.clr2) / 10 * 10;
  spir = (spir + readAvg) / 2;

  return Math.round(astro * 0.2 + psy * 0.25 + soc * 0.15 + prac * 0.10 + time * 0.15 + spir * 0.15);
};

function FormField({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div className="space-y-1.5">
      <label className="block text-xs text-gray-400 font-medium">{label}</label>
      {children}
    </div>
  );
}

function TabCard({ children, className }: { children: React.ReactNode; className?: string }) {
  return <div className={cn('glass-card p-4 sm:p-5 space-y-4', className)}>{children}</div>;
}

function Divider({ text }: { text?: string }) {
  return (
    <div className="flex items-center gap-3 my-4">
      <div className="flex-1 h-px bg-white/5" />
      {text && <span className="text-xs text-gray-500 shrink-0">{text}</span>}
      <div className="flex-1 h-px bg-white/5" />
    </div>
  );
}

export function DoorOfReturnSection() {
  const [f, setF] = React.useState<FormData>(DEFAULT_FORM);
  const [result, setResult] = React.useState<number | null>(null);
  const [tab, setTab] = React.useState('entry');
  const [zodiacInfo, setZodiacInfo] = React.useState<{ z1: string; z2: string; elemScore: number }>({ z1: '', z2: '', elemScore: 50 });
  const [showTraits, setShowTraits] = React.useState(false);

  React.useEffect(() => {
    const t = setTimeout(() => {
      const z1 = calcZodiac(f.bd1), z2 = calcZodiac(f.bd2);
      setZodiacInfo({ z1, z2, elemScore: calcElementScore(z1, z2) });
    }, 0);
    return () => clearTimeout(t);
  }, [f.bd1, f.bd2]);

  const update = <K extends keyof FormData>(k: K, v: FormData[K]) => setF((p) => ({ ...p, [k]: v }));

  const handleCalc = () => { setResult(calcScore(f)); setTab('result'); };

  const handleGreen = (t: string) => setF((p) => ({ ...p, green: p.green.includes(t) ? p.green.filter((x) => x !== t) : [...p.green, t] }));
  const handleRed = (t: string) => setF((p) => ({ ...p, red: p.red.includes(t) ? p.red.filter((x) => x !== t) : [...p.red, t] }));

  const level = result !== null ? RECONCILIATION_LEVELS.find((l) => result >= l.min && result <= l.max) ?? RECONCILIATION_LEVELS[4] : null;

  return (
    <div className="container mx-auto px-4 py-8 max-w-7xl" >
      <SectionHeader section={sectionMeta}>
        <div className="flex flex-wrap items-center justify-center gap-2 mt-4">
          <span className="tag-chip flex items-center gap-1"><Heart className="w-3 h-3" /> تحليل الرجوع</span>
          <span className="tag-chip flex items-center gap-1"><Sun className="w-3 h-3" /> توافق فلكي</span>
          <span className="tag-chip flex items-center gap-1"><Brain className="w-3 h-3" /> تحليل نفسي</span>
          <span className="tag-chip flex items-center gap-1"><Scale className="w-3 h-3" /> تقييم شامل</span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" value={tab} onValueChange={setTab} className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger value="entry" className="text-xs sm:text-sm"><User className="w-4 h-4" /> المدخل</TabsTrigger>
          <TabsTrigger value="astro" className="text-xs sm:text-sm"><Sun className="w-4 h-4" /> فلكي</TabsTrigger>
          <TabsTrigger value="psych" className="text-xs sm:text-sm"><Brain className="w-4 h-4" /> نفسي</TabsTrigger>
          <TabsTrigger value="social" className="text-xs sm:text-sm"><Users className="w-4 h-4" /> اجتماعي</TabsTrigger>
          <TabsTrigger value="practical" className="text-xs sm:text-sm"><Briefcase className="w-4 h-4" /> عملي</TabsTrigger>
          <TabsTrigger value="temporal" className="text-xs sm:text-sm"><Clock className="w-4 h-4" /> زمني</TabsTrigger>
          <TabsTrigger value="spiritual" className="text-xs sm:text-sm"><Sun className="w-4 h-4" /> قيمي</TabsTrigger>
          <TabsTrigger value="result" className="text-xs sm:text-sm"><Scale className="w-4 h-4" /> التقييم</TabsTrigger>
        </TabsList>

        {/* ============================== TAB 1: ENTRY ============================== */}
        <TabsContent value="entry" className="mt-6">
          <TabCard>
            <h3 className="text-base font-bold text-white flex items-center gap-2"><User className="w-5 h-5 text-purple-400" /> معلومات الطرفين الأساسية</h3>
            <div className="grid sm:grid-cols-2 gap-4">
              <div className="space-y-3 p-3 rounded-lg bg-white/5 border border-white/5">
                <h4 className="text-sm font-bold text-purple-300">الطرف الأول</h4>
                <FormField label="الاسم"><Input value={f.n1} onChange={(e) => update('n1', e.target.value)} placeholder="أدخل الاسم" className="bg-white/5 border-white/10" /></FormField>
                <FormField label="تاريخ الميلاد"><Input type="date" value={f.bd1} onChange={(e) => update('bd1', e.target.value)} className="bg-white/5 border-white/10" /></FormField>
                <FormField label="الحالة حالياً">
                  <Select value={f.st1} onValueChange={(v) => update('st1', v)}>
                    <SelectTrigger className="bg-white/5 border-white/10"><SelectValue placeholder="اختر الحالة" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">أعزب</SelectItem>
                      <SelectItem value="married">متزوج</SelectItem>
                      <SelectItem value="dating">مرتبط</SelectItem>
                    </SelectContent>
                  </Select>
                </FormField>
              </div>
              <div className="space-y-3 p-3 rounded-lg bg-white/5 border border-white/5">
                <h4 className="text-sm font-bold text-rose-300">الطرف الثاني</h4>
                <FormField label="الاسم"><Input value={f.n2} onChange={(e) => update('n2', e.target.value)} placeholder="أدخل الاسم" className="bg-white/5 border-white/10" /></FormField>
                <FormField label="تاريخ الميلاد"><Input type="date" value={f.bd2} onChange={(e) => update('bd2', e.target.value)} className="bg-white/5 border-white/10" /></FormField>
                <FormField label="الحالة حالياً">
                  <Select value={f.st2} onValueChange={(v) => update('st2', v)}>
                    <SelectTrigger className="bg-white/5 border-white/10"><SelectValue placeholder="اختر الحالة" /></SelectTrigger>
                    <SelectContent>
                      <SelectItem value="single">أعزب</SelectItem>
                      <SelectItem value="married">متزوج</SelectItem>
                      <SelectItem value="dating">مرتبط</SelectItem>
                    </SelectContent>
                  </Select>
                </FormField>
              </div>
            </div>

            <Divider text="معلومات العلاقة" />

            <div className="grid sm:grid-cols-2 gap-4">
              <FormField label="مدة العلاقة (بالأشهر)"><Input type="number" value={f.dur} onChange={(e) => update('dur', e.target.value)} placeholder="مثلاً: 18" className="bg-white/5 border-white/10" /></FormField>
              <FormField label="تاريخ الانفصال"><Input type="date" value={f.brkDt} onChange={(e) => update('brkDt', e.target.value)} className="bg-white/5 border-white/10" /></FormField>
              <FormField label="من أنهى العلاقة؟">
                <Select value={f.ended} onValueChange={(v) => update('ended', v)}>
                  <SelectTrigger className="bg-white/5 border-white/10"><SelectValue placeholder="اختر" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="first">الطرف الأول</SelectItem>
                    <SelectItem value="second">الطرف الثاني</SelectItem>
                    <SelectItem value="mutual">بشكل متبادل</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>
              <FormField label="عدد مرات الانفصال والرجوع السابقة"><Input type="number" value={f.brkCnt} onChange={(e) => update('brkCnt', Number(e.target.value))} placeholder="0" className="bg-white/5 border-white/10" /></FormField>
              <FormField label="نوع العلاقة">
                <Select value={f.rType} onValueChange={(v) => update('rType', v)}>
                  <SelectTrigger className="bg-white/5 border-white/10"><SelectValue placeholder="اختر النوع" /></SelectTrigger>
                  <SelectContent>
                    <SelectItem value="friendship">صداقة</SelectItem>
                    <SelectItem value="engagement">خطوبة</SelectItem>
                    <SelectItem value="marriage">زواج</SelectItem>
                    <SelectItem value="casual">علاقة غير رسمية</SelectItem>
                  </SelectContent>
                </Select>
              </FormField>
              <FormField label="وجود أطفال أو التزامات مشتركة">
                <div className="flex items-center gap-3 pt-1">
                  <label className="flex items-center gap-2 text-xs cursor-pointer"><input type="radio" checked={f.kids} onChange={() => update('kids', true)} className="accent-purple-500" /> نعم</label>
                  <label className="flex items-center gap-2 text-xs cursor-pointer"><input type="radio" checked={!f.kids} onChange={() => update('kids', false)} className="accent-purple-500" /> لا</label>
                </div>
              </FormField>
            </div>
            <FormField label="سبب الانفصال">
              <Textarea value={f.brkRsn} onChange={(e) => update('brkRsn', e.target.value)} placeholder="صف أسباب الانفصال..." className="bg-white/5 border-white/10 min-h-[80px]" />
            </FormField>
            <FormField label="الظروف المحيطة بالانفصال">
              <Textarea value={f.circ} onChange={(e) => update('circ', e.target.value)} placeholder="ظروف إضافية..." className="bg-white/5 border-white/10 min-h-[60px]" />
            </FormField>
          </TabCard>
        </TabsContent>

        {/* ============================== TAB 2: ASTRO ============================== */}
        <TabsContent value="astro" className="mt-6">
          <TabCard>
            <h3 className="text-base font-bold text-white flex items-center gap-2"><Sun className="w-5 h-5 text-yellow-400" /> التوافق الفلكي الشامل</h3>
            <p className="text-xs text-gray-400">بناءً على تواريخ الميلاد المدخلة في قسم المدخل</p>

            {zodiacInfo.z1 || zodiacInfo.z2 ? (
              <div className="grid sm:grid-cols-2 gap-4">
                <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                  <h4 className="text-sm font-bold text-purple-300 mb-2">{f.n1 || 'الطرف الأول'}: {zodiacInfo.z1 || '—'}</h4>
                  {zodiacInfo.z1 && (
                    <div className="text-xs text-gray-300 space-y-1">
                      <span className="text-gray-500">العنصر: </span>{elemOf(zodiacInfo.z1)}
                    </div>
                  )}
                </div>
                <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                  <h4 className="text-sm font-bold text-rose-300 mb-2">{f.n2 || 'الطرف الثاني'}: {zodiacInfo.z2 || '—'}</h4>
                  {zodiacInfo.z2 && (
                    <div className="text-xs text-gray-300 space-y-1">
                      <span className="text-gray-500">العنصر: </span>{elemOf(zodiacInfo.z2)}
                    </div>
                  )}
                </div>
              </div>
            ) : (
              <div className="p-4 text-center text-gray-500 text-xs bg-white/5 rounded-lg">أدخل تواريخ الميلاد في قسم المدخل لتحليل التوافق الفلكي</div>
            )}

            {zodiacInfo.z1 && zodiacInfo.z2 && (
              <>
                <div className="p-3 rounded-lg bg-white/5 border border-white/5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs text-gray-400">توافق العناصر</span>
                    <span className={cn('text-sm font-bold', zodiacInfo.elemScore >= 70 ? 'text-emerald-400' : zodiacInfo.elemScore >= 50 ? 'text-yellow-400' : 'text-rose-400')}>{zodiacInfo.elemScore}%</span>
                  </div>
                  <div className="w-full h-2 bg-white/5 rounded-full mt-2 overflow-hidden">
                    <div className={cn('h-full rounded-full transition-all', zodiacInfo.elemScore >= 70 ? 'bg-emerald-500' : zodiacInfo.elemScore >= 50 ? 'bg-yellow-500' : 'bg-rose-500')} style={{ width: `${zodiacInfo.elemScore}%` }} />
                  </div>
                </div>

                <div className="flex justify-center">
                  <Button variant="outline" size="sm" onClick={() => setShowTraits(!showTraits)} className="text-xs border-purple-500/30 text-purple-300">
                    {showTraits ? <ChevronUp className="w-3 h-3" /> : <ChevronDown className="w-3 h-3" />} جدول الصفات
                  </Button>
                </div>

                <AnimatePresence>
                  {showTraits && (
                    <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden">
                      <div className="overflow-x-auto">
                        <table className="w-full text-xs border-collapse">
                          <thead>
                            <tr className="border-b border-white/10">
                              <th className="p-2 text-start text-gray-400">البرج</th>
                              <th className="p-2 text-start text-emerald-400">الصفات الإيجابية</th>
                              <th className="p-2 text-start text-rose-400">الصفات السلبية</th>
                            </tr>
                          </thead>
                          <tbody>
                            {ZODIAC_TRAITS.map((t, i) => (
                              <tr key={t.sign} className={cn('border-b border-white/5', i % 2 === 0 && 'bg-white/[0.02]')}>
                                <td className="p-2 font-bold text-white">{t.sign}</td>
                                <td className="p-2 text-gray-300">{t.positive}</td>
                                <td className="p-2 text-gray-400">{t.negative}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <Divider text="التقييم الفلكي" />
                <div className="p-3 rounded-lg bg-white/5 border border-white/5 text-xs text-gray-300 space-y-2">
                  <p><span className="text-gray-500">نقاط التوافق: </span>
                    <span className="text-yellow-400 font-bold">{zodiacInfo.elemScore}%</span>
                    {zodiacInfo.elemScore >= 80 ? ' — توافق عالي (نفس العنصر أو عناصر متوافقة)' :
                     zodiacInfo.elemScore >= 50 ? ' — توافق متوسط (عناصر محايدة)' :
                     zodiacInfo.elemScore >= 20 ? ' — توافق منخفض (عناصر متعارضة)' : ' — توافق صعب (أبراج متقابلة)'}
                  </p>
                </div>
              </>
            )}
          </TabCard>
        </TabsContent>

        {/* ============================== TAB 3: PSYCH ============================== */}
        <TabsContent value="psych" className="mt-6">
          <TabCard>
            <h3 className="text-base font-bold text-white flex items-center gap-2"><Brain className="w-5 h-5 text-cyan-400" /> المحور النفسي والعاطفي</h3>

            <h4 className="text-xs font-bold text-gray-300">نمط التعلق</h4>
            <div className="grid sm:grid-cols-2 gap-3">
              <FormField label={`نمط تعلق ${f.n1 || 'الطرف الأول'}`}>
                <Select value={f.attach1} onValueChange={(v) => update('attach1', v)}>
                  <SelectTrigger className="bg-white/5 border-white/10"><SelectValue placeholder="اختر النمط" /></SelectTrigger>
                  <SelectContent>
                    {ATTACHMENT_STYLES.map((a) => (<SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>))}
                  </SelectContent>
                </Select>
              </FormField>
              <FormField label={`نمط تعلق ${f.n2 || 'الطرف الثاني'}`}>
                <Select value={f.attach2} onValueChange={(v) => update('attach2', v)}>
                  <SelectTrigger className="bg-white/5 border-white/10"><SelectValue placeholder="اختر النمط" /></SelectTrigger>
                  <SelectContent>
                    {ATTACHMENT_STYLES.map((a) => (<SelectItem key={a.id} value={a.id}>{a.name}</SelectItem>))}
                  </SelectContent>
                </Select>
              </FormField>
            </div>

            {f.attach1 && (
              <div className="p-2 rounded bg-white/5 text-xs text-gray-400">
                {ATTACHMENT_STYLES.find((a) => a.id === f.attach1)?.postBreakupBehavior} — احتمال الرجوع: {ATTACHMENT_STYLES.find((a) => a.id === f.attach1)?.reconciliationProbability}
              </div>
            )}

            <h4 className="text-xs font-bold text-gray-300 mt-2">مرحلة الحزن (نموذج كوبلر-روس)</h4>
            <FormField label="المرحلة الحالية">
              <Select value={f.grief} onValueChange={(v) => update('grief', v)}>
                <SelectTrigger className="bg-white/5 border-white/10"><SelectValue placeholder="اختر المرحلة" /></SelectTrigger>
                <SelectContent>
                  {GRIEF_STAGES.map((g) => (<SelectItem key={g.stage} value={g.stage === 'الإنكار' ? 'denial' : g.stage === 'الغضب' ? 'anger' : g.stage === 'المساومة' ? 'bargaining' : g.stage === 'الاكتئاب' ? 'depression' : 'acceptance'}>{g.stage}</SelectItem>))}
                </SelectContent>
              </Select>
            </FormField>
            {f.grief && (
              <div className="p-2 rounded bg-white/5 text-xs text-gray-400">
                {GRIEF_STAGES.find((g) => (g.stage === 'الإنكار' && f.grief === 'denial') || (g.stage === 'الغضب' && f.grief === 'anger') || (g.stage === 'المساومة' && f.grief === 'bargaining') || (g.stage === 'الاكتئاب' && f.grief === 'depression') || (g.stage === 'القبول' && f.grief === 'acceptance'))?.description} — احتمال الرجوع: {GRIEF_STAGES.find((g) => (g.stage === 'الإنكار' && f.grief === 'denial') || (g.stage === 'الغضب' && f.grief === 'anger') || (g.stage === 'المساومة' && f.grief === 'bargaining') || (g.stage === 'الاكتئاب' && f.grief === 'depression') || (g.stage === 'القبول' && f.grief === 'acceptance'))?.reconciliationChance}
              </div>
            )}

            <Divider text="العوامل النفسية المؤثرة" />
            <div className="grid sm:grid-cols-2 gap-2">
              {[
                { k: 'ldr', l: 'بقاء المشاعر الإيجابية (الحنان، الاحترام)', pos: true },
                { k: 'lng', l: 'مدة العلاقة الطويلة (6-12 شهراً أو أكثر)', pos: true },
                { k: 'sngl', l: 'بقاء الطرفين أعزبين بعد الانفصال', pos: true },
                { k: 'supp', l: 'تبادل الدعم العاطفي المستمر', pos: true },
                { k: 'mem', l: 'وجود ذكريات إيجابية قوية', pos: true },
                { k: 'reg', l: 'الندم على الانفصال من الطرفين', pos: true },
                { k: 'betr', l: 'خيانة أو غدر (كسر الثقة)', pos: false },
                { k: 'viol', l: 'عنف جسدي أو نفسي', pos: false },
                { k: 'val', l: 'اختلاف قيم جوهرية', pos: false },
                { k: 'alt', l: 'وجود علاقة بديلة لأحد الطرفين', pos: false },
                { k: 'soc', l: 'مراقبة مفرطة على وسائل التواصل', pos: false },
              ].map(({ k, l, pos }) => (
                <label key={k} className="flex items-start gap-2 p-2 rounded hover:bg-white/[0.03] cursor-pointer">
                  <input type="checkbox" checked={f.pf[k as keyof typeof f.pf]} onChange={() => setF((p) => ({ ...p, pf: { ...p.pf, [k]: !p.pf[k as keyof typeof p.pf] } }))} className="mt-0.5 accent-purple-500" />
                  <span className={cn('text-xs', pos ? 'text-gray-300' : 'text-gray-400')}>{l}</span>
                </label>
              ))}
            </div>
          </TabCard>
        </TabsContent>

        {/* ============================== TAB 4: SOCIAL ============================== */}
        <TabsContent value="social" className="mt-6">
          <TabCard>
            <h3 className="text-base font-bold text-white flex items-center gap-2"><Users className="w-5 h-5 text-green-400" /> المحور الاجتماعي والسلوكي</h3>

            <h4 className="text-xs font-bold text-gray-300">تحليل التواصل ما بعد الانفصال</h4>
            <FormField label="نوع التواصل الحالي">
              <Select value={f.comType} onValueChange={(v) => update('comType', v)}>
                <SelectTrigger className="bg-white/5 border-white/10"><SelectValue placeholder="اختر النوع" /></SelectTrigger>
                <SelectContent>
                  {COMMUNICATION_TYPES.map((c) => (<SelectItem key={c.type} value={c.type === 'لا تواصل' ? 'none' : c.type === 'تواصل رسمي فقط' ? 'formal' : c.type === 'ردود قصيرة باردة' ? 'rare' : c.type === 'محادثات طويلة ودية' ? 'occasional' : 'frequent'}>{c.type}</SelectItem>))}
                </SelectContent>
              </Select>
            </FormField>
            {f.comType && (
              <div className="p-2 rounded bg-white/5 text-xs text-gray-400">
                التكرار: {COMMUNICATION_TYPES.find((c) => (c.type === 'لا تواصل' && f.comType === 'none') || (c.type === 'تواصل رسمي فقط' && f.comType === 'formal') || (c.type === 'ردود قصيرة باردة' && f.comType === 'rare') || (c.type === 'محادثات طويلة ودية' && f.comType === 'occasional') || (c.type === 'لقاءات شخصية' && f.comType === 'frequent'))?.frequency} — دلالته: {COMMUNICATION_TYPES.find((c) => (c.type === 'لا تواصل' && f.comType === 'none') || (c.type === 'تواصل رسمي فقط' && f.comType === 'formal') || (c.type === 'ردود قصيرة باردة' && f.comType === 'rare') || (c.type === 'محادثات طويلة ودية' && f.comType === 'occasional') || (c.type === 'لقاءات شخصية' && f.comType === 'frequent'))?.indication}
              </div>
            )}

            <Divider text="العوامل الاجتماعية" />
            <div className="grid sm:grid-cols-2 gap-2">
              {[
                { k: 'circ', l: 'وجود دوائر اجتماعية مشتركة (أصدقاء/عائلة)' },
                { k: 'wrk', l: 'العمل المشترك أو الدراسة المشتركة' },
                { k: 'kids', l: 'وجود أطفال (يخلق رابطاً دائماً)' },
                { k: 'supp', l: 'دعم الأصدقاء والعائلة للرجوع' },
              ].map(({ k, l }) => (
                <label key={k} className="flex items-start gap-2 p-2 rounded hover:bg-white/[0.03] cursor-pointer">
                  <input type="checkbox" checked={f.social[k as keyof typeof f.social]} onChange={() => setF((p) => ({ ...p, social: { ...p.social, [k]: !p.social[k as keyof typeof p.social] } }))} className="mt-0.5 accent-purple-500" />
                  <span className="text-xs text-gray-300">{l}</span>
                </label>
              ))}
            </div>
          </TabCard>
        </TabsContent>

        {/* ============================== TAB 5: PRACTICAL ============================== */}
        <TabsContent value="practical" className="mt-6">
          <TabCard>
            <h3 className="text-base font-bold text-white flex items-center gap-2"><Briefcase className="w-5 h-5 text-amber-400" /> المحور العملي والمادي</h3>

            <h4 className="text-xs font-bold text-gray-300">الالتزامات المشتركة</h4>
            <div className="grid sm:grid-cols-2 gap-2">
              {[
                { k: 'prop', l: 'عقارات وممتلكات مشتركة' },
                { k: 'debt', l: 'ديون والتزامات مالية مشتركة' },
                { k: 'proj', l: 'مشاريع مشتركة (عمل، دراسة)' },
                { k: 'pet', l: 'حيوانات أليفة مشتركة' },
              ].map(({ k, l }) => (
                <label key={k} className="flex items-start gap-2 p-2 rounded hover:bg-white/[0.03] cursor-pointer">
                  <input type="checkbox" checked={Boolean(f.practical[k as keyof typeof f.practical])} onChange={() => setF((p) => ({ ...p, practical: { ...p.practical, [k]: !p.practical[k as keyof typeof p.practical] } }))} className="mt-0.5 accent-purple-500" />
                  <span className="text-xs text-gray-300">{l}</span>
                </label>
              ))}
            </div>

            <Divider text="الاستقلالية المادية (من 1 إلى 10)" />
            <div className="grid sm:grid-cols-2 gap-4">
              <div>
                <FormField label={`الاستقلالية المالية - ${f.n1 || 'الطرف الأول'}`}>
                  <Slider value={[f.practical.fi1]} onValueChange={([v]) => setF((p) => ({ ...p, practical: { ...p.practical, fi1: v ?? 5 } }))} min={1} max={10} step={1} className="py-2" />
                </FormField>
                <div className="text-center text-xs text-purple-300">{f.practical.fi1}/10</div>
              </div>
              <div>
                <FormField label={`الاستقلالية المالية - ${f.n2 || 'الطرف الثاني'}`}>
                  <Slider value={[f.practical.fi2]} onValueChange={([v]) => setF((p) => ({ ...p, practical: { ...p.practical, fi2: v ?? 5 } }))} min={1} max={10} step={1} className="py-2" />
                </FormField>
                <div className="text-center text-xs text-rose-300">{f.practical.fi2}/10</div>
              </div>
              <div>
                <FormField label={`قدرة العيش بمفرده - ${f.n1 || 'الطرف الأول'}`}>
                  <Slider value={[f.practical.liv1]} onValueChange={([v]) => setF((p) => ({ ...p, practical: { ...p.practical, liv1: v ?? 5 } }))} min={1} max={10} step={1} className="py-2" />
                </FormField>
                <div className="text-center text-xs text-purple-300">{f.practical.liv1}/10</div>
              </div>
              <div>
                <FormField label={`قدرة العيش بمفرده - ${f.n2 || 'الطرف الثاني'}`}>
                  <Slider value={[f.practical.liv2]} onValueChange={([v]) => setF((p) => ({ ...p, practical: { ...p.practical, liv2: v ?? 5 } }))} min={1} max={10} step={1} className="py-2" />
                </FormField>
                <div className="text-center text-xs text-rose-300">{f.practical.liv2}/10</div>
              </div>
            </div>
          </TabCard>
        </TabsContent>

        {/* ============================== TAB 6: TEMPORAL ============================== */}
        <TabsContent value="temporal" className="mt-6">
          <TabCard>
            <h3 className="text-base font-bold text-white flex items-center gap-2"><Clock className="w-5 h-5 text-blue-400" /> المحور الزمني</h3>

            <FormField label="عدد الأسابيع منذ الانفصال">
              <Slider value={[f.weeks]} onValueChange={([v]) => update('weeks', v ?? 1)} min={1} max={52} step={1} className="py-4" />
              <div className="text-center text-xs text-blue-300">{f.weeks} أسبوع{f.weeks !== 1 ? '' : ''}</div>
            </FormField>

            <div className="overflow-x-auto">
              <table className="w-full text-xs border-collapse">
                <thead>
                  <tr className="border-b border-white/10">
                    <th className="p-2 text-start text-gray-400">الفترة الزمنية</th>
                    <th className="p-2 text-start text-gray-400">الوصف</th>
                    <th className="p-2 text-start text-gray-400">احتمالية الرجوع</th>
                  </tr>
                </thead>
                <tbody>
                  {TIME_WINDOWS.map((w, i) => (
                    <tr key={w.period} className={cn('border-b border-white/5', i % 2 === 0 && 'bg-white/[0.02]')}>
                      <td className="p-2 font-bold text-white">{w.period}</td>
                      <td className="p-2 text-gray-300">{w.description}</td>
                      <td className="p-2 text-gray-300">{w.probability}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <Divider text="العوامل الزمنية" />
            <div className="space-y-2">
              <FormField label="موسمية العلاقة">
                <Input value={f.temporal.seas} onChange={(e) => setF((p) => ({ ...p, temporal: { ...p.temporal, seas: e.target.value } }))} placeholder="هل تزامن الانفصال مع مناسبات مهمة؟" className="bg-white/5 border-white/10" />
              </FormField>
              <label className="flex items-start gap-2 p-2 rounded hover:bg-white/[0.03] cursor-pointer">
                <input type="checkbox" checked={f.temporal.ann} onChange={() => setF((p) => ({ ...p, temporal: { ...p.temporal, ann: !p.temporal.ann } }))} className="mt-0.5 accent-purple-500" />
                <span className="text-xs text-gray-300">اقتراب ذكرى اللقاء أو الزواج</span>
              </label>
              <label className="flex items-start gap-2 p-2 rounded hover:bg-white/[0.03] cursor-pointer">
                <input type="checkbox" checked={f.temporal.hol} onChange={() => setF((p) => ({ ...p, temporal: { ...p.temporal, hol: !p.temporal.hol } }))} className="mt-0.5 accent-purple-500" />
                <span className="text-xs text-gray-300">اقتراب أعياد أو مناسبات (الشعور بالوحدة)</span>
              </label>
            </div>
          </TabCard>
        </TabsContent>

        {/* ============================== TAB 7: SPIRITUAL ============================== */}
        <TabsContent value="spiritual" className="mt-6">
          <TabCard>
            <h3 className="text-base font-bold text-white flex items-center gap-2"><Sun className="w-5 h-5 text-yellow-400" /> المحور الروحي والقيمي</h3>

            <h4 className="text-xs font-bold text-gray-300">التوافق القيمي (من 1 إلى 10)</h4>
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { k: 'rel' as const, l: 'الاتجاه الديني والروحي' },
                { k: 'fut' as const, l: 'الرؤية المستقبلية للحياة' },
                { k: 'pri' as const, l: 'الأولويات (عائلة/عمل/سفر/تعليم)' },
                { k: 'drm' as const, l: 'الأحلام والطموحات المشتركة' },
              ].map(({ k, l }) => (
                <div key={k}>
                  <div className="flex items-center justify-between mb-1">
                    <span className="text-xs text-gray-400">{l}</span>
                    <span className="text-xs text-yellow-400">{f.spiritual[k]}/10</span>
                  </div>
                  <Slider value={[f.spiritual[k]]} onValueChange={([v]) => setF((p) => ({ ...p, spiritual: { ...p.spiritual, [k]: v } }))} min={1} max={10} step={1} />
                </div>
              ))}
            </div>

            <Divider text="نموذج النضج العاطفي — قائمة جاهزية الرجوع" />
            <div className="grid sm:grid-cols-2 gap-4">
              {[
                { k1: 'resp1' as const, k2: 'resp2' as const, l: 'تحمل المسؤولية' },
                { k1: 'bnd1' as const, k2: 'bnd2' as const, l: 'احترام الحدود العاطفية' },
                { k1: 'grw1' as const, k2: 'grw2' as const, l: 'النمو الشخصي المستقل' },
                { k1: 'frg1' as const, k2: 'frg2' as const, l: 'القدرة على التسامح' },
                { k1: 'clr1' as const, k2: 'clr2' as const, l: 'الوضوح في التوقعات' },
              ].map(({ k1, k2, l }) => (
                <div key={k1} className="p-3 rounded-lg bg-white/5 border border-white/5">
                  <h5 className="text-xs font-bold text-gray-300 mb-2">{l}</h5>
                  <div className="flex items-center justify-between gap-2">
                    <div className="flex-1">
                      <div className="flex justify-between text-[10px]"><span className="text-purple-300">{f.n1 || 'الأول'}</span><span className="text-yellow-400">{f.spiritual[k1]}/5</span></div>
                      <Slider value={[f.spiritual[k1]]} onValueChange={([v]) => setF((p) => ({ ...p, spiritual: { ...p.spiritual, [k1]: v } }))} min={1} max={5} step={1} />
                    </div>
                    <div className="flex-1">
                      <div className="flex justify-between text-[10px]"><span className="text-rose-300">{f.n2 || 'الثاني'}</span><span className="text-yellow-400">{f.spiritual[k2]}/5</span></div>
                      <Slider value={[f.spiritual[k2]]} onValueChange={([v]) => setF((p) => ({ ...p, spiritual: { ...p.spiritual, [k2]: v } }))} min={1} max={5} step={1} />
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </TabCard>
        </TabsContent>

        {/* ============================== TAB 8: RESULT ============================== */}
        <TabsContent value="result" className="mt-6">
          {result === null ? (
            <TabCard>
              <div className="text-center py-8 space-y-4">
                <Scale className="w-12 h-12 text-gray-500 mx-auto" />
                <p className="text-sm text-gray-400">املأ جميع الأقسام السابقة ثم اضغط على زر "حساب التقييم النهائي"</p>
                <Button onClick={handleCalc} className="bg-purple-600 hover:bg-purple-700 text-white">
                  <Sliders className="w-4 h-4 ms-2" /> حساب التقييم النهائي
                </Button>
              </div>
            </TabCard>
          ) : (
            <>
              {/* RESULT CARD */}
              <TabCard>
                <div className="text-center space-y-4">
                  <div className={cn('text-5xl font-bold', level?.color ?? 'text-gray-400')}>{result}%</div>
                  <h3 className="text-lg font-bold text-white">{level?.label}</h3>
                  <p className="text-xs text-gray-400">{level?.recommendation}</p>
                  <div className="w-full h-3 bg-white/5 rounded-full overflow-hidden">
                    <div className={cn('h-full rounded-full transition-all duration-1000', result >= 70 ? 'bg-emerald-500' : result >= 50 ? 'bg-yellow-500' : result >= 30 ? 'bg-orange-500' : 'bg-rose-500')} style={{ width: `${result}%` }} />
                  </div>
                </div>
              </TabCard>

              {/* AXES BREAKDOWN */}
              <TabCard className="mt-4">
                <h4 className="text-sm font-bold text-white">تفصيل المحاور</h4>
                <div className="space-y-2">
                  {[
                    { l: 'المحور الفلكي (20%)', v: (() => { const z1 = calcZodiac(f.bd1), z2 = calcZodiac(f.bd2); return calcElementScore(z1, z2); })(), c: 'text-yellow-400' },
                    { l: 'المحور النفسي (25%)', v: (() => { let p = 50; if (f.attach1 === 'secure' || f.attach2 === 'secure') p += 15; if (f.attach1 === 'avoidant' || f.attach2 === 'avoidant') p -= 10; p = Math.max(0, Math.min(100, p)); return p; })(), c: 'text-cyan-400' },
                    { l: 'المحور الاجتماعي (15%)', v: (() => { let s = 50; if (f.comType === 'frequent') s += 20; else if (f.comType === 'occasional') s += 10; s = Math.max(0, Math.min(100, s)); return s; })(), c: 'text-green-400' },
                    { l: 'المحور العملي (10%)', v: (() => { let p = 50; if (f.practical.prop) p += 15; return Math.max(0, Math.min(100, p)); })(), c: 'text-amber-400' },
                    { l: 'المحور الزمني (15%)', v: (() => { if (f.weeks <= 1) return 20; if (f.weeks <= 4) return 85; if (f.weeks <= 12) return 55; if (f.weeks <= 24) return 30; return 15; })(), c: 'text-blue-400' },
                    { l: 'المحور القيمي (15%)', v: (() => { const avg = (f.spiritual.rel * 3 + f.spiritual.fut * 3 + f.spiritual.pri * 2 + f.spiritual.drm * 2) / 10; const read = (f.spiritual.resp1 + f.spiritual.resp2 + f.spiritual.bnd1 + f.spiritual.bnd2 + f.spiritual.grw1 + f.spiritual.grw2 + f.spiritual.frg1 + f.spiritual.frg2 + f.spiritual.clr1 + f.spiritual.clr2) / 10 * 10; return Math.round((avg + read) / 2); })(), c: 'text-purple-400' },
                  ].map(({ l, v, c }) => (
                    <div key={l} className="flex items-center gap-2 p-2 rounded bg-white/[0.03]">
                      <span className="text-xs text-gray-400 w-36 shrink-0">{l}</span>
                      <div className="flex-1 h-2 bg-white/5 rounded-full overflow-hidden">
                        <div className={cn('h-full rounded-full', c.replace('text-', 'bg-'))} style={{ width: `${v}%` }} />
                      </div>
                      <span className={cn('text-xs font-bold w-8 text-start', c)}>{v}%</span>
                    </div>
                  ))}
                </div>
              </TabCard>

              {/* GREEN/RED FLAGS */}
              <div className="grid sm:grid-cols-2 gap-4 mt-4">
                <TabCard>
                  <h4 className="text-sm font-bold text-emerald-400 flex items-center gap-2"><CheckCircle className="w-4 h-4" /> إشارات الرجوع الإيجابية</h4>
                  <div className="space-y-1">
                    {GREEN_FLAGS.map((flag) => (
                      <label key={flag} className="flex items-start gap-2 p-1.5 rounded hover:bg-white/[0.03] cursor-pointer">
                        <input type="checkbox" checked={f.green.includes(flag)} onChange={() => handleGreen(flag)} className="mt-0.5 accent-emerald-500" />
                        <span className="text-xs text-gray-300">{flag}</span>
                      </label>
                    ))}
                  </div>
                </TabCard>
                <TabCard>
                  <h4 className="text-sm font-bold text-rose-400 flex items-center gap-2"><XCircle className="w-4 h-4" /> إشارات عدم الرجوع</h4>
                  <div className="space-y-1">
                    {RED_FLAGS.map((flag) => (
                      <label key={flag} className="flex items-start gap-2 p-1.5 rounded hover:bg-white/[0.03] cursor-pointer">
                        <input type="checkbox" checked={f.red.includes(flag)} onChange={() => handleRed(flag)} className="mt-0.5 accent-rose-500" />
                        <span className="text-xs text-gray-300">{flag}</span>
                      </label>
                    ))}
                  </div>
                </TabCard>
              </div>

              {/* ACTION PLAN */}
              <TabCard className="mt-4">
                <h4 className="text-sm font-bold text-white flex items-center gap-2"><Lightbulb className="w-4 h-4 text-yellow-400" /> خطة العمل المقترحة</h4>
                <div className="overflow-x-auto">
                  <table className="w-full text-xs border-collapse">
                    <thead>
                      <tr className="border-b border-white/10">
                        <th className="p-2 text-start text-gray-400">المرحلة</th>
                        <th className="p-2 text-start text-gray-400">المدة</th>
                        <th className="p-2 text-start text-gray-400">الإجراءات</th>
                      </tr>
                    </thead>
                    <tbody>
                      {ACTION_PHASES.map((p, i) => (
                        <tr key={p.stage} className={cn('border-b border-white/5', i % 2 === 0 && 'bg-white/[0.02]')}>
                          <td className="p-2 font-bold text-white">{p.stage}</td>
                          <td className="p-2 text-gray-300">{p.duration}</td>
                          <td className="p-2 text-gray-300">{p.actions}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </TabCard>

              {/* RECALCULATE */}
              <div className="flex justify-center mt-6">
                <Button onClick={handleCalc} className="bg-purple-600 hover:bg-purple-700 text-white">
                  <Sliders className="w-4 h-4 ms-2" /> إعادة حساب التقييم
                </Button>
              </div>
            </>
          )}
        </TabsContent>
      </Tabs>

      {/* FOOTER NOTE */}
      <div className="mt-12 glass-card p-5 flex items-start gap-3" >
        <Info className="w-5 h-5 text-yellow-300 shrink-0 mt-0.5" />
        <p className="text-xs text-gray-400 leading-relaxed">
          باب الرجوع هو نظام تحليلي متكامل يجمع بين العلم والفن. الأبراج هي إطار وليست قدراً محتوماً.
          النفس البشرية معقدة ولا يمكن حصرها في معادلات. الإرادة الحرة تبقى العامل الأهم.
          النمو الشخصي هو الهدف الأسمى سواء رجع الشريك أم لا.
          <span className="block mt-1 text-yellow-300/70">"النجوم قد ترشد الطريق، لكن من يمشي على الطريق هو أنت"</span>
        </p>
      </div>
    </div>
  );
}

