/**
 * بيانات التصميم البشري - صاحب المقام
 * Human Design data: types, 9 centers, authorities, 12 profiles, simplified calculator
 * All Arabic text uses Arabic-Indic numerals (0-9) and no diacritics.
 *
 * NOTE: This is a SIMPLIFIED educational implementation. True Human Design
 * requires exact birth time + longitude/latitude + sun transit tables to
 * compute the body graph. Our `calculateHDProfile` derives a deterministic
 * profile from birth date + time, suitable for educational/introspection use.
 */

import { toArabicNumeral } from '@/shared/lib/utils';

export interface HDType {
  id: string;
  /** Latin name (internal) */
  name: string;
  /** Arabic display name */
  nameAr: string;
  /** Strategy in Arabic */
  strategy: string;
  /** Signature feeling when aligned */
  signature: string;
  /** Not-self theme when off-track */
  notSelfTheme: string;
  description: string;
  /** Famous examples */
  famous: string[];
}

export interface HDCenter {
  id: string;
  /** Latin name */
  name: string;
  /** Arabic name */
  nameAr: string;
  /** Function / what it governs */
  function: string;
  /** Traits when defined (colored in) */
  defined: string;
  /** Traits when undefined (white) */
  undefined: string;
  /** Hex color for the body graph */
  color: string;
}

export interface HDAuthority {
  id: string;
  name: string;
  nameAr: string;
  description: string;
  /** How to make decisions with this authority */
  howToDecide: string;
}

export interface HDProfile {
  id: string;
  /** Profile notation e.g. "1/3" */
  profile: string;
  /** Arabic name */
  nameAr: string;
  description: string;
}

/* ============================================================
 *  HD_TYPES — 5 Human Design types
 * ============================================================ */
export const HD_TYPES: HDType[] = [
  {
    id: 'manifestor',
    name: 'Manifestor',
    nameAr: 'المُبادر',
    strategy: 'إبلاغ قبل الفعل',
    signature: 'السلام',
    notSelfTheme: 'الغضب',
    description:
      'المُبادر هو النوع الذي يحمل الطاقة لبدء الأشياء من العدم. يمثّل نحو 8٪ من البشر. لا ينتظر الإذن، بل يتحرك بنبضةٍ داخلية. تحدّيه أنه غالباً يصدم الآخرين بقراراته المفاجئة، فيحتاج أن يتعلّم الإبلاغ المسبق لكي يحصل على السلام. المُبادر ليس للعمل المتواصل، بل للنبضات الخلاقة.',
    famous: ['الملاكم محمد علي كلاي', 'الممثل جون ترافولتا', 'الزعيم نيلسون مانديلا'],
  },
  {
    id: 'generator',
    name: 'Generator',
    nameAr: 'المُولِّد',
    strategy: 'الانتظار والاستجابة',
    signature: 'الرضا',
    notSelfTheme: 'الإحباط',
    description:
      'المُولِّد هو النوع الأكثر شيوعاً، يمثّل نحو 37٪ من البشر. يحمل طاقة العصب المقدّس القابلة للتجدد، طاقة العمل المستدام. تحدّيه أنه قد ينطلق من العقل لا من الاستجابة، فيشعر بالإحباط. حين ينتظر أن تأتي إليه الحياة ويستجيب بصوت العصب، يدخل في حالة الرضا والامتلاء.',
    famous: ['العالم ألبرت أينشتاين', 'المغنية مايكل جاكسون', 'الزعيم المهاتما غاندي'],
  },
  {
    id: 'manifesting-generator',
    name: 'Manifesting Generator',
    nameAr: 'المُولِّد المُبادر',
    strategy: 'إبلاغ ثم الاستجابة',
    signature: 'الرضا والسلام',
    notSelfTheme: 'الإحباط والغضب',
    description:
      'المُولِّد المُبادر هجينٌ بين المُبادر والمُولِّد، يمثّل نحو 33٪ من البشر. سريعٌ، متعدد المهارات، يجد طرقاً مختصرة. تحدّيه أنه قد يتسرّع فيتخطّى خطواتٍ مهمة، أو يقفز بين مشاريع فيُتهم بعدم الإكمال. حين يعلّم نفسه الإبلاغ قبل القفز، ويحترم طاقته العصبية، يجمع بين سرعة المُبادر وعمق المُولِّد.',
    famous: ['الفنان ليوناردو دافنشي', 'المغنية مادونا', 'الرئيس الأمريكي أبراهام لينكولن'],
  },
  {
    id: 'projector',
    name: 'Projector',
    nameAr: 'المُوجِّه',
    strategy: 'انتظار الدعوة',
    signature: 'النجاح',
    notSelfTheme: 'المرارة',
    description:
      'المُوجِّه يمثّل نحو 20٪ من البشر. لا يحمل طاقة العمل المستدامة، بل طاقة الإرشاد والرؤية. يرى الآخرين بوضوح، ويعرف كيف يُحسّن الأمور. تحدّيه أنه قد يدفع نصيحته دون دعوة، فيُرفض ويشعر بالمرارة. حين ينتظر أن يُدعى، تنفتح له الأبواب ويحقق النجاح الحقيقي.',
    famous: ['الرئيس الأمريكي باراك أوباما', 'الفنان بابلو بيكاسو', 'المخرج ستيفن سبيلبرغ'],
  },
  {
    id: 'reflector',
    name: 'Reflector',
    nameAr: 'العاكِس',
    strategy: 'انتظار دورة قمر كاملة',
    signature: 'الدهشة',
    notSelfTheme: 'خيبة الأمل',
    description:
      'العاكِس أندر الأنواع، يمثّل أقل من 1٪ من البشر. كل مراكزه التسعة مفتوحة، فهو مرآةٌ للمجتمع. لا يحمل طاقة ثابتة، بل يعكس طاقة من حوله. تحدّيه أنه قد يشعر بأنه ليس أحداً حين يقارن نفسه بالآخرين. حين يحترم حاجته لدورة قمرٍ كاملة (28 يوماً) قبل القرارات الكبيرة، يعيش في دهشةٍ مستمرة.',
    famous: ['الممثل مايكل جاكسون (الأخ الأكبر)', 'السياسي جون كينيدي', 'الرسامة فريدا كاهلو'],
  },
];

