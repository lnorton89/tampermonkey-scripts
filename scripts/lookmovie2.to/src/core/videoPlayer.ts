import { createVideoControls, findActiveVideo } from '@userscripts/core';

// The redesigned site uses JW Player: a <video class="jw-video"> inside .jwplayer, wrapped by
// .video-player. Overlays go on .video-player (the aspect-ratio box); the JW control bar carries the
// Fullscreen and Next buttons we click for actions JW owns.
export const PLAYER_CONTAINER_SELECTOR = '.video-player, .jwplayer';

export function getPlayerContainer(): HTMLElement | null {
  const video = getActiveVideo();
  return (
    (video?.closest('.video-player') as HTMLElement | null) ??
    (video?.closest('.jwplayer') as HTMLElement | null) ??
    document.querySelector<HTMLElement>(PLAYER_CONTAINER_SELECTOR)
  );
}

export function getActiveVideo(): HTMLVideoElement | null {
  return findActiveVideo(document.querySelector(PLAYER_CONTAINER_SELECTOR));
}

export function hasPlayer(): boolean {
  return !!document.querySelector(PLAYER_CONTAINER_SELECTOR) || !!getActiveVideo();
}

export function isPlayPage(): boolean {
  return /\/(?:shows|movies)\/play\//.test(location.pathname);
}

export function isShowPlayPage(): boolean {
  return location.pathname.startsWith('/shows/play/');
}

export function isMoviePlayPage(): boolean {
  return location.pathname.startsWith('/movies/play/');
}

// A play URL is `/shows/play/<slug>?s=<season>&e=<episode>`. Path plus query uniquely identifies the
// episode, so it is the "once per episode" key (replacing the old #S-E-id hash).
export function getEpisodeKey(): string {
  return location.pathname + location.search;
}

export function getEpisodeLabel(): string {
  const params = new URLSearchParams(location.search);
  const season = params.get('s');
  const episode = params.get('e');
  if (season && episode) {
    return `S${season} E${episode}`;
  }
  return '';
}

const controls = createVideoControls(getActiveVideo);

export function getActiveVideoControls(): typeof controls {
  return controls;
}

export const playActiveVideo = (): boolean => controls.play();
export const pauseActiveVideo = (): boolean => controls.pause();
export const toggleActiveVideoPlayback = (): boolean => controls.toggle();
export const seekActiveVideoBy = (seconds: number): boolean => controls.seekBy(seconds);
export const setActiveVideoMuted = (muted: boolean): boolean => controls.setMuted(muted);
export const setActiveVideoVolume = (percent: number): boolean => controls.setVolume(percent);

// Clicks a JW control-bar button by the start of its aria-label (e.g. "Fullscreen", "Next").
function clickPlayerButton(labelPrefix: string): boolean {
  const scope: ParentNode = getPlayerContainer() ?? document;
  const prefix = labelPrefix.toLowerCase();
  const button = Array.from(scope.querySelectorAll<HTMLElement>('button[aria-label]')).find(
    (element) => (element.getAttribute('aria-label') || '').toLowerCase().startsWith(prefix)
  );
  if (!button) {
    return false;
  }

  button.click();
  return true;
}

export function toggleActiveVideoFullscreen(): boolean {
  if (clickPlayerButton('fullscreen')) {
    return true;
  }

  const video = getActiveVideo();
  if (!video) {
    return false;
  }

  if (document.fullscreenElement) {
    void document.exitFullscreen().catch(() => undefined);
  } else {
    void (getPlayerContainer() ?? video).requestFullscreen().catch(() => undefined);
  }
  return true;
}

// JW owns the next-episode playlist, so the correct next episode is whatever its own Next button
// points at. Clicking it is more reliable than rebuilding the episode order ourselves.
export function playNextEpisode(): boolean {
  return clickPlayerButton('next');
}
