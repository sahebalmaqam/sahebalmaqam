import { describe, it, expect } from 'vitest';
import { SECTION_IDS, type SectionId } from '@/shared/constants/section-ids';
import { SECTIONS, getSection, NAV_ITEMS } from '@/shared/lib/sections-data';
import {
  PRIMARY_NAV,
  SECONDARY_CATEGORIES,
  GATED_SECTIONS,
  AUTH_SECTIONS,
} from '@/shared/constants/navigation';

describe('SECTION_IDS', () => {
  it('has 54 section IDs (53 + home)', () => {
    const ids = Object.values(SECTION_IDS);
    expect(ids.length).toBe(54);
  });

  it('all values are unique strings', () => {
    const values = Object.values(SECTION_IDS);
    const unique = new Set(values);
    expect(unique.size).toBe(values.length);
  });

  it('has home as first entry', () => {
    expect(SECTION_IDS.HOME).toBe('home');
  });
});

describe('SECTIONS metadata', () => {
  it('has 53 sections (excluding home)', () => {
    expect(SECTIONS).toHaveLength(53);
  });

  it('all section IDs are valid SectionId types', () => {
    for (const section of SECTIONS) {
      expect(typeof section.id).toBe('string');
      expect(section.id.length).toBeGreaterThan(0);
    }
  });

  it('each section has required fields', () => {
    for (const section of SECTIONS) {
      expect(section.name).toBeTruthy();
      expect(section.shortDesc).toBeTruthy();
      expect(section.icon).toBeTruthy();
      expect(section.gradient).toBeTruthy();
      expect(section.accentColor).toBeTruthy();
      expect(section.tags.length).toBeGreaterThan(0);
    }
  });

  it('getSection returns undefined for home', () => {
    expect(getSection('home')).toBeUndefined();
  });

  it('getSection returns section for valid ID', () => {
    const section = getSection('basir');
    expect(section).toBeDefined();
    expect(section!.name).toBe('بصير');
  });

  it('getSection returns undefined for invalid ID', () => {
    expect(getSection('nonexistent' as SectionId)).toBeUndefined();
  });
});

describe('navigation constants', () => {
  it('PRIMARY_NAV has 10 items', () => {
    expect(PRIMARY_NAV).toHaveLength(10);
  });

  it('PRIMARY_NAV starts with home', () => {
    expect(PRIMARY_NAV[0]).toBe('home');
  });

  it('SECONDARY_CATEGORIES has 4 categories', () => {
    expect(SECONDARY_CATEGORIES).toHaveLength(4);
  });

  it('each category has sections', () => {
    for (const cat of SECONDARY_CATEGORIES) {
      expect(cat.sections.length).toBeGreaterThan(0);
      expect(cat.name).toBeTruthy();
      expect(cat.color).toBeTruthy();
    }
  });

  it('GATED_SECTIONS does not contain home', () => {
    expect(GATED_SECTIONS).not.toContain('home');
  });

  it('GATED_SECTIONS does not contain duplicates', () => {
    const unique = new Set(GATED_SECTIONS);
    expect(unique.size).toBe(GATED_SECTIONS.length);
  });

  it('AUTH_SECTIONS contains dashboard', () => {
    expect(AUTH_SECTIONS).toContain('dashboard');
  });

  it('NAV_ITEMS has all sections', () => {
    expect(NAV_ITEMS.length).toBeGreaterThanOrEqual(54);
  });
});
