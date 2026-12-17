import { skipIntroNow } from './introSkip';
import { togglePlaybackStats } from './playbackStats';
import { hasPlayer, isShowPlayPage, playNextEpisode } from '../core/videoPlayer';

function isTypingTarget(target: EventTarget | null): boolean {
  // The target can also be the document, which has neither property.
  const element = target as Partial<HTMLElement> | null;
  return (
    !!element &&
    (!!element.isContentEditable || /^(input|textarea|select)$/i.test(element.tagName || ''))
  );
}

// N next episode (shows only), S skip intro, D playback stats. JW Player already handles space,
// arrows, F, M, speed, PiP and its own next, so those are left alone.
function handleKeydown(event: KeyboardEvent): void {
  if (
    !hasPlayer() ||
    event.ctrlKey ||
    event.metaKey ||
    event.altKey ||
    isTypingTarget(event.target)
  ) {
    return;
  }

  let handled = false;
  switch (event.key) {
    case 'n':
    case 'N':
      handled = isShowPlayPage() && playNextEpisode();
      break;
    case 's':
    case 'S':
      handled = skipIntroNow();
      break;
    case 'd':
    case 'D':
      handled = togglePlaybackStats();
      break;
    default:
      break;
  }

  if (handled) {
    event.preventDefault();
    event.stopPropagation();
  }
}

export function installPlayerShortcuts(): void {
  document.addEventListener('keydown', handleKeydown, true);
}
