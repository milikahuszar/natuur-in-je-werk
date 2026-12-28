/*
 * NATUUR IN JE WERK — HOMEPAGE
 * Vijf blokken, inclusief uitleg en roadmap onder de hero.
 * De bestaande footer blijft in index.html.
 */

import { getFeaturedProjects } from "./data.js";

const HERO_VIDEO_URL = "./videos/hero-natuur.mp4.mov";
const PROJECT_START_URL = "./projectstart.html";
const PROJECT_CARDS_URL = `${PROJECT_START_URL}#ambassadeurskaarten`;
const PROJECT_RANDOM_CARD_URL =
  `${PROJECT_START_URL}?kaart=willekeurig#ambassadeurskaarten`;

const FEATURED_AMBASSADORS = [
  {
    id: "eekhoorn",
    name: "De Eekhoorn",
    habitat: "Bossen & houtwallen",
    image: "./images/Eekhoorn.jpg",
    trigger: "Oude bomen? Check voor je kapt."
  },
  {
    id: "bever",
    name: "De Bever",
    habitat: "Rivieren, beken & uiterwaarden",
    image: "./images/Bever.jpg",
    trigger: "Water in je plan? Voorkom gedoe."
  },
  {
    id: "grutto",
    name: "De Grutto",
    habitat: "Natte graslanden & veenweiden",
    image: "./images/Grutto.jpg",
    trigger: "Open terrein? Check broedrust."
  },
  {
    id: "zandhagedis",
    name: "De Zandhagedis",
    habitat: "Heide & zandgronden",
    image: "./images/Zandhagedis.jpg",
    trigger: "Zand of warmte? Check risico's."
  }
];

let cleanupHero = null;

function createElement(tag, className = "", text = "") {
  const element = document.createElement(tag);
  if (className) element.className = className;
  if (text !== "") element.textContent = text;
  return element;
}

function createLink(text, href, className = "") {
  const link = createElement("a", className, text);
  link.setAttribute("href", href);
  return link;
}

function createEditorialHeading(id, strongText, lightText, className = "") {
  const heading = createElement(
    "h2", `${className} home-editorial-title`.trim()
  );
  heading.id = id;
  heading.append(
    createElement("span", "home-title-strong", strongText + " "),
    createElement("span", "home-title-light", lightText)
  );
  return heading;
}