/* ============================================================
 *  HD_CENTERS — 9 body graph centers
 * ============================================================ */
export const HD_CENTERS: HDCenter[] = [
  {
    id: 'head',
    name: 'Head',
    nameAr: 'الرأس',
    function: 'الإلهام، التساؤل، الضغط العقلي نحو الفهم',
    defined:
      'لديك طريقةٌ ثابتة في إلهام الآخرين، تساؤلاتك تفتح أبواباً للناس. أنت مصدر إلهامٍ لا يعتمد على الظروف.',
    undefined:
      'تتأثر بتساؤلات من حولك، قد تحمل هموماً ليست لك. تعلّم التمييز بين أسئلتك وأسئلة الآخرين.',
    color: '#f0c040',
  },
  {
    id: 'ajna',
    name: 'Ajna',
    nameAr: 'العقل المفكّر',
    function: 'التفكير، التحليل، صياغة المفاهيم والآراء',
    defined:
      'لديك طريقةٌ ثابتة في معالجة المعلومات، رأيك مستقرٌ ولا يتغيّر بسهولة. أنت مفكرٌّ منظم.',
    undefined:
      'رأيك متغيّر حسب المعلومات، قد تظن أنك تحتاج لإثبات يقينك. تقبّل مرونتك كقوةٍ لا ضعف.',
    color: '#22c55e',
  },
  {
    id: 'throat',
    name: 'Throat',
    nameAr: 'الحلق',
    function: 'التواصل، التعبير، الفعل وال manifested',
    defined:
      'تعبيرك ثابتٌ وواضح، تعرف كيف تتكلّم وتفعل. صوتك يحمل حضوراً لا يُخطئ.',
    undefined:
      'تشعر بحاجةٍ للحديث لتفريغ الطاقة، قد تتكلّم قبل أن تعرف ما تريد قوله. انتظر أن تُدعى للتعبير.',
    color: '#a3a3a3',
  },
  {
    id: 'g',
    name: 'G Center',
    nameAr: 'مركز الذات',
    function: 'الهوية، الحب، الاتجاه في الحياة، المكان المناسب',
    defined:
      'لديك إحساسٌ ثابت بهويتك واتجاهك في الحياة، تشعر بالانتماء أينما كنت. الحب طبعٌ فيك.',
    undefined:
      'هويتك تتشكّل حسب البيئة والعلاقات، قد تتشتّت في البحث عن نفسك. ثق أنك تتجلّى عبر التنوع.',
    color: '#f0c040',
  },
  {
    id: 'heart',
    name: 'Heart / Ego',
    nameAr: 'القلب / الأنا',
    function: 'الإرادة، القوة، الثقة بالنفس، الصفقات والمال',
    defined:
      'لديك إرادةٌ ثابتة، تعرف ما تريد وتذهب إليه. ثقتك بنفسك راسخة لا تتزعزع.',
    undefined:
      'تشعر بحاجةٍ لإثبات قيمتك، قد تدفع أكثر مما تملك. لا تحاول إثبات نفسك، أنت كافٍ كما أنت.',
    color: '#ef4444',
  },
  {
    id: 'solar-plexus',
    name: 'Solar Plexus',
    nameAr: 'الضفيرة الشمسية',
    function: 'العواطف، المشاعر، الموجة العاطفية، الروحانية',
    defined:
      'تعيش موجةً عاطفية، تحتاج وقتاً قبل القرارات. عواطفك تؤثر فيمن حولك بقوة.',
    undefined:
      'تتأثر بموجات من حولك، قد تتفادى المواجهة العاطفية. تعلّم ألا تحمل عواطف غيرك.',
    color: '#a855f7',
  },
  {
    id: 'sacral',
    name: 'Sacral',
    nameAr: 'العصب المقدّس',
    function: 'طاقة الحياة، الجنس، العمل، الخصوبة، الاستجابة',
    defined:
      'لديك طاقة عملٍ مستدامة، صوتك العصبي يهتز بـ"نعم" أو "لا" حقيقية. أنت مولّدٌ للحياة.',
    undefined:
      'لا تحمل طاقة العمل المتواصل، تعلّم أن ترتاح وأن تستعير طاقة لا تملك. لا تدفع نفسك فوق طاقتك.',
    color: '#ef4444',
  },
  {
    id: 'spleen',
    name: 'Spleen',
    nameAr: 'الطحال',
    function: 'الحدس، البقاء، الصحة، الخوف البدائي',
    defined:
      'حدسك ثابتٌ وواضح، تعرف في لحظةٍ ما هو صحيح. لا تحتاج لتفسير معرفتك.',
    undefined:
      'تشعر بخوفٍ غير مبرّر، قد تعلّق بخوفٍ واحدٍ وتتجاهل بقية. ثق بحدسك اللحظي دون تحليل.',
    color: '#8b5cf6',
  },
  {
    id: 'root',
    name: 'Root',
    nameAr: 'الجذر',
    function: 'الضغط، الاندفاع، الكافيين، الطاقة الدافعة للفعل',
    defined:
      'لديك ضغطٌ داخليٌّ ثابت يدفعك للإنجاز، تعمل بشكلٍ جيد تحت التوتر.',
    undefined:
      'تشعر بضغطٍ من الخارج، قد تتعجّل لتخفيفه. تعلّم أن تفرّق بين ضغطك وضغط الآخرين، وأن ترتاح.',
    color: '#8b5cf6',
  },
];

