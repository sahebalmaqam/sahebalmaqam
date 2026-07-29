// ============================================================
// البوابات الطاقية - Energy Gates Data
// ============================================================

import { toArabicNumeral } from '@/shared/lib/utils';
export { toArabicNumeral };

// ===== Tab 1: خطوط لي =====
export interface LeyLine {
  id: string;
  name: string;
  arabicName: string;
  region: string;
  arabicRegion: string;
  description: string;
  sacredSites: string[];
  arabicSacredSites: string[];
  significance: string;
}

export const LEY_LINES: LeyLine[] = [
  {
    id: 'michael',
    name: 'St. Michael Line',
    arabicName: 'خط القدّيس ميخائيل',
    region: 'Europe',
    arabicRegion: 'أوروبا',
    description:
      'أشهر خطوط لي في أوروبا، يمتدّ من جنوب غرب إنجلترا إلى أقصى الشرق، يمرّ عبر مواقع مقدّسة مرتبطة بالقدّيس ميخائيل. يُقال إنه خط طاقةٍ أرضي قوي يربط عدداً من المعابد والكنائس القديمة.',
    sacredSites: [
      'St. Michael\'s Mount, England',
      'Mont-Saint-Michel, France',
      'Sacra di San Michele, Italy',
      'Santuario di Monte Sant\'Angelo, Italy',
    ],
    arabicSacredSites: [
      'جبل القديس ميخائيل، إنجلترا',
      'مون سان ميشيل، فرنسا',
      'ساكرا دي سان ميكييلي، إيطاليا',
      'مقدّس جبل سانت أنجلو، إيطاليا',
    ],
    significance:
      'يُعتقد أن هذا الخط يحمل طاقة الحماية والقوة، ويُستخدم للتأمل الروحي والتنقية الطاقية.',
  },
  {
    id: 'apollo',
    name: 'Apollo Athena Line',
    arabicName: 'خط أبولو أثينا',
    region: 'Mediterranean',
    arabicRegion: 'البحر الأبيض المتوسط',
    description:
      'خطٌّ طاقي قديم يمتدّ عبر المعابد المكرّسة للإله أبولو وآلهة الحكمة أثينا، يربط بين مواقع النبوءات والحكمة في العالم القديم.',
    sacredSites: [
      'Temple of Apollo, Delphi',
      'Acropolis of Athens',
      'Temple of Apollo, Delos',
      'Temple of Athena, Priene',
    ],
    arabicSacredSites: [
      'معبد أبولو، دلفي',
      'أكروبوليس أثينا',
      'معبد أبولو، ديلوس',
      'معبد أثينا، برياني',
    ],
    significance:
      'يُعتبر خط الحكمة والنبوءة، يفتح قنوات الإدراك الداخلي والرؤية الباطنية.',
  },
  {
    id: 'hartmann',
    name: 'Hartmann Grid',
    arabicName: 'شبكة هارتمان',
    region: 'Global',
    arabicRegion: 'عالمية',
    description:
      'شبكةٌ من الخطوط الطاقية المغناطيسية تغطّي كوكب الأرض كاملاً، اكتشفها الطبيب الألماني إرنست هارتمان. تنتظم في شبكةٍ مستطيلة حول الأرض وتُؤثّر على النوم والصحة.',
    sacredSites: ['Global grid', 'Crossing points', 'Corners'],
    arabicSacredSites: ['شبكة عالمية', 'نقاط التقاطع', 'الزوايا'],
    significance:
      'تُستخدم في الطب الطاقي لتحديد أماكن النوم المثالية وتجنّب التقاطعات الضارة.',
  },
  {
    id: 'curry',
    name: 'Curry Grid',
    arabicName: 'شبكة كوري',
    region: 'Global',
    arabicRegion: 'عالمية',
    description:
      'شبكةٌ أخرى من الخطوط الطاقية مائلةٌ عن شبكة هارتمان بزاوية 45 درجة، اكتشفها الدكتور مانفريد كوري. تتقاطع مع شبكة هارتمان لتُشكّل نقاطاً طاقية قوية.',
    sacredSites: ['Global diagonal grid', 'Intersections with Hartmann'],
    arabicSacredSites: ['شبكة قطرية عالمية', 'تقاطعات مع هارتمان'],
    significance:
      'تُستخدم لتحديد نقاط الطاقة العالية في المنازل والأماكن، خاصة للنوم والتأمل.',
  },
  {
    id: 'song',
    name: 'Song Lines',
    arabicName: 'خطوط الأغاني',
    region: 'Australia',
    arabicRegion: 'أستراليا',
    description:
      'مسارات طاقية مقدّسة لدى سكان أستراليا الأصليين، تربط بين المعالم الطبيعية وتحفظ ذاكرة الأرض. يُعتقد أنها خلقت في زمن الأحلام وتحمل حكمة القدماء.',
    sacredSites: ['Uluru', 'Kata Tjuta', 'MacDonnell Ranges'],
    arabicSacredSites: ['أولورو', 'كاتا تجوتا', 'سلاسل ماكدونيل'],
    significance:
      'تربط الإنسان بالأرض والأسلاف، وتحمل طاقة الذاكرة الكونية والحكمة الأصلية.',
  },
];

