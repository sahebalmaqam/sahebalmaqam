'use client';

import React, { useState, useEffect, useMemo, Suspense } from 'react';
import { MotionConfig, AnimatePresence, motion } from 'framer-motion';
import { Navbar } from '@/widgets/layout/navbar';
import { Footer } from '@/widgets/layout/footer';
import { HomeSection } from '@/widgets/sections/home-section';
import { useSectionStore } from '@/shared/lib/section-store';
import type { SectionId } from '@/shared/lib/section-store';
import {
  FloatingActions,
  WelcomeBackToast,
  KeyboardShortcuts,
} from '@/widgets/layout/enhancements';
import { GlobalSearchModal } from '@/widgets/layout/global-search';
import { SettingsPanel } from '@/widgets/layout/settings-panel';
import { ReadingHistoryModal } from '@/widgets/layout/reading-history';
import { useAuthStore } from '@/shared/lib/auth-store';
import { SubscriptionGuard } from '@/widgets/auth/subscription-guard';
import { GATED_SECTIONS, AUTH_SECTIONS } from '@/shared/constants/navigation';
import { NAV_ITEMS } from '@/shared/lib/sections-data';
import { SectionErrorBoundary } from '@/shared/ui/error-boundary';
import { BackToTop } from '@/shared/ui/back-to-top';
import { BackToHomeBanner } from '@/shared/ui/back-to-home-banner';
import { ReadingProgressBar } from '@/shared/ui/reading-progress';

