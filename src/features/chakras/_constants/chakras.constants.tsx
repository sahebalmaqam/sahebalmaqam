import { Flame, Droplets, Mountain, Wind, Orbit, Sun, Brain } from 'lucide-react';
import type { ElementIconMap } from '../_types/chakras.types';

export const CHAKRA_COLORS = { root: '#dc2626', sacral: '#f59e0b', solar: '#eab308', heart: '#22c55e', throat: '#06b6d4', thirdEye: '#6366f1', crown: '#a855f7' } as const;
export const CHAKRA_NAMES = { root: 'شاكرا الجذر', sacral: 'شاكرا العجز', solar: 'شاكرا الضفيرة الشمسية', heart: 'شاكرا القلب', throat: 'شاكرا الحلق', thirdEye: 'شاكرا العين الثالثة', crown: 'شاكرا التاج' } as const;

export const ELEMENT_ICONS: ElementIconMap = {
  'النار': <Flame className="w-3.5 h-3.5" />,
  'الماء': <Droplets className="w-3.5 h-3.5" />,
  'الأرض': <Mountain className="w-3.5 h-3.5" />,
  'الهواء': <Wind className="w-3.5 h-3.5" />,
  'الأثير': <Orbit className="w-3.5 h-3.5" />,
  'الضوء': <Sun className="w-3.5 h-3.5" />,
  'الفكر': <Brain className="w-3.5 h-3.5" />,
};
