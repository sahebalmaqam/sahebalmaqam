'use client';

import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { useSectionStore } from '@/shared/lib/section-store';
import { getSection } from '@/shared/lib/sections-data';
import { SECTION_ICONS } from '@/shared/lib/section-icons';
import { cn } from '@/shared/lib/utils';

export function BackToHomeBanner() {
  const activeSection = useSectionStore((s) => s.activeSection);
  const goToHome = useSectionStore((s) => s.goToHome);

  if (activeSection === 'home') return null;

  const sectionMeta = getSection(activeSection);
  const accentColor = sectionMeta?.accentColor ?? '#8b5cf6';
  const Icon = SECTION_ICONS[activeSection];

  return (
    <motion.div
      initial={{ opacity: 0, y: -10 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="w-full px-4 sm:px-6 lg:px-8 pt-2 pb-2"
    >
      <div className="max-w-[1400px] mx-auto text-center">
        <motion.button
          onClick={goToHome}
          whileHover={{ scale: 1.01 }}
          whileTap={{ scale: 0.99 }}
          className="hero-shimmer inline-flex items-center justify-center gap-2.5 px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base transition-all cursor-pointer"
          style={{
            background: `linear-gradient(135deg, ${accentColor}15, ${accentColor}08)`,
            border: `1px solid ${accentColor}40`,
            color: accentColor,
            boxShadow: `0 4px 24px ${accentColor}12, inset 0 1px 0 rgba(255,255,255,0.05)`,
          }}
          aria-label="العودة للرئيسية"
        >
          <ArrowRight className="w-4 h-4 rtl:rotate-180" />
          العودة للرئيسية
        </motion.button>

        {Icon && (
          <motion.div
            initial={{ scale: 0, rotate: -180 }}
            animate={{ scale: 1, rotate: 0 }}
            transition={{ type: 'spring', stiffness: 200, damping: 20, delay: 0.2 }}
            className={cn(
              'w-16 h-16 rounded-xl flex items-center justify-center mx-auto mt-4 shadow-lg',
              sectionMeta?.iconClass,
            )}
            style={{ boxShadow: `0 8px 30px ${accentColor}30` }}
          >
            <div className="text-white">
              <Icon className="w-8 h-8" />
            </div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
}
