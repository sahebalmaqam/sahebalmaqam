// ============================================================
// باب الرجوع - Door of Return Data
// ============================================================

export interface ZodiacTraitRow {
  sign: string;
  positive: string;
  negative: string;
}

export const ZODIAC_TRAITS: ZodiacTraitRow[] = [
  { sign: 'الحمل', positive: 'شجاع، طموح، قيادي، مبادر', negative: 'عنيد، متسرع، عدواني، أناني' },
  { sign: 'الثور', positive: 'صبور، مخلص، عملي، حسي', negative: 'عنيد، مادي، بطيء التغيير، غيور' },
  { sign: 'الجوزاء', positive: 'ذكي، متكيف، اجتماعي، فضولي', negative: 'متقلب، سطحي، مندفع، غير ملتزم' },
  { sign: 'السرطان', positive: 'عاطفي، حنون، وفي، حدسي', negative: 'مزاجي، حساس مفرط، متعلق، منعزل' },
  { sign: 'الأسد', positive: 'كريم، واثق، مبدع، محبوب', negative: 'متكبر، أناني، مسيطر، متعجرف' },
  { sign: 'العذراء', positive: 'دقيق، عملي، موثوق، محلل', negative: 'نقدي مفرط، قلق، صارم، محكم' },
  { sign: 'الميزان', positive: 'دبلوماسي، عادل، رومانسي، جذاب', negative: 'متردد، سطحي، كسول، غير موثوق' },
  { sign: 'العقرب', positive: 'شغوف، مخلص، عميق، حدسي', negative: 'غيور، انتقامي، سري، متحكم' },
  { sign: 'القوس', positive: 'مفكر، مغامر، صريح، متفائل', negative: 'مندفع، غير مسؤول، قاسي، متقلب' },
  { sign: 'الجدي', positive: 'طموح، منضبط، موثوق، واقعي', negative: 'متشائم، جشع، بارد عاطفياً، صارم' },
  { sign: 'الدلو', positive: 'مبتكر، مستقل، إنساني، فكري', negative: 'منفصل عاطفياً، متمرّد، غير متوقع' },
  { sign: 'الحوت', positive: 'رحيم، خيالي، حدسي، فني', negative: 'هروبي، ضحية، ساذج، مفرط في الحساسية' },
];

export interface AttachmentStyle {
  id: string;
  name: string;
  postBreakupBehavior: string;
  reconciliationProbability: string;
}

export const ATTACHMENT_STYLES: AttachmentStyle[] = [
  {
    id: 'secure',
    name: 'آمن',
    postBreakupBehavior: 'تواصل هادئ، تقبل الوضع، نضج عاطفي',
    reconciliationProbability: 'عالية جداً - يعالج المشاكل بموضوعية',
  },
  {
    id: 'anxious',
    name: 'قلق/مشوش',
    postBreakupBehavior: 'تعلق شديد، مراقبة مستمرة، محاولات متكررة',
    reconciliationProbability: 'متوسطة - قد يرجع لكن بنمط متكرر',
  },
  {
    id: 'avoidant',
    name: 'متجنب',
    postBreakupBehavior: 'انسحاب، تبريد، تجاهل',
    reconciliationProbability: 'منخفضة - يصعب عليه العودة',
  },
  {
    id: 'disorganized',
    name: 'غير منظم',
    postBreakupBehavior: 'سلوك متناقض، تناوب بين القرب والبعد',
    reconciliationProbability: 'منخفضة - يحتاج علاجاً نفسياً أولاً',
  },
];

export interface GriefStage {
  stage: string;
  period: string;
  description: string;
  reconciliationChance: string;
}

export const GRIEF_STAGES: GriefStage[] = [
  { stage: 'الإنكار', period: 'الأسبوع الأول', description: 'رفض الواقع', reconciliationChance: 'منخفضة' },
  { stage: 'الغضب', period: 'الأسبوع 2-3', description: 'توتر عاطفي، قد يقول كلاماً جارحاً', reconciliationChance: 'متوسطة' },
  { stage: 'المساومة', period: 'الأسبوع 3-6', description: 'محاولات إصلاح', reconciliationChance: 'ذروة احتمالية الرجوع' },
  { stage: 'الاكتئاب', period: 'الشهر 2-4', description: 'انسحاب، تقليل التواصل', reconciliationChance: 'منخفضة' },
  { stage: 'القبول', period: 'بعد الشهر 4', description: 'إما الرجوع الناضج أو الانتقال النهائي', reconciliationChance: 'منخفضة جداً' },
];

