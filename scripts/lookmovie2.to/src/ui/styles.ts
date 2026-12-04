import { SCRIPT_ID, UI_ROOT_ID } from '../config/constants';

export function getUiStyleText() {
  return `
        /* The launcher's rainbow border spins a gradient layer with transform, which runs on the
           compositor. Animating a registered angle property inside conic-gradient() instead made
           Chrome repaint every frame, and that dropped up to half the frames of fullscreen video. */
        @keyframes ${SCRIPT_ID}-rainbow-border {
            to {
                transform: translate(-50%, -50%) rotate(360deg);
            }
        }

        #${UI_ROOT_ID}-launcher-host {
            display: flex;
            align-items: center;
            flex: 0 0 auto;
            margin: 0;
            padding: 0;
            position: relative;
            z-index: 20;
        }

        #${UI_ROOT_ID} > #${UI_ROOT_ID}-launcher {
            position: absolute;
            top: 14px;
            right: 14px;
            z-index: 2147483647;
        }

        #${UI_ROOT_ID} > #${UI_ROOT_ID}-launcher[data-scrolled="true"] {
            position: fixed;
            top: 18px;
            right: 18px;
        }

        #${UI_ROOT_ID}-launcher-host #${UI_ROOT_ID}-launcher {
            position: relative;
            right: auto;
            bottom: auto;
            z-index: auto;
        }

        #${UI_ROOT_ID}-launcher {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            padding-bottom: 14px;
            margin-bottom: -14px;
        }

        #${UI_ROOT_ID}-button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 0;
            min-height: 0;
            min-width: 0;
            position: relative;
            isolation: isolate;
            overflow: hidden;
            border: 0;
            border-radius: 30px;
            padding: 5px 17px;
            margin: 0;
            color: #abb7c4;
            background: transparent;
            box-shadow:
                0 0 0 1px rgba(255, 255, 255, 0.08),
                0 0 18px rgba(0, 194, 255, 0.16);
            font-family: Dosis, sans-serif;
            font-size: 14px;
            font-weight: 700;
            line-height: 20px;
            letter-spacing: 0;
            text-transform: uppercase;
            white-space: nowrap;
            cursor: pointer;
        }

        /* A square well past the button's diagonal, so the button is covered at every angle. */
        #${UI_ROOT_ID}-button::before {
            content: '';
            position: absolute;
            top: 50%;
            left: 50%;
            width: 250%;
            aspect-ratio: 1 / 1;
            z-index: -2;
            transform: translate(-50%, -50%) rotate(0deg);
            background: conic-gradient(
                #ff2d95,
                #ff7a18,
                #ffd60a,
                #24f2a6,
                #00c2ff,
                #7c3cff,
                #ff2d95
            );
            animation: ${SCRIPT_ID}-rainbow-border 10s linear infinite;
        }

        #${UI_ROOT_ID}-button::after {
            content: '';
            position: absolute;
            inset: 2px;
            z-index: -1;
            border-radius: inherit;
            background: #13283c;
            box-shadow: inset 0 0 0 1px rgba(255, 255, 255, 0.08);
        }

        #${UI_ROOT_ID}-launcher[data-hosted="false"] #${UI_ROOT_ID}-button {
            width: 38px;
            height: 38px;
            border-radius: 50%;
            padding: 0;
            box-shadow:
                0 10px 26px rgba(0, 0, 0, 0.26),
                0 0 20px rgba(255, 45, 149, 0.26),
                0 0 26px rgba(0, 194, 255, 0.18);
        }

        #${UI_ROOT_ID}-button:hover {
            color: #abb7c4;
            box-shadow:
                0 0 0 1px rgba(255, 255, 255, 0.18),
                0 0 18px rgba(255, 255, 255, 0.12);
        }

        #${UI_ROOT_ID}-button:hover::before {
            background: #ffffff;
            animation-play-state: paused;
        }

        /* Nothing on the page needs to animate behind fullscreen (or windowed fullscreen) video. */
        :root:has(:fullscreen) #${UI_ROOT_ID}-button::before,
        body.${SCRIPT_ID}-fullscreen #${UI_ROOT_ID}-button::before {
            animation-play-state: paused;
        }

        #${UI_ROOT_ID}-button-icon {
            display: none;
            align-items: center;
            justify-content: center;
            position: relative;
            z-index: 1;
        }

        #${UI_ROOT_ID}-button-icon svg {
            width: 18px;
            height: 18px;
            fill: currentColor;
        }

        #${UI_ROOT_ID}-launcher[data-hosted="false"] #${UI_ROOT_ID}-button-icon {
            display: inline-flex;
        }

        #${UI_ROOT_ID}-button-label {
            display: inline-flex;
            align-items: center;
            position: relative;
            z-index: 1;
            white-space: nowrap;
        }

        #${UI_ROOT_ID}-launcher[data-hosted="false"] #${UI_ROOT_ID}-button-label {
            position: absolute;
            width: 1px;
            height: 1px;
            overflow: hidden;
            clip: rect(0 0 0 0);
            white-space: nowrap;
        }

        #${UI_ROOT_ID}-quick-settings {
            position: absolute;
            top: calc(100% - 6px);
            right: 0;
            z-index: 2147483647;
            display: inline-flex;
            align-items: center;
            gap: 6px;
            margin-top: 0;
            padding: 6px;
            border: 1px solid rgba(148, 163, 184, 0.28);
            border-radius: 999px;
            background: rgba(15, 23, 42, 0.96);
            box-shadow: 0 14px 34px rgba(0, 0, 0, 0.36);
            opacity: 0;
            transform: translateY(-6px);
            pointer-events: none;
            transition: opacity 0.18s ease, transform 0.18s ease;
        }

        #${UI_ROOT_ID}-quick-settings::before {
            content: '';
            position: absolute;
            left: 0;
            right: 0;
            top: -10px;
            height: 10px;
        }

        #${UI_ROOT_ID}-launcher:hover #${UI_ROOT_ID}-quick-settings,
        #${UI_ROOT_ID}-launcher:focus-within #${UI_ROOT_ID}-quick-settings,
        #${UI_ROOT_ID}-launcher[data-quick-open="true"] #${UI_ROOT_ID}-quick-settings {
            opacity: 1;
            transform: translateY(0);
            pointer-events: auto;
        }

        .${SCRIPT_ID}-quick-setting {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 30px;
            height: 30px;
            border: 1px solid rgba(148, 163, 184, 0.18);
            border-radius: 50%;
            padding: 0;
            background: rgba(30, 41, 59, 0.78);
            color: #64748b;
            cursor: pointer;
            transition: border-color 0.14s ease, background 0.14s ease, color 0.14s ease;
        }

        .${SCRIPT_ID}-quick-setting:hover {
            border-color: rgba(226, 232, 240, 0.45);
        }

        .${SCRIPT_ID}-quick-setting[data-enabled="true"] {
            border-color: rgba(186, 230, 253, 0.72);
            background: rgba(14, 116, 144, 0.34);
            color: #bae6fd;
            box-shadow: 0 0 16px rgba(186, 230, 253, 0.16);
        }

        .${SCRIPT_ID}-quick-setting svg {
            width: 17px;
            height: 17px;
            fill: currentColor;
        }

        #${UI_ROOT_ID}-overlay {
            position: fixed;
            inset: 0;
            z-index: 2147483647;
            display: none;
            align-items: center;
            justify-content: center;
            padding: 20px;
            background: rgba(5, 10, 20, 0.65);
        }

        #${UI_ROOT_ID}-overlay.${SCRIPT_ID}-open {
            display: flex;
        }

        #${UI_ROOT_ID}-modal {
            width: min(95vw, 1600px);
            height: min(92vh, 1100px);
            border: 1px solid rgba(148, 163, 184, 0.25);
            border-radius: 18px;
            overflow: hidden;
            background: #0f172a;
            color: #e5e7eb;
            box-shadow: 0 25px 70px rgba(0, 0, 0, 0.45);
            font-family: Arial, sans-serif;
            display: flex;
            flex-direction: column;
            scrollbar-color: rgba(125, 211, 252, 0.58) rgba(15, 23, 42, 0.72);
            scrollbar-width: thin;
        }

        #${UI_ROOT_ID}-modal * {
            scrollbar-color: rgba(125, 211, 252, 0.58) rgba(15, 23, 42, 0.72);
            scrollbar-width: thin;
        }

        #${UI_ROOT_ID}-modal *::-webkit-scrollbar {
            width: 10px;
            height: 10px;
        }

        #${UI_ROOT_ID}-modal *::-webkit-scrollbar-track {
            border-radius: 999px;
            background: rgba(15, 23, 42, 0.72);
        }

        #${UI_ROOT_ID}-modal *::-webkit-scrollbar-thumb {
            border: 2px solid rgba(15, 23, 42, 0.72);
            border-radius: 999px;
            background:
                linear-gradient(180deg, rgba(216, 180, 254, 0.82), rgba(125, 211, 252, 0.82), rgba(187, 247, 208, 0.82));
            background-clip: padding-box;
        }

        #${UI_ROOT_ID}-modal *::-webkit-scrollbar-thumb:hover {
            background:
                linear-gradient(180deg, rgba(244, 194, 194, 0.95), rgba(125, 211, 252, 0.95), rgba(253, 230, 138, 0.95));
            background-clip: padding-box;
        }

        #${UI_ROOT_ID}-header {
            display: flex;
            align-items: flex-start;
            justify-content: space-between;
            gap: 12px;
            padding: 18px 18px 10px;
            border-bottom: 1px solid rgba(148, 163, 184, 0.12);
        }

        #${UI_ROOT_ID}-title {
            margin: 0;
            font-size: 18px;
            font-weight: 700;
        }

        #${UI_ROOT_ID}-subtitle {
            margin: 6px 0 0;
            color: #94a3b8;
            font-size: 13px;
            line-height: 1.45;
        }

        #${UI_ROOT_ID}-close {
            border: 0;
            background: transparent;
            color: #cbd5e1;
            font-size: 22px;
            line-height: 1;
            cursor: pointer;
        }

        #${UI_ROOT_ID}-content {
            display: flex;
            flex-direction: column;
            gap: 20px;
            padding: 20px;
            flex: 1;
            min-height: 0;
            overflow: hidden;
        }

        #${UI_ROOT_ID}-settings-panel {
            display: flex;
            flex-direction: column;
            min-width: 0;
            min-height: 0;
            border-bottom: 1px solid rgba(148, 163, 184, 0.12);
            padding-bottom: 18px;
        }

        #${UI_ROOT_ID}-watchlist-panel {
            display: flex;
            flex-direction: column;
            min-width: 0;
            min-height: 0;
            overflow: hidden;
        }

        @media (min-width: 980px) {
            #${UI_ROOT_ID}-content {
                display: grid;
                grid-template-columns: 280px minmax(0, 1fr);
                gap: 24px;
            }

            #${UI_ROOT_ID}-settings-panel {
                border-bottom: none;
                border-right: 1px solid rgba(148, 163, 184, 0.12);
                padding-bottom: 0;
                padding-right: 14px;
                overflow-y: auto;
                scrollbar-width: thin;
            }
        }

        #${UI_ROOT_ID}-settings-title,
        #${UI_ROOT_ID}-watchlist-title,
        #${UI_ROOT_ID}-playlist-title {
            margin: 0 0 12px;
            color: #f8fafc;
            font-size: 15px;
            font-weight: 700;
        }

        #${UI_ROOT_ID}-settings {
            display: grid;
            grid-template-columns: minmax(0, 1fr);
            gap: 12px;
        }

        .${SCRIPT_ID}-setting {
            display: grid;
            grid-template-columns: minmax(0, 1fr) auto;
            gap: 12px;
            align-items: center;
            padding: 14px;
            border: 1px solid rgba(148, 163, 184, 0.18);
            border-radius: 14px;
            background: rgba(15, 23, 42, 0.7);
        }

        .${SCRIPT_ID}-setting-stack {
            grid-template-columns: minmax(0, 1fr);
            align-items: stretch;
        }

        .${SCRIPT_ID}-setting-main {
            display: flex;
            align-items: flex-start;
            gap: 10px;
            min-width: 0;
        }

        .${SCRIPT_ID}-setting-icon {
            display: inline-flex;
            width: 28px;
            height: 28px;
            flex: 0 0 28px;
            align-items: center;
            justify-content: center;
            border: 1px solid rgba(56, 189, 248, 0.28);
            border-radius: 8px;
            background: rgba(14, 165, 233, 0.1);
            color: #7dd3fc;
        }

        .${SCRIPT_ID}-setting-icon svg {
            width: 18px;
            height: 18px;
            fill: currentColor;
        }

        .${SCRIPT_ID}-setting-title {
            margin: 0;
            color: #f8fafc;
            font-size: 14px;
            font-weight: 700;
        }

        .${SCRIPT_ID}-setting-copy {
            margin: 4px 0 0;
            color: #94a3b8;
            font-size: 12px;
            line-height: 1.45;
        }

        .${SCRIPT_ID}-switch {
            position: relative;
            display: inline-block;
            width: 52px;
            height: 30px;
        }

        .${SCRIPT_ID}-switch input {
            opacity: 0;
            width: 0;
            height: 0;
        }

        .${SCRIPT_ID}-slider {
            position: absolute;
            inset: 0;
            border-radius: 999px;
            background: #334155;
            transition: background 0.18s ease;
        }

        .${SCRIPT_ID}-slider::before {
            content: '';
            position: absolute;
            top: 4px;
            left: 4px;
            width: 22px;
            height: 22px;
            border-radius: 50%;
            background: #ffffff;
            box-shadow: 0 3px 10px rgba(0, 0, 0, 0.25);
            transition: transform 0.18s ease;
        }

        .${SCRIPT_ID}-switch input:checked + .${SCRIPT_ID}-slider {
            background: #2563eb;
        }

        .${SCRIPT_ID}-switch input:checked + .${SCRIPT_ID}-slider::before {
            transform: translateX(22px);
        }

        .${SCRIPT_ID}-field {
            display: grid;
            gap: 5px;
            min-width: 0;
        }

        .${SCRIPT_ID}-field span {
            color: #cbd5e1;
            font-size: 11px;
            font-weight: 700;
        }

        .${SCRIPT_ID}-field input,
        .${SCRIPT_ID}-field select {
            width: 100%;
            min-width: 0;
            box-sizing: border-box;
            border: 1px solid rgba(148, 163, 184, 0.22);
            border-radius: 8px;
            padding: 8px 9px;
            background: rgba(2, 6, 23, 0.58);
            color: #f8fafc;
            font: 12px/1.35 Arial, sans-serif;
        }

        .${SCRIPT_ID}-field input::placeholder {
            color: #64748b;
        }

        .${SCRIPT_ID}-field input:focus,
        .${SCRIPT_ID}-field select:focus {
            outline: none;
            border-color: rgba(125, 211, 252, 0.72);
            box-shadow: 0 0 0 2px rgba(14, 165, 233, 0.18);
        }

        .${SCRIPT_ID}-backup-actions {
            display: flex;
            flex-wrap: wrap;
            align-items: flex-end;
            gap: 8px;
        }

        .${SCRIPT_ID}-backup-actions .${SCRIPT_ID}-field {
            flex: 1 1 180px;
        }

        /* The site's input styles override the hidden attribute. */
        .${SCRIPT_ID}-file-input {
            display: none !important;
        }

        .${SCRIPT_ID}-backup-actions .${SCRIPT_ID}-button {
            padding: 8px 12px;
        }

        .${SCRIPT_ID}-ntfy-status {
            margin: 0;
            color: #94a3b8;
            font-size: 12px;
            line-height: 1.45;
        }

        .${SCRIPT_ID}-ntfy-status[data-status="connected"] {
            color: #86efac;
        }

        .${SCRIPT_ID}-ntfy-status[data-status="connecting"] {
            color: #fde68a;
        }

        .${SCRIPT_ID}-ntfy-status[data-status="error"] {
            color: #fda4af;
        }

        .${SCRIPT_ID}-accordion {
            display: flex;
            flex-direction: column;
            gap: 10px;
            min-height: 0;
            flex: 1;
        }

        .${SCRIPT_ID}-accordion-trigger {
            display: grid;
            grid-template-columns: minmax(0, 1fr) auto;
            align-items: center;
            gap: 12px;
            width: 100%;
            border: 1px solid rgba(148, 163, 184, 0.18);
            border-radius: 10px;
            padding: 10px 12px;
            background: rgba(15, 23, 42, 0.78);
            color: #f8fafc;
            text-align: left;
            cursor: pointer;
        }

        .${SCRIPT_ID}-accordion-trigger[data-open="true"] {
            border-color: rgba(96, 165, 250, 0.42);
            background: rgba(30, 41, 59, 0.92);
        }

        .${SCRIPT_ID}-accordion-trigger span {
            display: grid;
            gap: 3px;
            min-width: 0;
        }

        .${SCRIPT_ID}-accordion-trigger strong {
            font: 800 13px/1.2 Arial, sans-serif;
        }

        .${SCRIPT_ID}-accordion-trigger small {
            color: #94a3b8;
            font: 12px/1.35 Arial, sans-serif;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .${SCRIPT_ID}-accordion-trigger em {
            min-width: 24px;
            border-radius: 999px;
            padding: 4px 7px;
            background: rgba(37, 99, 235, 0.72);
            color: #eff6ff;
            font: 800 11px/1 Arial, sans-serif;
            text-align: center;
            font-style: normal;
        }

        .${SCRIPT_ID}-accordion-panel {
            display: flex;
            flex-direction: column;
            min-height: 0;
            flex: 1;
        }

        #${UI_ROOT_ID}-watchlist-toolbar,
        #${UI_ROOT_ID}-playlist-toolbar {
            display: flex;
            align-items: center;
            justify-content: space-between;
            gap: 12px;
            margin-bottom: 14px;
            padding-bottom: 12px;
            border-bottom: 1px solid rgba(148, 163, 184, 0.12);
            flex: 0 0 auto;
        }

        .${SCRIPT_ID}-watchlist-toolbar-actions {
            display: inline-flex;
            align-items: center;
            justify-content: flex-end;
            flex-wrap: wrap;
            gap: 8px;
        }

        .${SCRIPT_ID}-view-toggle {
            min-width: 0;
        }

        .${SCRIPT_ID}-toolbar-icon-button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 34px;
            height: 34px;
            padding: 0;
        }

        .${SCRIPT_ID}-toolbar-icon-button svg {
            width: 17px;
            height: 17px;
            fill: currentColor;
        }

        .${SCRIPT_ID}-tabs {
            display: inline-flex;
            gap: 4px;
            margin: 0 0 8px;
            padding: 3px;
            border: 1px solid rgba(148, 163, 184, 0.18);
            border-radius: 999px;
            background: rgba(15, 23, 42, 0.7);
        }

        .${SCRIPT_ID}-tab {
            display: inline-flex;
            align-items: center;
            gap: 7px;
            border: 0;
            border-radius: 999px;
            padding: 6px 10px;
            background: transparent;
            color: #94a3b8;
            font: 700 12px/1 Arial, sans-serif;
            cursor: pointer;
        }

        .${SCRIPT_ID}-tab[data-active="true"] {
            background: rgba(37, 99, 235, 0.88);
            color: #eff6ff;
        }

        .${SCRIPT_ID}-tab span {
            min-width: 18px;
            padding: 2px 6px;
            border-radius: 999px;
            background: rgba(249, 115, 22, 0.92);
            color: #fff7ed;
            font-size: 10px;
            text-align: center;
        }

        #${UI_ROOT_ID}-watchlist-status {
            min-height: 18px;
            margin-bottom: 10px;
            font-size: 12px;
            line-height: 1.45;
            flex: 0 0 auto;
        }

        #${UI_ROOT_ID}-watchlist-status[data-tone="success"] {
            color: #86efac;
        }

        #${UI_ROOT_ID}-watchlist-status[data-tone="danger"] {
            color: #fda4af;
        }

        #${UI_ROOT_ID}-watchlist-status[data-tone="muted"] {
            color: #94a3b8;
        }

        #${UI_ROOT_ID}-watchlist-list,
        #${UI_ROOT_ID}-playlist-list {
            display: grid;
            grid-template-columns: repeat(6, minmax(0, 1fr));
            grid-auto-rows: max-content;
            align-items: stretch;
            align-content: start;
            gap: 14px;
            flex: 1;
            min-height: 0;
            overflow-y: auto;
            overflow-x: hidden;
            padding-right: 8px;
        }

        #${UI_ROOT_ID}-watchlist-list[data-view="list"],
        #${UI_ROOT_ID}-playlist-list[data-view="list"] {
            display: flex;
            flex-direction: column;
            gap: 10px;
        }

        .${SCRIPT_ID}-watch-empty {
            grid-column: 1 / -1;
            padding: 32px 24px;
            border: 1px dashed rgba(148, 163, 184, 0.2);
            border-radius: 14px;
            color: #94a3b8;
            font-size: 14px;
            line-height: 1.55;
            background: rgba(15, 23, 42, 0.35);
            text-align: center;
            align-self: center;
        }

        .${SCRIPT_ID}-watch-item {
            display: flex;
            flex-direction: column;
            gap: 0;
            min-width: 0;
            border: 1px solid rgba(148, 163, 184, 0.16);
            border-radius: 12px;
            background: rgba(15, 23, 42, 0.85);
            overflow: hidden;
            transition: transform 0.15s ease, box-shadow 0.15s ease;
        }

        .${SCRIPT_ID}-watch-item[data-view="list"] {
            display: grid;
            grid-template-columns: 74px minmax(0, 1fr);
            gap: 0;
            min-height: 112px;
            border-radius: 10px;
        }

        .${SCRIPT_ID}-watch-item:hover {
            transform: translateY(-2px);
            box-shadow: 0 8px 24px rgba(0, 0, 0, 0.3);
        }

        .${SCRIPT_ID}-watch-item[data-state="new"] {
            border-color: rgba(249, 115, 22, 0.55);
            box-shadow: 0 0 0 1px rgba(249, 115, 22, 0.18);
        }

        .${SCRIPT_ID}-watch-item[data-playlist-active="true"] {
            border-color: rgba(96, 165, 250, 0.72);
            box-shadow: 0 0 0 1px rgba(96, 165, 250, 0.28), 0 8px 24px rgba(37, 99, 235, 0.18);
        }

        .${SCRIPT_ID}-watch-item[data-state="new"]:hover {
            box-shadow: 0 8px 24px rgba(249, 115, 22, 0.15);
        }

        .${SCRIPT_ID}-watch-item-poster {
            position: relative;
            width: 100%;
            aspect-ratio: 2 / 3;
            overflow: hidden;
            background: linear-gradient(135deg, rgba(30, 41, 59, 0.5), rgba(15, 23, 42, 0.8));
        }

        .${SCRIPT_ID}-watch-item[data-view="list"] .${SCRIPT_ID}-watch-item-poster {
            width: 74px;
            height: 112px;
            aspect-ratio: auto;
            flex: 0 0 auto;
        }

        .${SCRIPT_ID}-watch-item-poster img {
            width: 100%;
            height: 100%;
            object-fit: cover;
            display: block;
        }

        .${SCRIPT_ID}-watch-poster-link {
            display: block;
            width: 100%;
            height: 100%;
            color: inherit;
            text-decoration: none;
        }

        .${SCRIPT_ID}-watch-item-poster-placeholder {
            width: 100%;
            height: 100%;
            display: flex;
            align-items: center;
            justify-content: center;
            color: #64748b;
            font-size: 40px;
            font-weight: 700;
        }

        .${SCRIPT_ID}-watch-item-poster-overlay {
            position: absolute;
            bottom: 0;
            left: 0;
            right: 0;
            padding: 8px 10px;
            background: linear-gradient(to top, rgba(0, 0, 0, 0.85), transparent);
            display: flex;
            justify-content: flex-end;
            align-items: flex-end;
            pointer-events: none;
        }

        .${SCRIPT_ID}-watch-item[data-view="list"] .${SCRIPT_ID}-watch-item-poster-overlay {
            display: none;
        }

        .${SCRIPT_ID}-watch-item-body {
            padding: 11px 10px 10px;
            display: flex;
            flex-direction: column;
            gap: 8px;
            flex: 1;
            min-height: 82px;
        }

        /* Grid cards reserve two lines each for the title and the summary so every card in a
           row (and across rows) lines up, with the action button pinned to the bottom. */
        .${SCRIPT_ID}-watch-item:not([data-view="list"]) .${SCRIPT_ID}-watch-item-body {
            min-height: 132px;
        }

        .${SCRIPT_ID}-watch-item:not([data-view="list"]) .${SCRIPT_ID}-watch-item-title {
            min-height: calc(2em * 1.3);
        }

        .${SCRIPT_ID}-watch-item:not([data-view="list"]) .${SCRIPT_ID}-watch-item-copy {
            min-height: calc(2em * 1.4);
        }

        .${SCRIPT_ID}-watch-item[data-view="list"] .${SCRIPT_ID}-watch-item-body {
            min-height: 0;
            padding: 10px 12px;
        }

        .${SCRIPT_ID}-watch-item-title {
            color: #f8fafc;
            font-size: 13px;
            font-weight: 700;
            text-decoration: none;
            line-height: 1.3;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }

        .${SCRIPT_ID}-watch-item-copy {
            margin: 3px 0 0;
            color: #94a3b8;
            font-size: 11px;
            line-height: 1.4;
            display: -webkit-box;
            -webkit-line-clamp: 2;
            -webkit-box-orient: vertical;
            overflow: hidden;
        }

        .${SCRIPT_ID}-watch-action {
            display: flex;
            align-items: center;
            gap: 6px;
            margin-top: auto;
            padding: 7px 10px;
            border-radius: 999px;
            background: linear-gradient(135deg, #2563eb, #0ea5e9);
            color: #f8fafc;
            font: 700 11px/1.2 Arial, sans-serif;
            text-decoration: none;
            white-space: nowrap;
            overflow: hidden;
            text-overflow: ellipsis;
            transition: filter 0.15s ease, transform 0.15s ease;
        }

        .${SCRIPT_ID}-watch-action-label {
            min-width: 0;
            overflow: hidden;
            text-overflow: ellipsis;
        }

        .${SCRIPT_ID}-watch-action > span[aria-hidden="true"],
        .${SCRIPT_ID}-watch-action small {
            flex: 0 0 auto;
        }

        .${SCRIPT_ID}-watch-action:hover {
            filter: brightness(1.12);
            transform: translateY(-1px);
        }

        .${SCRIPT_ID}-watch-action small {
            margin-left: auto;
            color: rgba(248, 250, 252, 0.82);
            font-size: 10px;
            font-weight: 600;
        }

        .${SCRIPT_ID}-watch-item[data-view="list"] .${SCRIPT_ID}-watch-action {
            align-self: flex-start;
            margin-top: 0;
        }

        .${SCRIPT_ID}-search {
            position: relative;
            margin: 0 0 12px;
        }

        .${SCRIPT_ID}-search input {
            width: 100%;
            box-sizing: border-box;
            border: 1px solid rgba(148, 163, 184, 0.22);
            border-radius: 10px;
            padding: 10px 12px;
            background: rgba(2, 6, 23, 0.58);
            color: #f8fafc;
            font: 13px/1.35 Arial, sans-serif;
        }

        .${SCRIPT_ID}-search input:focus {
            outline: none;
            border-color: rgba(125, 211, 252, 0.72);
            box-shadow: 0 0 0 2px rgba(14, 165, 233, 0.18);
        }

        .${SCRIPT_ID}-search-status {
            margin: 6px 2px 0;
            color: #94a3b8;
            font: 12px/1.4 Arial, sans-serif;
        }

        .${SCRIPT_ID}-search-results {
            position: absolute;
            z-index: 5;
            top: calc(100% + 6px);
            left: 0;
            right: 0;
            max-height: 420px;
            overflow-y: auto;
            margin: 0;
            padding: 6px;
            list-style: none;
            border: 1px solid rgba(148, 163, 184, 0.22);
            border-radius: 12px;
            background: #0b1424;
            box-shadow: 0 18px 40px rgba(0, 0, 0, 0.55);
        }

        .${SCRIPT_ID}-search-results li {
            display: grid;
            grid-template-columns: 40px minmax(0, 1fr) auto;
            align-items: center;
            gap: 10px;
            padding: 6px;
            border-radius: 8px;
        }

        .${SCRIPT_ID}-search-results li:hover {
            background: rgba(30, 41, 59, 0.8);
        }

        .${SCRIPT_ID}-search-results img,
        .${SCRIPT_ID}-search-results li > span {
            width: 40px;
            height: 60px;
            border-radius: 6px;
            object-fit: cover;
            background: #1e293b;
        }

        .${SCRIPT_ID}-search-results strong {
            display: block;
            color: #f8fafc;
            font: 700 13px/1.3 Arial, sans-serif;
            overflow: hidden;
            text-overflow: ellipsis;
            white-space: nowrap;
        }

        .${SCRIPT_ID}-search-results small {
            color: #94a3b8;
            font: 11px/1.4 Arial, sans-serif;
        }

        .${SCRIPT_ID}-stats {
            position: absolute;
            top: 12px;
            left: 12px;
            z-index: 1000002;
            margin: 0;
            padding: 8px 10px;
            border-radius: 8px;
            background: rgba(0, 0, 0, 0.75);
            color: #e2e8f0;
            font: 12px/1.45 Consolas, 'Courier New', monospace;
            white-space: pre;
            pointer-events: none;
        }

        .${SCRIPT_ID}-buffering {
            position: absolute;
            top: 50%;
            left: 50%;
            z-index: 1000001;
            display: flex;
            flex-direction: column;
            align-items: center;
            gap: 8px;
            padding: 16px 20px;
            border-radius: 16px;
            background: rgba(2, 6, 23, 0.72);
            color: #f8fafc;
            font: 14px/1.2 Arial, sans-serif;
            text-align: center;
            pointer-events: none;
            transform: translate(-50%, -50%);
        }

        .${SCRIPT_ID}-buffering-spinner {
            width: 40px;
            height: 40px;
            border: 4px solid rgba(248, 250, 252, 0.22);
            border-top-color: #38bdf8;
            border-radius: 50%;
            animation: ${SCRIPT_ID}-buffering-spin 0.8s linear infinite;
        }

        .${SCRIPT_ID}-buffering[data-kind="stalled"] .${SCRIPT_ID}-buffering-spinner {
            border-top-color: #f59e0b;
        }

        .${SCRIPT_ID}-buffering small {
            color: #cbd5e1;
            font-size: 12px;
        }

        @keyframes ${SCRIPT_ID}-buffering-spin {
            to {
                transform: rotate(360deg);
            }
        }

        .${SCRIPT_ID}-autonext {
            position: absolute;
            right: 24px;
            bottom: 72px;
            z-index: 1000001;
            display: flex;
            align-items: center;
            gap: 10px;
            padding: 12px 14px;
            border: 1px solid rgba(255, 255, 255, 0.18);
            border-radius: 14px;
            background: rgba(2, 6, 23, 0.88);
            color: #f8fafc;
            font: 14px/1.3 Arial, sans-serif;
            box-shadow: 0 14px 34px rgba(0, 0, 0, 0.5);
        }

        .${SCRIPT_ID}-autonext p {
            margin: 0;
        }

        .${SCRIPT_ID}-autonext button,
        .${SCRIPT_ID}-intro button {
            border: 1px solid rgba(255, 255, 255, 0.24);
            border-radius: 999px;
            padding: 7px 12px;
            background: rgba(15, 23, 42, 0.9);
            color: #f8fafc;
            font: 700 12px/1 Arial, sans-serif;
            cursor: pointer;
        }

        .${SCRIPT_ID}-autonext .${SCRIPT_ID}-autonext-play,
        .${SCRIPT_ID}-intro .${SCRIPT_ID}-intro-skip {
            border-color: transparent;
            background: #f8fafc;
            color: #020617;
        }

        .${SCRIPT_ID}-intro {
            position: absolute;
            right: 24px;
            bottom: 72px;
            z-index: 1000000;
            display: flex;
            flex-direction: column;
            align-items: flex-end;
            gap: 8px;
            pointer-events: none;
        }

        .${SCRIPT_ID}-intro > * {
            pointer-events: auto;
        }

        .${SCRIPT_ID}-intro .${SCRIPT_ID}-intro-skip {
            padding: 10px 18px;
            font-size: 14px;
            box-shadow: 0 10px 26px rgba(0, 0, 0, 0.45);
        }

        /* Sections added to the site's own player settings menu (the control bar gear). The
           site fixes that menu at 232px and its .video-js button rules override display and
           borders, hence the !important overrides below. */
        #video_player .vjs-settings-quality-menu {
            height: auto !important;
            max-height: min(60vh, 520px) !important;
            overflow-y: auto !important;
            scrollbar-width: thin;
        }

        #video_player .${SCRIPT_ID}-player-menu-toggle {
            display: flex !important;
            width: 100% !important;
        }

        #video_player .${SCRIPT_ID}-player-menu-toggle[role="menuitemcheckbox"]::after {
            display: block !important;
        }

        #video_player .${SCRIPT_ID}-player-menu-button,
        #video_player .${SCRIPT_ID}-player-menu-chips button {
            border: 1px solid rgba(255, 255, 255, 0.24) !important;
        }

        #video_player .${SCRIPT_ID}-player-menu-chips button[data-active="true"] {
            border-color: transparent !important;
        }

        #video_player .${SCRIPT_ID}-player-menu-heading {
            text-align: left !important;
        }

        .${SCRIPT_ID}-player-menu {
            padding: 4px 0 8px;
            text-align: left;
        }

        .${SCRIPT_ID}-player-menu-section {
            padding: 8px 0 4px;
            border-top: 1px solid rgba(255, 255, 255, 0.1);
        }

        .${SCRIPT_ID}-player-menu-heading {
            margin: 4px 16px 6px;
            color: rgba(255, 255, 255, 0.55);
            font: 700 10px/1.2 Arial, sans-serif;
            text-transform: uppercase;
            letter-spacing: 0.06em;
        }

        .${SCRIPT_ID}-player-menu-toggle {
            display: flex;
            width: 100%;
            align-items: center;
            justify-content: space-between;
            gap: 16px;
            margin: 0;
            padding: 7px 16px;
            border: 0;
            background: transparent;
            color: #fff;
            font: 700 12px/1.2 Arial, sans-serif;
            text-align: left;
            cursor: pointer;
        }

        .${SCRIPT_ID}-player-menu-toggle:hover,
        .${SCRIPT_ID}-player-menu-toggle:focus-visible {
            background: rgba(255, 255, 255, 0.1);
            outline: none;
        }

        /* A small switch on the right, mirroring the on/off state. */
        .${SCRIPT_ID}-player-menu-toggle[role="menuitemcheckbox"]::after {
            content: '';
            flex: 0 0 auto;
            width: 28px;
            height: 16px;
            border-radius: 999px;
            background: rgba(255, 255, 255, 0.25)
                radial-gradient(circle at 8px 50%, #fff 5px, transparent 5.5px);
            transition: background 0.15s ease;
        }

        .${SCRIPT_ID}-player-menu-toggle[aria-checked="true"]::after {
            background: #2563eb radial-gradient(circle at 20px 50%, #fff 5px, transparent 5.5px);
        }

        .${SCRIPT_ID}-player-menu-chips {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            padding: 2px 16px 4px;
        }

        .${SCRIPT_ID}-player-menu-chips button {
            min-width: 44px;
            padding: 5px 8px;
            border: 1px solid rgba(255, 255, 255, 0.2);
            border-radius: 999px;
            background: transparent;
            color: #fff;
            font: 700 11px/1 Arial, sans-serif;
            cursor: pointer;
        }

        .${SCRIPT_ID}-player-menu-chips button:hover {
            border-color: rgba(255, 255, 255, 0.5);
        }

        .${SCRIPT_ID}-player-menu-chips button[data-active="true"] {
            border-color: transparent;
            background: #fff;
            color: #111;
        }

        .${SCRIPT_ID}-player-menu-row {
            display: flex;
            flex-wrap: wrap;
            align-items: center;
            gap: 8px;
            padding: 5px 16px;
            color: #fff;
            font: 700 12px/1.2 Arial, sans-serif;
        }

        .${SCRIPT_ID}-player-menu-row > span {
            min-width: 52px;
        }

        .${SCRIPT_ID}-player-menu-row em {
            color: rgba(255, 255, 255, 0.7);
            font-style: normal;
        }

        .${SCRIPT_ID}-player-menu-button {
            padding: 5px 10px;
            border: 1px solid rgba(255, 255, 255, 0.24);
            border-radius: 999px;
            background: transparent;
            color: #fff;
            font: 700 11px/1 Arial, sans-serif;
            cursor: pointer;
        }

        .${SCRIPT_ID}-player-menu-button:hover {
            background: rgba(255, 255, 255, 0.12);
        }

        .${SCRIPT_ID}-intro-toast {
            margin: 0;
            padding: 6px 10px;
            border-radius: 8px;
            background: rgba(2, 6, 23, 0.86);
            color: #f8fafc;
            font: 12px/1.3 Arial, sans-serif;
        }

        .${SCRIPT_ID}-intro [hidden],
        .${SCRIPT_ID}-intro-toast[hidden] {
            display: none !important;
        }

        .${SCRIPT_ID}-watch-badge {
            display: inline-flex;
            align-items: center;
            gap: 6px;
            padding: 5px 8px;
            border-radius: 999px;
            font-size: 11px;
            font-weight: 700;
            letter-spacing: 0.03em;
            white-space: nowrap;
        }

        .${SCRIPT_ID}-watch-badge[data-state="new"] {
            background: rgba(249, 115, 22, 0.18);
            color: #fdba74;
        }

        .${SCRIPT_ID}-watch-badge[data-state="watched"] {
            background: rgba(34, 197, 94, 0.18);
            color: #86efac;
        }

        .${SCRIPT_ID}-watch-badge[data-state="pending"] {
            background: rgba(148, 163, 184, 0.18);
            color: #cbd5e1;
        }

        .${SCRIPT_ID}-watch-actions {
            display: flex;
            flex-wrap: wrap;
            gap: 6px;
            margin-top: auto;
        }

        .${SCRIPT_ID}-poster-icon-button {
            position: absolute;
            top: 8px;
            z-index: 3;
            display: inline-flex;
            align-items: center;
            justify-content: center;
            width: 30px;
            height: 30px;
            border: 1px solid rgba(226, 232, 240, 0.28);
            border-radius: 50%;
            padding: 0;
            background: rgba(15, 23, 42, 0.88);
            color: #f8fafc;
            font: 800 18px/1 Arial, sans-serif;
            box-shadow: 0 8px 22px rgba(0, 0, 0, 0.32);
            cursor: pointer;
            opacity: 0;
            transform: translateY(-3px);
            transition: opacity 0.14s ease, transform 0.14s ease, border-color 0.14s ease, background 0.14s ease;
        }

        .${SCRIPT_ID}-poster-check-button {
            left: 8px;
            color: #bbf7d0;
        }

        .${SCRIPT_ID}-poster-playlist-button {
            left: 50%;
            transform: translate(-50%, -3px);
            color: #bfdbfe;
        }

        .${SCRIPT_ID}-poster-remove-button {
            right: 8px;
            color: #fecdd3;
        }

        .${SCRIPT_ID}-watch-item:hover .${SCRIPT_ID}-poster-icon-button,
        .${SCRIPT_ID}-watch-item:focus-within .${SCRIPT_ID}-poster-icon-button {
            opacity: 1;
            transform: translateY(0);
        }

        .${SCRIPT_ID}-watch-item:hover .${SCRIPT_ID}-poster-playlist-button,
        .${SCRIPT_ID}-watch-item:focus-within .${SCRIPT_ID}-poster-playlist-button {
            transform: translate(-50%, 0);
        }

        .${SCRIPT_ID}-poster-check-button:hover {
            border-color: rgba(134, 239, 172, 0.72);
            background: rgba(22, 101, 52, 0.92);
        }

        .${SCRIPT_ID}-poster-remove-button:hover {
            border-color: rgba(251, 113, 133, 0.72);
            background: rgba(127, 29, 29, 0.92);
        }

        .${SCRIPT_ID}-poster-playlist-button:hover {
            border-color: rgba(147, 197, 253, 0.72);
            background: rgba(30, 64, 175, 0.92);
        }

        .${SCRIPT_ID}-poster-icon-button[disabled] {
            cursor: not-allowed;
            opacity: 0;
        }

        .${SCRIPT_ID}-poster-icon-button svg {
            width: 16px;
            height: 16px;
            fill: currentColor;
        }

        .${SCRIPT_ID}-playlist-play-button[data-active="true"] {
            border-color: rgba(251, 113, 133, 0.64);
            color: #fecdd3;
        }

        .${SCRIPT_ID}-watch-item[data-view="list"] .${SCRIPT_ID}-poster-icon-button {
            top: 6px;
            width: 20px;
            height: 20px;
            font-size: 13px;
        }

        .${SCRIPT_ID}-watch-item[data-view="list"] .${SCRIPT_ID}-poster-icon-button svg {
            width: 12px;
            height: 12px;
        }

        .${SCRIPT_ID}-watch-item[data-view="list"] .${SCRIPT_ID}-poster-check-button {
            left: 5px;
        }

        .${SCRIPT_ID}-watch-item[data-view="list"] .${SCRIPT_ID}-poster-remove-button {
            right: 5px;
        }

        .${SCRIPT_ID}-button,
        .${SCRIPT_ID}-link-button {
            border: 1px solid rgba(148, 163, 184, 0.2);
            border-radius: 999px;
            padding: 5px 10px;
            background: rgba(30, 41, 59, 0.9);
            color: #e2e8f0;
            font: 600 11px/1 Arial, sans-serif;
            cursor: pointer;
            text-decoration: none;
            white-space: nowrap;
        }

        .${SCRIPT_ID}-open-link {
            font-size: 11px;
            padding: 6px 10px;
        }

        .${SCRIPT_ID}-button:hover,
        .${SCRIPT_ID}-link-button:hover {
            border-color: rgba(96, 165, 250, 0.65);
            color: #f8fafc;
        }

        .${SCRIPT_ID}-button[disabled] {
            cursor: wait;
            opacity: 0.65;
        }

        .${SCRIPT_ID}-danger-button:hover {
            border-color: rgba(251, 113, 133, 0.7);
        }

        #${UI_ROOT_ID}-footer {
            margin-top: auto;
            padding-top: 16px;
            color: #94a3b8;
            font: 12px/1.45 Arial, sans-serif;
            overflow-wrap: anywhere;
        }

        .${SCRIPT_ID}-episode-card-title {
            min-height: 20px;
            margin: 0 0 8px !important;
            overflow: hidden;
            white-space: nowrap;
            text-overflow: ellipsis;
            color: #fcd34d !important;
            font: 600 14px/20px Nunito, Arial, sans-serif !important;
        }

        /* Sits on the poster, like the home page's "+ Movie" pill, so the show name gets the
           card's full width. */
        .${SCRIPT_ID}-episode-watch-button {
            position: absolute;
            top: 8px;
            left: 8px;
            z-index: 5;
            border: 0;
            border-radius: 999px;
            padding: 6px 9px;
            background: rgba(15, 23, 42, 0.92);
            color: #e2e8f0;
            font: 700 12px/1 Arial, sans-serif;
            box-shadow: 0 10px 26px rgba(0, 0, 0, 0.28);
            cursor: pointer;
        }

        .${SCRIPT_ID}-episode-watch-button[data-state="watching"] {
            background: rgba(30, 64, 175, 0.92);
            color: #dbeafe;
        }

        .${SCRIPT_ID}-episode-watch-button[data-state="watching-new"] {
            background: rgba(194, 65, 12, 0.95);
            color: #ffedd5;
        }

        .${SCRIPT_ID}-episode-watch-button[data-state="adding"] {
            cursor: wait;
            opacity: 0.8;
        }

        .${SCRIPT_ID}-shows-list-marker-button {
            position: absolute;
            left: 12px;
            bottom: 12px;
            z-index: 6;
            border: 0;
            border-radius: 999px;
            padding: 8px 10px;
            background: rgba(15, 23, 42, 0.92);
            color: #f8fafc;
            font: 700 12px/1 Arial, sans-serif;
            box-shadow: 0 10px 26px rgba(0, 0, 0, 0.28);
            cursor: pointer;
            opacity: 0;
            pointer-events: none;
            transform: translateY(4px);
            transition: opacity 0.14s ease, transform 0.14s ease, background 0.14s ease;
        }

        .episode-item:hover .${SCRIPT_ID}-shows-list-marker-button,
        .episode-item:focus-within .${SCRIPT_ID}-shows-list-marker-button {
            opacity: 1;
            pointer-events: auto;
            transform: translateY(0);
        }

        .${SCRIPT_ID}-shows-list-marker-button:hover,
        .${SCRIPT_ID}-shows-list-marker-button[data-state="current"] {
            background: rgba(202, 138, 4, 0.96);
            color: #fef9c3;
        }

        .episode-item.${SCRIPT_ID}-shows-list-marker img {
            outline: 4px solid #facc15 !important;
            outline-offset: -4px;
            border-radius: 6px;
            box-shadow: 0 0 0 2px rgba(0, 0, 0, 0.5), 0 0 22px rgba(250, 204, 21, 0.7);
        }

        .episode-item.${SCRIPT_ID}-shows-list-marker {
            filter: drop-shadow(0 0 16px rgba(250, 204, 21, 0.45));
        }

        .${SCRIPT_ID}-show-view-watch-wrap {
            margin-top: 14px;
        }

        .${SCRIPT_ID}-show-view-watch-button {
            display: inline-flex;
            align-items: center;
            justify-content: center;
            gap: 8px;
            min-height: 44px;
            border: 1px solid rgba(148, 163, 184, 0.28);
            border-radius: 999px;
            padding: 10px 16px;
            background: rgba(15, 23, 42, 0.92);
            color: #f8fafc;
            font: 700 13px/1 Arial, sans-serif;
            cursor: pointer;
            transition: transform 0.14s ease, border-color 0.14s ease, background 0.14s ease;
        }

        .${SCRIPT_ID}-show-view-watch-button:hover {
            transform: translateY(-1px);
            border-color: rgba(96, 165, 250, 0.65);
        }

        .${SCRIPT_ID}-show-view-watch-button[data-state="watching"] {
            background: rgba(30, 64, 175, 0.92);
            color: #dbeafe;
        }

        .${SCRIPT_ID}-show-view-watch-button[data-state="watching-new"] {
            background: rgba(194, 65, 12, 0.95);
            color: #ffedd5;
        }

        .${SCRIPT_ID}-show-view-watch-button[data-state="adding"] {
            cursor: wait;
            opacity: 0.8;
        }

        @media (max-width: 1400px) {
            #${UI_ROOT_ID}-watchlist-list,
            #${UI_ROOT_ID}-playlist-list {
                grid-template-columns: repeat(5, 1fr);
            }
        }

        @media (max-width: 1100px) {
            #${UI_ROOT_ID}-watchlist-list,
            #${UI_ROOT_ID}-playlist-list {
                grid-template-columns: repeat(4, 1fr);
            }
        }

        @media (max-width: 850px) {
            #${UI_ROOT_ID}-content {
                display: flex;
                flex-direction: column;
            }

            #${UI_ROOT_ID}-settings-panel {
                border-bottom: 1px solid rgba(148, 163, 184, 0.12);
                border-right: none;
                padding-bottom: 16px;
                padding-right: 0;
            }

            #${UI_ROOT_ID}-watchlist-list,
            #${UI_ROOT_ID}-playlist-list {
                grid-template-columns: repeat(3, 1fr);
            }
        }

        @media (max-width: 640px) {
            #${UI_ROOT_ID}-watchlist-list,
            #${UI_ROOT_ID}-playlist-list {
                grid-template-columns: repeat(2, 1fr);
                gap: 10px;
            }

            #${UI_ROOT_ID}-modal {
                width: 100vw;
                height: 100vh;
                border-radius: 0;
            }
        }
    `;
}
