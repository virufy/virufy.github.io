import ReactGA from 'react-ga4';
import {
  ADS_CONVERSION_ID,
  ADS_CONVERSION_LABELS,
  CONVERSION_EVENTS,
  type ConversionKind,
} from '@/app/config/tracking';

let adsConfigured = false;

/** True only when the visitor accepted cookies and GA4 has loaded. */
export function hasAnalyticsConsent(): boolean {
  if (typeof window === 'undefined') return false;
  try {
    return (
      window.localStorage.getItem('CookieConsent') === 'accepted' &&
      ReactGA.isInitialized
    );
  } catch {
    return false;
  }
}

/**
 * Records a conversion (apply click or donate click) in GA4 and, when
 * configured, in Google Ads. Does nothing without cookie consent.
 */
export function trackConversion(
  kind: ConversionKind,
  params: Record<string, string | undefined> = {}
): void {
  if (!hasAnalyticsConsent()) return;

  const clean: Record<string, string> = {};
  Object.entries(params).forEach(([key, value]) => {
    if (value) clean[key] = value;
  });

  ReactGA.event(CONVERSION_EVENTS[kind], {
    ...clean,
    transport_type: 'beacon',
  });

  const label = ADS_CONVERSION_LABELS[kind];
  if (ADS_CONVERSION_ID && label) {
    if (!adsConfigured) {
      ReactGA.gtag('config', ADS_CONVERSION_ID, {
        allow_ad_personalization_signals: false,
      });
      adsConfigured = true;
    }
    ReactGA.gtag('event', 'conversion', {
      send_to: `${ADS_CONVERSION_ID}/${label}`,
      transport_type: 'beacon',
    });
  }
}