export const GREEN_FLAGS: string[] = [
  'بدء محادثات عن الذكريات الجميلة',
  'الاهتمام بأخبارك من الأصدقاء',
  'تغيير في الصورة الشخصية على مواقع التواصل',
  'الظهور في الأماكن التي تتردد عليها',
  'الاعتذار الصريح عن أخطاء الماضي',
];

export const RED_FLAGS: string[] = [
  'حظر كامل على جميع المنصات',
  'دخول في علاقة جديدة سريعاً',
  'إهانة علنية أو كشف أسرار',
  'نقل الممتلكات المشتركة فوراً',
  'تجاهل تام لأي محاولة تواصل',
];

export interface ActionPhase {
  stage: string;
  duration: string;
  actions: string;
}

export const ACTION_PHASES: ActionPhase[] = [
  { stage: 'الصمت الإيجابي', duration: 'أسبوع 1-2', actions: 'عدم التواصل، العمل على النفس' },
  { stage: 'التواصل الخفيف', duration: 'أسبوع 3-4', actions: 'رسالة بسيطة غير عاطفية' },
  { stage: 'اللقاء المحايد', duration: 'شهر 2', actions: 'لقاء في مكان عام لمدة ساعة' },
  { stage: 'محاولة الصلح', duration: 'شهر 2-3', actions: 'مناقشة صريحة عن المشاكل والحلول' },
  { stage: 'القرار النهائي', duration: 'شهر 3', actions: 'إما العودة أو الإغلاق النهائي' },
];

export interface TimeWindow {
  period: string;
  description: string;
  probability: string;
}

export const TIME_WINDOWS: TimeWindow[] = [
  { period: 'أسبوع 1', description: 'فترة الصدمة والانفعال', probability: 'منخفضة (قرارات مندفعة)' },
  { period: 'أسبوع 2-4', description: 'فترة التفكير والمساومة', probability: 'عالية جداً (النافذة الذهبية)' },
  { period: 'شهر 2-3', description: 'فترة التبريد والتقييم', probability: 'متوسطة' },
  { period: 'شهر 4-6', description: 'فترة التأقلم الجديد', probability: 'منخفضة' },
  { period: 'أكثر من 6 أشهر', description: 'فترة الاستقرار', probability: 'منخفضة جداً' },
];

export interface CommunicationType {
  type: string;
  frequency: string;
  indication: string;
}

export const COMMUNICATION_TYPES: CommunicationType[] = [
  { type: 'لا تواصل', frequency: 'نهائي', indication: 'منخفضة جداً' },
  { type: 'تواصل رسمي فقط', frequency: 'نادر', indication: 'منخفضة' },
  { type: 'ردود قصيرة باردة', frequency: 'أحياناً', indication: 'متوسطة' },
  { type: 'محادثات طويلة ودية', frequency: 'متكرر', indication: 'عالية' },
  { type: 'لقاءات شخصية', frequency: 'متكررة', indication: 'عالية جداً' },
];

export const RECONCILIATION_LEVELS = [
  { min: 90, max: 100, label: 'الرجوع مؤكد تقريباً', recommendation: 'استعد للعودة واعمل على إصلاح ما فات', color: 'text-emerald-400' },
  { min: 70, max: 89, label: 'الرجوع محتمل جداً', recommendation: 'حافظ على التواصل الإيجابي وكن صبوراً', color: 'text-emerald-400' },
  { min: 50, max: 69, label: 'الرجوع ممكن', recommendation: 'يحتاج لجهود مضاعفة وتغييرات جذرية', color: 'text-yellow-400' },
  { min: 30, max: 49, label: 'الرجوع صعب', recommendation: 'فكر جيداً هل تستحق العلاقة المحاولة', color: 'text-orange-400' },
  { min: 0, max: 29, label: 'الرجوع مستبعد', recommendation: 'ركز على التعافي والمضي قدماً', color: 'text-rose-400' },
];

export const ELEMENT_COMPATIBILITY: Record<string, Record<string, number>> = {
  نار: { نار: 85, تراب: 40, هواء: 90, ماء: 30 },
  تراب: { نار: 40, تراب: 90, هواء: 35, ماء: 85 },
  هواء: { نار: 90, تراب: 35, هواء: 85, ماء: 40 },
  ماء: { نار: 30, تراب: 85, هواء: 40, ماء: 90 },
};
