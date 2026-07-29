import type { SectionId } from './section-ids';

export interface NavCategory {
  name: string;
  color: string;
  glow: string;
  sections: SectionId[];
}

export const PRIMARY_NAV: SectionId[] = [
  'home',
  'basir',
  'sodfa',
  'alabraj',
  'altarot',
  'tafsiralahlam',
  'qiraatalkaf',
  'qiraatalfanjan',
  'treasure',
  'doorofreturn',
];

export const SECONDARY_CATEGORIES: NavCategory[] = [
  {
    name: 'التنجيم والطالع',
    color: '#a855f7',
    glow: 'rgba(168, 85, 247, 0.15)',
    sections: [
      'numerology', 'abjad', 'humandesign', 'astral', 'astralbody',
      'medicalastrology', 'electional', 'weddingcalendar', 'cosmicnumbers',
      'wheel',
    ],
  },
  {
    name: 'الطاقة والشفاء',
    color: '#14b8a6',
    glow: 'rgba(20, 184, 166, 0.15)',
    sections: [
      'chakras', 'energycleansing', 'aurareading', 'soundhealing',
      'wombsounds', 'bioenergy', 'quantum', 'energyhealing', 'energygates',
      'energyweights', 'watermemory', 'fengshui', 'geneticpatterns',
    ],
  },
  {
    name: 'الروحانيات والتطوير الذاتي',
    color: '#f0c040',
    glow: 'rgba(240, 192, 64, 0.15)',
    sections: [
      'shadowwork', 'soulreversals', 'intentions', 'openendings',
      'akashic', 'cosmicmemory', 'humanspectrum',
      'cosmicreflections', 'emcolors', 'astrocontracts', 'sacredgeometry',
    ],
  },
  {
    name: 'الكون والطاقة الكونية',
    color: '#06b6d4',
    glow: 'rgba(6, 182, 212, 0.15)',
    sections: [
      'karma', 'dimensions', 'cosmicpulses', 'spiritualseasons',
      'cosmicmessages', 'shadowplanets', 'timegates', 'energycalendar',
      'nameselection',
    ],
  },
];

export const GATED_SECTIONS: SectionId[] = [
  'basir', 'alabraj', 'altarot', 'tafsiralahlam',
  'qiraatalkaf', 'qiraatalfanjan', 'wheel', 'treasure', 'sodfa',
  'numerology', 'chakras', 'intentions', 'shadowwork', 'akashic', 'humandesign',
  'energycleansing', 'aurareading', 'astral',
  'soundhealing', 'abjad',
  'fengshui', 'medicalastrology', 'cosmicnumbers',
  'cosmicpulses', 'spiritualseasons', 'energygates', 'cosmicmessages', 'shadowplanets',
  'soulreversals', 'humanspectrum', 'karma', 'quantum', 'bioenergy', 'dimensions',
  'cosmicmemory', 'geneticpatterns', 'emcolors', 'electional', 'astrocontracts',
  'watermemory', 'energycalendar', 'nameselection', 'energyhealing', 'sacredgeometry',
  'cosmicreflections', 'weddingcalendar', 'astralbody', 'timegates', 'wombsounds',
  'energyweights', 'openendings', 'doorofreturn',
];

export const AUTH_SECTIONS: SectionId[] = ['dashboard'];
