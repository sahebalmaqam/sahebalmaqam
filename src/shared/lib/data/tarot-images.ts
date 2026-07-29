/**
 * ربط بطاقات التاروت (78) بصور Rider-Waite-Smith الحقيقية
 * المصدر: https://github.com/mixvlad/TarotCards/tree/main/tarot/rider-waite/720px
 * جميع الصور في الملكية العامة (Public Domain) - Pamela Colman Smith, 1909
 */

export const TAROT_IMAGE_PATH = '/tarot/';

/** اسم ملف الصورة لكل بطاقة */
const MAJOR_IMAGE_MAP: Record<string, string> = {
  'the-fool': '00_Fool.jpg',
  'the-magician': '01_Magician.jpg',
  'the-high-priestess': '02_High_Priestess.jpg',
  'the-empress': '03_Empress.jpg',
  'the-emperor': '04_Emperor.jpg',
  'the-hierophant': '05_Hierophant.jpg',
  'the-lovers': '06_Lovers.jpg',
  'the-chariot': '07_Chariot.jpg',
  'strength': '08_Strength.jpg',
  'the-hermit': '09_Hermit.jpg',
  'wheel-of-fortune': '10_Wheel_of_Fortune.jpg',
  'justice': '11_Justice.jpg',
  'the-hanged-man': '12_Hanged_Man.jpg',
  'death': '13_Death.jpg',
  'temperance': '14_Temperance.jpg',
  'the-devil': '15_Devil.jpg',
  'the-tower': '16_Tower.jpg',
  'the-star': '17_Star.jpg',
  'the-moon': '18_Moon.jpg',
  'the-sun': '19_Sun.jpg',
  'judgement': '20_Judgement.jpg',
  'the-world': '21_World.jpg',
};

const SUIT_PREFIX: Record<string, string> = {
  cups: 'Cups',
  pentacles: 'Pents',
  swords: 'Swords',
  wands: 'Wands',
};

/**
 * ترجع مسار صورة البطاقة
 * @param cardId معرف البطاقة (مثلاً: the-fool, ace-of-cups)
 * @param suit نوع العائلة (major, cups, pentacles, swords, wands)
 * @param number رقم البطاقة
 */
export function getTarotImagePath(cardId: string, suit: string, number: number): string {
  if (suit === 'major') {
    const filename = MAJOR_IMAGE_MAP[cardId];
    if (!filename) return '';
    return `${TAROT_IMAGE_PATH}${filename}`;
  }

  const prefix = SUIT_PREFIX[suit];
  if (!prefix) return '';

  const numStr = String(number).padStart(2, '0');
  return `${TAROT_IMAGE_PATH}${prefix}${numStr}.jpg`;
}

/**
 * ترجع مسار صورة خلفية البطاقة (Cover)
 */
export function getTarotBackPath(): string {
  return `${TAROT_IMAGE_PATH}Cover.png`;
}
