export type AnnouncementCategory = 'all' | 'offer' | 'software' | 'news';

export interface AnnouncementItem {
  id: string;
  category: Exclude<AnnouncementCategory, 'all'>;
  badge: string;
  title: string;
  summary: string;
  highlights: string[];
  ctaLabel: string;
  actionType: 'whatsapp' | 'service' | 'contact';
  actionValue?: string;
  featured?: boolean;
  useFounderPoster?: boolean;
}

export const ANNOUNCEMENT_CATEGORIES: { id: AnnouncementCategory; label: string }[] = [
  { id: 'all', label: 'جميع الإعلانات' },
  { id: 'offer', label: 'عروض المركز' },
  { id: 'software', label: 'البرمجة والشبكة' },
  { id: 'news', label: 'تنويهات المركز' },
];

/**
 * لوحة الإعلانات والعروض المركزية لمركز الشرق للإكترونيات.
 * جميع النصوص هنا مستندة حصراً إلى بيانات المركز الرسمية والملصق المرفق دون اختراع أسعار أو مواعيد.
 */
export const ANNOUNCEMENTS: AnnouncementItem[] = [
  {
    id: 'featured-games-apps-topup',
    category: 'offer',
    badge: 'عرض خاص',
    title: 'شحن عملات لأشهر الألعاب والتطبيقات',
    summary:
      'نوفر في مركز الشرق للإكترونيات خدمة شحن عملات لأشهر الألعاب والتطبيقات بإشراف مباشر من المبرمج عبدالله الشرقي. تواصل معنا عبر واتساب للاستفسار عن التفاصيل والتوفر الحالي.',
    highlights: [
      'شحن عملات أشهر الألعاب الإلكترونية والتطبيقات',
      'متابعة وتنفيذ مباشر عبر المبرمج عبدالله الشرقي',
      'استفسار سريع ومباشر عبر واتساب المركز: 771941271',
    ],
    ctaLabel: 'استفسر عن العرض عبر واتساب',
    actionType: 'whatsapp',
    actionValue: 'الاستفسار عن عرض شحن عملات الألعاب والتطبيقات',
    featured: true,
    useFounderPoster: true,
  },
  {
    id: 'software-arabic-network-activation',
    category: 'software',
    badge: 'خدمات برمجية',
    title: 'برمجة، تعريب، فك شفرات، وتفعيل 3G & 4G',
    summary:
      'حلول متكاملة لجميع المشاكل البرمجية في الهواتف الذكية تشمل التعريب الاحترافي، ضبط إعدادات وتفعيل شبكات 3G و4G، وتفليش الأنظمة الرسمية ومعالجة مشاكل الإقلاع Bootloop.',
    highlights: [
      'تفعيل شبكات 3G و4G وحلول ضعف التغطية والاتصال',
      'تعريب الأنظمة ومعالجة الأخطاء البرمجية لمختلف الموديلات',
    ],
    ctaLabel: 'اطلب خدمة الشبكة والبرمجة',
    actionType: 'service',
    actionValue: 'حلول مشاكل الشبكة والاتصال',
  },
  {
    id: 'center-bajil-direct-support',
    category: 'news',
    badge: 'موقع المركز',
    title: 'استقبال الأجهزة والفحص المباشر في الحديدة – باجل',
    summary:
      'نسعد بخدمتكم في مقر مركز الشرق للإكترونيات في الحديدة – باجل – محطة الحاشدي جوار سلام، كما يمكنكم تجهيز طلب الخدمة مسبقاً من الموقع قبل زيارة المركز أو التواصل الهاتفي.',
    highlights: [
      'العنوان: الحديدة – باجل – محطة الحاشدي جوار سلام',
      'للاتصال المباشر: 730161681 · واتساب: 771941271',
    ],
    ctaLabel: 'جهّز طلب خدمتك الآن',
    actionType: 'contact',
  },
];
