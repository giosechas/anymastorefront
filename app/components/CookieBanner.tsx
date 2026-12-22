import {useEffect, useRef, useState} from 'react';
import {Link, useLocation} from 'react-router';
import {useT} from '~/lib/i18n';

const STORAGE_KEY = 'anyma-cookie-consent';
const META_PIXEL_ID = '1678919793761528';
const GA4_ID = 'G-J46BQEYZZ0';
const CONSENT_MAX_AGE_MS = 180 * 24 * 60 * 60 * 1000; // 6 months

/** Lets the footer reopen the banner, as the cookie policy promises. */
export const COOKIE_PREFERENCES_EVENT = 'anyma:cookie-preferences';

export function openCookiePreferences() {
  if (typeof window !== 'undefined') {
    window.dispatchEvent(new Event(COOKIE_PREFERENCES_EVENT));
  }
}

interface ConsentPrefs {
  analytics: boolean;
  marketing: boolean;
  ts: number;
}

declare global {
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  var fbq: any;
  var _fbq: typeof fbq | undefined;
  var gtag: (...args: unknown[]) => void;
  var dataLayer: unknown[];
}

function readConsent(): ConsentPrefs | null {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return null;

    // Legacy values from the old banner
    if (raw === 'accepted') return {analytics: true, marketing: true, ts: 0};
    if (raw === 'rejected') return {analytics: false, marketing: false, ts: 0};

    const parsed = JSON.parse(raw) as ConsentPrefs;
    if (typeof parsed.analytics !== 'boolean') return null;
    return parsed;
  } catch {
    return null;
  }
}

function isConsentExpired(prefs: ConsentPrefs): boolean {
  if (prefs.ts === 0) return true; // legacy value — re-ask
  return Date.now() - prefs.ts > CONSENT_MAX_AGE_MS;
}

function writeConsent(prefs: ConsentPrefs) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(prefs));
  } catch {}
}

function loadMetaPixel() {
  if (typeof window === 'undefined') return;
  if (document.getElementById('fb-pixel-script')) return;

  const n = (window.fbq = function (...args: unknown[]) {
    if (n.callMethod) {
      (n.callMethod as (...a: unknown[]) => void)(...args);
    } else {
      (n.queue as unknown[]).push(args);
    }
  } as typeof fbq);
  if (!window._fbq) window._fbq = n;
  n.push = n;
  n.loaded = true;
  n.version = '2.0';
  n.queue = [];

  const script = document.createElement('script');
  script.id = 'fb-pixel-script';
  script.async = true;
  script.src = `https://connect.facebook.net/en_US/fbevents.js`;
  document.head.appendChild(script);

  fbq('init', META_PIXEL_ID);
  fbq('track', 'PageView');
}

function loadGA4() {
  if (typeof window === 'undefined') return;
  if (document.getElementById('ga4-script')) return;

  const script = document.createElement('script');
  script.id = 'ga4-script';
  script.async = true;
  script.src = `https://www.googletagmanager.com/gtag/js?id=${GA4_ID}`;
  document.head.appendChild(script);

  window.dataLayer = window.dataLayer || [];
  window.gtag = function (...args: unknown[]) {
    window.dataLayer.push(args);
  };
  gtag('js', new Date());
  gtag('config', GA4_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false,
  });
}

function trackMetaPageView(_url: string) {
  if (typeof fbq === 'function') {
    fbq('track', 'PageView');
  }
}

function trackGA4PageView(url: string) {
  if (typeof gtag === 'function') {
    gtag('event', 'page_view', {page_location: url});
  }
}

export function useTrackingConsent() {
  try {
    if (typeof window === 'undefined') return null;
    const prefs = readConsent();
    if (!prefs) return null;
    if (prefs.analytics && prefs.marketing) return 'accepted' as const;
    if (!prefs.analytics && !prefs.marketing) return 'rejected' as const;
    return 'partial' as const;
  } catch {
    return null;
  }
}

export function trackMetaViewContent(params: {
  content_name: string;
  content_ids: string[];
  content_type: string;
}) {
  if (typeof fbq === 'function') {
    fbq('track', 'ViewContent', params);
  }
}

export function trackMetaPreorder(params: {
  content_name: string;
  num_items: number;
}) {
  if (typeof fbq === 'function') {
    fbq('trackCustom', 'PreorderRequested', params);
  }
}

