// ============================================================
// حروف النور - Arabic Letters Science (Abjad) Data
// ============================================================

export interface ArabicLetter {
  /** Display letter (no diacritics) */
  letter: string;
  /** Position in the Arabic alphabet (1-28) */
  order: number;
  /** Standard Abjad (Jummal) value as a number */
  abjadValue: number;
  /** Abjad value displayed with Arabic-Indic numerals */
  arabicValue: string;
  /** Energetic meaning (one-liner) */
  energeticMeaning: string;
  /** Associated classical planet */
  planet: string;
  /** Associated classical element */
  element: string;
  /** Deeper spiritual significance */
  spiritualSignificance: string;
  /** What kind of names benefit from this letter */
  benefitForNames: string;
}

export interface LetterDivision {
  id: string;
  name: string;
  letters: string[];
  purpose: string;
  usage: string;
  description: string;
}

// ===== Arabic-Indic numerals helper =====
import { toArabicNumeral } from '@/shared/lib/utils';
export { toArabicNumeral };

// ============================================================
// Standard Abjad (Jummal) values — used by the calculator
// ============================================================
export const ABJAD_VALUES: Record<string, number> = {
  // Units (1-9)
  ا: 1, ب: 2, ج: 3, د: 4, ه: 5, و: 6, ز: 7, ح: 8, ط: 9,
  // Tens (10-90)
  ي: 10, ك: 20, ل: 30, م: 40, ن: 50, س: 60, ع: 70, ف: 80, ص: 90,
  // Hundreds (100-900)
  ق: 100, ر: 200, ش: 300, ت: 400, ث: 500, خ: 600, ذ: 700, ض: 800, ظ: 900,
  // Thousands (1000)
  غ: 1000,
};

// ============================================================
// Normalization map for letter variants (no diacritics needed)
// ============================================================
export const LETTER_NORMALIZE: Record<string, string> = {
  'أ': 'ا',
  'إ': 'ا',
  'آ': 'ا',
  'ٱ': 'ا',
  'ى': 'ي',
  'ؤ': 'و',
  'ئ': 'ي',
  'ة': 'ه',
  'ء': '',
};

