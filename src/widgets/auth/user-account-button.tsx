'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  LogOut, Crown, Calendar, LayoutDashboard,
  ChevronLeft,
} from 'lucide-react';
import { useAuthStore } from '@/shared/lib/auth-store';
import { useSectionStore } from '@/shared/lib/section-store';
import { AuthModal } from '@/widgets/auth/auth-modal';
import { SubscriptionModal } from '@/widgets/auth/subscription-modal';
import { PLANS } from '@/shared/lib/plans';

interface UserAccountButtonProps {
  variant?: 'navbar' | 'compact';
}

export function UserAccountButton({ variant = 'navbar' }: UserAccountButtonProps) {
  const user = useAuthStore((s) => s.user);
  const logout = useAuthStore((s) => s.logout);
  const loading = useAuthStore((s) => s.loading);
  const fetchSession = useAuthStore((s) => s.fetchSession);
  const setSection = useSectionStore((s) => s.setSection);
  const [menuOpen, setMenuOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [subOpen, setSubOpen] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'register'>('login');

  useEffect(() => {
    fetchSession();
  }, [fetchSession]);

  if (loading) {
    return (
      <div className="flex items-center gap-2">
        <div className="w-16 h-8 bg-white/5 rounded-lg animate-pulse" />
        <div className="w-20 h-8 bg-white/5 rounded-lg animate-pulse" />
      </div>
    );
  }

  const handleLogout = async () => {
    await logout();
    setMenuOpen(false);
  };

  // If not logged in, show login/register buttons
  if (!user) {
    return (
      <>
        <div className="flex items-center gap-2">
          <button
            onClick={() => {
              setAuthMode('login');
              setAuthOpen(true);
            }}
            className="hidden sm:block px-3 py-1.5 rounded-lg text-sm text-gray-300 hover:text-white hover:bg-white/5 transition-all"
          >
            دخول
          </button>
          <button
            onClick={() => {
              setAuthMode('register');
              setAuthOpen(true);
            }}
            className="px-4 py-1.5 rounded-lg bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600 text-white text-sm font-semibold shadow-lg shadow-purple-500/20 hover:shadow-purple-500/40 transition-all"
          >
            اشترك الآن
          </button>
        </div>
        <AuthModal open={authOpen} onOpenChange={setAuthOpen} initialMode={authMode} />
      </>
    );
  }

  // Logged in - show user menu
  const planData = PLANS.find((p) => p.id === user.subscriptionTier);
  const isActive = user.subscriptionStatus === 'active';

  return (
    <>
      <div className="relative">
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="flex items-center gap-2 p-1 rounded-xl hover:bg-white/5 transition-all"
          aria-expanded={menuOpen}
          aria-haspopup="true"
          aria-label="قائمة الحساب"
        >
          <div className="relative">
            {user.avatar && (/^https?:\/\//.test(user.avatar) || user.avatar.startsWith('/')) ? (
              <img
                src={user.avatar}
                alt={user.name || 'مستخدم'}
                className="w-8 h-8 rounded-full border border-white/10"
                onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
              />
            ) : (
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-xs font-bold text-white ${
                  isActive
                    ? 'bg-gradient-to-br from-amber-400 to-orange-600'
                    : 'bg-gradient-to-br from-purple-500 to-blue-500'
                }`}
              >
                {(user.name?.[0] || user.email?.[0] || 'م').toUpperCase()}
              </div>
            )}
            {isActive && (
              <div className="absolute -bottom-0.5 -end-0.5 w-3 h-3 rounded-full bg-emerald-400 border-2 border-[#0a0a0f]" />
            )}
          </div>
          {variant === 'navbar' && (
            <div className="hidden sm:block text-start">
              <p className="text-xs font-medium text-white leading-tight max-w-[100px] truncate">
                {user.name || user.email?.split('@')[0]}
              </p>
              <p className="text-[10px] text-gray-400 leading-tight">
                {isActive ? planData?.nameAr || 'مشترك' : 'حساب مجاني'}
              </p>
            </div>
          )}
        </button>

        {/* Dropdown menu */}
        <AnimatePresence>
          {menuOpen && (
            <>
              <div className="fixed inset-0 z-40" onClick={() => setMenuOpen(false)} />
              <motion.div
                initial={{ opacity: 0, y: -10, scale: 0.95 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -10, scale: 0.95 }}
                transition={{ duration: 0.15 }}
                className="absolute top-full end-0 mt-2 w-64 glass-card glow-border p-4 z-50 modal-scroll max-h-[70vh] overflow-y-auto overflow-x-hidden"
                
              >
                {/* User info */}
                <div className="pb-3 mb-3 border-b border-white/5">
                  <p className="text-sm font-semibold text-white">{user.name || 'مستخدم'}</p>
                  <p className="text-xs text-gray-400 truncate">{user.email || user.phone}</p>
                  {isActive && (
                    <div className="mt-2 inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-500/15 text-amber-300 text-[10px] font-medium">
                      <Crown className="w-3 h-3" />
                      {planData?.nameAr}
                    </div>
                  )}
                </div>

                {/* Menu items */}
                <div className="space-y-1">
                  {/* Dashboard link */}
                  <button
                    onClick={() => {
                      setSection('dashboard');
                      setMenuOpen(false);
                    }}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-gray-300 hover:text-white hover:bg-white/5 text-sm transition-all"
                  >
                    <LayoutDashboard className="w-4 h-4" />
                    لوحة التحكم
                  </button>

                  {!isActive && (
                    <button
                      onClick={() => {
                        setSubOpen(true);
                        setMenuOpen(false);
                      }}
                      className="w-full flex items-center justify-between gap-2 px-3 py-2 rounded-lg bg-gradient-to-l rtl:bg-gradient-to-r from-amber-500/10 to-orange-600/10 border border-amber-500/20 text-amber-300 text-sm hover:bg-amber-500/15 transition-all"
                    >
                      <span className="flex items-center gap-2">
                        <Crown className="w-4 h-4" />
                        ترقية الاشتراك
                      </span>
                      <ChevronLeft className="w-3 h-3 rtl:rotate-180" />
                    </button>
                  )}

                  {isActive && (
                    <div className="px-3 py-2 rounded-lg bg-white/[0.02] border border-white/5">
                      <div className="flex items-center gap-2 text-xs text-gray-400 mb-1">
                        <Calendar className="w-3 h-3" />
                        ينتهي في
                      </div>
                      <p className="text-xs text-white">
                        {user.subscriptionExpiry
                          ? new Date(user.subscriptionExpiry).toLocaleDateString('ar-EG-u-nu-latn', {
                              year: 'numeric',
                              month: 'long',
                              day: 'numeric',
                            })
                          : '-'}
                      </p>
                    </div>
                  )}

                  <button
                    onClick={handleLogout}
                    className="w-full flex items-center gap-2 px-3 py-2 rounded-lg text-gray-400 hover:text-red-400 hover:bg-red-500/10 text-sm transition-all"
                  >
                    <LogOut className="w-4 h-4" />
                    تسجيل الخروج
                  </button>
                </div>
              </motion.div>
            </>
          )}
        </AnimatePresence>
      </div>

      <SubscriptionModal open={subOpen} onOpenChange={setSubOpen} />
    </>
  );
}
