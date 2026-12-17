export const SCRIPT_ID = 'lookmovie2-enhancer';
export const STORAGE_KEY = `${SCRIPT_ID}:settings`;
export const INTRO_TIMES_KEY = `${SCRIPT_ID}:intro-times`;
export const UI_STYLE_ID = `${SCRIPT_ID}-style`;
export const UI_ROOT_ID = `${SCRIPT_ID}-root`;
export const AD_BYPASS_STYLE_ID = `${SCRIPT_ID}-ad-bypass-style`;
export const NTFY_REMOTE_ACTIVE_TAB_KEY = `${SCRIPT_ID}:ntfy-active-tab`;
export const NTFY_REMOTE_ACTIVE_TAB_TTL_MS = 15000;
export const NTFY_REMOTE_RESTART_DEBOUNCE_MS = 500;
export const ROUTE_POLL_MS = 1000;

const DEFAULTS = {
  autoSkipIntro: true,
  autoSkipCredits: true,
  ntfyRemoteEnabled: false,
  ntfyServer: 'https://ntfy.sh',
  ntfyTopic: '',
  ntfyControlTopic: '',
  ntfyCommandSecret: '',
};

export type Settings = typeof DEFAULTS;
export type BooleanSettingKey = {
  [K in keyof Settings]: Settings[K] extends boolean ? K : never;
}[keyof Settings];
export const DEFAULT_SETTINGS: Readonly<Settings> = Object.freeze(DEFAULTS);
