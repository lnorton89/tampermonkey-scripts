import { ensureStyle } from '@userscripts/core';
import { SCRIPT_ID, SITE_THEME_STYLE_ID } from '../config/constants';
import { appState } from '../core/state';

// Restyles LookMovie's own pages: wider layout on big screens, responsive poster grids,
// a calmer background and no premium upsell links.
const SITE_THEME_CSS = `
  body {
    background: #020d18 !important;
  }

  .hero.common-hero,
  .ht-footer {
    background-image: linear-gradient(180deg, #0a1b2e 0%, #020d18 70%) !important;
  }

  header.ht-header {
    position: sticky !important;
    top: 0;
    /* Solid rather than backdrop-filter: a blur over playing video is redone every frame and
       can keep Chrome from using its fast video overlay path, which lagged fullscreen playback. */
    background: rgba(2, 13, 24, 0.96) !important;
    border-bottom: 1px solid rgba(148, 163, 184, 0.12);
  }

  @media (min-width: 1400px) {
    .container {
      max-width: min(1760px, calc(100vw - 96px)) !important;
      width: auto !important;
    }
  }

  .flex-wrap-movielist {
    display: grid !important;
    grid-template-columns: repeat(auto-fill, minmax(190px, 1fr));
    gap: 30px 22px;
  }

  .flex-wrap-movielist > .movie-item-style-2 {
    width: auto !important;
    height: auto !important;
    margin: 0 !important;
  }

  /* The site sizes this box with height: 0 + padding-bottom: 150%; drop that padding so the
     aspect-ratio box has a real height, and pin the image to it. */
  .movie-item-style-2 .image__placeholder {
    width: 100% !important;
    height: auto !important;
    padding: 0 !important;
    aspect-ratio: 2 / 3;
    overflow: hidden;
    border-radius: 12px;
    box-shadow: 0 10px 24px rgba(0, 0, 0, 0.35);
    transition: transform 0.18s ease, box-shadow 0.18s ease;
  }

  .movie-item-style-2 .image__placeholder img {
    position: absolute;
    inset: 0;
    margin: 0 !important;
    width: 100% !important;
    height: 100% !important;
    object-fit: cover;
  }

  .movie-item-style-2:hover .image__placeholder {
    transform: translateY(-4px);
    box-shadow: 0 16px 34px rgba(0, 0, 0, 0.5), 0 0 0 2px rgba(56, 189, 248, 0.55);
  }

  .movie-item-style-2 .mv-item-infor {
    padding-top: 8px;
  }

  .movie-item-style-2 .mv-item-infor h6,
  .movie-item-style-2 .mv-item-infor a {
    font-size: 14px !important;
    line-height: 1.35 !important;
  }

  .tv-episodes-list {
    display: grid !important;
    grid-template-columns: repeat(auto-fill, minmax(400px, 1fr));
    gap: 20px;
  }

  @media (min-width: 1400px) {
    .tv-episodes-list {
      grid-template-columns: repeat(4, minmax(0, 1fr));
    }
  }

  .tv-episodes-list > .episode-item {
    width: auto !important;
    max-width: none !important;
    margin: 0 !important;
  }

  /* The site's show name is small dim-blue text and its description light grey. The show name
     takes the home page's title style (bold white uppercase Dosis), larger, with the episode
     number and a normal-weight description in one font below it. */
  .tv-episodes-list .episode-item .mv-item-infor {
    padding: 14px 16px !important;
  }

  .tv-episodes-list .episode-item .mv-item-infor h6,
  .tv-episodes-list .episode-item .mv-item-infor h6 a {
    margin: 0 0 6px !important;
    color: #fff !important;
    font: 700 19px/24px Dosis, Arial, sans-serif !important;
    text-transform: uppercase;
    letter-spacing: 0.02em;
  }

  .tv-episodes-list .episode-item .mv-item-infor h6 {
    overflow: hidden;
    white-space: nowrap;
    text-overflow: ellipsis;
  }

  .tv-episodes-list .episode-item .mv-item-infor h6 a {
    margin: 0 !important;
  }

  .tv-episodes-list .episode-item .mv-item-infor h5 {
    margin: 0 0 4px !important;
    color: #7dd3fc !important;
    font: 700 15px/20px Nunito, Arial, sans-serif !important;
  }

  /* The poster alone sets each card's height. contain: size stops the text column from adding
     to it, so episode titles and buttons added after load can't resize cards (or their rows). */
  .tv-episodes-list .episode-item .mv-item-infor {
    contain: size;
    align-self: stretch !important;
    min-width: 0;
    overflow: hidden;
  }

  .tv-episodes-list .episode-item .mv-item-infor p.describe {
    display: -webkit-box !important;
    -webkit-box-orient: vertical;
    -webkit-line-clamp: 3;
    max-height: none !important;
    color: #cbd5e1 !important;
    font: 400 14px/20px Nunito, Arial, sans-serif !important;
    overflow: hidden !important;
  }

  .tv-episodes-list .episode-item {
    border-radius: 12px;
    overflow: hidden;
    transition: background 0.18s ease, box-shadow 0.18s ease;
  }

  .tv-episodes-list .episode-item:hover {
    box-shadow: 0 0 0 2px rgba(56, 189, 248, 0.45);
  }

  /* The site only sometimes reveals its slider; the in-theaters grid replaces it. */
  .hero-slider {
    display: none !important;
  }

  .${SCRIPT_ID}-in-theaters {
    margin-bottom: 40px;
  }

  .${SCRIPT_ID}-in-theaters .flex-wrap-movielist[data-expanded='false'] .${SCRIPT_ID}-in-theaters-extra {
    display: none !important;
  }

  .${SCRIPT_ID}-in-theaters-toggle {
    display: block;
    margin: 28px auto 0;
    padding: 10px 22px;
    border: 1px solid rgba(148, 163, 184, 0.3);
    border-radius: 999px;
    background: rgba(15, 23, 42, 0.85);
    color: #f8fafc;
    font: 700 13px/1 Arial, sans-serif;
    cursor: pointer;
  }

  .${SCRIPT_ID}-in-theaters-toggle:hover {
    border-color: rgba(56, 189, 248, 0.6);
  }

  a[href="/premium.html"] {
    display: none !important;
  }
`;

export function syncSiteTheme(): void {
  if (!appState.settings.siteTheme) {
    document.getElementById(SITE_THEME_STYLE_ID)?.remove();
    return;
  }

  ensureStyle(SITE_THEME_STYLE_ID, SITE_THEME_CSS);
}