// ============================================================
// ARABIC_LETTERS — all 28 letters of the Arabic alphabet
// (alphabetical order, with full Abjad metadata)
// ============================================================
export const ARABIC_LETTERS: ArabicLetter[] = [
  {
    letter: 'ا',
    order: 1,
    abjadValue: 1,
    arabicValue: '1',
    energeticMeaning: 'الوحدة والبداية والأصل',
    planet: 'الشمس',
    element: 'النار',
    spiritualSignificance:
      'يرمز للألوهية والوحدانية والبداية الأولى من التي خلق منها كل شيء',
    benefitForNames:
      'تنفع أصحاب الأسماء المبدوءة به أن يكونوا روادا وقادة يفتتحون المسارات',
  },
  {
    letter: 'ب',
    order: 2,
    abjadValue: 2,
    arabicValue: '2',
    energeticMeaning: 'الاثنينية والظهور والتكوين',
    planet: 'القمر',
    element: 'الماء',
    spiritualSignificance:
      'حرف البروز من العدم إلى الوجود يحمل طاقة الظهور والتكوين',
    benefitForNames:
      'تنفع من يبتدئ اسمه بها أن يكون صاحب حس مرهف وقلب رحيم',
  },
  {
    letter: 'ت',
    order: 3,
    abjadValue: 400,
    arabicValue: '400',
    energeticMeaning: 'التأكيد والتثبيت والكثرة',
    planet: 'عطارد',
    element: 'التراب',
    spiritualSignificance:
      'حرف التأنيث والتثبيت يحمل طاقة الصبر والإتقان',
    benefitForNames:
      'تنفع أصحابها في المهن الدقيقة التي تحتاج صبرا على العمل',
  },
  {
    letter: 'ث',
    order: 4,
    abjadValue: 500,
    arabicValue: '500',
    energeticMeaning: 'النماء والكثرة المباركة',
    planet: 'الزهرة',
    element: 'الهواء',
    spiritualSignificance:
      'حرف البركة والكثرة في الخير يحمل طاقة النماء المتواصل',
    benefitForNames:
      'تنفع أصحابها في الأعمال الزراعية والتجارية الرابحة',
  },
  {
    letter: 'ج',
    order: 5,
    abjadValue: 3,
    arabicValue: '3',
    energeticMeaning: 'الاجتماع والجمع والقوة المحركة',
    planet: 'المريخ',
    element: 'النار',
    spiritualSignificance:
      'حرف الجمع والتجمع يحمل طاقة التحريك وجمع الشتات',
    benefitForNames:
      'تنفع أصحابها في الجماعات والقيادة الاجتماعية وجمع الكلمة',
  },
  {
    letter: 'ح',
    order: 6,
    abjadValue: 8,
    arabicValue: '8',
    energeticMeaning: 'الحياة والحرارة الروحية',
    planet: 'الشمس',
    element: 'النار',
    spiritualSignificance:
      'يرمز للحقيقة والحياة والحرارة الإيمانية في القلب',
    benefitForNames:
      'تنفع أصحابها في العلوم الروحية والشفاء والإرشاد',
  },
  {
    letter: 'خ',
    order: 7,
    abjadValue: 600,
    arabicValue: '600',
    energeticMeaning: 'الخير والاختيار والتمييز',
    planet: 'المريخ',
    element: 'النار',
    spiritualSignificance:
      'حرف الخير والاختيار يحمل طاقة الفطنة والتمييز',
    benefitForNames:
      'تنفع أصحابها في الصفقات والاختيارات النادرة',
  },
  {
    letter: 'د',
    order: 8,
    abjadValue: 4,
    arabicValue: '4',
    energeticMeaning: 'الدوام والديمومة',
    planet: 'عطارد',
    element: 'التراب',
    spiritualSignificance:
      'حرف الديمومة والاستمرار يحمل طاقة الثبات على المبدأ',
    benefitForNames:
      'تنفع أصحابها في المهن الثابتة والطويلة الأمد',
  },
  {
    letter: 'ذ',
    order: 9,
    abjadValue: 700,
    arabicValue: '700',
    energeticMeaning: 'التذكير والامتنان',
    planet: 'الزهرة',
    element: 'الهواء',
    spiritualSignificance:
      'حرف الذكر والامتنان يحمل طاقة الشكر والتذكير بالفضل',
    benefitForNames:
      'تنفع أصحابها في التدريس والإرشاد والتذكير',
  },
  {
    letter: 'ر',
    order: 10,
    abjadValue: 200,
    arabicValue: '200',
    energeticMeaning: 'الرفعة والرقة والرحمة',
    planet: 'المشتري',
    element: 'الهواء',
    spiritualSignificance:
      'حرف الرحمة والرفعة يحمل طاقة الروحانية والعدل',
    benefitForNames:
      'تنفع أصحابها في القضاء والعدالة والقيادة الروحية',
  },
  {
    letter: 'ز',
    order: 11,
    abjadValue: 7,
    arabicValue: '7',
    energeticMeaning: 'الزيادة والنماء والتجمل',
    planet: 'عطارد',
    element: 'التراب',
    spiritualSignificance:
      'حرف الزيادة يحمل طاقة التجمل والتحسين المستمر',
    benefitForNames:
      'تنفع أصحابها في الأعمال التي تتطلب زيادة مستمرة وتجميلا',
  },
  {
    letter: 'س',
    order: 12,
    abjadValue: 60,
    arabicValue: '60',
    energeticMeaning: 'السكون والسلام والسر',
    planet: 'زحل',
    element: 'التراب',
    spiritualSignificance:
      'حرف السكون والسكينة يحمل طاقة السر المكنون',
    benefitForNames:
      'تنفع أصحابها في التأمل والصمت والتحقيق العلمي',
  },
  {
    letter: 'ش',
    order: 13,
    abjadValue: 300,
    arabicValue: '300',
    energeticMeaning: 'الانتشار والشيوع',
    planet: 'الشمس',
    element: 'النار',
    spiritualSignificance:
      'حرف الانتشار يحمل طاقة الشهرة والظهور العام',
    benefitForNames:
      'تنفع أصحابها في الأعمال الإعلامية والعامة',
  },
  {
    letter: 'ص',
    order: 14,
    abjadValue: 90,
    arabicValue: '90',
    energeticMeaning: 'الصدق والصفاء والإخلاص',
    planet: 'المريخ',
    element: 'النار',
    spiritualSignificance:
      'حرف الصدق يحمل طاقة الإخلاص والصفاء الداخلي',
    benefitForNames:
      'تنفع أصحابها في المناصب التي تتطلب صلابة وصدقا',
  },
  {
    letter: 'ض',
    order: 15,
    abjadValue: 800,
    arabicValue: '800',
    energeticMeaning: 'العدل والضبط',
    planet: 'المريخ',
    element: 'النار',
    spiritualSignificance:
      'حرف الضبط والعدل يحمل طاقة القسوة المضبوطة بالحكمة',
    benefitForNames:
      'تنفع أصحابها في القضاء والشرطة وإقامة العدل',
  },
  {
    letter: 'ط',
    order: 16,
    abjadValue: 9,
    arabicValue: '9',
    energeticMeaning: 'الطهارة والطيب',
    planet: 'الزهرة',
    element: 'الهواء',
    spiritualSignificance:
      'حرف الطهارة يحمل طاقة الطيبة والنقاء',
    benefitForNames:
      'تنفع أصحابها في الأعمال النظيفة والروحية',
  },
  {
    letter: 'ظ',
    order: 17,
    abjadValue: 900,
    arabicValue: '900',
    energeticMeaning: 'الظهور والظفر',
    planet: 'زحل',
    element: 'التراب',
    spiritualSignificance:
      'حرف الظهور والظفر يحمل طاقة القوة الخفية الكامنة',
    benefitForNames:
      'تنفع أصحابها في الأعمال التي تتطلب ظهورا بعد صبر',
  },
  {
    letter: 'ع',
    order: 18,
    abjadValue: 70,
    arabicValue: '70',
    energeticMeaning: 'العلم والمعرفة والبصيرة',
    planet: 'عطارد',
    element: 'التراب',
    spiritualSignificance:
      'حرف العلم يحمل طاقة المعاينة والبصيرة الداخلية',
    benefitForNames:
      'تنفع أصحابها في العلوم والبحث والمعرفة العميقة',
  },
  {
    letter: 'غ',
    order: 19,
    abjadValue: 1000,
    arabicValue: '1000',
    energeticMeaning: 'الغنى والاغتناء',
    planet: 'الزهرة',
    element: 'الهواء',
    spiritualSignificance:
      'حرف الغنى يحمل طاقة الظفر بالمطلوب والاستغناء',
    benefitForNames:
      'تنفع أصحابها في التجارة والمال والأعمال الرابحة',
  },
  {
    letter: 'ف',
    order: 20,
    abjadValue: 80,
    arabicValue: '80',
    energeticMeaning: 'الفتح والفيض والإفصاح',
    planet: 'عطارد',
    element: 'الهواء',
    spiritualSignificance:
      'حرف الفتح يحمل طاقة الفيض والإفصاح عن المعاني',
    benefitForNames:
      'تنفع أصحابها في الفنون والخطابة والكتابة',
  },
  {
    letter: 'ق',
    order: 21,
    abjadValue: 100,
    arabicValue: '100',
    energeticMeaning: 'القوة والقدرة والقيام',
    planet: 'المريخ',
    element: 'النار',
    spiritualSignificance:
      'حرف القوة يحمل طاقة القدرة والقيام بالأمر',
    benefitForNames:
      'تنفع أصحابها في القيادة والمناصب العليا',
  },
  {
    letter: 'ك',
    order: 22,
    abjadValue: 20,
    arabicValue: '20',
    energeticMeaning: 'الكفاية والكمال والكنز',
    planet: 'المشتري',
    element: 'الهواء',
    spiritualSignificance:
      'حرف الكفاية يحمل طاقة الكمال والكنز المكنون',
    benefitForNames:
      'تنفع أصحابها في الأعمال التي تتطلب حكمة واتزانا',
  },
  {
    letter: 'ل',
    order: 23,
    abjadValue: 30,
    arabicValue: '30',
    energeticMeaning: 'اللطف والولاية والملك',
    planet: 'زحل',
    element: 'التراب',
    spiritualSignificance:
      'حرف اللطف يحمل طاقة الولاية والملك والتصرف',
    benefitForNames:
      'تنفع أصحابها في المناصب الإدارية والتنظيمية',
  },
  {
    letter: 'م',
    order: 24,
    abjadValue: 40,
    arabicValue: '40',
    energeticMeaning: 'الملك والملكوت والمجد',
    planet: 'عطارد',
    element: 'الماء',
    spiritualSignificance:
      'حرف الملك يحمل طاقة الملكوت والمجد الظاهر',
    benefitForNames:
      'تنفع أصحابها في القيادة والملك والشهرة',
  },
  {
    letter: 'ن',
    order: 25,
    abjadValue: 50,
    arabicValue: '50',
    energeticMeaning: 'النور والنماء والبداية الجديدة',
    planet: 'زحل',
    element: 'الماء',
    spiritualSignificance:
      'حرف النور يحمل طاقة النمو والبداية الجديدة بعد الكمال',
    benefitForNames:
      'تنفع أصحابها في الإرشاد والإنارة والتوجيه',
  },
  {
    letter: 'ه',
    order: 26,
    abjadValue: 5,
    arabicValue: '5',
    energeticMeaning: 'الهوية والتنفس والوجود',
    planet: 'القمر',
    element: 'الماء',
    spiritualSignificance:
      'حرف الهوية يحمل طاقة الوجود والتنفس والإظهار',
    benefitForNames:
      'تنفع أصحابها في الفنون والتعبير عن الذات',
  },
  {
    letter: 'و',
    order: 27,
    abjadValue: 6,
    arabicValue: '6',
    energeticMeaning: 'الوصل والقسم والوفاء',
    planet: 'عطارد',
    element: 'الهواء',
    spiritualSignificance:
      'حرف الوصل يحمل طاقة الوفاء والقسم والربط بين الأشياء',
    benefitForNames:
      'تنفع أصحابها في الوساطة والعلاقات وجمع الناس',
  },
  {
    letter: 'ي',
    order: 28,
    abjadValue: 10,
    arabicValue: '10',
    energeticMeaning: 'اليقين واليمن والبركة',
    planet: 'المشتري',
    element: 'الهواء',
    spiritualSignificance:
      'حرف اليقين يحمل طاقة اليمن والبركة والخير العميم',
    benefitForNames:
      'تنفع أصحابها في العلوم واليقين الروحي والإرشاد',
  },
];

