'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Share2, X, Copy, Check, MessageCircle, Send, AtSign, Facebook } from 'lucide-react';
import { toast } from 'sonner';
import { useBodyScrollLock } from '@/shared/hooks/use-body-scroll-lock';

interface ShareButtonProps {
  title: string;
  text: string;
  section?: string;
  variant?: 'icon' | 'full';
}

export function ShareButton({ title, text, section, variant = 'icon' }: ShareButtonProps) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState(false);
  const copiedTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const shareText = `${title}\n\n${text}${section ? `\n\n— من قسم ${section} في صاحب المقام` : ''}`;
  const shareUrl = typeof window !== 'undefined' ? window.location.href : '';

  const handleNativeShare = async () => {
    if (navigator.share) {
      try {
        await navigator.share({ title, text: shareText, url: shareUrl });
        setOpen(false);
      } catch {
        /* user cancelled */
      }
    } else {
      // Fallback: copy to clipboard
      handleCopy();
    }
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(`${shareText}\n\n${shareUrl}`);
      setCopied(true);
      toast.success('تم نسخ المحتوى إلى الحافظة');
      if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current);
      copiedTimerRef.current = setTimeout(() => setCopied(false), 2000);
    } catch {
      toast.error('تعذر النسخ');
    }
  };

  // Lock body scroll when modal is open + Escape key
  useBodyScrollLock(open);
  useEffect(() => {
    if (!open) return;
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', handleEscape);
    return () => {
      document.removeEventListener('keydown', handleEscape);
    };
  }, [open]);

  useEffect(() => {
    return () => { if (copiedTimerRef.current) clearTimeout(copiedTimerRef.current); };
  }, []);

  const handleWhatsApp = () => {
    const encoded = encodeURIComponent(`${shareText}\n\n${shareUrl}`);
    window.open(`https://wa.me/?text=${encoded}`, '_blank', 'noopener,noreferrer');
    setOpen(false);
  };

  const handleTelegram = () => {
    const encoded = encodeURIComponent(shareText);
    const urlEncoded = encodeURIComponent(shareUrl);
    window.open(`https://t.me/share/url?url=${urlEncoded}&text=${encoded}`, '_blank', 'noopener,noreferrer');
    setOpen(false);
  };

  const handleTwitter = () => {
    const encoded = encodeURIComponent(`${shareText}\n\n${shareUrl}`);
    window.open(`https://x.com/intent/tweet?text=${encoded}`, '_blank', 'noopener,noreferrer');
    setOpen(false);
  };

  const handleFacebook = () => {
    const encoded = encodeURIComponent(shareUrl);
    window.open(`https://www.facebook.com/sharer/sharer.php?u=${encoded}`, '_blank', 'noopener,noreferrer');
    setOpen(false);
  };

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        className={`inline-flex items-center gap-2 ${
          variant === 'icon'
            ? 'p-2 rounded-lg bg-white/5 border border-white/10 text-gray-400 hover:text-white hover:border-purple-500/30 hover:bg-purple-500/10 transition-all'
            : 'px-4 py-2 rounded-xl bg-white/5 border border-white/10 text-gray-300 hover:text-white hover:bg-white/10 transition-all text-sm font-medium'
        }`}
        aria-label="مشاركة"
        title="مشاركة"
      >
        <Share2 className="w-4 h-4" />
        {variant === 'full' && <span>مشاركة</span>}
      </button>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
            onClick={() => setOpen(false)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0, y: 20 }}
              animate={{ scale: 1, opacity: 1, y: 0 }}
              exit={{ scale: 0.9, opacity: 0, y: 20 }}
              transition={{ type: 'spring', stiffness: 300, damping: 30 }}
              onClick={(e) => e.stopPropagation()}
              className="glass-card glow-border w-full max-w-sm p-6 modal-scroll max-h-[90vh] overflow-y-auto overflow-x-hidden"
              role="dialog"
              aria-modal="true"
              aria-label="مشاركة"
              
            >
              {/* Header */}
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center gap-3">
                  <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                    <Share2 className="w-5 h-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-white">مشاركة</h3>
                </div>
                <button
                  type="button"
                  onClick={() => setOpen(false)}
                  className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
                  aria-label="إغلاق"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              {/* Preview */}
              <div className="mb-6 p-4 rounded-xl bg-white/[0.02] border border-white/5 max-h-32 overflow-y-auto overflow-x-hidden modal-scroll">
                <p className="text-sm text-gray-300 leading-relaxed line-clamp-4">{shareText}</p>
              </div>

              {/* Share options */}
              <div className="grid grid-cols-4 gap-3 mb-4">
                <ShareOption
                  icon={<MessageCircle className="w-5 h-5" />}
                  label="واتساب"
                  color="from-green-500 to-green-600"
                  onClick={handleWhatsApp}
                />
                <ShareOption
                  icon={<Send className="w-5 h-5 rtl:-scale-x-100" />}
                  label="تيليجرام"
                  color="from-sky-500 to-blue-600"
                  onClick={handleTelegram}
                />
                <ShareOption
                  icon={<AtSign className="w-5 h-5" />}
                  label="تويتر"
                  color="from-gray-700 to-black"
                  onClick={handleTwitter}
                />
                <ShareOption
                  icon={<Facebook className="w-5 h-5" />}
                  label="فيسبوك"
                  color="from-blue-600 to-blue-800"
                  onClick={handleFacebook}
                />
              </div>

              {/* Copy button */}
              <button
                type="button"
                onClick={handleCopy}
                className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.02] border border-white/5 text-gray-300 hover:text-white hover:bg-white/5 transition-all text-sm font-medium"
              >
                {copied ? (
                  <>
                    <Check className="w-4 h-4 text-emerald-400" />
                    تم النسخ
                  </>
                ) : (
                  <>
                    <Copy className="w-4 h-4" />
                    نسخ الرابط والنص
                  </>
                )}
              </button>

              {/* Native share (if supported) */}
              {typeof navigator !== 'undefined' && typeof navigator.share === 'function' && (
                <button
                  type="button"
                  onClick={handleNativeShare}
                  className="w-full mt-2 py-3 rounded-xl bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all"
                >
                  مشاركة عبر النظام
                </button>
              )}
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

function ShareOption({ icon, label, color, onClick }: { icon: React.ReactNode; label: string; color: string; onClick: () => void }) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-label={label}
      className="flex flex-col items-center gap-2 p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/5 hover:border-white/15 transition-all group"
    >
      <div className={`w-10 h-10 rounded-full bg-gradient-to-br ${color} flex items-center justify-center text-white shadow-lg group-hover:scale-110 transition-transform`}>
        {icon}
      </div>
      <span className="text-xs text-gray-400 group-hover:text-white transition-colors">{label}</span>
    </button>
  );
}
