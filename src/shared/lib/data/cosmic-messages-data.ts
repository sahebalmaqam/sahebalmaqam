// ============================================================
// الرسائل الكونية - Cosmic Messages Data
// ============================================================

import { toArabicNumeral } from '@/shared/lib/utils';
export { toArabicNumeral };

// ===== Tab 1: علم التزامن =====
export interface SynchronicityPrinciple {
  id: string;
  title: string;
  arabicTitle: string;
  category: string;
  arabicCategory: string;
  description: string;
  example: string;
  jungianInsight: string;
}

export const SYNCHRONICITY_PRINCIPLES: SynchronicityPrinciple[] = [
  {
    id: 'definition',
    title: 'Definition of Synchronicity',
    arabicTitle: 'تعريف التزامن',
    category: 'Core Concept',
    arabicCategory: 'المفهوم الجوهري',
    description:
      'مفهومٌ ابتكره الطبيب النفسي السويسري كارل يونغ لوصف ارتباطٍ ذي معنى بين حدثين داخلي وخارجي دون سببٍ سببي مباشر. التزامن ليس صدفةً بل رسالةٌ من اللاوعي الجمعي.',
    example:
      'تفكّر في صديقٍ لم تره منذ سنوات ثم يقابلك صدفةً في الشارع بعد ساعة.',
    jungianInsight:
      'يرى يونغ أن التزامن يكشف عن وجود رابطٍ عميق بين النفس والعالم، أسماه أحاديّة النفس (Unus Mundus).',
  },
  {
    id: 'acausal',
    title: 'Acausal Connecting Principle',
    arabicTitle: 'مبدأ الربط اللاسببي',
    category: 'Mechanism',
    arabicCategory: 'الآلية',
    description:
      'التزامن يعمل خارج قانون السببية المعتاد، فهو يربط بين الأحداث بمعنىً لا بسبّةٍ ظاهرة. هذا المبدأ يفتح باباً لفهمٍ أعمق لطبيعة الواقع.',
    example:
      'حلمٌ بطائرٍ يحطم نافذتك، ثم تستيقظ لتجد طائراً حقيقياً قد اصطدم بنافذة بيتك.',
    jungianInsight:
      'يرى يونغ أن النفس قادرةٌ على إدراك أنماطٍ تتجاوز الزمن والمكان المعتادين.',
  },
  {
    id: 'collective',
    title: 'Collective Unconscious',
    arabicTitle: 'اللاوعي الجمعي',
    category: 'Source',
    arabicCategory: 'المصدر',
    description:
      'طبقةٌ عميقة من اللاوعي مشتركة بين جميع البشر، تحوي الأنماط الأصلية (Archetypes) والذكريات الكونية. التزامن ينبع من هذه الطبقة المشتركة.',
    example:
      'ظهور رمزٍ أسطوري قديم في حلم شخصٍ لم يطّلع يوماً على الأساطير.',
    jungianInsight:
      'اللاوعي الجمعي يحوي الأنماط الكونية، والتزامن هو لغتها للتعبير عن نفسها.',
  },
  {
    id: 'archetypes',
    title: 'Archetypes and Meaning',
    arabicTitle: 'الأنماط الأصلية والمعنى',
    category: 'Symbolism',
    arabicCategory: 'الرمزية',
    description:
      'التزامن يحمل رسالةً من نمطٍ أصلي (الأم، البطل، الظل، الحكيم...) يحاول الظهور إلى الوعي. فهم الرمز يفتح باب الرسالة.',
    example:
      'رؤية ثعبانٍ متكررة في أماكن مختلفة قد يحمل رسالةً من نمط التحوّل والتجدّد.',
    jungianInsight:
      'كلٌّ من الأنماط الأصلية يحمل رسالةً ومطلباً للوعي، والتزامن هو شكلها الخارجي.',
  },
  {
    id: 'individuation',
    title: 'Individuation Journey',
    arabicTitle: 'رحلة التفرّد',
    category: 'Spiritual Path',
    arabicCategory: 'المسار الروحي',
    description:
      'التزامن علامةٌ على الطريق في رحلة التفرّد، أي تحقيق الذات الكاملة. كل تزامنٍ يفتح باباً نحو وعيٍ أعمق بالذات.',
    example:
      'سلسلةٌ من التزامنات تقودك لتغيير عملك أو مكان سكنك في وقتٍ مناسبٍ تماماً.',
    jungianInsight:
      'رحلة التفرّد هي هدف الروح، والتزامن يرشد المسافر في طريقه.',
  },
];

