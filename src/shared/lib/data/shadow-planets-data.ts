// ============================================================
// ظلال الكواكب - Shadow Planets Data
// ============================================================

import { toArabicNumeral } from '@/shared/lib/utils';
export { toArabicNumeral };

// ===== Tab 1: ظل الشمس =====
export interface SunShadow {
  id: string;
  aspect: string;
  arabicAspect: string;
  description: string;
  manifestation: string[];
  rootCause: string;
  arabicRootCause: string;
  healing: string[];
  affirmation: string;
}

export const SUN_SHADOWS: SunShadow[] = [
  {
    id: 'ego',
    aspect: 'Ego Inflation',
    arabicAspect: 'تضخّم الأنا',
    description:
      'ظلٌّ شمسيٌّ يجعل الإنسان يتضخّم في عين نفسه حتى يرى نفسه محور العالم. الطاقة الشمسية حين تنحرف تصبح غروراً يُعمي صاحبه عن رؤية الآخرين.',
    manifestation: [
      'الحديث عن النفس بلا توقّف في كل لقاء',
      'عدم الإصغاء للآخرين والانشغال بردّك',
      'الشعور بالتفوّق على كل من حولك',
    ],
    rootCause: 'Compensation for deep inner unworthiness',
    arabicRootCause: 'تعويضٌ عن شعورٍ عميق بعدم الاستحقاق',
    healing: [
      'تأمّلٌ يوميٌّ في محدودية الذات أمام الكون',
      'ممارسة الإصغاء النشط دون التحضير لردٍّ',
      'الاعتراف اليومي بثلاث فضائل في الآخرين',
    ],
    affirmation: 'أنا نورٌ في الكل، لا منفرداً عن الكل',
  },
  {
    id: 'arrogance',
    aspect: 'Arrogance and Pride',
    arabicAspect: 'الغرور والكبرياء',
    description:
      'ظلٌّ شمسيٌّ يُظهر الكبرياء الظاهري كقناعٍ يخفي هشاشةً داخلية. صاحبه يرفض النصيحة ولا يعترف بخطئه حمايةً لصورةٍ مثالية لا يملكها.',
    manifestation: [
      'رفض الاعتراف بالخطأ حتى لو كان واضحاً',
      'الازدراء الصامت لمن تراهم أقل شأناً',
      'الانفعال الشديد عند النقد البنّاء',
    ],
    rootCause: 'Fear of vulnerability and shame',
    arabicRootCause: 'خوفٌ من الهشاشة والعار',
    healing: [
      'الاعتراف بخطأٍ صغير أمام شخصٍ تثق به',
      'تأمّلٌ في لحظاتٍ ضعفت فيها فتعلّمت',
      'ممارسة طلب النصيحة من أصغر منك',
    ],
    affirmation: 'قوّتي في اعترافي بضعفي، لا في إنكاري له',
  },
  {
    id: 'attention',
    aspect: 'Need for Attention',
    arabicAspect: 'الحاجة للانتباه',
    description:
      'ظلٌّ شمسيٌّ يتجلّى في الحاجة المرضية لأن يكون المرء محور الانتباه دائماً. يحوّل كل لحظةٍ إلى مسرحٍ لنفسه ويتألّم إذا لم يُلاحَظ.',
    manifestation: [
      'صناعة الأزمات لجذب الاهتمام',
      'نشر التفاصيل الشخصية بكثرة على العامّة',
      'الغيرة من نجاح الآخرين ومحاولة سرقة الضوء',
    ],
    rootCause: 'Childhood emotional neglect',
    arabicRootCause: 'إهمالٌ عاطفيٌّ في الطفولة',
    healing: [
      'تأمّلٌ يوميٌّ بدون مشاركة على الإنترنت',
      'الاحتفال بنجاح الآخرين بصدقٍ وأمانة',
      'بناء علاقةٍ مع الذات تُغني عن الاعتماد الخارجي',
    ],
    affirmation: 'أنا مرئيٌّ لنفسي أوّلاً، فأستغني عن عيون الآخرين',
  },
  {
    id: 'egocentric',
    aspect: 'Self-Centeredness',
    arabicAspect: 'التمركز حول الذات',
    description:
      'ظلٌّ شمسيٌّ يرى العالم كلّه من زاوية ذاته فقط. صاحبه يقيس كل شيءٍ بمدى نفعه له ولا يستطيع رؤية العالم بعيون الآخرين.',
    manifestation: [
      'تقييم كل حدثٍ بمدى تأثيره عليك وحدك',
      'صعوبة الاحتفال بفرحٍ لا يعنيك مباشرة',
      'تقديم مصلحتك على مصلحة الجماعة دائماً',
    ],
    rootCause: 'Survival mode from past scarcity',
    arabicRootCause: 'وضع البقاء من شحٍّ قديم',
    healing: [
      'تأمّلٌ يوميٌّ في معاناة الآخرين حول العالم',
      'تقديم خدمةٍ مجانيةٍ دون انتظار شكر',
      'الصوم عن الحديث عن الذات يوماً كاملاً',
    ],
    affirmation: 'أنا خليةٌ في جسد الكون، أصحّ إذا صحّ الكل',
  },
];

