export interface Plan {
  id: string;
  name: string;
  nameAr: string;
  monthlyPrice: number;
  yearlyPrice: number;
  description: string;
  features: string[];
  popular: boolean;
  color: string;
  icon: string;
}

export function formatPlanPrice(amount: number): string {
  return amount.toLocaleString('ar-SA', {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
}

export const PLANS: Plan[] = [
  {
    id: 'basic',
    name: 'Basic',
    nameAr: 'الأساسية',
    monthlyPrice: 999,
    yearlyPrice: 9999,
    description: 'ابدأ رحلتك الروحانية مع الباقة الأساسية',
    features: [
      'الوصول إلى 5 أقسام أساسية',
      'قراءة يومية محدودة',
      'محادثة مع بصير 10 رسائل يوميا',
      'حفظ آخر 5 قراءات',
      'دعم عبر البريد الإلكتروني',
    ],
    popular: false,
    color: '#10b981',
    icon: 'Sun',
  },
  {
    id: 'pro',
    name: 'Pro',
    nameAr: 'الاحترافية',
    monthlyPrice: 1999,
    yearlyPrice: 19999,
    description: 'الأكثر شيوعا للاستخدام العميق والمتكامل',
    features: [
      'الوصول الكامل لجميع الأقسام',
      'قراءات غير محدودة',
      'محادثة مع بصير بدون حدود',
      'حفظ جميع القراءات بدون حدود',
      'تحليل الصور بالذكاء الاصطناعي',
      'مكتبة التاروت الكاملة 78 بطاقة',
      'تقارير التوافق الفلكي المفصلة',
      'دعم ذو أولوية',
    ],
    popular: true,
    color: '#8b5cf6',
    icon: 'Crown',
  },
  {
    id: 'premium',
    name: 'Premium',
    nameAr: 'الذهبية',
    monthlyPrice: 3999,
    yearlyPrice: 39999,
    description: 'تجربة فاخرة بكل المميزات الحصرية',
    features: [
      'كل مميزات الباقة الاحترافية',
      'أقسام حصرية للمشتركين فقط',
      'قراءات شخصية مع بصير الذكي',
      'تقارير شهرية مخصصة بالبريد',
      'استشارات فردية عبر الفيديو',
      'دعم 24 ساعة طوال الأسبوع',
      'بدون إعلانات نهائيا',
      'وصول مبكر للميزات الجديدة',
      'شهادة عضوية فاخرة',
    ],
    popular: false,
    color: '#f0c040',
    icon: 'Gem',
  },
];