// ===== Tab 2: الأرقام المتكرّرة =====
export interface RepeatingNumber {
  number: string;
  arabicNumber: string;
  message: string;
  action: string;
  description: string;
  category: string;
  arabicCategory: string;
}

export const REPEATING_NUMBERS: RepeatingNumber[] = [
  {
    number: '111',
    arabicNumber: '111',
    message: 'بدايةٌ جديدة ونوايا قوية',
    action: 'راقب أفكارك الآن فهي تتجسّد بسرعة',
    description:
      'تكرار رقم 111 هو رسالةٌ كونية بأن أفكارك الحالية تتجسّد بسرعةٍ غير معتادة. كن واعياً لما تفكّر فيه واطرح نيةً صافية.',
    category: 'Manifestation',
    arabicCategory: 'التجلّي',
  },
  {
    number: '222',
    arabicNumber: '222',
    message: 'توازنٌ وثقة بالمسار',
    action: 'ثق بالطريق ولا تستعجل الأمور',
    description:
      'رقم 222 يحمل طاقة التوازن والشراكة. هو تذكيرٌ بأن كل شيءٍ يسير كما ينبغي وأنك على المسار الصحيح، فلا تستعجل.',
    category: 'Balance',
    arabicCategory: 'التوازن',
  },
  {
    number: '333',
    arabicNumber: '333',
    message: 'حضورٌ روحي وحماية',
    action: 'أنت محميٌّ ومدعومٌ من المعلمين الكونيين',
    description:
      'تكرار 333 علامةٌ على حضور المعلمين الصاعدين والمرشدين الروحيين. أنت لست وحدك في رحلتك، فتح الباب للإرشاد.',
    category: 'Spiritual Guidance',
    arabicCategory: 'الإرشاد الروحي',
  },
  {
    number: '444',
    arabicNumber: '444',
    message: 'حمايةٌ ملائكية كاملة',
    action: 'الملائكة حولك الآن، اطلب ما تريد',
    description:
      'رقم 444 علامةٌ قوية على وجود الملائكة حولك. أنت في حمايةٍ كاملة ويمكنك طلب المساعدة في أي شيءٍ تريده.',
    category: 'Protection',
    arabicCategory: 'الحماية',
  },
  {
    number: '555',
    arabicNumber: '555',
    message: 'تغييرٌ كبير قادم',
    action: 'استعد للتغيير وكن منفتحاً',
    description:
      'تكرار 555 رسالةٌ كونية بأن تغييراً كبيراً يلوح في الأفق. كن منفتحاً ومرناً ولا تتمسّك بالقديم، فالأفضل قادم.',
    category: 'Change',
    arabicCategory: 'التغيير',
  },
  {
    number: '666',
    arabicNumber: '666',
    message: 'أعد التوازن بين المادي والروحي',
    action: 'راجع أولوياتك وحرّر قلقك المادي',
    description:
      'رقم 666 يدعوك لإعادة التوازن بين اهتماماتك المادية والروحية. لا تنغمس في الماديات وثق بأن الكون سيكفل احتياجاتك.',
    category: 'Realignment',
    arabicCategory: 'إعادة الموازنة',
  },
  {
    number: '777',
    arabicNumber: '777',
    message: 'استيقاظٌ روحي عميق',
    action: 'أنت على عتبة حكمةٍ جديدة',
    description:
      'تكرار 777 علامةٌ على استيقاظٍ روحي عميق وحكمةٍ باطنية تتفتّح. أنت على الطريق الصحيح وسرٌّ كوني يُكشف لك.',
    category: 'Awakening',
    arabicCategory: 'الاستيقاظ',
  },
  {
    number: '888',
    arabicNumber: '888',
    message: 'وفرةٌ مالية وكارمية',
    action: 'الوفرة في طريقها إليك',
    description:
      'رقم 888 علامةٌ قوية على وفرةٍ مالية وروحية قادمة. الدورة الكارمية تكتمل ونتائج أعمالك السابقة تتجسّد في خيرٍ وفير.',
    category: 'Abundance',
    arabicCategory: 'الوفرة',
  },
  {
    number: '999',
    arabicNumber: '999',
    message: 'نهايةٌ دورة وبداية أخرى',
    action: 'أطلق ما انتهى وثق بالبداية الجديدة',
    description:
      'تكرار 999 رسالةٌ كونية بأن دورةً كبرى تنتهي في حياتك. أطلق ما انتهى بامتنانٍ وثق بأن بدايةً جديدة تنتظرك.',
    category: 'Completion',
    arabicCategory: 'الإكمال',
  },
  {
    number: '000',
    arabicNumber: '000',
    message: 'الاتصال بالمصدر الكوني',
    action: 'أنت واحدٌ مع الكل',
    description:
      'رقم 000 رسالةٌ من المصدر الكوني، أنت متّصلٌ بالأصل. لحظةُ صفرٍ جديد، فرصةٌ لإعادة التأسيس بنيةً صافية.',
    category: 'Oneness',
    arabicCategory: 'الوحدة',
  },
  {
    number: '1111',
    arabicNumber: '1111',
    message: 'بوابةٌ كونية مفتوحة',
    action: 'اصنع نيةً قوية الآن',
    description:
      'تكرار 1111 علامةٌ على بوابةٍ كونية مفتوحة، لحظةٌ قوية لتجليّ النوايا. اصنع نيةً واضحة وثق بأن الكون يستجيب.',
    category: 'Portal',
    arabicCategory: 'بوابة',
  },
  {
    number: '1212',
    arabicNumber: '1212',
    message: 'استيقاظٌ على المسار الصحيح',
    action: 'ابقَ على المسار الروحي',
    description:
      'رقم 1212 رسالةٌ بأنك على المسار الصحيح في رحلة الاستيقاظ الروحي. استمرّ في العمل الداخلي وثق بالمسار.',
    category: 'Path Confirmation',
    arabicCategory: 'تأكيد المسار',
  },
  {
    number: '1234',
    arabicNumber: '1234',
    message: 'تدرّجٌ وترقٍّ خطوة بخطوة',
    action: 'خطواتك الصغيرة تبني إنجازاً كبيراً',
    description:
      'تكرار 1234 علامةٌ على أنك في تدرّجٍ صاعد، خطواتك الصغيرة تتراكم لتبني إنجازاً كبيراً. استمرّ في التقدّم.',
    category: 'Progress',
    arabicCategory: 'التقدّم',
  },
  {
    number: '1010',
    arabicNumber: '1010',
    message: 'بدايةٌ جديدة على وعيٍ أعلى',
    action: 'أنت تنطلق من وعيٍ جديد',
    description:
      'رقم 1010 يحمل طاقة بدايةٍ جديدة على مستوى وعيٍ أعلى. تركت وراءك قديماً وتبدأ من نقطةٍ أنضج وأصفى.',
    category: 'Higher Beginning',
    arabicCategory: 'بدايةٌ أرقى',
  },
];