function ensureHomeStyles() {
  const styleId = "home-ambassador-teaser-styles";
  let style = document.getElementById(styleId);

  if (!style) {
    style = document.createElement("style");
    style.id = styleId;
    document.head.append(style);
  }

  style.textContent = `
    #view-home {
      --home-navy: var(--color-navy, #1B364C);
      --home-lime: var(--color-lime, #DDF067);
      --home-white: var(--color-white, #FFFFFF);
      --home-canvas: var(--color-canvas, #F4F6F5);
      --home-muted: var(--color-muted, #475569);
      --home-on-dark: var(--color-on-dark, #E2E8F0);
      --home-width: 1152px;
      --home-gutter: 24px;
      --home-space: 80px;

      width: 100%;
      max-width: none;
      margin: 0;
      padding: 0;
      background: var(--home-white);
      color: var(--home-navy);
    }

    #view-home,
    #view-home *,
    #view-home *::before,
    #view-home *::after {
      box-sizing: border-box;
    }

    #view-home:not([hidden]) { display: block; }
    #view-home[hidden],
    #view-home [hidden] { display: none !important; }

    #view-home .home-inner {
      width: 100%;
      min-width: 0;
      max-width: var(--home-width);
      margin-inline: auto;
      padding-inline: var(--home-gutter);
    }

    #view-home .home-action {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 48px;
      max-width: 100%;
      padding: 13px 22px;
      border: 1px solid transparent;
      border-radius: 4px;
      font-family: var(--font-body, system-ui, sans-serif);
      font-size: 0.9375rem;
      font-weight: 650;
      line-height: 1.5;
      text-align: center;
      text-decoration: none;
      transition: box-shadow 180ms ease, background-color 180ms ease;
    }

    #view-home .home-action-lime,
    #view-home .home-action-lime:hover {
      border-color: var(--home-lime);
      background: var(--home-lime);
      color: var(--home-navy);
    }

    #view-home .home-action-lime:hover {
      box-shadow: 0 5px 16px rgb(27 54 76 / 16%);
    }

    #view-home .home-action-outline {
      border-color: rgb(255 255 255 / 65%);
      background: transparent;
      color: var(--home-white);
    }

    #view-home .home-action-outline:hover {
      border-color: var(--home-white);
      background: rgb(255 255 255 / 10%);
      color: var(--home-white);
    }

    #view-home .home-action-navy,
    #view-home .home-action-navy:hover {
      border-color: var(--home-navy);
      background: var(--home-navy);
      color: var(--home-white);
    }

    #view-home .home-action-navy:hover {
      box-shadow: 0 5px 16px rgb(27 54 76 / 20%);
    }

    #view-home a:focus-visible,
    #view-home button:focus-visible {
      outline: 3px solid var(--home-navy);
      outline-offset: 5px;
    }

    #view-home .home-video-hero a:focus-visible,
    #view-home .home-video-hero button:focus-visible,
    #view-home .home-ambassador-teaser a:focus-visible {
      outline-color: var(--home-lime);
    }

    /* 1. Hero met video, foto als terugval en donkere gradient. */
    #view-home > .home-video-hero {
      position: relative;
      isolation: isolate;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto 1fr 1fr;
      align-items: stretch;
      width: 100%;
      max-width: none;
      min-height: 0;
      margin: 0;
      padding: 0;
      overflow: visible;
      border: 0;
      border-radius: 0;
      background: var(--home-white);
      color: var(--home-white);
    }

    #view-home .home-video-media {
      position: relative;
      inset: auto;
      grid-column: 1;
      grid-row: 1 / 3;
      align-self: stretch;
      z-index: 0;
      width: 100%;
      overflow: hidden;
      background: var(--home-navy);
    }

    #view-home .home-video-fallback,
    #view-home .home-video-background {
      position: absolute;
      inset: 0;
      display: block;
      width: 100%;
      height: 100%;
      max-width: none;
      object-fit: cover;
      object-position: center;
    }

    #view-home .home-video-overlay {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(
          0deg,
          rgb(27 54 76 / 82%) 0%,
          rgb(27 54 76 / 0%) 48%
        ),
        linear-gradient(
          90deg,
          rgb(27 54 76 / 88%) 0%,
          rgb(27 54 76 / 66%) 55%,
          rgb(27 54 76 / 30%) 100%
        );
    }

    #view-home .home-video-content {
      position: relative;
      grid-column: 1;
      grid-row: 1;
      z-index: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-height: clamp(380px, 52vh, 560px);
      padding: 96px 24px 72px;
    }

    #view-home .home-video-content h1 {
      max-width: 900px;
      margin: 0;
      color: var(--home-white);
      font-size: clamp(2.4rem, 5.2vw, 4.25rem);
      line-height: 1.08;
      letter-spacing: -0.035em;
      text-wrap: balance;
    }

    #view-home .home-video-intro {
      max-width: 100%;
      margin: 0;
      color: var(--home-navy);
      font-family: var(--font-body, system-ui, sans-serif);
      font-size: 1.0625rem;
      line-height: 1.7;
      text-wrap: pretty;
    }

    #view-home .home-video-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-start;
      gap: 12px;
      margin: 22px 0 0;
      padding: 0;
    }

    #view-home .home-video-controls {
      position: relative;
      inset: auto;
      grid-column: 1;
      grid-row: 1 / 3;
      justify-self: start;
      align-self: end;
      z-index: 2;
      margin: 0 0 20px max(24px, calc(50% - 552px));
      padding: 0;
    }

    #view-home .home-video-toggle {
      min-height: 38px;
      padding: 8px 12px;
      border: 1px solid rgb(255 255 255 / 40%);
      border-radius: 9px;
      background: rgb(27 54 76 / 65%);
      color: var(--home-white);
      font: 400 0.75rem/1.5 var(--font-body, system-ui, sans-serif);
      cursor: pointer;
    }

    #view-home .home-video-status {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      padding: 0;
      overflow: hidden;
      clip-path: inset(50%);
      border: 0;
      white-space: nowrap;
    }

    /* 2. Uitleg en roadmap, direct onder de hero. */
    #view-home > .home-roadmap {
      display: block;
      width: 100%;
      max-width: none;
      margin: 0;
      padding: 64px 0;
      border: 0;
      border-radius: 0;
      background: var(--home-white);
      color: var(--home-navy);
    }

    #view-home .home-roadmap > .home-inner {
      max-width: 1152px;
    }

    #view-home .home-roadmap-heading {
      margin: 0;
      text-align: center;
    }

    #view-home .home-roadmap-eyebrow {
      display: inline-block;
      margin: 0 0 18px;
      padding: 6px 11px;
      border-radius: 999px;
      background: var(--home-lime);
      color: var(--home-navy);
      font: 700 0.625rem/1.5 var(--font-body, system-ui, sans-serif);
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    #view-home .home-roadmap-title {
      max-width: 900px;
      margin: 0 auto 16px;
      color: var(--home-navy);
      font-size: clamp(1.75rem, 3.2vw, 2.25rem);
      font-weight: 700;
      line-height: 1.25;
      letter-spacing: -0.025em;
      text-wrap: balance;
    }

    #view-home .home-roadmap-intro {
      max-width: 820px;
      margin: 0 auto;
      color: var(--home-muted);
      font-size: 1rem;
      line-height: 1.75;
      text-wrap: pretty;
    }

    #view-home .home-roadmap-steps {
      position: relative;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      align-items: start;
      gap: 32px;
      margin: 44px 0 0;
      padding: 0;
      list-style: none;
    }

    #view-home .home-roadmap-steps::before {
      content: "";
      position: absolute;
      top: 28px;
      right: 16.6667%;
      left: 16.6667%;
      height: 1px;
      background: rgb(27 54 76 / 16%);
      pointer-events: none;
    }

    #view-home .home-roadmap-step {
      display: flex;
      flex-direction: column;
      align-items: center;
      min-width: 0;
      margin: 0;
      padding: 0;
      text-align: center;
    }

    #view-home .home-roadmap-number {
      position: relative;
      z-index: 1;
      display: grid;
      place-items: center;
      flex: 0 0 56px;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: var(--home-lime);
      color: var(--home-navy);
      box-shadow: 0 0 0 8px var(--home-white);
      font: 700 1rem/1 var(--font-body, system-ui, sans-serif);
      font-variant-numeric: tabular-nums;
    }

    #view-home .home-roadmap-step-title {
      margin: 20px 0 8px;
      color: var(--home-navy);
      font-family: var(--font-body, system-ui, sans-serif);
      font-size: 1.0625rem;
      font-weight: 700;
      line-height: 1.4;
    }

    #view-home .home-roadmap-step-text {
      max-width: 260px;
      margin: 0;
      color: var(--home-muted);
      font-size: 0.9375rem;
      line-height: 1.7;
      text-wrap: pretty;
    }

    /* 3. Ambassadeurs. */
    #view-home > .home-ambassador-teaser {
      width: 100%;
      max-width: none;
      margin: 0;
      padding: var(--home-space) 0;
      border: 0;
      border-radius: 0;
      background: var(--home-navy);
      color: var(--home-white);
    }

    #view-home .home-ambassador-heading {
      display: block;
      margin: 0 0 36px;
    }

    #view-home .home-ambassador-eyebrow {
      display: inline-block;
      margin: 0 0 18px;
      padding: 6px 11px;
      border-radius: 999px;
      background: var(--home-lime);
      color: var(--home-navy);
      font: 700 0.625rem/1.5 var(--font-body, system-ui, sans-serif);
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    #view-home .home-ambassador-heading h2 {
      max-width: none;
      margin: 0 0 14px;
      color: var(--home-white);
    }

    #view-home .home-ambassador-intro {
      width: 100%;
      max-width: none;
      margin: 0;
      color: var(--home-on-dark);
      font-size: 1rem;
      line-height: 1.7;
      text-wrap: pretty;
    }

    #view-home .home-ambassador-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      grid-auto-rows: 1fr;
      align-items: stretch;
      gap: 24px;
    }

    #view-home .home-ambassador-card {
      display: flex;
      flex-direction: column;
      align-self: stretch;
      width: 100%;
      min-width: 0;
      height: 100%;
      margin: 0;
      padding: 10px 10px 0;
      overflow: hidden;
      border: 1px solid rgb(255 255 255 / 70%);
      border-radius: 16px;
      background: var(--home-white);
      color: var(--home-navy);
      text-align: center;
      text-decoration: none;
      box-shadow: 0 6px 18px rgb(0 0 0 / 10%);
      transition: transform 180ms ease, box-shadow 180ms ease;
    }

    #view-home .home-ambassador-card:hover {
      transform: translateY(-4px);
      background: var(--home-white);
      color: var(--home-navy);
      box-shadow: 0 16px 30px rgb(0 0 0 / 20%);
    }

    #view-home .home-ambassador-image {
      display: block;
      flex-shrink: 0;
      width: 100%;
      height: auto;
      aspect-ratio: 4 / 5;
      border-radius: 12px;
      background: var(--home-canvas);
      object-fit: cover;
      object-position: center;
    }

    #view-home .home-ambassador-card-body {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      align-items: center;
      min-width: 0;
      padding: 16px 16px 24px;
    }

    #view-home .home-ambassador-name {
      margin: 0 0 6px;
      color: var(--home-navy);
      font-family: var(--font-body, system-ui, sans-serif);
      font-size: 1.125rem;
      font-weight: 700;
      line-height: 1.35;
      letter-spacing: -0.02em;
    }

    #view-home .home-ambassador-habitat {
      display: inline-block;
      flex-shrink: 0;
      max-width: 100%;
      margin: 0;
      padding: 5px 10px;
      border-radius: 999px;
      background: var(--home-lime);
      color: var(--home-navy);
      font-size: 0.7rem;
      font-weight: 500;
      line-height: 1.6;
    }

    #view-home .home-ambassador-trigger {
      position: static;
      display: block;
      width: 100%;
      max-width: 100%;
      margin: 10px 0 0;
      padding: 0;
      overflow: hidden;
      color: var(--home-muted);
      font-family: var(--font-body, system-ui, sans-serif);
      font-size: 0.75rem;
      font-weight: 400;
      line-height: 1.375;
      letter-spacing: normal;
      text-align: center;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    #view-home .home-ambassador-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 6px 32px;
      margin: 28px 0 0;
      padding: 0;
    }

    #view-home .home-ambassador-text-link {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      padding: 8px 0;
      color: var(--home-on-dark);
      font-size: 0.9375rem;
      font-weight: 500;
      line-height: 1.5;
      text-decoration: none;
      text-underline-offset: 4px;
    }

    #view-home .home-ambassador-text-link:hover {
      color: var(--home-white);
      text-decoration: underline;
      text-decoration-thickness: 1px;
    }

    /* Eén waardestrip, onderaan het lichte roadmap-blok. */
    #view-home .home-value-strip {
      display: flex;
      flex-wrap: nowrap;
      align-items: center;
      justify-content: center;
      gap: 24px 40px;
      width: 100%;
      margin: 40px 0 0;
      padding: 24px 0 0;
      border-top: 1px solid #E2E8F0;
      list-style: none;
      color: var(--home-muted);
    }

    #view-home .home-value-item {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 9px;
      min-width: 0;
      margin: 0;
      padding: 0;
      font-family: var(--font-body, system-ui, sans-serif);
      font-size: 0.875rem;
      font-weight: 400;
      line-height: 1.6;
      text-align: center;
      white-space: nowrap;
    }

    #view-home .home-value-item + .home-value-item::before {
      content: "·";
      position: absolute;
      left: -22px;
      color: var(--home-muted);
    }

    #view-home .home-value-check {
      flex: 0 0 auto;
      color: var(--home-navy);
      font-size: 0.875rem;
      line-height: 1;
    }

    /* 4. Praktijkvoorbeelden op zacht lichtgrijs. */
    #view-home > .home-featured {
      width: 100%;
      max-width: none;
      margin: 0;
      padding: var(--home-space) 0;
      border: 0;
      border-radius: 0;
      background: var(--home-canvas);
      color: var(--home-navy);
    }

    #view-home .home-featured-heading { margin: 0 0 36px; }

    #view-home .home-featured-heading h2 {
      max-width: 900px;
      margin: 0;
      color: var(--home-navy);
    }

    #view-home .home-projects-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      grid-auto-rows: 1fr;
      align-items: stretch;
      gap: 24px;
    }

    #view-home .home-featured-card {
      display: flex;
      flex-direction: column;
      align-self: stretch;
      min-width: 0;
      height: 100%;
      margin: 0;
      padding: 24px;
      overflow: hidden;
      border: 1px solid rgb(27 54 76 / 8%);
      border-radius: 4px;
      background: var(--home-white);
      box-shadow: 0 8px 24px rgb(27 54 76 / 9%);
    }

    #view-home .home-project-figure {
      flex-shrink: 0;
      width: 100%;
      aspect-ratio: 16 / 10;
      margin: 0;
      padding: 0;
      overflow: hidden;
      border-radius: 2px;
      background: var(--home-canvas);
    }

    #view-home .home-project-image {
      display: block;
      width: 100%;
      height: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
      object-position: center;
    }

    #view-home .home-project-body {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      align-items: flex-start;
      min-width: 0;
      padding: 24px 0 0;
    }

    #view-home .home-project-title {
      margin: 0 0 12px;
      color: var(--home-navy);
      font-size: 1.375rem;
      line-height: 1.3;
      letter-spacing: -0.02em;
    }

    #view-home .home-project-description {
      margin: 0 0 26px;
      color: var(--home-muted);
      font-size: 0.9375rem;
      line-height: 1.75;
    }

    #view-home .home-project-actions {
      display: flex;
      align-items: flex-end;
      width: 100%;
      margin-top: auto;
    }

    #view-home .home-project-button {
      align-self: flex-start;
      margin: 0;
    }

    #view-home .home-projects-empty {
      margin: 0;
      color: var(--home-muted);
      line-height: 1.7;
    }

    /* 5. CTA: volledige buitenste sectie, gecentreerde binnenkaart. */
    #view-home > .home-share {
      display: block;
      width: 100%;
      max-width: none;
      margin: 0;
      padding: 64px 0;
      border: 0;
      border-radius: 0;
      background: var(--home-canvas);
      color: var(--home-navy);
    }

    #view-home > .home-share > .home-inner {
      display: block;
      float: none;
      width: 100%;
      max-width: 1152px;
      margin: 0 auto;
      padding: 0 24px;
    }

    #view-home .home-share-card {
      position: relative;
      inset: auto;
      float: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 28px 40px;
      width: 100%;
      max-width: 1024px;
      margin: 0 auto;
      transform: none;
      padding: clamp(32px, 4.5vw, 48px);
      border-radius: 4px;
      background: var(--home-lime);
      color: var(--home-navy);
      text-align: left;
    }

    #view-home .home-share-copy {
      flex: 1 1 0;
      min-width: 0;
      text-align: left;
    }

    #view-home .home-share-title {
      max-width: 720px;
      margin: 0;
      color: var(--home-navy);
      text-wrap: balance;
    }

    #view-home .home-share-description {
      max-width: 630px;
      margin: 16px 0 0;
      color: var(--home-navy);
      font-size: 1rem;
      line-height: 1.75;
      text-wrap: pretty;
    }

    #view-home .home-share-action {
      flex: 0 0 auto;
      align-self: center;
    }

    /* Bestaande footer: geen tweede footer vanuit JavaScript. */
    @media screen {
      body:has(#view-home:not([hidden])) > .site-footer {
        width: 100%;
        max-width: none;
        margin-top: 0;
        box-sizing: border-box;
        padding-inline: max(24px, calc(50% - 552px));
        border-top: 1px solid rgb(255 255 255 / 10%);
        background: #1B364C;
        color: #E2E8F0;
      }
      body:has(#view-home:not([hidden])) > .site-footer > * {
        width: 100%;
        max-width: none;
        box-sizing: border-box;
        margin-inline: auto;
        padding-inline: 0;
      }
      body:has(#view-home:not([hidden])) > .site-footer .footer-title {
        color: #FFFFFF;
      }
      body:has(#view-home:not([hidden])) > .site-footer .footer-description,
      body:has(#view-home:not([hidden])) > .site-footer .footer-copyright,
      body:has(#view-home:not([hidden])) > .site-footer a {
        color: #E2E8F0;
      }
      body:has(#view-home:not([hidden])) > .site-footer a:hover {
        color: #FFFFFF;
        text-decoration: underline;
        text-underline-offset: 4px;
      }
      body:has(#view-home:not([hidden])) > .site-footer a:focus-visible {
        outline: 3px solid #DDF067;
        outline-offset: 4px;
      }
    }

    /* Redactionele accenten; het eigen kleurenpalet blijft leidend. */
    #view-home .home-hero-accent-row {
      position: relative;
      grid-column: 1;
      grid-row: 2 / 4;
      align-self: stretch;
      z-index: 3;
      pointer-events: none;
    }

    #view-home .home-hero-accent {
      width: 100%;
      max-width: 560px;
      margin: 0 0 0 auto;
      padding: 32px;
      border: 0;
      border-radius: 0;
      background: var(--home-lime);
      color: var(--home-navy);
      pointer-events: auto;
    }

    #view-home .home-action-outline-navy {
      border-color: var(--home-navy);
      background: transparent;
      color: var(--home-navy);
    }

    #view-home .home-action-outline-navy:hover {
      background: rgb(27 54 76 / 6%);
      color: var(--home-navy);
    }

    #view-home .home-hero-accent a:focus-visible {
      outline-color: var(--home-navy);
    }

    #view-home .home-editorial-title {
      position: relative;
      display: block;
      width: fit-content;
      max-width: 100%;
      padding: 0 0 0 64px;
      font-family: var(--font-body, system-ui, sans-serif);
      font-size: clamp(1.75rem, 3.2vw, 2.5rem);
      font-weight: 400;
      line-height: 1.12;
      letter-spacing: -0.035em;
      text-align: left;
    }

    #view-home .home-editorial-title::before {
      content: "";
      position: absolute;
      top: 0.55em;
      left: 0;
      width: 40px;
      height: 2px;
      background: var(--home-navy);
    }

    #view-home .home-title-strong,
    #view-home .home-title-light {
      display: block;
      font-size: inherit;
      line-height: inherit;
    }

    #view-home .home-title-strong { font-weight: 750; }
    #view-home .home-title-light { font-weight: 300; }

    #view-home .home-roadmap-heading .home-editorial-title {
      margin: 0 auto 20px;
    }

    #view-home .home-ambassador-heading .home-editorial-title,
    #view-home .home-featured-heading .home-editorial-title {
      margin: 0 0 20px;
    }

    #view-home .home-ambassador-heading .home-editorial-title::before {
      background: var(--home-lime);
    }

    #view-home .home-share-title.home-editorial-title {
      margin: 0;
      font-size: clamp(1.375rem, 2.7vw, 2rem);
    }

    #view-home > .home-roadmap,
    #view-home > .home-featured {
      position: relative;
      isolation: isolate;
      overflow: hidden;
    }

    #view-home .home-roadmap > .home-inner,
    #view-home .home-featured > .home-inner {
      position: relative;
      z-index: 1;
    }

    #view-home .home-roadmap::after,
    #view-home .home-featured::after {
      content: "";
      position: absolute;
      z-index: 0;
      width: 220px;
      height: 280px;
      opacity: 0.055;
      background-repeat: no-repeat;
      background-position: center;
      background-size: contain;
      pointer-events: none;
    }

    #view-home .home-roadmap::after {
      right: max(8px, calc(50% - 650px));
      bottom: 24px;
      background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20260%20320%22%3E%3Cpath%20fill%3D%22%231B364C%22%20d%3D%22M31%2062l105%2011c11-15%2033-18%2046-5%208%208%2010%2020%205%2030l-11%2020%2027%2052c14%2027%209%2057-15%2073l-21%2012-1%2048h-6l-4-48-18-1-18%2049h-7l15-55c-27-13-39-33-36-58%203-23%2023-42%2045-47l13-35%209-14-128-25z%22%2F%3E%3C%2Fsvg%3E");
    }

    #view-home .home-featured::after {
      top: 18px;
      right: max(8px, calc(50% - 650px));
      background-image: url("data:image/svg+xml,%3Csvg%20xmlns%3D%22http%3A%2F%2Fwww.w3.org%2F2000%2Fsvg%22%20viewBox%3D%220%200%20300%20340%22%3E%3Cg%20fill%3D%22%231B364C%22%3E%3Cpath%20d%3D%22M144%20319c-4-72%209-153%2039-224l7%203c-27%2079-37%20149-35%20221z%22%2F%3E%3Cpath%20d%3D%22M173%20166c-6-69%2027-118%2091-143%204%2072-25%20122-91%20143z%22%2F%3E%3Cpath%20d%3D%22M153%20229C90%20205%2053%20156%2047%2085c72%2014%20112%2062%20106%20144z%22%2F%3E%3Cpath%20d%3D%22M155%20274c30-58%2074-82%20133-80-21%2062-63%2087-133%2080z%22%2F%3E%3C%2Fg%3E%3C%2Fsvg%3E");
    }

    @media (max-width: 1100px) {
      #view-home .home-ambassador-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 960px) {
      #view-home { --home-space: 64px; }
      #view-home .home-projects-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      #view-home .home-share-card {
        flex-direction: column;
        align-items: flex-start;
      }
      #view-home .home-share-action { align-self: flex-start; }
    }

    @media (max-width: 900px) {
      #view-home .home-value-strip {
        flex-direction: column;
        gap: 16px;
      }
      #view-home .home-value-item { white-space: normal; }
      #view-home .home-value-item + .home-value-item::before {
        content: none;
      }
    }

    @media (max-width: 760px) {
      #view-home .home-roadmap-steps {
        grid-template-columns: minmax(0, 1fr);
        gap: 32px;
        margin-top: 36px;
      }
      #view-home .home-roadmap-steps::before { display: none; }
      #view-home .home-roadmap-step-title { margin-top: 16px; }
      #view-home .home-roadmap-step-text { max-width: 340px; }
    }

    @media (max-width: 640px) {
      #view-home { --home-space: 48px; }
      #view-home > .home-video-hero {
        min-height: 0;
        padding: 0;
      }
      #view-home .home-video-content {
        min-height: 360px;
        padding: 64px 24px;
      }
      #view-home .home-video-content h1 {
        font-size: clamp(2.125rem, 8vw, 3rem);
        line-height: 1.12;
      }
      #view-home .home-video-intro {
        margin: 0;
        font-size: 1rem;
      }
      #view-home .home-video-actions { gap: 10px; }
      #view-home .home-hero-accent { padding: 26px 24px; }
      #view-home .home-video-controls { grid-row: 1; }
      #view-home .home-editorial-title { padding-left: 48px; }
      #view-home .home-editorial-title::before { width: 32px; }
      #view-home .home-roadmap::after,
      #view-home .home-featured::after {
        width: 150px;
        height: 200px;
        opacity: 0.05;
      }
      #view-home .home-video-actions .home-action {
        padding: 12px 16px;
        font-size: 0.875rem;
      }
      #view-home .home-ambassador-heading,
      #view-home .home-featured-heading { margin-bottom: 28px; }
      #view-home .home-projects-grid {
        grid-template-columns: minmax(0, 1fr);
        gap: 22px;
      }
      #view-home .home-project-body { padding: 24px 0 0; }
      #view-home .home-share-card {
        padding: 30px 24px;
        border-radius: 4px;
      }
      #view-home .home-ambassador-links { gap: 4px 24px; }
    }

    @media (max-width: 560px) {
      #view-home .home-ambassador-grid {
        grid-template-columns: minmax(0, 1fr);
        gap: 22px;
      }
      #view-home .home-ambassador-card {
        max-width: 380px;
        margin-inline: auto;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #view-home .home-ambassador-card,
      #view-home .home-action { transition: none; }
      #view-home .home-ambassador-card:hover { transform: none; }
    }

    @media print {
      #view-home > .home-video-hero {
        display: block;
        min-height: 0;
        padding-block: 24px;
        background: #FFFFFF;
      }
      #view-home .home-video-content {
        display: block;
        min-height: 0;
        padding-block: 0;
      }
      #view-home .home-hero-accent-row { padding-top: 24px; }
      #view-home .home-hero-accent { max-width: none; }
      #view-home .home-roadmap::after,
      #view-home .home-featured::after { display: none; }
      #view-home .home-video-media,
      #view-home .home-video-controls { display: none; }
      #view-home .home-video-content h1,
      #view-home .home-video-intro { color: #1B364C; }
      #view-home > .home-roadmap,
      #view-home > .home-ambassador-teaser,
      #view-home > .home-featured,
      #view-home > .home-share {
        padding-block: 24px;
        background: #FFFFFF;
        color: #1B364C;
      }
      #view-home .home-ambassador-heading h2,
      #view-home .home-ambassador-intro,
      #view-home .home-ambassador-text-link { color: #1B364C; }
      #view-home .home-ambassador-grid,
      #view-home .home-projects-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      #view-home .home-ambassador-card,
      #view-home .home-featured-card {
        border-color: #1B364C;
        box-shadow: none;
        break-inside: avoid;
      }
      #view-home .home-share-card,
      #view-home .home-roadmap-step { break-inside: avoid; }
    }
  `;
}

