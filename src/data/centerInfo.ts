export interface NavLinkItem {
  id: string;
  label: string;
  href: string;
}

export interface BrandItem {
  id: string;
  name: string;
  arabicLabel: string;
  specialty: string;
}

export interface AdvantageItem {
  index: string;
  title: string;
  description: string;
}

export const CENTER_INFO = {
  brandName: 'مركز الشرق',
  fullName: 'مركز الشرق لصيانة وبرمجة الهواتف الذكية',
  programmer: 'عبدالله الشرقي',
  programmerTitle: 'المبرمج: عبدالله الشرقي',
  phoneDisplay: '730161681',
  phoneHref: 'tel:+967730161681',
  whatsappDisplay: '771941271',
  whatsappInternational: '967771941271',
  location: 'الحديدة – باجل – محطة الحاشدي جوار سلام',
  heroHeadline: 'مركز الشرق... خبرة في صيانة وبرمجة الهواتف الذكية',
  heroDescription:
    'نقدم حلولاً تقنية متطورة في صيانة وبرمجة الهواتف، ودعماً فنياً متخصصاً لمختلف الموديلات، بأحدث الأدوات والتقنيات.',
  footerDescription:
    'مركز متخصص في برمجة وصيانة الهواتف الذكية بأحدث الأدوات البرمجية ومعايير الدقة العالية لخدمة عملائنا في الحديدة وباجل.',
  copyright: 'جميع الحقوق محفوظة © مركز الشرق.',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'الرئيسية', href: '#home' },
  { id: 'services', label: 'خدماتنا', href: '#services' },
  { id: 'brands', label: 'الأجهزة المدعومة', href: '#brands' },
  { id: 'about', label: 'من نحن', href: '#about' },
  { id: 'contact', label: 'تواصل معنا', href: '#contact' },
];

export const SUPPORTED_BRANDS: BrandItem[] = [
  { id: 'samsung', name: 'Samsung', arabicLabel: 'سامسونج', specialty: 'تفليش Odin وخدمات FRP والشبكة' },
  { id: 'xiaomi', name: 'Xiaomi', arabicLabel: 'شاومي', specialty: 'أنظمة HyperOS وMIUI وبوتلودر' },
  { id: 'redmi', name: 'Redmi', arabicLabel: 'ريدمي', specialty: 'معالجة الإقلاع والتحديثات الرسمية' },
  { id: 'poco', name: 'POCO', arabicLabel: 'بوكو', specialty: 'برمجة Fastboot وحلول النظام' },
  { id: 'huawei', name: 'Huawei', arabicLabel: 'هواوي', specialty: 'أنظمة HarmonyOS وEMUI والبرمجة' },
  { id: 'oppo', name: 'OPPO', arabicLabel: 'أوبو', specialty: 'سوفت وير ColorOS وفك الأقفال النظامية' },
  { id: 'vivo', name: 'Vivo', arabicLabel: 'فيفو', specialty: 'تفليش Funtouch وحلول الحماية' },
  { id: 'realme', name: 'Realme', arabicLabel: 'ريلمي', specialty: 'إصلاح النظام وتحديثات السوفت وير' },
  { id: 'motorola', name: 'Motorola', arabicLabel: 'موتورولا', specialty: 'خدمات ADB وFastboot والشبكة' },
  { id: 'tecno', name: 'Tecno', arabicLabel: 'تكنو', specialty: 'برمجة معالجات MTK وSPD والصيانة' },
  { id: 'infinix', name: 'Infinix', arabicLabel: 'إنفينيكس', specialty: 'تفليش الأنظمة ومعالجة Bootloop' },
  { id: 'nokia', name: 'Nokia', arabicLabel: 'نوكيا', specialty: 'برمجة Android One وصيانة الأعطال' },
];

export const WHY_CHOOSE_US: AdvantageItem[] = [
  {
    index: '01',
    title: 'خبرة تقنية واحترافية',
    description:
      'تشخيص دقيق لمشكلات السوفت وير والهاردوير مبني على خبرة عملية متخصصة في مختلف معالجات وأنظمة الهواتف الحديثة.',
  },
  {
    index: '02',
    title: 'أدوات برمجية حديثة',
    description:
      'اعتماد أحدث البوكسات والدونجلات والبرمجيات المعتمدة لضمان تنفيذ آمن ومتوافق مع أحدث تحديثات الحماية والأنظمة.',
  },
  {
    index: '03',
    title: 'سرعة في إنجاز الخدمات',
    description:
      'إجراءات فحص وبرمجة منظمة تتيح تسليم الجهاز في أقل وقت ممكن دون الإخلال بدقة الفحص واستقرار النظام.',
  },
  {
    index: '04',
    title: 'اهتمام بجودة العمل',
    description:
      'اختبار شامل لوظائف الجهاز والشبكة والإقلاع بعد كل عملية صيانة أو تفليش للتأكد من كفاءة الأداء التامة.',
  },
  {
    index: '05',
    title: 'دعم فني ومتابعة العملاء',
    description:
      'تواصل مباشر ومستمر مع المبرمج عبدالله الشرقي للإجابة عن استفساراتك وتقديم الإرشادات الفنية بعد الخدمة.',
  },
];

export const MEDIA_ASSETS = {
  heroLab: '/src/assets/images/hero_tech_lab_1797083060090.jpg',
  precisionDiagnostics: '/src/assets/images/about_precision_diagnostics_1797083059627.jpg',
  flashingStation: '/src/assets/images/software_flashing_station_1797083059864.jpg',
} as const;
