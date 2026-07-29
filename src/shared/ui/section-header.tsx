'use client';

import { motion } from 'framer-motion';
import { SectionMeta } from '@/shared/lib/sections-data';

interface SectionHeaderProps {
  section: SectionMeta;
  children?: React.ReactNode;
}

export function SectionHeader({ section, children }: SectionHeaderProps) {
  return (
    <div className="relative mb-8" >
      {/* Background glow */}
      <div
        className="absolute inset-0 -z-10 opacity-30 blur-3xl"
        style={{
          background: `radial-gradient(ellipse at center, ${section.accentColor}30 0%, transparent 70%)`,
        }}
      />

      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="flex flex-col items-center text-center"
      >
        {/* Title */}
        <h1 className="text-4xl sm:text-5xl lg:text-6xl font-extrabold mb-4 text-white tracking-tight">
          {section.name}
        </h1>

        {/* Short description */}
        <p className="text-lg sm:text-xl text-white mb-4 font-medium">
          {section.shortDesc}
        </p>

        {/* Long description */}
        <p className="max-w-3xl text-white/60 text-base sm:text-lg leading-relaxed">
          {section.longDesc}
        </p>

        {/* Tags */}
        <div className="flex flex-wrap items-center justify-center gap-2 mt-6">
          {section.tags.map((tag) => (
            <span key={tag} className="tag-chip stagger-item">
              {tag}
            </span>
          ))}
        </div>

        {children}
      </motion.div>
    </div>
  );
}
