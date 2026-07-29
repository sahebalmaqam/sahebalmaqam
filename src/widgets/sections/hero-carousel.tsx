'use client';

import { useState, useEffect, useCallback, useMemo, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';
import Link from 'next/link';
import { useSectionStore } from '@/shared/lib/section-store';
import type { SectionId } from '@/shared/lib/section-store';
import { SECTIONS } from '@/shared/lib/sections-data';

// ── Slide images (Unsplash free license) ──────────────────

const SECTION_IMAGES: Record<string, string> = {
  basir: 'https://h.top4top.io/p_38542dt921.jpg',
  alabraj: 'https://f.top4top.io/p_3854wn8is1.jpg',
  altarot: 'https://images.unsplash.com/photo-1694144167581-8bc49479f6b7?w=1920&h=1080&fit=crop&q=80',
  tafsiralahlam: 'https://j.top4top.io/p_3854ug2wi1.png',
  qiraatalkaf: 'https://i.top4top.io/p_3854f2f6c1.png',
  qiraatalfanjan: 'https://i.top4top.io/p_3853f89dh1.jpg',
  wheel: 'https://h.top4top.io/p_3854ptxao1.png',
  treasure: 'https://images.unsplash.com/photo-1743715033222-412b6e6613db?w=1920&h=1080&fit=crop&q=80',
  sodfa: 'https://g.top4top.io/p_3853ffyb81.png',
  numerology: 'https://images.unsplash.com/photo-1509228468518-180dd4864904?w=1920&h=1080&fit=crop&q=80',
  chakras: 'https://images.unsplash.com/photo-1506126613408-eca07ce68773?w=1920&h=1080&fit=crop&q=80',
  intentions: 'https://images.unsplash.com/photo-1545389336-cf090694435e?w=1920&h=1080&fit=crop&q=80',
  shadowwork: 'https://images.unsplash.com/photo-1516410529446-2c777cb7366d?w=1920&h=1080&fit=crop&q=80',
  akashic: 'https://images.unsplash.com/photo-1507842217343-583bb7270b66?w=1920&h=1080&fit=crop&q=80',
  humandesign: 'https://b.top4top.io/p_3854k2s971.png',
  energycleansing: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&h=1080&fit=crop&q=80',
  aurareading: 'https://images.unsplash.com/photo-1768036479438-bcb9c9a8c2f2?w=1920&h=1080&fit=crop&q=80',
  astral: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&h=1080&fit=crop&q=80',
  soundhealing: 'https://images.unsplash.com/photo-1767328173806-cd46338aab6e?w=1920&h=1080&fit=crop&q=80',
  abjad: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1920&h=1080&fit=crop&q=80',
  fengshui: 'https://j.top4top.io/p_3854z5fvx1.png',
  medicalastrology: 'https://j.top4top.io/p_3854u0krl1.png',
  cosmicnumbers: 'https://g.top4top.io/p_3854csljo1.png',
  cosmicpulses: 'https://c.top4top.io/p_3854u4cv81.png',
  spiritualseasons: 'https://c.top4top.io/p_3854lq1131.png',
  energygates: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&h=1080&fit=crop&q=80',
  cosmicmessages: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?w=1920&h=1080&fit=crop&q=80',
  shadowplanets: 'https://images.unsplash.com/photo-1755838692094-49a97b9fb9ab?w=1920&h=1080&fit=crop&q=80',
  soulreversals: 'https://g.top4top.io/p_38548p3aa1.png',
  humanspectrum: 'https://e.top4top.io/p_3854pyyq61.png',
  karma: 'https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1920&h=1080&fit=crop&q=80',
  quantum: 'https://images.unsplash.com/photo-1766329710745-21f110fa2d62?w=1920&h=1080&fit=crop&q=80',
  bioenergy: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?w=1920&h=1080&fit=crop&q=80',
  dimensions: 'https://images.unsplash.com/photo-1771250824234-fc8248313204?w=1920&h=1080&fit=crop&q=80',
  cosmicmemory: 'https://images.unsplash.com/photo-1446813768824-b3730a9d5840?w=1920&h=1080&fit=crop&q=80',
  geneticpatterns: 'https://images.unsplash.com/photo-1757497392227-ddf0f8d3b053?w=1920&h=1080&fit=crop&q=80',
  emcolors: 'https://images.unsplash.com/photo-1761508266070-c9de4b4efc27?w=1920&h=1080&fit=crop&q=80',
  electional: 'https://images.unsplash.com/photo-1767971435165-b9a248388dae?w=1920&h=1080&fit=crop&q=80',
  astrocontracts: 'https://images.unsplash.com/photo-1772710954687-62a85f3a53ac?w=1920&h=1080&fit=crop&q=80',
  watermemory: 'https://images.unsplash.com/photo-1470071459604-3b5ec3a7fe05?w=1920&h=1080&fit=crop&q=80',
  energycalendar: 'https://images.unsplash.com/photo-1655464205726-b337f82ec270?w=1920&h=1080&fit=crop&q=80',
  nameselection: 'https://images.unsplash.com/photo-1524995997946-a1c2e315a42f?w=1920&h=1080&fit=crop&q=80',
  energyhealing: 'https://images.unsplash.com/photo-1767790692557-0ddb29cb9e7a?w=1920&h=1080&fit=crop&q=80',
  sacredgeometry: 'https://images.unsplash.com/photo-1509023464722-18d996393ca8?w=1920&h=1080&fit=crop&q=80',
  cosmicreflections: 'https://images.unsplash.com/photo-1516410529446-2c777cb7366d?w=1920&h=1080&fit=crop&q=80',
  weddingcalendar: 'https://images.unsplash.com/photo-1761201860209-67dc592eb706?w=1920&h=1080&fit=crop&q=80',
  astralbody: 'https://images.unsplash.com/photo-1462331940025-496dfbfc7564?w=1920&h=1080&fit=crop&q=80',
  timegates: 'https://images.unsplash.com/photo-1753809216224-5d3b7b54acc7?w=1920&h=1080&fit=crop&q=80',
  wombsounds: 'https://g.top4top.io/p_38545zq8y1.png',
  energyweights: 'https://images.unsplash.com/photo-1534796636912-3b95b3ab5986?w=1920&h=1080&fit=crop&q=80',
  openendings: 'https://images.unsplash.com/photo-1753809216224-5d3b7b54acc7?w=1920&h=1080&fit=crop&q=80',
  doorofreturn: 'https://h.top4top.io/p_3854capst1.png',
};

// ── Types ────────────────────────────────────────────────

interface Slide {
  id: string;
  sectionId: string;
  title: string;
  subtitle: string;
  accentColor: string;
  image: string;
}

// ── Component ────────────────────────────────────────────

export function HeroCarousel() {
  const [current, setCurrent] = useState(0);
  const [showText, setShowText] = useState(true);
  const setSection = useSectionStore((s) => s.setSection);

  const slides: Slide[] = useMemo(
    () => SECTIONS.filter(s => s.id !== 'dashboard').map((section) => ({
      id: section.id,
      sectionId: section.id,
      title: section.name,
      subtitle: section.shortDesc,
      accentColor: section.accentColor,
      image: SECTION_IMAGES[section.id] ?? '',
    })),
    [],
  );

  const total = slides.length;
  const next = useCallback(() => { setShowText(true); setCurrent(p => (p + 1) % total); }, [total]);
  const prev = useCallback(() => { setShowText(true); setCurrent(p => (p - 1 + total) % total); }, [total]);
  const goTo = useCallback((i: number) => { setShowText(true); setCurrent(i); }, []);

  // Hide text after 4s — navigation callbacks reset it to true
  useEffect(() => {
    const t = setTimeout(() => setShowText(false), 5500);
    return () => clearTimeout(t);
  }, [current]);

  // Auto-rotate every 11 seconds (5.5s text + 5.5s image) — pause when not visible
  const sectionRef = useRef<HTMLElement>(null);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const nextRef = useRef(next);

  useEffect(() => {
    nextRef.current = next;
  }, [next]);

  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          intervalRef.current = setInterval(() => nextRef.current(), 11000);
        } else if (intervalRef.current) {
          clearInterval(intervalRef.current);
          intervalRef.current = null;
        }
      },
      { threshold: 0.1 }
    );
    observer.observe(el);

    return () => {
      observer.disconnect();
      if (intervalRef.current) {
        clearInterval(intervalRef.current);
        intervalRef.current = null;
      }
    };
  }, []);

  const slide = slides[current];
  if (!slide) return null;

  return (
    <section ref={sectionRef} className="relative w-full py-0">
      {/* ── Full-width aurora glow background ── */}
      <div className="absolute inset-0 pointer-events-none z-0 overflow-hidden">
        <AnimatePresence mode="wait">
          <motion.div
            key={slide.id}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 1.5, ease: 'easeInOut' }}
            className="absolute inset-0"
          >
            <div className="absolute top-0 left-[5%] w-[50%] h-[75%] rounded-full blur-[120px]"
              style={{ background: 'radial-gradient(ellipse, rgba(139,92,246,0.18), transparent 70%)' }} />
            <div className="absolute top-[5%] right-[3%] w-[45%] h-[65%] rounded-full blur-[120px]"
              style={{ background: 'radial-gradient(ellipse, rgba(59,130,246,0.14), transparent 70%)' }} />
            <div className="absolute bottom-[5%] left-[20%] w-[60%] h-[50%] rounded-full blur-[110px]"
              style={{ background: 'radial-gradient(ellipse, rgba(240,192,64,0.08), transparent 70%)' }} />
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[40%] h-full rounded-full blur-[100px]"
              style={{ background: `radial-gradient(ellipse, ${slide.accentColor}22, transparent 70%)` }} />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* ── Carousel — full width ── */}
      <div className="relative z-10 w-full">
        <div
          className="relative w-full overflow-hidden"
          style={{ aspectRatio: '27/10' }}
        >
          {/* ── Image Slide with Ken Burns ── */}
          <AnimatePresence mode="wait">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 1.0, ease: 'easeInOut' }}
              className="absolute inset-0"
            >
              <motion.div
                className="w-full h-full"
                initial={{ scale: 1.05 }}
                animate={{ scale: 1 }}
                transition={{ duration: 10, ease: 'linear' }}
              >
                <img
                  src={slide.image}
                  alt={slide.title}
                  loading="lazy"
                  className="w-full h-full object-cover"
                  style={{ backgroundColor: '#0a0a0f' }}
                  onError={(e) => { (e.target as HTMLImageElement).style.display = 'none'; }}
                />
              </motion.div>
              {/* Accent color gradient overlay — minimal to let image show */}
              <div
                className="absolute inset-0"
                style={{
                  background: `linear-gradient(135deg, ${slide.accentColor}18 0%, transparent 40%), linear-gradient(to top, #0a0a0fcc 0%, #0a0a0f50 15%, transparent 40%)`,
                }}
              />
            </motion.div>
          </AnimatePresence>

          {/* ── Text Overlay — visible 4s then fades out ── */}
          <div className="absolute inset-0 flex items-center justify-center z-10 pointer-events-none">
            <motion.div
              key={slide.id}
              initial={{ opacity: 0, y: 30, scale: 0.92, filter: 'blur(12px)' }}
              animate={{ opacity: showText ? 1 : 0, y: showText ? 0 : -10, scale: showText ? 1 : 0.97, filter: showText ? 'blur(0px)' : 'blur(6px)' }}
              transition={showText
                ? { opacity: { duration: 0.5, ease: 'easeOut' }, y: { type: 'spring', stiffness: 120, damping: 14 }, scale: { type: 'spring', stiffness: 150, damping: 16 }, filter: { duration: 0.8, ease: 'easeOut' } }
                : { duration: 1.5, ease: [0.4, 0, 0.2, 1] }
              }
              className="text-center pointer-events-auto"
            >
                <div
                  className="hero-shimmer backdrop-blur-lg rounded-2xl px-8 sm:px-12 py-6 sm:py-8 flex flex-col items-center justify-center text-center"
                  style={{
                    width: 'min(600px, 85vw)',
                    minHeight: '220px',
                    background: `linear-gradient(135deg, ${slide.accentColor}0d, rgba(0,0,0,0.25))`,
                    border: `1px solid ${slide.accentColor}40`,
                    boxShadow: `0 0 15px ${slide.accentColor}18, 0 0 40px ${slide.accentColor}0a, inset 0 1px 0 rgba(255,255,255,0.05)`,
                  }}
                >
                  <h2 className="text-2xl sm:text-4xl lg:text-5xl font-extrabold text-white mb-2 tracking-tight">
                    {slide.title}
                  </h2>
                  <p className="text-sm sm:text-base lg:text-lg text-white max-w-lg mx-auto mb-5 leading-relaxed">
                    {slide.subtitle}
                  </p>
                  <Link
                    href={`/${slide.sectionId}`}
                    onClick={(e) => {
                      if (e.button === 0 && !e.ctrlKey && !e.metaKey) {
                        e.preventDefault();
                        setSection(slide.sectionId as SectionId);
                      }
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2 rounded-xl text-sm font-semibold transition-all duration-300 hover:scale-105 hover:shadow-lg"
                    style={{
                      background: `linear-gradient(135deg, ${slide.accentColor}30, ${slide.accentColor}15)`,
                      border: `1px solid ${slide.accentColor}50`,
                      color: slide.accentColor,
                      boxShadow: `0 4px 20px ${slide.accentColor}15`,
                    }}
                  >
                    اكتشف المزيد
                    <ChevronLeft className="w-4 h-4 rtl:rotate-180" />
                  </Link>
                </div>
              </motion.div>
          </div>

          {/* ── Navigation Arrows ── */}
          <button onClick={prev}
            className="absolute top-1/2 -translate-y-1/2 start-3 sm:start-5 w-9 h-9 sm:w-11 sm:h-11 rounded-full backdrop-blur-md bg-black/30 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-black/50 hover:border-white/20 transition-all z-10"
            aria-label="الشريحة السابقة">
            <ChevronRight className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>
          <button onClick={next}
            className="absolute top-1/2 -translate-y-1/2 end-3 sm:end-5 w-9 h-9 sm:w-11 sm:h-11 rounded-full backdrop-blur-md bg-black/30 border border-white/10 flex items-center justify-center text-white/60 hover:text-white hover:bg-black/50 hover:border-white/20 transition-all z-10"
            aria-label="الشريحة التالية">
            <ChevronLeft className="w-4 h-4 sm:w-5 sm:h-5" />
          </button>

          {/* ── Counter ── */}
          <div className="absolute top-3 sm:top-4 end-3 sm:end-4 z-10 px-2.5 py-1 rounded-full backdrop-blur-md bg-black/30 border border-white/[0.06] text-[11px] text-white/40 font-mono tabular-nums">
            {current + 1} / {total}
          </div>

          {/* ── Dots ── */}
          <div className="absolute bottom-5 sm:bottom-6 start-1/2 -translate-x-1/2 flex gap-1.5 z-10" role="tablist" aria-label="تنقل بين الشرائح">
            {slides.map((s, i) => (
              <button key={i} onClick={() => goTo(i)}
                className="group relative h-1.5 rounded-full transition-all duration-500"
                style={{ width: i === current ? 24 : 6, backgroundColor: i === current ? 'rgba(255,255,255,0.85)' : 'rgba(255,255,255,0.2)' }}
                role="tab"
                aria-selected={i === current}
                aria-label={`الانتقال إلى ${s.title}`}>
                {i === current && (
                  <span className="absolute inset-0 rounded-full animate-pulse"
                    style={{ boxShadow: `0 0 8px ${slide.accentColor}60` }} />
                )}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
