import { ZODIAC_SIGNS } from '@/shared/lib/data/zodiac-data';
import { getSection } from '@/shared/lib/sections-data';

export const sectionMeta = getSection('sodfa')!;

export function zSign(id: string) {
  return ZODIAC_SIGNS.find((s) => s.id === id);
}

export function zodiacName(id: string): string {
  return zSign(id)?.name ?? '—';
}

export function zodiacSymbol(id: string): string {
  return zSign(id)?.symbol ?? '?';
}

export function avatarUrl(name: string): string {
  const safe = encodeURIComponent(name.split(' ')[0] || name.charAt(0));
  return `https://ui-avatars.com/api/?name=${safe}&background=c026d3&color=fff&size=128&bold=true`;
}
