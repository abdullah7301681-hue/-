export type ServiceCategory = 'all' | 'software' | 'security' | 'brands' | 'hardware';

export type ServiceIconKey =
  | 'cpu'
  | 'shield-check'
  | 'lock-open'
  | 'hard-drive-download'
  | 'wrench'
  | 'refresh-cw'
  | 'terminal'
  | 'smartphone'
  | 'layers'
  | 'circuit-board'
  | 'compass'
  | 'arrow-up-circle'
  | 'wifi'
  | 'settings';

export interface ServiceItem {
  id: string;
  indexLabel: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  description: string;
  scope: string;
  icon: ServiceIconKey;
  featured?: boolean;
}

export interface ServiceCategoryTab {
  id: ServiceCategory;
  label: string;
}

export const SERVICE_CATEGORIES: ServiceCategoryTab[] = [
  { id: 'all', label: 'جميع الخدمات' },
  { id: 'software', label: 'البرمجة والأنظمة' },
  { id: 'security', label: 'الحماية وفك القفل' },
  { id: 'brands', label: 'خدمات الشركات' },
  { id: 'hardware', label: 'الشبكة والصيانة' },
];

export const SERVICES: ServiceItem[] = [
  {
    id: 'android-programming',
    indexLabel: '01',
    title: 'برمجة هواتف Android',
    category: 'software',
    categoryLabel: 'البرمجة والأنظمة',
    description:
      'حلول برمجية شاملة لمختلف إصدارات نظام أندرويد تشمل تهيئة الأنظمة ومعالجة أخطاء البرمجة بدقة عالية.',
    scope: 'دعم معالجات Qualcomm وMediaTek وExynos وUnisoc',
    icon: 'cpu',
    featured: true,
  },
  {
    id: 'frp-services',
    indexLabel: '02',
    title: 'خدمات FRP',
    category: 'security',
    categoryLabel: 'الحماية وفك القفل',
    description:
      'تجاوز ومعالجة قفل حساب جوجل (Factory Reset Protection) بطرق برمجية آمنة وموثوقة لمختلف التحديثات الأمنية.',
    scope: 'متوافق مع أحدث مستويات الحماية الأمنية',
    icon: 'shield-check',
    featured: true,
  },
  {
    id: 'legal-screen-unlock',
    indexLabel: '03',
    title: 'فك قفل الشاشة وفق الصلاحيات القانونية',
    category: 'security',
    categoryLabel: 'الحماية وفك القفل',
    description:
      'إعادة الوصول إلى الأجهزة المقفلة برمز أو نقش لمالكيها الشرعيين وفق الإجراءات القانونية وبأعلى معايير الخصوصية.',
    scope: 'التزام تام بضوابط التحقق والصلاحيات القانونية',
    icon: 'lock-open',
  },
  {
    id: 'firmware-flashing',
    indexLabel: '04',
    title: 'تفليش السوفت وير',
    category: 'software',
    categoryLabel: 'البرمجة والأنظمة',
    description:
      'تثبيت الرومات الرسمية المعتمدة وإعادة بناء ملفات النظام التالفة لاستعادة الاستقرار والأداء المصنعي للهاتف.',
    scope: 'ملفات رسمية متطابقة مع رقم الطراز والتوجيه',
    icon: 'hard-drive-download',
  },
  {
    id: 'system-repair',
    indexLabel: '05',
    title: 'إصلاح مشاكل النظام',
    category: 'software',
    categoryLabel: 'البرمجة والأنظمة',
    description:
      'معالجة توقف التطبيقات، بطء الاستجابة، أخطاء التحديث، وتعطل خدمات النظام لضمان تجربة استخدام سلسة ومستقرة.',
    scope: 'فحص شامل لسجلات الأخطاء واستقرار الذاكرة',
    icon: 'settings',
  },
  {
    id: 'bootloop-fix',
    indexLabel: '06',
    title: 'معالجة مشاكل الإقلاع Bootloop',
    category: 'software',
    categoryLabel: 'البرمجة والأنظمة',
    description:
      'إصلاح توقف الهاتف على الشعار أو إعادة التشغيل المستمرة وإعادة تهيئة قطاعات الإقلاع التالفة بأمان.',
    scope: 'معالجة أعطال الإقلاع والانقطاع المفاجئ أثناء التحديث',
    icon: 'refresh-cw',
  },
  {
    id: 'adb-fastboot',
    indexLabel: '07',
    title: 'خدمات ADB وFastboot',
    category: 'software',
    categoryLabel: 'البرمجة والأنظمة',
    description:
      'تنفيذ أوامر التشخيص المتقدمة، قراءة بيانات النظام، وإدارة أوضاع التطوير والبرمجة عبر واجهات ADB وFastboot.',
    scope: 'تشخيص احترافي وإدارة أوضاع الإقلاع والملفات',
    icon: 'terminal',
  },
  {
    id: 'samsung-services',
    indexLabel: '08',
    title: 'خدمات Samsung',
    category: 'brands',
    categoryLabel: 'خدمات الشركات',
    description:
      'برمجة وتحديث أجهزة سامسونج جالاكسي، تفليش رومات رسمية، معالجة مشاكل Knox وFRP، وإصلاح ملفات النظام.',
    scope: 'سلاسل Galaxy S وA وNote وTab وFold',
    icon: 'smartphone',
  },
  {
    id: 'xiaomi-services',
    indexLabel: '09',
    title: 'خدمات Xiaomi',
    category: 'brands',
    categoryLabel: 'خدمات الشركات',
    description:
      'حلول متكاملة لأجهزة شاومي وريدمي وبوكو تشمل أنظمة HyperOS وMIUI ومعالجة الإقلاع وتحديث السوفت وير.',
    scope: 'دعم Xiaomi وRedmi وPOCO بجميع الإصدارات',
    icon: 'layers',
  },
  {
    id: 'oppo-vivo-services',
    indexLabel: '10',
    title: 'خدمات OPPO وVivo',
    category: 'brands',
    categoryLabel: 'خدمات الشركات',
    description:
      'تفليش وبرمجة هواتف أوبو وفيفو ومعالجة مشاكل أنظمة ColorOS وFuntouch وأعطال البرمجة والتوقف المفاجئ.',
    scope: 'أدوات متخصصة لمعالجات OPPO وVivo الحديثة',
    icon: 'circuit-board',
  },
  {
    id: 'huawei-services',
    indexLabel: '11',
    title: 'خدمات Huawei',
    category: 'brands',
    categoryLabel: 'خدمات الشركات',
    description:
      'صيانة وبرمجة هواتف هواوي وتحديث أنظمة HarmonyOS وEMUI وإصلاح مشكلات النظام والتوافق البرمجي.',
    scope: 'معالجة احترافية لموديلات Huawei وHonor',
    icon: 'compass',
  },
  {
    id: 'system-updates',
    indexLabel: '12',
    title: 'تحديثات النظام',
    category: 'software',
    categoryLabel: 'البرمجة والأنظمة',
    description:
      'ترقية نظام التشغيل إلى أحدث الإصدارات الرسمية المستقرة مع الحفاظ على توافق التعريفات وأمان البيانات.',
    scope: 'تحديثات رسمية مستقرة وتصحيحات أمنية',
    icon: 'arrow-up-circle',
  },
  {
    id: 'network-solutions',
    indexLabel: '13',
    title: 'حلول مشاكل الشبكة والاتصال',
    category: 'hardware',
    categoryLabel: 'الشبكة والصيانة',
    description:
      'تشخيص ومعالجة ضعف الإشارة، انقطاع بيانات الجوال، مشاكل الشريحة والواي فاي والبلوتوث، وإصلاح ملفات المودم.',
    scope: 'معالجة برمجية وهاردوير لمشكلات التغطية والاتصال',
    icon: 'wifi',
  },
  {
    id: 'phone-maintenance',
    indexLabel: '14',
    title: 'صيانة وإصلاح أعطال الهواتف',
    category: 'hardware',
    categoryLabel: 'الشبكة والصيانة',
    description:
      'فحص شامل وإصلاح دقيق لأعطال الهواتف الذكية بمعدات تشخيص متقدمة وقطع موثوقة تضمن كفاءة التشغيل.',
    scope: 'فحص الدوائر، الشحن، الطاقة، والأعطال اليومية',
    icon: 'wrench',
  },
];