function createHero(projects) {
  const section = createElement("section", "home-video-hero");
  section.setAttribute("aria-labelledby", "home-title");

  const media = createElement("div", "home-video-media");
  media.setAttribute("aria-hidden", "true");

  const fallbackProject = projects.find(project => (
    project.hoofdfoto &&
    typeof project.hoofdfoto.url === "string" &&
    project.hoofdfoto.url.trim()
  ));

  if (fallbackProject) {
    const image = createElement("img", "home-video-fallback");
    image.alt = "";
    image.decoding = "async";
    image.loading = "eager";
    image.addEventListener("error", () => {
      image.hidden = true;
    }, { once: true });
    image.src = fallbackProject.hoofdfoto.url;
    media.append(image);
  }

  const video = createElement("video", "home-video-background");
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("aria-hidden", "true");
  video.setAttribute("tabindex", "-1");
  if (fallbackProject) video.poster = fallbackProject.hoofdfoto.url;
  video.src = HERO_VIDEO_URL;

  media.append(video, createElement("div", "home-video-overlay"));

  const content = createElement("div", "home-inner home-video-content");
  const title = createElement(
    "h1", "", "Bouw een project waar je straks trots op bent."
  );
  title.id = "home-title";

  const accentRow = createElement("div", "home-inner home-hero-accent-row");
  const accent = createElement("aside", "home-hero-accent");
  accent.setAttribute("aria-label", "Begin met Projectstart");
  const introduction = createElement(
    "p", "home-video-intro",
    "Ontdek in 5 minuten hoe jouw plan en de natuur elkaar versterken. " +
    "Zonder inlog of kennis van de natuur."
  );

  const actions = createElement("div", "home-video-actions");
  actions.append(
    createLink(
      "Projectstart →", PROJECT_CARDS_URL,
      "home-action home-action-navy"
    ),
    createLink(
      "Spiek bij andere projecten →", "#projects",
      "home-action home-action-outline-navy"
    )
  );
  content.append(title);
  accent.append(introduction, actions);
  accentRow.append(accent);

  const controls = createElement("div", "home-video-controls");
  const toggleButton = createElement(
    "button", "home-video-toggle", "Video afspelen"
  );
  toggleButton.type = "button";
  toggleButton.setAttribute("aria-label", "Achtergrondvideo afspelen");
  controls.append(toggleButton);

  const status = createElement("p", "home-video-status");
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  section.append(media, content, accentRow, controls, status);

  function initialize(container) {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let userPaused = false;
    let playbackBlocked = false;
    let videoFailed = false;
    let destroyed = false;

    function updateButton() {
      toggleButton.textContent = video.paused
        ? "Video afspelen" : "Video pauzeren";
      toggleButton.setAttribute(
        "aria-label",
        video.paused
          ? "Achtergrondvideo afspelen" : "Achtergrondvideo pauzeren"
      );
    }

    function attemptPlayback() {
      const promise = video.play();
      if (promise && typeof promise.catch === "function") {
        promise.catch(error => {
          if (destroyed || error.name === "AbortError" || videoFailed) return;
          playbackBlocked = true;
          status.textContent =
            "De achtergrondvideo is niet automatisch gestart. " +
            "Gebruik de afspeelknop om deze te starten.";
          updateButton();
        });
      }
    }

    function syncPlayback() {
      if (destroyed) return;
      video.hidden = reducedMotion.matches || videoFailed;
      toggleButton.hidden = reducedMotion.matches || videoFailed;
      const shouldPlay =
        !container.hidden && !document.hidden && section.isConnected &&
        !reducedMotion.matches && !videoFailed &&
        !userPaused && !playbackBlocked;
      if (shouldPlay) attemptPlayback();
      else video.pause();
      updateButton();
    }

    function handleToggle() {
      if (videoFailed || reducedMotion.matches) return;
      if (video.paused) {
        userPaused = false;
        playbackBlocked = false;
        status.textContent = "";
        attemptPlayback();
      } else {
        userPaused = true;
        video.pause();
      }
    }

    function handleError() {
      videoFailed = true;
      video.pause();
      video.hidden = true;
      toggleButton.hidden = true;
      status.textContent =
        "De achtergrondvideo kan niet worden afgespeeld. " +
        "De pagina blijft beschikbaar met een stilstaande achtergrond.";
    }

    function handleMotionChange() {
      playbackBlocked = false;
      status.textContent = "";
      syncPlayback();
    }

    toggleButton.addEventListener("click", handleToggle);
    video.addEventListener("play", updateButton);
    video.addEventListener("pause", updateButton);
    video.addEventListener("error", handleError);
    reducedMotion.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", syncPlayback);

    const observer = new MutationObserver(syncPlayback);
    observer.observe(container, {
      attributes: true,
      attributeFilter: ["hidden", "class", "style"]
    });

    if (video.error) handleError();
    syncPlayback();

    return function cleanup() {
      destroyed = true;
      observer.disconnect();
      video.pause();
      toggleButton.removeEventListener("click", handleToggle);
      video.removeEventListener("play", updateButton);
      video.removeEventListener("pause", updateButton);
      video.removeEventListener("error", handleError);
      reducedMotion.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }

  return { section, initialize };
}

function createRoadmapSection() {
  const section = createElement("section", "home-roadmap");
  section.setAttribute("aria-labelledby", "home-roadmap-title");
  const inner = createElement("div", "home-inner");
  const heading = createElement("div", "home-roadmap-heading");
  const title = createEditorialHeading(
    "home-roadmap-title", "Hoe & waarom", "in 5 minuten", "home-roadmap-title"
  );

  heading.append(
    createElement("p", "home-roadmap-eyebrow", "HOE & WAAROM"),
    title,
    createElement(
      "p", "home-roadmap-intro",
      "Dit platform is gemaakt zodat je aan het begin van elk project " +
      "makkelijk een kans voor de natuur meeneemt — zonder dikke " +
      "rapporten, inlog of kennis van de natuur."
    )
  );

  const steps = createElement("ol", "home-roadmap-steps");
  [
    {
      title: "Kies een landschap",
      text: "Pak de kaart die past bij de plek van jouw plan."
    },
    {
      title: "Kies jouw moment",
      text: "Algemeen, subsidie of aanbesteding? Zie direct waar je het verschil maakt."
    },
    {
      title: "Spreek 1 ding af",
      text: "Kopieer je aantekeningen direct naar je eigen agenda of notulen."
    }
  ].forEach((step, index) => {
    const item = createElement("li", "home-roadmap-step");
    const number = createElement(
      "span", "home-roadmap-number", String(index + 1).padStart(2, "0")
    );
    number.setAttribute("aria-hidden", "true");
    item.append(
      number,
      createElement("h3", "home-roadmap-step-title", step.title),
      createElement("p", "home-roadmap-step-text", step.text)
    );
    steps.append(item);
  });

  const values = createElement("ul", "home-value-strip");
  values.setAttribute("aria-label", "Praktisch aan de slag");

  [
    "Geen inlog of nieuwe software",
    "Klaar in 5 minuten",
    "Direct bruikbaar in Teams of op tafel"
  ].forEach(text => {
    const item = createElement("li", "home-value-item");
    const check = createElement("span", "home-value-check", "✓");
    check.setAttribute("aria-hidden", "true");
    item.append(check, createElement("span", "", text));
    values.append(item);
  });

  inner.append(heading, steps, values);
  section.append(inner);
  return section;
}

function createAmbassadorTeaserSection() {
  const section = createElement("section", "home-ambassador-teaser");
  section.setAttribute("aria-labelledby", "home-ambassador-title");
  const inner = createElement("div", "home-inner");
  const heading = createElement("div", "home-ambassador-heading");
  const title = createEditorialHeading(
    "home-ambassador-title", "Projectstart", "met de natuur"
  );

  heading.append(
    createElement(
      "p", "home-ambassador-eyebrow", "PROJECTSTART MET DE NATUUR"
    ),
    title,
    createElement(
      "p", "home-ambassador-intro",
      "Welk landschap raakt jouw plan? Kies een kaart en zie " +
      "waar jouw project het verschil maakt."
    )
  );

  const grid = createElement("div", "home-ambassador-grid");
  FEATURED_AMBASSADORS.forEach(animal => {
    const url =
      `${PROJECT_START_URL}?kaart=${encodeURIComponent(animal.id)}` +
      "#ambassadeurskaarten";
    const card = createLink("", url, "home-ambassador-card");
    card.setAttribute(
      "aria-label",
      `${animal.name} — ${animal.trigger} Open de ambassadeurskaart.`
    );

    const image = createElement("img", "home-ambassador-image");
    image.src = animal.image;
    image.alt = `${animal.name} in een geïllustreerd leefgebied.`;
    image.width = 864;
    image.height = 1152;
    image.loading = "lazy";
    image.decoding = "async";

    const body = createElement("div", "home-ambassador-card-body");
    body.append(
      createElement("h3", "home-ambassador-name", animal.name),
      createElement("span", "home-ambassador-habitat", animal.habitat),
      createElement("span", "home-ambassador-trigger", animal.trigger)
    );
    card.append(image, body);
    grid.append(card);
  });

  const links = createElement("nav", "home-ambassador-links");
  links.setAttribute("aria-label", "Meer ambassadeurskaarten");
  links.append(
    createLink(
      "Bekijk alle 8 kaarten →", PROJECT_CARDS_URL,
      "home-ambassador-text-link"
    ),
    createLink(
      "Of laat je verrassen →", PROJECT_RANDOM_CARD_URL,
      "home-ambassador-text-link"
    )
  );

  inner.append(heading, grid, links);
  section.append(inner);
  return section;
}

function getShortProjectDescription(project) {
  const text = typeof project.samenvatting === "string"
    ? project.samenvatting.replace(/\s+/g, " ").trim() : "";
  if (!text) return "Bekijk dit praktijkvoorbeeld.";

  const firstSentence = text.match(/^.*?[.!?](?=\s|$)/u);
  const sentence = firstSentence ? firstSentence[0] : text;
  const maxLength = 170;
  if (sentence.length <= maxLength) return sentence;

  const fragment = sentence.slice(0, maxLength - 1);
  const lastSpace = fragment.lastIndexOf(" ");
  const shortened = lastSpace > 0 ? fragment.slice(0, lastSpace) : fragment;
  return shortened.replace(/[,:;.!?…-]+$/u, "") + "…";
}

function createFeaturedCard(project) {
  const article = createElement("article", "home-featured-card");
  const projectTitle = project.titel || "Project";
  const detailUrl = `#detail/${encodeURIComponent(project.id)}`;

  const figure = createElement("figure", "home-project-figure");

  if (project.hoofdfoto && project.hoofdfoto.url) {
    const image = createElement("img", "home-project-image");
    image.alt = project.hoofdfoto.alt || "";
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
      image.hidden = true;
      figure.setAttribute("role", "img");
      figure.setAttribute("aria-label", "Geen projectfoto beschikbaar.");
    }, { once: true });
    image.src = project.hoofdfoto.url;
    figure.append(image);
  } else {
    figure.setAttribute("role", "img");
    figure.setAttribute("aria-label", "Geen projectfoto beschikbaar.");
  }

  article.append(figure);
  const body = createElement("div", "home-project-body");
  const detailButton = createLink(
    "Bekijk project →", detailUrl,
    "home-action home-action-lime home-project-button"
  );
  detailButton.setAttribute("aria-label", `Bekijk project: ${projectTitle}`);
  const actions = createElement("div", "home-project-actions");
  actions.append(detailButton);
  body.append(
    createElement("h3", "home-project-title", projectTitle),
    createElement(
      "p", "home-project-description", getShortProjectDescription(project)
    ),
    actions
  );
  article.append(body);
  return article;
}

