'use client';

import { type Locale } from '@/i18n-config';
import Link from 'next/link';
import { useState, useEffect, useRef } from 'react';
import { usei18n } from '@/app/i18n';
import ReactGA from 'react-ga4';
import { usePathname } from 'next/navigation';

const GA_ID = 'G-ZV5G86ZDRG';
const STORAGE_KEY = 'CookieConsent';
// Fired by the footer "Cookie settings" link to reopen the banner.
export const OPEN_COOKIE_SETTINGS_EVENT = 'virufy:open-cookie-settings';

type Consent = 'accepted' | 'rejected';

/** Remove Google Analytics cookies set earlier, when a visitor withdraws consent. */
const clearAnalyticsCookies = () => {
  const names = document.cookie
    .split(';')
    .map((c) => c.trim().split('=')[0])
    .filter((n) => n === '_ga' || n.startsWith('_ga_') || n === '_gid');
  const host = window.location.hostname;
  const parts = host.split('.');
  const domains = [host, `.${host}`];
  if (parts.length > 2) domains.push(`.${parts.slice(-2).join('.')}`);
  names.forEach((n) =>
    domains.forEach((d) => {
      document.cookie = `${n}=; expires=Thu, 01 Jan 1970 00:00:00 GMT; path=/; domain=${d}`;
    }),
  );
};

const CookieBanner = ({ lang }: { lang: Locale }) => {
  const pathname = usePathname();
  const t = usei18n(lang).cookieModal;
  const dir = lang === 'ar' ? 'rtl' : 'ltr';

  const [showBanner, setShowBanner] = useState(false);
  const [showManage, setShowManage] = useState(false);
  const [analyticsChoice, setAnalyticsChoice] = useState(false);
  const [hasConsent, setHasConsent] = useState(false);
  const [hasStoredChoice, setHasStoredChoice] = useState(false);
  const analyticsInitialized = useRef(false);
  const panelRef = useRef<HTMLDivElement>(null);
  const focusOnOpen = useRef(false);

  useEffect(() => {
    const stored = localStorage.getItem(STORAGE_KEY);
    const hasGpc =
      (navigator as Navigator & { globalPrivacyControl?: boolean })
        .globalPrivacyControl === true;

    if (stored === 'accepted' || stored === 'rejected') {
      setHasStoredChoice(true);
      setHasConsent(stored === 'accepted');
      setAnalyticsChoice(stored === 'accepted');
    } else if (hasGpc) {
      // Global Privacy Control is treated as a decline until the visitor
      // makes an explicit choice.
      localStorage.setItem(STORAGE_KEY, 'rejected');
      setHasStoredChoice(true);
    } else {
      setShowBanner(true);
    }
  }, []);

  // Footer "Cookie settings" link reopens the banner.
  useEffect(() => {
    const reopen = () => {
      focusOnOpen.current = true;
      setShowManage(false);
      setShowBanner(true);
    };
    window.addEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
    return () => window.removeEventListener(OPEN_COOKIE_SETTINGS_EVENT, reopen);
  }, []);

  useEffect(() => {
    if (showBanner && focusOnOpen.current) {
      focusOnOpen.current = false;
      panelRef.current?.focus();
    }
  }, [showBanner]);

  // Escape closes a reopened banner (only when a choice already exists).
  useEffect(() => {
    if (!showBanner || !hasStoredChoice) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowBanner(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showBanner, hasStoredChoice]);

  useEffect(() => {
    (window as unknown as Record<string, boolean>)[`ga-disable-${GA_ID}`] =
      !hasConsent;
    if (!hasConsent) return;

    if (!analyticsInitialized.current) {
      ReactGA.initialize(GA_ID, {
        gtagOptions: {
          allow_google_signals: false,
          allow_ad_personalization_signals: false,
          send_page_view: false,
        },
      });
      analyticsInitialized.current = true;
    }

    ReactGA.send({ hitType: 'pageview', page: pathname });
  }, [hasConsent, pathname]);

  const choose = (choice: Consent) => {
    localStorage.setItem(STORAGE_KEY, choice);
    if (choice === 'rejected') clearAnalyticsCookies();
    setAnalyticsChoice(choice === 'accepted');
    setHasConsent(choice === 'accepted');
    setHasStoredChoice(true);
    setShowManage(false);
    setShowBanner(false);
  };

  if (!showBanner) return null;

  // The three main choices share one style so none is visually favoured.
  const btn =
    'min-h-[44px] flex-1 rounded-xl border-2 border-white bg-white px-5 py-2 text-center font-semibold text-black transition hover:bg-gray-200 focus-visible:outline focus-visible:outline-4 focus-visible:outline-offset-2 focus-visible:outline-yellow-300 sm:flex-none';

  return (
    <div
      ref={panelRef}
      tabIndex={-1}
      role="dialog"
      aria-modal="false"
      aria-labelledby="cookie-banner-title"
      dir={dir}
      lang={lang}
      className="fixed bottom-0 left-0 right-0 z-50 max-h-[90vh] overflow-y-auto bg-gradient-to-r from-black to-[#4167AD] text-white shadow-lg outline-none"
    >
      <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-4">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="max-w-3xl text-start">
            <h2
              id="cookie-banner-title"
              className="mb-1 text-base font-bold md:text-lg"
            >
              {t.title}
            </h2>
            <p className="text-sm md:text-base">
              {t.text}{' '}
              <Link
                href={`/${lang}/cookie-policy`}
                className="underline underline-offset-2"
              >
                {t.policyLink}
              </Link>
            </p>
          </div>

          <div className="flex flex-wrap gap-3">
            <button className={btn} onClick={() => choose('accepted')}>
              {t.yes}
            </button>
            <button className={btn} onClick={() => choose('rejected')}>
              {t.no}
            </button>
            <button
              className={btn}
              aria-expanded={showManage}
              aria-controls="cookie-manage-panel"
              onClick={() => setShowManage((s) => !s)}
            >
              {t.manage}
            </button>
          </div>
        </div>

        {showManage && (
          <div
            id="cookie-manage-panel"
            className="flex flex-col gap-3 border-t border-white/30 pt-4 text-start"
          >
            <div>
              <div className="flex items-center justify-between gap-3">
                <h3 className="font-semibold">{t.necessaryTitle}</h3>
                <span className="text-sm">{t.alwaysOn}</span>
              </div>
              <p className="text-sm">{t.necessaryDesc}</p>
            </div>
            <div>
              <label
                htmlFor="cookie-analytics"
                className="flex cursor-pointer items-center justify-between gap-3"
              >
                <span className="font-semibold">{t.analyticsTitle}</span>
                <input
                  id="cookie-analytics"
                  type="checkbox"
                  className="h-6 w-6 shrink-0 accent-white"
                  checked={analyticsChoice}
                  onChange={(e) => setAnalyticsChoice(e.target.checked)}
                />
              </label>
              <p className="text-sm">{t.analyticsDesc}</p>
            </div>
            <div className="flex flex-wrap gap-3">
              <button
                className={btn}
                onClick={() => choose(analyticsChoice ? 'accepted' : 'rejected')}
              >
                {t.save}
              </button>
              {hasStoredChoice && (
                <button className={btn} onClick={() => setShowBanner(false)}>
                  {t.close}
                </button>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CookieBanner;
