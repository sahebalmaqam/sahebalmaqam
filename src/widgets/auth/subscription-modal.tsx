'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Check, Crown, Sun, Gem, CreditCard, Loader2,
  Bitcoin, Wallet, Zap, Shield, Lock,
} from 'lucide-react';
import { toast } from 'sonner';
import { PLANS, formatPlanPrice } from '@/shared/lib/plans';
import { useBodyScrollLock } from '@/shared/hooks/use-body-scroll-lock';

interface SubscriptionModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onSuccess?: () => void;
}

const PLAN_ICONS: Record<string, React.ReactNode> = {
  basic: <Sun className="w-6 h-6" />,
  pro: <Crown className="w-6 h-6" />,
  premium: <Gem className="w-6 h-6" />,
};

export function SubscriptionModal({ open, onOpenChange, onSuccess }: SubscriptionModalProps) {
  const [selectedPlan, setSelectedPlan] = useState<string>('pro');
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'paypal' | 'crypto'>('paypal');
  const [loading, setLoading] = useState(false);
  const [step, setStep] = useState<'plans' | 'payment' | 'success'>('plans');
  const resetTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const abortRef = useRef<AbortController | null>(null);
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
      if (resetTimerRef.current !== null) {
        clearTimeout(resetTimerRef.current);
        resetTimerRef.current = null;
      }
    };
  }, []);

  const handleSubscribe = useCallback(async () => {
    setLoading(true);
    try {
      abortRef.current?.abort();
      abortRef.current = new AbortController();
      const res = await fetch('/api/subscription/subscribe', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          planId: selectedPlan,
          billingCycle,
          paymentMethod,
        }),
        signal: abortRef.current.signal,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        toast.error(errData?.error || 'فشل الاشتراك');
        return;
      }

      const data = await res.json();

      if (!data.success) {
        toast.error(data.error || 'فشل الاشتراك');
        return;
      }

      if (!data.subscription) {
        toast.error('تعذر استلام بيانات الاشتراك');
        return;
      }

      // Note: subscription is NOT activated here — it requires payment verification
      // The user will see a pending status and must complete payment

      setStep('success');
      toast.success('تم استلام طلب الاشتراك. سيتم التفعيل بعد تأكيد الدفع');
    } catch (err) {
      if (mountedRef.current && !(err instanceof DOMException && err.name === 'AbortError')) {
        toast.error('حدث خطأ في المعالجة');
      }
    } finally {
      if (mountedRef.current) setLoading(false);
    }
    }, [paymentMethod, selectedPlan, billingCycle]);

  const handleClose = useCallback(() => {
    abortRef.current?.abort();
    onOpenChange(false);
    if (resetTimerRef.current !== null) clearTimeout(resetTimerRef.current);
    resetTimerRef.current = setTimeout(() => {
      resetTimerRef.current = null;
      setStep('plans');
    }, 300);
  }, [onOpenChange]);

  const selectedPlanData = PLANS.find((p) => p.id === selectedPlan);
  const price = billingCycle === 'monthly' ? (selectedPlanData?.monthlyPrice ?? 0) : (selectedPlanData?.yearlyPrice ?? 0);

  // Lock body scroll when modal is open
  useBodyScrollLock(open);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={handleClose}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card glow-border w-full max-w-3xl max-h-[90vh] overflow-y-auto overflow-x-hidden modal-scroll"
            role="dialog"
            aria-modal="true"
            aria-label="اشتراك"
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-amber-500 flex items-center justify-center shadow-lg">
                  <Crown className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">
                    {step === 'plans' ? 'باقات الاشتراك' : step === 'payment' ? 'إتمام الدفع' : 'تم بنجاح'}
                  </h2>
                  <p className="text-xs text-gray-400">
                    {step === 'plans' ? 'اختر الباقة المناسبة لك' : step === 'payment' ? 'أدخل بيانات الدفع' : 'مرحبا بك في النخبة'}
                  </p>
                </div>
              </div>
              <button
                onClick={handleClose}
                className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Content */}
            <div className="p-6">
              {step === 'plans' && (
                <>
                  {/* Billing cycle toggle */}
                  <div className="flex items-center justify-center gap-2 mb-6">
                    <button
                      onClick={() => setBillingCycle('monthly')}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all ${
                        billingCycle === 'monthly'
                          ? 'bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                          : 'bg-white/5 border border-white/10 text-gray-400'
                      }`}
                    >
                      شهري
                    </button>
                    <button
                      onClick={() => setBillingCycle('yearly')}
                      className={`px-4 py-2 rounded-xl text-sm font-medium transition-all flex items-center gap-2 ${
                        billingCycle === 'yearly'
                          ? 'bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                          : 'bg-white/5 border border-white/10 text-gray-400'
                      }`}
                    >
                      سنوي
                      <span className="text-[10px] px-1.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300">
                        وفّر ١٧٪
                      </span>
                    </button>
                  </div>

                  {/* Plans grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
                    {PLANS.map((plan) => (
                      <button
                        key={plan.id}
                        onClick={() => setSelectedPlan(plan.id)}
                        className={`relative p-5 rounded-2xl text-start transition-all ${
                          selectedPlan === plan.id
                            ? 'glass-card-premium border-2'
                            : 'bg-white/[0.02] border border-white/5 hover:border-white/15'
                        }`}
                        style={
                          selectedPlan === plan.id
                            ? { borderColor: plan.color }
                            : undefined
                        }
                      >
                        {plan.popular && (
                          <div className="absolute -top-2.5 start-1/2 -translate-x-1/2 rtl:translate-x-1/2 px-2 py-0.5 rounded-full bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600 text-white text-[10px] font-bold">
                            الأكثر شيوعا
                          </div>
                        )}

                        <div
                          className="w-12 h-12 rounded-xl flex items-center justify-center mb-3 shadow-lg"
                          style={{ backgroundColor: `${plan.color}20`, color: plan.color }}
                        >
                          {PLAN_ICONS[plan.id]}
                        </div>

                        <h3 className="text-lg font-bold text-white mb-1">{plan.nameAr}</h3>
                        <p className="text-xs text-gray-400 mb-3 leading-relaxed">{plan.description}</p>

                        <div className="mb-4">
                          <span className="text-2xl font-bold text-white">
                            ${formatPlanPrice(billingCycle === 'monthly' ? plan.monthlyPrice : plan.yearlyPrice)}
                          </span>
                          <span className="text-xs text-gray-500">
                            /{billingCycle === 'monthly' ? 'شهر' : 'سنة'}
                          </span>
                        </div>

                        <ul className="space-y-2">
                          {plan.features.map((feature, i) => (
                            <li key={i} className="flex items-start gap-2 text-xs text-gray-300">
                              <Check className="w-3.5 h-3.5 flex-shrink-0 mt-0.5" style={{ color: plan.color }} />
                              <span>{feature}</span>
                            </li>
                          ))}
                        </ul>

                        {selectedPlan === plan.id && (
                          <div
                            className="absolute top-3 end-3 w-5 h-5 rounded-full flex items-center justify-center"
                            style={{ backgroundColor: plan.color }}
                          >
                            <Check className="w-3 h-3 text-white" />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>

                  <button
                    onClick={() => setStep('payment')}
                    className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all"
                  >
                    متابعة للدفع
                    <Zap className="w-4 h-4" />
                  </button>
                </>
              )}

              {step === 'payment' && (
                <div className="space-y-5">
                  {/* Summary */}
                  <div className="glass-card-premium p-4 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div
                        className="w-10 h-10 rounded-xl flex items-center justify-center"
                        style={{ backgroundColor: `${selectedPlanData?.color}20`, color: selectedPlanData?.color }}
                      >
                        {PLAN_ICONS[selectedPlan]}
                      </div>
                      <div>
                        <p className="text-sm font-semibold text-white">
                          باقة {selectedPlanData?.nameAr}
                        </p>
                        <p className="text-xs text-gray-400">
                          {billingCycle === 'monthly' ? 'اشتراك شهري' : 'اشتراك سنوي'}
                        </p>
                      </div>
                    </div>
                    <div className="text-start">
                      <p className="text-xl font-bold text-gold">${price}</p>
                      <p className="text-xs text-gray-500">
                        /{billingCycle === 'monthly' ? 'شهر' : 'سنة'}
                      </p>
                    </div>
                  </div>

                  {/* Payment methods */}
                  <div>
                    <label className="block text-xs text-gray-400 mb-2">طريقة الدفع</label>
                    <div className="grid grid-cols-3 gap-2">
                      <button
                        onClick={() => setPaymentMethod('card')}
                        className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${
                          paymentMethod === 'card'
                            ? 'glass-card-premium border-purple-500/40'
                            : 'bg-white/[0.02] border-white/5 hover:bg-white/5'
                        }`}
                      >
                        <CreditCard className="w-5 h-5 text-purple-400" />
                        <span className="text-xs text-gray-300">بطاقة ائتمان</span>
                      </button>
                      <button
                        onClick={() => setPaymentMethod('paypal')}
                        className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${
                          paymentMethod === 'paypal'
                            ? 'glass-card-premium border-purple-500/40'
                            : 'bg-white/[0.02] border-white/5 hover:bg-white/5'
                        }`}
                      >
                        <Wallet className="w-5 h-5 text-blue-400" />
                        <span className="text-xs text-gray-300">باي بال</span>
                      </button>
                      <button
                        onClick={() => setPaymentMethod('crypto')}
                        className={`flex flex-col items-center gap-2 p-3 rounded-xl border transition-all ${
                          paymentMethod === 'crypto'
                            ? 'glass-card-premium border-purple-500/40'
                            : 'bg-white/[0.02] border-white/5 hover:bg-white/5'
                        }`}
                      >
                        <Bitcoin className="w-5 h-5 text-amber-400" />
                        <span className="text-xs text-gray-300">عملات رقمية</span>
                      </button>
                    </div>
                  </div>

                  {/* Payment details based on method */}
                  {paymentMethod === 'card' && (
                    <div className="glass-card-premium p-6 text-center">
                      <CreditCard className="w-12 h-12 mx-auto mb-3 text-purple-400" />
                      <p className="text-sm text-gray-300 mb-2">
                        الدفع بالبطاقة الائتمانية قريباً
                      </p>
                      <p className="text-xs text-gray-500">
                        يُرجى استخدام باي بال أو العملات الرقمية حالياً
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'paypal' && (
                    <div className="glass-card-premium p-6 text-center">
                      <Wallet className="w-12 h-12 mx-auto mb-3 text-blue-400" />
                      <p className="text-sm text-gray-300 mb-2">
                        سيتم تحويلك إلى موقع باي بال لإتمام الدفع
                      </p>
                      <p className="text-xs text-gray-500">
                        المبلغ المطلوب: ${price} USD
                      </p>
                    </div>
                  )}

                  {paymentMethod === 'crypto' && (
                    <div className="glass-card-premium p-6 text-center">
                      <Bitcoin className="w-12 h-12 mx-auto mb-3 text-amber-400" />
                      <p className="text-sm text-gray-300 mb-3">
                        أرسل المبلغ إلى المحفظة التالية
                      </p>
                      <div className="bg-black/30 rounded-xl p-3 mb-3">
                        <p className="text-xs text-gray-500 mb-1">عنوان المحفظة (BTC)</p>
                        <p className="text-xs font-mono text-amber-300 break-all" dir="ltr">
                          bc1qxy2kgdygjrsqtzq2n0yrf2493p83kkfjhx0wlh
                        </p>
                      </div>
                      <p className="text-xs text-gray-500">
                        يُرجى تحويل المبلغ المقابل بالدولار الأمريكي
                      </p>
                    </div>
                  )}

                  {/* Security note */}
                  <div className="flex items-center gap-2 text-xs text-gray-500">
                    <Shield className="w-4 h-4 text-emerald-400" />
                    جميع المعاملات مشفرة وآمنة 100٪
                  </div>

                  {/* Actions */}
                  <div className="flex gap-3">
                    <button
                      onClick={() => setStep('plans')}
                      className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-gray-300 text-sm font-medium hover:bg-white/10 transition-all"
                    >
                      رجوع
                    </button>
                    <button
                      onClick={handleSubscribe}
                      disabled={loading}
                      className="flex-1 flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all disabled:opacity-50"
                    >
                      {loading ? (
                        <Loader2 className="w-5 h-5 animate-spin" />
                      ) : (
                        <>
                          <Lock className="w-4 h-4" />
                          ادفع ${price}
                        </>
                      )}
                    </button>
                  </div>
                </div>
              )}

              {step === 'success' && (
                <div className="text-center py-8">
                  <motion.div
                    initial={{ scale: 0, rotate: -180 }}
                    animate={{ scale: 1, rotate: 0 }}
                    transition={{ type: 'spring', stiffness: 200 }}
                    className="w-20 h-20 mx-auto mb-4 rounded-full bg-gradient-to-br from-emerald-500 to-green-600 flex items-center justify-center shadow-lg shadow-emerald-500/40"
                  >
                    <Check className="w-10 h-10 text-white" />
                  </motion.div>
                  <h3 className="text-xl font-bold text-white mb-2">تم تفعيل اشتراكك</h3>
                  <p className="text-sm text-gray-400 mb-6">
                    مرحبا بك في باقة {selectedPlanData?.nameAr}. يمكنك الآن الوصول لجميع الأقسام
                  </p>
                  <button
                    onClick={() => {
                      handleClose();
                      onSuccess?.();
                    }}
                    className="px-6 py-3 rounded-xl bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-purple-500/30 hover:scale-105 transition-transform"
                  >
                    ابدأ الاستكشاف
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