function deleteCookiesByPrefix(prefix: string) {
  document.cookie.split(';').forEach((c) => {
    const name = c.split('=')[0].trim();
    if (name.startsWith(prefix)) {
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${window.location.hostname}`;
      document.cookie = `${name}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/`;
    }
  });
}

function revokeMarketing() {
  deleteCookiesByPrefix('_fbp');
  deleteCookiesByPrefix('_fbc');
  const fbScript = document.getElementById('fb-pixel-script');
  if (fbScript) fbScript.remove();
  delete (window as any).fbq;
  delete (window as any)._fbq;
}

function revokeAnalytics() {
  deleteCookiesByPrefix('_ga');
  const gaScript = document.getElementById('ga4-script');
  if (gaScript) gaScript.remove();
  delete (window as any).gtag;
  window.dataLayer = [];
}

function applyConsent(prefs: ConsentPrefs) {
  try {
    (window as any).Shopify?.customerPrivacy?.setTrackingConsent(
      {
        analytics: prefs.analytics,
        marketing: prefs.marketing,
        preferences: false,
        sale_of_data: false,
      },
      () => {},
    );
  } catch {}

  if (prefs.analytics) loadGA4();
  else revokeAnalytics();

  if (prefs.marketing) loadMetaPixel();
  else revokeMarketing();
}

export function CookieBanner() {
  const [visible, setVisible] = useState(false);
  const [showPanel, setShowPanel] = useState(false);
  const [analyticsOn, setAnalyticsOn] = useState(false);
  const [marketingOn, setMarketingOn] = useState(false);
  const t = useT();
  const location = useLocation();

  useEffect(() => {
    const prefs = readConsent();
    if (!prefs || isConsentExpired(prefs)) {
      setVisible(true);
    } else {
      applyConsent(prefs);
    }
  }, []);

  useEffect(() => {
    function reopen() {
      const prefs = readConsent();
      if (prefs) {
        setAnalyticsOn(prefs.analytics);
        setMarketingOn(prefs.marketing);
      }
      setShowPanel(true);
      setVisible(true);
    }
    window.addEventListener(COOKIE_PREFERENCES_EVENT, reopen);
    return () => window.removeEventListener(COOKIE_PREFERENCES_EVENT, reopen);
  }, []);

  const isFirstRender = useRef(true);
  useEffect(() => {
    if (isFirstRender.current) {
      isFirstRender.current = false;
      return;
    }
    const prefs = readConsent();
    if (!prefs) return;
    const url = window.location.href;
    if (prefs.analytics) trackGA4PageView(url);
    if (prefs.marketing) trackMetaPageView(url);
  }, [location.pathname]);

  function choose(prefs: ConsentPrefs) {
    writeConsent(prefs);
    applyConsent(prefs);
    setVisible(false);
    setShowPanel(false);
  }

  if (!visible) return null;

  const btnClass =
    'border border-nero/40 px-5 py-2.5 text-xs uppercase tracking-[0.15em] text-nero/80 transition-colors hover:border-nero hover:text-nero';

  return (
    <div
      role="dialog"
      aria-label={t('cookies.ariaLabel')}
      className="fixed inset-x-0 bottom-0 z-[70] border-t border-nero/10 bg-paper p-5 shadow-[0_-4px_24px_rgba(0,0,0,0.08)] sm:p-6"
    >
      <div className="mx-auto max-w-5xl">
        <p className="max-w-2xl text-xs leading-relaxed text-nero/70">
          {t('cookies.body')}{' '}
          <Link to="/legale/privacy-policy" className="underline hover:text-gold">
            {t('cookies.privacyPolicy')}
          </Link>{' '}
          {t('cookies.bodyEnd')}
        </p>

        {showPanel && (
          <div className="mt-4 space-y-3 border-t border-nero/10 pt-4">
            <p className="text-[11px] text-nero/50">{t('cookies.technicalNote')}</p>

            <label className="flex items-center gap-3 text-xs text-nero/80">
              <input
                type="checkbox"
                checked={analyticsOn}
                onChange={(e) => setAnalyticsOn(e.target.checked)}
                className="accent-nero"
              />
              {t('cookies.analytics')}
              <span className="text-[10px] text-nero/40">Google Analytics</span>
            </label>

            <label className="flex items-center gap-3 text-xs text-nero/80">
              <input
                type="checkbox"
                checked={marketingOn}
                onChange={(e) => setMarketingOn(e.target.checked)}
                className="accent-nero"
              />
              {t('cookies.marketing')}
              <span className="text-[10px] text-nero/40">Meta Pixel</span>
            </label>
          </div>
        )}

        <div className="mt-4 flex flex-wrap gap-2">
          {showPanel ? (
            <button
              type="button"
              onClick={() =>
                choose({analytics: analyticsOn, marketing: marketingOn, ts: Date.now()})
              }
              className={btnClass}
            >
              {t('cookies.saveChoices')}
            </button>
          ) : (
            <>
              <button
                type="button"
                onClick={() => choose({analytics: false, marketing: false, ts: Date.now()})}
                className={btnClass}
              >
                {t('cookies.reject')}
              </button>
              <button
                type="button"
                onClick={() => setShowPanel(true)}
                className={btnClass}
              >
                {t('cookies.customize')}
              </button>
              <button
                type="button"
                onClick={() => choose({analytics: true, marketing: true, ts: Date.now()})}
                className={btnClass}
              >
                {t('cookies.acceptAll')}
              </button>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