/* ============================================================
 *  HD_AUTHORITIES — 7 authorities
 * ============================================================ */
export const HD_AUTHORITIES: HDAuthority[] = [
  {
    id: 'emotional',
    name: 'Emotional',
    nameAr: 'السلطة العاطفية',
    description:
      'السلطة الأكثر شيوعاً، تحدّث في نحو 50٪ من البشر. القرارات تأتي عبر موجة عاطفية تتبعها فترة صفاء. لا يوجد قرارٌ صحيح في اللحظة الأولى.',
    howToDecide:
      'لا تتخذ أي قرارٍ كبير في حالة الذروة العاطفية (سواء فرحٍ أو غضب). انتظر حتى تصل إلى حالة هدوءٍ عاطفي، ثم اسأل قلبك. إن بقي القرار ثابتاً في الهدوء، تابع. إن تغيّر، أعطِ نفسك وقتاً أطول. القرارات الصغيرة قد لا تحتاج هذا الوقت، لكن الزواج والوظيفة والانتقال تحتاج أسابيع.',
  },
  {
    id: 'sacral',
    name: 'Sacral',
    nameAr: 'السلطة العصبية',
    description:
      'السلطة العصبية تحدث في المولّدين (الذين يحملون العصب المقدّس مُعرَّفاً). القرار يأتي كاستجابةٍ فورية في صوت العصب، كأن تقول "همم" أو تشعر بانفتاحٍ أو انقباض.',
    howToDecide:
      'انتظر أن يأتيك شيء من الخارج (سؤال، عرض، موقف)، ثم لاحظ استجابة جسدك في اللحظة الأولى. صوت العصب لا يتكلّم بالكلمات، بل بالاهتزاز. إن اهتزت طاقتك بالانفتاح، تابع. إن انقبضت، لا. لا تسأل عقلك، اسأل جسدك. القرارات العصبية لحظية، لكنها تحتاج ظروفاً مناسبة لتظهر.',
  },
  {
    id: 'splenic',
    name: 'Splenic',
    nameAr: 'السلطة الطحالية',
    description:
      'السلطة الطحالية نادرة، تحدث حين يكون مركز الطحال مُعرَّفاً وحده. القرار يأتي كهمسٍ خافتٍ لحظي، حدسٍ فوري لا يتكرر. إن لم تستمع له في اللحظة، يذهب.',
    howToDecide:
      'أصغِ للهمس الأول الذي يأتيك في اللحظة، حتى لو لم يكن منطقياً. السلطة الطحالية لا تتكرر ولا تشرح، تنبّه مرة واحدة. تدريبٌ مفيد: حين تواجه قراراً، اسأل "ما الذي يحدس بي جسدي الآن؟" وانفّذ أول ما يأتي. مع الوقت، يصبح حدسك أوضح. لا تستبدل حدسك بالتفكير.',
  },
  {
    id: 'ego',
    name: 'Ego / Heart',
    nameAr: 'سلطة القلب/الأنا',
    description:
      'سلطة القلب تحدث حين يكون مركز القلب مُعرَّفاً. القرار يأتي من إرادةٍ واضحة، "أنا أريد هذا". صوتها قويٌّ، مباشر، لا يحتاج تبريراً.',
    howToDecide:
      'اسأل نفسك: "ما الذي أريده حقاً، بغضّ النظر عن رأي الآخرين؟" الجواب يأتي بثقة. لا تحتاج لتبرير إرادتك، لكن احترم إرادة الآخرين أيضاً. احذر من إرادة الأنا المرضية (التي تريد الفوز على حساب الآخر)، فصوت القلب السليم يخدم الكل. إن شعرت أن إرادتك تخدم أكثر من نفسك، تابع.',
  },
  {
    id: 'self-projected',
    name: 'Self-Projected',
    nameAr: 'السلطة المُسقطة من الذات',
    description:
      'سلطة نادرة، تحدث حين يكون مركز الذات (G Center) مُعرَّفاً ومرتبطاً بالحلق. القرار يأتي من الحديث عن الموضوع، فالكلمات تكشف الحقيقة.',
    howToDecide:
      'تحدّث عن قرارك بصوتٍ مسموع لشخصٍ تثق به (أو حتى لنفسك في المرآة). أصغِ لما تقوله دون مراقبة. الحقيقة تظهر في الكلمات، حتى لو لم تكن تعرفها قبل أن تقولها. إن سمعت نفسك تقول شيئاً تفاجأت منه، فهذا صوتك الحقيقي. لا تتخذ القرار في صمتٍ داخلي، فالحقيقة تتجلى بالكلام.',
  },
  {
    id: 'mental',
    name: 'Mental / Lunar',
    nameAr: 'السلطة العقلية القمرية',
    description:
      'سلطة العاكِس (Reflector) فقط، تحدث حين تكون كل المراكز التسعة مفتوحة. القرار يحتاج دورة قمرٍ كاملة (28 يوماً)، حيث يمر العاكِس بكل حالات القمر ويرى الموضوع من كل زاوية.',
    howToDecide:
      'لا تتخذ أي قرارٍ كبير قبل مرور 28 يوماً. خلال هذه المدة، تحدّث عن القرار مع أنواعٍ مختلفةٍ من الناس، ولاحظ كيف تتغير نظرتك في كل مرحلةٍ قمرية. في النهاية، ستعرف. إن لم تعرف بعد، انتظر دورةً أخرى. العاكِس لا يُسرِع، وحين يقرر، يكون القرار صائباً بشكلٍ مدهش.',
  },
  {
    id: 'lunar',
    name: 'Lunar (Sound Board)',
    nameAr: 'السلطة القمرية',
    description:
      'مصطلحٌ بديلٌ للسلطة العقلية عند العاكِس، يشير إلى أن العاكِس يعكس آراء من حوله كي يرى الموضوع من كل زاوية قبل القرار. القرار يأتي بعد اختبارٍ كاملٍ للآراء.',
    howToDecide:
      'استخدم الآخرين كلوحة صوت: تحدّث مع أشخاصٍ مختلفين عن القرار، ولاحظ ردود أفعالهم وآرائهم. لا تأخذ رأيهم مباشرةً، بل اختبار الموضوع من خلالهم يكشف لك الصواب. بعد اختبارٍ كافٍ (دورة قمر)، اتخذ قرارك بناءً على ما تجلّى لك من خلال هذه العملية.',
  },
];