// ===== Tab 2: ظل القمر =====
export interface MoonShadow {
  id: string;
  aspect: string;
  arabicAspect: string;
  description: string;
  manifestation: string[];
  rootCause: string;
  arabicRootCause: string;
  healing: string[];
  affirmation: string;
}

export const MOON_SHADOWS: MoonShadow[] = [
  {
    id: 'manipulation',
    aspect: 'Emotional Manipulation',
    arabicAspect: 'التلاعب العاطفي',
    description:
      'ظلٌّ قمريٌّ يستخدم المشاعر أداةً للتحكّم بالآخرين. صاحبه يستدرج الشفقة أو يخلق الذنب لإجبار الآخرين على فعل ما يريد دون أن يطلب ذلك صراحةً.',
    manifestation: [
      'استخدام الصمت العقابي للضغط على الآخر',
      'تذكير الآخرين بفضلك عليهم لإرغامهم',
      'البكاء أو إظهار الضحية لتجنب المسؤولية',
    ],
    rootCause: 'Powerlessness learned in childhood',
    arabicRootCause: 'شعورٌ بالعجز تَعلَّم في الطفولة',
    healing: [
      'التدرّب على الطلب المباشر لما تريد',
      'تأمّلٌ في لحظاتٍ شعرت فيها بالعجز',
      'احترام حقّ الآخر في الرفض دون انتقام',
    ],
    affirmation: 'أنا أطلب ما أريد بوضوحٍ وأحترم اختيار الآخر',
  },
  {
    id: 'moodswings',
    aspect: 'Mood Swings',
    arabicAspect: 'تقلّبات المزاج',
    description:
      'ظلٌّ قمريٌّ يتجلّى في تقلّباتٍ مزاجية حادّةٍ دون سببٍ ظاهر. صاحبه تتحكم به مشاعره فتتحوّل من الفرح إلى الحزن في لحظات.',
    manifestation: [
      'الغضب المفاجئ من تصرّفٍ بسيط',
      'الانطواء التام بعد لحظاتٍ من المرح',
      'اتخاذ قراراتٍ في لحظة انفعالٍ ثم الندم',
    ],
    rootCause: 'Unprocessed emotional trauma',
    arabicRootCause: 'صدماتٌ عاطفية غير معالَجة',
    healing: [
      'تدوين المشاعر اليومية لمراقبة الأنماط',
      'الانتظار 24 ساعة قبل أي قرارٍ كبير',
      'تأملٌ قمريٌّ يربط المزاج بأطوار القمر',
    ],
    affirmation: 'أنا سيّد موجتي العاطفية لا عبدها',
  },
  {
    id: 'clinginess',
    aspect: 'Emotional Dependence',
    arabicAspect: 'الاعتماد العاطفي',
    description:
      'ظلٌّ قمريٌّ يتعلّق بالآخرين بحدّةٍ تجعلهم يخنقون. صاحبه لا يستطيع البقاء وحيداً ويستمدّ قيمته من وجود الآخر بجانبه.',
    manifestation: [
      'الاتصال المتكرّر بالشريط خوفاً من الابتعاد',
      'الذعر عند أي إشارة برودٍ من الآخر',
      'فقدان الهوية خارج العلاقة العاطفية',
    ],
    rootCause: 'Abandonment wound',
    arabicRootCause: 'جرحُ الهجر',
    healing: [
      'تخصيص وقتٍ يوميٍّ للعزلة الإيجابية',
      'تطوير هوايةٍ وممارسةٍ مستقلّة عن الشريك',
      'تأمّلٌ في لحظاتٍ نجوت فيها وحيداً',
    ],
    affirmation: 'أنا كاملٌ بنفسي، والآخر إضافةٌ لا مصدرٌ لي',
  },
  {
    id: 'oversensitivity',
    aspect: 'Over-Sensitivity',
    arabicAspect: 'الحساسية المفرطة',
    description:
      'ظلٌّ قمريٌّ يتجلّى في حساسيةٍ مفرطة تجعل صاحبه يتأذّى من إشارةٍ أو نظرة. يحمل في قلبه جراحاً لا يراها الآخرون ويتراكم الألم حتى الانفجار.',
    manifestation: [
      'الإحساس بالإهانة من ملاحظةٍ بريئة',
      'تراكم الأذى الصغير ثم الانفجار فجأة',
      'تجنّب الناس خوفاً من الألم العاطفي',
    ],
    rootCause: 'Unhealed inner child wounds',
    arabicRootCause: 'جراح الطفل الداخلي غير المشفية',
    healing: [
      'تمارين الحدود الصحية لتقوية الذات',
      'تأمّلٌ حواريٌّ مع الطفل الداخلي يومياً',
      'تدوين ما أحزنك دون حكمٍ ثم تأمّله بهدوء',
    ],
    affirmation: 'أنا أحمي قلبي دون أن أُغلق أبوابه',
  },
];

