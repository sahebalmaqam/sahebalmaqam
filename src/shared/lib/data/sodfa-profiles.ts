/**
 * صدفة - بيانات ملفات الأعضاء
 * Sodfa - Marriage matching mock profile data
 * Note: All profiles are MOCK data (no real users).
 */

export type Gender = 'male' | 'female';

export type MaritalStatus = 'أعزب' | 'أرمل' | 'مطلق';

export interface SodfaProfile {
  id: string;
  name: string;
  age: number;
  gender: Gender;
  country: string;
  city: string;
  maritalStatus: MaritalStatus;
  education: string;
  job: string;
  height: number; // cm
  religion: string;
  sect: string;
  prayer: string;
  hijab: string;
  smoking: string;
  bio: string;
  zodiac: string; // sign id from zodiac-data.ts
  avatar: string;
  interests: string[];
  lookingFor: string;
}

export const ARAB_COUNTRIES = [
  'السعودية',
  'مصر',
  'الأردن',
  'الإمارات',
  'الكويت',
  'قطر',
  'المغرب',
  'تونس',
  'الجزائر',
  'العراق',
  'سوريا',
  'لبنان',
  'فلسطين',
  'اليمن',
  'عمان',
  'البحرين',
  'السودان',
  'ليبيا',
] as const;

export const MARITAL_STATUSES: MaritalStatus[] = ['أعزب', 'أرمل', 'مطلق'];

export const EDUCATION_LEVELS = ['ثانوية', 'بكالوريوس', 'ماجستير', 'دكتوراه'];

export const PRAYER_LEVELS = ['محافظ', 'يصلي أحياناً', 'غير محافظ'];

export const HIJAB_LEVELS_FEMALE = ['محجبة', 'منقبة', 'غير محجبة'];

export const SMOKING_LEVELS = ['غير مدخن', 'أحياناً', 'مدخن'];

export const RELIGIONS = ['الإسلام', 'المسيحية'];

export const MUSLIM_SECTS = ['سني', 'شيعي'];

export const CHRISTIAN_SECTS = ['أرثوذكس', 'كاثوليك', 'بروتستانت'];

/**
 * Build a UI-Avatars URL with the section's pink/fuchsia accent color.
 */
function avatar(name: string, hue: 'pink' | 'fuchsia' | 'rose' | 'gold' = 'pink'): string {
  const palette: Record<string, string> = {
    pink: 'ec4899',
    fuchsia: 'c026d3',
    rose: 'f43f5e',
    gold: 'f0c040',
  };
  // Use first letter of name for variety, but ui-avatars shows full name param.
  const safe = encodeURIComponent(name.split(' ')[0] || '');
  return `https://ui-avatars.com/api/?name=${safe}&background=${palette[hue]!}&color=fff&size=128&bold=true`;
}