function createFeaturedSection(projects) {
  const section = createElement("section", "home-featured");
  section.setAttribute("aria-labelledby", "featured-projects-title");
  const inner = createElement("div", "home-inner");
  const heading = createElement("div", "home-featured-heading");
  const title = createEditorialHeading(
    "featured-projects-title", "Kijk eens", "wat anderen maakten"
  );
  heading.append(title);
  inner.append(heading);

  if (projects.length) {
    const grid = createElement("div", "home-projects-grid");
    projects.forEach(project => grid.append(createFeaturedCard(project)));
    inner.append(grid);
  } else {
    inner.append(createElement(
      "p", "home-projects-empty",
      "Er zijn momenteel geen uitgelichte projecten."
    ));
  }

  section.append(inner);
  return section;
}

function createSubmissionSection() {
  const section = createElement("section", "home-share");
  section.setAttribute("aria-labelledby", "share-project-title");
  const inner = createElement("div", "home-inner");
  const card = createElement("div", "home-share-card");
  const copy = createElement("div", "home-share-copy");
  const title = createEditorialHeading(
    "share-project-title", "Heb jij al een", "slimme oplossing?", "home-share-title"
  );

  copy.append(
    title,
    createElement(
      "p", "home-share-description",
      "Deel jouw praktijkvoorbeeld en inspireer andere projectleiders " +
      "om iets moois neer te zetten."
    )
  );
  card.append(
    copy,
    createLink(
      "Zet jouw project erbij →", "#submit",
      "home-action home-action-navy home-share-action"
    )
  );
  inner.append(card);
  section.append(inner);
  return section;
}

export function renderHome() {
  const container = document.getElementById("view-home");
  if (!container) {
    throw new Error(
      "De homepage kan niet worden opgebouwd: #view-home ontbreekt."
    );
  }

  if (typeof cleanupHero === "function") {
    cleanupHero();
    cleanupHero = null;
  }

  ensureHomeStyles();
  const featured = getFeaturedProjects(3);
  const projects = Array.isArray(featured)
    ? featured.filter(project => project && typeof project === "object").slice(0, 3)
    : [];
  const hero = createHero(projects);

  container.replaceChildren(
    hero.section,
    createRoadmapSection(),
    createAmbassadorTeaserSection(),
    createFeaturedSection(projects),
    createSubmissionSection()
  );
  cleanupHero = hero.initialize(container);
}
