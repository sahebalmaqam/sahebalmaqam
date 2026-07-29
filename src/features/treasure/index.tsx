'use client';

import * as React from 'react';
import { useCallback, useEffect, useMemo, useRef, useState, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { toast } from 'sonner';
import {
  MapPin,
  Upload,
  Image as ImageIcon,
  X,
  Compass,
  Search,
  BookOpen,
  ShieldAlert,
  History,
  Trash2,
  Eye,
  Sun,
  Navigation,
  AlertTriangle,
  ScrollText,
  Landmark,
  KeyRound,
  Loader2,
  FileWarning,
  ChevronLeft,
  Info,
} from 'lucide-react';

import { SectionHeader } from '@/shared/ui/section-header';
import { getSection } from '@/shared/lib/sections-data';
import { Tabs, TabsList, TabsTrigger, TabsContent } from '@/shared/ui/tabs';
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

import {
  TREASURE_SYMBOLS,
  TREASURE_CATEGORIES,
  LEGAL_WARNINGS,
  LEGAL_WARNING_BANNER,
  searchTreasureSymbols,
  getCategoryColor,
  getCategoryIcon,
  type TreasureSymbol,
  type TreasureCategory,
} from '@/shared/lib/data/treasure-symbols';
import { ShareButton } from '@/shared/ui/share-button';
import { resizeDataUrl } from '@/shared/lib/image-utils';

// ============ Types ============

interface DetectedSymbol {
  name: string;
  category: string;
  meaning: string;
  direction: string;
}

interface AnalysisResult {
  analysis: string;
  symbols: DetectedSymbol[];
  recommendations: string[];
  legalWarning: string;
  imageDataUrl: string;
  location: string;
  timestamp: number;
}

// ============ Constants ============

const HISTORY_KEY = 'treasure-analyses-v1';
const MAX_HISTORY = 12;
const HISTORY_EVENT = 'treasure-history-changed';
const MAX_FILE_SIZE = 10 * 1024 * 1024; // 10 MB
const ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/jpg'];
const RESIZE_MAX_DIM = 1024;

// resizeDataUrl imported from shared/lib/image-utils

// ============ localStorage history store ============

let cachedHistory: AnalysisResult[] = [];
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

function getHistorySnapshot(): AnalysisResult[] {
  if (typeof window === 'undefined') return cachedHistory;
  try {
    const stored = window.localStorage.getItem(HISTORY_KEY) ?? '';
    if (stored === cachedHistoryRaw) return cachedHistory;
    cachedHistoryRaw = stored;
    cachedHistory = stored ? (JSON.parse(stored) as AnalysisResult[]) : [];
    return cachedHistory;
  } catch {
    cachedHistory = [];
    cachedHistoryRaw = '';
    return cachedHistory;
  }
}

function getServerHistorySnapshot(): AnalysisResult[] {
  return cachedHistory;
}

function notifyHistoryChanged() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(HISTORY_EVENT));
  }
}

function saveAnalysis(item: AnalysisResult) {
  try {
    const stored = window.localStorage.getItem(HISTORY_KEY);
    const history: AnalysisResult[] = stored ? JSON.parse(stored) : [];
    const newHistory = [item, ...history].slice(0, MAX_HISTORY);
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    notifyHistoryChanged();
  } catch {
    // localStorage may be full (large image data) - try removing images
    try {
      const stored = window.localStorage.getItem(HISTORY_KEY);
      const history: AnalysisResult[] = stored ? JSON.parse(stored) : [];
      const strippedItem: AnalysisResult = {
        ...item,
        imageDataUrl: '',
      };
      const strippedHistory = history
        .slice(0, MAX_HISTORY - 1)
        .map((h) => ({ ...h, imageDataUrl: '' }));
      const newHistory = [strippedItem, ...strippedHistory].slice(
        0,
        MAX_HISTORY
      );
      window.localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
      notifyHistoryChanged();
    } catch {
      // give up silently
    }
  }
}

function deleteAnalysis(timestamp: number) {
  try {
    const stored = window.localStorage.getItem(HISTORY_KEY);
    const history: AnalysisResult[] = stored ? JSON.parse(stored) : [];
    const newHistory = history.filter((i) => i.timestamp !== timestamp);
    window.localStorage.setItem(HISTORY_KEY, JSON.stringify(newHistory));
    notifyHistoryChanged();
  } catch {
    // ignore
  }
}

function clearAllAnalyses() {
  try {
    window.localStorage.removeItem(HISTORY_KEY);
    notifyHistoryChanged();
    return true;
  } catch {
    return false;
  }
}

// ============ Compass Loading Animation ============