export const SODFA_PROFILES: SodfaProfile[] = [
  {
    id: 'p1',
    name: 'أحمد م.',
    age: 29,
    gender: 'male',
    country: 'السعودية',
    city: 'الرياض',
    maritalStatus: 'أعزب',
    education: 'ماجستير',
    job: 'مهندس برمجيات',
    height: 178,
    religion: 'الإسلام',
    sect: 'سني',
    prayer: 'محافظ',
    hijab: 'N/A',
    smoking: 'غير مدخن',
    bio: 'شابٌّ طموحٌ أحب العائلة والقراءة وأسافر لطلب العلم. أبحث عن شريكةٍ تقف معي لبناء بيتٍ مسلمٍ يحبه الله ورسوله.',
    zodiac: 'leo',
    avatar: avatar('Ahmed', 'fuchsia'),
    interests: ['القراءة', 'السفر', 'البرمجة', 'كرة القدم', 'العائلة'],
    lookingFor: 'شريكة محافظة على دينها، طيبة القلب، تحب العلم والعائلة.',
  },
  {
    id: 'p2',
    name: 'فاطمة ع.',
    age: 26,
    gender: 'female',
    country: 'مصر',
    city: 'القاهرة',
    maritalStatus: 'أعزب',
    education: 'بكالوريوس',
    job: 'معلمة لغة عربية',
    height: 165,
    religion: 'الإسلام',
    sect: 'سني',
    prayer: 'محافظ',
    hijab: 'محجبة',
    smoking: 'غير مدخن',
    bio: 'فتاةٌ مؤمنةٌ أحب القرآن وتدريسه للأطفال. أطمئن في بيتٍ هادئٍ يعمر بالذكر وذكر الله. الكلمة الطيبة صدقة.',
    zodiac: 'cancer',
    avatar: avatar('Fatima', 'pink'),
    interests: ['القرآن', 'الأطفال', 'الطبخ', 'الكتابة', 'التصميم'],
    lookingFor: 'زوجٌ صالحٌ يعينني على الدين والدنيا، ويحب العائلة ويقدّر المرأة.',
  },
  {
    id: 'p3',
    name: 'يوسف ك.',
    age: 32,
    gender: 'male',
    country: 'الأردن',
    city: 'عمّان',
    maritalStatus: 'مطلق',
    education: 'بكالوريوس',
    job: 'صيدلي',
    height: 175,
    religion: 'الإسلام',
    sect: 'سني',
    prayer: 'محافظ',
    hijab: 'N/A',
    smoking: 'غير مدخن',
    bio: 'تجربةٌ سابقةٌ علّمتني أن النجاح في الزواج قائمٌ على الصدق والصبر. أبحث عن شريكةٍ صادقةٍ نبني بيتاً عامراً.',
    zodiac: 'libra',
    avatar: avatar('Youssef', 'rose'),
    interests: ['الصيدلة', 'الرياضة', 'السفر', 'الطبخ'],
    lookingFor: 'شريكة متفهمة، صبورة، تشاركني طموحاتي وتحب الحياة.',
  },
  {
    id: 'p4',
    name: 'مريم ح.',
    age: 24,
    gender: 'female',
    country: 'المغرب',
    city: 'الرباط',
    maritalStatus: 'أعزب',
    education: 'ماجستير',
    job: 'طبيبة أسنان',
    height: 168,
    religion: 'الإسلام',
    sect: 'سني',
    prayer: 'يصلي أحياناً',
    hijab: 'محجبة',
    smoking: 'غير مدخن',
    bio: 'طبيبةٌ أحب مهنتي وأطمح لإكمال تخصصي. أحب القراءة والسفر والعمل التطوعي. العائلة أولاً.',
    zodiac: 'virgo',
    avatar: avatar('Maryam', 'pink'),
    interests: ['الطب', 'القراءة', 'السفر', 'العمل التطوعي'],
    lookingFor: 'شريك طموح يدعم مسيرتي المهنية ويشاركني الحياة بصدق.',
  },
  {
    id: 'p5',
    name: 'خالد الراشد',
    age: 35,
    gender: 'male',
    country: 'الإمارات',
    city: 'دبي',
    maritalStatus: 'أعزب',
    education: 'دكتوراه',
    job: 'أستاذ جامعي',
    height: 180,
    religion: 'الإسلام',
    sect: 'سني',
    prayer: 'محافظ',
    hijab: 'N/A',
    smoking: 'غير مدخن',
    bio: 'أكاديميٌّ يحب البحث والعلم والتراث الإسلامي. أبحث عن رفيقةٍ دربٍ تشاركني حب المعرفة وعبادة الله.',
    zodiac: 'capricorn',
    avatar: avatar('Khaled', 'gold'),
    interests: ['البحث العلمي', 'التراث', 'اللغات', 'الموسيقى الكلاسيكية'],
    lookingFor: 'شريكة مثقفة، محافظة، تحب العلم وتشاركني اهتماماتي.',
  },
  {
    id: 'p6',
    name: 'سارة ب.',
    age: 28,
    gender: 'female',
    country: 'تونس',
    city: 'تونس',
    maritalStatus: 'أعزب',
    education: 'بكالوريوس',
    job: 'مهندسة معمارية',
    height: 170,
    religion: 'الإسلام',
    sect: 'سني',
    prayer: 'يصلي أحياناً',
    hijab: 'غير محجبة',
    smoking: 'غير مدخن',
    bio: 'مهندسةٌ أحب الجمال في كل شيء، من المباني إلى القلوب. أبحث عن شريكٍ يحب الحياة ويحترم الاختلاف.',
    zodiac: 'taurus',
    avatar: avatar('Sara', 'rose'),
    interests: ['العمارة', 'الفن', 'السفر', 'التصوير'],
    lookingFor: 'شريك متفهم، يحترم استقلاليتي ويشاركني بناء مستقبلٍ جميل.',
  },
  {
    id: 'p7',
    name: 'عبد الله ن.',
    age: 27,
    gender: 'male',
    country: 'قطر',
    city: 'الدوحة',
    maritalStatus: 'أعزب',
    education: 'بكالوريوس',
    job: 'محاسب',
    height: 172,
    religion: 'الإسلام',
    sect: 'سني',
    prayer: 'محافظ',
    hijab: 'N/A',
    smoking: 'أحياناً',
    bio: 'شابٌّ هادئٌ يحب الاستقرار والعمل المنظم. أحب الرياضة والعائلة وأطمح لبيتٍ مستقرٍ بإذن الله.',
    zodiac: 'virgo',
    avatar: avatar('Abdullah', 'fuchsia'),
    interests: ['المحاسبة', 'السباحة', 'الاستثمار', 'العائلة'],
    lookingFor: 'شريكة محافظة، تحب الاستقرار، طيبة وحنونة.',
  },
  {
    id: 'p8',
    name: 'نور الهدى',
    age: 25,
    gender: 'female',
    country: 'الجزائر',
    city: 'الجزائر',
    maritalStatus: 'أعزب',
    education: 'بكالوريوس',
    job: 'محامية',
    height: 162,
    religion: 'الإسلام',
    sect: 'سني',
    prayer: 'محافظ',
    hijab: 'محجبة',
    smoking: 'غير مدخن',
    bio: 'محاميةٌ شغوفةٌ بالعدل وحقوق المرأة. أبحث عن شريكٍ يحترم طموحي ويعينني على الخير.',
    zodiac: 'scorpio',
    avatar: avatar('Nour', 'pink'),
    interests: ['القانون', 'حقوق الإنسان', 'القراءة', 'المسرح'],
    lookingFor: 'شريك عادل، يحترم المرأة، ويتقي الله في كل أموره.',
  },
  {
    id: 'p9',
    name: 'عمر الفاروق',
    age: 33,
    gender: 'male',
    country: 'العراق',
    city: 'بغداد',
    maritalStatus: 'أرمل',
    education: 'ماجستير',
    job: 'طبيب باطنة',
    height: 176,
    religion: 'الإسلام',
    sect: 'شيعي',
    prayer: 'محافظ',
    hijab: 'N/A',
    smoking: 'غير مدخن',
    bio: 'طبيبٌ فقد زوجته وأباً لطفلين. أبحث عن أمٍّ رحيمةٍ لأطفالي وشريكةٍ لحياتي.',
    zodiac: 'pisces',
    avatar: avatar('Omar', 'rose'),
    interests: ['الطب', 'الأطفال', 'القراءة', 'الزراعة'],
    lookingFor: 'شريكة أمومة، صبورة، تحب الأطفال وتقبلهم كأبنائها.',
  },
  {
    id: 'p10',
    name: 'هند س.',
    age: 30,
    gender: 'female',
    country: 'سوريا',
    city: 'دمشق',
    maritalStatus: 'مطلق',
    education: 'بكالوريوس',
    job: 'مدرّسة فنون',
    height: 166,
    religion: 'الإسلام',
    sect: 'سني',
    prayer: 'يصلي أحياناً',
    hijab: 'محجبة',
    smoking: 'غير مدخن',
    bio: 'فنانةٌ أحب الحياة رغم كل شيء. أبحث عن شريكٍ يرى الجمال في القلوب قبل الوجوه.',
    zodiac: 'gemini',
    avatar: avatar('Hind', 'pink'),
    interests: ['الرسم', 'الموسيقى', 'الأدب', 'الطبيعة'],
    lookingFor: 'شريك متفهم، يحب الفن والجمال، ويحترم تجارب الحياة.',
  },
  {
    id: 'p11',
    name: 'جورج ع.',
    age: 31,
    gender: 'male',
    country: 'لبنان',
    city: 'بيروت',
    maritalStatus: 'أعزب',
    education: 'ماجستير',
    job: 'مهندس مدني',
    height: 181,
    religion: 'المسيحية',
    sect: 'أرثوذكس',
    prayer: 'محافظ',
    hijab: 'N/A',
    smoking: 'أحياناً',
    bio: 'مهندسٌ يحب العائلة والطبيعة والسفر. أبحث عن شريكةٍ نبني بيتاً مليئاً بالمحبة والإيمان.',
    zodiac: 'sagittarius',
    avatar: avatar('George', 'gold'),
    interests: ['الهندسة', 'الطبيعة', 'السفر', 'الموسيقى'],
    lookingFor: 'شريكة مؤمنة، محبة، تشاركني الإيمان والقيم.',
  },
  {
    id: 'p12',
    name: 'مريم الأخرى',
    age: 27,
    gender: 'female',
    country: 'فلسطين',
    city: 'رام الله',
    maritalStatus: 'أعزب',
    education: 'بكالوريوس',
    job: 'صحفية',
    height: 167,
    religion: 'المسيحية',
    sect: 'كاثوليك',
    prayer: 'يصلي أحياناً',
    hijab: 'غير محجبة',
    smoking: 'غير مدخن',
    bio: 'صحفيةٌ أحب القصص الإنسانية والكتابة عن الإنسان قبل الخبر. أبحث عن شريكٍ يحب الحقيقة.',
    zodiac: 'aquarius',
    avatar: avatar('Mariam', 'rose'),
    interests: ['الصحافة', 'الكتابة', 'السينما', 'السفر'],
    lookingFor: 'شريك صادق، يحب الحقيقة، ويشاركني شغف الحياة.',
  },
  {
    id: 'p13',
    name: 'إبراهيم ع.',
    age: 36,
    gender: 'male',
    country: 'الكويت',
    city: 'الكويت',
    maritalStatus: 'مطلق',
    education: 'بكالوريوس',
    job: 'رجل أعمال',
    height: 177,
    religion: 'الإسلام',
    sect: 'سني',
    prayer: 'محافظ',
    hijab: 'N/A',
    smoking: 'غير مدخن',
    bio: 'رجل أعمالٍ ناجحٌ يبحث عن شريكة حياةٍ لا عن شريكة ثروة. البيت أولاً قبل كل شيء.',
    zodiac: 'scorpio',
    avatar: avatar('Ibrahim', 'gold'),
    interests: ['الأعمال', 'الخيل', 'السفر', 'القراءة'],
    lookingFor: 'شريكة محافظة، بسيطة، تحب العائلة أكثر من المظاهر.',
  },
  {
    id: 'p14',
    name: 'آلاء م.',
    age: 23,
    gender: 'female',
    country: 'البحرين',
    city: 'المنامة',
    maritalStatus: 'أعزب',
    education: 'بكالوريوس',
    job: 'مصممة جرافيك',
    height: 160,
    religion: 'الإسلام',
    sect: 'شيعي',
    prayer: 'يصلي أحياناً',
    hijab: 'محجبة',
    smoking: 'غير مدخن',
    bio: 'مصممةٌ شابةٌ أحب الإبداع والألوان. أبحث عن شريكٍ يحترم إبداعي ويدعم طموحي.',
    zodiac: 'libra',
    avatar: avatar('Alaa', 'pink'),
    interests: ['التصميم', 'الرسم', 'الكتب', 'القهوة'],
    lookingFor: 'شريك مبدع، يحب الحياة، ويشجع طموحي.',
  },
  {
    id: 'p15',
    name: 'سليمان ح.',
    age: 38,
    gender: 'male',
    country: 'عمان',
    city: 'مسقط',
    maritalStatus: 'أرمل',
    education: 'ماجستير',
    job: 'ضابط عسكري',
    height: 182,
    religion: 'الإسلام',
    sect: 'سني',
    prayer: 'محافظ',
    hijab: 'N/A',
    smoking: 'غير مدخن',
    bio: 'ضابطٌ متقاعدٌ مبكراً، أبحث عن شريكة حياةٍ هادئةٍ بعد سنوات الاغتراب. البيت والذرية الصالحة هدفي.',
    zodiac: 'taurus',
    avatar: avatar('Sulaiman', 'fuchsia'),
    interests: ['المطالعة', 'الرماية', 'العائلة', 'السفر'],
    lookingFor: 'شريكة هادئة، محافظة، تبحث عن بيتٍ مبنيٍّ على الإيمان.',
  },
  {
    id: 'p16',
    name: 'ريم ل.',
    age: 29,
    gender: 'female',
    country: 'ليبيا',
    city: 'طرابلس',
    maritalStatus: 'مطلق',
    education: 'بكالوريوس',
    job: 'ممرضة',
    height: 164,
    religion: 'الإسلام',
    sect: 'سني',
    prayer: 'محافظ',
    hijab: 'محجبة',
    smoking: 'غير مدخن',
    bio: 'ممرضةٌ تحب عملها وترى فيه عبادة. تجربة سابقةٌ لم تكتمل، أبحث عن شريكٍ صادقٍ يعوض ما فات.',
    zodiac: 'cancer',
    avatar: avatar('Reem', 'rose'),
    interests: ['التمريض', 'القرآن', 'الطبخ', 'العائلة'],
    lookingFor: 'شريك صادق، صبور، يحب العائلة ويتقي الله.',
  },
  {
    id: 'p17',
    name: 'سيف الدين',
    age: 26,
    gender: 'male',
    country: 'اليمن',
    city: 'صنعاء',
    maritalStatus: 'أعزب',
    education: 'ثانوية',
    job: 'تاجر',
    height: 173,
    religion: 'الإسلام',
    sect: 'سني',
    prayer: 'محافظ',
    hijab: 'N/A',
    smoking: 'غير مدخن',
    bio: 'تاجرٌ شابٌّ يحب عمله ويتمنى بيتاً يعمّه الإيمان. أحب البساطة وأكره التكلف.',
    zodiac: 'aries',
    avatar: avatar('Saif', 'gold'),
    interests: ['التجارة', 'الفروسية', 'العائلة', 'القراءة'],
    lookingFor: 'شريكة محافظة، بسيطة، تحب الحياة وتتقي الله.',
  },
  {
    id: 'p18',
    name: 'آية الله',
    age: 22,
    gender: 'female',
    country: 'السودان',
    city: 'الخرطوم',
    maritalStatus: 'أعزب',
    education: 'بكالوريوس',
    job: 'طالبة دراسات عليا',
    height: 168,
    religion: 'الإسلام',
    sect: 'سني',
    prayer: 'محافظ',
    hijab: 'محجبة',
    smoking: 'غير مدخن',
    bio: 'طالبةٌ علمٍ أحب القرآن والتفسير. أطمح لأن أكون داعيةً وأماً صالحةً في آنٍ واحد.',
    zodiac: 'pisces',
    avatar: avatar('Aya', 'pink'),
    interests: ['القرآن', 'التفسير', 'الدعوة', 'الأطفال'],
    lookingFor: 'شريك طالب علم، محافظ، يعينني على الدين والدعوة.',
  },
];

