import { HOTJAR_SITE_ID, HOTJAR_SNIPPET_VERSION } from '@/app/config/tracking';

type HotjarWindow = Window & {
  hj?: { (...args: unknown[]): void; q?: unknown[][] };
  _hjSettings?: { hjid: number; hjsv: number };
};

/**
 * Loads Hotjar once. Call it only after the visitor has accepted cookies
 * (see components/ModalCookie.tsx).
 */
export function loadHotjar(): void {
  const w = window as HotjarWindow;
  if (w.hj) return;

  const queue: unknown[][] = [];
  w.hj = Object.assign((...args: unknown[]) => void queue.push(args), {
    q: queue,
  });
  w._hjSettings = { hjid: HOTJAR_SITE_ID, hjsv: HOTJAR_SNIPPET_VERSION };

  const script = document.createElement('script');
  script.async = true;
  script.src = `https://static.hotjar.com/c/hotjar-${HOTJAR_SITE_ID}.js?sv=${HOTJAR_SNIPPET_VERSION}`;
  document.head.appendChild(script);
}
