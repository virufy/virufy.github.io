/**
 * Conversion tracking settings for Google Analytics 4 and Google Ads
 * (Ad Grants account 230-757-0199).
 *
 * GA4 already loads only after the visitor clicks Accept in the cookie
 * banner (see components/ModalCookie.tsx). The events below reuse that
 * GA4 tag, so nothing here runs without consent.
 *
 * Two ways to count conversions in Google Ads, either is enough:
 * 1. Recommended: in GA4 mark `generate_lead` and `donate_click` as key
 *    events, then import them in Google Ads (Goals > Conversions > Import >
 *    Google Analytics 4). GA4 and Ads are already linked.
 * 2. Direct Ads tag: fill ADS_CONVERSION_ID ("AW-...") and the labels from
 *    Google Ads > Goals > Conversions > (action) > Tag setup > Use Google
 *    tag. Leave them empty to keep the direct Ads tag off.
 */

export const CONVERSION_EVENTS = {
  apply: 'generate_lead',
  donate: 'donate_click',
} as const;

export type ConversionKind = keyof typeof CONVERSION_EVENTS;

/** Google Ads conversion ID, for example 'AW-123456789'. Empty = off. */
export const ADS_CONVERSION_ID = '';

/** Google Ads conversion labels per action. Empty = off for that action. */
export const ADS_CONVERSION_LABELS: Record<ConversionKind, string> = {
  apply: '',
  donate: '',
};

/** Hotjar site ID and snippet version. Loaded only after cookie consent. */
export const HOTJAR_SITE_ID = 1878866;
export const HOTJAR_SNIPPET_VERSION = 6;