/* ============================================================
 *  HD_PROFILES — 12 profiles
 * ============================================================ */
export const HD_PROFILES: HDProfile[] = [
  {
    id: 'pr-1-3',
    profile: '1/3',
    nameAr: 'الباحث/الشهيد',
    description:
      'أساسٌ متينٌ مُختبَر. أنت تبحث عن المعرفة العميقة، ثم تختبرها في الحياة حتى لو تعثّرت. قلّةٌ من الناس تفهم أن تعثّرك جزءٌ من طريقتك في الفهم. مع الوقت، تصبح مرجعاً لأنك عشت ما تعرفه.',
  },
  {
    id: 'pr-1-4',
    profile: '1/4',
    nameAr: 'الباحث/الفرصة',
    description:
      'أساسٌ متينٌ يأتيك عبر الشبكة. أنت تبحث بعمق، ثم تأتيك الفرص عبر معارفك. حدّد شبكتك بعناية، فبوابتك إلى العالم عبر الأشخاص لا المؤسسات. عمقك يُكتشف بالقرب.',
  },
  {
    id: 'pr-2-4',
    profile: '2/4',
    nameAr: 'الناسك/الفرصة',
    description:
      'موهبةٌ طبيعيةٌ تُكتشف بالصدفة. أنت تحتاج خلوةً لتغذية موهبتك، لكنك تُستدعى للعالم عبر من يعرفك. الناس يرون فيك ما لا تراه في نفسك، ثم يأتون ليطلبوه منك.',
  },
  {
    id: 'pr-2-5',
    profile: '2/5',
    nameAr: 'الناسك/الهرطقي',
    description:
      'موهبةٌ طبيعيةٌ تُستدعى لحل مشاكل الآخرين. أنت منعزلٌ بطبعك، لكنك تُسقَط عليك توقّعاتٌ هائلة. الناس يرونك منقذاً، فاحذر أن تعدهم بما لا تستطيع. حلّك عمليٌّ لا مثالي.',
  },
  {
    id: 'pr-3-5',
    profile: '3/5',
    nameAr: 'الشهيد/الهرطقي',
    description:
      'تجريبٌ مستمرٌ يقدّم حلولاً للآخرين. أنت تتعلّم بالخطأ، ثم تُلهم غيرك بما اكتشفته. تحدّيك أن لا تتأثر بانتقادات من لا يفهم طريقك، فأنت تمشي على حافةٍ ليتعلّم الآخرون.',
  },
  {
    id: 'pr-3-6',
    profile: '3/6',
    nameAr: 'الشهيد/النموذج',
    description:
      'تجريبٌ في النصف الأول من الحياة، ثم حكمةٌ في النصف الثاني. أنت تخوض تجارب قاسية في الصبا، ثم تصبح قدوةً في النضج. لا تستعجل الحكمة، فهي تأتيك بعد الاختبار.',
  },
  {
    id: 'pr-4-6',
    profile: '4/6',
    nameAr: 'الفرصة/النموذج',
    description:
      'شبكةٌ واسعةٌ في النصف الأول من الحياة، ثم حكمةٌ وقدوة. أنت اجتماعيٌّ في الصبا، ثم تنسحب تدريجياً لتصبح مرجعاً. علاقاتك المبكرة تُشكّل شبكتك الناضجة.',
  },
  {
    id: 'pr-4-1',
    profile: '4/1',
    nameAr: 'الفرصة/الباحث',
    description:
      'شبكةٌ مبنيةٌ على أساسٍ معرفيٍّ عميق. أنت تعرف ما تعرف بثبات، وتقدّمه لشبكتك. طبيعتك ثابتةٌ لا تتغيّر، فلا تحاول أن تكون من أنت ليس. ثباتك قوتك.',
  },
  {
    id: 'pr-5-1',
    profile: '5/1',
    nameAr: 'الهرطقي/الباحث',
    description:
      'حلولٌ عمليةٌ مبنيةٌ على أساسٍ متين. أنت تُسقَط عليك توقّعات الآخرين، لكنك تحمل المعرفة العميقة لتقديم حلولٍ حقيقية. تحدّيك أن تُحمِّل نفسك فوق طاقتها بسبب توقّعات الناس.',
  },
  {
    id: 'pr-5-2',
    profile: '5/2',
    nameAr: 'الهرطقي/الناسك',
    description:
      'حلولٌ للآخرين تنبع من موهبتك الطبيعية. أنت منعزلٌ بطبعك، لكنك تُستدعى لتقديم الحلول. تحتاج أن تتعلّم أن تقول "لا" للطلبات التي تستنزف موهبتك.',
  },
  {
    id: 'pr-6-2',
    profile: '6/2',
    nameAr: 'النموذج/الناسك',
    description:
      'قدوةٌ تنبع من موهبةٍ طبيعية. أنت تمضي ثلاث مراحل في الحياة: تجريب، انسحاب، ثم عودةٌ كنموذج. موهبتك تظهر في الخلوة، فاحترم حاجتك للعزلة.',
  },
  {
    id: 'pr-6-3',
    profile: '6/3',
    nameAr: 'النموذج/الشهيد',
    description:
      'قدوةٌ تتجلى عبر الاختبار. أنت تختبر الحياة بعمق، ثم تصبح نموذجاً لمن يأتي بعدك. لا تخف من الأخطاء، فهي مادّتك الخام لتصبح مرجعاً.',
  },
];