// ===== Tab 3: ظلال الكواكب الأخرى =====
export interface PlanetShadow {
  id: string;
  planet: string;
  arabicPlanet: string;
  domain: string;
  arabicDomain: string;
  positiveExpression: string;
  arabicPositiveExpression: string;
  shadowExpression: string;
  arabicShadowExpression: string;
  manifestations: string[];
  healingPractices: string[];
  affirmation: string;
}

export const PLANET_SHADOWS: PlanetShadow[] = [
  {
    id: 'mars',
    planet: 'Mars',
    arabicPlanet: 'المريخ',
    domain: 'Action and Will',
    arabicDomain: 'الفعل والإرادة',
    positiveExpression: 'Courage, Initiative, Healthy Assertiveness',
    arabicPositiveExpression: 'الشجاعة، المبادرة، الحزم الصحي',
    shadowExpression: 'Aggression and Rage',
    arabicShadowExpression: 'العدوانية والغضب',
    manifestations: [
      'الانفجار في الغضب من إثارةٍ صغيرة',
      'الرغبة في السيطرة بالقوة على كل موقف',
      'تخريب العلاقات بكلماتٍ لا تُنسى',
    ],
    healingPractices: [
      'رياضةٌ بدنية قاسية لتصريف طاقة المريخ',
      'تأملٌ قبل الردّ بثوانٍ معدودة',
      'فنون قتالية دفاعية بروح الانضباط',
    ],
    affirmation: 'قوّتي طاقةٌ موجّهة لا سوطٌ يضرب',
  },
  {
    id: 'venus',
    planet: 'Venus',
    arabicPlanet: 'الزهرة',
    domain: 'Love and Beauty',
    arabicDomain: 'الحبّ والجمال',
    positiveExpression: 'Love, Harmony, Aesthetic Appreciation',
    arabicPositiveExpression: 'الحبّ، الانسجام، تقدير الجمال',
    shadowExpression: 'Superficiality and Vanity',
    arabicShadowExpression: 'السطحية والغرور الظاهري',
    manifestations: [
      'تقييم الناس والذات بناءً على المظهر وحده',
      'الإنفاق المفرط على المظاهر لإبهام الآخرين',
      'صعوبة الحبّ العميق خوفاً من رؤية القبح الداخلي',
    ],
    healingPractices: [
      'تأمّلٌ يوميٌّ في جمالٍ داخليٍّ لديك',
      'ممارسة الحبّ دون شرطٍ مع شخصٍ قريب',
      'الصيام عن المقارنات الظاهرية أسبوعاً',
    ],
    affirmation: 'جمالي الحقيقي يشرق من داخلي',
  },
  {
    id: 'saturn',
    planet: 'Saturn',
    arabicPlanet: 'زحل',
    domain: 'Structure and Discipline',
    arabicDomain: 'البنية والانضباط',
    positiveExpression: 'Discipline, Responsibility, Wisdom',
    arabicPositiveExpression: 'الانضباط، المسؤولية، الحكمة',
    shadowExpression: 'Restriction and Coldness',
    arabicShadowExpression: 'التقييد والبرود',
    manifestations: [
      'فرض قواعد صارمة على نفسك والآخرين بلا رحمة',
      'صعوبة التعبير عن الحبّ والمشاعر الدافئة',
      'الشعور بالذنب عند الاستمتاع بأي لحظة',
    ],
    healingPractices: [
      'تأمّلٌ في لحظاتٍ لعبٍ وعفويةٍ في طفولتك',
      'ممارسة الفعل دون هدفٍ مرةً في الأسبوع',
      'احتضان شخصٍ تحبّه لمدّة دقيقةٍ كاملة',
    ],
    affirmation: 'في البنية فرحٌ، وفي اللعب حكمة',
  },
  {
    id: 'jupiter',
    planet: 'Jupiter',
    arabicPlanet: 'المشتري',
    domain: 'Expansion and Wisdom',
    arabicDomain: 'التوسّع والحكمة',
    positiveExpression: 'Wisdom, Generosity, Faith',
    arabicPositiveExpression: 'الحكمة، الكرم، الإيمان',
    shadowExpression: 'Excess and Self-Righteousness',
    arabicShadowExpression: 'الإفراط والاستقواء الأخلاقي',
    manifestations: [
      'الإفراط في الطعام والشراب والإنفاق',
      'الوعظ المستمرّ للآخرين بأسلوبٍ متعالٍ',
      'الوعود الكبيرة دون قدرةٍ على الوفاء',
    ],
    healingPractices: [
      'صيامٌ يوميٌّ من الإفراط في عادةٍ واحدة',
      'الإصغاء دون تقديم نصيحةٍ في الحوار',
      'تأمّلٌ في الفرق بين الحكمة والادّعاء',
    ],
    affirmation: 'أوسّع بوعيٍ لا بشره، وأعطي بقدرٍ لا بتفريط',
  },
  {
    id: 'mercury',
    planet: 'Mercury',
    arabicPlanet: 'عطارد',
    domain: 'Communication and Mind',
    arabicDomain: 'التواصل والعقل',
    positiveExpression: 'Clarity, Wit, Honest Communication',
    arabicPositiveExpression: 'الوضوح، البديهة، التواصل الصادق',
    shadowExpression: 'Deception and Restless Mind',
    arabicShadowExpression: 'الخداع والعقل المستعجل',
    manifestations: [
      'الكذب الأبيض المتكرّر لتفادي المواجهة',
      'الثرثرة دون عمقٍ والقفز بين المواضيع',
      'استخدام الكلمات للتلاعب بالآخرين',
    ],
    healingPractices: [
      'الصمت عن الكلام غير الضروري يوماً في الأسبوع',
      'تأمّلٌ قبل الكتابة أو الكلام بثلاث أنفاس',
      'ممارسة الصدق حتى في التفاصيل الصغيرة',
    ],
    affirmation: 'كلمتي نورٌ يهدي، لا سهمٌ يخدع',
  },
];

