import { ensureStyle } from '@userscripts/core';
import {
  SCRIPT_ID,
  UI_ROOT_ID,
  UI_STYLE_ID,
  type BooleanSettingKey,
  type Settings,
} from '../config/constants';
import { appState } from '../core/state';
import { saveSettings } from '../core/settings';
import { subscribeUi } from '../core/events';
import { isPlayPage } from '../core/videoPlayer';
import { buildIntroMenuSection } from './introSkip';

const ROOT_ID = UI_ROOT_ID;
const BUTTON_CLASS = `${SCRIPT_ID}-player-menu-button`;

let open = false;
let body: HTMLDivElement | null = null;

const STYLE = `
#${ROOT_ID}{position:fixed;right:16px;bottom:16px;z-index:2147483000;font-family:system-ui,sans-serif}
.${SCRIPT_ID}-launcher{background:#e0294d;color:#fff;border:0;border-radius:999px;padding:10px 16px;font-weight:600;font-size:13px;cursor:pointer;box-shadow:0 4px 14px rgba(0,0,0,.4)}
.${SCRIPT_ID}-launcher:hover{background:#c71f40}
.${SCRIPT_ID}-modal{position:fixed;right:16px;bottom:64px;width:320px;max-height:70vh;overflow:auto;background:#0f1b2a;color:#e8eef5;border:1px solid #223247;border-radius:12px;padding:16px;box-shadow:0 10px 40px rgba(0,0,0,.5)}
.${SCRIPT_ID}-modal h2{margin:0 0 12px;font-size:15px}
.${SCRIPT_ID}-row{display:flex;align-items:center;justify-content:space-between;gap:10px;margin:8px 0;font-size:13px}
.${SCRIPT_ID}-row input[type=text],.${SCRIPT_ID}-row input[type=password]{flex:1;min-width:0;background:#09131f;color:#e8eef5;border:1px solid #223247;border-radius:6px;padding:6px 8px;font-size:12px}
.${SCRIPT_ID}-field{display:block;margin:8px 0;font-size:12px}
.${SCRIPT_ID}-field span{display:block;margin-bottom:4px;color:#9fb3c8}
.${SCRIPT_ID}-field input{width:100%;box-sizing:border-box;background:#09131f;color:#e8eef5;border:1px solid #223247;border-radius:6px;padding:6px 8px;font-size:12px}
.${SCRIPT_ID}-status{font-size:11px;color:#9fb3c8;margin-top:6px;min-height:14px}
.${SCRIPT_ID}-hr{border:0;border-top:1px solid #223247;margin:12px 0}
.${SCRIPT_ID}-player-menu-section{margin-top:8px}
.${SCRIPT_ID}-player-menu-heading{margin:0 0 6px;font-size:11px;text-transform:uppercase;letter-spacing:.06em;color:#9fb3c8}
.${SCRIPT_ID}-player-menu-row{display:flex;align-items:center;gap:8px;flex-wrap:wrap;margin:6px 0;font-size:12px}
.${BUTTON_CLASS}{background:#1b2d42;color:#e8eef5;border:1px solid #2c4057;border-radius:6px;padding:4px 8px;font-size:11px;cursor:pointer}
.${BUTTON_CLASS}:hover{background:#25405e}
.${SCRIPT_ID}-intro{position:absolute;left:16px;bottom:72px;z-index:40;display:flex;flex-direction:column;gap:8px;pointer-events:none}
.${SCRIPT_ID}-intro-skip{pointer-events:auto;background:rgba(224,41,77,.92);color:#fff;border:0;border-radius:6px;padding:8px 14px;font-weight:600;font-size:13px;cursor:pointer}
.${SCRIPT_ID}-intro-toast{pointer-events:none;background:rgba(0,0,0,.75);color:#fff;border-radius:6px;padding:6px 10px;font-size:12px;align-self:flex-start}
.${SCRIPT_ID}-stats{position:absolute;left:16px;top:16px;z-index:40;margin:0;padding:8px 10px;background:rgba(0,0,0,.72);color:#8ef;font:11px/1.45 ui-monospace,monospace;white-space:pre;border-radius:6px;pointer-events:none}
`;

