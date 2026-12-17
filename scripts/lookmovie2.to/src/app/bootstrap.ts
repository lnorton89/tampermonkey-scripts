import { ROUTE_POLL_MS, UI_ROOT_ID } from '../config/constants';
import { appState } from '../core/state';
import { watchAdCountdown } from '../features/adTimerBypass';
import { installIntroSkip } from '../features/introSkip';
import { installPlayerShortcuts } from '../features/playerShortcuts';
import { startNtfyRemote, watchPlayerForNtfy } from '../features/ntfyRemote';
import { ensureUi } from '../features/panel';

function watchNavigation(): void {
  window.setInterval(() => {
    if (location.href === appState.lastKnownUrl) {
      return;
    }

    appState.lastKnownUrl = location.href;
    ensureUi();
  }, ROUTE_POLL_MS);
}

export function bootstrapDomFeatures(): void {
  if (appState.domBootstrapped) {
    return;
  }

  appState.domBootstrapped = true;
  watchAdCountdown();
  installPlayerShortcuts();
  installIntroSkip();
  startNtfyRemote();
  watchPlayerForNtfy();
  watchNavigation();

  const uiBootstrapper = window.setInterval(() => {
    appState.uiBootAttempts += 1;
    ensureUi();
    if (document.getElementById(UI_ROOT_ID) || appState.uiBootAttempts > 100) {
      window.clearInterval(uiBootstrapper);
    }
  }, 100);

  ensureUi();
}
