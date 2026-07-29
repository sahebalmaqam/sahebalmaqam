/**
 * بيانات عجلة الحظ - صاحب المقام
 * Wheel of Fortune data: 7 modes × 8 outcomes = 56 segments
 */

export type WheelSentiment = 'positive' | 'neutral' | 'challenging';

export interface WheelOutcome {
  /** Arabic outcome text shown on the wheel slice */
  text: string;
  /** Sentiment color-codes the result card */
  sentiment: WheelSentiment;
  /** Personal advice tied to the outcome */
  advice: string;
  /** Estimated timeframe for the prediction */
  timeframe: string;
}

export interface WheelMode {
  id: string;
  /** Arabic display name */
  name: string;
  /** Latin name (used internally / for analytics) */
  nameEn: string;
  /** lucide-react icon name */
  icon: string;
  /** hex accent color used on the wheel + UI */
  color: string;
  /** tailwind gradient classes for accent backgrounds */
  gradient: string;
  /** Short Arabic description of the mode */
  description: string;
  /** 8 outcomes - one per wheel slice */
  outcomes: WheelOutcome[];
}

export const WHEEL_MODES: WheelMode[] = [
  {
    id: 'work',
    name: 'العمل',
    nameEn: 'Work',
    icon: 'Briefcase',
    color: '#8b5cf6',
    gradient: 'from-violet-500 to-purple-700',
    description:
      'عجلة المهنة والوظيفة تكشف لك مسار عملك القادم، فرص الترقية، التحديات المهنية، والطاقات التي تحكم ساحة كسبك.',
    outcomes: [
      {
        text: 'ترقيةٌ قريبة',
        sentiment: 'positive',
        advice:
          'حضّر ملف إنجازاتك ورتّب أولوياتك. الترقية لا تأتي من فراغ بل من استعدادٍ مسبق. أظهر جاهزيتك لمسؤولية أكبر.',
        timeframe: 'خلال 3 أسابيع',
      },
      {
        text: 'مشروعٌ جديد',
        sentiment: 'positive',
        advice:
          'افتح قلبك لفكرة لم تستقر بعد. شرارةُ مشروعٍ صغير قد تكبر وتصبح مصدر رزقك القادم. لا تؤجل البذرة الأولى.',
        timeframe: 'خلال شهرين',
      },
      {
        text: 'صبرٌ مؤقت',
        sentiment: 'neutral',
        advice:
          'الأبواب تُغلقت لتُراجَع لا لتحرمك. استثمر هذا الوقت في تطوير مهارة جديدة، فالفراش يُصنع قبل الطيران.',
        timeframe: '40 يوماً',
      },
      {
        text: 'نزاعٌ في العمل',
        sentiment: 'challenging',
        advice:
          'تجنّب ردّ الفعل واختصر الحوار على المكتوب. الحكمة في الصمت أحياناً أقوى من ألف حجة. لا تأخذ القرار وأنت غاضب.',
        timeframe: 'خلال 10 أيام',
      },
      {
        text: 'فرصةٌ من بعيد',
        sentiment: 'positive',
        advice:
          'اعتنِ بشبكة علاقاتك، فالفرصة القادمة لن تطرق باب مكتبك بل هاتفك من جهةٍ لم تتوقعها. حسّن ملفك المهني الرقمي.',
        timeframe: 'خلال 6 أسابيع',
      },
      {
        text: 'مراجعةٌ ذاتية',
        sentiment: 'neutral',
        advice:
          'اسأل نفسك: هل أنا في المكان الصحيح؟ هذه العجلة تدعوك لمراجعة مسارك قبل أن يصبح التغيير أصعب. الاستقالة الناعمة أحياناً خيرٌ من البقاء القسري.',
        timeframe: 'خلال شهر',
      },
      {
        text: 'شريكٌ في العمل',
        sentiment: 'positive',
        advice:
          'يدٌ ممتدة ستعرض عليك شراكة. لا تستعجل القبول، وادرس النوايا قبل العقود. لكن لا ترفض فرصةً لا تعود.',
        timeframe: 'خلال 3 أشهر',
      },
      {
        text: 'تعلّمٌ ضروري',
        sentiment: 'challenging',
        advice:
          'سقفك الحالي لن يرتفع إلا بمهارة جديدة. خصّص ساعةً يومياً للتعلّم، فالعجلة تتوقف عند من يتوقف عن النمو.',
        timeframe: 'خلال 50 يوماً',
      },
    ],
  },
  {
    id: 'love',
    name: 'الحب',
    nameEn: 'Love',
    icon: 'Heart',
    color: '#ec4899',
    gradient: 'from-pink-500 to-rose-600',
    description:
      'عجلة القلوب تكشف أسرار العلاقة، مواعيد اللقاء، نبرات المصالحة، والطاقات العاطفية المتدفقة بين القلوب.',
    outcomes: [
      {
        text: 'قدرٌ يطرق بابك',
        sentiment: 'positive',
        advice:
          'قلبٌ يحمل لك نبضاً حقيقياً سيظهر في محيطك القريب. لا تغلق عينيك عن الإشارات الصغيرة، فالقدر يتسلل من التفاصيل.',
        timeframe: 'خلال 21 يوماً',
      },
      {
        text: 'صفاءٌ في العلاقة',
        sentiment: 'positive',
        advice:
          'غيومٌ كانت تعكر صفو العلاقة بدأت تنقشع. استثمر هذا الصفاء في حوارٍ صادق يعيد ترتيب الأولويات بينكما.',
        timeframe: 'خلال أسبوع',
      },
      {
        text: 'فرصةُ لقاءٍ جديد',
        sentiment: 'positive',
        advice:
          'دعوةٌ غير متوقعة ستفتح لك باباً عاطفياً جديداً. اخرج من قوقعتك واحضر بدافع الفضول لا التوقع.',
        timeframe: 'خلال 14 يوماً',
      },
      {
        text: 'مصالحةٌ مؤجلة',
        sentiment: 'neutral',
        advice:
          'جرحٌ قديم يحتاج إلى وقت لا إلى اعتذار متسرع. لا تفرض المصالحة، دع الزمن يلعب دوره والقلوب ستعود وحدها.',
        timeframe: 'خلال شهرين',
      },
      {
        text: 'اختبارٌ عاطفي',
        sentiment: 'challenging',
        advice:
          'سؤالٌ صعب سيُطرح عليك في العلاقة. لا تجب وأنت في حالة دفاعية. خذ وقتك، فالجواب الصادق أثمن من الجواب السريع.',
        timeframe: 'خلال 10 أيام',
      },
      {
        text: 'حبٌّ يكبر بهدوء',
        sentiment: 'positive',
        advice:
          'علاقةٌ بدت بسيطة تتعمق. لا تستعجل التسميات، دع المشاعر تنضج على نار هادئة. الحب الذي يكبر بهدوء يدوم طويلاً.',
        timeframe: 'خلال 3 أشهر',
      },
      {
        text: 'ابتعادٌ مؤقت',
        sentiment: 'challenging',
        advice:
          'مسافةٌ ضرورية تُفرض بينكما، لا لمشكلة بل لنضج. تقبّل البعد ولا تطارده، فالقلب الذي يختار العودة يعود أقوى.',
        timeframe: 'خلال 3 أسابيع',
      },
      {
        text: 'اعترافٌ مكتوم',
        sentiment: 'neutral',
        advice:
          'مشاعرُ مخبأة تبحث عن منفذ. إن كنت صاحبها فافصح، وإن كنت المتلقي فاستمع بلا حكم. الكلمة المكتومة تتحول إلى حائط.',
        timeframe: 'خلال 7 أيام',
      },
    ],
  },
  {
    id: 'money',
    name: 'المال',
    nameEn: 'Money',
    icon: 'Coins',
    color: '#f0c040',
    gradient: 'from-amber-400 to-yellow-600',
    description:
      'عجلة الرزق تكشف تدفقات المال، أبواب الكسب، فرص الاستثمار، والتحذيرات المالية التي يجب الانتباه لها.',
    outcomes: [
      {
        text: 'رزقٌ من حيث لا تحتسب',
        sentiment: 'positive',
        advice:
          'مبلغٌ غير متوقع سيأتيك من جهةٍ نسيتها أو لم تكن في حسبانك. لا ترفض العطاء واشكر المنعم. الكنز يأتي أحياناً من باب خلفي.',
        timeframe: 'خلال 14 يوماً',
      },
      {
        text: 'استثمارٌ موفّق',
        sentiment: 'positive',
        advice:
          'فرصةٌ استثمارية حقيقية تلوح. ادرسها بهدوء، استشر أهل الثقة، ثم قرّر. لا تدع الطمع يسبق العقل.',
        timeframe: 'خلال شهر',
      },
      {
        text: 'حذرٌ من تبذير',
        sentiment: 'challenging',
        advice:
          'أبواب الإنفاق ستفتح من كل جهة. ضع ميزانية صارمة لهذا الشهر، فالسيطرة على المصروف أصعب من زيادة الدخل.',
        timeframe: 'خلال 3 أسابيع',
      },
      {
        text: 'دينٌ يُسدَّد',
        sentiment: 'positive',
        advice:
          'فرصةٌ لتسوية دينٍ يثقل كاهلك ستظهر. لا تؤجل، فالذمة النقية تفتح أبواباً مغلقة. ابدأ بالأصغر ثم الأكبر.',
        timeframe: 'خلال 45 يوماً',
      },
      {
        text: 'صفقةٌ معطّلة',
        sentiment: 'neutral',
        advice:
          'صفقةٌ كنت تنتظرها ستتأخر. لا تيأس، التأخير حماية لا حرمان. استثمر الانتظار في مراجعة الشروط.',
        timeframe: 'خلال 60 يوماً',
      },
      {
        text: 'هديةٌ مالية',
        sentiment: 'positive',
        advice:
          'عطيّةٌ من قريبٍ محب ستخفف عنك. تقبّلها بقلب مفتوح ولا تشعر بالذنب، فالعطاء دائرة والكنز يعود لمن يشارك.',
        timeframe: 'خلال 10 أيام',
      },
      {
        text: 'مراجعةٌ مالية',
        sentiment: 'neutral',
        advice:
          'وقتُ محاسبة النفس. اجلس مع أرقامك بصدق، اعرف أين يتسرب مالك. الوعي بالخرق أول خطوة لسدّه.',
        timeframe: 'خلال أسبوع',
      },
      {
        text: 'تأخيرٌ في الرزق',
        sentiment: 'challenging',
        advice:
          'بابٌ كان مفتوحاً يبطئ. لا تضيق ذرعاً، فالتأخير اختبار للصبر والإيمان. ابحث عن بابٍ بديل ولا تعلق قلبك بمصدر واحد.',
        timeframe: 'خلال 3 أشهر',
      },
    ],
  },
  {
    id: 'health',
    name: 'الصحة',
    nameEn: 'Health',
    icon: 'HeartPulse',
    color: '#10b981',
    gradient: 'from-emerald-400 to-green-600',
    description:
      'عجلة الجسد والروح تكشف توازن صحتك، إشارات الإنذار المبكر، طاقات الشفاء، ومواعيد الراحة والحيوية.',
    outcomes: [
      {
        text: 'طاقةٌ متجددة',
        sentiment: 'positive',
        advice:
          'موجةٌ من النشاط ستأتيك. استثمرها في عاداتٍ صحية جديدة قبل أن تنطفئ. ابدأ بتمرينٍ خفيف يومياً.',
        timeframe: 'خلال 3 أيام',
      },
      {
        text: 'راحةٌ ضرورية',
        sentiment: 'neutral',
        advice:
          'جسدك يطلب استراحة. لا تقاوم التعب، فالراحة علاجٌ لا ضعف. خصّص يوماً كاملاً للنوم والصمت.',
        timeframe: 'خلال أسبوع',
      },
      {
        text: 'تحذيرٌ خفيف',
        sentiment: 'challenging',
        advice:
          'إشارةٌ من جسدك لا تتجاهلها: ألمٌ بسيط أو تعبٍ متكرر. خذ موعداً للفحص، الوقاية خيرٌ من ألف علاج.',
        timeframe: 'خلال 14 يوماً',
      },
      {
        text: 'شفاءٌ يلوح',
        sentiment: 'positive',
        advice:
          'علّةٌ طالت تبدأ بالانحسار. واصل علاجك ولا تقطعه عند أول تحسّن. الجسد يحتاج وقتاً ليثبت الشفاء.',
        timeframe: 'خلال شهر',
      },
      {
        text: 'توازنٌ غذائي',
        sentiment: 'neutral',
        advice:
          'وقتُ مراجعة ما تأكل. أضف ماءً أكثر، خفّف السكر، ادخل خضاراً جديدة. الجسد يتغير من الطبق قبل الدواء.',
        timeframe: 'خلال 21 يوماً',
      },
      {
        text: 'حركةٌ تشفي',
        sentiment: 'positive',
        advice:
          'نشاطٌ بدني بسيط سيصنع فرقاً كبيراً. المشي نصف ساعة يومياً يعيد لجسدك إيقاعه. لا تحتاج صالة، فقط نية.',
        timeframe: 'خلال 10 أيام',
      },
      {
        text: 'توترٌ مؤقت',
        sentiment: 'challenging',
        advice:
          'ضغطٌ نفسي ينعكس على جسدك. مارس التنفس العميق 4-2-4-2، وابتعد عن المنبهات مساءً. الجسد مرآة الروح.',
        timeframe: 'خلال أسبوعين',
      },
      {
        text: 'نومٌ يستقيم',
        sentiment: 'positive',
        advice:
          'إيقاع نومك بدأ يستوي. حافظ على موعد ثابت للنوم والاستيقاظ، وأبعِد الشاشات ساعة قبل المنام. النوم دواءٌ مجاني.',
        timeframe: 'خلال 7 أيام',
      },
    ],
  },
  {
    id: 'travel',
    name: 'السفر',
    nameEn: 'Travel',
    icon: 'Plane',
    color: '#0ea5e9',
    gradient: 'from-sky-400 to-cyan-600',
    description:
      'عجلة الأسفار تكشف رحلاتك القادمة، سفراً للرزق أو للقاء، تأشيرةً معلّقة، أو عودةً مفاجئة إلى الأصل.',
    outcomes: [
      {
        text: 'سفرُ رزق',
        sentiment: 'positive',
        advice:
          'دعوةٌ أو فرصةٌ في بلدٍ آخر ستحمل خيراً. جهّز أوراقك مبكراً وافتح قلبك لمناخٍ جديد. الرزق يجري والسفر أحد طرقه.',
        timeframe: 'خلال 40 يوماً',
      },
      {
        text: 'سفرُ لقاء',
        sentiment: 'positive',
        advice:
          'رحلةٌ ستجمعك بمن اشتقت إليهم. وإن لم تكن قد خططت، فالقدر يرتب اللقاء. جهّز قلبك قبل حقيبتك.',
        timeframe: 'خلال شهر',
      },
      {
        text: 'تأشيرةٌ معلّقة',
        sentiment: 'neutral',
        advice:
          'ورقةٌ تنتظر قراراً. لا توقف حياتك بانتظارها، استمر في خياراتك المحلية. القرار سيأتي في وقته لا في وقتك.',
        timeframe: 'خلال 60 يوماً',
      },
      {
        text: 'عودةٌ للأصل',
        sentiment: 'neutral',
        advice:
          'حنينٌ إلى البلد أو الأهل سيشتد. إن كان في قلبك عودة، فالوقت يقترب. لا تقاوم جذورك حين تناديك.',
        timeframe: 'خلال 3 أشهر',
      },
      {
        text: 'سفرٌ علاجي',
        sentiment: 'challenging',
        advice:
          'رحلةٌ ستكون لإجراء فحصٍ أو علاج. لا تخف، فالسفر في سبيل الصحة بركة. رتّب أمورك قبل الموعد بهدوء.',
        timeframe: 'خلال 50 يوماً',
      },
      {
        text: 'تأجيلٌ مؤقت',
        sentiment: 'challenging',
        advice:
          'سفرٌ كان قريباً سيتأخر لسببٍ خارج إرادتك. تقبّل التأجيل، فربما حمايةٌ من أمرٍ لم تره. أعد الجدولة بهدوء.',
        timeframe: 'خلال 21 يوماً',
      },
      {
        text: 'رحلةٌ قصيرة',
        sentiment: 'positive',
        advice:
          'خرجةٌ قصيرة ستغير مزاجك وتفتح ذهنك. لا تحتاج سفراً بعيداً، يكفي مكانٌ جديد لمدة يومين. التغيير شفاء.',
        timeframe: 'خلال أسبوعين',
      },
      {
        text: 'فرصةُ هجرة',
        sentiment: 'neutral',
        advice:
          'نافذةُ هجرةٍ تفتح. درسها بعمق: الأهل، اللغة، الثقافة. لا ترفض لمجرد الخوف، ولا تقبل لمجرد الهروب.',
        timeframe: 'خلال 4 أشهر',
      },
    ],
  },
  {
    id: 'social',
    name: 'الاجتماعي',
    nameEn: 'Social',
    icon: 'Users',
    color: '#f59e0b',
    gradient: 'from-orange-400 to-amber-600',
    description:
      'عجلة العلاقات الاجتماعية تكشف أصدقاءً جدداً، خلافاتٍ تُطوى، دعواتٍ قادمة، والطاقات التي تحكم محيطك البشري.',
    outcomes: [
      {
        text: 'صداقةٌ جديدة',
        sentiment: 'positive',
        advice:
          'شخصٌ سيظهر في محيطك يحمل طاقةً مشابهة لطاقتك. لا تتردد في فتح حوار، فالصداقات الكبرى تبدأ بجملة صغيرة.',
        timeframe: 'خلال 14 يوماً',
      },
      {
        text: 'دعوةٌ مفاجئة',
        sentiment: 'positive',
        advice:
          'دعوةٌ لم تكن في الحسبان ستصلك. اقبلها ولو بتردد، فاللقاءات غير المخططة تحمل مفاجآت ثمينة.',
        timeframe: 'خلال 10 أيام',
      },
      {
        text: 'خلافٌ يُطوى',
        sentiment: 'positive',
        advice:
          'نزاعٌ طال سينتهي بكلمةٍ بسيطة. كن أنت المبادر، فالمبادرة قوة لا ضعف. الصلح أعظم من الانتصار.',
        timeframe: 'خلال 3 أسابيع',
      },
      {
        text: 'ابتعادٌ صحي',
        sentiment: 'neutral',
        advice:
          'علاقةٌ تستنزفك ستحتاج إلى مسافة. لا تقطع، فقط خفّف. الطاقة المهدرة على غير المستحق فراغٌ يصعب ملؤه.',
        timeframe: 'خلال شهر',
      },
      {
        text: 'حدثٌ عائلي',
        sentiment: 'positive',
        advice:
          'مناسبةٌ عائلية ستجمع الشمل. ساهم في ترتيبها ولو بجهدٍ بسيط، فاليد التي تجمع هي يدٌ مباركة.',
        timeframe: 'خلال 21 يوماً',
      },
      {
        text: 'وشاحٌ حذر',
        sentiment: 'challenging',
        advice:
          'كلامٌ عنك في محافل بعيدة. لا تطارد الوشاة، فالصمت أبلغ رد. أعمالك ستفضح من كذب عليك.',
        timeframe: 'خلال أسبوع',
      },
      {
        text: 'تحالفٌ نافع',
        sentiment: 'positive',
        advice:
          'شخصٌ ذو نفوذ سيميل لك. لا تستغل، بل ابْنِ علاقةً نزيهة. التحالفات تقاس بصلابتها في الأزمات لا في الأفراح.',
        timeframe: 'خلال 45 يوماً',
      },
      {
        text: 'عزلةٌ مفيدة',
        sentiment: 'neutral',
        advice:
          'وقتٌ للانكفاء على الذات قادم. لا تقاومه، فالعزلة المختارة تنظف الروح من ضجيج المحيط. خصّص يوماً أسبوعياً.',
        timeframe: 'خلال أسبوعين',
      },
    ],
  },
  {
    id: 'spirituality',
    name: 'الروحانية',
    nameEn: 'Spirituality',
    icon: 'Sun',
    color: '#a78bfa',
    gradient: 'from-purple-400 to-fuchsia-600',
    description:
      'عجلة الروح تكشف إشارات الكون، ومضات الإلهام، أوقات الدعاء المُستجاب، والطاقات الخفية التي تحكم مسار روحك.',
    outcomes: [
      {
        text: 'إلهامٌ ينزل',
        sentiment: 'positive',
        advice:
          'فكرةٌ أو حلٌّ سيأتيك كومضةٍ في لحظة صفاء. أحضر دفتراً بقربك، فالإلهام طائرٌ خفيف يحطّ ثم يطير.',
        timeframe: 'خلال 7 أيام',
      },
      {
        text: 'دعاءٌ مستجاب',
        sentiment: 'positive',
        advice:
          'دعوةٌ قديمة بدأت تُفكّك أختامها. واصل الإلحاح في الدعاء، فالسماء لا ترد قلباً صادقاً ولو تأخر الجواب.',
        timeframe: 'خلال 21 يوماً',
      },
      {
        text: 'صفاءٌ داخلي',
        sentiment: 'positive',
        advice:
          'سحابةٌ ذهنية بدأت تنقشع. استثمر هذا الصفاء في تأملٍ يومي ولو لعشر دقائق. الروح تحتاج صمتاً لتفهم نفسها.',
        timeframe: 'خلال أسبوع',
      },
      {
        text: 'اختبارُ إيمان',
        sentiment: 'challenging',
        advice:
          'شكٌّ صغير سيزورك، لا لتضعف بل ليزداد يقينك. لا تخف من السؤال، فالإيمان الذي يعبر الشك هو الإيمان الذي يدوم.',
        timeframe: 'خلال 14 يوماً',
      },
      {
        text: 'إشارةٌ كونية',
        sentiment: 'neutral',
        advice:
          'تكرارٌ غريب لرقمٍ أو كلمةٍ أو رمزٍ سيلاحقك. لا تتجاهله، فالكون يتكلم بالإشارات قبل الكلمات. دوّنه وفكّر.',
        timeframe: 'خلال 10 أيام',
      },
      {
        text: 'حلمٌ ذو رسالة',
        sentiment: 'positive',
        advice:
          'حلمٌ قوي سيزورك في الأيام القادمة. لا تنسَه عند الاستيقاظ، دوّنه فوراً. الرسائل الروحية كثيراً ما تأتي في النوم.',
        timeframe: 'خلال 3 ليالٍ',
      },
      {
        text: 'زيارةٌ مباركة',
        sentiment: 'positive',
        advice:
          'زيارةٌ لمكانٍ مقدس أو رجلٍ صالح ستفتح لك قفلاً. السعي إلى الأماكن المباركة يفتح أبواباً لا تُفتح بالكلمات.',
        timeframe: 'خلال شهر',
      },
      {
        text: 'تأملٌ عميق',
        sentiment: 'neutral',
        advice:
          'وقتُ جلوسٍ مع النفس قادم. لا تملأه بالكلام، بل بالإنصات. أعمق الأجوبة تأتي حين نسكت عن السؤال.',
        timeframe: 'خلال 5 أيام',
      },
    ],
  },
];

/** Quick lookup helpers */
export function getWheelModeById(id: string): WheelMode | undefined {
  return WHEEL_MODES.find((m) => m.id === id);
}

export function getOutcomeByIndex(
  mode: WheelMode,
  index: number
): WheelOutcome {
  return mode.outcomes[((index % mode.outcomes.length) + mode.outcomes.length) % mode.outcomes.length]!;
}

/** Number of segments per mode (always 8) */
export const WHEEL_SEGMENTS = 8;

/** Degrees per segment */
export const SEGMENT_ANGLE = 360 / WHEEL_SEGMENTS; // 45
