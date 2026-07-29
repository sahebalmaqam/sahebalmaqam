'use client';

import {
  useCallback,
  useMemo,
  useRef,
  useState,
  useEffect,
  useSyncExternalStore,
} from 'react';
import { useIsRtl } from '@/shared/hooks/use-rtl';
import { motion } from 'framer-motion';
import {
  Coffee,
  Upload,
  Sun,
  BookOpen,
  HelpCircle,
  History,
  X,
  Trash2,
  Search,
  Tag,
  Lightbulb,
  Clock,
  ThumbsUp,
  ThumbsDown,
  Minus,
  Save,
  RefreshCw,
  Camera,
  Wind,
  AlertCircle,
  Filter,
} from 'lucide-react';
import { toast } from 'sonner';

import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/shared/ui/tabs';
import { Button } from '@/shared/ui/button';
import { Badge } from '@/shared/ui/badge';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
} from '@/shared/ui/dialog';
import {
  COFFEE_SYMBOLS,
  COFFEE_CATEGORIES,
  getSymbolsByCategory,
  getCategoryMeta,
  type CoffeeSymbol,
  type CoffeeSymbolCategory,
} from '@/shared/lib/data/coffee-symbols';
import { ShareButton } from '@/shared/ui/share-button';
import { resizeDataUrl } from '@/shared/lib/image-utils';

// ============================================================================
// Types
// ============================================================================

type CoffeeSentiment = 'positive' | 'negative' | 'neutral';

interface DetectedSymbol {
  name: string;
  meaning: string;
  timeframe: string;
  sentiment: CoffeeSentiment;
}

interface CoffeeReadingResult {
  analysis: string;
  symbols: DetectedSymbol[];
  future: string;
  advice: string;
  imageDataUrl: string;
  coffeeType: string;
  timestamp: number;
}

type CoffeeType = 'قهوة تركية' | 'قهوة عربية' | 'قهوة شامية';

const COFFEE_TYPES: { id: CoffeeType; desc: string }[] = [
  { id: 'قهوة تركية', desc: 'باردة - ثقيلة التأويل، تراث القصور العثمانية' },
  { id: 'قهوة عربية', desc: 'خفيفة - رموزٌ سريعة، تقاليد الجزيرة العربية' },
  { id: 'قهوة شامية', desc: 'مع الهيل - رموزٌ عاطفية، تقاليد بلاد الشام' },
];

const MAX_IMAGE_SIZE = 5 * 1024 * 1024; // 5MB
const RESIZE_MAX_DIM = 1024;
const HISTORY_KEY = 'qiraatalfanjan-history-v1';
const MAX_HISTORY = 12;
const HISTORY_EVENT = 'qiraatalfanjan-history-changed';

// ============================================================================
// localStorage history subscription (useSyncExternalStore for safe SSR)
// ============================================================================

let cachedHistoryItems: CoffeeReadingResult[] = [];
let cachedHistoryRaw = '';

function subscribeHistory(callback: () => void) {
  if (typeof window === 'undefined') return () => {};
  window.addEventListener('storage', callback);
  window.addEventListener(HISTORY_EVENT, callback);
  return () => {
    window.removeEventListener('storage', callback);
    window.removeEventListener(HISTORY_EVENT, callback);
  };
}

function getHistorySnapshot(): CoffeeReadingResult[] {
  if (typeof window === 'undefined') return cachedHistoryItems;
  try {
    const stored = window.localStorage.getItem(HISTORY_KEY) ?? '';
    if (stored === cachedHistoryRaw) return cachedHistoryItems;
    cachedHistoryRaw = stored;
    const parsed = stored ? (JSON.parse(stored) as CoffeeReadingResult[]) : [];
    cachedHistoryItems = Array.isArray(parsed) ? parsed : [];
    return cachedHistoryItems;
  } catch {
    cachedHistoryItems = [];
    cachedHistoryRaw = '';
    return cachedHistoryItems;
  }
}

function getServerHistorySnapshot(): CoffeeReadingResult[] {
  return cachedHistoryItems;
}

function notifyHistoryChanged() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(HISTORY_EVENT));
  }
}

function saveHistoryItem(item: CoffeeReadingResult) {
  try {
    const stored = window.localStorage.getItem(HISTORY_KEY);
    const history: CoffeeReadingResult[] = stored
      ? JSON.parse(stored)
      : [];
    const newHistory = [item, ...history].slice(0, MAX_HISTORY);
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    notifyHistoryChanged();
  } catch {
    // ignore localStorage errors
  }
}

function deleteHistoryItem(timestamp: number) {
  try {
    const stored = window.localStorage.getItem(HISTORY_KEY);
    const history: CoffeeReadingResult[] = stored ? JSON.parse(stored) : [];
    const newHistory = history.filter((i) => i.timestamp !== timestamp);
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    notifyHistoryChanged();
  } catch {
    // ignore
  }
}

function clearHistory() {
  try {
    window.localStorage.removeItem(HISTORY_KEY);
    notifyHistoryChanged();
    return true;
  } catch {
    return false;
  }
}

// ============================================================================
// Helpers
// ============================================================================

function getSentimentMeta(sentiment: CoffeeSentiment) {
  switch (sentiment) {
    case 'positive':
      return {
        label: 'إيجابي',
        icon: ThumbsUp,
        className:
          'border-emerald-500/40 text-emerald-300 bg-emerald-500/10',
        accent: '#10b981',
      };
    case 'negative':
      return {
        label: 'سلبي',
        icon: ThumbsDown,
        className: 'border-red-500/40 text-red-300 bg-red-500/10',
        accent: '#ef4444',
      };
    case 'neutral':
    default:
      return {
        label: 'محايد',
        icon: Minus,
        className:
          'border-amber-500/40 text-amber-300 bg-amber-500/10',
        accent: '#f0c040',
      };
  }
}

// (Time icon for symbol timeframes - always Clock for simplicity)

// ============================================================================
// Steaming Coffee Cup Loading Animation
// ============================================================================

