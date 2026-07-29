'use client';

import { useEffect, useSyncExternalStore } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  X, Settings, Sun, Zap, Type, Palette, RotateCcw,
  Check,
} from 'lucide-react';
import { toast } from 'sonner';
import { useIsRtl } from '@/shared/hooks/use-rtl';
import { useBodyScrollLock } from '@/shared/hooks/use-body-scroll-lock';

export interface UserSettings {
  themeIntensity: 'subtle' | 'normal' | 'vibrant';
  fontSize: 'small' | 'normal' | 'large';
  animations: boolean;
}

const DEFAULT_SETTINGS: UserSettings = {
  themeIntensity: 'normal',
  fontSize: 'normal',
  animations: true,
};

const STORAGE_KEY = 'saheb-settings';

function saveSettings(s: UserSettings) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(s));
    window.dispatchEvent(new Event('settings-changed'));
  } catch {
    /* ignore */
  }
}

/* useSyncExternalStore-based settings reader */
function subscribeSettings(cb: () => void) {
  window.addEventListener('storage', cb);
  window.addEventListener('settings-changed', cb);
  return () => {
    window.removeEventListener('storage', cb);
    window.removeEventListener('settings-changed', cb);
  };
}

function getSettingsSnapshot(): string {
  if (typeof window === 'undefined') return JSON.stringify(DEFAULT_SETTINGS);
  return localStorage.getItem(STORAGE_KEY) ?? JSON.stringify(DEFAULT_SETTINGS);
}

function getSettingsServerSnapshot(): string {
  return JSON.stringify(DEFAULT_SETTINGS);
}

/* Apply settings to document root as data attributes */
function applySettings(s: UserSettings) {
  if (typeof document === 'undefined') return;
  const root = document.documentElement;
  root.setAttribute('data-theme-intensity', s.themeIntensity);
  root.setAttribute('data-font-size', s.fontSize);
  root.setAttribute('data-animations', String(s.animations));

  // Font size scaling
  const sizeMap = { small: '14px', normal: '16px', large: '18px' };
  root.style.fontSize = sizeMap[s.fontSize];

  // Animation toggle
  if (!s.animations) {
    root.style.setProperty('--anim-multiplier', '0');
  } else {
    root.style.setProperty('--anim-multiplier', '1');
  }
}

/* ============================================================
   SettingsPanel - User customization modal
   ============================================================ */
interface SettingsPanelProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function SettingsPanel({ open, onOpenChange }: SettingsPanelProps) {
  // Use useSyncExternalStore to read settings reactively without setState-in-effect
  const rawSettings = useSyncExternalStore(subscribeSettings, getSettingsSnapshot, getSettingsServerSnapshot);

  let parsed: UserSettings = DEFAULT_SETTINGS;
  try {
    parsed = { ...DEFAULT_SETTINGS, ...JSON.parse(rawSettings) };
  } catch {
    parsed = DEFAULT_SETTINGS;
  }
  const settings = parsed;

  // Apply settings to DOM whenever they change
  useEffect(() => {
    applySettings(settings);
  }, [settings]);

  const update = <K extends keyof UserSettings>(key: K, value: UserSettings[K]) => {
    const next = { ...settings, [key]: value };
    saveSettings(next);
  };