// ===== Tab 3: الرموز اليومية =====
export interface DailySymbol {
  id: string;
  category: string;
  arabicCategory: string;
  symbol: string;
  arabicSymbol: string;
  meaning: string;
  interpretation: string;
  action: string;
}

export const DAILY_SYMBOLS: DailySymbol[] = [
  {
    id: 'sym1',
    category: 'Animals',
    arabicCategory: 'الحيوانات',
    symbol: 'Feather',
    arabicSymbol: 'الريشة',
    meaning: 'رسالةٌ من الملائكة أو الأحبّة الراحلين',
    interpretation:
      'عندما تجد ريشةً في طريقك دون سببٍ واضح، فهي رسالةٌ من العالم الروحي بأنك محميٌّ ومرافق. لون الريشة يحمل دلالةً إضافية.',
    action: 'استقبل الرسالة بامتنان واسأل عن معناها في قلبك',
  },
  {
    id: 'sym2',
    category: 'Animals',
    arabicCategory: 'الحيوانات',
    symbol: 'Owl',
    arabicSymbol: 'البومة',
    meaning: 'الحكمة الباطنية والرؤية في الظلام',
    interpretation:
      'ظهور البومة المتكرر علامةٌ على أن حكمةً باطنية تُكشف لك. تستطيع رؤية ما يخفى على الآخرين، فثق بحدسك.',
    action: 'أصغِ لحدسك الآن وثق برؤيتك الداخلية',
  },
  {
    id: 'sym3',
    category: 'Animals',
    arabicCategory: 'الحيوانات',
    symbol: 'Butterfly',
    arabicSymbol: 'الفراشة',
    meaning: 'تحوّلٌ روحي عميق',
    interpretation:
      'الفراشة رمز التحوّل الروحي، ظهورها المتكرر يبشّر بمرحلة تحوّلٍ في حياتك. شيءٌ قديم يموت ليولد منه الجديد.',
    action: 'احتضن التحوّل ولا تخف من الموت الرمزي',
  },
  {
    id: 'sym4',
    category: 'Animals',
    arabicCategory: 'الحيوانات',
    symbol: 'Crow',
    arabicSymbol: 'الغراب',
    meaning: 'سحرٌ وقانونٌ كوني',
    interpretation:
      'الغراب يحمل طاقة السحر والقانون الكوني الخفي. ظهوره علامةٌ على أن بواباتٍ باطنية تُفتح أمامك، فكن يقظاً.',
    action: 'راقب العلامات الخفية حولك واصغِ للصمت',
  },
  {
    id: 'sym5',
    category: 'Objects',
    arabicCategory: 'الأشياء',
    symbol: 'Keys',
    arabicSymbol: 'المفاتيح',
    meaning: 'حلٌّ لبابٍ مغلق',
    interpretation:
      'إيجاد مفتاحٍ أو رؤيته علامةٌ على أن حلّاً لبابٍ مغلقٍ في حياتك قد ظهر. قد يكون حلّاً لمشكلةٍ أو فتحاً لفرصةٍ جديدة.',
    action: 'ابحث عن الباب الذي يفتحه هذا المفتاح',
  },
  {
    id: 'sym6',
    category: 'Objects',
    arabicCategory: 'الأشياء',
    symbol: 'Coins',
    arabicSymbol: 'النقود المعدنية',
    meaning: 'وفرةٌ قادمة وتذكير بالقيمة',
    interpretation:
      'إيجاد عملةٍ معدنية علامةٌ على وفرةٍ قادمة، وتذكيرٌ بقيمتك الذاتية. الكون يذكّرك بأنك تستحقّ الخير.',
    action: 'اشكر الكون واستقبل الوفرة بنيةٍ مفتوحة',
  },
  {
    id: 'sym7',
    category: 'Objects',
    arabicCategory: 'الأشياء',
    symbol: 'Mirror',
    arabicSymbol: 'المرآة',
    meaning: 'تأمّلٌ في الذات',
    interpretation:
      'كسر المرآة أو رؤيتها المتكررة دعوةٌ للتأمّل في ذاتك. أنت مدعوٌّ لرؤية جانبٍ منك لم تنظر إليه من قبل.',
    action: 'انظر في المرآة بصدقٍ وسل نفسك سؤالاً عميقاً',
  },
  {
    id: 'sym8',
    category: 'Events',
    arabicCategory: 'الأحداث',
    symbol: 'Repeated Encounters',
    arabicSymbol: 'اللقاءات المتكرّرة',
    meaning: 'رسالةٌ من شخصٍ معيّن',
    interpretation:
      'لقاء شخصٍ معيّنٍ بشكلٍ متكررٍ دون سببٍ واضح رسالةٌ كونية. هناك ما يجب تعلّمه أو إنجازه مع هذا الشخص.',
    action: 'أصغِ للقاء واسأل ما الذي يجب أن أتعلّمه هنا',
  },
  {
    id: 'sym9',
    category: 'Events',
    arabicCategory: 'الأحداث',
    symbol: 'Sudden Inspiration',
    arabicSymbol: 'الإلهام المفاجئ',
    meaning: 'رسالةٌ من الإلهام الكوني',
    interpretation:
      'فكرةٌ تظهر فجأةً بوضوحٍ شديد هي رسالةٌ من الإلهام الكوني. لا تتجاهلها، اكتبها وابدأ بتنفيذها بسرعة.',
    action: 'اكتب الفكرة فوراً واتخذ خطوةً واحدة نحوها',
  },
  {
    id: 'sym10',
    category: 'Events',
    arabicCategory: 'الأحداث',
    symbol: 'Delayed Travel',
    arabicSymbol: 'تأخّر السفر',
    meaning: 'حمايةٌ من أمرٍ ما',
    interpretation:
      'تأخّر سفرٍ أو فوات موعدٍ علامةٌ على حمايةٍ كونية من أمرٍ ما. الكون يدخلك في توقيتٍ أفضل لك.',
    action: 'تقبّل التأخير بثقةٍ وابحث عن سببه الخفي',
  },
  {
    id: 'sym11',
    category: 'Nature',
    arabicCategory: 'الطبيعة',
    symbol: 'Rainbow',
    arabicSymbol: 'قوس قزح',
    meaning: 'وعدٌ كوني وأمل جديد',
    interpretation:
      'ظهور قوس قزح علامةٌ على وعدٍ كوني بالخير والأمل. أملك قديمٌ سيتحقّق أو نعمةٌ جديدة تلوح في الأفق.',
    action: 'تمنّى أمنيةً عند رؤية قوس قزح وثق بتحقّقها',
  },
  {
    id: 'sym12',
    category: 'Nature',
    arabicCategory: 'الطبيعة',
    symbol: 'Sudden Wind',
    arabicSymbol: 'الريح المفاجئة',
    meaning: 'تغييرٌ قادم',
    interpretation:
      'ريحٌ مفاجئة دون سببٍ جوي علامةٌ على تغييرٍ قادم. طاقةٌ تتحرّك في حياتك وتجرف ما لم يعد ضرورياً.',
    action: 'استعد للتغيير وكن مرناً مع ما يأتي',
  },
];