// ============================================================
// LETTER_DIVISIONS — The 7 traditional divisions of letters
// ============================================================
export const LETTER_DIVISIONS: LetterDivision[] = [
  {
    id: 'sayyar',
    name: 'القسم السيار',
    letters: ['ا', 'ب', 'ج', 'د', 'ه', 'و', 'ز'],
    purpose: 'تنزيل الحروف على الكواكب السبعة وأيام الأسبوع',
    usage:
      'يستعمل لتفعيل الأعمال الروحانية في أوقاتها الكوكبية المناسبة فيوم الأحد للألف والاثنين للباء وهكذا',
    description:
      'هذا القسم يربط كل حرف بكوكب من الكواكب السبعة التقليدية ويوافق يوما من أيام الأسبوع فتستعمل حروفه لتسريع الأعمال الروحانية في أوقاتها الكوكبية',
  },
  {
    id: 'tariq',
    name: 'القسم الطارد',
    letters: ['ج', 'ح', 'خ', 'د', 'ذ', 'ر', 'ز'],
    purpose: 'طرد الطاقات السلبية والشياطين والعيون المؤذية',
    usage:
      'تستعمل حروفه في العزائم الطاردة للشر والتحصينات من العين والحسد وكشف المس',
    description:
      'حروف هذا القسم تحمل طاقة نارية تطرح ما ليس من جوهر الشيء فيستعمل لدفع الأذى وكسر السحر وطرد الكوابيس',
  },
  {
    id: 'jadib',
    name: 'القسم الجاذب',
    letters: ['س', 'ع', 'ف', 'ص', 'ق', 'ر', 'ش'],
    purpose: 'جذب الخير والمحبة والرزق والفرص',
    usage:
      'تستعمل حروفه في الطلسمات الجاذبة للمحبة والمال والقبول وجلب الأحبة',
    description:
      'حروف هذا القسم تحمل طاقة تجاذب مغناطيسي فتستعمل لاستمالة القلوب وجلب الغائب وفتح أبواب الرزق',
  },
  {
    id: 'mani',
    name: 'القسم المانع',
    letters: ['ت', 'ث', 'خ', 'ذ', 'ض', 'ظ', 'غ'],
    purpose: 'منع الشر والحد من السوء وحبس الأذى',
    usage:
      'تستعمل حروفه في التحصينات والكف عن الطوارق السيئة وحبس العدوان',
    description:
      'حروف هذا القسم تحمل طاقة المنع والكف فتوضع في الحجب لمنع الأذى عن النفس والمال والأهل',
  },
  {
    id: 'markaz',
    name: 'القسم المركز',
    letters: ['ا', 'ب', 'ج', 'د', 'ه', 'و', 'ز', 'ح', 'ط', 'ي'],
    purpose: 'تثبيت الأعمال ورسوخها في الواقع',
    usage:
      'تستعمل حروفه لتثبيت الأعمال الروحانية ورسوخها في عالم الشهادة',
    description:
      'حروف هذا القسم تشكل القاعدة التي يرتكز عليها البناء الروحاني فهي حروف الجذور والتأسيس',
  },
  {
    id: 'musabba',
    name: 'القسم المسبع',
    letters: ['ا', 'ب', 'ج', 'د', 'ه', 'و', 'ز', 'ح', 'ط', 'ي', 'ك', 'ل', 'م', 'ن', 'س', 'ع', 'ف', 'ص', 'ق', 'ر', 'ش', 'ت', 'ث', 'خ', 'ذ', 'ض', 'ظ', 'غ'],
    purpose: 'تقسيم الحروف على العناصر الأربعة لإعمالها في أعمال الطبائع',
    usage:
      'يقسم الحروف إلى أربع مجموعات من سبع كل مجموعة لعنصر من العناصر الأربعة نار وهواء وماء وتراب',
    description:
      'ينسب كل سبعة أحرف إلى عنصر فالنار ل أ ب ج د ه و ز والهواء ل ح ط ي ك ل م ن والماء ل س ع ف ص ق ر ش والتراب ل ت ث خ ذ ض ظ غ',
  },
  {
    id: 'muthamman',
    name: 'القسم المثمن',
    letters: ['ا', 'ب', 'ج', 'د', 'ه', 'و', 'ز', 'ح', 'ط', 'ي', 'ك', 'ل', 'م', 'ن', 'س', 'ع', 'ف', 'ص', 'ق', 'ر', 'ش', 'ت', 'ث', 'خ', 'ذ', 'ض', 'ظ', 'غ'],
    purpose: 'تقسيم الحروف على الجهات الثماني والروحانيات الكبرى',
    usage:
      'يستعمل في الأعمال التي تحتاج إلى إحاطة بالجهات الثماني لحفظ المكان أو توجيه العمل إلى جهة بعينها',
    description:
      'يقسم الحروف على الجهات الثماني الأصلية والفرعية فيستعمل لتوجيه الأعمال الروحانية نحو جهة معينة أو لإحاطتها من كل جانب',
  },
];