// ===== Tab 4: حاسبة الظلال =====
export interface ShadowCalculationResult {
  dominantPlanet: string;
  arabicDominantPlanet: string;
  secondaryPlanet: string;
  arabicSecondaryPlanet: string;
  primaryShadow: string;
  arabicPrimaryShadow: string;
  message: string;
  practices: string[];
}

// Calculate weekday from a date
function getWeekday(date: Date): number {
  // 0 = Sunday, 1 = Monday, ..., 6 = Saturday
  return date.getDay();
}

// Map weekday to ruling planet
const WEEKDAY_PLANETS = [
  'sun',     // Sunday
  'moon',    // Monday
  'mars',    // Tuesday
  'mercury', // Wednesday
  'jupiter', // Thursday
  'venus',   // Friday
  'saturn',  // Saturday
];

const PLANET_ARABIC: Record<string, string> = {
  sun: 'الشمس',
  moon: 'القمر',
  mars: 'المريخ',
  mercury: 'عطارد',
  jupiter: 'المشتري',
  venus: 'الزهرة',
  saturn: 'زحل',
};

const PLANET_SHADOW_MESSAGE: Record<string, string> = {
  sun: 'ظلّ الشمس فيك هو تضخّم الأنا والحاجة للانتباه. تعلّم أن تنحني للكون ليرتفع نورك الحقيقي.',
  moon: 'ظلّ القمر فيك هو التلاعب العاطفي وتقلّبات المزاج. ثبّت قلبك على الجذور لا على المدّ والجزر.',
  mars: 'ظلّ المريخ فيك هو الغضب والاندفاع. وجّه شعلتك نحو بناءٍ لا هدم.',
  mercury: 'ظلّ عطارد فيك هو الخداع والثرثرة. أصغِ أكثر ممّا تتكلّم، فيتكشف لك ما تخفيه الكلمات.',
  jupiter: 'ظلّ المشتري فيك هو الإفراط والاستقواء. القناعة كنزٌ لا يفنى، والوعظ بلا فعلٍ صوتٌ أجوف.',
  venus: 'ظلّ الزهرة فيك هو السطحية والغرور الظاهري. انظر إلى ما تحت الجلد، فهناك الجمال الذي لا يفنى.',
  saturn: 'ظلّ زحل فيك هو التقييد والبرود. اكسر قوقعتك قليلاً، فالبنية بلا روحٍ سجنٌ جميل.',
};