function CompassLoading() {
  return (
    <div className="flex flex-col items-center justify-center py-16">
      <div className="relative w-36 h-36 mb-6">
        {/* Glow */}
        <div className="absolute inset-0 rounded-full bg-amber-500/30 blur-3xl animate-pulse" />
        {/* Compass outer ring */}
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 8, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-0 rounded-full border-4 border-amber-500/30 border-t-amber-400"
        />
        {/* Compass inner */}
        <motion.div
          animate={{ rotate: -360 }}
          transition={{ duration: 12, repeat: Infinity, ease: 'linear' }}
          className="absolute inset-3 rounded-full bg-gradient-to-br from-yellow-600/40 via-amber-700/40 to-orange-900/40 border border-amber-500/40 flex items-center justify-center"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{
              duration: 3,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
          >
            <Compass className="w-14 h-14 text-amber-300" />
          </motion.div>
        </motion.div>
        {/* Orbiting dots */}
        {[0, 1, 2, 3].map((i) => (
          <motion.div
            key={i}
            className="absolute top-1/2 start-1/2 w-2 h-2"
            style={{ marginTop: -4, marginInlineStart: -4 }}
            animate={{ rotate: 360 }}
            transition={{
              duration: 5 + i * 0.8,
              repeat: Infinity,
              ease: 'linear',
            }}
          >
            <div
              className="w-2 h-2 rounded-full bg-amber-400"
              style={{
                transform: `translateX(${(70 + i * 6)}px)`,
                boxShadow: '0 0 10px rgba(251, 191, 36, 0.9)',
              }}
            />
          </motion.div>
        ))}
      </div>
      <motion.p
        animate={{ opacity: [0.5, 1, 0.5] }}
        transition={{ duration: 1.5, repeat: Infinity }}
        className="text-amber-300 font-semibold text-lg mb-2"
      >
        البوصلة تستقر على الإشارة...
      </motion.p>
      <p className="text-gray-500 text-sm">
        يتأمل المحلل رموز الصورة وقد يستغرق ذلك بعض الوقت
      </p>
    </div>
  );
}

// ============ Legal Warning Banner ============

function LegalBanner({ text }: { text: string }) {
  return (
    <motion.div
      initial={{ opacity: 0, y: -8 }}
      animate={{ opacity: 1, y: 0 }}
      className="relative overflow-hidden rounded-2xl border-2 border-red-500/50 bg-gradient-to-l rtl:bg-gradient-to-r from-red-950/40 via-red-900/20 to-amber-900/20 p-4 sm:p-5"
      dir="rtl"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(239,68,68,0.15),transparent_60%)] rtl:bg-[radial-gradient(circle_at_top_left,rgba(239,68,68,0.15),transparent_60%)] pointer-events-none" />
      <div className="relative flex items-start gap-3">
        <div className="shrink-0 w-10 h-10 rounded-xl bg-red-500/20 border border-red-500/40 flex items-center justify-center">
          <ShieldAlert className="w-5 h-5 text-red-300" />
        </div>
        <div className="flex-1">
          <h4 className="font-bold text-red-200 mb-1 flex items-center gap-2">
            <FileWarning className="w-4 h-4" />
            تنبيه قانوني هام
          </h4>
          <p className="text-sm text-red-100/90 leading-relaxed">{text}</p>
        </div>
      </div>
    </motion.div>
  );
}

// ============ Symbol Card (Database) ============

function SymbolCard({
  symbol,
  onClick,
}: {
  symbol: TreasureSymbol;
  onClick: () => void;
}) {
  const color = getCategoryColor(symbol.category);
  const icon = getCategoryIcon(symbol.category);
  return (
    <motion.button
      initial={{ opacity: 0, scale: 0.92 }}
      animate={{ opacity: 1, scale: 1 }}
      whileHover={{ y: -6 }}
      transition={{ duration: 0.3 }}
      onClick={onClick}
      className="glass-card p-5 text-start relative overflow-hidden group cursor-pointer w-full"
      
    >
      <div
        className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-25 blur-2xl transition-opacity duration-500"
        style={{
          background: `radial-gradient(circle at center, ${color}, transparent 70%)`,
        }}
      />
      <div className="flex items-start justify-between gap-3 mb-3">
        <div
          className="w-12 h-12 rounded-xl flex items-center justify-center text-2xl shadow-lg"
          style={{
            background: `linear-gradient(135deg, ${color}33, ${color}66)`,
            border: `1px solid ${color}55`,
          }}
        >
          {icon}
        </div>
        <Badge
          variant="outline"
          className="border-white/10 text-gray-400 text-[10px]"
          style={{ color }}
        >
          {symbol.category}
        </Badge>
      </div>
      <h3 className="text-lg font-bold text-gold mb-2 group-hover:text-amber-300 transition-colors">
        {symbol.name}
      </h3>
      <p className="text-xs text-gray-400 leading-relaxed line-clamp-3">
        {symbol.description}
      </p>
      {symbol.direction && symbol.direction !== '—' && (
        <div className="mt-3 flex items-center gap-1.5 text-amber-300 text-[11px]">
          <Navigation className="w-3 h-3" />
          <span>الاتجاه: {symbol.direction}</span>
        </div>
      )}
      <div className="mt-3 flex items-center gap-1 text-amber-300/80 text-xs">
        <Eye className="w-3 h-3" />
        <span>اضغط للتفاصيل الكاملة</span>
      </div>
    </motion.button>
  );
}

// ============ Symbol Detail Modal ============