export function getProfileById(id: string): SodfaProfile | undefined {
  return SODFA_PROFILES.find((p) => p.id === id);
}

/**
 * Mock success stories (no real users). Photos use ui-avatars placeholders.
 */
export interface SuccessStory {
  id: string;
  groomName: string;
  brideName: string;
  story: string;
  weddingDate: string;
  location: string;
  couplePhoto: string;
}

export const SUCCESS_STORIES: SuccessStory[] = [
  {
    id: 's1',
    groomName: 'طارق',
    brideName: 'هبة',
    story:
      'تعرّفنا عبر صدفة بعد سنواتٍ من الانتظار. توافق الأبراج كان منبهراً، لكن توافق القيم كان أعظم. اليوم نبني بيتاً عامراً بالإيمان والحمد لله.',
    weddingDate: 'ربيع الأول 1445 هـ',
    location: 'عمّان - الأردن',
    couplePhoto: 'https://ui-avatars.com/api/?name=T+H&background=f472b6&color=fff&size=128&bold=true',
  },
  {
    id: 's2',
    groomName: 'بلال',
    brideName: 'أسماء',
    story:
      'كنتُ قد يئستُ من الزواج بعد تجربةٍ فاشلة. صدفة أعادت لي الأمل. وجدتُ شريكةً تشاركني الحب والدين والضحك. الحمد لله الذي جمعنا.',
    weddingDate: 'شعبان 1446 هـ',
    location: 'الدوحة - قطر',
    couplePhoto: 'https://ui-avatars.com/api/?name=B+A&background=c026d3&color=fff&size=128&bold=true',
  },
  {
    id: 's3',
    groomName: 'وليد',
    brideName: 'سلمى',
    story:
      'بحثٌ متقدمٌ في صدفة وجدني بشريكتي من بلدٍ آخر. توافقٌ روحيٌّ ودينيٌّ وفكريٌّ عجيب. الكلمة الطيبة والصبر كانا مفتاحنا.',
    weddingDate: 'محرم 1447 هـ',
    location: 'الرباط - المغرب',
    couplePhoto: 'https://ui-avatars.com/api/?name=W+S&background=f43f5e&color=fff&size=128&bold=true',
  },
  {
    id: 's4',
    groomName: 'أنس',
    brideName: 'رقية',
    story:
      'بعد سنواتٍ من العزوبية المتأخرة، جمعتنا صدفة. توافق الأبراج قال 87%، لكن القلوب توافقت 100%. لا تيأسوا من رحمة الله.',
    weddingDate: 'رجب 1446 هـ',
    location: 'تونس - تونس',
    couplePhoto: 'https://ui-avatars.com/api/?name=A+R&background=f0c040&color=fff&size=128&bold=true',
  },
];

