'use client';

import React, { useState, useEffect, useCallback, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  User, Camera, Trash2, CreditCard, Wallet,
  Save, AlertTriangle, Loader2,
  Eye, EyeOff, Check, X, Shield,
  Globe, Crown, Key,
} from 'lucide-react';
import { useAuthStore } from '@/shared/lib/auth-store';
import { useIsRtl } from '@/shared/hooks/use-rtl';
import { toast } from 'sonner';
import { cn } from '@/shared/lib/utils';

// --- Types ---
interface CreditCardInfo {
  id: string;
  brand: string;
  last4: string;
  expiry: string;
  isDefault?: boolean;
}

interface ProfileData {
  name: string;
  email: string | null;
  phone: string | null;
  title: string;
  dateOfBirth: string;
  bio: string;
  paypalEmail: string;
  creditCards: CreditCardInfo[];
  avatar: string | null;
  createdAt: string;
}

// --- Tab Config ---
type TabId = 'profile' | 'security' | 'payments' | 'delete';

const TABS: { id: TabId; label: string; icon: React.ElementType }[] = [
  { id: 'profile', label: 'الملف الشخصي', icon: User },
  { id: 'security', label: 'الأمان', icon: Shield },
  { id: 'payments', label: 'طرق الدفع', icon: CreditCard },
  { id: 'delete', label: 'حذف الحساب', icon: Trash2 },
];

// --- Helpers ---
function formatDate(iso: string | null | undefined): string {
  if (!iso) return '';
  try {
    return new Date(iso).toLocaleDateString('ar-EG-u-nu-latn', {
      year: 'numeric', month: 'long', day: 'numeric',
    });
  } catch { return ''; }
}

function CreditCardPreviewInner({ card, onRemove, onSetDefault }: {
  card: CreditCardInfo; onRemove: (id: string) => void; onSetDefault: (id: string) => void;
}) {
  const brandColors: Record<string, string> = {
    visa: 'from-blue-600 to-blue-800',
    mastercard: 'from-orange-500 to-red-600',
    amex: 'from-cyan-600 to-blue-700',
    default: 'from-purple-600 to-violet-800',
  };
  const gradient = brandColors[card.brand.toLowerCase()] || brandColors.default;

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      className={cn(
        'relative p-4 rounded-xl bg-gradient-to-br overflow-hidden border border-white/10',
        gradient,
      )}
    >
      <div className="absolute top-2 end-14 w-12 h-9 rounded-md bg-gradient-to-br from-yellow-300 to-yellow-500 opacity-80" />
      <div className="mt-6 space-y-2">
        <p className="text-lg tracking-widest text-white/90 font-mono">•••• {card.last4}</p>
        <div className="flex justify-between items-center">
          <p className="text-xs text-white/70">{card.expiry}</p>
          <p className="text-sm font-semibold text-white/90 uppercase">{card.brand}</p>
        </div>
      </div>
      {card.isDefault && (
        <span className="absolute bottom-2 end-2 text-[10px] px-2 py-0.5 rounded-full bg-white/20 text-white">
          افتراضي
        </span>
      )}
      <div className="absolute top-2 end-2 flex gap-1">
        {!card.isDefault && (
          <button
            onClick={() => onSetDefault(card.id)}
            className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-all"
            title="تعيين كافتراضي"
            aria-label="تعيين كافتراضي"
          >
            <Check className="w-3 h-3 text-white/70" />
          </button>
        )}
        <button
          onClick={() => onRemove(card.id)}
          className="w-6 h-6 rounded-full bg-red-500/20 hover:bg-red-500/40 flex items-center justify-center transition-all"
          title="حذف"
          aria-label="حذف البطاقة"
        >
          <X className="w-3 h-3 text-red-300" />
        </button>
      </div>
    </motion.div>
  );
}

const CreditCardPreview = React.memo(CreditCardPreviewInner);