const PLANET_PRACTICES: Record<string, string[]> = {
  sun: [
    'تأمّلٌ يوميٌّ في محدودية الذات أمام الكون',
    'ممارسة الإصغاء النشط دون التحضير لردٍّ',
    'الاعتراف اليومي بفضائل في الآخرين',
  ],
  moon: [
    'التدرّب على الطلب المباشر لما تريد',
    'تدوين المشاعر اليومية لمراقبة الأنماط',
    'تأملٌ قمريٌّ يربط المزاج بأطوار القمر',
  ],
  mars: [
    'رياضةٌ بدنية قاسية لتصريف طاقة المريخ',
    'تأملٌ قبل الردّ بثوانٍ معدودة',
    'فنون قتالية دفاعية بروح الانضباط',
  ],
  mercury: [
    'الصمت عن الكلام غير الضروري يوماً في الأسبوع',
    'تأمّلٌ قبل الكتابة أو الكلام بثلاث أنفاس',
    'ممارسة الصدق حتى في التفاصيل الصغيرة',
  ],
  jupiter: [
    'صيامٌ يوميٌّ من الإفراط في عادةٍ واحدة',
    'الإصغاء دون تقديم نصيحةٍ في الحوار',
    'تأمّلٌ في الفرق بين الحكمة والادّعاء',
  ],
  venus: [
    'تأمّلٌ يوميٌّ في جمالٍ داخليٍّ لديك',
    'ممارسة الحبّ دون شرطٍ مع شخصٍ قريب',
    'الصيام عن المقارنات الظاهرية أسبوعاً',
  ],
  saturn: [
    'تأمّلٌ في لحظاتٍ لعبٍ وعفويةٍ في طفولتك',
    'ممارسة الفعل دون هدفٍ مرةً في الأسبوع',
    'احتضان شخصٍ تحبّه لمدّة دقيقةٍ كاملة',
  ],
};

const PLANET_SHADOW_NAME: Record<string, string> = {
  sun: 'تضخّم الأنا',
  moon: 'التلاعب العاطفي',
  mars: 'الغضب والعدوانية',
  mercury: 'الخداع والثرثرة',
  jupiter: 'الإفراط والاستقواء',
  venus: 'السطحية والغرور',
  saturn: 'التقييد والبرود',
};