/**
 * "How it works" steps for Sodfa.
 */
export const SODFA_STEPS = [
  {
    num: 1,
    title: 'أنشئ ملفك الشخصي',
    desc: 'سجّل بياناتك بصدقٍ ووضوح، فالصدق أساس الزواج المبارك. كلما أكملت ملفك، زادت فرصة العثور على الشريك المناسب.',
    icon: 'user-plus',
  },
  {
    num: 2,
    title: 'ابحث عن شريكك المناسب',
    desc: 'استخدم البحث المتقدم لفلترة الملفات حسب البلد، الدين، التعليم، والمظهر. ابنِ معاييرك بوعيٍ لا بتعالٍ.',
    icon: 'search',
  },
  {
    num: 3,
    title: 'توافق مع الأبراج والقيم',
    desc: 'استعن بحاسبة التوافق لتقف على نقاط القوة والضعف في علاقتكما المحتملة. الأبراج إشارة لا حقيقة قاطعة.',
    icon: 'heart',
  },
  {
    num: 4,
    title: 'أرسل رسالة باحترام',
    desc: 'إذا وجدت شريكاً مناسباً، أرسل رسالةً محترمةً عبر المنصة. الخطبة الرسمية عبر الأهل هي الطريق الشرعي.',
    icon: 'mail',
  },
  {
    num: 5,
    title: 'ابدأ رحلتك معاً',
    desc: 'بعد التوافق والموافقة، يبدأ بناء البيت المسلم. اجعل القرآن والسنة مرجعكما، والصبر والشكر زادكما.',
    icon: 'home',
  },
];
