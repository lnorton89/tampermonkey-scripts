import { appState } from './state';
import { normalizeSettings, persistSettings } from './storage';
import { notifyUiChanged } from './events';
import { restartNtfyRemote } from '../features/ntfyRemote';
import { NTFY_REMOTE_RESTART_DEBOUNCE_MS, type Settings } from '../config/constants';

let ntfyRestartTimer = 0;

function scheduleNtfyRemoteRestart(): void {
  window.clearTimeout(ntfyRestartTimer);
  ntfyRestartTimer = window.setTimeout(() => {
    restartNtfyRemote();
  }, NTFY_REMOTE_RESTART_DEBOUNCE_MS);
}

export function saveSettings(nextSettings: Settings): void {
  const previous = appState.settings;
  appState.settings = normalizeSettings(nextSettings);
  persistSettings(appState.settings);
  notifyUiChanged();

  const next = appState.settings;
  if (
    previous.ntfyRemoteEnabled !== next.ntfyRemoteEnabled ||
    previous.ntfyServer !== next.ntfyServer ||
    previous.ntfyTopic !== next.ntfyTopic ||
    previous.ntfyControlTopic !== next.ntfyControlTopic ||
    previous.ntfyCommandSecret !== next.ntfyCommandSecret
  ) {
    scheduleNtfyRemoteRestart();
  }
}
