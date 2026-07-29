// ============================================================
// اختيار الاسم - Name Selection Data
// ============================================================

export interface LetterEnergy {
  letter: string;
  arabicName: string;
  value: number;
  arabicValue: string;
  planet: string;
  element: string;
  energy: string;
  influence: string;
  color: string;
}

export interface NameAnalysis {
  total: number;
  arabicTotal: string;
  root: number;
  arabicRoot: string;
  meaning: string;
  traits: string[];
  challenge: string;
  affirmation: string;
}

export interface SuggestedName {
  id: string;
  name: string;
  gender: 'male' | 'female' | 'unisex';
  category: 'spiritual' | 'strong' | 'gentle' | 'abundant';
  meaning: string;
  energy: string;
  numerologyValue: number;
  arabicValue: string;
  color: string;
}

export interface CompatibilityResult {
  nameValue: number;
  birthValue: number;
  totalScore: number;
  arabicScore: string;
  level: 'excellent' | 'good' | 'moderate' | 'challenging';
  analysis: string;
  strengths: string[];
  challenges: string[];
  advice: string;
  color: string;
}

// ============================================================
// LETTER_ENERGIES - طاقة الحروف العربية
// ============================================================
export const LETTER_ENERGIES: LetterEnergy[] = [
  { letter: 'ا', arabicName: 'الألف', value: 1, arabicValue: '1', planet: 'الشمس', element: 'النار', energy: 'البداية والقيادة', influence: 'حرف القيادة والمبادرة. صاحبه رائد ومستقل، يميل لافتتاح المشاريع وقيادة الآخرين.', color: '#f59e0b' },
  { letter: 'ب', arabicName: 'الباء', value: 2, arabicValue: '2', planet: 'القمر', element: 'الماء', energy: 'التواصل والتعاون', influence: 'حرف التواصل والشراكة. صاحبه اجتماعي وعاطفي، ينجح في العلاقات والوساطة.', color: '#94a3b8' },
  { letter: 'ج', arabicName: 'الجيم', value: 3, arabicValue: '3', planet: 'المشتري', element: 'الهواء', energy: 'الحكمة والتوسع', influence: 'حرف الحكمة والازدهار. صاحبه مفكر ومعلم، ينجح في التدريس والفلسفة والقانون.', color: '#fbbf24' },
  { letter: 'د', arabicName: 'الدال', value: 4, arabicValue: '4', planet: 'المريخ', element: 'النار', energy: 'الاستقرار والعمل', influence: 'حرف الاستقرار والجهد. صاحبه عملي ومثابر، يبني أسسا متينة ويحقق نتائج ملموسة.', color: '#dc2626' },
  { letter: 'ه', arabicName: 'الهاء', value: 5, arabicValue: '5', planet: 'عطارد', element: 'الهواء', energy: 'التغيير والحرية', influence: 'حرف الحرية والمغامرة. صاحبه فضولي ومتحرك، يحب التغيير والسفر والخبرات الجديدة.', color: '#06b6d4' },
  { letter: 'و', arabicName: 'الواو', value: 6, arabicValue: '6', planet: 'الزهرة', element: 'الأرض', energy: 'الحب والجمال', influence: 'حرف الحب والجمال. صاحبه فنان وحنون، ينجح في الفنون والعلاقات والخدمة الاجتماعية.', color: '#ec4899' },
  { letter: 'ز', arabicName: 'الزاي', value: 7, arabicValue: '7', planet: 'عطارد', element: 'الهواء', energy: 'العمق والتحليل', influence: 'حرف التحليل والروحانية. صاحبه باحث وعميق، يميل للعلوم والروحانيات والاكتشاف.', color: '#7c3aed' },
  { letter: 'ح', arabicName: 'الحاء', value: 8, arabicValue: '8', planet: 'القمر', element: 'الماء', energy: 'القوة الخفية', influence: 'حرف القوة الكامنة والتحول. صاحبه صاحب بصيرة وباحث عن الحقيقة، يمر بتحولات عميقة.', color: '#475569' },
  { letter: 'ط', arabicName: 'الطاء', value: 9, arabicValue: '9', planet: 'زحل', element: 'الأرض', energy: 'الحكمة والكمال', influence: 'حرف الكمال والحكمة الختامية. صاحبه حكيم ومسؤول، يحمل أعباء ويختم دورات بكمال.', color: '#1e293b' },
  { letter: 'ي', arabicName: 'الياء', value: 10, arabicValue: '10', planet: 'القمر', element: 'الماء', energy: 'الحدس والإلهام', influence: 'حرف الحدس والإلهام. صاحبه حساس ومبدع، يتلقى إلهامه من مصدر داخلي عميق.', color: '#94a3b8' },
  { letter: 'ك', arabicName: 'الكاف', value: 20, arabicValue: '20', planet: 'المريخ', element: 'النار', energy: 'القوة والإرادة', influence: 'حرف القوة والإرادة. صاحبه شجاع وحازم، يقود المعارك وينتصر في التحديات.', color: '#dc2626' },
  { letter: 'ل', arabicName: 'اللام', value: 30, arabicValue: '30', planet: 'المشتري', element: 'الهواء', energy: 'التوسع والمعرفة', influence: 'حرف التوسع والمعرفة. صاحبه مثقف ومتسع الأفق، يجمع المعرفة ويبثها.', color: '#fbbf24' },
  { letter: 'م', arabicName: 'الميم', value: 40, arabicValue: '40', planet: 'الشمس', element: 'النار', energy: 'الأمومة والعطاء', influence: 'حرف العطاء والاحتضان. صاحبه راع وكافل، يحتضن الآخرين ويوفر لهم الأمان.', color: '#f59e0b' },
  { letter: 'ن', arabicName: 'النون', value: 50, arabicValue: '50', planet: 'عطارد', element: 'الهواء', energy: 'الذكاء والفصاحة', influence: 'حرف الذكاء والبيان. صاحبه بليغ ومفوه، ينجح في الكتابة والخطابة والإعلام.', color: '#06b6d4' },
  { letter: 'س', arabicName: 'السين', value: 60, arabicValue: '60', planet: 'المشتري', element: 'الهواء', energy: 'السلم والانسجام', influence: 'حرف السلام والانسجام. صاحبه دبلوماسي وهادئ، يسعى للوئام ويوحد المتناقضات.', color: '#fbbf24' },
  { letter: 'ع', arabicName: 'العين', value: 70, arabicValue: '70', planet: 'القمر', element: 'الماء', energy: 'البصيرة والعمق', influence: 'حرف البصيرة والرؤية. صاحبه صاحب رؤية ثاقبة، يرى ما لا يراه الآخرون ويفهم الجوهر.', color: '#94a3b8' },
  { letter: 'ف', arabicName: 'الفاء', value: 80, arabicValue: '80', planet: 'الزهرة', element: 'الأرض', energy: 'الجمال والفن', influence: 'حرف الفن والجمال. صاحبه ذواق ومبدع، يقدر الجمال ويعبر عنه بطرق متعددة.', color: '#ec4899' },
  { letter: 'ص', arabicName: 'الصاد', value: 90, arabicValue: '90', planet: 'المريخ', element: 'النار', energy: 'الصدق والثبات', influence: 'حرف الصدق والثبات. صاحبه صادق وثابت المبدأ، يصمد في وجه الصعاب ولا يتزعزع.', color: '#dc2626' },
  { letter: 'ق', arabicName: 'القاف', value: 100, arabicValue: '100', planet: 'زحل', element: 'الأرض', energy: 'القوة والمراقبة', influence: 'حرف القوة والمراقبة. صاحبه حازم وراصد، يرى بعين الباطن ويتخذ القرارات الصارمة.', color: '#1e293b' },
  { letter: 'ر', arabicName: 'الراء', value: 200, arabicValue: '200', planet: 'عطارد', element: 'الهواء', energy: 'الحركة والتجدد', influence: 'حرف الحركة والتجدد. صاحبه نشيط ومتجدد، يحب التطور ولا يركن للجمود.', color: '#06b6d4' },
  { letter: 'ش', arabicName: 'الشين', value: 300, arabicValue: '300', planet: 'المريخ', element: 'النار', energy: 'الانتشار والتأثير', influence: 'حرف الانتشار والتأثير. صاحبه ذو حضور طاغ، ينتشر أثره ويعرف بين الناس.', color: '#dc2626' },
  { letter: 'ت', arabicName: 'التاء', value: 400, arabicValue: '400', planet: 'الزهرة', element: 'الأرض', energy: 'النقاء واللطف', influence: 'حرف النقاء واللطف. صاحبه لطيف وراق، يحمل طاقة أنثوية راقية ويسعد من حوله.', color: '#ec4899' },
  { letter: 'ث', arabicName: 'الثاء', value: 500, arabicValue: '500', planet: 'المشتري', element: 'الهواء', energy: 'النماء والعطاء', influence: 'حرف النماء والعطاء الوفير. صاحبه كريم وخصب، ينمي ما يلمس ويعطي بسخاء.', color: '#fbbf24' },
  { letter: 'خ', arabicName: 'الخاء', value: 600, arabicValue: '600', planet: 'زحل', element: 'الأرض', energy: 'العمق والخفاء', influence: 'حرف العمق والخفاء. صاحبه غامض وعميق، يحمل أسرارا ويغوص في البواطن.', color: '#1e293b' },
  { letter: 'ذ', arabicName: 'الذال', value: 700, arabicValue: '700', planet: 'الشمس', element: 'النار', energy: 'التميز والتفرد', influence: 'حرف التميز والتفرد. صاحبه فريد ولا يشبه أحدا، يترك أثرا مميزا أينما مر.', color: '#f59e0b' },
  { letter: 'ض', arabicName: 'الضاد', value: 800, arabicValue: '800', planet: 'عطارد', element: 'الهواء', energy: 'القوة والوضوح', influence: 'حرف القوة والوضوح. صاحبه قوي البيان واضح الفكرة، يفرض نفسه بحضوره وخطابه.', color: '#06b6d4' },
  { letter: 'ظ', arabicName: 'الظاء', value: 900, arabicValue: '900', planet: 'زحل', element: 'الأرض', energy: 'الحفظ والاستمساك', influence: 'حرف الحفظ والاستمساك. صاحبه حافظ للأمانات ومتمسك بالمبادئ، يصون ما يؤول إليه.', color: '#1e293b' },
  { letter: 'غ', arabicName: 'الغين', value: 1000, arabicValue: '1000', planet: 'الزهرة', element: 'الأرض', energy: 'الاغتناء والترف', influence: 'حرف الاغتناء والترف. صاحبه محب للرفاهية والجمال، ينجذب للوفرة والترف الراقي.', color: '#ec4899' },
];

