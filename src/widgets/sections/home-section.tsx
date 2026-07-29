'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import {
  Sun, ChevronDown, MessageCircle, Compass,
  Moon, Eye, Hand, Coffee, Dices, MapPin, Heart,
  // Spiritual sections icons
  Hash, CircleDot, Target, BookOpen, GitBranch, Wind,
  Rocket, Music, Type, User,
  // Cosmic sections icons
  Scale, Atom, Activity, Layers, Brain, Radio, Calendar,
  Map, Mail, Globe,
  // Advanced sections icons
  Home as HomeIcon, Stethoscope, Calculator, Dna, Palette,
  Clock, FileSignature, Droplet, CalendarDays, BadgeCheck,
  HeartHandshake, Hexagon, Aperture, Settings,
  RotateCw, Box, CalendarCheck, Crown,
  // New section icons
  Sparkles, Wand, CloudMoon,
} from 'lucide-react';
import { SECTIONS } from '@/shared/lib/sections-data';
import { useSectionStore, SectionId } from '@/shared/lib/section-store';
import {
  StatsDashboard,
  FeaturedZodiacCard,
} from '@/widgets/sections/home-widgets';
import { HeroCarousel } from '@/widgets/sections/hero-carousel';

const SECTION_ICONS: Record<SectionId, React.ReactNode> = {
  home: <Sun className="w-6 h-6" />,
  // Original sections
  basir: <MessageCircle className="w-7 h-7" />,
  alabraj: <Sparkles className="w-7 h-7" />,
  altarot: <Wand className="w-7 h-7" />,
  tafsiralahlam: <CloudMoon className="w-7 h-7" />,
  qiraatalkaf: <Hand className="w-7 h-7" />,
  qiraatalfanjan: <Coffee className="w-7 h-7" />,
  wheel: <Dices className="w-7 h-7" />,
  treasure: <MapPin className="w-7 h-7" />,
  sodfa: <Heart className="w-7 h-7" />,
  // Spiritual sections
  numerology: <Hash className="w-7 h-7" />,
  chakras: <CircleDot className="w-7 h-7" />,
  intentions: <Target className="w-7 h-7" />,
  shadowwork: <Eye className="w-7 h-7" />,
  akashic: <BookOpen className="w-7 h-7" />,
  humandesign: <GitBranch className="w-7 h-7" />,
  energycleansing: <Wind className="w-7 h-7" />,
  aurareading: <Eye className="w-7 h-7" />,
  astral: <Rocket className="w-7 h-7" />,
  soundhealing: <Music className="w-7 h-7" />,
  abjad: <Type className="w-7 h-7" />,
  // Cosmic sections
  karma: <Scale className="w-7 h-7" />,
  quantum: <Atom className="w-7 h-7" />,
  bioenergy: <Activity className="w-7 h-7" />,
  dimensions: <Layers className="w-7 h-7" />,
  cosmicmemory: <Brain className="w-7 h-7" />,
  cosmicpulses: <Radio className="w-7 h-7" />,
  spiritualseasons: <Calendar className="w-7 h-7" />,
  energygates: <Map className="w-7 h-7" />,
  cosmicmessages: <Mail className="w-7 h-7" />,
  shadowplanets: <Globe className="w-7 h-7" />,
  soulreversals: <Moon className="w-7 h-7" />,
  // Advanced sections
  fengshui: <HomeIcon className="w-7 h-7" />,
  medicalastrology: <Stethoscope className="w-7 h-7" />,
  cosmicnumbers: <Calculator className="w-7 h-7" />,
  geneticpatterns: <Dna className="w-7 h-7" />,
  emcolors: <Palette className="w-7 h-7" />,
  electional: <Clock className="w-7 h-7" />,
  astrocontracts: <FileSignature className="w-7 h-7" />,
  watermemory: <Droplet className="w-7 h-7" />,
  energycalendar: <CalendarDays className="w-7 h-7" />,
  nameselection: <BadgeCheck className="w-7 h-7" />,
  energyhealing: <HeartHandshake className="w-7 h-7" />,
  sacredgeometry: <Hexagon className="w-7 h-7" />,
  cosmicreflections: <Aperture className="w-7 h-7" />,
  openendings: <RotateCw className="w-7 h-7" />,
  astralbody: <User className="w-7 h-7" />,
  energyweights: <Box className="w-7 h-7" />,
  weddingcalendar: <CalendarCheck className="w-7 h-7" />,
  timegates: <Clock className="w-7 h-7" />,
  humanspectrum: <Crown className="w-7 h-7" />,
  wombsounds: <Droplet className="w-7 h-7" />,
  dashboard: <Settings className="w-7 h-7" />,
  doorofreturn: <HeartHandshake className="w-7 h-7" />,
};

