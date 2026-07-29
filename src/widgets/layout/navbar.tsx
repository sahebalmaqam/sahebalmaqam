'use client';

import { useState, useEffect, useRef, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X, ChevronDown, LayoutGrid } from 'lucide-react';
import { useSectionStore, SectionId } from '@/shared/lib/section-store';
import { NAV_ITEMS } from '@/shared/lib/sections-data';
import { cn } from '@/shared/lib/utils';
import { useIsRtl } from '@/shared/hooks/use-rtl';
import { useBodyScrollLock } from '@/shared/hooks/use-body-scroll-lock';
import { UserAccountButton } from '@/widgets/auth/user-account-button';
import { SiteLogo } from '@/shared/ui/site-logo';
import { PRIMARY_NAV, SECONDARY_CATEGORIES } from '@/shared/constants/navigation';

// Build a quick lookup map for section metadata
const SECTION_MAP = new Map(NAV_ITEMS.map((item) => [item.id, item.name]));

function getSectionName(id: SectionId): string {
  return SECTION_MAP.get(id) ?? id;
}

export function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [openCategory, setOpenCategory] = useState<string | null>(null);
  const moreRef = useRef<HTMLDivElement>(null);
  const activeSection = useSectionStore((s) => s.activeSection);
  const setSection = useSectionStore((s) => s.setSection);
  const isRtl = useIsRtl();

  useEffect(() => {
    let rafId = 0;
    const handleScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => setScrolled(window.scrollY > 20));
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => { window.removeEventListener('scroll', handleScroll); cancelAnimationFrame(rafId); };
  }, []);

  // Close "المزيد" dropdown on outside click
  useEffect(() => {
    if (!moreOpen) return;
    const handler = (e: MouseEvent) => {
      if (moreRef.current && !moreRef.current.contains(e.target as Node)) {
        setMoreOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, [moreOpen]);

  // Lock body scroll when mobile drawer open
  useBodyScrollLock(isOpen);

  const handleNav = (id: SectionId) => {
    setSection(id);
    setIsOpen(false);
    setMoreOpen(false);
    setOpenCategory(null);
  };

  const isPrimaryActive = (id: SectionId) => activeSection === id;
  const isSecondaryActive = useMemo(
    () =>
      SECONDARY_CATEGORIES.some((cat) =>
        cat.sections.includes(activeSection),
      ),
    [activeSection],
  );

  return (
    <>
      <header
        className={cn(
          'fixed top-0 start-0 end-0 z-50 transition-all duration-500',
          scrolled
            ? 'bg-[#0a0a0f]/85 backdrop-blur-xl border-b border-white/5 shadow-lg shadow-purple-900/10'
            : 'bg-[#0a0a0f]/60 backdrop-blur-md border-b border-white/[0.03]',
        )}
        style={{
          boxShadow: scrolled
            ? '0 1px 0 rgba(139, 92, 246, 0.25), 0 8px 24px -8px rgba(0, 0, 0, 0.6)'
            : '0 1px 0 rgba(139, 92, 246, 0.15)',
        }}
      >
        <nav className="max-w-[1400px] mx-auto px-3 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16 sm:h-[4.5rem] gap-2">
            {/* Logo - Right side in RTL */}
            <SiteLogo onClick={() => handleNav('home')} />

            {/* Desktop Navigation */}
            <div className="hidden lg:flex items-center gap-2 flex-1 justify-center">
              {/* Unified navigation container for all 10 sections */}
              <div
                className="flex items-center gap-0.5 rounded-2xl px-2 py-1 glow-border-cyan overflow-visible"
                style={{
                  background: 'linear-gradient(135deg, rgba(139,92,246,0.06), rgba(240,192,64,0.03), rgba(139,92,246,0.04))',
                }}
              >
                {PRIMARY_NAV.map((id) => (
                  <a
                    key={id}
                    href={id === 'home' ? '/' : `/${id}`}
                    onClick={(e) => {
                      if (e.button === 0 && !e.ctrlKey && !e.metaKey) {
                        e.preventDefault();
                        handleNav(id);
                      }
                    }}
                    className={cn(
                      'px-2.5 py-2 text-sm font-medium rounded-lg transition-all duration-300 whitespace-nowrap block glass-card no-hover',
                      isPrimaryActive(id)
                        ? 'text-white'
                        : 'text-gray-400 hover:text-white',
                    )}
                    aria-current={isPrimaryActive(id) ? 'page' : undefined}
                  >
                    {getSectionName(id)}
                  </a>
                ))}
              </div>

              {/* "المزيد" Dropdown */}
              <div ref={moreRef}>
                <button
                  onClick={() => setMoreOpen((v) => !v)}
                  className={cn(
                    'relative px-2.5 py-2 text-sm font-medium rounded-lg transition-all duration-300 flex items-center gap-1 whitespace-nowrap glass-card no-hover',
                    moreOpen || isSecondaryActive
                      ? 'text-white'
                      : 'text-gray-400 hover:text-white',
                  )}
                  aria-expanded={moreOpen}
                  aria-haspopup="true"
                >
                  <span className="flex items-center gap-1.5">
                    <LayoutGrid className="w-4 h-4" />
                    المزيد
                    <ChevronDown
                      className={cn(
                        'w-3.5 h-3.5 transition-transform duration-300',
                        moreOpen && 'rotate-180',
                      )}
                    />
                  </span>
                </button>

                <AnimatePresence>
                  {moreOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: -8, scale: 0.97 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: -8, scale: 0.97 }}
                      transition={{ duration: 0.18, ease: 'easeOut' }}
                      className="!absolute top-full end-0 mt-2 w-[680px] max-w-[calc(100vw-2rem)] glass-card glow-border p-3 z-50 no-hover modal-scroll"
                    >
                      <div className="grid grid-cols-2 gap-3 max-h-[70vh] overflow-y-auto overflow-x-hidden ps-1 custom-scroll modal-scroll">
                        {SECONDARY_CATEGORIES.map((cat) => (
                          <div
                            key={cat.name}
                            className="rounded-xl bg-white/[0.02] border border-white/5 p-3"
                            style={{
                              boxShadow: `inset 0 0 0 1px ${cat.color}10`,
                            }}
                          >
                            <div className="flex items-center gap-2 mb-2 pb-2 border-b border-white/5">
                              <span
                                className="w-2 h-2 rounded-full"
                                style={{
                                  backgroundColor: cat.color,
                                  boxShadow: `0 0 8px ${cat.color}`,
                                }}
                              />
                              <h4
                                className="text-xs font-bold tracking-wide"
                                style={{ color: cat.color }}
                              >
                                {cat.name}
                              </h4>
                              <span className="text-[10px] text-gray-500 me-auto">
                                {cat.sections.length}
                              </span>
                            </div>
                            <div className="space-y-0.5">
                                {cat.sections.map((sid) => {
                                  const active = activeSection === sid;
                                  return (
                                    <button
                                      key={sid}
                                      type="button"
                                      onClick={() => handleNav(sid)}
                                      className={cn(
                                        'w-full text-start px-2.5 py-1.5 rounded-md text-xs transition-all',
                                        active
                                          ? 'text-white font-semibold'
                                          : 'text-gray-400 hover:text-white hover:bg-white/5',
                                      )}
                                        style={
                                          active
                                            ? {
                                                background: `linear-gradient(${isRtl ? '270deg' : '90deg'}, ${cat.glow}, transparent)`,
                                                borderInlineEnd: `2px solid ${cat.color}`,
                                              }
                                            : { borderInlineEnd: '2px solid transparent' }
                                        }
                                    >
                                      {getSectionName(sid)}
                                    </button>
                                  );
                                })}
                            </div>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </div>

            {/* CTA + User Account + Mobile Menu Button */}
            <div className="flex items-center gap-2 shrink-0">
              <UserAccountButton />

              <button
                onClick={() => setIsOpen(!isOpen)}
                className="lg:hidden p-2 min-h-[44px] min-w-[44px] flex items-center justify-center rounded-lg hover:bg-white/5 transition-colors text-gray-300"
                aria-label="القائمة"
                aria-expanded={isOpen}
              >
                {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </nav>

        {/* Mobile Drawer */}
        <AnimatePresence>
          {isOpen && (
            <div key="mobile-drawer">
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.2 }}
                className="lg:hidden fixed inset-0 top-16 bg-black/60 backdrop-blur-sm z-40"
                onClick={() => setIsOpen(false)}
              />
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.25 }}
                className="lg:hidden fixed top-16 start-0 end-0 bottom-0 z-40 bg-[#0a0a0f]/97 backdrop-blur-xl border-t border-white/5 overflow-y-auto overflow-x-hidden custom-scroll modal-scroll"
                
              >
                <div className="px-4 py-4 pb-24">
                  {/* Primary quick links */}
                  <div className="mb-4">
                    <p className="text-[10px] font-bold text-gray-500 uppercase tracking-wider mb-2 px-1">
                      الأقسام الرئيسية
                    </p>
                    <div className="grid grid-cols-2 gap-2">
                      {PRIMARY_NAV.filter((id) => id !== 'home').map((id) => (
                        <a
                          key={id}
                          href={`/${id}`}
                          onClick={(e) => {
                            if (e.button === 0 && !e.ctrlKey && !e.metaKey) {
                              e.preventDefault();
                              handleNav(id);
                            }
                          }}
                          className={cn(
                            'px-3 py-2.5 rounded-xl text-sm font-medium text-start transition-all border block',
                            isPrimaryActive(id)
                              ? 'bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600/30 to-amber-600/20 border-purple-500/40 text-white'
                              : 'bg-white/[0.02] border-white/5 text-gray-300 hover:bg-white/5',
                          )}
                        >
                          {getSectionName(id)}
                        </a>
                      ))}
                    </div>
                  </div>

                  {/* Categorized sections */}
                  {SECONDARY_CATEGORIES.map((cat) => {
                    const expanded = openCategory === cat.name;
                    const hasActive = cat.sections.some(
                      (s) => activeSection === s,
                    );
                    return (
                      <div
                        key={cat.name}
                        className="mb-2 rounded-xl bg-white/[0.02] border border-white/5 overflow-hidden"
                        style={{
                          boxShadow: hasActive
                            ? `inset 0 0 0 1px ${cat.color}40`
                            : undefined,
                        }}
                      >
                        <button
                          onClick={() =>
                            setOpenCategory(expanded ? null : cat.name)
                          }
                          className="w-full flex items-center justify-between px-3 py-3"
                        >
                          <span className="flex items-center gap-2">
                            <span
                              className="w-2 h-2 rounded-full"
                              style={{
                                backgroundColor: cat.color,
                                boxShadow: `0 0 8px ${cat.color}`,
                              }}
                            />
                            <span
                              className="text-sm font-bold"
                              style={{ color: cat.color }}
                            >
                              {cat.name}
                            </span>
                          </span>
                          <span className="flex items-center gap-2">
                            <span className="text-[10px] text-gray-500">
                              {cat.sections.length}
                            </span>
                            <ChevronDown
                              className={cn(
                                'w-4 h-4 text-gray-400 transition-transform duration-300',
                                expanded && 'rotate-180',
                              )}
                            />
                          </span>
                        </button>
                        <AnimatePresence initial={false}>
                          {expanded && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: 'auto', opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.25 }}
                              className="overflow-hidden"
                            >
                              <div className="px-2 pb-2 space-y-0.5">
                                  {cat.sections.map((sid) => {
                                    const active = activeSection === sid;
                                    return (
                                      <button
                                        key={sid}
                                        type="button"
                                        onClick={() => handleNav(sid)}
                                        className={cn(
                                          'w-full text-start px-3 py-2 rounded-md text-sm transition-all',
                                          active
                                            ? 'text-white font-semibold'
                                            : 'text-gray-400 hover:text-white hover:bg-white/5',
                                        )}
                                        style={
                                          active
                                            ? {
                                                background: `linear-gradient(${isRtl ? '270deg' : '90deg'}, ${cat.glow}, transparent)`,
                                                borderInlineEnd: `2px solid ${cat.color}`,
                                              }
                                            : {
                                                borderInlineEnd: '2px solid transparent',
                                              }
                                        }
                                      >
                                        {getSectionName(sid)}
                                      </button>
                                    );
                                  })}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    );
                  })}

                  <button
                    type="button"
                    onClick={() => handleNav('basir')}
                    className="block w-full mt-3 px-4 py-3 rounded-xl bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600 to-amber-600 text-white text-sm font-semibold shadow-lg shadow-purple-500/30 text-center"
                  >
                    <span aria-hidden="true">✨</span> تحدث مع بصير
                  </button>
                </div>
              </motion.div>
            </div>
          )}
        </AnimatePresence>
      </header>
      {/* Spacer for fixed navbar */}
      <div className="h-16 sm:h-[4.5rem]" />
    </>
  );
}
