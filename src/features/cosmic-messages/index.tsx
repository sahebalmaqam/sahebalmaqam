'use client';

import * as React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Eye,
  Hash,
  MessageCircle,
  Send,
  BookOpen,
  Feather,
  Search,
  Brain,
  AlertCircle,
} from 'lucide-react';
import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import {
  SYNCHRONICITY_PRINCIPLES,
  REPEATING_NUMBERS,
  DAILY_SYMBOLS,
  SYMBOL_CATEGORIES,
  INTERPRETER_SYSTEM_PROMPT,
  toArabicNumeral,
} from '@/shared/lib/data/cosmic-messages-data';
import {
  Tabs,
  TabsContent,
  TabsList,
  TabsTrigger,
} from '@/shared/ui/tabs';
import { Textarea } from '@/shared/ui/textarea';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import { toast } from 'sonner';

const sectionMeta = getSection('cosmicmessages')!;

/* ============================================================
   Synchronicity Theory Tab (Tab 1)
   ============================================================ */
function SynchronicityTab() {
  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          مفهومٌ ابتكره كارل يونغ ليصف ارتباطاً ذا معنى بين حدثين دون سببٍ سببي مباشر. التزامن ليس صدفة، بل همسةٌ من اللاوعي الجمعي.
        </p>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        {SYNCHRONICITY_PRINCIPLES.map((pr, idx) => (
          <motion.div
            key={pr.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.1 }}
            className="glass-card p-5 text-start relative overflow-hidden"
            
          >
            <div
              className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
              style={{
                background: 'radial-gradient(circle at var(--gradient-origin), #f59e0b, transparent 70%)',
              }}
            />
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                <Brain className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gold">{pr.arabicTitle}</h3>
                <p className="text-[10px] text-gray-400">{pr.arabicCategory}</p>
              </div>
            </div>
            <p className="text-xs text-gray-300 leading-relaxed mb-3">{pr.description}</p>

            <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-3 mb-3">
              <p className="text-[10px] text-purple-300 font-bold mb-1">مثال</p>
              <p className="text-xs text-gray-200 italic leading-relaxed">{pr.example}</p>
            </div>

            <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-3">
              <p className="text-[10px] text-amber-300 font-bold mb-1 flex items-center gap-1">
                <Eye className="w-3 h-3" /> بصيرة يونغية
              </p>
              <p className="text-xs text-gray-200 leading-relaxed">{pr.jungianInsight}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Repeating Numbers Tab (Tab 2)
   ============================================================ */
function RepeatingNumbersTab() {
  const [search, setSearch] = React.useState('');
  const filtered = search.trim()
    ? REPEATING_NUMBERS.filter((n) => n.number.includes(search.trim()) || n.arabicNumber.includes(search.trim()))
    : REPEATING_NUMBERS;

  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          عندما يتكرّر رقمٌ في حياتك بشكلٍ لافت، فهو رسالةٌ كونية. ابحث عن رقمك أو تصفّح القائمة.
        </p>
      </div>

      <div className="max-w-md mx-auto mb-6">
        <div className="relative">
          <Search className="absolute end-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-400" />
          <input
            type="text"
            placeholder="ابحث عن رقم (مثل 111)"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="glass-input pe-10 text-center"
            
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((num, idx) => (
          <motion.div
            key={num.number}
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="glass-card p-5 text-start relative overflow-hidden"
            
          >
            <div
              className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
              style={{
                background: 'radial-gradient(circle at var(--gradient-origin), #a855f7, transparent 70%)',
              }}
            />
            <div className="text-center mb-3">
              <div
                className="text-4xl font-bold text-gradient-gold mb-1"
                style={{ textShadow: '0 0 20px rgba(240,192,64,0.4)' }}
              >
                {num.arabicNumber}
              </div>
              <Badge className="bg-purple-500/20 text-purple-200 border border-purple-500/30 text-[10px]">
                {num.arabicCategory}
              </Badge>
            </div>
            <p className="text-sm font-bold text-gold mb-2">{num.message}</p>
            <p className="text-xs text-gray-300 leading-relaxed mb-3">{num.description}</p>
            <div className="bg-amber-500/10 border border-amber-500/20 rounded-lg p-2.5">
              <p className="text-[10px] text-amber-300 font-bold mb-1">الخطوة المطلوبة</p>
              <p className="text-xs text-gray-200">{num.action}</p>
            </div>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <div className="text-center py-12">
          <AlertCircle className="w-12 h-12 mx-auto text-gray-500 mb-3" />
          <p className="text-sm text-gray-400">لم نجد هذا الرقم. جرّب رقماً آخر من القائمة.</p>
        </div>
      )}
    </div>
  );
}

/* ============================================================
   Daily Symbols Tab (Tab 3)
   ============================================================ */
function DailySymbolsTab() {
  const [filter, setFilter] = React.useState<string>('all');
  const filtered = filter === 'all' ? DAILY_SYMBOLS : DAILY_SYMBOLS.filter((s) => s.category === filter);

  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          الكون يخاطبنا عبر رموز اليومية. تعلّم قراءة لغة الحيوانات والأشياء والأحداث والطبيعة.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-center gap-2 mb-6">
        <button
          onClick={() => setFilter('all')}
          className={`px-4 py-1.5 rounded-full text-xs transition-all ${
            filter === 'all'
              ? 'btn-gradient-purple text-white'
              : 'glass-card text-gray-300 hover:text-gold'
          }`}
        >
          الكل
        </button>
        {SYMBOL_CATEGORIES.map((c) => (
          <button
            key={c.id}
            onClick={() => setFilter(c.id)}
            className={`px-4 py-1.5 rounded-full text-xs transition-all ${
              filter === c.id
                ? 'btn-gradient-purple text-white'
                : 'glass-card text-gray-300 hover:text-gold'
            }`}
          >
            {c.arabicName}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {filtered.map((sym, idx) => (
          <motion.div
            key={sym.id}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.4, delay: idx * 0.05 }}
            className="glass-card p-5 text-start relative overflow-hidden"
            
          >
            <div
              className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
              style={{
                background: 'radial-gradient(circle at var(--gradient-origin), #f0c040, transparent 70%)',
              }}
            />
            <div className="flex items-center gap-3 mb-3">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-amber-500 to-pink-600 flex items-center justify-center">
                <Feather className="w-5 h-5 text-white" />
              </div>
              <div>
                <h3 className="text-base font-bold text-gold">{sym.arabicSymbol}</h3>
                <p className="text-[10px] text-gray-400">{sym.arabicCategory}</p>
              </div>
            </div>
            <p className="text-xs text-amber-200 font-bold mb-2">{sym.meaning}</p>
            <p className="text-xs text-gray-300 leading-relaxed mb-3">{sym.interpretation}</p>
            <div className="bg-purple-500/10 border border-purple-500/20 rounded-lg p-2.5">
              <p className="text-[10px] text-purple-300 font-bold mb-1">الخطوة الموصى بها</p>
              <p className="text-xs text-gray-200">{sym.action}</p>
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}

/* ============================================================
   Message Interpreter Tab (Tab 4)
   ============================================================ */
function InterpreterTab() {
  const [input, setInput] = React.useState('');
  const [response, setResponse] = React.useState('');
  const [loading, setLoading] = React.useState(false);
  const responseRef = React.useRef<HTMLDivElement>(null);
  const abortRef = React.useRef<AbortController | null>(null);
  const scrollTimerRef = React.useRef<ReturnType<typeof setTimeout> | null>(null);

  React.useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
    };
  }, []);

  const examples = [
    'رأيت الرقم 1111 ثلاث مرات هذا الأسبوع',
    'بومةٌ حطّت على نافذتي اليوم',
    'التقيت بشخصٍ يحمل نفس اسم أبي صدفة',
    'وجدت ريشةً بيضاء في طريقي للعمل',
  ];

  async function handleInterpret() {
    if (!input.trim()) {
      toast.info('اكتب وصفاً للتزامن أو الرمز الذي رأيته');
      return;
    }
    if (input.trim().length < 10) {
      toast.info('صف ما رأيت بتفصيلٍ أكبر ليساعدك المفسّر');
      return;
    }

    setLoading(true);
    setResponse('');
    abortRef.current?.abort();
    const abortController = new AbortController();
    abortRef.current = abortController;
    try {
      const res = await fetch('/api/basir/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: input.trim(),
          history: [],
          systemPrompt: INTERPRETER_SYSTEM_PROMPT,
        }),
        signal: abortController.signal,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData?.error || 'فشل الاتصال بالمفسّر');
      }

      const data = await res.json();
      const aiResponse = data?.response || 'صمتُ المفسّر لحظة... أعد صياغة ما رأيت بقلبٍ أصفى.';
      setResponse(aiResponse);
      if (scrollTimerRef.current) clearTimeout(scrollTimerRef.current);
      scrollTimerRef.current = setTimeout(() => {
        responseRef.current?.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
      }, 100);
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      toast.error(err instanceof Error ? err.message : 'تعذّر تفسير رسالتك الآن');
    } finally {
      setLoading(false);
    }
  }

  function handleKeyDown(e: React.KeyboardEvent) {
    if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) {
      e.preventDefault();
      handleInterpret();
    }
  }

  return (
    <div>
      <div className="text-center mb-6">
        <p className="text-sm text-gray-300 max-w-3xl mx-auto leading-relaxed">
          صف تزامناً أو رمزاً متكرراً رأيته في حياتك، يفسّره لك المفسّر الروحي وفق منهج يونغ والتراث الرمزي.
        </p>
      </div>

      <div className="max-w-2xl mx-auto">
        <div className="glass-card p-5" >
          <label className="block text-sm font-bold text-gold mb-3 flex items-center gap-2">
            <MessageCircle className="w-4 h-4" />
            صف ما رأيته
          </label>
          <Textarea
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="مثال: رأيت رقماً متكرراً ثلاث مرات هذا الأسبوع في أماكن مختلفة..."
            className="glass-input min-h-[120px] resize-none text-start"
            dir="rtl"
            disabled={loading}
          />

          <div className="mt-3 mb-4">
            <p className="text-[10px] text-gray-400 mb-2">أمثلة للوصف:</p>
            <div className="flex flex-wrap gap-2">
              {examples.map((ex, i) => (
                <button
                  key={i}
                  onClick={() => setInput(ex)}
                  disabled={loading}
                  className="text-[10px] px-2.5 py-1 rounded-full glass-card text-gray-300 hover:text-gold transition-colors"
                >
                  {ex}
                </button>
              ))}
            </div>
          </div>

          <Button
            onClick={handleInterpret}
            disabled={loading || !input.trim()}
            className="btn-gradient-gold w-full text-white font-bold"
          >
            {loading ? (
              <>
                <div className="w-4 h-4 me-2 rounded-full border-2 border-white/30 border-t-white animate-spin" />
                المفسّر يتأمّل...
              </>
            ) : (
              <>
                <Send className="w-4 h-4 ms-2 rtl:-scale-x-100" />
                اطلب التفسير
              </>
            )}
          </Button>
        </div>

        <AnimatePresence>
          {response && (
            <motion.div
              ref={responseRef}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="glass-card p-5 mt-5 relative overflow-hidden"
              
            >
              <div
                className="absolute -inset-1 -z-10 opacity-20 blur-2xl"
                style={{
                  background: 'radial-gradient(circle at var(--gradient-origin), #f59e0b, transparent 70%)',
                }}
              />
              <div className="flex items-center gap-2 mb-3">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                  <Eye className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h3 className="text-sm font-bold text-gold">تفسير الرسالة</h3>
                  <p className="text-[10px] text-gray-400">من مفسّر الرسائل الكونية</p>
                </div>
              </div>
              <p className="text-sm text-gray-200 leading-loose whitespace-pre-wrap">{response}</p>
            </motion.div>
          )}
        </AnimatePresence>

        <div className="mt-6 text-center text-[10px] text-gray-500 max-w-md mx-auto">
          المفسّر يقدّم تأويلاً رمزياً للتأمّل والانعكاس الداخلي، وليس تنبّؤاً بالغيب أو بديلاً عن الاستشارة المتخصّصة.
        </div>
      </div>
    </div>
  );
}

