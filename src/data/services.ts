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

export interface ServiceDetails {
  whenNeeded: string;
  preparation: string;
  legalNote?: string;
}

export interface ServiceItem {
  id: string;
  indexLabel: string;
  title: string;
  category: Exclude<ServiceCategory, 'all'>;
  categoryLabel: string;
  description: string;
  scope: string;
  icon: ServiceIconKey;
  details: ServiceDetails;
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
    details: {
      whenNeeded: 'عند تعطل ملفات النظام أو الحاجة لإعادة ضبط وتهيئة برمجية كاملة للهاتف.',
      preparation: 'يُفضل حفظ نسخة احتياطية من ملفاتك إن أمكن وإحضار رقم الطراز الدقيق للجهاز.',
    },
  },
  {
    id: 'frp-services',
    indexLabel: '02',
    title: 'خدمات FRP',
    category: 'security',
    categoryLabel: 'الحماية وفك القفل',
    description:
      'دعم فني لمعالجة مشكلات قفل الحماية بعد إعادة الضبط (FRP) للأجهزة المملوكة للعميل أو بتفويض رسمي، مع التوجيه أولاً لاستعادة الحساب عبر القنوات الرسمية للشركة المصنّعة.',
    scope: 'مقتصرة على مالك الجهاز أو المفوّض رسمياً مع أولوية الاستعادة الرسمية',
    icon: 'shield-check',
    details: {
      whenNeeded: 'بعد إعادة ضبط المصنع لهاتفك الشخصي وتعذّر الوصول إلى الحساب المرتبط بالجهاز.',
      preparation: 'احرص على محاولة استعادة الحساب عبر صفحات الاسترداد الرسمية (Google أو الشركة المصنّعة) وإحضار ما يثبت ملكية الجهاز.',
      legalNote: 'تُقدَّم الخدمة حصراً للأجهزة التي يملكها العميل أو لديه تفويض قانوني بشأنها.',
    },
  },
  {
    id: 'legal-screen-unlock',
    indexLabel: '03',
    title: 'فك قفل الشاشة وفق الصلاحيات القانونية',
    category: 'security',
    categoryLabel: 'الحماية وفك القفل',
    description:
      'مساعدة مالكي الأجهزة الشرعيين في استعادة الوصول عند نسيان رمز أو نقش القفل وفق الضوابط القانونية والتحقق من الملكية.',
    scope: 'التزام تام بضوابط التحقق والصلاحيات القانونية والخصوصية',
    icon: 'lock-open',
    details: {
      whenNeeded: 'عند نسيان كلمة المرور أو النقش الخاص بهاتفك الشخصي وتعذر فتحه بالطرق المعتادة.',
      preparation: 'يلزم إثبات ملكية الجهاز أو وجود تفويض صريح، مع العلم أن إعادة التهيئة قد تمسح البيانات حسب نوع الحماية.',
      legalNote: 'تُنفَّذ الخدمة فقط لمالك الجهاز أو المفوّض رسمياً، مع توجيه استعادة الحسابات المرتبطة للطرق الرسمية للشركات المصنّعة.',
    },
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
    details: {
      whenNeeded: 'عند تلف ملفات النظام، توقف التحديث في منتصفه، أو ظهور أخطاء متكررة في التشغيل.',
      preparation: 'التأكد من شحن البطارية قدر الإمكان وتحديد رقم الموديل بدقة لتفادي عدم التوافق.',
    },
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
    details: {
      whenNeeded: 'عند تعليق الواجهة، إغلاق التطبيقات تلقائياً، أو بطء ملحوظ بعد تحديث النظام.',
      preparation: 'وصف آخر تغيير أو تحديث حدث قبل ظهور المشكلة يسرّع عملية التشخيص.',
    },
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
    details: {
      whenNeeded: 'عند بقاء الهاتف عالقاً على شعار الشركة أو إعادة التشغيل المتكرر دون الدخول للنظام.',
      preparation: 'تجنب تكرار المحاولات العشوائية أو تفريغ البطارية بالكامل قبل فحص الجهاز.',
    },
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
    details: {
      whenNeeded: 'عند الحاجة لفحص حالة الإقلاع، تثبيت حزم رسمية، أو استخراج سجلات التشخيص التقنية.',
      preparation: 'تحديد الموديل وحالة وضع الاسترداد أو Fastboot عند التواصل مع المبرمج.',
    },
  },
  {
    id: 'samsung-services',
    indexLabel: '08',
    title: 'خدمات Samsung',
    category: 'brands',
    categoryLabel: 'خدمات الشركات',
    description:
      'برمجة وتحديث أجهزة سامسونج جالاكسي، تفليش الرومات الرسمية، معالجة مشكلات النظام والحماية وفق الملكية، وإصلاح ملفات التشغيل.',
    scope: 'سلاسل Galaxy S وA وNote وTab وFold',
    icon: 'smartphone',
    details: {
      whenNeeded: 'لأجهزة سامسونج التي تعاني من أعطال النظام أو التحديث أو الإقلاع أو الشبكة.',
      preparation: 'يفضل ذكر رقم الطراز (مثل SM-A546E) ومستوى الحماية إن أمكن، وتوجيه استعادة حساب Samsung عبر الموقع الرسمي.',
    },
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
    details: {
      whenNeeded: 'عند تعطل نظام HyperOS أو MIUI أو التوقف على وضع Recovery وFastboot.',
      preparation: 'توضيح إصدار الجهاز (عالمي أو إقليمي) واستخدام القنوات الرسمية لاستعادة حساب Mi عند الحاجة.',
    },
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
    details: {
      whenNeeded: 'عند بطء أو تعطل أنظمة ColorOS وFuntouch أو الحاجة لتفليش روم رسمي متوافق.',
      preparation: 'تحديد اسم الطراز الكامل ووصف المشكلة بدقة في نموذج الطلب.',
    },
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
    details: {
      whenNeeded: 'لإصلاح مشكلات HarmonyOS وEMUI والتحديثات وتوافق البرمجيات على أجهزة هواوي.',
      preparation: 'تحديد رقم الطراز وتوجيه استعادة Huawei ID عبر القنوات الرسمية للشركة المصنّعة.',
    },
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
    details: {
      whenNeeded: 'عند تعذر التحديث الهوائي (OTA) أو الرغبة بتثبيت أحدث إصدار رسمي مستقر.',
      preparation: 'توفير مساحة تخزين كافية وأخذ نسخة احتياطية من الملفات المهمة قبل الترقية.',
    },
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
    details: {
      whenNeeded: 'عند ظهور «لا توجد خدمة» أو انقطاع الشبكة أو تعطل الواي فاي والبلوتوث.',
      preparation: 'التأكد من سلامة شريحة الاتصال وتجربتها على جهاز آخر إن أمكن قبل الفحص.',
    },
  },
  {
    id: 'phone-maintenance',
    indexLabel: '14',
    title: 'صيانة وإصلاح أعطال الهواتف',
    category: 'hardware',
    categoryLabel: 'الشبكة والصيانة',
    description:
      'فحص شامل وإصلاح دقيق لأعطال الهواتف الذكية بمعدات تشخيص متقدمة للتأكد من كفاءة التشغيل.',
    scope: 'فحص الدوائر، الشحن، الطاقة، والأعطال اليومية',
    icon: 'wrench',
    details: {
      whenNeeded: 'عند أعطال الشحن أو الطاقة أو الشاشة أو توقف أحد مكونات الهاتف عن العمل.',
      preparation: 'توضيح ما إذا كان الجهاز تعرض لسقوط أو سوائل لمساعدة الفني في الفحص الدقيق.',
    },
  },
];