// Lazy-loaded section components using React.lazy
const SECTION_COMPONENTS: Record<string, React.LazyExoticComponent<React.ComponentType>> = {
  basir: React.lazy(() => import('@/features/basir').then(m => ({ default: m.BasirSection }))),
  alabraj: React.lazy(() => import('@/features/alabraj').then(m => ({ default: m.AlabrajSection }))),
  altarot: React.lazy(() => import('@/features/altarot').then(m => ({ default: m.AltarotSection }))),
  tafsiralahlam: React.lazy(() => import('@/features/tafsiralahlam').then(m => ({ default: m.TafsirAlahlamSection }))),
  qiraatalkaf: React.lazy(() => import('@/features/qiraatalkaf').then(m => ({ default: m.QiraatAlkafSection }))),
  qiraatalfanjan: React.lazy(() => import('@/features/qiraatalfanjan').then(m => ({ default: m.QiraatAlfanjanSection }))),
  wheel: React.lazy(() => import('@/features/wheel').then(m => ({ default: m.WheelSection }))),
  treasure: React.lazy(() => import('@/features/treasure').then(m => ({ default: m.TreasureSection }))),
  sodfa: React.lazy(() => import('@/features/sodfa').then(m => ({ default: m.SodfaSection }))),
  numerology: React.lazy(() => import('@/features/numerology').then(m => ({ default: m.NumerologySection }))),
  chakras: React.lazy(() => import('@/features/chakras').then(m => ({ default: m.ChakrasSection }))),
  intentions: React.lazy(() => import('@/features/intentions').then(m => ({ default: m.IntentionsSection }))),
  shadowwork: React.lazy(() => import('@/features/shadowwork').then(m => ({ default: m.ShadowworkSection }))),
  akashic: React.lazy(() => import('@/features/akashic').then(m => ({ default: m.AkashicSection }))),
  humandesign: React.lazy(() => import('@/features/humandesign').then(m => ({ default: m.HumandesignSection }))),
  energycleansing: React.lazy(() => import('@/features/energy-cleansing').then(m => ({ default: m.EnergyCleansingSection }))),
  aurareading: React.lazy(() => import('@/features/aura').then(m => ({ default: m.AuraSection }))),
  astral: React.lazy(() => import('@/features/astral').then(m => ({ default: m.AstralSection }))),
  soundhealing: React.lazy(() => import('@/features/sound-healing').then(m => ({ default: m.SoundHealingSection }))),
  abjad: React.lazy(() => import('@/features/abjad').then(m => ({ default: m.AbjadSection }))),
  fengshui: React.lazy(() => import('@/features/fengshui').then(m => ({ default: m.FengshuiSection }))),
  medicalastrology: React.lazy(() => import('@/features/medical-astrology').then(m => ({ default: m.MedicalAstrologySection }))),
  cosmicnumbers: React.lazy(() => import('@/features/cosmic-numbers').then(m => ({ default: m.CosmicNumbersSection }))),
  cosmicpulses: React.lazy(() => import('@/features/cosmic-pulses').then(m => ({ default: m.CosmicPulsesSection }))),
  spiritualseasons: React.lazy(() => import('@/features/spiritual-seasons').then(m => ({ default: m.SpiritualSeasonsSection }))),
  energygates: React.lazy(() => import('@/features/energy-gates').then(m => ({ default: m.EnergyGatesSection }))),
  cosmicmessages: React.lazy(() => import('@/features/cosmic-messages').then(m => ({ default: m.CosmicMessagesSection }))),
  shadowplanets: React.lazy(() => import('@/features/shadow-planets').then(m => ({ default: m.ShadowPlanetsSection }))),
  soulreversals: React.lazy(() => import('@/features/soul-reversals').then(m => ({ default: m.SoulReversalsSection }))),
  humanspectrum: React.lazy(() => import('@/features/human-spectrum').then(m => ({ default: m.HumanSpectrumSection }))),
  karma: React.lazy(() => import('@/features/karma').then(m => ({ default: m.KarmaSection }))),
  quantum: React.lazy(() => import('@/features/quantum').then(m => ({ default: m.QuantumSection }))),
  bioenergy: React.lazy(() => import('@/features/bioenergy').then(m => ({ default: m.BioenergySection }))),
  dimensions: React.lazy(() => import('@/features/dimensions').then(m => ({ default: m.DimensionsSection }))),
  cosmicmemory: React.lazy(() => import('@/features/cosmic-memory').then(m => ({ default: m.CosmicMemorySection }))),
  geneticpatterns: React.lazy(() => import('@/features/genetic-patterns').then(m => ({ default: m.GeneticPatternsSection }))),
  emcolors: React.lazy(() => import('@/features/em-colors').then(m => ({ default: m.EmColorsSection }))),
  electional: React.lazy(() => import('@/features/electional').then(m => ({ default: m.ElectionalSection }))),
  astrocontracts: React.lazy(() => import('@/features/astro-contracts').then(m => ({ default: m.AstroContractsSection }))),
  watermemory: React.lazy(() => import('@/features/water-memory').then(m => ({ default: m.WaterMemorySection }))),
  energycalendar: React.lazy(() => import('@/features/energy-calendar').then(m => ({ default: m.EnergyCalendarSection }))),
  nameselection: React.lazy(() => import('@/features/name-selection').then(m => ({ default: m.NameSelectionSection }))),
  energyhealing: React.lazy(() => import('@/features/energy-healing').then(m => ({ default: m.EnergyHealingSection }))),
  sacredgeometry: React.lazy(() => import('@/features/sacred-geometry').then(m => ({ default: m.SacredGeometrySection }))),
  cosmicreflections: React.lazy(() => import('@/features/cosmic-reflections').then(m => ({ default: m.CosmicReflectionsSection }))),
  weddingcalendar: React.lazy(() => import('@/features/wedding-calendar').then(m => ({ default: m.WeddingCalendarSection }))),
  astralbody: React.lazy(() => import('@/features/astral-body').then(m => ({ default: m.AstralBodySection }))),
  timegates: React.lazy(() => import('@/features/time-gates').then(m => ({ default: m.TimeGatesSection }))),
  wombsounds: React.lazy(() => import('@/features/womb-sounds').then(m => ({ default: m.WombSoundsSection }))),
  energyweights: React.lazy(() => import('@/features/energy-weights').then(m => ({ default: m.EnergyWeightsSection }))),
  openendings: React.lazy(() => import('@/features/open-endings').then(m => ({ default: m.OpenEndingsSection }))),
  doorofreturn: React.lazy(() => import('@/features/door-of-return').then(m => ({ default: m.DoorOfReturnSection }))),
  dashboard: React.lazy(() => import('@/features/dashboard').then(m => ({ default: m.DashboardSection }))),
};