const PLANET_DOMAIN: Record<string, string> = {
  sun: 'الهويّة والذات',
  moon: 'المشاعر واللاوعي',
  mars: 'الفعل والإرادة',
  mercury: 'التواصل والعقل',
  jupiter: 'التوسّع والحكمة',
  venus: 'الحبّ والجمال',
  saturn: 'البنية والانضباط',
};

export function calculateShadowPlanets(
  year: number,
  month: number,
  day: number
): ShadowCalculationResult {
  const birthDate = new Date(year, month - 1, day);
  const weekday = getWeekday(birthDate);

  // Primary planet from weekday
  const primaryPlanetKey = WEEKDAY_PLANETS[weekday] ?? 'sun';

  // Secondary planet from day of month (cycles through planets)
  const dayCycle = (day - 1) % 7;
  let secondaryPlanetKey = WEEKDAY_PLANETS[dayCycle] ?? 'sun';
  if (secondaryPlanetKey === primaryPlanetKey) {
    secondaryPlanetKey = WEEKDAY_PLANETS[(dayCycle + 3) % 7] ?? 'sun';
  }

  return {
    dominantPlanet: primaryPlanetKey,
    arabicDominantPlanet: PLANET_ARABIC[primaryPlanetKey] ?? 'الشمس',
    secondaryPlanet: secondaryPlanetKey,
    arabicSecondaryPlanet: PLANET_ARABIC[secondaryPlanetKey] ?? 'الشمس',
    primaryShadow: PLANET_SHADOW_NAME[primaryPlanetKey] ?? 'تضخّم الأنا',
    arabicPrimaryShadow: PLANET_SHADOW_NAME[primaryPlanetKey] ?? 'تضخّم الأنا',
    message: PLANET_SHADOW_MESSAGE[primaryPlanetKey] ?? '',
    practices: PLANET_PRACTICES[primaryPlanetKey] ?? [],
  };
}

export function getPlanetDomain(planetKey: string): string {
  return PLANET_DOMAIN[planetKey] || '';
}

// Quick guide for shadow work
export interface ShadowWorkStep {
  id: string;
  step: number;
  arabicStep: number;
  title: string;
  arabicTitle: string;
  description: string;
}

export const SHADOW_WORK_STEPS: ShadowWorkStep[] = [
  {
    id: 'step1',
    step: 1,
    arabicStep: 1,
    title: 'Recognition',
    arabicTitle: 'الاعتراف',
    description:
      'الخطوة الأولى هي الاعتراف بوجود الظلّ. راقب ردود أفعالك المفاجئة وانفعالاتك غير المتوقّعة، فهي بوابات الظلّ.',
  },
  {
    id: 'step2',
    step: 2,
    arabicStep: 2,
    title: 'Ownership',
    arabicTitle: 'التملّك',
    description:
      'بعد الاعتراف، تملّك الظلّ دون حكمٍ على نفسك. قل: هذا الجزء فيّ، وأنا أتقبّله دون أن أتركه يحكمني.',
  },
  {
    id: 'step3',
    step: 3,
    arabicStep: 3,
    title: 'Dialog',
    arabicTitle: 'الحوار',
    description:
      'داخل الظلّ كنزٌ من الطاقة. تحدّث معه في التأمّل أو الكتابة، اسأله ما يريد وما يخاف، وأصغِ لإجاباته.',
  },
  {
    id: 'step4',
    step: 4,
    arabicStep: 4,
    title: 'Integration',
    arabicTitle: 'الدمج',
    description:
      'حوّل طاقة الظلّ إلى فعلٍ صالح. غضب المريخ يصبح شجاعة، خوف القمر يصبح حكمة، برود زحل يصبح صبراً.',
  },
  {
    id: 'step5',
    step: 5,
    arabicStep: 5,
    title: 'Release',
    arabicTitle: 'الإطلاق',
    description:
      'بعد الدمج، أطلق ما تبقّى من ظلّ لا يحتاجه الكيان. تصبح الظلال أقواساً تمرّ منها إلى النور.',
  },
];