// --- Main Component ---
export function DashboardSection() {
  const isRtl = useIsRtl();
  const { user, setUser, logout } = useAuthStore();

  const [activeTab, setActiveTab] = useState<TabId>('profile');
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [profile, setProfile] = useState<ProfileData>({
    name: '', email: '', phone: '', title: '', dateOfBirth: '', bio: '',
    paypalEmail: '', creditCards: [], avatar: null, createdAt: '',
  });

  // Password change
  const [currentPassword, setCurrentPassword] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPasswords, setShowPasswords] = useState(false);
  const [changingPassword, setChangingPassword] = useState(false);

  // Add card form
  const [showAddCard, setShowAddCard] = useState(false);
  const [newCard, setNewCard] = useState({ brand: 'visa', last4: '', expiry: '' });
  const cardIdCounter = useRef(0);

  // Delete account
  const [deleteConfirm, setDeleteConfirm] = useState('');
  const [deletePassword, setDeletePassword] = useState('');
  const [deleting, setDeleting] = useState(false);

  // Load profile
  const abortRef = useRef<AbortController | null>(null);
  const mountedRef = useRef(true);

  const loadProfile = useCallback(async (signal?: AbortSignal) => {
    setLoading(true);
    try {
      const res = await fetch('/api/user/profile', { signal });
      if (!res.ok) {
        toast.error('فشل تحميل الملف الشخصي');
        return;
      }
      const data = await res.json();
      if (data.success && data.profile) {
        setProfile((prev) => ({
          ...prev,
          ...data.profile,
          name: data.profile.name || '',
          title: data.profile.title || '',
          bio: data.profile.bio || '',
          paypalEmail: data.profile.paypalEmail || '',
          dateOfBirth: data.profile.dateOfBirth
            ? new Date(data.profile.dateOfBirth).toISOString().split('T')[0]
            : '',
          creditCards: data.profile.creditCards || [],
        }));
      }
    } catch (err) {
      if (err instanceof DOMException && err.name === 'AbortError') return;
      toast.error('فشل الاتصال بالخادم');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    mountedRef.current = true;
    if (user) {
      abortRef.current?.abort();
      const controller = new AbortController();
      abortRef.current = controller;
      loadProfile(controller.signal);
    }
    return () => {
      mountedRef.current = false;
      abortRef.current?.abort();
    };
  }, [user, loadProfile]);

  // --- Handlers ---
  const handleSaveProfile = async () => {
    setSaving(true);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: profile.name,
          title: profile.title,
          dateOfBirth: profile.dateOfBirth || null,
          bio: profile.bio,
          paypalEmail: profile.paypalEmail,
          phone: profile.phone,
        }),
      });
      const data = await res.json();
      if (!mountedRef.current) return;
      if (data.success) {
        if (user) setUser({ ...user, name: profile.name });
        toast.success('تم حفظ التغييرات بنجاح');
      } else {
        toast.error(data.error || 'حدث خطأ في الحفظ');
      }
    } catch {
      if (!mountedRef.current) return;
      toast.error('فشل الاتصال بالخادم');
    } finally {
      if (mountedRef.current) setSaving(false);
    }
  };

  const handleChangePassword = async () => {
    if (newPassword !== confirmPassword) {
      toast.error('كلمة المرور الجديدة وتأكيدها غير متطابقين');
      return;
    }
    if (newPassword.length < 8) {
      toast.error('كلمة المرور يجب أن تكون 8 أحرف على الأقل');
      return;
    }
    if (!/[A-Z]/.test(newPassword)) {
      toast.error('كلمة المرور يجب أن تحتوي على حرف كبير');
      return;
    }
    if (!/[a-z]/.test(newPassword)) {
      toast.error('كلمة المرور يجب أن تحتوي على حرف صغير');
      return;
    }
    if (!/[0-9]/.test(newPassword)) {
      toast.error('كلمة المرور يجب أن تحتوي على رقم');
      return;
    }
    setChangingPassword(true);
    try {
      const res = await fetch('/api/user/profile', {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ currentPassword, newPassword }),
      });
      const data = await res.json();
      if (!mountedRef.current) return;
      if (data.success) {
        toast.success('تم تغيير كلمة المرور بنجاح');
        setCurrentPassword('');
        setNewPassword('');
        setConfirmPassword('');
      } else {
        toast.error(data.error || 'فشل تغيير كلمة المرور');
      }
    } catch {
      if (!mountedRef.current) return;
      toast.error('فشل الاتصال بالخادم');
    } finally {
      if (mountedRef.current) setChangingPassword(false);
    }
  };

  const handleAvatarUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (file.size > 5 * 1024 * 1024) {
      toast.error('حجم الصورة يجب أن لا يتجاوز 5MB');
      return;
    }
    const allowedTypes = ['image/jpeg', 'image/png', 'image/webp', 'image/gif'];
    if (!allowedTypes.includes(file.type)) {
      toast.error('نوع الملف غير مدعوم. يرجى اختيار JPG, PNG, WebP أو GIF');
      return;
    }
    setSaving(true);
    try {
      const formData = new FormData();
      formData.append('avatar', file);
      const res = await fetch('/api/user/avatar', { method: 'POST', body: formData });
      const data = await res.json();
      if (!mountedRef.current) return;
      if (data.success && data.avatarUrl) {
        setProfile((prev) => ({ ...prev, avatar: data.avatarUrl }));
        if (user) setUser({ ...user, avatar: data.avatarUrl });
        toast.success('تم تحديث الصورة الشخصية');
      } else {
        toast.error(data.error || 'فشل رفع الصورة');
      }
    } catch {
      if (!mountedRef.current) return;
      toast.error('فشل الاتصال بالخادم');
    } finally {
      if (mountedRef.current) setSaving(false);
    }
  };

  const handleAddCard = () => {
    if (newCard.last4.length < 4 || !newCard.expiry) {
      toast.error('يرجى إدخال آخر 4 أرقام وتاريخ الانتهاء');
      return;
    }
    const card: CreditCardInfo = {
      id: `card_${++cardIdCounter.current}`,
      brand: newCard.brand,
      last4: newCard.last4.slice(-4),
      expiry: newCard.expiry,
      isDefault: profile.creditCards.length === 0,
    };
    handleSaveCards([...profile.creditCards, card]);
    setNewCard({ brand: 'visa', last4: '', expiry: '' });
    setShowAddCard(false);
  };

  const handleRemoveCard = (id: string) => {
    handleSaveCards(profile.creditCards.filter((c) => c.id !== id));
  };

  const handleSetDefaultCard = (id: string) => {
    handleSaveCards(
      profile.creditCards.map((c) => ({ ...c, isDefault: c.id === id })),
    );
  };

  const handleSaveCards = (cards: CreditCardInfo[]) => {
    setProfile((prev) => ({ ...prev, creditCards: cards }));
  };

  const handleDeleteAccount = async () => {
    if (deleteConfirm !== 'حذف') {
      toast.error('يرجى كتابة "حذف" لتأكيد حذف الحساب');
      return;
    }
    if (!deletePassword || deletePassword.length < 6) {
      toast.error('أدخل كلمة المرور لتأكيد الحذف');
      return;
    }
    setDeleting(true);
    try {
      const res = await fetch('/api/user/delete', {
        method: 'DELETE',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ password: deletePassword }),
      });
      const data = await res.json();
      if (!mountedRef.current) return;
      if (data.success) {
        toast.success('تم حذف الحساب بنجاح');
        setUser(null);
        try { await logout(); } catch { /* logout may fail if API was deleted */ }
      } else {
        toast.error(data.error || 'فشل حذف الحساب');
      }
    } catch {
      if (!mountedRef.current) return;
      toast.error('فشل الاتصال بالخادم');
    } finally {
      if (mountedRef.current) setDeleting(false);
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center min-h-[60vh]">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ duration: 2, repeat: Infinity, ease: 'linear' }}
          className="w-12 h-12 rounded-full border-2 border-purple-500/30 border-t-purple-500"
        />
      </div>
    );
  }

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 sm:py-12" >
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="mb-8"
      >
        <h1 className="text-3xl font-bold text-white mb-2">لوحة التحكم</h1>
        <p className="text-gray-400">إدارة ملفك الشخصي وإعدادات حسابك</p>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Sidebar Tabs */}
        <motion.div
          initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1"
        >
          <div className="glass-card p-3 space-y-1">
            {TABS.map((tab) => {
              const Icon = tab.icon;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={cn(
                    'w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all text-start',
                    activeTab === tab.id
                      ? 'bg-purple-500/15 text-purple-300 border border-purple-500/30'
                      : 'text-gray-400 hover:text-white hover:bg-white/5',
                  )}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* User info card */}
          <div className="glass-card p-4 mt-4 text-center">
            <div className="relative inline-block mb-3">
              {profile.avatar ? (
                <img
                  src={profile.avatar}
                  alt=""
                  className="w-20 h-20 rounded-full border-2 border-purple-500/30 object-cover"
                />
              ) : (
                <div className="w-20 h-20 rounded-full bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center text-2xl font-bold text-white">
                  {(profile.name || 'م')[0]}
                </div>
              )}
              <label className="absolute -bottom-1 -end-1 w-8 h-8 rounded-full bg-purple-600 hover:bg-purple-500 border-2 border-[#0a0a0f] flex items-center justify-center cursor-pointer transition-all">
                <Camera className="w-4 h-4 text-white" />
                <input
                  type="file"
                  accept="image/*"
                  className="hidden"
                  onChange={handleAvatarUpload}
                  disabled={saving}
                />
              </label>
            </div>
            <p className="text-white font-semibold truncate">{profile.name || 'مستخدم'}</p>
            <p className="text-xs text-gray-400 truncate">{profile.email}</p>
            {user?.subscriptionStatus === 'active' && (
              <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 text-[10px] font-medium">
                <Crown className="w-3 h-3" />
                {user.subscriptionTier === 'premium' ? 'بريميوم' : user.subscriptionTier === 'pro' ? 'برو' : user.subscriptionTier === 'basic' ? 'أساسي' : 'مشترك'}
              </div>
            )}
            <p className="text-[10px] text-gray-500 mt-2">
              عضو منذ {formatDate(profile.createdAt)}
            </p>
          </div>
        </motion.div>

        {/* Main Content */}
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, x: isRtl ? -20 : 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-3 space-y-6"
        >
          <AnimatePresence mode="wait">
            {activeTab === 'profile' && (
              <motion.div
                key="profile"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="glass-card p-6">
                  <h2 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
                    <User className="w-5 h-5 text-purple-400" />
                    المعلومات الشخصية
                  </h2>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <label htmlFor="dash-name" className="block text-xs text-gray-400 mb-1.5">الاسم الكامل</label>
                      <input
                        id="dash-name"
                        type="text"
                        value={profile.name}
                        onChange={(e) => setProfile((p) => ({ ...p, name: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 transition-all"
                        placeholder="اسمك الكامل"
                      />
                    </div>
                    <div>
                      <label htmlFor="dash-email" className="block text-xs text-gray-400 mb-1.5">البريد الإلكتروني</label>
                      <input
                        id="dash-email"
                        type="email"
                        value={profile.email || ''}
                        disabled
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-white/[0.03] border border-white/10 text-gray-400 cursor-not-allowed"
                      />
                    </div>
                    <div>
                      <label htmlFor="dash-title" className="block text-xs text-gray-400 mb-1.5">اللقب/العنوان</label>
                      <input
                        id="dash-title"
                        type="text"
                        value={profile.title}
                        onChange={(e) => setProfile((p) => ({ ...p, title: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 transition-all"
                        placeholder="مثال: باحث روحاني"
                      />
                    </div>
                    <div>
                      <label htmlFor="dash-dob" className="block text-xs text-gray-400 mb-1.5">تاريخ الميلاد</label>
                      <input
                        id="dash-dob"
                        type="date"
                        value={profile.dateOfBirth}
                        onChange={(e) => setProfile((p) => ({ ...p, dateOfBirth: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-white/[0.03] border border-white/10 text-white focus:outline-none focus:border-purple-500/50 transition-all [color-scheme:dark]"
                      />
                    </div>
                    <div>
                      <label htmlFor="dash-phone" className="block text-xs text-gray-400 mb-1.5">رقم الهاتف</label>
                      <input
                        id="dash-phone"
                        type="tel"
                        value={profile.phone || ''}
                        onChange={(e) => setProfile((p) => ({ ...p, phone: e.target.value }))}
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 transition-all"
                        placeholder="+966 5X XXX XXXX"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <label htmlFor="dash-bio" className="block text-xs text-gray-400 mb-1.5">نبذة عني</label>
                      <textarea
                        id="dash-bio"
                        value={profile.bio}
                        onChange={(e) => setProfile((p) => ({ ...p, bio: e.target.value }))}
                        rows={3}
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 transition-all resize-none"
                        placeholder="اكتب نبذة قصيرة عن نفسك..."
                      />
                    </div>
                  </div>
                  <div className="mt-6 flex justify-end">
                    <button
                      onClick={handleSaveProfile}
                      disabled={saving}
                      className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all disabled:opacity-50"
                    >
                      {saving ? (
                        <Loader2 className="w-4 h-4 animate-spin" />
                      ) : (
                        <Save className="w-4 h-4" />
                      )}
                      حفظ التغييرات
                    </button>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'security' && (
              <motion.div
                key="security"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                <div className="glass-card p-6">
                  <h2 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
                    <Key className="w-5 h-5 text-purple-400" />
                    تغيير كلمة المرور
                  </h2>
                  <div className="space-y-4 max-w-md">
                    <div>
                      <label htmlFor="dash-cpwd" className="block text-xs text-gray-400 mb-1.5">كلمة المرور الحالية</label>
                      <div className="relative">
                        <input
                          id="dash-cpwd"
                          type={showPasswords ? 'text' : 'password'}
                          value={currentPassword}
                          onChange={(e) => setCurrentPassword(e.target.value)}
                          className="w-full px-4 py-2.5 pe-10 text-sm rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 transition-all"
                          placeholder="************"
                        />
                        <button
                          onClick={() => setShowPasswords(!showPasswords)}
                          className="absolute end-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-white transition-all"
                        >
                          {showPasswords ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                    </div>
                    <div>
                      <label htmlFor="dash-npwd" className="block text-xs text-gray-400 mb-1.5">كلمة المرور الجديدة</label>
                      <input
                        id="dash-npwd"
                        type={showPasswords ? 'text' : 'password'}
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 transition-all"
                        placeholder="أدخل كلمة مرور جديدة"
                      />
                    </div>
                    <div>
                      <label htmlFor="dash-rpwd" className="block text-xs text-gray-400 mb-1.5">تأكيد كلمة المرور الجديدة</label>
                      <input
                        id="dash-rpwd"
                        type={showPasswords ? 'text' : 'password'}
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-purple-500/50 transition-all"
                        placeholder="أعد كتابة كلمة المرور الجديدة"
                      />
                    </div>
                    <button
                      onClick={handleChangePassword}
                      disabled={changingPassword || !currentPassword || !newPassword || !confirmPassword}
                      className="flex items-center gap-2 px-6 py-2.5 rounded-xl bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-purple-500/30 hover:shadow-purple-500/50 transition-all disabled:opacity-50"
                    >
                      {changingPassword ? <Loader2 className="w-4 h-4 animate-spin" /> : <Shield className="w-4 h-4" />}
                      تغيير كلمة المرور
                    </button>
                  </div>
                </div>

                <div className="glass-card p-6">
                  <h2 className="text-lg font-semibold text-white mb-3 flex items-center gap-2">
                    <Globe className="w-5 h-5 text-purple-400" />
                    معلومات الحساب
                  </h2>
                  <div className="space-y-3 text-sm">
                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-gray-400">البريد الإلكتروني</span>
                      <span className="text-white">{profile.email || '-'}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-gray-400">رقم الهاتف</span>
                      <span className="text-white">{profile.phone || '-'}</span>
                    </div>
                    <div className="flex justify-between items-center py-2 border-b border-white/5">
                      <span className="text-gray-400">تاريخ التسجيل</span>
                      <span className="text-white">{formatDate(profile.createdAt)}</span>
                    </div>
                    <div className="flex justify-between items-center py-2">
                      <span className="text-gray-400">حالة الاشتراك</span>
                      <span className={cn(
                        'text-sm font-medium',
                        user?.subscriptionStatus === 'active' ? 'text-emerald-400' : 'text-gray-500',
                      )}>
                        {user?.subscriptionStatus === 'active' ? 'نشط' : 'غير مشترك'}
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'payments' && (
              <motion.div
                key="payments"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-6"
              >
                {/* PayPal */}
                <div className="glass-card p-6">
                  <h2 className="text-lg font-semibold text-white mb-5 flex items-center gap-2">
                    <Wallet className="w-5 h-5 text-blue-400" />
                    ربط باي بال (PayPal)
                  </h2>
                  <div className="flex gap-3 max-w-md">
                    <label htmlFor="dash-paypal" className="sr-only">بريد باي بال</label>
                    <input
                      id="dash-paypal"
                      type="email"
                      value={profile.paypalEmail}
                      onChange={(e) => setProfile((p) => ({ ...p, paypalEmail: e.target.value }))}
                      placeholder="example@paypal.com"
                      className="flex-1 px-4 py-2.5 text-sm rounded-xl bg-white/[0.03] border border-white/10 text-white placeholder:text-gray-500 focus:outline-none focus:border-blue-500/50 transition-all"
                    />
                    <button
                      onClick={handleSaveProfile}
                      disabled={saving}
                      className="px-4 py-2.5 rounded-xl bg-gradient-to-l rtl:bg-gradient-to-r from-blue-600 to-cyan-600 text-white text-sm font-semibold shadow-lg shadow-blue-500/30 hover:shadow-blue-500/50 transition-all disabled:opacity-50"
                    >
                      {saving ? <Loader2 className="w-4 h-4 animate-spin" /> : 'حفظ'}
                    </button>
                  </div>
                </div>

                {/* Credit Cards */}
                <div className="glass-card p-6">
                  <div className="flex items-center justify-between mb-5">
                    <h2 className="text-lg font-semibold text-white flex items-center gap-2">
                      <CreditCard className="w-5 h-5 text-purple-400" />
                      بطاقات الائتمان
                    </h2>
                    <button
                      onClick={() => setShowAddCard(!showAddCard)}
                      className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-purple-500/10 border border-purple-500/20 text-purple-300 text-xs font-medium hover:bg-purple-500/20 transition-all"
                    >
                      {showAddCard ? 'إلغاء' : '+ إضافة بطاقة'}
                    </button>
                  </div>

                  <AnimatePresence>
                    {showAddCard && (
                      <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="mb-4 p-4 rounded-xl bg-white/[0.02] border border-white/5 overflow-hidden"
                      >
                        <div className="grid grid-cols-3 gap-3 mb-3">
                          <div>
                            <label className="block text-[10px] text-gray-400 mb-1">نوع البطاقة</label>
                            <select
                              value={newCard.brand}
                              onChange={(e) => setNewCard((c) => ({ ...c, brand: e.target.value }))}
                              className="w-full px-3 py-2 text-sm rounded-lg bg-white/[0.03] border border-white/10 text-white focus:outline-none focus:border-purple-500/50"
                            >
                              <option value="visa">Visa</option>
                              <option value="mastercard">Mastercard</option>
                              <option value="amex">Amex</option>
                            </select>
                          </div>
                          <div>
                            <label className="block text-[10px] text-gray-400 mb-1">آخر 4 أرقام</label>
                            <input
                              type="text"
                              maxLength={4}
                              value={newCard.last4}
                              onChange={(e) => setNewCard((c) => ({ ...c, last4: e.target.value.replace(/\D/g, '') }))}
                              className="w-full px-3 py-2 text-sm rounded-lg bg-white/[0.03] border border-white/10 text-white focus:outline-none focus:border-purple-500/50"
                              placeholder="1234"
                            />
                          </div>
                          <div>
                            <label className="block text-[10px] text-gray-400 mb-1">تاريخ الانتهاء</label>
                            <input
                              type="text"
                              maxLength={5}
                              value={newCard.expiry}
                              onChange={(e) => setNewCard((c) => ({ ...c, expiry: e.target.value }))}
                              className="w-full px-3 py-2 text-sm rounded-lg bg-white/[0.03] border border-white/10 text-white focus:outline-none focus:border-purple-500/50"
                              placeholder="MM/YY"
                            />
                          </div>
                        </div>
                        <button
                          onClick={handleAddCard}
                          className="px-4 py-2 rounded-lg bg-purple-600 hover:bg-purple-500 text-white text-xs font-medium transition-all"
                        >
                          إضافة البطاقة
                        </button>
                      </motion.div>
                    )}
                  </AnimatePresence>

                  {profile.creditCards.length === 0 && !showAddCard && (
                    <p className="text-sm text-gray-500 text-center py-6">
                      لا توجد بطاقات مضافة. أضف بطاقتك الأولى لإدارة مدفوعاتك بسهولة.
                    </p>
                  )}

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <AnimatePresence>
                      {profile.creditCards.map((card) => (
                        <CreditCardPreview
                          key={card.id}
                          card={card}
                          onRemove={handleRemoveCard}
                          onSetDefault={handleSetDefaultCard}
                        />
                      ))}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.div>
            )}

            {activeTab === 'delete' && (
              <motion.div
                key="delete"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
              >
                <div className="glass-card p-6 border-red-500/20">
                  <h2 className="text-lg font-semibold text-red-400 mb-3 flex items-center gap-2">
                    <AlertTriangle className="w-5 h-5" />
                    حذف الحساب
                  </h2>
                  <p className="text-sm text-gray-400 mb-4 leading-relaxed">
                    حذف حسابك يؤدي إلى إزالة جميع بياناتك بشكل نهائي ولا يمكن التراجع عن هذا الإجراء.
                    جميع اشتراكاتك النشطة ستلغى، وستفقد الوصول إلى جميع الأقسام الحصرية.
                  </p>
                  <div className="bg-red-500/10 border border-red-500/20 rounded-xl p-4 mb-4">
                    <p className="text-xs text-red-300 flex items-start gap-2">
                      <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                      هذا الإجراء نهائي ولا يمكن التراجع عنه. يرجى التأكد من رغبتك في حذف الحساب بشكل كامل.
                    </p>
                  </div>
                  <div className="space-y-3 max-w-sm">
                    <div>
                      <label htmlFor="delete-confirm" className="block text-xs text-gray-400 mb-1.5">تأكيد الحذف</label>
                      <input
                        id="delete-confirm"
                        type="text"
                        value={deleteConfirm}
                        onChange={(e) => setDeleteConfirm(e.target.value)}
                        placeholder='اكتب "حذف" للتأكيد'
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-red-500/5 border border-red-500/30 text-white placeholder:text-red-400/50 focus:outline-none focus:border-red-500/70 transition-all"
                      />
                    </div>
                    <div>
                      <label htmlFor="delete-password" className="block text-xs text-gray-400 mb-1.5">كلمة المرور الحالية</label>
                      <input
                        id="delete-password"
                        type="password"
                        value={deletePassword}
                        onChange={(e) => setDeletePassword(e.target.value)}
                        placeholder="أدخل كلمة المرور"
                        className="w-full px-4 py-2.5 text-sm rounded-xl bg-red-500/5 border border-red-500/30 text-white placeholder:text-red-400/50 focus:outline-none focus:border-red-500/70 transition-all"
                      />
                    </div>
                    <button
                      onClick={handleDeleteAccount}
                      disabled={deleting || deleteConfirm !== 'حذف' || !deletePassword}
                      className="px-6 py-2.5 rounded-xl bg-gradient-to-l rtl:bg-gradient-to-r from-red-600 to-rose-600 text-white text-sm font-semibold shadow-lg shadow-red-500/30 hover:shadow-red-500/50 transition-all disabled:opacity-50 flex items-center gap-2"
                    >
                      {deleting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Trash2 className="w-4 h-4" />}
                      حذف الحساب
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}
