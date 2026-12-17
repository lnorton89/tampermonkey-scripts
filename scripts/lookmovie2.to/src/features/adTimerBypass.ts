import { ensureStyle } from '@userscripts/core';
import { AD_BYPASS_STYLE_ID, SCRIPT_ID } from '../config/constants';

// The redesigned site lays a full-screen interstitial iframe over the player on every play page
// (id `iframe-10s-page-*`, loaded from /christmas-10s/index.html) and gates the real stream behind a
// single `window.setTimeout(resolve, 10000)` in the page. The old `_preInitAdsTimestamp` global and the
// `.player-pre-init-ads` overlay are both gone, so the bypass now collapses that timer and removes the
// overlay instead.
const INTERSTITIAL_IFRAME_SELECTOR = 'iframe[id^="iframe-10s-page-"]';

// Only the ad gate is collapsed: the delay sits in a narrow band around 10s, so clamping just that band
// (see AD_GATE_MIN / AD_GATE_MAX below) leaves the app's other timers (HLS retries, UI debounces)
// untouched. The band is a little wider than the observed 10000ms in case the site nudges the duration.
//
// Runs in the page, not the Tampermonkey sandbox, so it must not reference anything outside itself.
// Type annotations are erased by the build, so the source still only references `window`.
function installPageAdTimerBypass(): void {
  const pageWindow = window as Window & { __lookmovie2EnhancerAdBypass?: boolean };
  if (pageWindow.__lookmovie2EnhancerAdBypass) {
    return;
  }
  pageWindow.__lookmovie2EnhancerAdBypass = true;

  const AD_GATE_MIN = 8000;
  const AD_GATE_MAX = 12000;
  const CLAMPED = 30;
  const isPlayPage = (): boolean => /\/(?:movies|shows)\/play\//.test(location.pathname);

  const originalSetTimeout = window.setTimeout.bind(window);
  // Mirror the native signature so the app's own calls keep working.
  const patchedSetTimeout = function (
    this: unknown,
    handler: TimerHandler,
    timeout?: number,
    ...args: unknown[]
  ): number {
    let delay = timeout;
    if (
      typeof timeout === 'number' &&
      timeout >= AD_GATE_MIN &&
      timeout <= AD_GATE_MAX &&
      isPlayPage()
    ) {
      delay = CLAMPED;
    }
    return originalSetTimeout(handler, delay, ...args);
  } as typeof window.setTimeout;

  window.setTimeout = patchedSetTimeout;
}

function injectPageScript(source: string): void {
  const script = document.createElement('script');
  script.textContent = source;
  // `document.head` is typed non-null but is null at document-start.
  ((document.head as HTMLHeadElement | null) ?? document.documentElement).appendChild(script);
  script.remove();
}

function ensureAdBypassStyle(): void {
  // Hide the legacy ad slots and the interstitial overlay before it can paint.
  ensureStyle(
    AD_BYPASS_STYLE_ID,
    `.ad-container { display: none !important; }\n${INTERSTITIAL_IFRAME_SELECTOR} { display: none !important; }`
  );
}

// Fallback for an interstitial that slips past the stylesheet (specificity, or a timing gap on
// client-side navigation): hide it inline rather than removing it, so the site's own height-sync and
// teardown postMessages still have their iframe to talk to.
function hideInterstitialOverlay(overlay: HTMLElement): void {
  if (overlay.style.display === 'none') {
    return;
  }

  overlay.style.setProperty('display', 'none', 'important');
  console.info(`[${SCRIPT_ID}] Hid ad interstitial overlay.`);
}

export function installAdTimerBypass(): void {
  try {
    injectPageScript(`(${installPageAdTimerBypass.toString()})();`);
  } catch (error) {
    console.warn(`[${SCRIPT_ID}] Failed to install ad timer bypass.`, error);
  }

  ensureAdBypassStyle();
}

export function watchAdCountdown(): void {
  const scan = (): void => {
    document
      .querySelectorAll<HTMLElement>(INTERSTITIAL_IFRAME_SELECTOR)
      .forEach(hideInterstitialOverlay);
  };

  scan();
  new MutationObserver((records) => {
    for (const record of records) {
      for (const node of record.addedNodes) {
        // The overlay is mounted inside a wrapper div, so the added node is usually an ancestor of the
        // iframe rather than the iframe itself: match either.
        if (
          node instanceof HTMLElement &&
          (node.matches(INTERSTITIAL_IFRAME_SELECTOR) ||
            node.querySelector(INTERSTITIAL_IFRAME_SELECTOR))
        ) {
          scan();
          return;
        }
      }
    }
  }).observe(document.documentElement, {
    childList: true,
    subtree: true,
  });
}