// ===== Tab 2: الأماكن المقدّسة =====
export interface SacredSite {
  id: string;
  name: string;
  arabicName: string;
  country: string;
  arabicCountry: string;
  coordinates: string;
  age: string;
  arabicAge: string;
  type: string;
  arabicType: string;
  description: string;
  energyType: string;
  arabicEnergyType: string;
  significance: string;
  visitorTips: string[];
}

export const SACRED_SITES: SacredSite[] = [
  {
    id: 'stonehenge',
    name: 'Stonehenge',
    arabicName: 'ستونهينج',
    country: 'England',
    arabicCountry: 'إنجلترا',
    coordinates: '51 10 شمالاً، 1 49 غرباً',
    age: '5000 years',
    arabicAge: 'خمسة آلاف سنة',
    type: 'Megalithic Circle',
    arabicType: 'دائرة حجريّة ضخمة',
    description:
      'دائرةٌ من الحجارة الضخمة وُضعت قبل خمسة آلاف سنة على سهل ساليسبوري في إنجلترا، تتمحور بدقّةٍ مع شروق شمس الانقلاب الصيفي وغروب الانقلاب الشتوي. غلافها سرّ الحضارات القديمة وتُعدّ من أعظم المواقع المقدّسة في العالم.',
    energyType: 'Solar and Lunar alignment',
    arabicEnergyType: 'مواءمة شمسية وقمرية',
    significance:
      'يُعدّ مرصداً قمرياً وشمسياً قديماً، يفتح بوابات طاقية في الانقلابات والاعتدالات.',
    visitorTips: [
      'الزيارة عند شروق شمس الانقلاب الصيفي لأقوى طاقة',
      'الوقوف في مركز الدائرة لتلقّي الطاقة',
      'لمس الأحجار القديمة بإذنٍ ووعي',
    ],
  },
  {
    id: 'giza',
    name: 'Great Pyramid of Giza',
    arabicName: 'هرم الجيزة الأكبر',
    country: 'Egypt',
    arabicCountry: 'مصر',
    coordinates: '29 58 شمالاً، 31 8 شرقاً',
    age: '4500 years',
    arabicAge: 'أربعة آلاف وخمسمئة سنة',
    type: 'Pyramid',
    arabicType: 'هرم',
    description:
      'أكبر أهرام الجيزة الثلاثة وأحد عجائب الدنيا السبع القديمة التي لا تزال قائمة. بُني بتقنيةٍ هندسية دقيقة تذهل العلماء حتى اليوم، ويتمحور بدقةٍ مع نجوم حزام الجبار.',
    energyType: 'Cosmic resonance and amplification',
    arabicEnergyType: 'رنين كوني وتضخيم',
    significance:
      'يُعتبر هرم الجيزة مضخّماً طاقياً يجمع الطاقة الكونية ويُركّزها، خاصةً في غرفة الملك.',
    visitorTips: [
      'الجلوس في غرفة الملك للتأمّل',
      'الزيارة عند شروق الشمس أو غروبها',
      'تأمل النجوم ليلاً بالقرب من الهرم',
    ],
  },
  {
    id: 'machu-picchu',
    name: 'Machu Picchu',
    arabicName: 'ماشو بيتشو',
    country: 'Peru',
    arabicCountry: 'البيرو',
    coordinates: '13 9 جنوباً، 72 32 غرباً',
    age: '550 years',
    arabicAge: 'خمسمئة وخمسون سنة',
    type: 'Inca Citadel',
    arabicType: 'قلعة إنكا',
    description:
      'مدينةٌ إنكية قديمة على قمم جبال الأنديز في البيرو، بُنيت بحجرٍ بلا ملاط وتتمحور مع الكواكب والشمس. تُعدّ من أعظم المواقع الطاقية في العالم وأحد عجائب الدنيا السبع الجديدة.',
    energyType: 'Mountain vortex and Earth resonance',
    arabicEnergyType: 'دوّامة جبلية ورنين أرضي',
    significance:
      'يُعدّ دوّامةً طاقية قوية تفتح شاكرا الأرض القلبية، وتحفّز التحوّل الروحي العميق.',
    visitorTips: [
      'الوصول سيراً على الأقدام عبر طريق الإنكا',
      'التأمل عند صخرة إنكا هواتانا',
      'الجلوس في معبد الشمس عند شروق الشمس',
    ],
  },
  {
    id: 'petra',
    name: 'Petra',
    arabicName: 'البتراء',
    country: 'Jordan',
    arabicCountry: 'الأردن',
    coordinates: '30 19 شمالاً، 35 26 شرقاً',
    age: '2000 years',
    arabicAge: 'ألفا سنة',
    type: 'Rock-Cut City',
    arabicType: 'مدينة منحوتة في الصخر',
    description:
      'مدينةٌ نبطية قديمة منحوتةٌ في الصخر الوردي في جنوب الأردن، عاصمة الأنباط القدماء. تتميّز بالهندسة المعمارية الفريدة والقنوات المائية المتطوّرة، وتُعدّ من أعظم المواقع الأثرية في الشرق الأوسط.',
    energyType: 'Earth and water convergence',
    arabicEnergyType: 'تلاقي الأرض والماء',
    significance:
      'نقطة تقاطع طرق القوافل القديمة، تحمل طاقة التجارة الروحية وتبادل الحكمة بين الحضارات.',
    visitorTips: [
      'الدخول عبر السيق للمشاعر الكاملة',
      'التأمل عند الخزنة في الصباح الباكر',
      'زيارة الدير في وقت العصر للهدوء',
    ],
  },
  {
    id: 'mecca',
    name: 'Mecca',
    arabicName: 'مكة المكرمة',
    country: 'Saudi Arabia',
    arabicCountry: 'السعودية',
    coordinates: '21 25 شمالاً، 39 49 شرقاً',
    age: '4000+ years',
    arabicAge: 'أكثر من أربعة آلاف سنة',
    type: 'Holy City',
    arabicType: 'مدينة مقدّسة',
    description:
      'أقدس مدينةٍ في الإسلام، تحتضن الكعبة المشرّفة التي بناها إبراهيم الخليل وابنه إسماعيل عليهما السلام. مركزٌ روحي يجذب المسلمين من كل أنحاء العالم للحج والعمرة، ويحمل طاقةً روحية عظيمة.',
    energyType: 'Spiritual center and unity',
    arabicEnergyType: 'مركزٌ روحي ووحدة',
    significance:
      'تُعدّ مركز الأرض الروحي لدى المسلمين، نقطةٌ يجتمع فيها طاقات الملايين في صلاةٍ واحدة.',
    visitorTips: [
      'الطواف حول الكعبة بنيةٍ خالصة',
      'الجلوس في الحرم للتأمّل والقراءة',
      'شرب ماء زمزم بنيةٍ صافية',
    ],
  },
];