/* ============================================================
   MAIN: CosmicMessagesSection
   ============================================================ */
export function CosmicMessagesSection() {
  return (
    <div className="max-w-6xl mx-auto px-4 py-8" >
      <SectionHeader section={sectionMeta}>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2 text-xs">
          <span className="tag-chip flex items-center gap-1">
            <Brain className="w-3 h-3 text-amber-300" /> علم التزامن
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Hash className="w-3 h-3 text-purple-300" /> الأرقام المتكرّرة
          </span>
          <span className="tag-chip flex items-center gap-1">
            <Feather className="w-3 h-3 text-pink-300" /> الرموز اليومية
          </span>
          <span className="tag-chip flex items-center gap-1">
            <MessageCircle className="w-3 h-3 text-emerald-300" /> مفسر الرسائل
          </span>
        </div>
      </SectionHeader>

      <Tabs dir="rtl" defaultValue="sync" className="w-full">
        <TabsList className="glass-card p-1.5 h-auto flex flex-wrap gap-1 w-full justify-center">
          <TabsTrigger
            value="sync"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Brain className="w-4 h-4" />
            <span className="hidden sm:inline">علم التزامن</span>
            <span className="sm:hidden">التزامن</span>
          </TabsTrigger>
          <TabsTrigger
            value="numbers"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Hash className="w-4 h-4" />
            <span className="hidden sm:inline">الأرقام المتكرّرة</span>
            <span className="sm:hidden">الأرقام</span>
          </TabsTrigger>
          <TabsTrigger
            value="symbols"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <Feather className="w-4 h-4" />
            <span className="hidden sm:inline">الرموز اليومية</span>
            <span className="sm:hidden">الرموز</span>
          </TabsTrigger>
          <TabsTrigger
            value="interpreter"
            className="flex items-center gap-2 px-4 py-2 data-[state=active]:btn-gradient-purple"
          >
            <MessageCircle className="w-4 h-4" />
            <span className="hidden sm:inline">مفسر الرسائل</span>
            <span className="sm:hidden">المفسر</span>
          </TabsTrigger>
        </TabsList>

        <TabsContent value="sync" className="mt-6">
          <SynchronicityTab />
        </TabsContent>
        <TabsContent value="numbers" className="mt-6">
          <RepeatingNumbersTab />
        </TabsContent>
        <TabsContent value="symbols" className="mt-6">
          <DailySymbolsTab />
        </TabsContent>
        <TabsContent value="interpreter" className="mt-6">
          <InterpreterTab />
        </TabsContent>
      </Tabs>

      <div className="mt-10 text-center">
        <Badge className="bg-purple-500/20 text-purple-200 border border-purple-500/30 text-[10px]">
          <BookOpen className="w-3 h-3 ms-1" />
          {toArabicNumeral(REPEATING_NUMBERS.length)} رقم و {toArabicNumeral(DAILY_SYMBOLS.length)} رمز في قاعدة المعرفة
        </Badge>
      </div>
    </div>
  );
}

