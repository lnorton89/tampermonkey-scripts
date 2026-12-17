import {
  asBoolean,
  asTrimmedString,
  createSettingsStore,
  readStore,
  writeStore,
  type UnknownRecord,
} from '@userscripts/core';
import {
  DEFAULT_SETTINGS,
  INTRO_TIMES_KEY,
  SCRIPT_ID,
  STORAGE_KEY,
  type Settings,
} from '../config/constants';

function isObjectLike(value: unknown): value is UnknownRecord {
  return typeof value === 'object' && value !== null;
}

export interface IntroTime {
  start?: number;
  end?: number;
  creditsFromEnd?: number;
  updatedAt: number;
}

export type IntroTimes = Record<string, IntroTime>;

const settingsStore = createSettingsStore<Settings>({
  scriptId: SCRIPT_ID,
  storageKey: STORAGE_KEY,
  defaults: DEFAULT_SETTINGS,
  normalize: (settings) => ({
    autoSkipIntro: asBoolean(settings.autoSkipIntro, DEFAULT_SETTINGS.autoSkipIntro),
    autoSkipCredits: asBoolean(settings.autoSkipCredits, DEFAULT_SETTINGS.autoSkipCredits),
    ntfyRemoteEnabled: asBoolean(settings.ntfyRemoteEnabled, DEFAULT_SETTINGS.ntfyRemoteEnabled),
    // The default has no trailing slash, so stripping is only meaningful for a saved value.
    ntfyServer: asTrimmedString(settings.ntfyServer, DEFAULT_SETTINGS.ntfyServer).replace(
      /\/+$/,
      ''
    ),
    ntfyTopic: asTrimmedString(settings.ntfyTopic, DEFAULT_SETTINGS.ntfyTopic),
    ntfyControlTopic: asTrimmedString(settings.ntfyControlTopic, DEFAULT_SETTINGS.ntfyControlTopic),
    ntfyCommandSecret: asTrimmedString(
      settings.ntfyCommandSecret,
      DEFAULT_SETTINGS.ntfyCommandSecret
    ),
  }),
});

export function normalizeSettings(settings: unknown): Settings {
  return settingsStore.normalize(settings);
}

export function loadSettings(): Settings {
  return settingsStore.load();
}

export function persistSettings(settings: Settings): void {
  settingsStore.persist(settings);
}

export function normalizeIntroTime(introTime: unknown): IntroTime | null {
  if (!isObjectLike(introTime)) {
    return null;
  }

  // Intro is a start/end range; credits are stored as seconds before the end because episode
  // lengths vary. A show can have either or both.
  const start = Number(introTime.start);
  const end = Number(introTime.end);
  const hasIntro = Number.isFinite(start) && Number.isFinite(end) && start >= 0 && end > start;
  const creditsFromEnd = Number(introTime.creditsFromEnd);
  const hasCredits = Number.isFinite(creditsFromEnd) && creditsFromEnd > 0;
  if (!hasIntro && !hasCredits) {
    return null;
  }

  return {
    ...(hasIntro ? { start, end } : {}),
    ...(hasCredits ? { creditsFromEnd } : {}),
    updatedAt: typeof introTime.updatedAt === 'number' ? introTime.updatedAt : Date.now(),
  };
}

export function loadIntroTimes(): IntroTimes {
  const introTimes: IntroTimes = {};
  try {
    const parsed: unknown = JSON.parse(readStore(INTRO_TIMES_KEY) || '{}');
    if (isObjectLike(parsed)) {
      Object.entries(parsed).forEach(([showKey, introTime]) => {
        const normalized = normalizeIntroTime(introTime);
        if (normalized) {
          introTimes[showKey] = normalized;
        }
      });
    }
  } catch (error) {
    console.warn(`[${SCRIPT_ID}] Failed to load saved intro times.`, error);
  }
  return introTimes;
}

export function persistIntroTimes(introTimes: IntroTimes): void {
  try {
    writeStore(INTRO_TIMES_KEY, JSON.stringify(introTimes));
  } catch (error) {
    console.warn(`[${SCRIPT_ID}] Failed to save intro times.`, error);
  }
}