export function HomeSection() {
  const setSection = useSectionStore((s) => s.setSection);

  return (
    <div className="relative" >
      {/* HERO SECTION */}
      <section className="relative pt-0 pb-16 sm:pb-20 overflow-x-clip cosmic-grid">
        {/* Static gradient background */}
        <div className="absolute inset-0 bg-gradient-to-r rtl:bg-gradient-to-l from-purple-600/5 via-blue-600/5 to-purple-600/5 pointer-events-none" />

        {/* معرض الصور المتحرك — أسفل البانر العلوي بـ 1 سم */}
        <HeroCarousel />

        {/* صندوق "فضاء وعي..." — يتجاوز حدود المادة */}
        <div className="relative mt-[1cm] mb-[1cm] z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.25 }}
            className="flex justify-center"
          >
            <div className="glass-card glow-border-cyan px-8 sm:px-10 py-4 sm:py-5 rounded-2xl max-w-2xl mx-4 sm:mx-auto shadow-[0_0_40px_rgba(6,182,212,0.15)] border border-cyan-500/20">
              <p className="text-lg sm:text-xl text-cyan-200 font-semibold tracking-wide text-center">
                فضاء وعي يتجاوز حدود المادة إلى حيث تلتقي الحكمة بالسر
              </p>
            </div>
          </motion.div>
        </div>

        <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          {/* Two CTA Boxes */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.4 }}
            className="grid grid-cols-1 sm:grid-cols-2 gap-4 max-w-2xl mx-auto mb-12"
          >
            <Link
              href="/basir"
              onClick={(e) => {
                if (e.button === 0 && !e.ctrlKey && !e.metaKey) {
                  e.preventDefault();
                  setSection('basir');
                }
              }}
              className="group relative overflow-hidden rounded-2xl p-5 sm:p-6               bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600/20 to-violet-600/20 border border-purple-500/30 hover:border-purple-400/50 transition-all hover:scale-[1.02] block"
            >
              <div className="absolute inset-0 bg-gradient-to-l rtl:bg-gradient-to-r from-purple-600/0 to-purple-600/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-orange-600 flex items-center justify-center shadow-lg shadow-amber-500/30">
                    <MessageCircle className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-lg font-bold text-white">تحدث مع بصير</span>
                </div>
                <ChevronDown className="w-5 h-5 text-purple-300 rotate-90 rtl:-rotate-90 group-hover:-translate-x-1 rtl:group-hover:translate-x-1 transition-transform" />
              </div>
            </Link>

            <button
              onClick={() => {
                document.getElementById('sections-grid')?.scrollIntoView({ behavior: 'smooth' });
              }}
              className="group relative overflow-hidden rounded-2xl p-5 sm:p-6 bg-gradient-to-l rtl:bg-gradient-to-r from-amber-500/15 to-yellow-500/15 border border-amber-500/30 hover:border-amber-400/50 transition-all hover:scale-[1.02]"
            >
              <div className="absolute inset-0 bg-gradient-to-l rtl:bg-gradient-to-r from-amber-500/0 to-amber-500/10 opacity-0 group-hover:opacity-100 transition-opacity" />
              <div className="relative flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="w-11 h-11 rounded-xl bg-gradient-to-br from-amber-400 to-yellow-600 flex items-center justify-center shadow-lg shadow-amber-500/30">
                    <Compass className="w-6 h-6 text-white" />
                  </div>
                  <span className="text-lg font-bold text-white">اكتشف المزيد</span>
                </div>
                <ChevronDown className="w-5 h-5 text-amber-300 rotate-90 rtl:-rotate-90 group-hover:-translate-x-1 rtl:group-hover:translate-x-1 transition-transform" />
              </div>
            </button>
          </motion.div>

          {/* Scroll hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1 }}
            className="flex flex-col items-center gap-2 text-gray-500"
          >
            <span className="text-xs">اكتشف الأقسام</span>
            <div>
              <ChevronDown className="w-5 h-5" />
            </div>
          </motion.div>
        </div>
      </section>

      {/* SECTIONS GRID */}
      <section id="sections-grid" className="relative py-12 px-4 sm:px-6 lg:px-8 cosmic-grid-subtle">
        <div className="max-w-[1400px] mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-section-title text-white mb-3">
              أقسام المنصة
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              تسعة أبواب تفتح لك عوالم من المعرفة الروحانية والفلكية والرمزية
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {SECTIONS.map((section, idx) => (
              <motion.div
                key={section.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: Math.min(idx * 0.05, 0.5) }}
                whileHover={{ y: -8 }}
                className="flex h-full"
              >
                <Link
                  href={`/${section.id}`}
                  onClick={(e) => {
                    if (e.button === 0 && !e.ctrlKey && !e.metaKey) {
                      e.preventDefault();
                      setSection(section.id);
                    }
                  }}
                  className="block group glass-card card-shimmer glow-border-gold p-5 text-start relative overflow-hidden w-full transition-all duration-300 flex flex-col min-h-[270px] h-full"
                >
                  {/* Hover glow */}
                  <div
                    className="absolute -inset-1 -z-10 opacity-0 group-hover:opacity-30 blur-2xl transition-opacity duration-500"
                    style={{
                      background: `radial-gradient(circle at center, ${section.accentColor}, transparent 70%)`,
                    }}
                  />

                  {/* Icon */}
                  <div
                    className={`w-12 h-12 rounded-xl ${section.iconClass} flex items-center justify-center mb-3 shadow-lg transition-transform duration-300 group-hover:scale-110 group-hover:rotate-3`}
                    style={{ boxShadow: `0 8px 30px ${section.accentColor}30` }}
                  >
                    <div className="text-white">{SECTION_ICONS[section.id]}</div>
                  </div>

                  {/* Title */}
                  <h3 className="text-xl font-bold text-gold mb-2 group-hover:text-yellow-300 transition-colors">
                    {section.name}
                  </h3>

                  {/* Description */}
                  <p className="text-sm text-gray-400 leading-relaxed mb-4 line-clamp-3 flex-1">
                    {section.shortDesc}
                  </p>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-1.5">
                    {section.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] px-2 py-1 rounded-full bg-white/5 border border-white/5 text-gray-400"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Arrow indicator */}
                  <div className="absolute top-6 end-6 opacity-0 group-hover:opacity-100 transition-opacity">
                    <div
                      className="w-8 h-8 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: `${section.accentColor}20` }}
                    >
                      <ChevronDown className="w-4 h-4 rotate-90 rtl:-rotate-90" style={{ color: section.accentColor }} />
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* DAILY WIDGETS SECTION - New */}
      <section className="py-12 px-4 sm:px-6 lg:px-8 relative cosmic-grid-subtle">
        <div className="max-w-6xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-10"
          >
            <h2 className="text-section-title text-white mb-3">
              إشراقات يومية
            </h2>
            <p className="text-gray-400 max-w-2xl mx-auto">
              رسالة روحانية، برجك الفلكي، وكل ما يخص رحلتك في مكان واحد
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            <FeaturedZodiacCard />
          </div>

          <StatsDashboard />
        </div>
      </section>

      {/* صندوق وصف الموقع */}
      <section className="py-16 px-4 sm:px-6 lg:px-8">
        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="glass-card glow-border-gold p-8 sm:p-12 text-center"
          >
            <Eye className="w-12 h-12 mx-auto mb-6 text-purple-400" />
            <h2 className="text-section-title text-white mb-4">
              صاحب المقام
            </h2>
            <p className="text-gray-400 max-w-3xl mx-auto leading-relaxed mb-6">
              منصة متخصصة في العلوم الميتافيزيقية والفلكية والروحانية. نقدم محتوى معرفي عميق يعتمد على التحليل والفهم والبحث في أسرار الكون والإنسان.
            </p>
            <p className="text-gray-500 max-w-2xl mx-auto text-sm">
              تاروت، أحلام، أبراج، طاقة، كف، فنجان، هندسة مقدسة، أصوات شافية، تصميم بشري، توافق زواج، بوابات زمنية... وأكثر.
            </p>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