function makeToggle(label: string, key: BooleanSettingKey): HTMLElement {
  const row = document.createElement('label');
  row.className = `${SCRIPT_ID}-row`;
  const text = document.createElement('span');
  text.textContent = label;
  const input = document.createElement('input');
  input.type = 'checkbox';
  input.checked = appState.settings[key];
  input.addEventListener('change', () => {
    saveSettings({ ...appState.settings, [key]: input.checked });
  });
  row.append(text, input);
  return row;
}

function makeField(
  label: string,
  key: Extract<
    keyof Settings,
    'ntfyServer' | 'ntfyTopic' | 'ntfyControlTopic' | 'ntfyCommandSecret'
  >,
  type: 'text' | 'password'
): HTMLElement {
  const wrap = document.createElement('label');
  wrap.className = `${SCRIPT_ID}-field`;
  const span = document.createElement('span');
  span.textContent = label;
  const input = document.createElement('input');
  input.type = type;
  input.value = String(appState.settings[key] ?? '');
  input.addEventListener('change', () => {
    saveSettings({ ...appState.settings, [key]: input.value });
  });
  wrap.append(span, input);
  return wrap;
}

function renderBody(): void {
  if (!body) {
    return;
  }

  body.textContent = '';
  const heading = document.createElement('h2');
  heading.textContent = 'LookMovie Enhancer';
  body.append(heading);

  body.append(
    makeToggle('Auto-skip intro', 'autoSkipIntro'),
    makeToggle('Auto-skip credits', 'autoSkipCredits')
  );

  const introSection = isPlayPage() ? buildIntroMenuSection(BUTTON_CLASS, renderBody) : null;
  if (introSection) {
    body.append(introSection);
  }

  const hr = document.createElement('hr');
  hr.className = `${SCRIPT_ID}-hr`;
  body.append(hr, makeToggle('ntfy phone remote', 'ntfyRemoteEnabled'));

  if (appState.settings.ntfyRemoteEnabled) {
    body.append(
      makeField('Server', 'ntfyServer', 'text'),
      makeField('Topic', 'ntfyTopic', 'text'),
      makeField('Control topic', 'ntfyControlTopic', 'text'),
      makeField('Command secret', 'ntfyCommandSecret', 'password')
    );
    const status = document.createElement('p');
    status.className = `${SCRIPT_ID}-status`;
    status.textContent = appState.ntfyRemoteMessage || `Status: ${appState.ntfyRemoteStatus}`;
    body.append(status);
  }
}

function toggleModal(root: HTMLElement): void {
  open = !open;
  const existing = root.querySelector(`.${SCRIPT_ID}-modal`);
  if (!open) {
    existing?.remove();
    body = null;
    return;
  }

  if (existing) {
    return;
  }

  const modal = document.createElement('div');
  modal.className = `${SCRIPT_ID}-modal`;
  body = document.createElement('div');
  modal.append(body);
  root.append(modal);
  renderBody();
}

export function ensureUi(): void {
  ensureStyle(UI_STYLE_ID, STYLE);

  if (!document.body) {
    return;
  }

  let root = document.getElementById(ROOT_ID);
  if (root) {
    return;
  }

  root = document.createElement('div');
  root.id = ROOT_ID;

  const launcher = document.createElement('button');
  launcher.type = 'button';
  launcher.className = `${SCRIPT_ID}-launcher`;
  launcher.textContent = 'LM';
  launcher.title = 'LookMovie Enhancer';
  const rootEl = root;
  launcher.addEventListener('click', () => toggleModal(rootEl));

  root.append(launcher);
  document.body.append(root);

  subscribeUi(() => {
    if (open) {
      renderBody();
    }
  });
}