function CoffeeLoading() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative w-32 h-32 mb-6">
        {/* Glow */}
        <div className="absolute inset-0 rounded-full bg-amber-600/30 blur-3xl animate-pulse" />

        {/* Coffee cup SVG */}
        <motion.div
          animate={{ scale: [1, 1.04, 1], y: [0, -3, 0] }}
          transition={{
            duration: 2.5,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="relative w-32 h-32 flex items-center justify-center"
        >
          <svg
            viewBox="0 0 120 120"
            className="w-full h-full drop-shadow-2xl"
            style={{ filter: 'drop-shadow(0 0 30px rgba(180, 83, 9, 0.5))' }}
          >
            {/* Saucer */}
            <ellipse
              cx="60"
              cy="105"
              rx="45"
              ry="6"
              fill="#3f1d0a"
              opacity="0.8"
            />
            {/* Cup body */}
            <path
              d="M 25 50 Q 25 90 60 95 Q 95 90 95 50 Z"
              fill="url(#cupGradient)"
              stroke="#92400e"
              strokeWidth="1.5"
            />
            {/* Coffee surface */}
            <ellipse
              cx="60"
              cy="50"
              rx="35"
              ry="6"
              fill="#1a0a05"
            />
            <ellipse
              cx="60"
              cy="49"
              rx="33"
              ry="4"
              fill="#3f1d0a"
            />
            {/* Cup handle */}
            <path
              d="M 95 55 Q 110 55 110 70 Q 110 80 95 78"
              fill="none"
              stroke="#92400e"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <defs>
              <linearGradient
                id="cupGradient"
                x1="0%"
                y1="0%"
                x2="0%"
                y2="100%"
              >
                <stop offset="0%" stopColor="#b45309" />
                <stop offset="100%" stopColor="#451a03" />
              </linearGradient>
            </defs>
          </svg>

          {/* Steam */}
          {[0, 1, 2].map((i) => (
            <motion.div
              key={i}
              className="absolute"
              style={{
                top: 0,
                left: `${45 + i * 10}%`,
                width: 6,
                height: 30,
              }}
              initial={{ opacity: 0, y: 0, scaleY: 0.5 }}
              animate={{
                opacity: [0, 0.7, 0],
                y: [-5, -30],
                scaleY: [0.5, 1.2, 0.8],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.5,
                ease: 'easeOut',
              }}
            >
              <div className="w-full h-full rounded-full bg-gradient-to-t from-transparent via-amber-200/60 to-transparent blur-[2px]" />
            </motion.div>
          ))}
        </motion.div>
      </div>

      <motion.h3
        animate={{ opacity: [0.6, 1, 0.6] }}
        transition={{ duration: 1.8, repeat: Infinity }}
        className="text-xl font-bold text-gold mb-2"
      >
        يقرأ القارئ فنجانك...
      </motion.h3>
      <p className="text-sm text-gray-400 text-center max-w-xs">
        يتأمل الرموز في مواضعها، ويستلهم من الفنجان ما تخفيه الأقدار
      </p>

      {/* Step indicators */}
      <div className="flex items-center gap-2 mt-6">
        {['تأمل', 'تحليل', 'تأويل'].map((step, i) => (
          <motion.div
            key={step}
            initial={{ opacity: 0.3 }}
            animate={{ opacity: [0.3, 1, 0.3] }}
            transition={{
              duration: 1.5,
              repeat: Infinity,
              delay: i * 0.4,
            }}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/5 border border-amber-500/20 text-xs text-amber-200"
          >
            <Sun className="w-3 h-3" />
            {step}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// Upload Zone
// ============================================================================

interface UploadZoneProps {
  imageDataUrl: string;
  onImageSelect: (dataUrl: string) => void;
  onImageClear: () => void;
}

function UploadZone({
  imageDataUrl,
  onImageSelect,
  onImageClear,
}: UploadZoneProps) {
  const [dragging, setDragging] = useState(false);
  const inputRef = useRef<HTMLInputElement>(null);

  const handleFile = useCallback(
    (file: File) => {
      if (!file.type.match(/^image\/(jpeg|jpg|png)$/)) {
        toast.error('صيغة الصورة غير مدعومة', {
          description: 'الرجاء استخدام صورة JPEG أو PNG',
        });
        return;
      }
      if (file.size > MAX_IMAGE_SIZE) {
        toast.error('حجم الصورة كبير جداً', {
          description: 'الحد الأقصى 5 ميجابايت',
        });
        return;
      }

      const reader = new FileReader();
      reader.onload = async () => {
        if (typeof reader.result === 'string') {
          const resized = await resizeDataUrl(reader.result, RESIZE_MAX_DIM);
          onImageSelect(resized);
          toast.success('تم تحميل صورة الفنجان بنجاح');
        }
      };
      reader.onerror = () => {
        toast.error('تعذّر قراءة الصورة. حاول مرة أخرى.');
      };
      reader.readAsDataURL(file);
    },
    [onImageSelect]
  );

  const handleDrop = useCallback(
    (e: React.DragEvent<HTMLDivElement>) => {
      e.preventDefault();
      setDragging(false);
      const file = e.dataTransfer.files?.[0];
      if (file) handleFile(file);
    },
    [handleFile]
  );

  const handleDragOver = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(true);
  }, []);

  const handleDragLeave = useCallback((e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDragging(false);
  }, []);

  const handleInputChange = useCallback(
    (e: React.ChangeEvent<HTMLInputElement>) => {
      const file = e.target.files?.[0];
      if (file) handleFile(file);
      // Reset input so same file can be re-selected
      if (inputRef.current) inputRef.current.value = '';
    },
    [handleFile]
  );

  if (imageDataUrl) {
    return (
      <div className="space-y-3">
        <div className="relative rounded-2xl overflow-hidden border-2 border-amber-700/40 group">
          {/* Brown/amber gradient frame */}
          <div className="absolute inset-0 bg-gradient-to-br from-amber-900/20 via-amber-800/10 to-orange-900/20 pointer-events-none z-10" />
          <div className="absolute inset-0 ring-1 ring-amber-500/30 rounded-2xl pointer-events-none z-10" />

          <img
            src={imageDataUrl.startsWith('data:image/') ? imageDataUrl : ''}
            alt="صورة فنجان القهوة"
            className="w-full h-auto max-h-[420px] object-contain bg-black/30"
          />

          <button
            onClick={onImageClear}
            className="absolute top-3 end-3 z-20 w-9 h-9 rounded-full bg-black/70 backdrop-blur-sm border border-white/20 flex items-center justify-center text-white hover:bg-red-500/80 transition-colors"
            aria-label="حذف الصورة"
          >
            <X className="w-4 h-4" />
          </button>

          <div className="absolute bottom-3 start-3 z-20 flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-black/70 backdrop-blur-sm border border-amber-500/30 text-amber-200 text-xs">
            <Camera className="w-3 h-3" />
            صورة فنجانك جاهزة للقراءة
          </div>
        </div>

        <div className="flex justify-center">
          <button
            onClick={() => inputRef.current?.click()}
            className="text-sm text-amber-300 hover:text-amber-200 underline underline-offset-4"
          >
            تغيير الصورة
          </button>
        </div>

        <input
          ref={inputRef}
          type="file"
          accept="image/jpeg,image/png,image/jpg"
          onChange={handleInputChange}
          className="hidden"
          aria-hidden="true"
        />
      </div>
    );
  }

  return (
    <div
      onDrop={handleDrop}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onClick={() => inputRef.current?.click()}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); inputRef.current?.click(); }
      }}
      className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all p-8 sm:p-12 text-center ${
        dragging
          ? 'border-amber-500 bg-amber-500/10 scale-[1.01]'
          : 'border-amber-700/40 bg-amber-950/5 hover:border-amber-500/70 hover:bg-amber-950/10'
      }`}
    >
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/jpg"
        onChange={handleInputChange}
        className="hidden"
        aria-hidden="true"
      />

      <motion.div
        animate={{ y: [0, -6, 0] }}
        transition={{ duration: 2.5, repeat: Infinity, ease: 'easeInOut' }}
        className="w-20 h-20 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-amber-700 to-orange-900 flex items-center justify-center shadow-2xl"
        style={{ boxShadow: '0 0 40px rgba(180, 83, 9, 0.4)' }}
      >
        <Upload className="w-10 h-10 text-amber-100" />
      </motion.div>

      <h3 className="text-lg font-bold text-amber-100 mb-2">
        ارفع صورة فنجانك هنا
      </h3>
      <p className="text-sm text-gray-400 mb-4">
        اسحب الصورة وأفلتها هنا أو اضغط للاختيار من جهازك
      </p>

      <div className="flex flex-wrap items-center justify-center gap-2 text-xs">
        <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
          JPEG / PNG
        </span>
        <span className="px-2.5 py-1 rounded-full bg-white/5 border border-white/10 text-gray-300">
          حد أقصى 5 ميجابايت
        </span>
        <span className="px-2.5 py-1 rounded-full bg-amber-500/10 border border-amber-500/30 text-amber-200 flex items-center gap-1">
          <Camera className="w-3 h-3" />
          صورة فنجان مقلوب
        </span>
      </div>
    </div>
  );
}

// ============================================================================
// Coffee Type Selector
// ============================================================================

interface CoffeeTypeSelectorProps {
  value: CoffeeType;
  onChange: (type: CoffeeType) => void;
  disabled?: boolean;
}

function CoffeeTypeSelector({
  value,
  onChange,
  disabled,
}: CoffeeTypeSelectorProps) {
  return (
    <div className="space-y-2">
      <label className="flex items-center gap-2 text-sm font-medium text-amber-200">
        <Coffee className="w-4 h-4" />
        نوع القهوة
      </label>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2">
        {COFFEE_TYPES.map((type) => (
          <button
            key={type.id}
            type="button"
            disabled={disabled}
            onClick={() => onChange(type.id)}
            className={`p-3 rounded-xl border text-start transition-all ${
              value === type.id
                ? 'border-amber-500/60 bg-amber-500/10 text-amber-100'
                : 'border-white/10 bg-white/5 text-gray-400 hover:border-amber-500/30 hover:text-amber-200'
            } ${disabled ? 'opacity-50 cursor-not-allowed' : 'cursor-pointer'}`}
          >
            <div className="text-sm font-bold mb-0.5">{type.id}</div>
            <div className="text-[11px] text-gray-500 leading-snug">
              {type.desc}
            </div>
          </button>
        ))}
      </div>
    </div>
  );
}

// ============================================================================
// Symbol Card (for detected symbols)
// ============================================================================

function DetectedSymbolCard({ symbol }: { symbol: DetectedSymbol }) {
  const meta = getSentimentMeta(symbol.sentiment);

  return (
    <motion.div
      initial={{ opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      className="glass-card p-5 relative overflow-hidden"
    >
      {/* Sentiment accent stripe */}
      <div
        className="absolute top-0 start-0 end-0 h-1"
        style={{
          background: `linear-gradient(90deg, transparent, ${meta.accent}, transparent)`,
        }}
      />

      <div className="flex items-start justify-between gap-3 mb-3">
        <div className="flex items-center gap-2">
          <div
            className="w-9 h-9 rounded-xl flex items-center justify-center"
            style={{ backgroundColor: `${meta.accent}20`, color: meta.accent }}
          >
            <Tag className="w-4 h-4" />
          </div>
          <h4 className="text-base font-bold text-amber-100">{symbol.name}</h4>
        </div>
        <span
          className={`inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs border ${meta.className}`}
        >
          <meta.icon className="w-3 h-3" />
          {meta.label}
        </span>
      </div>

      <p className="text-sm text-gray-300 leading-relaxed mb-3">
        {symbol.meaning}
      </p>

      <div className="flex items-center gap-1.5 text-xs text-amber-300/80">
        <Clock className="w-3 h-3" />
        <span>المدى الزمني: {symbol.timeframe}</span>
      </div>
    </motion.div>
  );
}

// ============================================================================
// Results Display
// ============================================================================

interface ResultsDisplayProps {
  result: CoffeeReadingResult;
  onReset: () => void;
  onSave: () => void;
  saved: boolean;
}

function ResultsDisplay({
  result,
  onReset,
  onSave,
  saved,
}: ResultsDisplayProps) {
  // Build a shareable summary of the coffee cup reading
  const shareText = useMemo(() => {
    const parts: string[] = [result.analysis];
    if (result.symbols.length > 0) {
      parts.push(
        'الرموز المكتشفة:\n' +
          result.symbols.map((s) => `• ${s.name}: ${s.meaning}`).join('\n')
      );
    }
    if (result.future) parts.push(`المستقبل: ${result.future}`);
    if (result.advice) parts.push(`نصيحة: ${result.advice}`);
    return parts.filter(Boolean).join('\n\n');
  }, [result]);

  return (
    <div className="space-y-5" >
      {/* Action buttons */}
      <div className="flex flex-wrap items-center gap-2 justify-end">
        <Button
          onClick={onSave}
          disabled={saved}
          variant="outline"
          size="sm"
          className="border-amber-500/30 text-amber-300 hover:bg-amber-500/10 hover:text-amber-200 disabled:opacity-60"
        >
          <Save className="w-4 h-4 ms-1" />
          {saved ? 'تم الحفظ' : 'احفظ القراءة'}
        </Button>
        <ShareButton
          title="قراءة الفنجان"
          text={shareText}
          section="قراءة الفنجان"
          variant="full"
        />
        <Button
          onClick={onReset}
          variant="outline"
          size="sm"
          className="border-purple-500/30 text-purple-300 hover:bg-purple-500/10 hover:text-white"
        >
          <RefreshCw className="w-4 h-4 ms-1" />
          قراءة جديدة
        </Button>
      </div>

      {/* Image preview thumbnail */}
      <div className="glass-card p-4 flex items-center gap-4">
        <img
          src={result.imageDataUrl.startsWith('data:image/') ? result.imageDataUrl : ''}
          alt="فنجانك"
          className="w-20 h-20 rounded-xl object-cover border border-amber-700/30"
        />
        <div className="flex-1 min-w-0">
          <div className="text-xs text-amber-300 mb-1 flex items-center gap-1.5">
            <Coffee className="w-3.5 h-3.5" />
            {result.coffeeType}
          </div>
          <div className="text-xs text-gray-400">
            {new Date(result.timestamp).toLocaleString('ar-EG-u-nu-latn', {
              dateStyle: 'medium',
              timeStyle: 'short',
            })}
          </div>
        </div>
      </div>

      {/* Overall Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        className="glass-card glow-border p-6 sm:p-8 relative overflow-hidden"
      >
        <div className="absolute top-0 end-0 w-32 h-32 bg-amber-600/10 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl icon-grad-fenjan flex items-center justify-center">
              <Sun className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gold">القراءة العامة</h3>
          </div>
          <p className="text-gray-200 leading-loose text-base sm:text-lg whitespace-pre-wrap">
            {result.analysis}
          </p>
        </div>
      </motion.div>

      {/* Detected Symbols Grid */}
      {result.symbols.length > 0 && (
        <div>
          <div className="flex items-center gap-2 mb-4">
            <Tag className="w-5 h-5 text-amber-300" />
            <h3 className="text-lg font-bold text-gold">
              الرموز المكتشفة في فنجانك
            </h3>
            <Badge
              variant="outline"
              className="border-amber-500/40 text-amber-300"
            >
              {result.symbols.length}
            </Badge>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {result.symbols.map((sym, idx) => (
              <DetectedSymbolCard key={`${sym.name}-${idx}`} symbol={sym} />
            ))}
          </div>
        </div>
      )}

      {/* Future Outlook */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.1 }}
        className="glass-card p-6 sm:p-8 relative overflow-hidden border-amber-700/30"
      >
        <div className="absolute top-0 end-0 w-32 h-32 bg-orange-600/10 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-orange-500 to-amber-700 flex items-center justify-center">
              <Wind className="w-5 h-5 text-white" />
            </div>
            <h3 className="text-xl font-bold text-gold">ما يخبئه لك المستقبل</h3>
          </div>
          <p className="text-gray-200 leading-loose text-base sm:text-lg whitespace-pre-wrap">
            {result.future}
          </p>
        </div>
      </motion.div>

      {/* Advice */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.15 }}
        className="glass-card glow-border-gold p-6 sm:p-8 relative overflow-hidden"
      >
        <div className="absolute top-0 end-0 w-32 h-32 bg-yellow-500/10 rounded-full blur-3xl" />
        <div className="relative">
          <div className="flex items-center gap-3 mb-4">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-yellow-400 to-amber-600 flex items-center justify-center">
              <Lightbulb className="w-5 h-5 text-black" />
            </div>
            <h3 className="text-xl font-bold text-gold">نصيحة الروح</h3>
          </div>
          <p className="text-gray-200 leading-loose text-base sm:text-lg">
            {result.advice}
          </p>
        </div>
      </motion.div>

      {/* Disclaimer */}
      <div className="flex items-start gap-2 p-4 rounded-xl bg-purple-950/20 border border-purple-500/20 text-xs text-purple-200/80">
        <AlertCircle className="w-4 h-4 mt-0.5 shrink-0 text-purple-300" />
        <p>
          قراءة الفنجان ضمن منصة «صاحب المقام» هي للتأمل والترفيه الروحي فقط،
          وليست علماً يقينياً ولا بديلاً عن المشورة الشرعية أو النفسية أو الطبية.
          المستقبل بيد الله وحده، وهو أعلم بما في الصدور.
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// Read Tab (Tab 1)
// ============================================================================

function ReadTab() {
  const [imageDataUrl, setImageDataUrl] = useState('');
  const [coffeeType, setCoffeeType] = useState<CoffeeType>('قهوة عربية');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<CoffeeReadingResult | null>(null);
  const [saved, setSaved] = useState(false);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => { abortRef.current?.abort(); };
  }, []);

  const handleAnalyze = useCallback(async () => {
    if (!imageDataUrl) {
      toast.error('الرجاء رفع صورة فنجان أولاً');
      return;
    }

    setLoading(true);
    setResult(null);
    setSaved(false);

    const toastId = toast.loading('يقرأ القارئ فنجانك...');
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      const res = await fetch('/api/qiraatalfanjan/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: imageDataUrl,
          coffeeType,
        }),
        signal: controller.signal,
      });

      const data = await res.json();

      if (!res.ok) {
        const errMsg =
          (data && typeof data === 'object' && 'error' in data
            ? String((data as { error: unknown }).error)
            : 'تعذّرت قراءة الفنجان.') || 'تعذّرت قراءة الفنجان.';
        throw new Error(errMsg);
      }

      toast.success('اكتملت قراءة الفنجان', { id: toastId });

      setResult({
        analysis: String(data.analysis ?? ''),
        symbols: Array.isArray(data.symbols) ? data.symbols : [],
        future: String(data.future ?? ''),
        advice: String(data.advice ?? ''),
        imageDataUrl,
        coffeeType,
        timestamp: Date.now(),
      });
    } catch (err: unknown) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      const message =
        err instanceof Error ? err.message : 'حدث خطأ غير متوقع.';
      toast.error('فشلت القراءة', {
        id: toastId,
        description: message,
      });
    } finally {
      setLoading(false);
    }
  }, [imageDataUrl, coffeeType]);

  const handleSave = useCallback(() => {
    if (!result) return;
    saveHistoryItem(result);
    setSaved(true);
    toast.success('تم حفظ القراءة في سجل قراءاتك');
  }, [result]);

  const handleReset = useCallback(() => {
    setResult(null);
    setImageDataUrl('');
    setSaved(false);
  }, []);

  // Loading state
  if (loading) {
    return (
      <div className="glass-card p-6">
        <CoffeeLoading />
      </div>
    );
  }

  // Result state
  if (result) {
    return (
      <ResultsDisplay
        result={result}
        onReset={handleReset}
        onSave={handleSave}
        saved={saved}
      />
    );
  }

  // Initial state
  return (
    <div className="space-y-6" >
      <div className="glass-card p-5 sm:p-6 space-y-5">
        <UploadZone
          imageDataUrl={imageDataUrl}
          onImageSelect={setImageDataUrl}
          onImageClear={() => setImageDataUrl('')}
        />

        <CoffeeTypeSelector
          value={coffeeType}
          onChange={setCoffeeType}
          disabled={loading}
        />

        <Button
          onClick={handleAnalyze}
          disabled={!imageDataUrl || loading}
          className="w-full btn-gradient-gold text-base font-bold py-3 h-12 disabled:opacity-50 disabled:cursor-not-allowed"
        >
          <Coffee className="w-5 h-5 ms-2" />
          اقرأ الفنجان
        </Button>

        <p className="text-xs text-center text-gray-500 flex items-center justify-center gap-1.5">
          <AlertCircle className="w-3.5 h-3.5" />
          قراءة الفنجان للتأمل والترفيه الروحي فقط
        </p>
      </div>

      {/* Tips */}
      <div className="glass-card p-5 border-amber-700/20">
        <h3 className="text-sm font-bold text-amber-200 mb-3 flex items-center gap-2">
          <Lightbulb className="w-4 h-4" />
          نصائح لقراءة أوضح
        </h3>
        <ul className="space-y-2 text-sm text-gray-400">
          <li className="flex items-start gap-2">
            <span className="text-amber-400 mt-0.5">•</span>
            صوّر الفنجان من الأعلى مباشرة بعد قلبه على الصحن
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400 mt-0.5">•</span>
            تأكد من إضاءة جيدة تكشف تفاصيل البن المترسب
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400 mt-0.5">•</span>
            اجعل المقبض ظاهراً في الصورة ليعرف القارئ جهة الحاضر
          </li>
          <li className="flex items-start gap-2">
            <span className="text-amber-400 mt-0.5">•</span>
            انتظر دقيقة بعد قلب الفنجان قبل تصويره ليستقر البن
          </li>
        </ul>
      </div>
    </div>
  );
}

// ============================================================================
// Symbols Tab (Tab 2) - Browseable database
// ============================================================================

function SymbolsTab() {
  const [activeCategory, setActiveCategory] = useState<
    CoffeeSymbolCategory | 'all'
  >('all');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedSymbol, setSelectedSymbol] = useState<CoffeeSymbol | null>(
    null
  );

  const filtered = useMemo(() => {
    let list = COFFEE_SYMBOLS;
    if (activeCategory !== 'all') {
      list = getSymbolsByCategory(activeCategory);
    }
    if (searchQuery.trim()) {
      const q = searchQuery.trim().toLowerCase();
      list = list.filter(
        (s) =>
          s.name.toLowerCase().includes(q) ||
          s.generalMeaning.toLowerCase().includes(q) ||
          s.positiveMeaning.toLowerCase().includes(q) ||
          s.negativeMeaning.toLowerCase().includes(q)
      );
    }
    return list;
  }, [activeCategory, searchQuery]);

  return (
    <div className="space-y-5" >
      {/* Search */}
      <div className="glass-card p-4">
        <div className="relative">
          <Search className="absolute end-3 top-1/2 -translate-y-1/2 w-4 h-4 text-amber-400/70" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="ابحث عن رمز الفنجان..."
            className="w-full bg-white/5 border border-white/10 rounded-xl py-2.5 pe-10 ps-4 text-sm text-white placeholder:text-gray-500 focus:outline-none focus:border-amber-500/50 focus:ring-2 focus:ring-amber-500/20 transition-all"
          />
        </div>
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap items-center gap-2">
        <Filter className="w-4 h-4 text-amber-300/70" />
        <button
          onClick={() => setActiveCategory('all')}
          className={`tag-chip ${
            activeCategory === 'all'
              ? '!bg-amber-500/20 !border-amber-500/40 !text-amber-200'
              : ''
          }`}
        >
          الكل ({COFFEE_SYMBOLS.length})
        </button>
        {COFFEE_CATEGORIES.map((cat) => {
          const count = getSymbolsByCategory(cat.id).length;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`tag-chip ${
                isActive
                  ? '!bg-amber-500/20 !border-amber-500/40 !text-amber-200'
                  : ''
              }`}
              style={
                isActive
                  ? {
                      borderColor: `${cat.color}66`,
                      backgroundColor: `${cat.color}1a`,
                      color: cat.color,
                    }
                  : undefined
              }
            >
              <span>{cat.icon}</span>
              {cat.name} ({count})
            </button>
          );
        })}
      </div>

      {/* Symbols grid */}
      {filtered.length === 0 ? (
        <div className="glass-card p-10 text-center text-gray-400">
          <Search className="w-10 h-10 mx-auto mb-3 opacity-40" />
          <p>لا توجد رموز مطابقة لبحثك</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((sym) => {
            const meta = getCategoryMeta(sym.category);
            return (
              <motion.button
                key={sym.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                onClick={() => setSelectedSymbol(sym)}
                className="glass-card p-5 text-start transition-all hover:border-amber-500/30 hover:shadow-amber-900/10"
              >
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div className="flex items-center gap-2">
                    <span
                      className="w-9 h-9 rounded-xl flex items-center justify-center text-lg"
                      style={{
                        backgroundColor: `${meta?.color ?? '#8b5cf6'}22`,
                      }}
                    >
                      {meta?.icon ?? '🔮'}
                    </span>
                    <h4 className="text-base font-bold text-amber-100">
                      {sym.name}
                    </h4>
                  </div>
                </div>
                <p className="text-xs text-gray-400 leading-relaxed line-clamp-2 mb-3">
                  {sym.generalMeaning}
                </p>
                <div className="flex items-center justify-between text-[11px]">
                  <span
                    className="px-2 py-0.5 rounded-full border"
                    style={{
                      borderColor: `${meta?.color ?? '#8b5cf6'}55`,
                      color: meta?.color ?? '#8b5cf6',
                    }}
                  >
                    {meta?.name}
                  </span>
                  <span className="text-amber-300/70 flex items-center gap-1">
                    <Clock className="w-3 h-3" />
                    {sym.timeframe}
                  </span>
                </div>
              </motion.button>
            );
          })}
        </div>
      )}

      {/* Symbol detail dialog */}
      <Dialog
        open={!!selectedSymbol}
        onOpenChange={(open) => !open && setSelectedSymbol(null)}
      >
        <DialogContent className="max-w-2xl bg-[#0f0f1a] border-amber-700/30 text-white max-h-[90vh] overflow-x-hidden overflow-y-auto modal-scroll" dir="rtl">
          <DialogHeader>
            <div className="flex items-center gap-3 mb-2">
              {selectedSymbol && (
                <span
                  className="w-12 h-12 rounded-2xl flex items-center justify-center text-2xl"
                  style={{
                    backgroundColor: `${
                      getCategoryMeta(selectedSymbol.category)?.color ?? '#8b5cf6'
                    }22`,
                  }}
                >
                  {getCategoryMeta(selectedSymbol.category)?.icon ?? '🔮'}
                </span>
              )}
              <div>
                <DialogTitle className="text-2xl font-bold text-gold">
                  {selectedSymbol?.name}
                </DialogTitle>
                <DialogDescription className="text-amber-200/70">
                  {getCategoryMeta(selectedSymbol?.category ?? 'animals')?.name}
                </DialogDescription>
              </div>
            </div>
          </DialogHeader>

          {selectedSymbol && (
            <div className="space-y-4 mt-2 max-h-[60vh] overflow-y-auto ps-1">
              <div className="glass-card p-4 border-amber-500/20">
                <h4 className="text-sm font-bold text-amber-200 mb-2 flex items-center gap-1.5">
                  <Sun className="w-4 h-4" />
                  المعنى العام
                </h4>
                <p className="text-sm text-gray-200 leading-relaxed">
                  {selectedSymbol.generalMeaning}
                </p>
              </div>

              <div className="glass-card p-4 border-emerald-500/20">
                <h4 className="text-sm font-bold text-emerald-300 mb-2 flex items-center gap-1.5">
                  <ThumbsUp className="w-4 h-4" />
                  الدلالة الإيجابية
                </h4>
                <p className="text-sm text-gray-200 leading-relaxed">
                  {selectedSymbol.positiveMeaning}
                </p>
              </div>

              <div className="glass-card p-4 border-red-500/20">
                <h4 className="text-sm font-bold text-red-300 mb-2 flex items-center gap-1.5">
                  <ThumbsDown className="w-4 h-4" />
                  الدلالة السلبية
                </h4>
                <p className="text-sm text-gray-200 leading-relaxed">
                  {selectedSymbol.negativeMeaning}
                </p>
              </div>

              <div className="glass-card glow-border-gold p-4">
                <h4 className="text-sm font-bold text-gold mb-2 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4" />
                  نصيحة القارئ
                </h4>
                <p className="text-sm text-gray-200 leading-relaxed">
                  {selectedSymbol.advice}
                </p>
              </div>

              <div className="flex items-center gap-2 text-xs text-amber-300/80 px-1">
                <Clock className="w-3.5 h-3.5" />
                المدى الزمني للرؤية: {selectedSymbol.timeframe}
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ============================================================================
// Guide Tab (Tab 3) - Educational
// ============================================================================

interface GuideStep {
  number: number;
  title: string;
  description: string;
  icon: typeof Coffee;
}

const GUIDE_STEPS: GuideStep[] = [
  {
    number: 1,
    title: 'اشرب القهوة ببطء واتركها تستقر',
    description:
      'اشرب قهوتك بهدوء واستمتع بها، مع ترك ما يعادل رشفةٍ في قاع الفنجان. ركّز أثناء الشرب على سؤالٍ في خاطرك أو على أمرٍ تريد أن تعرف مآله. النية الصافية تفتح قلب الفنجان.',
    icon: Coffee,
  },
  {
    number: 2,
    title: 'غطّ الفنجان بالصحن واقلبه',
    description:
      'بعد الانتهاء من الشرب، ضع صحن الفنجان فوقه واقلبهما معاً بحركةٍ واحدةٍ سريعةٍ وثابتة. لا ترفع الفنجان عن الصحن قبل قلبه، فهذه الخطوة هي التي تُحدّد شكل الرموز.',
    icon: RefreshCw,
  },
  {
    number: 3,
    title: 'انتظر دقيقة ثم ارفع الفنجان',
    description:
      'اترك الفنجان مقلوباً على الصحن نحو دقيقةٍ كاملة حتى يستقر البن وينزل على الجدران. ثم ارفعه بحركةٍ هادئةٍ عمودية دون اهتزاز حتى لا تشوّش الرموز المتشكّلة.',
    icon: Clock,
  },
  {
    number: 4,
    title: 'صوّر الفنجان من الأعلى',
    description:
      'بعد رفع الفنجان، ضعه على سطحٍ مستوٍ وصوّره من الأعلى مباشرةً بحيث يكون المقبض في يمين الصورة. تأكد من إضاءةٍ جيدةٍ تكشف تفاصيل البن دون عكس الضوء.',
    icon: Camera,
  },
  {
    number: 5,
    title: 'ارفع الصورة للحصول على القراءة',
    description:
      'عُد إلى تبويب «اقرأ فنجانك» في الأعلى، ارفع الصورة، اختر نوع القهوة، واضغط زر «اقرأ الفنجان». سيتأمل القارئ الرموز في مواضعها ويعطيك تأويلاً يجمع بين التراث العربي والتركي.',
    icon: Upload,
  },
];

function GuideTab() {
  const isRtl = useIsRtl();
  return (
    <div className="space-y-5" >
      <div className="glass-card glow-border p-6 sm:p-8 text-center">
        <div className="w-14 h-14 mx-auto mb-3 rounded-2xl icon-grad-fenjan flex items-center justify-center">
          <Coffee className="w-7 h-7 text-white" />
        </div>
        <h3 className="text-xl font-bold text-gold mb-2">
          كيف تُقرأ فنجان القهوة؟
        </h3>
        <p className="text-sm text-gray-400 max-w-xl mx-auto leading-relaxed">
          قراءة الفنجان طقسٌ روحيٌّ عريق في الثقافة العربية والتركية العثمانية،
          تجمع بين تأمل الأشكال المتشكلة من ترسبات البن وبين الحدس والبصيرة.
          اتبع الخطوات الخمس التالية لتحصل على قراءةٍ صادقة.
        </p>
      </div>

      {/* Steps */}
      <div className="space-y-4">
        {GUIDE_STEPS.map((step, idx) => (
          <motion.div
            key={step.number}
            initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: idx * 0.08 }}
            className="glass-card p-5 sm:p-6 relative overflow-hidden"
          >
            {/* Number badge */}
            <div className="absolute top-0 end-0 w-20 h-20 -mt-6 -me-6 rounded-full bg-amber-700/10 blur-2xl" />

            <div className="flex items-start gap-4 relative">
              <div className="shrink-0 w-12 h-12 rounded-2xl bg-gradient-to-br from-amber-600 to-orange-800 flex items-center justify-center text-white font-bold text-lg shadow-lg">
                {step.number}
              </div>
              <div className="flex-1">
                <div className="flex items-center gap-2 mb-2">
                  <step.icon className="w-4 h-4 text-amber-300" />
                  <h4 className="text-base font-bold text-amber-100">
                    {step.title}
                  </h4>
                </div>
                <p className="text-sm text-gray-300 leading-relaxed">
                  {step.description}
                </p>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Map of the cup zones */}
      <div className="glass-card p-6 sm:p-8">
        <h3 className="text-lg font-bold text-gold mb-4 flex items-center gap-2">
          <Sun className="w-5 h-5" />
          خريطة مواضع الفنجان
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 items-center">
          <div className="relative aspect-square max-w-xs mx-auto">
            <svg
              viewBox="0 0 200 200"
              className="w-full h-full"
              style={{ filter: 'drop-shadow(0 0 20px rgba(180, 83, 9, 0.3))' }}
            >
              {/* Saucer */}
              <ellipse cx="100" cy="180" rx="80" ry="8" fill="#3f1d0a" opacity="0.6" />
              {/* Cup body */}
              <path
                d="M 40 80 Q 40 160 100 170 Q 160 160 160 80 Z"
                fill="url(#guideCupGradient)"
                stroke="#92400e"
                strokeWidth="2"
              />
              {/* Coffee surface */}
              <ellipse cx="100" cy="80" rx="60" ry="10" fill="#1a0a05" />
              {/* Handle */}
              <path
                d="M 160 90 Q 185 90 185 120 Q 185 140 160 135"
                fill="none"
                stroke="#92400e"
                strokeWidth="6"
                strokeLinecap="round"
              />
              {/* Zones labels */}
              <text x="100" y="105" textAnchor="middle" fill="#f0c040" fontSize="9" fontWeight="bold">المستقبل القريب</text>
              <text x="100" y="135" textAnchor="middle" fill="#a78bfa" fontSize="9" fontWeight="bold">المستقبل البعيد</text>
              <text x="100" y="160" textAnchor="middle" fill="#ec4899" fontSize="9" fontWeight="bold">الخاتمة</text>
              <text x="190" y="115" textAnchor="middle" fill="#10b981" fontSize="8" fontWeight="bold" transform="rotate(90 190 115)">الحاضر</text>
              <defs>
                <linearGradient id="guideCupGradient" x1="0%" y1="0%" x2="0%" y2="100%">
                  <stop offset="0%" stopColor="#b45309" stopOpacity="0.8" />
                  <stop offset="100%" stopColor="#451a03" stopOpacity="0.9" />
                </linearGradient>
              </defs>
            </svg>
          </div>
          <div className="space-y-2 text-sm">
            <div className="flex items-start gap-2">
              <span className="w-3 h-3 rounded-full bg-[#10b981] mt-1.5 shrink-0" />
              <div>
                <span className="font-bold text-emerald-300">المقبض:</span>{' '}
                <span className="text-gray-300">الحاضر وصاحب الفنجان</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-3 h-3 rounded-full bg-[#f0c040] mt-1.5 shrink-0" />
              <div>
                <span className="font-bold text-amber-300">الجدار العلوي:</span>{' '}
                <span className="text-gray-300">المستقبل القريب (أيام)</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-3 h-3 rounded-full bg-[#a78bfa] mt-1.5 shrink-0" />
              <div>
                <span className="font-bold text-purple-300">الجدار الأوسط:</span>{' '}
                <span className="text-gray-300">المستقبل البعيد (شهور)</span>
              </div>
            </div>
            <div className="flex items-start gap-2">
              <span className="w-3 h-3 rounded-full bg-[#ec4899] mt-1.5 shrink-0" />
              <div>
                <span className="font-bold text-pink-300">القاعدة:</span>{' '}
                <span className="text-gray-300">الخاتمة ونهاية الأمر</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Cultural note */}
      <div className="glass-card p-5 border-amber-700/20">
        <h3 className="text-sm font-bold text-amber-200 mb-2 flex items-center gap-2">
          <BookOpen className="w-4 h-4" />
          من تاريخ قراءة الفنجان
        </h3>
        <p className="text-sm text-gray-400 leading-relaxed">
          انتشرت قراءة الفنجان في القصور العثمانية منذ القرن السادس عشر، ومنها
          انتقلت إلى بلاد الشام ومصر والعراق. تجمع هذه الممارسة بين الفن الشعبي
          والبصيرة الروحية، وتُعدّ ضرباً من ضروب التأمل في علامات الأشياء. في
          الثقافة العربية الشعبية ارتبطت بالنساء القارئات في الأفراح والمناسبات،
          وكانت تُعدّ ضرباً من الأنس والتسلية الروحية.
        </p>
      </div>
    </div>
  );
}

// ============================================================================
// History Tab (Tab 4)
// ============================================================================

function HistoryTab() {
  const items = useSyncExternalStore(
    subscribeHistory,
    getHistorySnapshot,
    getServerHistorySnapshot
  );
  const [selected, setSelected] = useState<CoffeeReadingResult | null>(null);

  const handleDelete = (timestamp: number, e: React.MouseEvent) => {
    e.stopPropagation();
    deleteHistoryItem(timestamp);
    toast.success('تم حذف القراءة');
    if (selected?.timestamp === timestamp) setSelected(null);
  };

  const handleClearAll = () => {
    if (items.length === 0) return;
    if (clearHistory()) {
      toast.success('تم مسح كل القراءات');
      setSelected(null);
    }
  };

  if (items.length === 0) {
    return (
      <div className="glass-card p-12 text-center" >
        <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-amber-700/10 flex items-center justify-center">
          <History className="w-8 h-8 text-amber-400/70" />
        </div>
        <h3 className="text-lg font-bold text-amber-100 mb-2">
          لا توجد قراءات محفوظة
        </h3>
        <p className="text-sm text-gray-400 max-w-md mx-auto">
          بعد قراءة فنجانك، اضغط «احفظ القراءة» لتظهر هنا. يمكنك العودة لقراءاتك
          السابقة في أي وقت لتأملها أو مقارنتها.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4" >
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 text-amber-200">
          <History className="w-5 h-5" />
          <span className="text-sm">
            لديك {items.length} قراءة {items.length === 1 ? 'محفوظة' : 'محفوظات'}
          </span>
        </div>
        <Button
          onClick={handleClearAll}
          variant="outline"
          size="sm"
          className="border-red-500/30 text-red-300 hover:bg-red-500/10"
        >
          <Trash2 className="w-4 h-4 ms-1" />
          مسح الكل
        </Button>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {items.map((item) => (
          <motion.div
            key={item.timestamp}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            onClick={() => setSelected(item)}
            className="glass-card p-4 cursor-pointer hover:border-amber-500/30 transition-all"
          >
            <div className="flex items-start gap-3">
              <img
                src={item.imageDataUrl.startsWith('data:image/') ? item.imageDataUrl : ''}
                alt="فنجان"
                className="w-16 h-16 rounded-xl object-cover border border-amber-700/30 shrink-0"
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <Coffee className="w-3.5 h-3.5 text-amber-300 shrink-0" />
                  <span className="text-xs text-amber-200 truncate">
                    {item.coffeeType}
                  </span>
                </div>
                <div className="text-xs text-gray-500 mb-2">
                  {new Date(item.timestamp).toLocaleString('ar-EG-u-nu-latn', {
                    dateStyle: 'medium',
                    timeStyle: 'short',
                  })}
                </div>
                <p className="text-xs text-gray-400 line-clamp-2 leading-relaxed">
                  {item.analysis}
                </p>
                {item.symbols.length > 0 && (
                  <div className="flex flex-wrap gap-1 mt-2">
                    {item.symbols.slice(0, 3).map((s, i) => {
                      const meta = getSentimentMeta(s.sentiment);
                      return (
                        <span
                          key={i}
                          className="text-[10px] px-1.5 py-0.5 rounded-full border"
                          style={{
                            borderColor: `${meta.accent}55`,
                            color: meta.accent,
                          }}
                        >
                          {s.name}
                        </span>
                      );
                    })}
                    {item.symbols.length > 3 && (
                      <span className="text-[10px] text-gray-500">
                        +{item.symbols.length - 3}
                      </span>
                    )}
                  </div>
                )}
              </div>
              <button
                onClick={(e) => handleDelete(item.timestamp, e)}
                className="shrink-0 w-8 h-8 rounded-lg bg-red-500/10 hover:bg-red-500/20 border border-red-500/30 flex items-center justify-center text-red-300 transition-colors"
                aria-label="حذف"
              >
                <Trash2 className="w-3.5 h-3.5" />
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* History detail dialog */}
      <Dialog
        open={!!selected}
        onOpenChange={(open) => !open && setSelected(null)}
      >
        <DialogContent className="max-w-3xl bg-[#0f0f1a] border-amber-700/30 text-white max-h-[90vh] overflow-x-hidden overflow-y-auto modal-scroll" dir="rtl">
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-gold flex items-center gap-2">
              <Coffee className="w-5 h-5" />
              قراءة محفوظة
            </DialogTitle>
            <DialogDescription className="text-amber-200/70">
              {selected &&
                new Date(selected.timestamp).toLocaleString('ar-EG-u-nu-latn', {
                  dateStyle: 'full',
                  timeStyle: 'short',
                })}
              {selected ? ` - ${selected.coffeeType}` : ''}
            </DialogDescription>
          </DialogHeader>

          {selected && (
            <div className="space-y-4 mt-2">
              {selected.imageDataUrl && selected.imageDataUrl.startsWith('data:image/') && (
                <img
                  src={selected.imageDataUrl}
                  alt="فنجان"
                  className="w-full max-h-72 object-contain rounded-2xl border border-amber-700/30 bg-black/30"
                />
              )}

              <div className="glass-card glow-border p-5">
                <h4 className="text-sm font-bold text-amber-200 mb-2 flex items-center gap-1.5">
                  <Sun className="w-4 h-4" />
                  القراءة العامة
                </h4>
                <p className="text-sm text-gray-200 leading-loose whitespace-pre-wrap">
                  {selected.analysis}
                </p>
              </div>

              {selected.symbols.length > 0 && (
                <div>
                  <h4 className="text-sm font-bold text-amber-200 mb-3 flex items-center gap-1.5">
                    <Tag className="w-4 h-4" />
                    الرموز المكتشفة
                  </h4>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {selected.symbols.map((sym, i) => (
                      <DetectedSymbolCard key={i} symbol={sym} />
                    ))}
                  </div>
                </div>
              )}

              <div className="glass-card p-5 border-orange-700/30">
                <h4 className="text-sm font-bold text-amber-200 mb-2 flex items-center gap-1.5">
                  <Wind className="w-4 h-4" />
                  المستقبل
                </h4>
                <p className="text-sm text-gray-200 leading-loose whitespace-pre-wrap">
                  {selected.future}
                </p>
              </div>

              <div className="glass-card glow-border-gold p-5">
                <h4 className="text-sm font-bold text-gold mb-2 flex items-center gap-1.5">
                  <Lightbulb className="w-4 h-4" />
                  نصيحة الروح
                </h4>
                <p className="text-sm text-gray-200 leading-loose">
                  {selected.advice}
                </p>
              </div>
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ============================================================================
// Main Section Component
// ============================================================================

export function QiraatAlfanjanSection() {
  const section = getSection('qiraatalfanjan');
  const [activeTab, setActiveTab] = useState('read');
  const historyItems = useSyncExternalStore(
    subscribeHistory,
    getHistorySnapshot,
    getServerHistorySnapshot
  );
  const historyCount = historyItems.length;

  if (!section) return null;

  return (
    <div className="min-h-screen relative" >
      {/* Ambient glow */}
      <div
        className="absolute top-20 end-1/4 w-96 h-96 rounded-full pointer-events-none -z-10"
        style={{
          background:
            'radial-gradient(circle, rgba(180, 83, 9, 0.08) 0%, transparent 70%)',
        }}
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SectionHeader section={section}>
          {historyCount > 0 && (
            <div className="flex justify-center mt-4">
              <Button
                onClick={() => setActiveTab('history')}
                variant="outline"
                className="border-amber-500/30 text-amber-300 hover:bg-amber-500/10 hover:text-amber-200"
              >
                <History className="w-4 h-4 ms-2" />
                سجل القراءات ({historyCount})
              </Button>
            </div>
          )}
        </SectionHeader>

        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full"
          dir="rtl"
        >
          <TabsList className="bg-white/5 border border-white/10 p-1.5 h-auto grid grid-cols-2 sm:grid-cols-4 w-full max-w-3xl mx-auto mb-8 gap-1">
            <TabsTrigger
              value="read"
              className="data-[state=active]:bg-amber-600/30 data-[state=active]:text-amber-200 text-gray-400 py-2.5 rounded-lg flex items-center gap-1.5"
            >
              <Coffee className="w-4 h-4" />
              <span className="text-xs sm:text-sm">اقرأ فنجانك</span>
            </TabsTrigger>
            <TabsTrigger
              value="symbols"
              className="data-[state=active]:bg-amber-600/30 data-[state=active]:text-amber-200 text-gray-400 py-2.5 rounded-lg flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4" />
              <span className="text-xs sm:text-sm">رموز الفنجان</span>
            </TabsTrigger>
            <TabsTrigger
              value="guide"
              className="data-[state=active]:bg-amber-600/30 data-[state=active]:text-amber-200 text-gray-400 py-2.5 rounded-lg flex items-center gap-1.5"
            >
              <HelpCircle className="w-4 h-4" />
              <span className="text-xs sm:text-sm">كيف تقرأ الفنجان</span>
            </TabsTrigger>
            <TabsTrigger
              value="history"
              className="data-[state=active]:bg-amber-600/30 data-[state=active]:text-amber-200 text-gray-400 py-2.5 rounded-lg flex items-center gap-1.5"
            >
              <History className="w-4 h-4" />
              <span className="text-xs sm:text-sm">سجل القراءات</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent
            value="read"
            className="mt-0 focus-visible:outline-none"
          >
            <ReadTab />
          </TabsContent>

          <TabsContent
            value="symbols"
            className="mt-0 focus-visible:outline-none"
          >
            <SymbolsTab />
          </TabsContent>

          <TabsContent
            value="guide"
            className="mt-0 focus-visible:outline-none"
          >
            <GuideTab />
          </TabsContent>

          <TabsContent
            value="history"
            className="mt-0 focus-visible:outline-none"
          >
            <HistoryTab />
          </TabsContent>
        </Tabs>
      </div>
    </div>
  );
}

