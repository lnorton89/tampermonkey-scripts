import {
  buildAction,
  createNtfyRemote,
  getControlTopic,
  getDisplayTopic,
  getPublishUrl,
  getServerUrl,
  getTopicConfigurationError,
  sendJsonRequest,
  type NtfyConfig,
  type NtfyStatus,
  type UnknownRecord,
} from '@userscripts/core';
import {
  NTFY_REMOTE_ACTIVE_TAB_KEY,
  NTFY_REMOTE_ACTIVE_TAB_TTL_MS,
  SCRIPT_ID,
} from '../config/constants';
import { appState } from '../core/state';
import { notifyUiChanged } from '../core/events';
import { getElementImageUrl, normalizeImageUrl, toText } from '../core/utils';
import {
  getActiveVideo,
  getEpisodeLabel,
  isShowPlayPage,
  pauseActiveVideo,
  playActiveVideo,
  playNextEpisode,
  seekActiveVideoBy,
  setActiveVideoMuted,
  setActiveVideoVolume,
  toggleActiveVideoFullscreen,
  toggleActiveVideoPlayback,
} from '../core/videoPlayer';

interface NotificationPayload {
  topic: string;
  title: string;
  message: string;
  tags: string[];
  priority: number;
  sequence_id: string;
  click: string;
  actions: UnknownRecord[];
}

function setStatus(status: NtfyStatus, message = ''): void {
  appState.ntfyRemoteStatus = status;
  appState.ntfyRemoteMessage = message;
  notifyUiChanged();
}

function getConfig(): NtfyConfig {
  const { settings } = appState;
  return {
    enabled: settings.ntfyRemoteEnabled,
    server: settings.ntfyServer,
    topic: settings.ntfyTopic,
    controlTopic: settings.ntfyControlTopic,
    secret: settings.ntfyCommandSecret,
  };
}

// Subscribing, reconnecting, tab ownership and command parsing are shared with other scripts.
const remote = createNtfyRemote({
  scriptId: SCRIPT_ID,
  siteName: 'LookMovie',
  tabClaimKey: NTFY_REMOTE_ACTIVE_TAB_KEY,
  tabClaimTtlMs: NTFY_REMOTE_ACTIVE_TAB_TTL_MS,
  getConfig,
  canClaim: () => !!getActiveVideo(),
  getTitle: () => getPlayerTitle(),
  handlers: {
    play: () => playActiveVideo(),
    pause: () => pauseActiveVideo(),
    toggle: () => toggleActiveVideoPlayback(),
    seekBy: (seconds) => seekActiveVideoBy(seconds),
    fullscreen: () => toggleActiveVideoFullscreen(),
    next: () => playNextEpisode(),
    setMuted: (muted) => setActiveVideoMuted(muted),
    setVolume: (percent) => setActiveVideoVolume(percent),
  },
  onStatus: setStatus,
  onCommandHandled: (command) => {
    publishPlayerNotification(command.command);
  },
});

export function isCurrentNtfyRemoteTab(): boolean {
  return remote.isCurrentTab();
}

export function claimNtfyRemoteTab(reason = 'activity'): boolean {
  return remote.claim(reason);
}

export function releaseNtfyRemoteTab(): void {
  remote.release();
}

function buildPlayerActions(config: NtfyConfig): UnknownRecord[] {
  const actions = [
    buildAction(config, 'Play/Pause', 'toggle'),
    buildAction(config, 'Fullscreen', 'fullscreen'),
  ];

  if (isShowPlayPage()) {
    actions.push(buildAction(config, 'Next', 'next'));
  } else {
    actions.push(buildAction(config, '+30s', 'seek 30'));
  }

  return actions;
}

function formatTitleWithYear(title: unknown): string {
  const normalizedTitle = toText(title || '')
    .replace(/\s+/g, ' ')
    .trim();
  if (!normalizedTitle) {
    return '';
  }

  if (/ \(\d{4}\)$/.test(normalizedTitle)) {
    return normalizedTitle;
  }

  const compactYearMatch = /^(.*?)(\d{4})$/.exec(normalizedTitle);
  const compactTitle = compactYearMatch?.[1]?.trim() ?? '';
  if (compactYearMatch && compactTitle) {
    return `${compactTitle} (${compactYearMatch[2] ?? ''})`;
  }

  return normalizedTitle;
}

function getPlayerTitle(): string {
  const heading = document.querySelector('h1')?.textContent?.trim();
  const title = heading || document.title || 'LookMovie';
  return formatTitleWithYear(title) || 'LookMovie';
}

function getPlayerPosterUrl(): string {
  const video = getActiveVideo();
  const ogImage = document.querySelector('meta[property="og:image"]')?.getAttribute('content');
  const posterNode = document.querySelector(
    ['.video-player img', 'img[src*="/images/p/"]', 'img[src*="lmscript"]', 'img[data-src]'].join(
      ', '
    )
  );

  return (
    normalizeImageUrl(video?.getAttribute('poster')) ||
    normalizeImageUrl(ogImage) ||
    getElementImageUrl(posterNode)
  );
}