// خريطة الحروف لسرعة الوصول
export const LETTER_MAP: Record<string, number> = Object.fromEntries(
  LETTER_ENERGIES.map(l => [l.letter, l.value])
);

// ============================================================
// دالة تحليل الاسم
// ============================================================
import { toArabicNumeral as toArabicNumerals } from '@/shared/lib/utils';
export { toArabicNumerals };

export function analyzeName(name: string): NameAnalysis | null {
  if (!name || name.trim().length === 0) return null;
  const cleaned = name.replace(/[\s\-\u064B-\u065F\u0670\u0640]/g, '');
  let total = 0;
  let found = false;
  for (const ch of cleaned) {
    if (LETTER_MAP[ch] !== undefined) {
      total += LETTER_MAP[ch];
      found = true;
    }
  }
  if (!found) return null;

  // حساب الجذر الرقمي
  let root = total;
  while (root > 9 && root !== 11 && root !== 22 && root !== 33) {
    root = root.toString().split('').reduce((s, d) => s + parseInt(d, 10), 0);
    if (root === 11 || root === 22 || root === 33) break;
  }

  // تفسير الجذر
  const rootMeanings: Record<number, { meaning: string; traits: string[]; challenge: string; affirmation: string }> = {
    1: {
      meaning: 'رقم القائد والمبادر. صاحب هذا الاسم مستقل وطموح، يميل لافتتاح المشاريع وريادة الأعمال. قوي الإرادة ولا يحب التبعية.',
      traits: ['القيادة', 'الاستقلالية', 'الطموح', 'المبادرة', 'الإصرار'],
      challenge: 'التحكم والأنانية والعناد. قد يفقد صبره على من هو أبطأ منه.',
      affirmation: 'أنا قائد مستقل وأصنع طريقي بثقة',
    },
    2: {
      meaning: 'رقم الدبلوماسي والوسيط. صاحب هذا الاسم حساس واجتماعي، يميل للتعاون وبناء العلاقات. مفكر ثنائي يرى أكثر من وجه.',
      traits: ['التعاون', 'الحساسية', 'الدبلوماسية', 'الحدس', 'الانسجام'],
      challenge: 'التردد والاعتماد على الآخرين والخوف من المواجهة.',
      affirmation: 'أنا جسر بين القلوب وأصنع الانسجام',
    },
    3: {
      meaning: 'رقم المبدع والمفكر. صاحب هذا الاسم مفوه ومبدع، يميل للتعبير عن نفسه بالكلمة والفن. محب للحياة والمرح والتواصل.',
      traits: ['الإبداع', 'الفصاحة', 'المرح', 'التفاؤل', 'التعبير'],
      challenge: 'التشتت والسطحية وصعوبة الإكمال.',
      affirmation: 'أنا أصنع الفرح وأعبر عن الحقيقة',
    },
    4: {
      meaning: 'رقم الباني والعامل. صاحب هذا الاسم عملي ومنظم، يميل لبناء الأسس المتينة والعمل المنهجي. صبور ومثابر ولا يهرب من المسؤولية.',
      traits: ['الاستقرار', 'التنظيم', 'الصبر', 'العمل', 'الأمانة'],
      challenge: 'العناد والجمود والتحول البطيء.',
      affirmation: 'أنا أبني أساسا متينا يدوم',
    },
    5: {
      meaning: 'رقم الحرية والمغامر. صاحب هذا الاسم فضولي ومتحرك، يميل للسفر والخبرات الجديدة. يحب التغيير ولا يطيق الروتين.',
      traits: ['الحرية', 'الفضول', 'التكيف', 'المغامرة', 'التغيير'],
      challenge: 'الإفراط والتهور وعدم الالتزام.',
      affirmation: 'أنا حر ومتغير وأستقبل الجديد',
    },
    6: {
      meaning: 'رقم المحب والراعي. صاحب هذا الاسم حنون ومسؤول، يميل لرعاية الآخرين وبناء الأسرة. محب للجمال والانسجام.',
      traits: ['الحب', 'العطاء', 'المسؤولية', 'الجمال', 'الرعاية'],
      challenge: 'القلق الزائد والتضحية المفرطة والسيطرة.',
      affirmation: 'أنا أحب وأرعى وأصنع بيتا دافئا',
    },
    7: {
      meaning: 'رقم الحكيم والباحث. صاحب هذا الاسم عميق ومفكر، يميل للروحانيات والبحث في الخفاي. يحب الوحدة والتأمل والاكتشاف.',
      traits: ['الحكمة', 'العمق', 'التحليل', 'الروحانية', 'البحث'],
      challenge: 'العزلة المفرطة والبرود والشك.',
      affirmation: 'أنا أبحث عن الحقيقة وأجد الحكمة',
    },
    8: {
      meaning: 'رقم القوة والمال. صاحب هذا الاسم طموح وإداري، يميل للأعمال والقيادة المالية. قوي الإرادة ويرى الفرص.',
      traits: ['القوة', 'الطموح', 'الإدارة', 'المال', 'القيادة'],
      challenge: 'الطمع والسيطرة وتجاهل المشاعر.',
      affirmation: 'أنا قوي وأنجح وأصنع الوفرة',
    },
    9: {
      meaning: 'رقم الإنسان والحكيم الختامي. صاحب هذا الاسم عالم وإنساني، يميل لخدمة البشرية وفهم الكليات. يكمل دورات ويبدأ أخرى.',
      traits: ['الإنسانية', 'الحكمة', 'العطاء', 'الكمال', 'الشفقة'],
      challenge: 'الإرهاق العاطفي واليأس من العالم.',
      affirmation: 'أنا أعطي وأخدم وأنهي دورات بكمال',
    },
    11: {
      meaning: 'رقم الملهم والمرشد. صاحب هذا الاسم صاحب بصيرة وحدس قوي، يميل للإلهام وقيادة الآخرين نحو الوعي. رقم رئيسي نادر.',
      traits: ['الإلهام', 'الحدس', 'المرشد', 'البصيرة', 'الروحانية'],
      challenge: 'الإفراط في الحساسية والقلق العالي.',
      affirmation: 'أنا قناة للنور وألهم الآخرين',
    },
    22: {
      meaning: 'رقم البناء الكبير. صاحب هذا الاسم يصنع أحلاما كبيرة ويحققها على أرض الواقع. رقم رئيسي يبني المشاريع الكبرى.',
      traits: ['البناء الكبير', 'الإتقان', 'الرؤية', 'التحقيق', 'القيادة'],
      challenge: 'الضغط الهائل والخوف من المسؤولية الكبرى.',
      affirmation: 'أنا أبني أحلاما كبيرة على أرض الواقع',
    },
    33: {
      meaning: 'رقم المعلم الكوني. صاحب هذا الاسم معلم ومحب للبشرية، يرفع وعي من حوله. رقم رئيسي نادر جدا.',
      traits: ['التعليم', 'الحب الكوني', 'الشفاء', 'الإلهام', 'الخدمة'],
      challenge: 'نسيان الذات في خدمة الآخرين.',
      affirmation: 'أنا معلم المحبة وأرفع وعي البشر',
    },
  };

  const info = rootMeanings[root] || rootMeanings[1];

  return {
    total,
    arabicTotal: toArabicNumerals(total),
    root,
    arabicRoot: toArabicNumerals(root),
    meaning: info!.meaning,
    traits: info!.traits,
    challenge: info!.challenge,
    affirmation: info!.affirmation,
  };
}