function SymbolDetailModal({
  symbol,
  open,
  onOpenChange,
}: {
  symbol: TreasureSymbol | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}) {
  if (!symbol) return null;
  const color = getCategoryColor(symbol.category);
  const icon = getCategoryIcon(symbol.category);
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="bg-[#0f0f1a] border border-amber-500/30 text-white max-w-2xl max-h-[85vh] overflow-x-hidden overflow-y-auto modal-scroll"
        dir="rtl"
      >
        <DialogHeader>
          <div className="flex items-center gap-3 mb-2">
            <div
              className="w-14 h-14 rounded-2xl flex items-center justify-center text-2xl shadow-lg"
              style={{
                background: `linear-gradient(135deg, ${color}33, ${color}66)`,
                border: `1px solid ${color}66`,
              }}
            >
              {icon}
            </div>
            <div>
              <DialogTitle className="text-2xl font-bold text-gold">
                {symbol.name}
              </DialogTitle>
              <DialogDescription className="text-sm mt-1">
                <Badge
                  variant="outline"
                  className="border-amber-500/40 text-amber-300"
                >
                  {symbol.category}
                </Badge>
              </DialogDescription>
            </div>
          </div>
        </DialogHeader>

        <div className="space-y-4">
          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2 text-gold font-bold">
              <Sun className="w-4 h-4" />
              الوصف الفيزيائي
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {symbol.description}
            </p>
          </div>

          <div className="glass-card glow-border-gold p-4">
            <div className="flex items-center gap-2 mb-2 text-amber-300 font-bold">
              <KeyRound className="w-4 h-4" />
              الدلالة والمعنى
            </div>
            <p className="text-gray-200 text-sm leading-relaxed">
              {symbol.meaning}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div className="glass-card p-4 border-e-2 border-amber-500/40">
              <div className="flex items-center gap-2 mb-2 text-amber-300 font-bold">
                <Navigation className="w-4 h-4" />
                الاتجاه
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                {symbol.direction}
              </p>
            </div>
            <div className="glass-card p-4 border-e-2 border-emerald-500/40">
              <div className="flex items-center gap-2 mb-2 text-emerald-400 font-bold">
                <Compass className="w-4 h-4" />
                المسافة التقديرية
              </div>
              <p className="text-gray-300 text-sm leading-relaxed">
                {symbol.distance}
              </p>
            </div>
          </div>

          <div className="glass-card p-4 border-e-2 border-purple-500/40">
            <div className="flex items-center gap-2 mb-2 text-purple-300 font-bold">
              <Landmark className="w-4 h-4" />
              السياق التاريخي
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {symbol.historicalContext}
            </p>
          </div>

          <div className="glass-card p-4">
            <div className="flex items-center gap-2 mb-2 text-gold font-bold">
              <BookOpen className="w-4 h-4" />
              التفسير التفصيلي
            </div>
            <p className="text-gray-300 text-sm leading-relaxed">
              {symbol.interpretation}
            </p>
          </div>

          <div className="rounded-xl border-2 border-red-500/40 bg-red-950/20 p-4">
            <div className="flex items-center gap-2 mb-2 text-red-300 font-bold">
              <ShieldAlert className="w-4 h-4" />
              تحذير
            </div>
            <p className="text-red-100/90 text-sm leading-relaxed">
              {symbol.caution}
            </p>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}

// ============ Tab 1: Analyze ============