function sendBinaryRequest(
  url: string,
  body: Blob,
  headers: Record<string, string>,
  method = 'POST'
): Promise<Response> {
  return fetch(url, {
    method,
    body,
    headers,
  }).then((response) => {
    if (!response.ok) {
      throw new Error(`ntfy request failed with HTTP ${response.status}`);
    }

    return response;
  });
}

function fetchPosterBlob(url: string): Promise<Blob | null> {
  if (!url) {
    return Promise.resolve(null);
  }

  return fetch(url, {
    credentials: 'omit',
    referrerPolicy: 'no-referrer',
  })
    .then((response) => {
      if (!response.ok) {
        throw new Error(`Poster request failed with HTTP ${response.status}`);
      }

      return response.blob();
    })
    .then((blob) => {
      if (!blob.size || blob.size > 15 * 1024 * 1024) {
        return null;
      }

      return blob;
    })
    .catch((error: unknown) => {
      console.warn(`[${SCRIPT_ID}] Could not fetch poster for ntfy attachment.`, error);
      return null;
    });
}

function buildNotificationHeaders(
  payload: NotificationPayload,
  filename: string,
  contentType: string
): Record<string, string> {
  const headers: Record<string, string> = {
    Title: payload.title,
    Message: payload.message,
    Priority: String(payload.priority),
    Tags: payload.tags.join(','),
    Click: payload.click,
    Actions: JSON.stringify(payload.actions),
    'X-Sequence-ID': payload.sequence_id,
  };

  if (filename) {
    headers.Filename = filename;
  }

  if (contentType) {
    headers['Content-Type'] = contentType;
  }

  Object.keys(headers).forEach((key) => {
    if (!headers[key]) {
      delete headers[key];
    }
  });

  return headers;
}

function sendPlayerNotificationPayload(
  config: NtfyConfig,
  displayTopic: string,
  payload: NotificationPayload,
  posterUrl: string
): Promise<unknown> {
  return fetchPosterBlob(posterUrl).then((posterBlob): Promise<unknown> => {
    if (posterBlob) {
      return sendBinaryRequest(
        getPublishUrl(config, displayTopic),
        posterBlob,
        buildNotificationHeaders(payload, 'lookmovie-poster.jpg', posterBlob.type || 'image/jpeg')
      );
    }

    // Publishing JSON to the server root lets the payload name its own topic.
    return sendJsonRequest(getServerUrl(config), payload);
  });
}

export function publishPlayerNotification(reason = 'update'): boolean {
  if (!appState.settings.ntfyRemoteEnabled) {
    return false;
  }

  if (!claimNtfyRemoteTab(reason)) {
    return false;
  }

  const config = getConfig();
  const displayTopic = getDisplayTopic(config);
  const controlTopic = getControlTopic(config);
  if (!displayTopic || !controlTopic || getTopicConfigurationError(config)) {
    return false;
  }

  const video = getActiveVideo();
  if (!video) {
    return false;
  }

  const isPaused = video.paused;
  const title = getPlayerTitle();
  const episodeLabel = getEpisodeLabel();
  const payload: NotificationPayload = {
    topic: displayTopic,
    title: isPaused ? 'Paused on LookMovie' : 'Playing on LookMovie',
    message: episodeLabel ? `${title} - ${episodeLabel}` : title,
    tags: ['tv'],
    priority: 3,
    sequence_id: `${SCRIPT_ID}-player`,
    click: location.href,
    actions: buildPlayerActions(config),
  };

  appState.ntfyLastNotificationAt = Date.now();

  sendPlayerNotificationPayload(config, displayTopic, payload, getPlayerPosterUrl())
    .then(() => {
      setStatus('connected', `Updated Android player notification (${reason}).`);
    })
    .catch((error: unknown) => {
      console.warn(`[${SCRIPT_ID}] Failed to publish ntfy player notification.`, error);
      setStatus('error', 'Could not publish Android player notification.');
    });

  return true;
}

export function stopNtfyRemote(): void {
  remote.stop();
}

export function startNtfyRemote(): boolean {
  return remote.start();
}

export function restartNtfyRemote(): boolean {
  return remote.restart();
}

// Publishes the current play/pause state when the player's video state changes.
export function watchPlayerForNtfy(): void {
  const bound = new WeakSet<HTMLVideoElement>();
  const bind = (): void => {
    const video = getActiveVideo();
    if (!video || bound.has(video)) {
      return;
    }

    bound.add(video);
    video.addEventListener('play', () => publishPlayerNotification('play'));
    video.addEventListener('pause', () => publishPlayerNotification('pause'));
  };

  bind();
  window.setInterval(bind, 2000);
}