// Lazy section renderer using React.lazy + Suspense
function LazySection({ sectionId }: { sectionId: string }) {
  const Comp = SECTION_COMPONENTS[sectionId];

  if (!Comp) {
    // Unknown section
    return <div className="text-center text-gray-400 py-20">قسم غير معروف</div>;
  }

  return (
    <SectionErrorBoundary>
      <Suspense fallback={
        <div className="flex items-center justify-center min-h-[60vh]" >
          <div className="text-center">
            <div className="w-16 h-16 mx-auto mb-4 rounded-full border-2 border-purple-500/30 border-t-purple-500 animate-spin" />
            <p className="text-gray-400 text-sm">جارٍ التحميل...</p>
          </div>
        </div>
      }>
        <Comp />
      </Suspense>
    </SectionErrorBoundary>
  );
}

const SECTION_NAMES = Object.fromEntries(
  NAV_ITEMS.map((item) => [item.id, item.name])
);

export default function Home() {
  const activeSection = useSectionStore((s) => s.activeSection);
  const [searchOpen, setSearchOpen] = useState(false);
  const [settingsOpen, setSettingsOpen] = useState(false);
  const [historyOpen, setHistoryOpen] = useState(false);
  const fetchSession = useAuthStore((s) => s.fetchSession);

  // Read initial section from URL on mount
  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const sectionParam = params.get('section');
    if (sectionParam && (Object.keys(SECTION_COMPONENTS) as string[]).includes(sectionParam) && sectionParam !== activeSection) {
      useSectionStore.setState({ activeSection: sectionParam as SectionId });
      return;
    }
    const slug = window.location.pathname.replace(/^\//, '');
    if (slug && (Object.keys(SECTION_COMPONENTS) as string[]).includes(slug) && slug !== activeSection) {
      useSectionStore.setState({ activeSection: slug as SectionId });
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  useEffect(() => {
    fetchSession();
  }, [fetchSession]);

  const sectionContent = useMemo(() => {
    if (activeSection === 'home') {
      return <HomeSection />;
    }
    return <LazySection key={activeSection} sectionId={activeSection} />;
  }, [activeSection]);

  const isGated = GATED_SECTIONS.includes(activeSection);
  const isAuthOnly = AUTH_SECTIONS.includes(activeSection);
  const sectionName = SECTION_NAMES[activeSection] || '';

  return (
    <MotionConfig reducedMotion="user">
    <div className="min-h-screen flex flex-col bg-[#0a0a0f]">
      <WelcomeBackToast />
      <KeyboardShortcuts onOpenSearch={() => setSearchOpen(true)} onOpenSettings={() => setSettingsOpen(true)} onOpenHistory={() => setHistoryOpen(true)} />

      <Navbar />
      <BackToHomeBanner />
      <main id="main-content" className="flex-1 relative stagger-in">
        <AnimatePresence mode="wait">
          <motion.div
            key={activeSection}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.4 }}
            className="section-reveal"
          >
            {isGated ? (
              <SubscriptionGuard sectionName={sectionName}>
                {sectionContent}
              </SubscriptionGuard>
            ) : isAuthOnly ? (
              <SubscriptionGuard sectionName={sectionName} requireSubscription={false}>
                {sectionContent}
              </SubscriptionGuard>
            ) : (
              sectionContent
            )}
          </motion.div>
        </AnimatePresence>
      </main>
      <Footer />

      <FloatingActions onOpenSearch={() => setSearchOpen(true)} onOpenSettings={() => setSettingsOpen(true)} onOpenHistory={() => setHistoryOpen(true)} />

      <GlobalSearchModal open={searchOpen} onOpenChange={setSearchOpen} />
      <SettingsPanel open={settingsOpen} onOpenChange={setSettingsOpen} />
      <ReadingHistoryModal open={historyOpen} onOpenChange={setHistoryOpen} />
      <BackToTop />
      <ReadingProgressBar />
    </div>
    </MotionConfig>
  );
}