// ===== Tab 3: المثلّثات الطاقية =====
export interface EnergyTriangle {
  id: string;
  name: string;
  arabicName: string;
  vertices: string[];
  arabicVertices: string[];
  type: string;
  arabicType: string;
  description: string;
  energyProperty: string;
  arabicEnergyProperty: string;
}

export const ENERGY_TRIANGLES: EnergyTriangle[] = [
  {
    id: 'bermuda',
    name: 'Bermuda Triangle',
    arabicName: 'مثلّث برمودا',
    vertices: ['Miami', 'Bermuda', 'Puerto Rico'],
    arabicVertices: ['ميامي', 'برمودا', 'بورتوريكو'],
    type: 'Mystery Triangle',
    arabicType: 'مثلّث الغموض',
    description:
      'مثلّثٌ طاقي في المحيط الأطلسي شهير بحوادث الاختفاء الغامضة للسفن والطائرات. تُقدَّم تفسيراتٌ علمية وطاقية متعدّدة، منها نشاطٌ مغناطيسي غير اعتيادي وغازاتٌ قاع المحيط.',
    energyProperty: 'Anomalous magnetic activity',
    arabicEnergyProperty: 'نشاطٌ مغناطيسي شاذّ',
  },
  {
    id: 'dragon',
    name: 'Dragon Triangle',
    arabicName: 'مثلّث التنين',
    vertices: ['Japan', 'Philippines', 'Mariana Islands'],
    arabicVertices: ['اليابان', 'الفلبين', 'جزر ماريانا'],
    type: 'Pacific Mystery',
    arabicType: 'غموض المحيط الهادئ',
    description:
      'مثلّثٌ طاقي في المحيط الهادئ مقابل مثلّث برمودا، يحمل سمعةً مماثلة في حوادث الاختفاء الغامضة. يقع قرب خندق ماريانا أعمق نقطةٍ في المحيطات.',
    energyProperty: 'Deep ocean energy vortex',
    arabicEnergyProperty: 'دوّامة طاقية في أعماق المحيط',
  },
  {
    id: 'egyptian',
    name: 'Egyptian Triangle',
    arabicName: 'المثلّث المصري',
    vertices: ['Giza Pyramids', 'Luxor', 'Aswan'],
    arabicVertices: ['أهرام الجيزة', 'الأقصر', 'أسوان'],
    type: 'Sacred Egyptian',
    arabicType: 'مقدّس مصري',
    description:
      'مثلّثٌ مقدّس يربط أعظم المواقع الفرعونية في مصر، يحمل طاقة الحضارة المصرية القديمة وحكمتها الروحية. يُعتبر مرمّزاً للمعرفة الباطنية والعلوم الكونية.',
    energyProperty: 'Ancient wisdom amplification',
    arabicEnergyProperty: 'تضخيم الحكمة القديمة',
  },
  {
    id: 'andean',
    name: 'Andean Triangle',
    arabicName: 'مثلّث الأنديز',
    vertices: ['Machu Picchu', 'Lake Titicaca', 'Cusco'],
    arabicVertices: ['ماشو بيتشو', 'بحيرة تيتيكاكا', 'كوسكو'],
    type: 'Inca Sacred',
    arabicType: 'مقدّس إنكا',
    description:
      'مثلّثٌ طاقي مقدّس في جبال الأنديز يربط بين أهم مواقع حضارة الإنكا. يُعتقد أن هذا المثلّث يحمل طاقة الأرض الكونية ويفتح بوابات الوعي القديم.',
    energyProperty: 'Earth consciousness gateway',
    arabicEnergyProperty: 'بوابة وعي الأرض',
  },
  {
    id: 'european',
    name: 'European Sacred Triangle',
    arabicName: 'المثلّث المقدّس الأوروبي',
    vertices: ['Stonehenge', 'Chartres Cathedral', 'Mont-Saint-Michel'],
    arabicVertices: ['ستونهينج', 'كاتدرائية شارتر', 'مون سان ميشيل'],
    type: 'European Sacred',
    arabicType: 'مقدّس أوروبي',
    description:
      'مثلّثٌ مقدّس يربط بين أهم المواقع الروحية في أوروبا، يحمل طاقة الحكمة الكلتية والمسيحية الباطنية. كلٌّ من رؤوسه يحمل طاقةً فريدة تكتمل في المثلّث.',
    energyProperty: 'Earth wisdom and devotion',
    arabicEnergyProperty: 'حكمة الأرض والعبادة',
  },
];

