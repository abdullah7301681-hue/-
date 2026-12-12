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
  brandName: 'مركز الشرق للإكترونيات',
  shortBrandName: 'مركز الشرق',
  fullName: 'مركز الشرق للإكترونيات لصيانة وبرمجة الهواتف الذكية',
  programmer: 'عبدالله الشرقي',
  programmerTitle: 'المبرمج: عبدالله الشرقي',
  phoneDisplay: '730161681',
  phoneHref: 'tel:+967730161681',
  whatsappDisplay: '771941271',
  whatsappInternational: '967771941271',
  email: 'abdullah7301681@gmail.com',
  emailHref: 'mailto:abdullah7301681@gmail.com',
  location: 'الحديدة – باجل – محطة الحاشدي جوار سلام',
  heroHeadline: 'مركز الشرق للإكترونيات... دقة هندسية في صيانة وبرمجة الهواتف الذكية',
  heroDescription:
    'نقدم حلولاً تقنية متطورة في برمجة وتعريب الهواتف الذكية، فك الشفرات النظامية، تفعيل شبكات 3G و4G، ومعالجة جميع الأعطال البرمجية وصيانة مختلف الموديلات بأحدث الأدوات والتقنيات.',
  footerDescription:
    'مركز الشرق للإكترونيات لصيانة وبرمجة الهواتف الذكية — حلول برمجية وصيانة متقدمة بإشراف المبرمج عبدالله الشرقي لخدمة عملائنا في الحديدة وباجل.',
  copyright: 'جميع الحقوق محفوظة © مركز الشرق للإكترونيات.',
} as const;

export const NAV_LINKS: NavLinkItem[] = [
  { id: 'home', label: 'الرئيسية', href: '#home' },
  { id: 'announcements', label: 'العروض والإعلانات', href: '#announcements' },
  { id: 'services', label: 'خدماتنا', href: '#services' },
  { id: 'brands', label: 'الأجهزة المدعومة', href: '#brands' },
  { id: 'about', label: 'من نحن', href: '#about' },
  { id: 'contact', label: 'تواصل معنا', href: '#contact' },
];

export const FOOTER_EXTRA_LINKS: NavLinkItem[] = [
  ...NAV_LINKS,
  { id: 'faq', label: 'الأسئلة الشائعة', href: '#faq' },
];

export const SUPPORTED_BRANDS: BrandItem[] = [
  { id: 'samsung', name: 'Samsung', arabicLabel: 'سامسونج', specialty: 'تفليش الأنظمة الرسمية وخدمات FRP والشبكة' },
  { id: 'xiaomi', name: 'Xiaomi', arabicLabel: 'شاومي', specialty: 'أنظمة HyperOS وMIUI وصيانة البرمجة' },
  { id: 'redmi', name: 'Redmi', arabicLabel: 'ريدمي', specialty: 'معالجة الإقلاع والتحديثات الرسمية' },
  { id: 'poco', name: 'POCO', arabicLabel: 'بوكو', specialty: 'برمجة Fastboot وحلول النظام' },
  { id: 'huawei', name: 'Huawei', arabicLabel: 'هواوي', specialty: 'أنظمة HarmonyOS وEMUI والبرمجة' },
  { id: 'oppo', name: 'OPPO', arabicLabel: 'أوبو', specialty: 'سوفت وير ColorOS وحلول الحماية النظامية' },
  { id: 'vivo', name: 'Vivo', arabicLabel: 'فيفو', specialty: 'تفليش Funtouch وحلول النظام' },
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
      'اعتماد أدوات تشخيص وبرمجة متقدمة لضمان تنفيذ آمن ومتوافق مع مواصفات كل طراز وإصدار نظام.',
  },
  {
    index: '03',
    title: 'سرعة في إنجاز الخدمات',
    description:
      'إجراءات فحص وبرمجة منظمة تساعد على معالجة العطل بكفاءة دون الإخلال بدقة الفحص واستقرار النظام.',
  },
  {
    index: '04',
    title: 'اهتمام بجودة العمل',
    description:
      'اختبار شامل لوظائف الجهاز والشبكة والإقلاع بعد كل عملية صيانة أو تفليش للتأكد من كفاءة التشغيل.',
  },
  {
    index: '05',
    title: 'دعم فني ومتابعة العملاء',
    description:
      'تواصل مباشر مع المبرمج عبدالله الشرقي للإجابة عن استفساراتك وتقديم الإرشادات الفنية المناسبة لحالة جهازك.',
  },
];