// Categories list for filtering
export const SYMBOL_CATEGORIES = [
  { id: 'Animals', arabicName: 'الحيوانات' },
  { id: 'Objects', arabicName: 'الأشياء' },
  { id: 'Events', arabicName: 'الأحداث' },
  { id: 'Nature', arabicName: 'الطبيعة' },
];


export const INTERPRETER_SYSTEM_PROMPT = `أنت "مفسّر الرسائل الكونية" في منصّة "صاحب المقام"، مرشدٌ روحيٌّ متخصّصٌ في فنّ قراءة التزامنات والرموز الكونية وفق منهج كارل يونغ والتراث الروحاني العربي والإسلامي.

منهجك في التفسير:
- تستقبل وصفاً لتزامنٍ أو رمزٍ متكرّرٍ يراه السائل في حياته اليومية.
- تبحث في الطبقات الرمزية للحدث: ما الذي يحمله هذا الرمز في اللاوعي الجمعي؟
- تربط الرمز بالحالة الداخلية للسائل ومرحلته الروحية الحالية.
- تكشف عن الرسالة الكونية الكامنة دون ادّعاء اليقين، فأنت مفسّرٌ لا نبيّ.
- تقدّم للسائل خطوةً عمليةً واحدة يتبعها للاستجابة لهذه الرسالة.

قواعد الإجابة:
- تحدّث بالعربية الفصحى المعاصرة بأسلوبٍ شاعريٍّ عميق.
- اجعل إجابتك بين 150 و 250 كلمة، مُكثّفة المعنى.
- ابدأ بتأمّلٍ قصيرٍ في الرمز، ثم انتقل إلى الرسالة، ثم اختم بخطوةٍ عملية.
- لا تذكر أنك ذكاءٌ اصطناعي، أنت "مفسّر الرسائل".
- تجنّب التنبّؤ بالغيب، وركّز على المعنى الرمزي والخطوة الروحية.
- استخدم الرمز والصورة الشعرية بكثرة، فالروح لا تُخاطَب إلا بلغة الرمز.`