export interface EarthVortex {
  id: string;
  name: string;
  arabicName: string;
  country: string;
  arabicCountry: string;
  vortexType: string;
  arabicVortexType: string;
  description: string;
  energyQuality: string;
  arabicEnergyQuality: string;
}

export const EARTH_VORTICES: EarthVortex[] = [
  {
    id: 'sedona',
    name: 'Sedona',
    arabicName: 'سيدونا',
    country: 'USA',
    arabicCountry: 'الولايات المتحدة',
    vortexType: 'Red Rock Vortex',
    arabicVortexType: 'دوّامة الصخور الحمراء',
    description:
      'منطقةٌ في ولاية أريزونا تشتهر بتشكيلاتها الصخرية الحمراء الفريدة ودوّاماتها الطاقية الأربع المعروفة. يزورها ملايين الباحثين الروحيين لتأمّلها وشحن طاقتهم.',
    energyQuality: 'Upward and feminine energy',
    arabicEnergyQuality: 'طاقةٌ صاعدة وأنثوية',
  },
  {
    id: 'uluru',
    name: 'Uluru',
    arabicName: 'أولورو',
    country: 'Australia',
    arabicCountry: 'أستراليا',
    vortexType: 'Sacred Monolith',
    arabicVortexType: 'صخرةٌ مقدّسة عملاقة',
    description:
      'صخرةٌ عملاقة في قلب الصحراء الأسترالية، مقدّسة لدى السكان الأصليين منذ آلاف السنين. تُعتبر قلب أستراليا الروحي ورمز الذاكرة الكونية.',
    energyQuality: 'Ancient earth memory',
    arabicEnergyQuality: 'ذاكرة الأرض القديمة',
  },
  {
    id: 'glastonbury',
    name: 'Glastonbury Tor',
    arabicName: 'تلة غلاستونبوري',
    country: 'England',
    arabicCountry: 'إنجلترا',
    vortexType: 'Sacred Hill',
    arabicVortexType: 'تلةٌ مقدّسة',
    description:
      'تلةٌ هرمية الشكل في إنجلترا، تُعدّ من أقدس المواقع البريطانية وترتبط بأساطير الملك آرثر والكأس المقدّسة. مركزٌ طاقي يربط السماء بالأرض.',
    energyQuality: 'Heart opening and intuition',
    arabicEnergyQuality: 'فتح القلب والحدس',
  },
  {
    id: 'lake-baikal',
    name: 'Lake Baikal',
    arabicName: 'بحيرة بايكال',
    country: 'Russia',
    arabicCountry: 'روسيا',
    vortexType: 'Sacred Lake',
    arabicVortexType: 'بحيرةٌ مقدّسة',
    description:
      'أعمق وأقدم بحيرةٍ عذبة في العالم في سيبيريا، تُعدّ من أنقى المواقع الطاقية على الأرض. يحجّ إليها الباحثون الروحيون من كل العالم لطاقتها النقية.',
    energyQuality: 'Purification and clarity',
    arabicEnergyQuality: 'تنقيةٌ وصفاء',
  },
];