// ============================================================
// Meanings of single-digit numbers (digital roots 1-9)
// ============================================================
export const ROOT_MEANINGS: Record<number, string> = {
  1: 'رقم البداية والقيادة يدل على روح رائدة مستقلة تطمح للانفراد بأمرها',
  2: 'رقم التوافق والسكن يدل على روح دبلوماسية تحب السلام وتجمع المتناقضات',
  3: 'رقم التعبير والإبداع يدل على روح مبدعة مفوهة تتجلى فيها الفرحة',
  4: 'رقم التأسيس والثبات يدل على روح عاملة صابرة تبني على أصول متينة',
  5: 'رقم الحرية والتحول يدل على روح متجددة تحب التنقل وكسر الروتين',
  6: 'رقم المسؤولية والجمال يدل على روح حانية تبحث عن الانسجام العائلي',
  7: 'رقم الحكمة والتحليل يدل على روح باحثة تطلب المعرفة وتحب العزلة',
  8: 'رقم القوة والمال يدل على روح طموحة تطلب السلطة والنجاح المادي',
  9: 'رقم الكمال والعطاء يدل على روح متعاطفة تحمل هموم الناس وتعمل للعامة',
};

// ============================================================
// Abjad Calculator
// ============================================================
export interface AbjadLetterResult {
  letter: string;
  value: number;
  arabicValue: string;
}

