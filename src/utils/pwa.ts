export type InstallEnvironment =
  | 'ios-safari'
  | 'ios-other'
  | 'android-chromium'
  | 'android-firefox'
  | 'desktop-chromium'
  | 'desktop-safari'
  | 'other';

export interface InstallGuide {
  title: string;
  subtitle: string;
  steps: string[];
  note: string;
}

export function detectInstallEnvironment(userAgent: string): InstallEnvironment {
  const ua = userAgent.toLowerCase();
  const isIOS = /iphone|ipad|ipod/.test(ua);
  const isAndroid = /android/.test(ua);
  const isFirefox = /firefox|fxios/.test(ua);
  const isEdge = /edg|edga|edgios/.test(ua);
  const isChrome = /chrome|crios/.test(ua) && !isEdge;
  const isSamsung = /samsungbrowser/.test(ua);
  const isSafari = /safari/.test(ua) && !isChrome && !isEdge && !isFirefox && !isSamsung;

  if (isIOS) {
    return isSafari ? 'ios-safari' : 'ios-other';
  }
  if (isAndroid) {
    if (isFirefox) return 'android-firefox';
    return 'android-chromium';
  }
  if (isSafari) {
    return 'desktop-safari';
  }
  if (isChrome || isEdge) {
    return 'desktop-chromium';
  }
  return 'other';
}

export function getInstallGuide(env: InstallEnvironment): InstallGuide {
  switch (env) {
    case 'ios-safari':
      return {
        title: 'تثبيت التطبيق على iPhone / iPad (Safari)',
        subtitle: 'متصفح Safari يتيح إضافة الموقع مباشرة إلى الشاشة الرئيسية:',
        steps: [
          'اضغط على زر المشاركة (مربع يخرج منه سهم للأعلى) في شريط Safari السفلي.',
          'مرّر القائمة للأسفل واختر «إضافة إلى الشاشة الرئيسية» (Add to Home Screen).',
          'اضغط على «إضافة» في الزاوية العلوية ليظهر أيقونة مركز الشرق كتطبيق مستقل.',
        ],
        note: 'بعد فتح التطبيق من الشاشة الرئيسية سيتعرف الموقع تلقائياً على حالة التثبيت.',
      };
    case 'ios-other':
      return {
        title: 'تثبيت التطبيق على أجهزة Apple',
        subtitle: 'للحصول على أفضل تجربة تثبيت على iOS:',
        steps: [
          'افتح رابط موقع مركز الشرق باستخدام متصفح Safari الرسمي.',
          'اضغط على زر المشاركة في شريط الأدوات السفلي.',
          'اختر «إضافة إلى الشاشة الرئيسية» ثم اضغط «إضافة».',
        ],
        note: 'بعض المتصفحات البديلة على iOS تقيد التثبيت المباشر؛ استخدام Safari هو الطريقة المدعومة رسمياً.',
      };
    case 'android-firefox':
      return {
        title: 'تثبيت التطبيق على Android (Firefox)',
        subtitle: 'يمكنك تثبيت الموقع من قائمة متصفح Firefox:',
        steps: [
          'اضغط على قائمة النقاط الثلاث (⋮) في شريط المتصفح.',
          'اختر «تثبيت» (Install) أو «إضافة إلى الشاشة الرئيسية».',
          'أكّد الإضافة ليظهر تطبيق مركز الشرق بين تطبيقاتك.',
        ],
        note: 'قد يتطلب الأمر تصفح الموقع عبر رابط HTTPS مباشر وليس داخل نافذة معاينة مدمجة.',
      };
    case 'android-chromium':
      return {
        title: 'تثبيت التطبيق على Android',
        subtitle: 'إذا لم تظهر نافذة التثبيت التلقائي في متصفحك الحالي:',
        steps: [
          'افتح قائمة المتصفح (⋮) في الزاوية العلوية.',
          'اختر «تثبيت التطبيق» (Install app) أو «إضافة إلى الشاشة الرئيسية».',
          'اضغط «تثبيت» للتأكيد وانتظر ظهور أيقونة مركز الشرق على شاشتك.',
        ],
        note: 'قد لا يطلق المتصفح نافذة التثبيت الفوري إذا كان الموقع مفتوحاً داخل إطار معاينة أو وضع التصفح المتخفي.',
      };
    case 'desktop-safari':
      return {
        title: 'تثبيت التطبيق على Mac (Safari)',
        subtitle: 'في متصفح Safari على macOS:',
        steps: [
          'من شريط القوائم العلوي اختر «ملف» (File) ثم «إضافة إلى Dock» (Add to Dock).',
          'أو اضغط على زر المشاركة في شريط العنوان واختر «إضافة إلى Dock».',
          'اضغط «إضافة» لفتح مركز الشرق كنافذة تطبيق مستقلة.',
        ],
        note: 'تتوفر ميزة الإضافة إلى Dock في إصدارات Safari الحديثة على macOS.',
      };
    case 'desktop-chromium':
      return {
        title: 'تثبيت التطبيق على الحاسوب (Chrome / Edge)',
        subtitle: 'عند عدم توفر نافذة التثبيت الفوري من الزر:',
        steps: [
          'ابحث عن أيقونة التثبيت داخل شريط العنوان في المتصفح (أيقونة الشاشة مع سهم).',
          'أو افتح قائمة المتصفح (⋮) ثم اختر «تثبيت مركز الشرق» أو «التطبيقات ← تثبيت هذا الموقع كتطبيق».',
          'أكّد التثبيت لإنشاء اختصار مستقل للمركز على جهازك.',
        ],
        note: 'ملاحظة: التثبيت المباشر لا يعمل داخل إطارات المعاينة المدمجة أو وضع التصفح الخفي؛ افتح الرابط مباشرة في تبويب مستقل.',
      };
    default:
      return {
        title: 'إرشادات تثبيت تطبيق الويب (PWA)',
        subtitle: 'متصفحك الحالي لا يدعم نافذة التثبيت البرمجية المباشرة:',
        steps: [
          'افتح قائمة إعدادات المتصفح وابحث عن خيار «تثبيت التطبيق» أو «إضافة إلى الشاشة الرئيسية».',
          'لأفضل دعم للتثبيت المباشر يُنصح باستخدام Chrome أو Edge أو Safari في نافذة عادية (غير متخفية).',
        ],
        note: 'يمكنك حفظ رابط الموقع أو مشاركته مع نفسك لفتحه لاحقاً بسهولة.',
      };
  }
}

export function isRunningStandalone(): boolean {
  if (typeof window === 'undefined') return false;
  const mediaStandalone =
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(display-mode: standalone)').matches;
  const navStandalone =
    (window.navigator as unknown as { standalone?: boolean }).standalone === true;
  return mediaStandalone || navStandalone;
}