// ===== Tab 4: خريطة الطاقة =====
export interface EnergyGuideStep {
  id: string;
  step: number;
  arabicStep: number;
  title: string;
  arabicTitle: string;
  description: string;
  practicalTip: string;
  arabicPracticalTip: string;
}

export const ENERGY_GUIDE_STEPS: EnergyGuideStep[] = [
  {
    id: 'step1',
    step: 1,
    arabicStep: 1,
    title: 'Tune Your Sensitivity',
    arabicTitle: 'ضبط الحساسية الطاقية',
    description:
      'قبل البحث عن الأماكن الطاقية، عليك أن تتعلم كيف تشعر بالطاقة في جسدك. ابدأ بتمارين بسيطة لتطوير الحس الداخلي قبل أن تطلب مواقع قوية.',
    practicalTip: 'Hold your hands palm-to-palm and feel the warmth and tingling',
    arabicPracticalTip: 'ضع كفّيك مقابل بعضهما وشعر بالدفء والوخز',
  },
  {
    id: 'step2',
    step: 2,
    arabicStep: 2,
    title: 'Practice Earth Grounding',
    arabicTitle: 'تمرين التجذّر بالأرض',
    description:
      'الوقوف حافياً على الأرض هو أبسط طريقةٍ لتلقّي طاقة الأرض. خصّص وقتاً يومياً للوقوف على العشب أو الرمال أو التراب لمدّة خمس دقائق.',
    practicalTip: 'Stand barefoot on grass for 10 minutes daily',
    arabicPracticalTip: 'قف حافياً على العشب عشر دقائق يومياً',
  },
  {
    id: 'step3',
    step: 3,
    arabicStep: 3,
    title: 'Identify Local Spots',
    arabicTitle: 'تحديد المواقع القريبة',
    description:
      'ابحث عن الأماكن التي تشعر فيها بطاقةٍ خاصة: تلالٌ قديمة، أعلى نقطةٍ في مدينتك، شجرةٌ معمّرة، عيونٌ طبيعية، شواطئٌ هادئة. كلٌّ منها قد يكون نقطةً طاقية.',
    practicalTip: 'Visit old trees and hilltops near you and feel their energy',
    arabicPracticalTip: 'زر الأشجار المعمّرة وقمم التلال القريبة واستشعر طاقتها',
  },
  {
    id: 'step4',
    step: 4,
    arabicStep: 4,
    title: 'Use a Pendulum or Dowsing Rods',
    arabicTitle: 'استخدام البندول أو عصي البحث',
    description:
      'البندول أداةٌ قديمة لرصد الطاقات الأرضية. تعلّم كيف تمسكه وتطرح أسئلة بسيطة لتحديد أماكن الطاقة القوية في بيتك أو في الطبيعة.',
    practicalTip: 'Hold a crystal pendulum and ask it to show yes and no directions',
    arabicPracticalTip: 'أمسك بندول الكريستال واطلب منه إظهار اتجاه نعم ولا',
  },
  {
    id: 'step5',
    step: 5,
    arabicStep: 5,
    title: 'Map Your Personal Energy Points',
    arabicTitle: 'ارسم خريطتك الطاقية الشخصية',
    description:
      'كلٌّ منّا له أماكن طاقية يرتاح إليها. ارسم خريطةً لأماكن طاقتك الشخصية في مدينتك وبيتك، وحدّد أين تشعر بالهدوء وأين تشعر بالضغط.',
    practicalTip: 'Draw a map of your home marking spots where you feel calm vs. anxious',
    arabicPracticalTip: 'ارسم خريطة بيتك مع تحديد أماكن الهدوء والقلق',
  },
  {
    id: 'step6',
    step: 6,
    arabicStep: 6,
    title: 'Visit Sacred Sites with Intention',
    arabicTitle: 'زيارة الأماكن المقدّسة بنية',
    description:
      'عند زيارة الأماكن المقدّسة والطاقية، ادخلها بنيةٍ واضحة واحترامٍ عميق. تأمّل قبل الدخول واسأل إذن الأرض قبل أن تطلب منها شيئاً.',
    practicalTip: 'Pause at the entrance and ask permission from the place',
    arabicPracticalTip: 'توقّف عند المدخل واطلب الإذن من المكان',
  },
  {
    id: 'step7',
    step: 7,
    arabicStep: 7,
    title: 'Maintain Energetic Hygiene',
    arabicTitle: 'الحفاظ على النظافة الطاقية',
    description:
      'بعد زيارة الأماكن الطاقية، خصّص وقتاً لتنظيف هالتك من الطاقات الزائدة. تبخيرٌ بالميرمية، حمّامٌ ملحي، أو تأملٌ بالتجذّر.',
    practicalTip: 'Take a salt bath after visiting crowded sacred sites',
    arabicPracticalTip: 'خذ حمّاماً ملحياً بعد زيارة المواقع المزدحمة',
  },
];