/* ============================================================
 *  calculateHDProfile — simplified, deterministic, educational
 *
 *  NOTE: This is NOT a true Human Design calculation. The real system
 *  requires longitude/latitude of birth + exact ephemeris to compute
 *  which of the 64 gates are activated at birth. Our function derives
 *  a deterministic pseudo-profile from birth date + time so users can
 *  explore the system without needing exact astrological data.
 *
 *  Inputs:
 *    - birthDate: ISO date string (yyyy-mm-dd) or Date
 *    - birthTime: HH:mm 24-hour string (e.g. "14:30")
 *
 *  Output: { type, strategy, authority, profile }
 * ============================================================ */

export interface HDProfileResult {
  type: HDType;
  strategy: string;
  authority: HDAuthority;
  profile: HDProfile;
  /** Educational disclaimer */
  note: string;
}

function parseBirthTime(time: string): { hour: number; minute: number } | null {
  const match = /^(\d{1,2}):(\d{2})$/.exec(time.trim());
  if (!match) return null;
  const hour = Number(match[1]);
  const minute = Number(match[2]);
  if (hour < 0 || hour > 23 || minute < 0 || minute > 59) return null;
  return { hour, minute };
}

function parseBirthDate(date: string | Date): Date | null {
  if (date instanceof Date) return isNaN(date.getTime()) ? null : date;
  const d = new Date(date);
  return isNaN(d.getTime()) ? null : d;
}