  const handleReset = () => {
    saveSettings(DEFAULT_SETTINGS);
    toast.success('تم إعادة ضبط الإعدادات');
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
          className="fixed inset-0 z-[60] flex items-center justify-center p-4 bg-black/70 backdrop-blur-md"
          onClick={() => onOpenChange(false)}
        >
          <motion.div
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ scale: 0.9, opacity: 0, y: 20 }}
            transition={{ type: 'spring', stiffness: 300, damping: 30 }}
            onClick={(e) => e.stopPropagation()}
            className="glass-card glow-border w-full max-w-md max-h-[85vh] overflow-y-auto overflow-x-hidden modal-scroll"
            role="dialog"
            aria-modal="true"
            aria-label="الإعدادات"
            
          >
            {/* Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between p-6 border-b border-white/5 bg-[#0a0a0f]/80 backdrop-blur-xl">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-purple-500 to-blue-500 flex items-center justify-center shadow-lg shadow-purple-500/30">
                  <Settings className="w-5 h-5 text-white" />
                </div>
                <div>
                  <h2 className="text-lg font-bold text-white">الإعدادات</h2>
                  <p className="text-xs text-gray-400">خصص تجربتك في صاحب المقام</p>
                </div>
              </div>
              <button
                onClick={() => onOpenChange(false)}
                className="p-2 rounded-lg hover:bg-white/5 transition-colors text-gray-400 hover:text-white"
                aria-label="إغلاق"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 space-y-6">
              {/* Theme Intensity */}
              <SettingSection icon={<Palette className="w-4 h-4" />} title="كثافة الألوان" desc="تحكم في شدة التأثيرات الضوئية">
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { v: 'subtle', label: 'خفيفة' },
                    { v: 'normal', label: 'عادية' },
                    { v: 'vibrant', label: 'قوية' },
                  ] as const).map((opt) => (
                    <button
                      key={opt.v}
                      onClick={() => update('themeIntensity', opt.v)}
                      className={`relative py-2.5 px-3 rounded-xl text-sm font-medium transition-all ${
                        settings.themeIntensity === opt.v
                          ? 'bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600/30 to-blue-600/30 border border-purple-500/40 text-white'
                          : 'bg-white/[0.02] border border-white/5 text-gray-400 hover:bg-white/5'
                      }`}
                    >
                      {settings.themeIntensity === opt.v && (
                        <Check className="absolute top-1.5 end-1.5 w-3 h-3 text-purple-300" />
                      )}
                      {opt.label}
                    </button>
                  ))}
                </div>
              </SettingSection>

              {/* Font Size */}
              <SettingSection icon={<Type className="w-4 h-4" />} title="حجم الخط" desc="اضبط حجم النص لراحة قراءتك">
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { v: 'small', label: 'صغير', size: 'text-xs' },
                    { v: 'normal', label: 'عادي', size: 'text-sm' },
                    { v: 'large', label: 'كبير', size: 'text-base' },
                  ] as const).map((opt) => (
                    <button
                      key={opt.v}
                      onClick={() => update('fontSize', opt.v)}
                      className={`relative py-2.5 px-3 rounded-xl font-medium transition-all ${opt.size} ${
                        settings.fontSize === opt.v
                          ? 'bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600/30 to-blue-600/30 border border-purple-500/40 text-white'
                          : 'bg-white/[0.02] border border-white/5 text-gray-400 hover:bg-white/5'
                      }`}
                    >
                      {settings.fontSize === opt.v && (
                        <Check className="absolute top-1.5 end-1.5 w-3 h-3 text-purple-300" />
                      )}
                      {opt.label}
                    </button>
                  ))}
                </div>
              </SettingSection>

              {/* Toggle Switches */}
              <SettingSection icon={<Sun className="w-4 h-4" />} title="التأثيرات البصرية" desc="تحكم في العناصر الديناميكية">
                <div className="space-y-2">
                  <ToggleRow
                    icon={<Zap className="w-4 h-4 text-purple-400" />}
                    label="الحركات والمؤثرات"
                    desc="انتقالات وتأثيرات بصرية"
                    checked={settings.animations}
                    onChange={(v) => update('animations', v)}
                  />
                </div>
              </SettingSection>

              {/* Reset Button */}
              <div className="pt-4 border-t border-white/5">
                <button
                  onClick={handleReset}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-white/[0.02] border border-white/5 text-gray-400 hover:text-white hover:bg-white/5 transition-all text-sm font-medium"
                >
                  <RotateCcw className="w-4 h-4" />
                  إعادة ضبط الإعدادات
                </button>
              </div>

              {/* Footer note */}
              <p className="text-xs text-gray-500 text-center leading-relaxed">
                يتم حفظ إعداداتك محلياً على جهازك. مسح بيانات المتصفح سيعيد الإعدادات للوضع الافتراضي.
              </p>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* Helper components */
function SettingSection({ icon, title, desc, children }: { icon: React.ReactNode; title: string; desc: string; children: React.ReactNode }) {
  return (
    <div>
      <div className="flex items-center gap-2 mb-3">
        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center text-purple-300">
          {icon}
        </div>
        <div>
          <h3 className="text-sm font-semibold text-white">{title}</h3>
          <p className="text-xs text-gray-500">{desc}</p>
        </div>
      </div>
      {children}
    </div>
  );
}

function ToggleRow({ icon, label, desc, checked, onChange }: { icon: React.ReactNode; label: string; desc: string; checked: boolean; onChange: (v: boolean) => void }) {
  const isRtl = useIsRtl();
  return (
    <button
      onClick={() => onChange(!checked)}
      className="w-full flex items-center justify-between p-3 rounded-xl bg-white/[0.02] border border-white/5 hover:bg-white/5 transition-all text-start"
    >
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-lg bg-white/5 flex items-center justify-center">
          {icon}
        </div>
        <div>
          <div className="text-sm font-medium text-white">{label}</div>
          <div className="text-xs text-gray-500">{desc}</div>
        </div>
      </div>
      <div
        className={`relative w-11 h-6 rounded-full transition-colors ${
          checked ? 'bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-blue-600' : 'bg-white/10'
        }`}
      >
        <motion.div
          animate={{ x: checked ? (isRtl ? -20 : 20) : 0 }}
          transition={{ type: 'spring', stiffness: 500, damping: 30 }}
          className="absolute top-0.5 start-0.5 w-5 h-5 rounded-full bg-white shadow-md"
        />
      </div>
    </button>
  );
}

/* Hook for other components to read settings */
export function useUserSettings(): UserSettings {
  const rawSettings = useSyncExternalStore(subscribeSettings, getSettingsSnapshot, getSettingsServerSnapshot);
  try {
    return { ...DEFAULT_SETTINGS, ...JSON.parse(rawSettings) };
  } catch {
    return DEFAULT_SETTINGS;
  }
}
