'use client';

import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Mail, Lock, User, Phone, Eye, EyeOff, Loader2,
  Sun, ArrowLeft, Check, AlertCircle,
} from 'lucide-react';
import { useAuthStore } from '@/shared/lib/auth-store';
import { useBodyScrollLock } from '@/shared/hooks/use-body-scroll-lock';
import { toast } from 'sonner';

interface AuthModalProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  initialMode?: 'login' | 'register';
  onSuccess?: () => void;
}

export function AuthModal({ open, onOpenChange, initialMode = 'login', onSuccess }: AuthModalProps) {
  const [mode, setMode] = useState<'login' | 'register'>(initialMode);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [authMethod, setAuthMethod] = useState<'email' | 'phone'>('email');
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    password: '',
    confirmPassword: '',
  });

  const passwordChecks = {
    length: formData.password.length >= 8,
    upper: /[A-Z]/.test(formData.password),
    lower: /[a-z]/.test(formData.password),
    digit: /[0-9]/.test(formData.password),
  };
  const passwordScore = Object.values(passwordChecks).filter(Boolean).length;
  const isPasswordValid = passwordScore === 4;
  const passwordsMatch = mode === 'register' && formData.password === formData.confirmPassword && formData.password.length > 0;

  const { setUser } = useAuthStore();
  const mountedRef = useRef(true);
  const abortRef = useRef<AbortController | null>(null);

  useEffect(() => {
    mountedRef.current = true;
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
    };
  }, []);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    abortRef.current?.abort();
    const controller = new AbortController();
    abortRef.current = controller;

    try {
      if (authMethod === 'phone') {
        await handlePhoneLogin(undefined, controller.signal);
        return;
      }

      const endpoint = mode === 'login' ? '/api/auth/login' : '/api/auth/register';
      if (mode === 'register' && authMethod === 'email' && !isPasswordValid) {
        toast.error('كلمة المرور يجب أن تحتوي على 8 أحرف على الأقل وحرف كبير وصغير ورقم');
        return;
      }
      if (mode === 'register' && authMethod === 'email' && formData.password !== formData.confirmPassword) {
        toast.error('كلمتا المرور غير متطابقتين');
        return;
      }
      const payload =
        mode === 'login'
          ? { mode: 'email' as const, email: formData.email, password: formData.password }
          : {
              mode: 'email' as const,
              email: formData.email,
              password: formData.password,
              name: formData.name,
              phone: formData.phone,
            };

      const res = await fetch(endpoint, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
        signal: controller.signal,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        toast.error(errData?.error || 'حدث خطأ');
        return;
      }

      const data = await res.json();

      if (!data.success) {
        toast.error(data.error || 'حدث خطأ');
        return;
      }

      if (!data.user) {
        toast.error('تعذر استلام بيانات المستخدم');
        return;
      }

      if (!mountedRef.current) return;
      setUser(data.user);
      toast.success(mode === 'login' ? 'مرحبا بعودتك' : 'تم إنشاء حسابك بنجاح');
      onOpenChange(false);
      onSuccess?.();
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      if (!mountedRef.current) return;
      toast.error('حدث خطأ في الاتصال');
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  };

  const [oauthEmail, setOauthEmail] = useState('');

  const handleOAuth = async (provider: 'email', signal?: AbortSignal) => {
    if (!oauthEmail) {
      toast.error('أدخل بريدك الإلكتروني أولاً');
      return;
    }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(oauthEmail)) {
      toast.error('البريد الإلكتروني غير صالح');
      return;
    }
    setLoading(true);
    try {
      const providerId = `${provider}_${oauthEmail}`;
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'oauth',
          email: oauthEmail,
          name: oauthEmail.split('@')[0],
          provider,
          providerId,
          avatar: `https://ui-avatars.com/api/?name=${encodeURIComponent(oauthEmail.split('@')[0] ?? '')}&background=8b5cf6&color=fff`,
        }),
        signal,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        toast.error(errData?.error || 'فشل تسجيل الدخول');
        return;
      }

      const data = await res.json();
      if (data.success) {
        if (!mountedRef.current) return;
        setUser(data.user);
        toast.success('تم تسجيل الدخول بنجاح');
        onOpenChange(false);
        onSuccess?.();
      } else {
        toast.error(data.error || 'فشل تسجيل الدخول');
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      if (!mountedRef.current) return;
      toast.error('حدث خطأ في الاتصال');
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  };

  const handlePhoneLogin = async (e?: React.FormEvent, signal?: AbortSignal) => {
    if (e) e.preventDefault();
    if (!formData.phone || formData.phone.length < 8) {
      toast.error('أدخل رقم هاتف صحيح');
      return;
    }
    setLoading(true);
    try {
      const res = await fetch('/api/auth/register', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          mode: 'oauth',
          phone: formData.phone,
          name: `مستخدم ${formData.phone.slice(-4)}`,
          provider: 'phone',
          providerId: `phone_${formData.phone}`,
        }),
        signal,
      });

      if (!res.ok) {
        const errData = await res.json().catch(() => null);
        const errorMsg = errData?.error || 'فشل تسجيل الدخول';

        const loginRes = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            mode: 'oauth',
            provider: 'phone',
            providerId: `phone_${formData.phone}`,
          }),
          signal,
        });

        if (!loginRes.ok) {
          toast.error(errorMsg);
          return;
        }

        const loginData = await loginRes.json();
        if (loginData.success) {
          if (!mountedRef.current) return;
          setUser(loginData.user);
          toast.success('مرحبا بعودتك');
          onOpenChange(false);
          onSuccess?.();
        } else {
          toast.error('فشل تسجيل الدخول');
        }
        return;
      }

      const data = await res.json();
      if (data.success) {
        if (!mountedRef.current) return;
        setUser(data.user);
        toast.success('تم تسجيل الدخول برقم الهاتف');
        onOpenChange(false);
        onSuccess?.();
      } else {
        toast.error(data.error || 'فشل تسجيل الدخول');
      }
    } catch (err) {
      if (err instanceof Error && err.name === 'AbortError') return;
      if (!mountedRef.current) return;
      toast.error('حدث خطأ في الاتصال');
    } finally {
      if (mountedRef.current) setLoading(false);
    }
  };

  // Lock body scroll when modal is open
  useBodyScrollLock(open);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[80] flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card glow-border w-full max-w-md max-h-[90vh] overflow-y-auto overflow-x-hidden modal-scroll"
            role="dialog"
            aria-modal="true"
            aria-label={mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
          >
            {/* Header */}
            <div className="relative p-6 text-center border-b border-white/5">
              <button
                onClick={() => onOpenChange(false)}
                className="absolute top-4 end-4 p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
              <div className="w-16 h-16 mx-auto mb-4 rounded-2xl bg-gradient-to-br from-purple-500 via-violet-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/40">
                <Sun className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-1">
                {mode === 'login' ? 'تسجيل الدخول' : 'إنشاء حساب جديد'}
              </h2>
              <p className="text-sm text-gray-400">
                {mode === 'login'
                  ? 'ادخل إلى عالم صاحب المقام'
                  : 'انضم إلى رحلة روحانية فريدة'}
              </p>
            </div>

            <div className="p-6 space-y-4">
              {/* Quick email sign-in */}
              <div className="space-y-2">
                <div>
                  <label htmlFor="oauth-email" className="block text-xs text-gray-400 mb-1.5">البريد الإلكتروني للدخول السريع</label>
                  <div className="relative">
                    <Mail className="absolute end-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      id="oauth-email"
                      type="email"
                      value={oauthEmail}
                      onChange={(e) => setOauthEmail(e.target.value)}
                      placeholder="example@email.com"
                      className="glass-input pe-10"
                    />
                  </div>
                </div>
                <button
                  onClick={() => { abortRef.current?.abort(); const c = new AbortController(); abortRef.current = c; handleOAuth('email', c.signal); }}
                  disabled={loading || !oauthEmail}
                  className="w-full flex items-center justify-center gap-3 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-sm font-medium hover:bg-white/10 transition-all disabled:opacity-50"
                >
                  <Mail className="w-5 h-5" />
                  دخول سريع بالبريد الإلكتروني
                </button>
              </div>

              {/* Divider */}
              <div className="flex items-center gap-3 py-2">
                <div className="flex-1 h-px bg-white/10" />
                <span className="text-xs text-gray-500">أو</span>
                <div className="flex-1 h-px bg-white/10" />
              </div>

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-3">
                {mode === 'register' && (
                  <div>
                    <label htmlFor="auth-name" className="block text-xs text-gray-400 mb-1.5">الاسم</label>
                    <div className="relative">
                        <User className="absolute end-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        id="auth-name"
                        type="text"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        placeholder="اسمك الكامل"
                        className="glass-input pe-10"
                        required
                        autoComplete="name"
                      />
                    </div>
                  </div>
                )}

                {mode === 'login' && (
                  <div className="flex rounded-xl bg-white/5 p-1 border border-white/10">
                    <button
                      type="button"
                      onClick={() => setAuthMethod('email')}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                        authMethod === 'email' ? 'bg-purple-600 text-white shadow' : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      البريد الإلكتروني
                    </button>
                    <button
                      type="button"
                      onClick={() => setAuthMethod('phone')}
                      className={`flex-1 py-2 rounded-lg text-sm font-medium transition-all ${
                        authMethod === 'phone' ? 'bg-purple-600 text-white shadow' : 'text-gray-400 hover:text-white'
                      }`}
                    >
                      رقم الهاتف
                    </button>
                  </div>
                )}

                {authMethod === 'email' && (
                  <div>
                    <label htmlFor="auth-email" className="block text-xs text-gray-400 mb-1.5">البريد الإلكتروني</label>
                    <div className="relative">
                      <Mail className="absolute end-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        id="auth-email"
                        type="email"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        placeholder="example@email.com"
                        className="glass-input pe-10"
                        required
                        autoComplete="email"
                      />
                    </div>
                  </div>
                )}

                {authMethod === 'phone' && (
                  <div>
                    <label htmlFor="auth-phone-login" className="block text-xs text-gray-400 mb-1.5">رقم الهاتف</label>
                    <div className="relative">
                      <Phone className="absolute end-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        id="auth-phone-login"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+966 5x xxx xxxx"
                        className="glass-input pe-10"
                        required
                      />
                    </div>
                  </div>
                )}

                {mode === 'register' && (
                  <div>
                    <label htmlFor="auth-phone" className="block text-xs text-gray-400 mb-1.5">رقم الهاتف (اختياري)</label>
                    <div className="relative">
                      <Phone className="absolute end-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        id="auth-phone"
                        type="tel"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        placeholder="+966 5x xxx xxxx"
                        className="glass-input pe-10"
                      />
                    </div>
                  </div>
                )}

                <div>
                  <label htmlFor="auth-password" className="block text-xs text-gray-400 mb-1.5">كلمة المرور</label>
                  <div className="relative">
                    <Lock className="absolute end-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                    <input
                      id="auth-password"
                      type={showPassword ? 'text' : 'password'}
                      value={formData.password}
                      onChange={(e) => setFormData({ ...formData, password: e.target.value })}
                      placeholder="••••••••"
                      className="glass-input pe-10 ps-10"
                      required
                      minLength={8}
                      autoComplete={mode === 'login' ? 'current-password' : 'new-password'}
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword(!showPassword)}
                      aria-label={showPassword ? 'إخفاء كلمة المرور' : 'إظهار كلمة المرور'}
                      className="absolute start-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-gray-300"
                    >
                      {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                    </button>
                  </div>
                  {mode === 'register' && authMethod === 'email' && formData.password.length > 0 && (
                    <div className="mt-2 space-y-1">
                      {([
                        ['length', '8 أحرف على الأقل', passwordChecks.length],
                        ['upper', 'حرف كبير (A-Z)', passwordChecks.upper],
                        ['lower', 'حرف صغير (a-z)', passwordChecks.lower],
                        ['digit', 'رقم (0-9)', passwordChecks.digit],
                      ] as const).map(([, label, met]) => (
                        <div key={label} className="flex items-center gap-1.5 text-xs">
                          {met ? (
                            <Check className="w-3 h-3 text-green-400" />
                          ) : (
                            <AlertCircle className="w-3 h-3 text-gray-500" />
                          )}
                          <span className={met ? 'text-green-400' : 'text-gray-500'}>{label}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {mode === 'register' && authMethod === 'email' && (
                  <div>
                    <label htmlFor="auth-confirm-password" className="block text-xs text-gray-400 mb-1.5">تأكيد كلمة المرور</label>
                    <div className="relative">
                      <Lock className="absolute end-3 top-1/2 -translate-y-1/2 w-4 h-4 text-gray-500" />
                      <input
                        id="auth-confirm-password"
                        type={showPassword ? 'text' : 'password'}
                        value={formData.confirmPassword}
                        onChange={(e) => setFormData({ ...formData, confirmPassword: e.target.value })}
                        placeholder="أعد إدخال كلمة المرور"
                        className="glass-input pe-10"
                        required
                        minLength={8}
                        autoComplete="new-password"
                      />
                    </div>
                    {formData.confirmPassword.length > 0 && !passwordsMatch && (
                      <p className="mt-1 text-xs text-red-400">كلمتا المرور غير متطابقتين</p>
                    )}
                    {passwordsMatch && (
                      <p className="mt-1 text-xs text-green-400">متطابقتان</p>
                    )}
                  </div>
                )}

                <button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all disabled:opacity-50"
                >
                  {loading ? (
                    <Loader2 className="w-5 h-5 animate-spin" />
                  ) : (
                    <>
                      {mode === 'login' ? 'دخول' : 'إنشاء الحساب'}
                      <ArrowLeft className="w-4 h-4 rtl:rotate-180" />
                    </>
                  )}
                </button>
              </form>

              {/* Phone login option removed - now integrated above */}

              {/* Toggle mode */}
              <div className="text-center pt-2">
                <button
                  onClick={() => setMode(mode === 'login' ? 'register' : 'login')}
                  className="text-sm text-gray-400 hover:text-purple-300 transition-colors"
                >
                  {mode === 'login' ? 'ليس لديك حساب؟ أنشئ حسابا جديدا' : 'لديك حساب بالفعل؟ سجل الدخول'}
                </button>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