function hashString(s: string): number {
  let h = 0;
  for (let i = 0; i < s.length; i++) {
    h = (h * 31 + s.charCodeAt(i)) | 0;
  }
  return Math.abs(h);
}

export function calculateHDProfile(
  birthDate: string | Date,
  birthTime: string
): HDProfileResult | null {
  const date = parseBirthDate(birthDate);
  const time = parseBirthTime(birthTime);
  if (!date || !time) return null;

  // Derive deterministic seed from birth date + time
  const seedStr = `${date.getFullYear()}-${date.getMonth() + 1}-${date.getDate()}-${time.hour}-${time.minute}`;
  const seed = hashString(seedStr);

  // Type distribution (approx): Generator 37%, MG 33%, Projector 20%, Manifestor 8%, Reflector 1%
  // We pick deterministically based on seed % 1000 ranges
  const typeRoll = seed % 1000;
  let type: HDType;
  if (typeRoll < 10) {
    type = HD_TYPES[4]!; // Reflector
  } else if (typeRoll < 90) {
    type = HD_TYPES[0]!; // Manifestor
  } else if (typeRoll < 290) {
    type = HD_TYPES[3]!; // Projector
  } else if (typeRoll < 620) {
    type = HD_TYPES[2]!; // Manifesting Generator
  } else {
    type = HD_TYPES[1]!; // Generator
  }

  // Authority: depends on type and a secondary hash
  const authRoll = Math.floor(seed / 1000) % 100;
  let authority: HDAuthority;
  if (type.id === 'reflector') {
    authority = HD_AUTHORITIES[6]!; // Lunar (Reflector)
  } else if (type.id === 'projector') {
    // Projector can have splenic, ego, self-projected, or mental
    if (authRoll < 35) authority = HD_AUTHORITIES[2]!; // Splenic
    else if (authRoll < 60) authority = HD_AUTHORITIES[3]!; // Ego
    else if (authRoll < 85) authority = HD_AUTHORITIES[4]!; // Self-projected
    else authority = HD_AUTHORITIES[5]!; // Mental
  } else {
    // Generator / MG / Manifestor: Emotional ~50%, Sacral ~35%, Splenic ~15%
    if (authRoll < 50) authority = HD_AUTHORITIES[0]!; // Emotional
    else if (authRoll < 85) authority = HD_AUTHORITIES[1]!; // Sacral
    else authority = HD_AUTHORITIES[2]!; // Splenic
  }

  // Profile: 12 profiles, pick deterministically
  const profRoll = Math.floor(seed / 100000) % 12;
  const profile = HD_PROFILES[profRoll]!;

  return {
    type,
    strategy: type.strategy,
    authority,
    profile,
    note: `هذا التحليل مبسّطٌ لأغراضٍ تعليميةٍ ذاتية. حساب التصميم البشري الحقيقي يتطلب إحداثيات مكان الميلاد وجداول الكواكب الدقيقة. النتيجة المعروضة تعكس نمطاً محتملاً للاستكشاف، لا تصميماً نهائياً.`,
  };
}

/** Helper to format a profile's notation in Arabic-Indic digits. */
export function formatProfile(profile: HDProfile): string {
  return toArabicNumeral(profile.profile);
}