export interface AbjadCalcResult {
  letters: AbjadLetterResult[];
  total: number;
  arabicTotal: string;
  digitalRoot: number;
  arabicRoot: string;
  rootMeaning: string;
}

export function calculateAbjad(text: string): AbjadCalcResult {
  const letters: AbjadLetterResult[] = [];
  let total = 0;

  for (const ch of text) {
    if (ch === ' ' || ch === '\n' || ch === '\t') continue;
    const normalized = LETTER_NORMALIZE[ch] ?? ch;
    if (normalized === '') continue;
    const value = ABJAD_VALUES[normalized];
    if (value !== undefined) {
      letters.push({
        letter: normalized,
        value,
        arabicValue: toArabicNumeral(value),
      });
      total += value;
    }
  }

  let root = total;
  while (root > 9) {
    root = String(root)
      .split('')
      .reduce((sum, d) => sum + Number(d), 0);
  }

  return {
    letters,
    total,
    arabicTotal: toArabicNumeral(total),
    digitalRoot: total === 0 ? 0 : root,
    arabicRoot: total === 0 ? '0' : toArabicNumeral(root),
    rootMeaning: total === 0 ? '' : ROOT_MEANINGS[root] ?? '',
  };
}

// ============================================================
// Name Compatibility Algorithm
// ============================================================
export interface CompatibilityResult {
  calc1: AbjadCalcResult;
  calc2: AbjadCalcResult;
  compatibility: number;
  arabicCompatibility: string;
  interpretation: string;
  details: string;
}

