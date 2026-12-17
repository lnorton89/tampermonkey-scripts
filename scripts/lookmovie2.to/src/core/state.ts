import type { NtfyStatus } from '@userscripts/core';
import type { Settings } from '../config/constants';
import { loadSettings } from './storage';

export interface AppState {
  settings: Settings;
  domBootstrapped: boolean;
  uiBootAttempts: number;
  lastKnownUrl: string;
  ntfyRemoteStatus: NtfyStatus;
  ntfyRemoteMessage: string;
  ntfyLastNotificationAt: number;
}

export const appState: AppState = {
  settings: loadSettings(),
  domBootstrapped: false,
  uiBootAttempts: 0,
  lastKnownUrl: location.href,
  ntfyRemoteStatus: 'disabled',
  ntfyRemoteMessage: '',
  ntfyLastNotificationAt: 0,
};
