'use client';

import { useState, useSyncExternalStore } from 'react';
import { motion } from 'framer-motion';
import { Lock, Crown, Circle, LogIn } from 'lucide-react';
import { useAuthStore } from '@/shared/lib/auth-store';
import { AuthModal } from '@/widgets/auth/auth-modal';
import { SubscriptionModal } from '@/widgets/auth/subscription-modal';

interface SubscriptionGuardProps {
  sectionName: string;
  requireSubscription?: boolean;
  children: React.ReactNode;
}

const Spinner = () => (
  <div className="flex items-center justify-center min-h-[60vh]">
    <motion.div
      animate={{ rotate: 360 }}
      transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
      className="w-12 h-12 rounded-full border-2 border-purple-500/30 border-t-purple-500"
    />
  </div>
);

export function SubscriptionGuard({ sectionName, requireSubscription = true, children }: SubscriptionGuardProps) {
  const user = useAuthStore((s) => s.user);
  const loading = useAuthStore((s) => s.loading);
  const isSubscribed = useAuthStore((s) => s.user != null && s.hasActiveSubscription());
  const hydrated = useSyncExternalStore(
    () => () => {},
    () => true,
    () => false,
  );
  const [authOpen, setAuthOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('register');
  const [subOpen, setSubOpen] = useState(false);

  if (!hydrated) {
    return <Spinner />;
  }

  // Prevent hydration mismatch: show spinner only when no user is available yet
  if (loading && !user) {
    return <Spinner />;
  }

  // If user is logged in and section doesn't require subscription, show content
  if (user && !requireSubscription) {
    return <>{children}</>;
  }

  // Check subscription with expiry validation via auth-store's hasActiveSubscription
  // (UI-only hint; server-side enforcement is the real authority)
  if (isSubscribed) {
    return <>{children}</>;
  }

  // If not logged in, show login prompt
  if (!user) {
    return (
      <>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center"
          
        >
          <div className="relative mb-6">
            <div className="absolute inset-0 bg-purple-600/20 blur-3xl rounded-full" />
            <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-purple-500 via-violet-500 to-blue-500 flex items-center justify-center shadow-2xl shadow-purple-500/40">
              <Lock className="w-12 h-12 text-white" aria-hidden="true" />
            </div>
          </div>

          <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
            محتوى حصري
          </h2>
          <p className="text-gray-400 max-w-md mb-2 leading-relaxed">
            قسم <span className="text-gold font-semibold">{sectionName}</span> متاح للمشتركين فقط
          </p>
          <p className="text-sm text-gray-500 max-w-md mb-8 leading-relaxed">
            سجل حسابا جديدا أو ادخل إلى حسابك الحالي للوصول إلى هذا القسم ومئات الميزات الحصرية
          </p>

          <div className="flex flex-col sm:flex-row items-center gap-3">
            <button
              onClick={() => { setAuthMode('login'); setAuthOpen(true); }}
              className="flex items-center gap-2 px-6 py-3 rounded-xl bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 hover:scale-105 transition-all"
            >
              <LogIn className="w-4 h-4" />
              تسجيل الدخول
            </button>
            <button
              onClick={() => { setAuthMode('register'); setAuthOpen(true); }}
              className="px-6 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-semibold hover:bg-white/10 transition-all"
            >
              إنشاء حساب جديد
            </button>
          </div>

          <div className="flex items-center gap-4 text-xs text-gray-600">
            <span className="flex items-center gap-1">
              <Circle className="w-3 h-3" aria-hidden="true" />
              محتوى حصري
            </span>
            <span className="flex items-center gap-1">
              <Crown className="w-3 h-3" aria-hidden="true" />
              باقات مرنة
            </span>
          </div>
        </motion.div>

        <AuthModal open={authOpen} onOpenChange={setAuthOpen} initialMode={authMode} />
      </>
    );
  }

  // If logged in but no subscription, show subscription prompt
  return (
    <>
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col items-center justify-center min-h-[60vh] px-4 text-center"
        
      >
        <div className="relative mb-6">
          <div className="absolute inset-0 bg-amber-600/20 blur-3xl rounded-full" />
          <div className="relative w-24 h-24 rounded-3xl bg-gradient-to-br from-amber-400 via-yellow-500 to-orange-600 flex items-center justify-center shadow-2xl shadow-amber-500/40">
            <Crown className="w-12 h-12 text-white" aria-hidden="true" />
          </div>
        </div>

        <h2 className="text-2xl sm:text-3xl font-bold text-white mb-3">
          اشترك للوصول الكامل
        </h2>
        <p className="text-gray-400 max-w-md mb-2 leading-relaxed">
          مرحبا <span className="text-gold font-semibold">{user.name || user.email}</span>
        </p>
        <p className="text-sm text-gray-500 max-w-md mb-8 leading-relaxed">
          قسم <span className="text-gold font-semibold">{sectionName}</span> يتطلب اشتراكا نشطا. اختر إحدى باقاتنا المرنة للوصول الكامل
        </p>

        <button
          onClick={() => setSubOpen(true)}
          className="flex items-center gap-2 px-8 py-3.5 rounded-xl bg-gradient-to-l rtl:bg-gradient-to-r from-amber-500 to-orange-600 text-white text-base font-bold shadow-lg shadow-amber-500/40 hover:shadow-amber-500/60 hover:scale-105 transition-all pulse-glow"
        >
          <Crown className="w-5 h-5" aria-hidden="true" />
          عرض الباقات والاشتراك
        </button>

        <div className="mt-6 flex items-center gap-6 text-xs text-gray-600">
          <span className="flex items-center gap-1">
            <Lock className="w-3 h-3" aria-hidden="true" />
            دفع آمن
          </span>
          <span className="flex items-center gap-1">
            <Circle className="w-3 h-3" aria-hidden="true" />
            إلغاء في أي وقت
          </span>
        </div>
      </motion.div>

      <SubscriptionModal open={subOpen} onOpenChange={setSubOpen} />
    </>
  );
}