export function calculateNameCompatibility(
  name1: string,
  name2: string
): CompatibilityResult {
  const calc1 = calculateAbjad(name1);
  const calc2 = calculateAbjad(name2);

  if (calc1.total === 0 || calc2.total === 0) {
    return {
      calc1,
      calc2,
      compatibility: 0,
      arabicCompatibility: '0',
      interpretation: 'الأسماء غير صالحة',
      details: 'تأكد من إدخال حروف عربية صحيحة في الحقلين',
    };
  }

  const root1 = calc1.digitalRoot;
  const root2 = calc2.digitalRoot;
  const diff = Math.abs(root1 - root2);

  // Base compatibility from digital-root harmony
  let base = 0;
  if (diff === 0) base = 100;
  else if (diff === 1) base = 88;
  else if (diff === 2) base = 75;
  else if (diff === 3) base = 62;
  else if (diff === 4) base = 48;
  else base = 32;

  // Adjust by total-value ratio (closer to 1 = better)
  const ratio = Math.min(calc1.total, calc2.total) / Math.max(calc1.total, calc2.total);
  const compatibility = Math.round(base * (0.7 + ratio * 0.3));

  let interpretation = '';
  let details = '';
  if (compatibility >= 85) {
    interpretation = 'انسجام تام';
    details =
      'توافق روحي عميق بين الاسمين يدل على قرابة طاقية وقاسم مشترك يجمعهما على درب واحد';
  } else if (compatibility >= 70) {
    interpretation = 'انسجام عال';
    details =
      'توافق قوي بين الاسمين يحمل وعدا بعلاقة ناجحة قوامها التفاهم والمشاركة';
  } else if (compatibility >= 55) {
    interpretation = 'انسجام جيد';
    details =
      'توافق معتدل بين الاسمين يحتاج إلى جهد من الطرفين ليزهر ويثمر';
  } else if (compatibility >= 40) {
    interpretation = 'انسجام متوسط';
    details =
      'توافق ضعيف بين الاسمين يحتاج إلى صبر وحكمة لاجتياز الفوارق الطاقية';
  } else {
    interpretation = 'اختلاف وتباعد';
    details =
      'تباعد طاقي بين الاسمين يستدعي انتباها وعملا واعيا لتجاوز الفجوات بينهما';
  }

  return {
    calc1,
    calc2,
    compatibility,
    arabicCompatibility: toArabicNumeral(compatibility),
    interpretation,
    details,
  };
}