// ============================================================
// SUGGESTED_NAMES - أسماء مقترحة
// ============================================================
export const SUGGESTED_NAMES: SuggestedName[] = [
  // فئة روحانية
  { id: 'n1', name: 'نور', gender: 'unisex', category: 'spiritual', meaning: 'الضوء الساطع الذي يكشف الظلام', energy: 'طاقة الإشراق والوعي', numerologyValue: 256, arabicValue: '256', color: '#fbbf24' },
  { id: 'n2', name: 'ياقين', gender: 'unisex', category: 'spiritual', meaning: 'العلم الذي لا شك فيه', energy: 'طاقة الثقة الباطنية', numerologyValue: 150, arabicValue: '150', color: '#a855f7' },
  { id: 'n3', name: 'روحان', gender: 'female', category: 'spiritual', meaning: 'المنسوبة إلى الروح', energy: 'طاقة الروحانية والاتصال الباطني', numerologyValue: 265, arabicValue: '265', color: '#a855f7' },
  { id: 'n4', name: 'سراج', gender: 'male', category: 'spiritual', meaning: 'المصباح المنير', energy: 'طاقة الإرشاد والنور', numerologyValue: 503, arabicValue: '503', color: '#fbbf24' },
  { id: 'n5', name: 'إيمان', gender: 'female', category: 'spiritual', meaning: 'التصديق بالقلب', energy: 'طاقة الإيمان والثقة', numerologyValue: 102, arabicValue: '102', color: '#22c55e' },
  { id: 'n6', name: 'صفا', gender: 'female', category: 'spiritual', meaning: 'النقاء والصفاء', energy: 'طاقة النقاء القلبي', numerologyValue: 191, arabicValue: '191', color: '#06b6d4' },
  // فئة قوية
  { id: 'n7', name: 'عز', gender: 'male', category: 'strong', meaning: 'القوة والمنعة', energy: 'طاقة العزة والقوة', numerologyValue: 70, arabicValue: '70', color: '#dc2626' },
  { id: 'n8', name: 'باسل', gender: 'male', category: 'strong', meaning: 'الشديد في المعركة', energy: 'طاقة الشجاعة والقوة', numerologyValue: 73, arabicValue: '73', color: '#dc2626' },
  { id: 'n9', name: 'صلاح', gender: 'male', category: 'strong', meaning: 'الصلاح والاستقامة', energy: 'طاقة الاستقامة والقوة الأخلاقية', numerologyValue: 95, arabicValue: '95', color: '#16a34a' },
  { id: 'n10', name: 'كنان', gender: 'male', category: 'strong', meaning: 'الغطاء والستر', energy: 'طاقة الحماية والقوة', numerologyValue: 101, arabicValue: '101', color: '#f59e0b' },
  { id: 'n11', name: 'شهد', gender: 'female', category: 'strong', meaning: 'شاهد وقوي البيان', energy: 'طاقة الشهادة والقوة', numerologyValue: 405, arabicValue: '405', color: '#dc2626' },
  { id: 'n12', name: 'عزة', gender: 'female', category: 'strong', meaning: 'القوة والمنعة', energy: 'طاقة العزة والكرامة', numerologyValue: 708, arabicValue: '708', color: '#dc2626' },
  // فئة لطيفة
  { id: 'n13', name: 'نسمة', gender: 'female', category: 'gentle', meaning: 'النسيم اللطيف', energy: 'طاقة اللطف والهدوء', numerologyValue: 110, arabicValue: '110', color: '#06b6d4' },
  { id: 'n14', name: 'لمى', gender: 'female', category: 'gentle', meaning: 'اللمعة من النور', energy: 'طاقة اللطف والبهجة', numerologyValue: 90, arabicValue: '90', color: '#f472b6' },
  { id: 'n15', name: 'أنس', gender: 'male', category: 'gentle', meaning: 'الأنس والراحة', energy: 'طاقة الألفة واللطف', numerologyValue: 101, arabicValue: '101', color: '#f59e0b' },
  { id: 'n16', name: 'ود', gender: 'unisex', category: 'gentle', meaning: 'الحب الخالص', energy: 'طاقة المحبة واللطف', numerologyValue: 6, arabicValue: '6', color: '#ec4899' },
  { id: 'n17', name: 'حنان', gender: 'female', category: 'gentle', meaning: 'الرحمة والعطف', energy: 'طاقة الأمومة واللطف', numerologyValue: 125, arabicValue: '125', color: '#f472b6' },
  { id: 'n18', name: 'سلام', gender: 'unisex', category: 'gentle', meaning: 'السلام والطمأنينة', energy: 'طاقة السلام الداخلي', numerologyValue: 130, arabicValue: '130', color: '#06b6d4' },
  // فئة الوفرة
  { id: 'n19', name: 'غيث', gender: 'male', category: 'abundant', meaning: 'المطر الذي يجلب الخصب', energy: 'طاقة الوفرة والبركة', numerologyValue: 1010, arabicValue: '1010', color: '#22c55e' },
  { id: 'n20', name: 'مياس', gender: 'unisex', category: 'abundant', meaning: 'الكرم والسخاء', energy: 'طاقة العطاء والوفرة', numerologyValue: 111, arabicValue: '111', color: '#22c55e' },
  { id: 'n21', name: 'بشرى', gender: 'female', category: 'abundant', meaning: 'الخبر السار', energy: 'طاقة البشارة والوفرة', numerologyValue: 203, arabicValue: '203', color: '#fbbf24' },
  { id: 'n22', name: 'ثناء', gender: 'unisex', category: 'abundant', meaning: 'المدح والثناء الجميل', energy: 'طاقة الاعتراف والوفرة', numerologyValue: 505, arabicValue: '505', color: '#f59e0b' },
  { id: 'n23', name: 'ريان', gender: 'male', category: 'abundant', meaning: 'المرتوي بعد عطش', energy: 'طاقة الوفرة والاكتفاء', numerologyValue: 210, arabicValue: '210', color: '#22c55e' },
  { id: 'n24', name: 'بينة', gender: 'female', category: 'abundant', meaning: 'الحجة الواضحة', energy: 'طاقة الوضوح والوفرة', numerologyValue: 67, arabicValue: '67', color: '#fbbf24' },
];

