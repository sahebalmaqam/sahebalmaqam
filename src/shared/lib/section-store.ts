'use client';

import { create } from 'zustand';
import { SECTION_IDS } from '@/shared/constants/section-ids';
import type { SectionId } from '@/shared/constants/section-ids';

export type { SectionId };

const VALID_SECTIONS: SectionId[] = Object.values(SECTION_IDS).filter((v): v is SectionId => v !== 'home');

function getSectionFromUrl(): SectionId {
  if (typeof window === 'undefined') return 'home';
  const params = new URLSearchParams(window.location.search);
  const sectionParam = params.get('section');
  if (sectionParam && (VALID_SECTIONS as readonly string[]).includes(sectionParam)) return sectionParam as SectionId;
  const slug = window.location.pathname.replace(/^\//, '');
  if (slug && (VALID_SECTIONS as readonly string[]).includes(slug)) return slug as SectionId;
  return 'home';
}

interface SectionState {
  activeSection: SectionId;
  setSection: (section: SectionId) => void;
  goToHome: () => void;
}

export const useSectionStore = create<SectionState>()((set, get) => ({
  activeSection: 'home',
  setSection: (section) => {
    const prev = get().activeSection;
    if (prev === section) return;
    set({ activeSection: section });
    if (typeof window !== 'undefined') {
      const path = section === 'home' ? '/' : `/${section}`;
      window.history.pushState({ section }, '', path);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },
  goToHome: () => {
    const prev = get().activeSection;
    if (prev === 'home') return;
    set({ activeSection: 'home' });
    if (typeof window !== 'undefined') {
      window.history.pushState({ section: 'home' }, '', '/');
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  },
}));

declare global {
  var __sectionPopstateAttached: ((e: PopStateEvent) => void) | undefined;
}

if (typeof window !== 'undefined') {
  if (globalThis.__sectionPopstateAttached) {
    window.removeEventListener('popstate', globalThis.__sectionPopstateAttached);
  }
  const handler = (e: PopStateEvent) => {
    const section = e.state?.section || getSectionFromUrl();
    if (!(VALID_SECTIONS as readonly string[]).includes(section) && section !== 'home') return;
    const current = useSectionStore.getState().activeSection;
    if (section !== current) {
      useSectionStore.setState({ activeSection: section });
      const path = section === 'home' ? '/' : `/${section}`;
      if (window.location.pathname + window.location.search !== path) {
        window.history.replaceState({ section }, '', path);
      }
    }
  };
  window.addEventListener('popstate', handler);
  globalThis.__sectionPopstateAttached = handler;
}
