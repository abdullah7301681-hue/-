import { useEffect, useState } from 'react';
import {
  CheckCircle2,
  Download,
  Info,
  Share2,
  Smartphone,
  X,
} from 'lucide-react';
import { CENTER_INFO } from '../data/centerInfo';
import {
  detectInstallEnvironment,
  getInstallGuide,
  isRunningStandalone,
} from '../utils/pwa';

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: 'accepted' | 'dismissed'; platform: string }>;
}

interface StatusNotice {
  type: 'success' | 'info' | 'error';
  message: string;
}

export function FloatingUtilities() {
  const [deferredPrompt, setDeferredPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [isInstalled, setIsInstalled] = useState<boolean>(() => isRunningStandalone());
  const [showGuideModal, setShowGuideModal] = useState(false);
  const [notice, setNotice] = useState<StatusNotice | null>(null);
  const [hideForMobileInput, setHideForMobileInput] = useState(false);
  const [isPromptBusy, setIsPromptBusy] = useState(false);

  const installGuide = getInstallGuide(
    detectInstallEnvironment(typeof navigator !== 'undefined' ? navigator.userAgent : '')
  );

  const showTimedNotice = (nextNotice: StatusNotice) => {
    setNotice(nextNotice);
  };

  useEffect(() => {
    if (!notice) return;
    const timer = window.setTimeout(() => setNotice(null), 4200);
    return () => window.clearTimeout(timer);
  }, [notice]);

  useEffect(() => {
    const standaloneMedia = window.matchMedia?.('(display-mode: standalone)');

    const syncStandaloneState = () => {
      if (isRunningStandalone()) {
        setIsInstalled(true);
        setDeferredPrompt(null);
      }
    };

    const handleBeforeInstallPrompt = (event: Event) => {
      event.preventDefault();
      setDeferredPrompt(event as BeforeInstallPromptEvent);
    };

    const handleAppInstalled = () => {
      setIsInstalled(true);
      setDeferredPrompt(null);
      setShowGuideModal(false);
      showTimedNotice({
        type: 'success',
        message: 'تم تثبيت تطبيق مركز الشرق على جهازك بنجاح.',
      });
    };

    syncStandaloneState();
    window.addEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
    window.addEventListener('appinstalled', handleAppInstalled);
    standaloneMedia?.addEventListener?.('change', syncStandaloneState);

    return () => {
      window.removeEventListener('beforeinstallprompt', handleBeforeInstallPrompt);
      window.removeEventListener('appinstalled', handleAppInstalled);
      standaloneMedia?.removeEventListener?.('change', syncStandaloneState);
    };
  }, []);

  // Hide fixed controls while typing in inputs on small screens so virtual keyboard is never obstructed
  useEffect(() => {
    const isEditable = (target: EventTarget | null) => {
      if (!(target instanceof HTMLElement)) return false;
      const tag = target.tagName.toLowerCase();
      return tag === 'input' || tag === 'textarea' || tag === 'select';
    };

    const handleFocusIn = (event: FocusEvent) => {
      if (window.innerWidth < 768 && isEditable(event.target)) {
        setHideForMobileInput(true);
      }
    };

    const handleFocusOut = () => {
      setHideForMobileInput(false);
    };

    document.addEventListener('focusin', handleFocusIn);
    document.addEventListener('focusout', handleFocusOut);
    return () => {
      document.removeEventListener('focusin', handleFocusIn);
      document.removeEventListener('focusout', handleFocusOut);
    };
  }, []);

  // Close install instructions modal on Escape
  useEffect(() => {
    if (!showGuideModal) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setShowGuideModal(false);
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [showGuideModal]);

  const handleInstallClick = async () => {
    if (isPromptBusy) return;

    if (isInstalled) {
      showTimedNotice({
        type: 'info',
        message: 'تطبيق مركز الشرق مثبّت بالفعل على جهازك.',
      });
      return;
    }

    if (deferredPrompt) {
      try {
        setIsPromptBusy(true);
        await deferredPrompt.prompt();
        const choice = await deferredPrompt.userChoice;
        if (choice.outcome === 'accepted') {
          setIsInstalled(true);
          setDeferredPrompt(null);
          showTimedNotice({
            type: 'success',
            message: 'تم قبول تثبيت تطبيق مركز الشرق بنجاح.',
          });
        } else {
          showTimedNotice({
            type: 'info',
            message: 'تم إلغاء التثبيت. يمكنك الضغط على الزر مجدداً في أي وقت.',
          });
        }
      } catch {
        setShowGuideModal(true);
      } finally {
        setIsPromptBusy(false);
      }
      return;
    }

    setShowGuideModal(true);
  };

  const copyShareUrlFallback = async (url: string) => {
    try {
      if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
        await navigator.clipboard.writeText(url);
        showTimedNotice({
          type: 'success',
          message: 'تم نسخ رابط موقع مركز الشرق بنجاح.',
        });
        return;
      }
      throw new Error('Clipboard API unavailable');
    } catch {
      try {
        const temp = document.createElement('textarea');
        temp.value = url;
        temp.setAttribute('readonly', '');
        temp.style.position = 'fixed';
        temp.style.opacity = '0';
        document.body.appendChild(temp);
        temp.select();
        const copied = document.execCommand('copy');
        document.body.removeChild(temp);
        if (copied) {
          showTimedNotice({
            type: 'success',
            message: 'تم نسخ رابط موقع مركز الشرق بنجاح.',
          });
        } else {
          throw new Error('execCommand failed');
        }
      } catch {
        showTimedNotice({
          type: 'error',
          message: 'تعذّر نسخ الرابط تلقائياً. يمكنك نسخ الرابط من شريط العنوان في المتصفح.',
        });
      }
    }
  };

  const handleShareClick = async () => {
    const shareUrl = window.location.href;
    const shareData = {
      title: CENTER_INFO.fullName,
      text: `${CENTER_INFO.heroHeadline} – ${CENTER_INFO.location}`,
      url: shareUrl,
    };

    if (typeof navigator !== 'undefined' && typeof navigator.share === 'function') {
      try {
        await navigator.share(shareData);
        showTimedNotice({
          type: 'success',
          message: 'تمت مشاركة رابط مركز الشرق بنجاح.',
        });
        return;
      } catch (err) {
        if (err instanceof DOMException && err.name === 'AbortError') {
          return;
        }
      }
    }

    await copyShareUrlFallback(shareUrl);
  };

  return (
    <>
      {/* Accessible Status Toast above Floating Bar */}
      {notice && (
        <div
          role="status"
          aria-live="polite"
          data-testid="floating-status-toast"
          className="fixed left-3 sm:left-5 z-50 max-w-[min(340px,calc(100vw-1.5rem))] rounded-xl border border-[var(--border-accent)] bg-[var(--bg-surface)] px-4 py-3 text-xs sm:text-sm font-medium text-[var(--text-primary)] shadow-2xl"
          style={{ bottom: 'calc(4.75rem + env(safe-area-inset-bottom, 0px))' }}
        >
          <div className="flex items-start justify-between gap-3">
            <span className="flex items-start gap-2">
              {notice.type === 'success' ? (
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--status-success)]"
                  aria-hidden="true"
                />
              ) : (
                <Info
                  className="mt-0.5 h-4 w-4 shrink-0 text-[var(--accent-text)]"
                  aria-hidden="true"
                />
              )}
              <span>{notice.message}</span>
            </span>
            <button
              type="button"
              onClick={() => setNotice(null)}
              aria-label="إغلاق الإشعار"
              className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-[var(--text-muted)] hover:text-[var(--text-primary)] cursor-pointer"
            >
              <X className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>
        </div>
      )}

      {/* Fixed Compact Install & Share Utility Bar (Safe-Area Aware) */}
      {!hideForMobileInput && (
        <aside
          aria-label="أدوات التثبيت والمشاركة السريعة"
          data-testid="floating-utility-bar"
          className="fixed left-3 sm:left-5 z-40 flex items-center gap-2 rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-surface)] p-1.5 shadow-xl"
          style={{ bottom: 'calc(0.85rem + env(safe-area-inset-bottom, 0px))' }}
        >
          <button
            type="button"
            onClick={handleInstallClick}
            disabled={isPromptBusy}
            aria-label={
              isInstalled
                ? 'التطبيق مثبّت بالفعل على جهازك'
                : 'تثبيت موقع مركز الشرق كتطبيق على جهازك'
            }
            data-testid="pwa-install-button"
            className={`inline-flex min-h-[42px] items-center gap-2 rounded-xl px-3.5 py-2 text-xs sm:text-sm font-bold transition-colors duration-150 whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)] ${
              isInstalled
                ? 'bg-[var(--status-success-bg)] text-[var(--status-success)]'
                : 'bg-[var(--accent-primary)] text-[var(--accent-on-primary)] hover:bg-[var(--accent-primary-hover)]'
            }`}
          >
            {isInstalled ? (
              <>
                <CheckCircle2 className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>التطبيق مثبّت</span>
              </>
            ) : (
              <>
                <Download className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>تثبيت التطبيق</span>
              </>
            )}
          </button>

          <button
            type="button"
            onClick={handleShareClick}
            aria-label="مشاركة رابط موقع مركز الشرق"
            data-testid="share-site-button"
            className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[var(--border-subtle)] bg-[var(--btn-secondary-bg)] px-3.5 py-2 text-xs sm:text-sm font-semibold text-[var(--text-primary)] transition-colors duration-150 hover:border-[var(--border-strong)] hover:bg-[var(--btn-secondary-hover)] whitespace-nowrap cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]"
          >
            <Share2 className="h-4 w-4 shrink-0 text-[var(--accent-text)]" aria-hidden="true" />
            <span>مشاركة</span>
          </button>
        </aside>
      )}

      {/* Fallback Tailored Installation Guide Modal */}
      {showGuideModal && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="pwa-guide-title"
          data-testid="pwa-install-guide-modal"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-4 backdrop-blur-xs"
          onClick={(e) => {
            if (e.target === e.currentTarget) setShowGuideModal(false);
          }}
        >
          <div className="w-full max-w-md rounded-2xl border border-[var(--border-accent)] bg-[var(--bg-surface)] p-6 shadow-2xl">
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border-subtle)] pb-4">
              <div className="flex items-center gap-2.5">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[var(--accent-soft-bg)] text-[var(--accent-text)]">
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3
                  id="pwa-guide-title"
                  className="text-base sm:text-lg font-extrabold text-[var(--text-primary)]"
                >
                  {installGuide.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                aria-label="إغلاق إرشادات التثبيت"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:text-[var(--text-primary)] cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[var(--accent-ring)]"
              >
                <X className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            <p className="mt-4 text-sm font-medium text-[var(--text-secondary)]">
              {installGuide.subtitle}
            </p>

            <ol className="mt-4 space-y-3 text-sm leading-relaxed text-[var(--text-primary)]">
              {installGuide.steps.map((step, index) => (
                <li key={step} className="flex items-start gap-2.5">
                  <span className="font-mono tabular-nums font-bold text-[var(--accent-text)]">
                    {index + 1}.
                  </span>
                  <span>{step}</span>
                </li>
              ))}
            </ol>

            <p className="mt-4 rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-input)] p-3 text-xs leading-relaxed text-[var(--text-muted)]">
              {installGuide.note}
            </p>

            <div className="mt-5 flex justify-end">
              <button
                type="button"
                onClick={() => setShowGuideModal(false)}
                className="inline-flex min-h-[42px] items-center justify-center rounded-xl bg-[var(--accent-primary)] px-5 py-2 text-sm font-bold text-[var(--accent-on-primary)] transition-colors hover:bg-[var(--accent-primary-hover)] cursor-pointer"
              >
                حسناً، فهمت
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