// ============================================================
// دالة توافق الاسم مع الميلاد
// ============================================================
export function calculateCompatibility(name: string, birthDate: string): CompatibilityResult | null {
  if (!name || !birthDate) return null;
  const nameAnalysis = analyzeName(name);
  if (!nameAnalysis) return null;

  // حساب رقم المسار من تاريخ الميلاد
  const digits = birthDate.replace(/\D/g, '');
  if (digits.length < 6) return null;
  let birthSum = 0;
  for (const d of digits) birthSum += parseInt(d, 10);
  let birthValue = birthSum;
  while (birthValue > 9 && birthValue !== 11 && birthValue !== 22 && birthValue !== 33) {
    birthValue = birthValue.toString().split('').reduce((s, d) => s + parseInt(d, 10), 0);
    if (birthValue === 11 || birthValue === 22 || birthValue === 33) break;
  }

  // حساب التوافق
  const nameRoot = nameAnalysis.root;
  const diff = Math.abs(nameRoot - birthValue);
  let score: number;
  let level: CompatibilityResult['level'];
  let analysis: string;
  let strengths: string[];
  let challenges: string[];
  let advice: string;
  let color: string;

  if (diff === 0) {
    score = 95;
    level = 'excellent';
    analysis = 'انسجام كامل بين اسمك ومسار ميلادك. أنت تعيش طاقة اسمك بصدق. هذا التطابق نادر ويعني أنك على المسار الصحيح.';
    strengths = ['وضوح الهدف', 'تناغم داخلي', 'قوة في تجلي النية', 'ثقة في الذات'];
    challenges = ['الانغلاق على نفس الطاقة', 'الحاجة لاستكشاف أوجه أخرى'];
    advice = 'استثمر هذا الانسجام في توجيه طاقتك نحو أهدافك الكبرى. أنت على المسار.';
    color = '#22c55e';
  } else if ((diff <= 2 || (nameRoot + birthValue) % 2 === 0) && diff <= 4) {
    score = 80;
    level = 'good';
    analysis = 'توافق قوي بين اسمك ومسار ميلادك. الطاقتان متكاملتان وتدعمان بعضهما. تحديات بسيطة لكنها صحية لنموك.';
    strengths = ['تكامل طاقي', 'توازن الحضور', 'دعم متبادل', 'استقرار'];
    challenges = ['بعض التردد في الاختيارات', 'الحاجة لوعي أعلى'];
    advice = 'اعمل على تناغم أعمق بين طاقة اسمك ومسارك. التأمل اليومي يساعد.';
    color = '#10b981';
  } else if (diff <= 5) {
    score = 60;
    level = 'moderate';
    analysis = 'توافق متوسط. الطاقتان مختلفتان لكنهما قابلتان للتكامل. تحتاج لوعي وممارسة لتسخير الاختلاف لمصلحتك.';
    strengths = ['تنوع في الطاقات', 'إمكانية التعلم', 'ثراء في الزوايا', 'مرونة محتملة'];
    challenges = ['تضارب أحيانا', 'صعوبة في الحسم', 'حاجة لتنسيق'];
    advice = 'افهم طاقة اسمك وطاقة مسارك على حدة، ثم انسجهما معا. التأمل يفتح الباب.';
    color = '#f59e0b';
  } else {
    score = 40;
    level = 'challenging';
    analysis = 'توافق تحدي. الطاقتان مختلفتان جدا، وهذا تحد وليس عيبا. الاختلاف الكبير يفتح أبوابا للنمو عبر الموازنة.';
    strengths = ['فرصة للتكامل العميق', 'نضج عبر التحدي', 'رؤية شاملة', 'قوة بعد الموازنة'];
    challenges = ['تناقض داخلي', 'إرهاق أحيانا', 'حاجة لانتباه مضاعف'];
    advice = 'اعتبر الاختلاف معلما. ابحث عن نقطة الالتقاء بين الطاقتين واطلق العنان لتطورك.';
    color = '#dc2626';
  }

  return {
    nameValue: nameRoot,
    birthValue,
    totalScore: score,
    arabicScore: toArabicNumerals(score),
    level,
    analysis,
    strengths,
    challenges,
    advice,
    color,
  };
}

export const NAME_SELECTION_FACTS = [
  { fact: 'الاسم يرافقك مدى الحياة', explanation: 'الاسم ليس مجرد تسمية، بل تردد طاقي يرافقك في كل لحظة. اختياره بحكمة يفتح أبوابا لحامله.' },
  { fact: 'كل حرف عربي له قيمة عددية', explanation: 'علم الجمل الكبير يربط كل حرف عربي بقيمة عددية. مجموع القيم يكشف طاقة الاسم الخفية.' },
  { fact: 'الجذر الرقمي يكشف الجوهر', explanation: 'عند جمع قيم الحروف وتقليصها لرقم واحد (أو رقم رئيسي)، نحصل على جوهر طاقة الاسم.' },
  { fact: 'للأسماء معان روحية', explanation: 'كل اسم يحمل معنى وطاقة. اختيار الاسم بفهم معناه يمنح صاحبه عونا على مساره.' },
  { fact: 'التوافق مع تاريخ الميلاد مهم', explanation: 'عندما تتوافق طاقة الاسم مع رقم المسار من الميلاد، يشعر الإنسان بانسجام داخلي ووضوح.' },
];