function AnalyzeTab() {
  const [imageDataUrl, setImageDataUrl] = useState<string>('');
  const [location, setLocation] = useState<string>('');
  const [loading, setLoading] = useState(false);
  const [result, setResult] = useState<AnalysisResult | null>(null);
  const [dragOver, setDragOver] = useState(false);
  const fileInputRef = React.useRef<HTMLInputElement>(null);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    return () => {
      abortRef.current?.abort();
    };
  }, []);

  const handleFile = useCallback((file: File) => {
    if (!ACCEPTED_TYPES.includes(file.type)) {
      toast.error('صيغة الصورة غير مدعومة. استخدم JPEG أو PNG.');
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      toast.error('حجم الصورة كبير جداً. الحد الأقصى 10 ميغابايت.');
      return;
    }
    const reader = new FileReader();
    reader.onload = async () => {
      const url = reader.result;
      if (typeof url === 'string') {
        const resized = await resizeDataUrl(url, RESIZE_MAX_DIM);
        setImageDataUrl(resized);
        setResult(null);
      }
    };
    reader.onerror = () => toast.error('تعذر قراءة الصورة.');
    reader.readAsDataURL(file);
  }, []);

  const handleFileInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
    e.target.value = '';
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  const handleAnalyze = useCallback(async () => {
    if (!imageDataUrl) {
      toast.error('الرجاء رفع صورة للإشارة أو الموقع أولاً.');
      return;
    }
    setLoading(true);
    setResult(null);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;
    try {
      const res = await fetch('/api/treasure/analyze', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          image: imageDataUrl,
          location: location.trim(),
        }),
        signal: controller.signal,
      });
      const data = await res.json();
      if (!res.ok) {
        const msg = data?.error ?? 'فشل التحليل. حاول مرة أخرى.';
        toast.error(msg);
        return;
      }
      const finalResult: AnalysisResult = {
        analysis: data.analysis ?? '',
        symbols: Array.isArray(data.symbols) ? data.symbols : [],
        recommendations: Array.isArray(data.recommendations)
          ? data.recommendations
          : [],
        legalWarning: data.legalWarning ?? LEGAL_WARNING_BANNER,
        imageDataUrl,
        location: location.trim(),
        timestamp: Date.now(),
      };
      setResult(finalResult);
      saveAnalysis(finalResult);
      toast.success('تم تحليل الإشارة بنجاح');
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      const msg = err instanceof Error ? err.message : 'خطأ غير متوقع';
      toast.error(`حدث خطأ: ${msg}`);
    } finally {
      setLoading(false);
    }
  }, [imageDataUrl, location]);

  const handleClear = () => {
    setImageDataUrl('');
    setLocation('');
    setResult(null);
  };

  // Build a shareable summary of the treasure sign analysis
  const shareText = useMemo(() => {
    if (!result) return '';
    const parts: string[] = [result.analysis];
    if (result.symbols.length > 0) {
      parts.push(
        'الإشارات المكتشفة:\n' +
          result.symbols
            .map((s) => `• ${s.name}${s.meaning ? `: ${s.meaning}` : ''}`)
            .join('\n')
      );
    }
    if (result.recommendations.length > 0) {
      parts.push('توصيات:\n' + result.recommendations.map((r) => `• ${r}`).join('\n'));
    }
    return parts.filter(Boolean).join('\n\n');
  }, [result]);

  return (
    <div className="space-y-6" >
      {/* Persistent legal banner */}
      <LegalBanner text={LEGAL_WARNING_BANNER} />

      {/* Upload zone */}
      <div className="glass-card glow-border-gold p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-4">
          <div className="w-11 h-11 rounded-xl icon-grad-treasure flex items-center justify-center shadow-lg">
            <MapPin className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gold">ارفع صورة الإشارة أو الموقع</h3>
            <p className="text-sm text-gray-400">
              صورة واضحة لإشارة منحوتة أو تكوين صخري أو علامة أرضية يحتمل أن تكون
              إشارة كنز.
            </p>
          </div>
        </div>

        {!imageDataUrl ? (
          <div
            onDragOver={(e) => {
              e.preventDefault();
              setDragOver(true);
            }}
            onDragLeave={() => setDragOver(false)}
            onDrop={handleDrop}
            onClick={() => fileInputRef.current?.click()}
            role="button"
            tabIndex={0}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                fileInputRef.current?.click();
              }
            }}
            className={`relative cursor-pointer rounded-2xl border-2 border-dashed transition-all p-8 sm:p-12 text-center ${
              dragOver
                ? 'border-amber-400 bg-amber-500/10'
                : 'border-amber-500/30 hover:border-amber-400/60 hover:bg-amber-500/5'
            }`}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/jpeg,image/png,image/jpg"
              onChange={handleFileInputChange}
              className="hidden"
            />
            <motion.div
              animate={{ y: [0, -8, 0] }}
              transition={{ duration: 2.5, repeat: Infinity }}
              className="w-16 h-16 rounded-2xl bg-gradient-to-br from-amber-500/20 to-orange-600/20 border border-amber-500/40 flex items-center justify-center mx-auto mb-4"
            >
              <Upload className="w-8 h-8 text-amber-300" />
            </motion.div>
            <p className="text-base font-semibold text-gold mb-1">
              اسحب الصورة هنا أو اضغط للاختيار
            </p>
            <p className="text-xs text-gray-500">
              JPEG أو PNG · الحد الأقصى 10 ميغابايت
            </p>
          </div>
        ) : (
          <div className="relative rounded-2xl overflow-hidden border border-amber-500/30 bg-black/40">
            {/* image preview */}
            <img
              src={imageDataUrl}
              alt="الإشارة المرفوعة"
              className="w-full max-h-[400px] object-contain"
            />
            <button
              onClick={() => setImageDataUrl('')}
              disabled={loading}
              aria-label="حذف الصورة"
              className="absolute top-3 end-3 w-9 h-9 rounded-full bg-black/70 hover:bg-red-500/70 border border-white/10 flex items-center justify-center text-white transition-colors disabled:opacity-50"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        )}

        {/* Optional location context */}
        <div className="mt-4">
          <label className="block text-sm text-amber-300/80 mb-2 font-medium">
            <Info className="w-4 h-4 inline ms-1" />
            وصف الموقع (اختياري)
          </label>
          <Input
            value={location}
            onChange={(e) => setLocation(e.target.value)}
            placeholder="مثال: صخرة كبيرة في سفح جبل، باتجاه الشرق..."
            maxLength={500}
            disabled={loading || !imageDataUrl}
            dir="rtl"
            className="bg-black/30 border-amber-500/30 text-white placeholder:text-gray-500 focus-visible:border-amber-500/60 focus-visible:ring-amber-500/20"
          />
        </div>

        {/* Action buttons */}
        <div className="flex flex-col sm:flex-row items-stretch sm:items-center justify-end gap-3 mt-4">
          {imageDataUrl && !loading && (
            <Button
              onClick={handleClear}
              variant="outline"
              className="border-white/10 text-gray-400 hover:bg-white/5 hover:text-white"
            >
              <X className="w-4 h-4 ms-1" />
              مسح
            </Button>
          )}
          <Button
            onClick={handleAnalyze}
            disabled={loading || !imageDataUrl}
            className="btn-gradient-gold px-6 py-2.5 rounded-xl font-bold border-0 disabled:opacity-50 disabled:cursor-not-allowed"
          >
            {loading ? (
              <>
                <Loader2 className="w-4 h-4 ms-2 animate-spin" />
                جاري التحليل...
              </>
            ) : (
              <>
                <Compass className="w-4 h-4 ms-2" />
                حلل الإشارة
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Loading state */}
      <AnimatePresence mode="wait">
        {loading && (
          <motion.div
            key="loading"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
          >
            <div className="glass-card p-6">
              <CompassLoading />
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Result */}
      <AnimatePresence mode="wait">
        {result && !loading && (
          <motion.div
            key="result"
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="space-y-5"
          >
            {/* Legal warning at top of result */}
            <LegalBanner text={result.legalWarning} />

            {/* Analysis card */}
            <div className="glass-card glow-border-gold p-5 sm:p-6">
              <div className="flex items-center gap-3 mb-3">
                <div className="w-10 h-10 rounded-xl icon-grad-treasure flex items-center justify-center">
                  <Sun className="w-5 h-5 text-white" />
                </div>
                <h4 className="text-lg font-bold text-gold">التحليل العام</h4>
              </div>
              <p className="text-gray-200 text-sm sm:text-base leading-relaxed whitespace-pre-line">
                {result.analysis}
              </p>
            </div>

            {/* Detected symbols grid */}
            {result.symbols.length > 0 && (
              <div>
                <h4 className="text-lg font-bold text-gold mb-3 flex items-center gap-2">
                  <KeyRound className="w-5 h-5" />
                  الإشارات المكتشفة ({result.symbols.length})
                </h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                  {result.symbols.map((sym, idx) => {
                    const color = getCategoryColor(sym.category);
                    const icon = getCategoryIcon(sym.category);
                    return (
                      <motion.div
                        key={idx}
                        initial={{ opacity: 0, scale: 0.92 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ delay: idx * 0.08 }}
                        className="glass-card p-4 relative overflow-hidden"
                      >
                        <div
                          className="absolute -inset-1 -z-10 opacity-15 blur-2xl"
                          style={{
                            background: `radial-gradient(circle at center, ${color}, transparent 70%)`,
                          }}
                        />
                        <div className="flex items-start justify-between gap-2 mb-2">
                          <div
                            className="w-10 h-10 rounded-xl flex items-center justify-center text-xl"
                            style={{
                              background: `linear-gradient(135deg, ${color}33, ${color}66)`,
                              border: `1px solid ${color}55`,
                            }}
                          >
                            {icon}
                          </div>
                          <Badge
                            variant="outline"
                            className="text-[10px] border-white/10"
                            style={{ color }}
                          >
                            {sym.category}
                          </Badge>
                        </div>
                        <h5 className="text-base font-bold text-gold mb-1.5">
                          {sym.name}
                        </h5>
                        <p className="text-xs text-gray-400 leading-relaxed mb-2">
                          {sym.meaning}
                        </p>
                        {sym.direction &&
                          sym.direction !== '—' &&
                          sym.direction.trim() !== '' && (
                            <div className="flex items-center gap-1.5 text-amber-300 text-[11px] pt-2 border-t border-white/5">
                              <Navigation className="w-3 h-3" />
                              <span>الاتجاه: {sym.direction}</span>
                            </div>
                          )}
                      </motion.div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Recommendations */}
            {result.recommendations.length > 0 && (
              <div className="glass-card p-5 sm:p-6 border-e-4 border-amber-500/50">
                <div className="flex items-center gap-3 mb-3">
                  <div className="w-10 h-10 rounded-xl bg-amber-500/20 border border-amber-500/40 flex items-center justify-center">
                    <BookOpen className="w-5 h-5 text-amber-300" />
                  </div>
                  <h4 className="text-lg font-bold text-gold">توصيات تعليمية</h4>
                </div>
                <ul className="space-y-2.5">
                  {result.recommendations.map((rec, idx) => (
                    <li
                      key={idx}
                      className="flex items-start gap-2 text-gray-300 text-sm leading-relaxed"
                    >
                      <ChevronLeft className="w-4 h-4 text-amber-400 mt-0.5 shrink-0 rtl:rotate-180" />
                      <span>{rec}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Result meta */}
            <div className="flex items-center justify-between text-xs text-gray-500 px-2">
              <span>
                {new Date(result.timestamp).toLocaleString('ar-EG-u-nu-latn', {
                  dateStyle: 'medium',
                  timeStyle: 'short',
                })}
              </span>
              <span className="text-emerald-400/80 flex items-center gap-1">
                <Eye className="w-3 h-3" />
                تم الحفظ في السجل
              </span>
            </div>

            {/* Share button */}
            <div className="flex justify-center pt-2">
              <ShareButton
                title="تحليل إشارات الكنوز"
                text={shareText}
                section="إشارات الكنوز"
                variant="full"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

// ============ Tab 2: Symbol Database ============

function GuideTab() {
  const [query, setQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState<TreasureCategory | 'all'>(
    'all'
  );
  const [selected, setSelected] = useState<TreasureSymbol | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleOpen = (sym: TreasureSymbol) => {
    setSelected(sym);
    setModalOpen(true);
  };

  const filtered = useMemo(() => {
    let list = searchTreasureSymbols(query);
    if (activeCategory !== 'all') {
      list = list.filter((s) => s.category === activeCategory);
    }
    return list;
  }, [query, activeCategory]);

  const categoryCounts = useMemo(() => {
    const map = new Map<TreasureCategory, number>();
    for (const s of TREASURE_SYMBOLS) {
      map.set(s.category, (map.get(s.category) ?? 0) + 1);
    }
    return map;
  }, []);

  return (
    <div className="space-y-5" >
      {/* Search bar */}
      <div className="glass-card p-4">
        <div className="relative">
          <Search className="absolute end-3 top-1/2 -translate-y-1/2 w-5 h-5 text-amber-400/70" />
          <Input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="ابحث عن إشارة أو رمز... (مثال: أسد، هلال، صليب)"
            className="pe-11 bg-black/30 border-amber-500/30 text-white placeholder:text-gray-500 focus-visible:border-amber-500/60 focus-visible:ring-amber-500/20"
            dir="rtl"
          />
        </div>
      </div>

      {/* Category filter chips */}
      <div className="flex flex-wrap gap-2">
        <button
          onClick={() => setActiveCategory('all')}
          className={`px-4 py-2 rounded-full text-xs font-medium border transition-all ${
            activeCategory === 'all'
              ? 'bg-amber-500/20 border-amber-500/50 text-amber-200'
              : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
          }`}
        >
          الكل ({TREASURE_SYMBOLS.length})
        </button>
        {TREASURE_CATEGORIES.map((cat) => {
          const count = categoryCounts.get(cat.id) ?? 0;
          const isActive = activeCategory === cat.id;
          return (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`px-4 py-2 rounded-full text-xs font-medium border transition-all flex items-center gap-1.5 ${
                isActive
                  ? 'bg-amber-500/20 border-amber-500/50 text-amber-200'
                  : 'bg-white/5 border-white/10 text-gray-400 hover:bg-white/10'
              }`}
              style={
                isActive
                  ? { color: cat.color, borderColor: `${cat.color}66` }
                  : undefined
              }
            >
              <span>{cat.icon}</span>
              <span>{cat.name}</span>
              <span className="text-[10px] opacity-70">({count})</span>
            </button>
          );
        })}
      </div>

      {/* Results grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-16 glass-card">
          <Search className="w-12 h-12 mx-auto text-gray-600 mb-3" />
          <p className="text-gray-400">
            لا توجد نتائج مطابقة. جرب كلمة أخرى أو غيّر التصنيف.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((sym) => (
            <SymbolCard
              key={sym.id}
              symbol={sym}
              onClick={() => handleOpen(sym)}
            />
          ))}
        </div>
      )}

      <SymbolDetailModal
        symbol={selected}
        open={modalOpen}
        onOpenChange={setModalOpen}
      />
    </div>
  );
}

// ============ Tab 3: Legal Warnings ============

function LegalTab() {
  return (
    <div className="space-y-5" >
      {/* Hero legal banner */}
      <div className="relative overflow-hidden rounded-3xl border-2 border-red-500/50 bg-gradient-to-br from-red-950/40 via-amber-950/30 to-red-950/40 p-6 sm:p-8">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(239,68,68,0.18),transparent_70%)] pointer-events-none" />
        <div className="relative flex flex-col sm:flex-row items-center gap-4">
          <div className="w-16 h-16 rounded-2xl bg-red-500/20 border border-red-500/40 flex items-center justify-center shrink-0">
            <ShieldAlert className="w-9 h-9 text-red-300" />
          </div>
          <div className="text-center sm:text-start">
            <h3 className="text-2xl font-bold text-red-200 mb-2">
              التحذيرات القانونية لإشارات الكنوز
            </h3>
            <p className="text-sm text-red-100/90 leading-relaxed">
              قبل أي تفكير في البحث عن الكنوز، اقرأ هذه التحذيرات بعناية. الحفر
              عن الآثار دون تصريح جريمة يعاقب عليها القانون في معظم الدول العربية
              والعالم.
            </p>
          </div>
        </div>
      </div>

      {/* Persistent banner */}
      <LegalBanner text={LEGAL_WARNING_BANNER} />

      {/* Legal sections as accordion */}
      <div className="space-y-3">
        {LEGAL_WARNINGS.map((section) => (
          <div
            key={section.id}
            className="glass-card p-5 sm:p-6 border-e-4 border-amber-500/40"
          >
            <div className="flex items-center gap-3 mb-4">
              <div className="w-11 h-11 rounded-xl bg-amber-500/15 border border-amber-500/30 flex items-center justify-center text-2xl">
                {section.icon}
              </div>
              <h4 className="text-lg font-bold text-gold">{section.title}</h4>
            </div>
            <ul className="space-y-2.5">
              {section.content.map((line, idx) => (
                <li
                  key={idx}
                  className="flex items-start gap-2.5 text-gray-300 text-sm sm:text-base leading-relaxed"
                >
                  <AlertTriangle className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
                  <span>{line}</span>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>

      {/* Final disclaimer */}
      <div className="rounded-2xl border-2 border-amber-500/40 bg-gradient-to-br from-amber-950/30 to-black/30 p-6 sm:p-8">
        <div className="flex items-center gap-3 mb-3">
          <ScrollText className="w-6 h-6 text-amber-300" />
          <h4 className="text-lg font-bold text-gold">إقرار أخير</h4>
        </div>
        <p className="text-gray-300 text-sm leading-relaxed mb-3">
          باستخدامك لقسم &laquo;إشارات الكنوز&raquo; في منصة &laquo;صاحب
          المقام&raquo;، فإنك تقر بأنك:
        </p>
        <ul className="space-y-2 mb-4">
          <li className="flex items-start gap-2 text-gray-300 text-sm leading-relaxed">
            <ChevronLeft className="w-4 h-4 text-amber-400 mt-0.5 shrink-0 rtl:rotate-180" />
            <span>قرأت جميع التحذيرات القانونية الواردة أعلاه.</span>
          </li>
          <li className="flex items-start gap-2 text-gray-300 text-sm leading-relaxed">
            <ChevronLeft className="w-4 h-4 text-amber-400 mt-0.5 shrink-0 rtl:rotate-180" />
            <span>لن تقوم بأي حفر أو تنقيب عن الآثار دون تصريح رسمي.</span>
          </li>
          <li className="flex items-start gap-2 text-gray-300 text-sm leading-relaxed">
            <ChevronLeft className="w-4 h-4 text-amber-400 mt-0.5 shrink-0 rtl:rotate-180" />
            <span>ستحترم قوانين الآثار في بلدك وستبلغ عن أي اكتشاف أثري.</span>
          </li>
          <li className="flex items-start gap-2 text-gray-300 text-sm leading-relaxed">
            <ChevronLeft className="w-4 h-4 text-amber-400 mt-0.5 shrink-0 rtl:rotate-180" />
            <span>
              تفهم أن المحتوى هنا تعليمي وثقافي فقط، ولا يُغني عن استشارة الخبراء
              المعتمدين.
            </span>
          </li>
        </ul>
        <p className="text-xs text-amber-300/80 italic">
          &laquo;التراث الثقافي ملكٌ للأمة، وحمايته مسؤولية كل فرد من
          أفرادها.&raquo;
        </p>
      </div>
    </div>
  );
}

// ============ Tab 4: History ============

function HistoryTab() {
  const items = useSyncExternalStore(
    subscribeHistory,
    getHistorySnapshot,
    getServerHistorySnapshot
  );

  const [selectedItem, setSelectedItem] = useState<AnalysisResult | null>(null);
  const [modalOpen, setModalOpen] = useState(false);

  const handleClearAll = () => {
    if (clearAllAnalyses()) {
      toast.success('تم مسح السجل بالكامل');
    } else {
      toast.error('تعذر مسح السجل');
    }
  };

  const handleDelete = (timestamp: number) => {
    deleteAnalysis(timestamp);
    toast.success('تم حذف التحليل');
  };

  const handleView = (item: AnalysisResult) => {
    setSelectedItem(item);
    setModalOpen(true);
  };

  return (
    <div className="space-y-5" >
      <div className="flex items-center justify-between flex-wrap gap-3">
        <div className="flex items-center gap-3">
          <div className="w-11 h-11 rounded-xl icon-grad-treasure flex items-center justify-center">
            <History className="w-6 h-6 text-white" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-gold">سجل التحليلات</h3>
            <p className="text-sm text-gray-400">
              آخر {MAX_HISTORY} تحليلات. تُحفظ محلياً على جهازك فقط.
            </p>
          </div>
        </div>
        {items.length > 0 && (
          <Button
            onClick={handleClearAll}
            variant="outline"
            size="sm"
            className="border-red-500/30 text-red-300 hover:bg-red-500/10"
          >
            <Trash2 className="w-4 h-4 ms-1" />
            مسح الكل
          </Button>
        )}
      </div>

      {items.length === 0 ? (
        <div className="text-center py-20 glass-card">
          <History className="w-14 h-14 mx-auto text-gray-600 mb-4" />
          <p className="text-gray-400 text-lg">لا توجد تحليلات محفوظة بعد</p>
          <p className="text-gray-500 text-sm mt-2">
            ابدأ برفع صورة في تبويب &laquo;حلل الإشارة&raquo; لرؤية نتائجك هنا.
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {items.map((item) => (
            <motion.div
              key={item.timestamp}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="glass-card p-4 hover:border-amber-500/40 transition-colors group relative"
            >
              <div className="flex items-start gap-3">
                {item.imageDataUrl ? (
                  <img
                    src={item.imageDataUrl}
                    alt="إشارة محللة"
                    className="w-16 h-16 rounded-lg object-cover border border-white/10 shrink-0"
                  />
                ) : (
                  <div className="w-16 h-16 rounded-lg bg-amber-500/10 border border-amber-500/30 flex items-center justify-center shrink-0">
                    <ImageIcon className="w-6 h-6 text-amber-400/60" />
                  </div>
                )}
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1 flex-wrap">
                    <Badge
                      variant="outline"
                      className="border-amber-500/40 text-amber-300 text-[10px]"
                    >
                      {item.symbols.length} إشارة
                    </Badge>
                    <span className="text-[10px] text-gray-500">
                      {new Date(item.timestamp).toLocaleString('ar-EG-u-nu-latn', {
                        dateStyle: 'medium',
                        timeStyle: 'short',
                      })}
                    </span>
                  </div>
                  <p className="text-sm text-gray-300 line-clamp-2 mb-1">
                    {item.analysis}
                  </p>
                  {item.location && (
                    <p className="text-xs text-amber-300/70 line-clamp-1 mb-1">
                      <MapPin className="w-3 h-3 inline ms-1" />
                      {item.location}
                    </p>
                  )}
                  <div className="flex items-center gap-2 mt-2">
                    <button
                      onClick={() => handleView(item)}
                      className="text-xs text-amber-300 hover:text-amber-200 flex items-center gap-1"
                    >
                      <Eye className="w-3.5 h-3.5" />
                      عرض كامل
                    </button>
                    <button
                      onClick={() => handleDelete(item.timestamp)}
                      className="text-xs text-gray-500 hover:text-red-400 flex items-center gap-1 me-auto opacity-0 group-hover:opacity-100 transition-opacity"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                      حذف
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      )}

      {/* Full view modal */}
      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent
          className="bg-[#0f0f1a] border border-amber-500/30 text-white max-w-3xl max-h-[85vh] overflow-x-hidden overflow-y-auto modal-scroll"
          dir="rtl"
        >
          <DialogHeader>
            <DialogTitle className="text-xl font-bold text-gold flex items-center gap-2">
              <History className="w-5 h-5" />
              تحليل سابق
            </DialogTitle>
            <DialogDescription className="text-sm text-gray-400">
              {selectedItem
                ? new Date(selectedItem.timestamp).toLocaleString('ar-EG-u-nu-latn', {
                    dateStyle: 'full',
                    timeStyle: 'short',
                  })
                : ''}
            </DialogDescription>
          </DialogHeader>

          {selectedItem && (
            <div className="space-y-4">
              {selectedItem.imageDataUrl && (
                <img
                  src={selectedItem.imageDataUrl}
                  alt="إشارة محللة"
                  className="w-full max-h-72 object-contain rounded-xl border border-white/10 bg-black/40"
                />
              )}

              <LegalBanner text={selectedItem.legalWarning} />

              <div className="glass-card glow-border-gold p-4">
                <h4 className="text-amber-300 font-bold mb-2 flex items-center gap-2">
                  <Sun className="w-4 h-4" />
                  التحليل
                </h4>
                <p className="text-gray-200 text-sm leading-relaxed whitespace-pre-line">
                  {selectedItem.analysis}
                </p>
              </div>

              {selectedItem.symbols.length > 0 && (
                <div>
                  <h4 className="text-amber-300 font-bold mb-2 flex items-center gap-2">
                    <KeyRound className="w-4 h-4" />
                    الإشارات ({selectedItem.symbols.length})
                  </h4>
                  <div className="space-y-2">
                    {selectedItem.symbols.map((sym, idx) => (
                      <div key={idx} className="glass-card p-3">
                        <div className="flex items-center justify-between gap-2 mb-1">
                          <span className="font-bold text-gold text-sm">
                            {sym.name}
                          </span>
                          <Badge
                            variant="outline"
                            className="text-[10px] border-amber-500/40 text-amber-300"
                          >
                            {sym.category}
                          </Badge>
                        </div>
                        <p className="text-xs text-gray-400 leading-relaxed mb-1">
                          {sym.meaning}
                        </p>
                        {sym.direction &&
                          sym.direction !== '—' &&
                          sym.direction.trim() !== '' && (
                            <p className="text-[11px] text-amber-300/80">
                              <Navigation className="w-3 h-3 inline ms-1" />
                              الاتجاه: {sym.direction}
                            </p>
                          )}
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {selectedItem.recommendations.length > 0 && (
                <div className="glass-card p-4 border-e-4 border-amber-500/40">
                  <h4 className="text-amber-300 font-bold mb-2 flex items-center gap-2">
                    <BookOpen className="w-4 h-4" />
                    التوصيات
                  </h4>
                  <ul className="space-y-2">
                    {selectedItem.recommendations.map((rec, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2 text-gray-300 text-sm leading-relaxed"
                      >
                        <ChevronLeft className="w-4 h-4 text-amber-400 mt-0.5 shrink-0 rtl:rotate-180" />
                        <span>{rec}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}

// ============ Main Section ============

export function TreasureSection() {
  const section = getSection('treasure');
  const [activeTab, setActiveTab] = useState('analyze');

  if (!section) return null;

  return (
    <div className="min-h-screen relative" >
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <SectionHeader section={section}>
          {/* Compact legal reminder */}
          <div className="mt-6 inline-flex items-center gap-2 px-4 py-2 rounded-full bg-red-500/10 border border-red-500/30 text-red-200 text-xs sm:text-sm">
            <ShieldAlert className="w-4 h-4" />
            <span>محتوى تعليمي ثقافي - احترم قوانين الآثار</span>
          </div>
        </SectionHeader>

        <Tabs
          value={activeTab}
          onValueChange={setActiveTab}
          className="w-full"
          dir="rtl"
        >
          <TabsList className="bg-white/5 border border-white/10 p-1.5 h-auto grid grid-cols-2 sm:grid-cols-4 w-full max-w-2xl mx-auto mb-8 gap-1">
            <TabsTrigger
              value="analyze"
              className="data-[state=active]:bg-amber-600/30 data-[state=active]:text-amber-200 text-gray-400 py-2.5 rounded-lg flex items-center gap-1.5"
            >
              <Compass className="w-4 h-4" />
              <span className="text-xs sm:text-sm">حلل الإشارة</span>
            </TabsTrigger>
            <TabsTrigger
              value="guide"
              className="data-[state=active]:bg-amber-600/30 data-[state=active]:text-amber-200 text-gray-400 py-2.5 rounded-lg flex items-center gap-1.5"
            >
              <BookOpen className="w-4 h-4" />
              <span className="text-xs sm:text-sm">دليل الإشارات</span>
            </TabsTrigger>
            <TabsTrigger
              value="legal"
              className="data-[state=active]:bg-red-600/30 data-[state=active]:text-red-200 text-gray-400 py-2.5 rounded-lg flex items-center gap-1.5"
            >
              <ShieldAlert className="w-4 h-4" />
              <span className="text-xs sm:text-sm">التحذيرات القانونية</span>
            </TabsTrigger>
            <TabsTrigger
              value="history"
              className="data-[state=active]:bg-amber-600/30 data-[state=active]:text-amber-200 text-gray-400 py-2.5 rounded-lg flex items-center gap-1.5"
            >
              <History className="w-4 h-4" />
              <span className="text-xs sm:text-sm">سجل التحليلات</span>
            </TabsTrigger>
          </TabsList>

          <TabsContent
            value="analyze"
            className="mt-0 focus-visible:outline-none"
          >
            <AnalyzeTab />
          </TabsContent>

          <TabsContent value="guide" className="mt-0 focus-visible:outline-none">
            <GuideTab />
          </TabsContent>

          <TabsContent value="legal" className="mt-0 focus-visible:outline-none">
            <LegalTab />
          </TabsContent>

          <TabsContent
            value="history"
            className="mt-0 focus-visible:outline-none"
          >
            <HistoryTab />
          </TabsContent>
        </Tabs>

        {/* Footer legal reminder */}
        <div className="mt-12 pt-6 border-t border-white/5">
          <div className="glass-card p-4 flex items-start gap-3 text-xs text-gray-400 leading-relaxed">
            <Info className="w-4 h-4 text-amber-400 mt-0.5 shrink-0" />
            <p>
              قسم &laquo;إشارات الكنوز&raquo; في منصة &laquo;صاحب
              المقام&raquo; مخصص للأغراض التعليمية والثقافية والتاريخية فقط.
              لا نشجع على الحفر عن الآثار دون تصريح، ونذكر بأن قوانين الآثار
              في معظم الدول العربية تُجرّم هذا الفعل وتعاقب عليه بالسجن والغرامة.
              في حال اكتشفت موقعاً أثرياً، يُرجى الإبلاغ عنه فوراً للجهات
              الأثرية المختصة في بلدك.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

