/*
 * NATUUR IN JE WERK — HOMEPAGE
 * Vijf blokken, inclusief uitleg en roadmap onder de hero.
 * De bestaande footer blijft in index.html.
 * Versie: strakke homepage met monoline-contouren en geanimeerde zandhagedis.
 * Bestaande header, hero-video, inhoud en bestemmingen behouden.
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
let cleanupEditorialHeader = null;
let cleanupContours = null;
let cleanupBlockParallax = null;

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
--home-navy: var(--color-navy, #1B364C);--home-lime: var(--color-lime, #DDF067);--home-white: var(--color-white, #FFFFFF);--home-canvas: var(--color-canvas, #F4F6F5);--home-muted: var(--color-muted, #475569);--home-on-dark: var(--color-on-dark, #E2E8F0);--home-width: 1152px;--home-gutter: 24px;--home-space: 80px;width: 100%;max-width: none;margin: 0;padding: 0;background: var(--home-white);color: var(--home-navy);
}

#view-home,
#view-home *,
#view-home *::before,
#view-home *::after {
box-sizing: border-box;
}

#view-home:not([hidden]) {
display: block;
}

#view-home[hidden],
#view-home [hidden] {
display: none !important;
}

#view-home .home-inner {
width: 100%;min-width: 0;max-width: var(--home-width);margin-inline: auto;padding-inline: var(--home-gutter);
}

#view-home .home-action {
display: inline-flex;align-items: center;justify-content: center;gap: 8px;min-height: 48px;max-width: 100%;padding: 13px 22px;border: 1px solid transparent;border-radius: 4px;font-family: var(--font-body, system-ui, sans-serif);font-size: 0.9375rem;font-weight: 650;line-height: 1.5;text-align: center;text-decoration: none;transition: box-shadow 180ms ease, background-color 180ms ease;
}

#view-home .home-action-lime,
#view-home .home-action-lime:hover {
border-color: var(--home-lime);background: var(--home-lime);color: var(--home-navy);
}

#view-home .home-action-lime:hover {
box-shadow: 0 5px 16px rgb(27 54 76 / 16%);
}

#view-home .home-action-outline {
border-color: rgb(255 255 255 / 65%);background: transparent;color: var(--home-white);
}

#view-home .home-action-outline:hover {
border-color: var(--home-white);background: rgb(255 255 255 / 10%);color: var(--home-white);
}

#view-home .home-action-navy,
#view-home .home-action-navy:hover {
border-color: var(--home-navy);background: var(--home-navy);color: var(--home-white);
}

#view-home .home-action-navy:hover {
box-shadow: 0 5px 16px rgb(27 54 76 / 20%);
}

#view-home a:focus-visible,
#view-home button:focus-visible {
outline: 3px solid var(--home-navy);outline-offset: 5px;
}

#view-home .home-video-hero a:focus-visible,
#view-home .home-video-hero button:focus-visible,
#view-home .home-ambassador-teaser a:focus-visible {
outline-color: var(--home-lime);
}

#view-home > .home-video-hero {
position: relative;isolation: isolate;display: grid;grid-template-columns: minmax(0, 1fr);grid-template-rows: auto 1fr 1fr;align-items: stretch;width: 100%;max-width: none;min-height: 0;margin: 0;padding: 0;overflow: hidden;border: 0;border-radius: 0;background: var(--home-white);color: var(--home-white);
}

#view-home .home-video-media {
position: relative;inset: auto;grid-column: 1;grid-row: 1 / 3;align-self: stretch;z-index: 0;width: 100%;overflow: hidden;background: var(--home-navy);
}

#view-home .home-video-fallback,
#view-home .home-video-background {
position: absolute;inset: 0;display: block;width: 100%;height: 100%;max-width: none;object-fit: cover;object-position: center;
}

#view-home .home-video-overlay {
position: absolute;inset: 0;background:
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
position: relative;grid-column: 1;grid-row: 1;z-index: 1;display: flex;flex-direction: column;justify-content: center;min-height: clamp(380px, 52vh, 560px);padding: 96px 24px 72px;
}

#view-home .home-video-content h1 {
max-width: 900px;margin: 0;color: var(--home-white);font-size: clamp(2.4rem, 5.2vw, 4.25rem);line-height: 1.08;letter-spacing: -0.035em;text-wrap: balance;
}

#view-home .home-video-intro {
max-width: 100%;margin: 0;color: var(--home-navy);font-family: var(--font-body, system-ui, sans-serif);font-size: 1.0625rem;line-height: 1.7;text-wrap: pretty;
}

#view-home .home-video-actions {
display: flex;flex-wrap: wrap;align-items: center;justify-content: flex-start;gap: 12px;margin: 22px 0 0;padding: 0;
}

#view-home .home-video-controls {
position: relative;inset: auto;grid-column: 1;grid-row: 1 / 3;justify-self: start;align-self: end;z-index: 2;margin: 0 0 20px max(24px, calc(50% - 552px));padding: 0;
}

#view-home .home-video-toggle {
min-height: 38px;padding: 8px 12px;border: 1px solid rgb(255 255 255 / 40%);border-radius: 9px;background: rgb(27 54 76 / 65%);color: var(--home-white);font: 400 0.75rem/1.5 var(--font-body, system-ui, sans-serif);cursor: pointer;
}

#view-home .home-video-status {
position: absolute;width: 1px;height: 1px;margin: -1px;padding: 0;overflow: hidden;clip-path: inset(50%);border: 0;white-space: nowrap;
}

#view-home > .home-roadmap {
display: block;width: 100%;max-width: none;margin: 0;padding: 64px 0;border: 0;border-radius: 0;background: var(--home-white);color: var(--home-navy);
}

#view-home .home-roadmap > .home-inner {
max-width: 1152px;
}

#view-home .home-roadmap-heading {
margin: 0;text-align: center;
}

#view-home .home-roadmap-eyebrow {
display: inline-block;margin: 0 0 18px;padding: 6px 11px;border-radius: 999px;background: var(--home-lime);color: var(--home-navy);font: 700 0.625rem/1.5 var(--font-body, system-ui, sans-serif);letter-spacing: 0.1em;text-transform: uppercase;
}

#view-home .home-roadmap-title {
max-width: 900px;margin: 0 auto 16px;color: var(--home-navy);font-size: clamp(1.75rem, 3.2vw, 2.25rem);font-weight: 700;line-height: 1.25;letter-spacing: -0.025em;text-wrap: balance;
}

#view-home .home-roadmap-intro {
max-width: 820px;margin: 0 auto;color: var(--home-muted);font-size: 1rem;line-height: 1.75;text-wrap: pretty;
}

#view-home .home-roadmap-steps {
position: relative;display: grid;grid-template-columns: repeat(3, minmax(0, 1fr));align-items: start;gap: 32px;margin: 44px 0 0;padding: 0;list-style: none;
}

#view-home .home-roadmap-steps::before {
content: "";position: absolute;top: 28px;right: 16.6667%;left: 16.6667%;height: 1px;background: rgb(27 54 76 / 16%);pointer-events: none;
}

#view-home .home-roadmap-step {
display: flex;flex-direction: column;align-items: center;min-width: 0;margin: 0;padding: 0;text-align: center;
}

#view-home .home-roadmap-number {
position: relative;z-index: 1;display: grid;place-items: center;flex: 0 0 56px;width: 56px;height: 56px;border-radius: 50%;background: var(--home-lime);color: var(--home-navy);box-shadow: 0 0 0 8px var(--home-white);font: 700 1rem/1 var(--font-body, system-ui, sans-serif);font-variant-numeric: tabular-nums;
}

#view-home .home-roadmap-step-title {
margin: 20px 0 8px;color: var(--home-navy);font-family: var(--font-body, system-ui, sans-serif);font-size: 1.0625rem;font-weight: 700;line-height: 1.4;
}

#view-home .home-roadmap-step-text {
max-width: 260px;margin: 0;color: var(--home-muted);font-size: 0.9375rem;line-height: 1.7;text-wrap: pretty;
}

#view-home > .home-ambassador-teaser {
width: 100%;max-width: none;margin: 0;padding: var(--home-space) 0;border: 0;border-radius: 0;background: var(--home-navy);color: var(--home-white);
}

#view-home .home-ambassador-heading {
display: block;margin: 0 0 36px;
}

#view-home .home-ambassador-eyebrow {
display: inline-block;margin: 0 0 18px;padding: 6px 11px;border-radius: 999px;background: var(--home-lime);color: var(--home-navy);font: 700 0.625rem/1.5 var(--font-body, system-ui, sans-serif);letter-spacing: 0.1em;text-transform: uppercase;
}

#view-home .home-ambassador-heading h2 {
max-width: none;margin: 0 0 14px;color: var(--home-white);
}

#view-home .home-ambassador-intro {
width: 100%;max-width: none;margin: 0;color: var(--home-on-dark);font-size: 1rem;line-height: 1.7;text-wrap: pretty;
}

#view-home .home-ambassador-grid {
display: grid;grid-template-columns: repeat(4, minmax(0, 1fr));grid-auto-rows: 1fr;align-items: stretch;gap: 24px;
}

#view-home .home-ambassador-card {
display: flex;flex-direction: column;align-self: stretch;width: 100%;min-width: 0;height: 100%;margin: 0;padding: 10px 10px 0;overflow: hidden;border: 1px solid rgb(255 255 255 / 70%);border-radius: 16px;background: var(--home-white);color: var(--home-navy);text-align: center;text-decoration: none;box-shadow: 0 6px 18px rgb(0 0 0 / 10%);transition: transform 180ms ease, box-shadow 180ms ease;
}

#view-home .home-ambassador-card:hover {
transform: translateY(-4px);background: var(--home-white);color: var(--home-navy);box-shadow: 0 16px 30px rgb(0 0 0 / 20%);
}

#view-home .home-ambassador-image {
display: block;flex-shrink: 0;width: 100%;height: auto;aspect-ratio: 4 / 5;border-radius: 12px;background: var(--home-canvas);object-fit: cover;object-position: center;
}

#view-home .home-ambassador-card-body {
display: flex;flex: 1 1 auto;flex-direction: column;align-items: center;min-width: 0;padding: 16px 16px 24px;
}

#view-home .home-ambassador-name {
margin: 0 0 6px;color: var(--home-navy);font-family: var(--font-body, system-ui, sans-serif);font-size: 1.125rem;font-weight: 700;line-height: 1.35;letter-spacing: -0.02em;
}

#view-home .home-ambassador-habitat {
display: inline-block;flex-shrink: 0;max-width: 100%;margin: 0;padding: 5px 10px;border-radius: 999px;background: var(--home-lime);color: var(--home-navy);font-size: 0.7rem;font-weight: 500;line-height: 1.6;
}

#view-home .home-ambassador-trigger {
position: static;display: block;width: 100%;max-width: 100%;margin: 10px 0 0;padding: 0;overflow: hidden;color: var(--home-muted);font-family: var(--font-body, system-ui, sans-serif);font-size: 0.75rem;font-weight: 400;line-height: 1.375;letter-spacing: normal;text-align: center;text-overflow: ellipsis;white-space: nowrap;
}

#view-home .home-ambassador-links {
display: flex;flex-wrap: wrap;align-items: center;justify-content: center;gap: 6px 32px;margin: 28px 0 0;padding: 0;
}

#view-home .home-ambassador-text-link {
display: inline-flex;align-items: center;min-height: 44px;padding: 8px 0;color: var(--home-on-dark);font-size: 0.9375rem;font-weight: 500;line-height: 1.5;text-decoration: none;text-underline-offset: 4px;
}

#view-home .home-ambassador-text-link:hover {
color: var(--home-white);text-decoration: underline;text-decoration-thickness: 1px;
}

#view-home .home-value-strip {
display: flex;flex-wrap: nowrap;align-items: center;justify-content: center;gap: 24px 40px;width: 100%;margin: 40px 0 0;padding: 24px 0 0;border-top: 1px solid #E2E8F0;list-style: none;color: var(--home-muted);
}

#view-home .home-value-item {
position: relative;display: flex;align-items: center;justify-content: center;gap: 9px;min-width: 0;margin: 0;padding: 0;font-family: var(--font-body, system-ui, sans-serif);font-size: 0.875rem;font-weight: 400;line-height: 1.6;text-align: center;white-space: nowrap;
}

#view-home .home-value-item + .home-value-item::before {
content: "·";position: absolute;left: -22px;color: var(--home-muted);
}

#view-home .home-value-check {
flex: 0 0 auto;color: var(--home-navy);font-size: 0.875rem;line-height: 1;
}

#view-home > .home-featured {
width: 100%;max-width: none;margin: 0;padding: var(--home-space) 0;border: 0;border-radius: 0;background: var(--home-canvas);color: var(--home-navy);
}

#view-home .home-featured-heading {
margin: 0 0 36px;
}

#view-home .home-featured-heading h2 {
max-width: 900px;margin: 0;color: var(--home-navy);
}

#view-home .home-projects-grid {
display: grid;grid-template-columns: repeat(3, minmax(0, 1fr));grid-auto-rows: 1fr;align-items: stretch;gap: 24px;
}

#view-home .home-featured-card {
display: flex;flex-direction: column;align-self: stretch;min-width: 0;height: 100%;margin: 0;padding: 24px;overflow: hidden;border: 1px solid rgb(27 54 76 / 8%);border-radius: 4px;background: var(--home-white);box-shadow: 0 8px 24px rgb(27 54 76 / 9%);
}

#view-home .home-project-figure {
flex-shrink: 0;width: 100%;aspect-ratio: 16 / 10;margin: 0;padding: 0;overflow: hidden;border-radius: 2px;background: var(--home-canvas);
}

#view-home .home-project-image {
display: block;width: 100%;height: 100%;aspect-ratio: 16 / 10;object-fit: cover;object-position: center;
}

#view-home .home-project-body {
display: flex;flex: 1 1 auto;flex-direction: column;align-items: flex-start;min-width: 0;padding: 24px 0 0;
}

#view-home .home-project-title {
margin: 0 0 12px;color: var(--home-navy);font-size: 1.375rem;line-height: 1.3;letter-spacing: -0.02em;
}

#view-home .home-project-description {
margin: 0 0 26px;color: var(--home-muted);font-size: 0.9375rem;line-height: 1.75;
}

#view-home .home-project-actions {
display: flex;align-items: flex-end;width: 100%;margin-top: auto;
}

#view-home .home-project-button {
align-self: flex-start;margin: 0;
}

#view-home .home-projects-empty {
margin: 0;color: var(--home-muted);line-height: 1.7;
}

#view-home > .home-share {
display: block;width: 100%;max-width: none;margin: 0;padding: 64px 0;border: 0;border-radius: 0;background: var(--home-canvas);color: var(--home-navy);
}

#view-home > .home-share > .home-inner {
display: block;float: none;width: 100%;max-width: 1152px;margin: 0 auto;padding: 0 24px;
}

#view-home .home-share-card {
position: relative;inset: auto;float: none;display: flex;align-items: center;justify-content: space-between;gap: 28px 40px;width: 100%;max-width: 1024px;margin: 0 auto;transform: none;padding: clamp(32px, 4.5vw, 48px);border-radius: 4px;background: var(--home-lime);color: var(--home-navy);text-align: left;
}

#view-home .home-share-copy {
flex: 1 1 0;min-width: 0;text-align: left;
}

#view-home .home-share-title {
max-width: 720px;margin: 0;color: var(--home-navy);text-wrap: balance;
}

#view-home .home-share-description {
max-width: 630px;margin: 16px 0 0;color: var(--home-navy);font-size: 1rem;line-height: 1.75;text-wrap: pretty;
}

#view-home .home-share-action {
flex: 0 0 auto;align-self: center;
}

@media screen {
body:has(#view-home:not([hidden])) > .site-footer {
width: 100%;max-width: none;margin-top: 0;box-sizing: border-box;padding-inline: max(24px, calc(50% - 552px));border-top: 1px solid rgb(255 255 255 / 10%);background: #1B364C;color: #E2E8F0;
}

body:has(#view-home:not([hidden])) > .site-footer > * {
width: 100%;max-width: none;box-sizing: border-box;margin-inline: auto;padding-inline: 0;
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
color: #FFFFFF;text-decoration: underline;text-underline-offset: 4px;
}

body:has(#view-home:not([hidden])) > .site-footer a:focus-visible {
outline: 3px solid #DDF067;outline-offset: 4px;
}
}

#view-home .home-hero-accent-row {
position: relative;grid-column: 1;grid-row: 2 / 4;align-self: stretch;z-index: 3;pointer-events: none;
}

#view-home .home-hero-accent {
width: 100%;max-width: 560px;margin: 0 0 0 auto;padding: 32px;border: 0;border-radius: 0;background: var(--home-lime);color: var(--home-navy);pointer-events: auto;
}

#view-home .home-action-outline-navy {
border-color: var(--home-navy);background: transparent;color: var(--home-navy);
}

#view-home .home-action-outline-navy:hover {
background: rgb(27 54 76 / 6%);color: var(--home-navy);
}

#view-home .home-hero-accent a:focus-visible {
outline-color: var(--home-navy);
}

#view-home .home-editorial-title {
position: relative;display: block;width: fit-content;max-width: 100%;padding: 0 0 0 64px;font-family: var(--font-body, system-ui, sans-serif);font-size: clamp(1.75rem, 3.2vw, 2.5rem);font-weight: 400;line-height: 1.12;letter-spacing: -0.035em;text-align: left;
}

#view-home .home-editorial-title::before {
content: "";position: absolute;top: 0.55em;left: 0;width: 40px;height: 2px;background: var(--home-navy);
}

#view-home .home-title-strong,
#view-home .home-title-light {
display: block;font-size: inherit;line-height: inherit;
}

#view-home .home-title-strong {
font-weight: 750;
}

#view-home .home-title-light {
font-weight: 300;
}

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
margin: 0;font-size: clamp(1.375rem, 2.7vw, 2rem);
}

#view-home > .home-roadmap,
#view-home > .home-featured {
position: relative;isolation: isolate;overflow: hidden;
}

#view-home .home-roadmap > .home-inner,
#view-home .home-featured > .home-inner {
position: relative;z-index: 1;
}

@media (max-width: 1100px) {
#view-home .home-ambassador-grid {
grid-template-columns: repeat(2, minmax(0, 1fr));
}
}

@media (max-width: 960px) {
#view-home {
--home-space: 64px;
}

#view-home .home-projects-grid {
grid-template-columns: repeat(2, minmax(0, 1fr));
}

#view-home .home-share-card {
flex-direction: column;align-items: flex-start;
}

#view-home .home-share-action {
align-self: flex-start;
}
}

@media (max-width: 900px) {
#view-home .home-value-strip {
flex-direction: column;gap: 16px;
}

#view-home .home-value-item {
white-space: normal;
}

#view-home .home-value-item + .home-value-item::before {
content: none;
}
}

@media (max-width: 760px) {
#view-home .home-roadmap-steps {
grid-template-columns: minmax(0, 1fr);gap: 32px;margin-top: 36px;
}

#view-home .home-roadmap-steps::before {
display: none;
}

#view-home .home-roadmap-step-title {
margin-top: 16px;
}

#view-home .home-roadmap-step-text {
max-width: 340px;
}
}

@media (max-width: 640px) {
#view-home {
--home-space: 48px;
}

#view-home > .home-video-hero {
min-height: 0;padding: 0;
}

#view-home .home-video-content {
min-height: 360px;padding: 64px 24px;
}

#view-home .home-video-content h1 {
font-size: clamp(2.125rem, 8vw, 3rem);line-height: 1.12;
}

#view-home .home-video-intro {
margin: 0;font-size: 1rem;
}

#view-home .home-video-actions {
gap: 10px;
}

#view-home .home-hero-accent {
padding: 26px 24px;
}

#view-home .home-video-controls {
grid-row: 1;
}

#view-home .home-editorial-title {
padding-left: 48px;
}

#view-home .home-editorial-title::before {
width: 32px;
}

#view-home .home-video-actions .home-action {
padding: 12px 16px;font-size: 0.875rem;
}

#view-home .home-ambassador-heading,
#view-home .home-featured-heading {
margin-bottom: 28px;
}

#view-home .home-projects-grid {
grid-template-columns: minmax(0, 1fr);gap: 22px;
}

#view-home .home-project-body {
padding: 24px 0 0;
}

#view-home .home-share-card {
padding: 30px 24px;border-radius: 4px;
}

#view-home .home-ambassador-links {
gap: 4px 24px;
}
}

@media (max-width: 560px) {
#view-home .home-ambassador-grid {
grid-template-columns: minmax(0, 1fr);gap: 22px;
}

#view-home .home-ambassador-card {
max-width: 380px;margin-inline: auto;
}
}

@media (prefers-reduced-motion: reduce) {
#view-home .home-ambassador-card,
#view-home .home-action {
transition: none;
}

#view-home .home-ambassador-card:hover {
transform: none;
}
}

@media print {
#view-home > .home-video-hero {
display: block;min-height: 0;padding-block: 24px;background: #FFFFFF;
}

#view-home .home-video-content {
display: block;min-height: 0;padding-block: 0;
}

#view-home .home-hero-accent-row {
padding-top: 24px;
}

#view-home .home-hero-accent {
max-width: none;
}

#view-home .home-video-media,
#view-home .home-video-controls {
display: none;
}

#view-home .home-video-content h1,
#view-home .home-video-intro {
color: #1B364C;
}

#view-home > .home-roadmap,
#view-home > .home-ambassador-teaser,
#view-home > .home-featured,
#view-home > .home-share {
padding-block: 24px;background: #FFFFFF;color: #1B364C;
}

#view-home .home-ambassador-heading h2,
#view-home .home-ambassador-intro,
#view-home .home-ambassador-text-link {
color: #1B364C;
}

#view-home .home-ambassador-grid,
#view-home .home-projects-grid {
grid-template-columns: repeat(2, minmax(0, 1fr));
}

#view-home .home-ambassador-card,
#view-home .home-featured-card {
border-color: #1B364C;box-shadow: none;break-inside: avoid;
}

#view-home .home-share-card,
#view-home .home-roadmap-step {
break-inside: avoid;
}
}

#view-home > .home-video-hero {
z-index: 2;
}

#view-home .home-share-card {
isolation: isolate;overflow: hidden;
}

#view-home .home-share-copy,
#view-home .home-share-action {
position: relative;z-index: 1;
}

body:has(#view-home:not([hidden])) > .site-footer {
position: relative;isolation: isolate;overflow: hidden;
}

#view-home .home-featured-card {
transition: transform 300ms ease-out, box-shadow 300ms ease-out;
}

#view-home .home-featured-card:hover {
transform: translateY(-4px);box-shadow: 0 12px 28px rgb(27 54 76 / 13%);
}

@media (prefers-reduced-motion: reduce) {
#view-home .home-ambassador-card:hover,
#view-home .home-featured-card:hover {
opacity: 1 !important;transform: none !important;transition: none !important;will-change: auto !important;
}
}

#view-home .home-share-card {
position: relative;overflow: hidden;isolation: isolate;
}

#view-home .home-share-card > .home-share-copy,
#view-home .home-share-card > .home-share-action {
position: relative;z-index: 10;
}

#view-home > section,
#view-home .home-hero-accent,
#view-home .home-share-card {
position: relative;overflow: hidden;
}

#view-home .home-hero-accent {
isolation: isolate;
}

#view-home .home-hero-accent .home-action {
position: relative;z-index: 10;
}

body > .site-header[data-home-editorial] {
position: sticky;top: 0;z-index: 50;width: 100%;padding: 0;border: 0;border-bottom: 1px solid rgb(27 54 76 / 10%);border-radius: 0;background: rgb(255 255 255 / 94%);color: #1B364C;backdrop-filter: blur(8px);-webkit-backdrop-filter: blur(8px);
}

body > .site-header[data-home-editorial][data-editorial-scrolled="true"] {
background: #FFFFFF;box-shadow: 0 2px 8px rgb(27 54 76 / 8%);
}

body > .site-header[data-home-editorial] *,
body > .site-header[data-home-editorial] *::before,
body > .site-header[data-home-editorial] *::after {
box-sizing: border-box;
}

body > .site-header[data-home-editorial] [hidden] {
display: none !important;
}

body > .site-header[data-home-editorial] .editorial-topbar {
min-height: 10px;border-bottom: 1px solid rgb(27 54 76 / 7%);background: #FFFFFF;
}

body > .site-header[data-home-editorial] .editorial-utilities {
display: flex;align-items: center;justify-content: flex-end;flex-wrap: wrap;gap: 4px 20px;max-width: 1152px;margin: 0 auto;padding: 0 24px;
}

body > .site-header[data-home-editorial] .editorial-utilities a,
body > .site-header[data-home-editorial] .editorial-utilities button {
display: inline-flex;align-items: center;min-height: 28px;margin: 0;padding: 3px 0;border: 0;border-radius: 0;background: transparent;color: rgb(27 54 76 / 70%);font: 400 11px/1.5 var(--font-body, system-ui, sans-serif);text-decoration: none;
}

body > .site-header[data-home-editorial] .editorial-mainrow {
position: relative;display: grid;grid-template-columns: auto minmax(0, 1fr) auto;align-items: center;gap: 24px;max-width: 1152px;min-height: 76px;margin: 0 auto;padding: 10px 24px;
}

body > .site-header[data-home-editorial] .editorial-mainrow > .site-logo {
display: inline-flex;align-items: center;gap: 10px;min-width: 0;max-width: 240px;margin: 0;color: #1B364C;text-decoration: none;font-size: 17px;line-height: 1.2;
}

body > .site-header[data-home-editorial] .site-logo svg {
flex: 0 0 30px;
}

body > .site-header[data-home-editorial] .editorial-navigation {
display: flex;align-items: center;justify-content: center;flex-wrap: nowrap;gap: 4px 18px;min-width: 0;margin: 0;padding: 0;
}

body > .site-header[data-home-editorial] .editorial-navigation > a,
body > .site-header[data-home-editorial] .editorial-navigation summary {
display: inline-flex;align-items: center;min-height: 44px;margin: 0;padding: 8px 0;border: 0;border-radius: 0;background: transparent;color: #1B364C;font: 400 14px/1.4 var(--font-body, system-ui, sans-serif);white-space: nowrap;text-decoration: none;cursor: pointer;list-style: none;
}

body > .site-header[data-home-editorial] summary::-webkit-details-marker {
display: none;
}

body > .site-header[data-home-editorial] summary::marker {
content: "";
}

body > .site-header[data-home-editorial] .editorial-navigation > a:hover,
body > .site-header[data-home-editorial] .editorial-navigation a[aria-current="page"] {
text-decoration: underline;text-underline-offset: 6px;
}

body > .site-header[data-home-editorial] .editorial-mainrow > .editorial-start {
display: inline-flex;align-items: center;justify-content: center;width: auto;min-height: 44px;margin: 0;padding: 11px 18px;border: 1px solid #1B364C;border-radius: 0;background: #1B364C;color: #FFFFFF;font: 600 13px/1.4 var(--font-body, system-ui, sans-serif);text-decoration: none;white-space: nowrap;
}

body > .site-header[data-home-editorial] .editorial-start:hover {
filter: brightness(1.12);
}

body > .site-header[data-home-editorial] .editorial-dropdown {
position: static;margin: 0;
}

body > .site-header[data-home-editorial] .editorial-dropdown summary::after {
content: "⌄";margin-left: 7px;font-size: 12px;
}

body > .site-header[data-home-editorial] .editorial-dropdown-panel {
position: absolute;top: 100%;left: 50%;z-index: 1;display: grid;grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);gap: 30px;width: min(720px, calc(100vw - 32px));max-height: min(520px, 70dvh);overflow-y: auto;padding: 26px;border: 1px solid rgb(27 54 76 / 10%);border-radius: 0;background: #FFFFFF;box-shadow: 0 10px 25px rgb(27 54 76 / 12%);transform: translateX(-50%);
}

body > .site-header[data-home-editorial] .editorial-dropdown:not([open]) .editorial-dropdown-panel {
display: none;
}

body > .site-header[data-home-editorial] .editorial-dropdown-links a {
display: block;width: 100%;margin: 0;padding: 10px 0;border: 0;border-radius: 0;background: transparent;color: #1B364C;font: 400 14px/1.5 var(--font-body, system-ui, sans-serif);white-space: normal;text-decoration: none;
}

body > .site-header[data-home-editorial] .editorial-dropdown-note {
padding-left: 24px;border-left: 1px solid rgb(27 54 76 / 12%);color: rgb(27 54 76 / 75%);font-size: 13px;line-height: 1.7;
}

body > .site-header[data-home-editorial] .editorial-dropdown-note a {
display: inline-block;padding: 8px 0;color: #1B364C;text-underline-offset: 4px;
}

body > .site-header[data-home-editorial] :focus-visible {
outline: 2px solid #1B364C;outline-offset: 4px;
}

body > .site-header[data-home-editorial] .editorial-start:focus-visible {
outline-offset: 3px;
}

body > .site-header[data-home-editorial] .editorial-menu-toggle {
min-height: 44px;margin: 0;padding: 8px 10px;border: 1px solid rgb(27 54 76 / 30%);border-radius: 0;background: #FFFFFF;color: #1B364C;font: 400 13px/1.4 var(--font-body, system-ui, sans-serif);cursor: pointer;
}

@media (max-width: 1100px) and (min-width: 901px) {
body > .site-header[data-home-editorial] .editorial-mainrow {
gap: 16px;
}

body > .site-header[data-home-editorial] .editorial-navigation {
gap: 12px;
}

body > .site-header[data-home-editorial] .editorial-navigation > a,
body > .site-header[data-home-editorial] .editorial-navigation summary {
font-size: 13px;
}

body > .site-header[data-home-editorial] .editorial-mainrow > .site-logo {
font-size: 15px;
}
}

@media (max-width: 900px) {
body > .site-header[data-home-editorial] .editorial-mainrow {
grid-template-columns: minmax(0, 1fr) auto auto;gap: 8px;padding: 10px 16px;
}

body > .site-header[data-home-editorial] .editorial-mainrow > .site-logo {
grid-column: 1;grid-row: 1;font-size: 14px;
}

body > .site-header[data-home-editorial] .site-logo span {
white-space: normal;
}

body > .site-header[data-home-editorial] .editorial-menu-toggle {
grid-column: 2;grid-row: 1;
}

body > .site-header[data-home-editorial] .editorial-mainrow > .editorial-start {
grid-column: 3;grid-row: 1;padding: 10px 12px;font-size: 12px;
}

body > .site-header[data-home-editorial] .editorial-navigation {
grid-column: 1 / -1;display: flex;flex-direction: column;align-items: stretch;gap: 0;max-height: calc(100dvh - 130px);overflow-y: auto;padding: 12px 0;border-top: 1px solid rgb(27 54 76 / 12%);
}

body > .site-header[data-home-editorial] .editorial-dropdown-panel {
position: static;grid-template-columns: minmax(0, 1fr);gap: 16px;width: 100%;max-height: none;padding: 16px;box-shadow: none;transform: none;
}

body > .site-header[data-home-editorial] .editorial-dropdown-note {
padding: 12px 0 0;border-left: 0;border-top: 1px solid rgb(27 54 76 / 12%);
}
}

@media print {
body > .site-header[data-home-editorial] {
display: none !important;
}
}

/* Vormgeving; alle inhoud en bestaande bediening blijven behouden. */
#view-home{--home-navy:#1B364C;--home-lime:#DDF067;--home-white:#FFFFFF;--home-canvas:#F4F6F5;--home-muted:rgba(27,54,76,.78);--home-on-dark:rgba(255,255,255,.84);--home-space:80px}
.main-content:has(#view-home:not([hidden])){width:100%;max-width:none;margin-inline:0;padding-inline:0}
#view-home > .home-roadmap,#view-home > .home-ambassador-teaser,#view-home > .home-featured,#view-home > .home-share{padding-block:var(--home-space)}
#view-home .home-action,#view-home .home-video-toggle,#view-home .home-hero-accent,#view-home .home-share-card{border-radius:0}
#view-home .home-ambassador-card,#view-home .home-featured-card{border:1px solid rgb(27 54 76 / 10%);border-radius:2px;box-shadow:none}
#view-home .home-ambassador-image,#view-home .home-project-figure,#view-home .home-project-image{border-radius:0}
#view-home .home-ambassador-habitat{border-radius:0;background:#F4F6F5;color:#1B364C;font-size:11px;font-weight:600;letter-spacing:.035em}
#view-home .home-ambassador-trigger{white-space:normal;overflow:visible;text-overflow:clip;line-height:1.6}
#view-home .home-roadmap-eyebrow,#view-home .home-ambassador-eyebrow{padding:0;border-radius:0;background:transparent;color:inherit}
#view-home .home-roadmap-heading{text-align:left}
#view-home .home-editorial-title{padding-left:52px;text-align:left}
#view-home .home-editorial-title::before{width:32px;height:2px;background:#DDF067}
#view-home .home-roadmap-heading .home-editorial-title{margin:0 0 20px}
#view-home .home-roadmap-intro{margin-left:0;margin-right:auto}
#view-home .home-share-title::before{background:#1B364C}
body > .site-header[data-home-editorial]{background:rgb(255 255 255 / 95%)}
body > .site-header[data-home-editorial] .editorial-utilities a,body > .site-header[data-home-editorial] .editorial-utilities button{font-size:12px}
body:has(#view-home:not([hidden])) > .site-footer{padding-block:64px;background:#1B364C;color:rgb(255 255 255 / 84%)}
body:has(#view-home:not([hidden])) > .site-footer .footer-inner{display:grid;grid-template-columns:minmax(0,1.3fr) repeat(2,minmax(0,1fr));align-items:start;gap:40px}
body:has(#view-home:not([hidden])) > .site-footer .footer-nav{display:flex;flex-direction:column;align-items:flex-start;gap:12px}
body:has(#view-home:not([hidden])) > .site-footer .footer-copyright{grid-column:1/-1}
body:has(#view-home:not([hidden])) > .site-footer .footer-projectstart{margin:0;padding:0 0 0 24px;border:0;border-left:1px solid rgb(255 255 255 / 18%);border-radius:0;background:transparent}
[data-home-contour-host="true"]{position:relative;overflow:hidden;isolation:isolate}
#view-home [data-home-contour-host="true"] > .home-inner,body > .site-footer[data-home-contour-host="true"] > :not(.home-contour-layer){position:relative;z-index:10}
#view-home .home-share-card > :not(.home-contour-walker){position:relative;z-index:10}
.home-contour-layer{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;user-select:none;-webkit-user-select:none}
.home-contour-svg{position:absolute;z-index:0;display:block;height:auto;max-width:none;fill:none;stroke-width:1.2;stroke-linecap:round;stroke-linejoin:round;pointer-events:none;user-select:none;-webkit-user-select:none;transform:translate3d(0,var(--contour-y,0px),0)}
.home-contour-svg path,.home-contour-svg g{fill:none!important}
.home-contour-grutto{width:176px;right:16px;top:25%;opacity:.15}
.home-contour-eekhoorn{width:144px;left:8px;bottom:48px;opacity:.15}
.home-contour-woelmuis{width:112px;right:16px;top:40px;opacity:.15}
.home-contour-bever{width:176px;left:24px;bottom:16px;opacity:.10}
.home-contour-zeehond{width:176px;right:24px;bottom:16px;opacity:.10}
.home-contour-walker{position:absolute;z-index:0;left:-10%;bottom:4px;width:208px;max-width:none;opacity:.12;pointer-events:none;user-select:none;-webkit-user-select:none;animation:homeContourRoute 20s linear infinite;animation-play-state:paused}
.home-contour-bearing{width:100%;transform:rotate(-12deg);transform-origin:center}
.home-contour-walker .home-contour-svg{position:relative;inset:auto;width:100%;height:auto;transform:none}
.home-contour-leg{transform-box:view-box;animation:homeContourStep .65s ease-in-out infinite alternate;animation-play-state:paused}
.home-contour-leg[data-phase="b"]{animation-direction:alternate-reverse}
.home-contour-tail{transform-box:view-box;transform-origin:175px 110px;animation:homeContourTail .65s ease-in-out infinite alternate;animation-play-state:paused}
.home-contour-walker[data-moving="true"],.home-contour-walker[data-moving="true"] .home-contour-leg,.home-contour-walker[data-moving="true"] .home-contour-tail{animation-play-state:running}
@keyframes homeContourRoute{from{left:-10%;bottom:4px}to{left:105%;bottom:10px}}
@keyframes homeContourStep{from{transform:rotate(-18deg)}to{transform:rotate(18deg)}}
@keyframes homeContourTail{from{transform:rotate(-5deg)}to{transform:rotate(5deg)}}
@media(min-width:768px){#view-home{--home-space:96px}.home-contour-grutto{width:224px;right:48px}.home-contour-eekhoorn{width:176px;left:24px}.home-contour-woelmuis{width:144px;right:32px}}
@media(max-width:760px){body:has(#view-home:not([hidden])) > .site-footer .footer-inner{grid-template-columns:minmax(0,1fr)}body:has(#view-home:not([hidden])) > .site-footer .footer-projectstart{padding:20px 0 0;border-left:0;border-top:1px solid rgb(255 255 255 / 18%)}.home-contour-walker{width:160px}}
@media(prefers-reduced-motion:reduce){.home-contour-svg{transform:none!important}.home-contour-walker{left:auto!important;right:4%;bottom:6px!important;animation:none!important}.home-contour-leg,.home-contour-tail{animation:none!important;transform:none!important}}
@media print{.home-contour-layer,.home-contour-walker{display:none!important}#view-home > .home-roadmap,#view-home > .home-ambassador-teaser,#view-home > .home-featured,#view-home > .home-share{padding-block:24px}}

body:has(#view-home:not([hidden])) > .site-footer :is(p,a,li,small){color:rgb(255 255 255 / 84%)}
body:has(#view-home:not([hidden])) > .site-footer :is(h2,h3,h4,.footer-title,.footer-projectstart-heading,.footer-projectstart-link){color:#FFFFFF}
body:has(#view-home:not([hidden])) > .site-footer .footer-projectstart-link{border-radius:0}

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



function initializeEditorialHeader(container) {
  const header = document.querySelector("body > .site-header");
  const source = header?.querySelector(".header-inner");
  if (!header || !source || !source.querySelector(".site-logo")) return () => {};
  let teardown = null;

  function mount() {
    if (teardown) return;
    const abort = new AbortController();
    const signal = abort.signal;
    const undo = [];
    const logo = source.querySelector(".site-logo");
    const groups = [...source.querySelectorAll("details")].filter(node =>
      !node.matches(".site-menu") && node.querySelector("summary") &&
      node.querySelectorAll("a[href]").length > 1 &&
      !node.parentElement.closest("details:not(.site-menu)")
    );
    const links = [...source.querySelectorAll("a[href]")].filter(node =>
      node !== logo && !groups.some(group => group.contains(node))
    );
    const start = links.find(node => node.matches(".projectstart-menu-link") ||
      /projectstart/i.test(node.textContent)) ||
      createLink("Projectstart →", PROJECT_CARDS_URL);
    const utilities = links.filter(node => node !== start &&
      /^(contact|privacy|toegankelijkheid)$/i.test(node.textContent.trim())).slice(0, 3);
    const root = createElement("div", "editorial-header");
    const top = createElement("div", "editorial-topbar");
    const utilityNav = createElement("nav", "editorial-utilities");
    utilityNav.setAttribute("aria-label", "Servicenavigatie");
    top.append(utilityNav);
    const row = createElement("div", "editorial-mainrow");
    const nav = createElement("nav", "editorial-navigation");
    nav.id = "home-editorial-navigation";
    nav.setAttribute("aria-label", "Hoofdnavigatie");
    const toggle = createElement("button", "editorial-menu-toggle", "Menu");
    toggle.type = "button";
    toggle.setAttribute("aria-controls", nav.id);
    const compact = window.matchMedia("(max-width: 900px)");

    function move(node, parent) {
      if (node.parentNode) {
        const marker = document.createComment("editorial-header-position");
        node.before(marker);
        undo.push(() => marker.replaceWith(node));
      }
      parent.append(node);
    }

    const entryOrder = [...links.filter(link => link !== start && !utilities.includes(link)), ...groups]
      .sort((a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    move(logo, row);
    row.append(toggle, nav);
    for (const link of utilities) move(link, utilityNav);
    for (const link of links) {
      if (link !== start && !utilities.includes(link)) move(link, nav);
    }
    for (const group of groups) {
      const originalChildren = [...group.childNodes];
      const originalClass = group.className;
      const wasOpen = group.open;
      const summary = group.querySelector("summary");
      const panel = createElement("div", "editorial-dropdown-panel");
      const list = createElement("div", "editorial-dropdown-links");
      const note = createElement("aside", "editorial-dropdown-note");
      const description = group.getAttribute("data-description") ||
        `Bekijk de onderdelen van ${summary.textContent.trim().toLocaleLowerCase("nl")}.`;
      note.append(createElement("p", "", description));
      const firstLink = group.querySelector("a[href]");
      if (firstLink) note.append(createLink("Bekijk het overzicht →", firstLink.getAttribute("href")));
      originalChildren.filter(node => node !== summary).forEach(node => list.append(node));
      panel.append(list, note);
      group.replaceChildren(summary, panel);
      group.classList.add("editorial-dropdown");
      group.open = false;
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
      group.addEventListener("pointerenter", () => {
        if (finePointer.matches && !compact.matches) group.open = true;
      }, { signal });
      group.addEventListener("pointerleave", () => {
        if (finePointer.matches && !group.contains(document.activeElement)) group.open = false;
      }, { signal });
      summary.addEventListener("keydown", event => {
        if (event.key === "ArrowDown") {
          event.preventDefault(); group.open = true; firstLink?.focus();
        }
      }, { signal });
      move(group, nav);
      undo.push(() => {
        group.replaceChildren(...originalChildren);
        group.className = originalClass;
        group.open = wasOpen;
      });
    }
    nav.append(...entryOrder);
    const originalStartChildren = [...start.childNodes];
    const originalStartClass = start.className;
    start.replaceChildren(document.createTextNode("Projectstart →"));
    start.classList.add("editorial-start");
    move(start, row);
    undo.push(() => {
      start.replaceChildren(...originalStartChildren);
      start.className = originalStartClass;
    });
    // Existing utility buttons retain their original event listeners.
    for (const button of [...source.querySelectorAll("button")]) {
      if (!button.closest("summary") && !groups.some(group => group.contains(button))) {
        move(button, utilityNav);
      }
    }
    root.append(top, row);
    const oldHidden = source.hidden;
    source.hidden = true;
    header.append(root);
    header.setAttribute("data-home-editorial", "true");

    function mobileState(open = false) {
      nav.hidden = compact.matches && !open;
      toggle.hidden = !compact.matches;
      toggle.setAttribute("aria-expanded", String(compact.matches && open));
    }
    function closeDisclosures() {
      nav.querySelectorAll("details[open]").forEach(node => { node.open = false; });
    }
    function syncSize() { mobileState(); closeDisclosures(); }
    toggle.addEventListener("click", () => mobileState(nav.hidden), { signal });
    root.addEventListener("keydown", event => {
      if (event.key !== "Escape") return;
      const detail = event.target.closest("details[open]");
      if (detail) {
        detail.open = false; detail.querySelector("summary")?.focus();
      } else if (compact.matches && !nav.hidden) {
        mobileState(); toggle.focus();
      }
    }, { signal });
    root.addEventListener("click", event => {
      if (event.target.closest("a[href]")) { closeDisclosures(); mobileState(); }
    }, { signal });
    document.addEventListener("pointerdown", event => {
      if (!root.contains(event.target)) { closeDisclosures(); mobileState(); }
    }, { signal });
    root.addEventListener("focusout", () => {
      queueMicrotask(() => {
        if (!root.contains(document.activeElement)) { closeDisclosures(); mobileState(); }
      });
    }, { signal });
    let frame = 0;
    function updateScroll() {
      frame = 0;
      header.setAttribute("data-editorial-scrolled", String(window.scrollY > 12));
    }
    function scheduleScroll() {
      if (!frame) frame = requestAnimationFrame(updateScroll);
    }
    window.addEventListener("scroll", scheduleScroll, { passive: true, signal });
    compact.addEventListener("change", syncSize);
    mobileState(); updateScroll();
    teardown = () => {
      abort.abort();
      compact.removeEventListener("change", syncSize);
      if (frame) cancelAnimationFrame(frame);
      undo.reverse().forEach(restore => restore());
      root.remove();
      source.hidden = oldHidden;
      header.removeAttribute("data-home-editorial");
      header.removeAttribute("data-editorial-scrolled");
      teardown = null;
    };
  }
  function sync() {
    if (!container.hidden && container.isConnected && container.getClientRects().length) mount();
    else teardown?.();
  }
  const observer = new MutationObserver(sync);
  observer.observe(container, { attributes: true, attributeFilter: ["hidden", "class", "style"] });
  sync();
  return () => { observer.disconnect(); teardown?.(); };
}



// Eigen monoline SVG-contouren; geen scans, rasterafbeeldingen of opgevulde silhouetten.
const HOME_OUTLINE_SHAPES = {
  "grutto": {
    "viewBox": "0 0 320 420",
    "paths": [
      "M91 220 C77 212 73 198 82 184 C94 166 124 157 153 164 C167 149 177 124 178 105 C175 95 179 85 187 79 C198 70 211 73 219 80 L308 85 L221 90 C216 98 205 100 198 95 C199 123 194 148 185 171 C197 184 198 202 187 215 C176 228 154 235 133 230 L85 242 L91 220 Z",
      "M153 231 C154 267 152 311 151 362 L149 375 M149 375 L129 382 M150 376 L169 381 M150 375 L154 387",
      "M175 228 L178 278 L208 298 M208 298 L219 294 M207 299 L218 302",
      "M96 191 C114 174 145 171 170 184 C158 202 133 216 105 215",
      "M103 201 C120 189 142 184 159 187 M114 211 C130 202 142 198 152 197",
      "M185 109 C187 128 181 149 169 169 M84 231 L117 222",
      "M206 83 a1.6 1.6 0 1 0 3.2 0 a1.6 1.6 0 1 0 -3.2 0"
    ]
  },
  "eekhoorn": {
    "viewBox": "0 0 380 340",
    "paths": [
      "M148 273 C130 259 129 233 146 213 C159 198 171 181 178 163 C171 153 174 139 185 129 L182 106 L195 117 C199 110 205 108 211 109 L217 88 L221 116 C235 121 243 131 245 143 L266 153 L251 161 C247 178 233 187 225 201 C235 222 229 246 215 260 L235 274 L232 281 L199 280 C181 294 157 294 145 284",
      "M148 274 C109 280 72 263 53 234 C33 204 34 162 47 128 C61 89 91 64 122 69 C154 74 174 104 171 133 C168 158 151 175 131 176 C111 177 96 164 96 147 C96 133 106 122 117 123 C106 112 89 118 80 135 C65 163 75 196 98 213 C111 223 128 227 144 226",
      "M212 167 C225 174 236 181 249 181 L258 175 M208 176 C221 184 233 192 247 190 L258 183",
      "M248 176 C252 170 258 169 261 174 C264 179 260 184 255 185 M253 179 L258 180",
      "M199 226 C182 230 172 245 175 261 L196 271 M174 263 L153 275",
      "M217 135 a2 2 0 1 0 4 0 a2 2 0 1 0 -4 0 M245 151 L252 152",
      "M191 124 L189 114 M215 119 L217 104 M239 158 L258 160 M239 162 L257 168",
      "M26 303 C112 286 214 307 353 274 M27 313 C122 298 221 318 356 284 M287 288 L311 258 M305 280 L326 262"
    ]
  },
  "woelmuis": {
    "viewBox": "0 0 360 260",
    "paths": [
      "M77 190 C56 171 61 135 88 115 C119 92 167 91 199 105 C216 111 229 124 237 134 C249 131 261 140 266 151 L290 166 C301 174 299 185 286 189 L264 193 C253 207 231 211 209 208 L184 214 C154 221 111 214 92 204",
      "M90 204 C66 213 39 218 18 210 C37 223 66 221 95 211",
      "M219 143 C212 133 217 121 225 122 C237 124 241 138 231 146 M222 140 C221 135 224 131 228 134",
      "M254 158 a1.8 1.8 0 1 0 3.6 0 a1.8 1.8 0 1 0 -3.6 0 M289 173 L294 176",
      "M232 204 L239 216 L254 217 M242 214 L246 219 M245 213 L250 218 M139 211 L133 222 L153 224 M145 220 L146 225",
      "M270 180 L302 176 M269 184 L304 185 M267 188 L297 195",
      "M42 232 C46 181 43 112 35 61 M38 92 L25 74 M41 128 L52 109 M309 238 C310 192 318 140 331 103 M316 167 L339 146 M65 232 C62 212 55 193 48 183"
    ]
  },
  "bever": {
    "viewBox": "0 0 420 250",
    "paths": [
      "M137 188 C114 174 106 152 112 127 C120 94 154 78 196 83 C231 85 255 98 278 115 C294 115 309 122 318 134 L345 145 C358 153 358 167 346 174 L324 180 C309 193 287 194 264 190 C243 208 208 218 178 210 L149 209",
      "M143 178 C113 173 81 181 48 200 C28 211 11 229 15 236 C33 246 65 235 89 222 C115 209 133 203 155 200",
      "M295 131 C290 121 295 112 303 113 C313 115 317 125 311 133 M301 125 C301 122 305 121 307 125",
      "M325 147 a1.7 1.7 0 1 0 3.4 0 a1.7 1.7 0 1 0 -3.4 0 M348 156 L352 160 M334 169 L343 171",
      "M283 166 C283 180 277 190 265 197 L276 207 L296 207 M278 201 L282 208 M285 200 L289 208 M291 200 L295 206",
      "M194 185 C177 187 165 195 163 206 L149 218 C169 224 193 220 205 209 M161 215 L172 210 L181 218 L190 208",
      "M320 168 L352 172 M319 172 L349 181"
    ]
  },
  "zeehond": {
    "viewBox": "0 0 440 250",
    "paths": [
      "M74 151 C57 141 56 127 63 114 C67 96 81 85 98 87 C113 86 122 95 132 103 C165 101 207 103 242 115 C275 125 302 143 327 164 L350 177 L393 184 C405 186 414 195 415 203 L389 201 L413 219 C394 222 373 214 355 204 L332 194 C290 205 245 206 205 197 C179 195 152 190 129 184 L99 180 C86 176 77 165 74 151 Z",
      "M140 163 C131 180 119 193 103 204 C128 209 149 201 166 181 C164 172 154 165 140 163 Z",
      "M329 167 C336 179 335 188 331 195 M357 192 L389 201 M374 199 L394 213",
      "M82 116 a1.8 1.8 0 1 0 3.6 0 a1.8 1.8 0 1 0 -3.6 0 M64 136 Q68 130 73 136 M69 145 Q79 150 88 147",
      "M76 141 L45 134 M78 145 L44 145 M81 148 L50 156 M117 121 C121 139 119 151 110 161",
      "M77 218 C150 214 234 225 320 218"
    ]
  }
};
const HOME_LIZARD_GEOMETRY = {
  "viewBox": "0 0 400 220",
  "body": "M175 103 C179 88 201 81 226 83 C246 83 263 89 277 98 L279 117 C262 130 235 138 210 134 C191 132 179 124 175 117",
  "head": "M273 99 C284 94 288 84 298 79 C310 73 326 78 339 91 C333 104 321 112 309 112 C295 113 284 106 275 117",
  "tail": "M178 103 C150 93 131 109 116 130 C99 156 77 175 55 174 C41 173 31 164 24 154 C36 178 60 187 80 180 C108 171 119 146 136 132 C148 122 163 121 177 119",
  "detail": [
    "M296 88 C304 84 312 85 318 89 M301 100 C309 103 316 101 322 98",
    "M303 87 a1.4 1.4 0 1 0 2.8 0 a1.4 1.4 0 1 0 -2.8 0 M309 103 a1.4 1.4 0 1 0 2.8 0 a1.4 1.4 0 1 0 -2.8 0",
    "M189 106 C211 97 239 97 258 103 M193 119 C215 125 240 121 256 115"
  ]
};
const HOME_LIZARD_LEGS = [
  {
    "name": "front-left",
    "phase": "a",
    "x": 262,
    "y": 99,
    "d": "M262 99 C267 92 274 90 276 82 L284 62 L299 52 M269 108 C280 101 285 94 286 84 L291 67 L302 58",
    "toes": "M298 53 L299 44 M299 53 L307 45 M301 55 L312 50 M302 57 L313 57 M301 59 L310 63"
  },
  {
    "name": "back-right",
    "phase": "a",
    "x": 186,
    "y": 124,
    "d": "M187 121 C177 128 169 137 165 146 L175 162 L191 168 M178 119 C165 127 155 138 154 149 C160 163 172 170 186 175",
    "toes": "M189 169 L202 165 M190 171 L205 172 M188 173 L202 179 M185 174 L195 185 M183 172 L188 185"
  },
  {
    "name": "front-right",
    "phase": "b",
    "x": 262,
    "y": 115,
    "d": "M263 115 C272 121 281 126 282 135 L288 152 L301 158 M267 105 C281 112 290 122 291 134 L295 147 L305 152",
    "toes": "M301 157 L309 166 M302 155 L315 160 M303 153 L316 153 M302 151 L313 145 M299 150 L305 141"
  },
  {
    "name": "back-left",
    "phase": "b",
    "x": 186,
    "y": 97,
    "d": "M190 99 C181 94 173 88 165 81 L170 69 L181 60 M180 108 C164 99 154 91 153 81 C155 70 164 61 176 55",
    "toes": "M179 59 L190 60 M181 57 L192 51 M178 55 L184 44 M175 55 L176 42 M173 57 L167 46"
  }
];

function contourElement(tag, attributes = {}) {
  const node = document.createElementNS("http://www.w3.org/2000/svg", tag);
  Object.entries(attributes).forEach(([key,value]) => node.setAttribute(key, String(value)));
  return node;
}
function contourPath(d, ink) {
  return contourElement("path", {d,fill:"none",stroke:ink,"stroke-width":1.2,
    "stroke-linecap":"round","stroke-linejoin":"round","vector-effect":"non-scaling-stroke"});
}
function contourSVG(viewBox, name, ink) {
  return contourElement("svg", {viewBox,class:`home-contour-svg home-contour-${name}`,
    fill:"none",stroke:ink,"stroke-width":1.2,"aria-hidden":"true",focusable:"false",role:"presentation"});
}
function createContour(name, ink) {
  const shape = HOME_OUTLINE_SHAPES[name];
  const svg = contourSVG(shape.viewBox,name,ink);
  shape.paths.forEach(d => svg.append(contourPath(d,ink)));
  return svg;
}
function createContourLizard() {
  const wrapper = createElement("div","home-contour-walker");
  wrapper.setAttribute("aria-hidden","true");
  wrapper.dataset.moving="false";
  const bearing = createElement("div","home-contour-bearing");
  const svg = contourSVG(HOME_LIZARD_GEOMETRY.viewBox,"zandhagedis","#1B364C");
  const tail = contourElement("g",{class:"home-contour-tail","data-part":"tail",fill:"none"});
  tail.append(contourPath(HOME_LIZARD_GEOMETRY.tail,"#1B364C"));
  svg.append(tail);
  HOME_LIZARD_LEGS.forEach(leg => {
    const group=contourElement("g",{class:"home-contour-leg","data-part":leg.name,
      "data-phase":leg.phase,"data-joint-x":leg.x,"data-joint-y":leg.y,fill:"none"});
    group.style.transformOrigin=`${leg.x}px ${leg.y}px`;
    group.append(contourPath(leg.d,"#1B364C"),contourPath(leg.toes,"#1B364C"));
    svg.append(group);
  });
  const body=contourElement("g",{"data-part":"body",fill:"none"});
  body.append(contourPath(HOME_LIZARD_GEOMETRY.body,"#1B364C"),contourPath(HOME_LIZARD_GEOMETRY.head,"#1B364C"));
  HOME_LIZARD_GEOMETRY.detail.forEach(d=>body.append(contourPath(d,"#1B364C")));
  svg.append(body);bearing.append(svg);wrapper.append(bearing);
  return wrapper;
}
function initializeContourDecorations(container) {
  const controller=new AbortController();
  const signal=controller.signal;
  const motion=matchMedia("(prefers-reduced-motion: reduce)");
  const hosts=new Map();
  const records=[];
  let walker=null,walkingHost=null,frame=0,mounted=false,disposed=false;
  function prepare(host) {
    if (!hosts.has(host)) {
      const previous=host.getAttribute("data-home-contour-host");
      host.setAttribute("data-home-contour-host","true");
      hosts.set(host,{previous,layer:null});
    }
    return hosts.get(host);
  }
  function add(host,name,ink,parallax=false) {
    if (!host) return;
    const state=prepare(host);
    if (!state.layer) {
      state.layer=createElement("div","home-contour-layer");
      state.layer.setAttribute("aria-hidden","true");
      host.append(state.layer);
    }
    const svg=createContour(name,ink);
    state.layer.append(svg);records.push({host,svg,parallax});
  }
  function schedule() {
    if (!mounted || disposed || document.hidden || frame) return;
    frame=requestAnimationFrame(paint);
  }
  function pause() {if (walker) walker.dataset.moving="false";}
  function paint() {
    frame=0;
    if (!mounted || disposed) return;
    const bounds=new Map();
    records.forEach(({host})=>{if(!bounds.has(host))bounds.set(host,host.getBoundingClientRect());});
    if(walkingHost&&!bounds.has(walkingHost))bounds.set(walkingHost,walkingHost.getBoundingClientRect());
    const still=motion.matches||document.hidden;
    records.forEach(({host,svg,parallax})=>{
      const rect=bounds.get(host);
      const y=still||!parallax ? 0 : Math.max(-20,Math.min(20,(innerHeight/2-rect.top-rect.height/2)*.035));
      svg.style.setProperty("--contour-y",y.toFixed(2)+"px");
    });
    if(walker) {
      const rect=bounds.get(walkingHost);
      walker.dataset.moving=String(!still&&rect.bottom>0&&rect.top<innerHeight);
    }
  }
  function mount() {
    if(mounted||disposed)return;
    mounted=true;
    add(container.querySelector(".home-roadmap"),"grutto","#64748B",true);
    const featured=container.querySelector(".home-featured");
    add(featured,"eekhoorn","#64748B",true);
    add(featured,"woelmuis","#64748B",true);
    const footer=document.querySelector("body > .site-footer");
    add(footer,"bever","#CBD5E1");add(footer,"zeehond","#CBD5E1");
    walkingHost=container.querySelector(".home-share-card");
    if(walkingHost){prepare(walkingHost);walker=createContourLizard();walkingHost.append(walker);}
    hosts.forEach((state,host)=>resizeObserver?.observe(host));
    schedule();
  }
  function unmount() {
    if(frame)cancelAnimationFrame(frame);
    frame=0;pause();walker?.remove();walker=null;walkingHost=null;
    resizeObserver?.disconnect();
    hosts.forEach(({previous,layer},host)=>{
      layer?.remove();
      if(previous===null)host.removeAttribute("data-home-contour-host");
      else host.setAttribute("data-home-contour-host",previous);
    });
    hosts.clear();records.length=0;mounted=false;
  }
  function sync() {
    if(disposed)return;
    if(!container.hidden&&container.isConnected&&container.getClientRects().length)mount();
    else unmount();
  }
  function visibility(){if(document.hidden)pause();else schedule();}
  const resizeObserver="ResizeObserver" in window?new ResizeObserver(schedule):null;
  const observer=new MutationObserver(sync);
  observer.observe(container,{attributes:true,attributeFilter:["hidden","class","style"]});
  window.addEventListener("scroll",schedule,{passive:true,signal});
  window.addEventListener("resize",schedule,{passive:true,signal});
  document.addEventListener("visibilitychange",visibility,{signal});
  motion.addEventListener("change",()=>{if(motion.matches)pause();schedule();},{signal});
  sync();
  return()=>{disposed=true;controller.abort();observer.disconnect();unmount();};
}


/* Alleen de twee gele blokken bewegen; de bestaande contouren blijven intact. */
function initializeBlockParallax(container) {
  const styleId = "home-block-parallax-styles";
  let stylesheet = document.getElementById(styleId);

  if (!stylesheet) {
    stylesheet = document.createElement("style");
    stylesheet.id = styleId;
    document.head.append(stylesheet);
  }

  stylesheet.textContent = String.raw`
#view-home[data-home-blocks="true"] {
  --home-block-overlap: 64px;
  --home-cta-overhang: 64px;
  overflow-x: clip;
  overflow-y: visible;
}

.main-content:has(#view-home[data-home-blocks="true"]) {
  position: relative;
  z-index: 1;
  overflow-x: clip;
  overflow-y: visible;
}

#view-home[data-home-blocks="true"] > .home-video-hero {
  grid-template-rows: auto auto;
  overflow-x: clip;
  overflow-y: visible;
}

#view-home[data-home-blocks="true"] .home-video-media {
  grid-row: 1;
}

#view-home[data-home-blocks="true"] .home-hero-accent-row {
  grid-row: 2;
  z-index: 20;
  overflow: visible;
}

#view-home[data-home-blocks="true"] .home-hero-accent,
#view-home[data-home-blocks="true"] .home-share-card {
  position: relative;
  z-index: 20;
  border: 1px solid rgb(27 54 76 / 10%);
  border-radius: 0;
  box-shadow: 0 10px 24px rgb(27 54 76 / 8%);
}

#view-home[data-home-blocks="true"] .home-hero-accent {
  margin-top: calc(0px - var(--home-block-overlap));
}

#view-home[data-home-blocks="true"] > .home-featured {
  padding-bottom: var(--home-space);
}

#view-home[data-home-blocks="true"] > .home-share {
  position: relative;
  z-index: 20;
  padding-top: 0;
  padding-bottom: 0;
  background: #F4F6F5;
  overflow-x: clip;
  overflow-y: visible;
}

#view-home[data-home-blocks="true"] > .home-share > .home-inner {
  display: flow-root;
  overflow: visible;
}

#view-home[data-home-blocks="true"] .home-share-card {
  margin-top: -48px;
  margin-bottom: calc(0px - var(--home-cta-overhang));
  padding-bottom: 176px;
}

body:has(#view-home[data-home-blocks="true"]) > .site-footer[data-home-block-footer="true"] {
  position: relative;
  z-index: 0;
  margin-top: 0;
  padding-top: calc(var(--home-cta-overhang, 64px) + 65px);
  background: #1B364C;
}

#view-home[data-home-blocks="true"] [data-home-block-parallax] {
  transform: translate3d(0, var(--home-block-y, 0px), 0);
  transition: none;
}

#view-home[data-home-blocks="true"] [data-home-block-active="true"] {
  will-change: transform;
}

@media (min-width: 768px) {
  #view-home[data-home-blocks="true"] {
    --home-block-overlap: 96px;
  }
}

@media (max-width: 760px) {
  #view-home[data-home-blocks="true"] .home-share-card {
    padding-bottom: 144px;
  }
}

@media (prefers-reduced-motion: reduce) {
  #view-home[data-home-blocks="true"] [data-home-block-parallax] {
    transform: none !important;
    will-change: auto;
  }
}

@media print {
  #view-home[data-home-blocks="true"] .home-hero-accent,
  #view-home[data-home-blocks="true"] .home-share-card {
    margin-top: 0;
    margin-bottom: 0;
    padding-bottom: 24px;
    box-shadow: none;
  }

  #view-home[data-home-blocks="true"] [data-home-block-parallax] {
    transform: none !important;
    will-change: auto;
  }

  body:has(#view-home[data-home-blocks="true"]) > .site-footer[data-home-block-footer="true"] {
    padding-top: 64px;
  }
}
`;

  const motion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const controller = new AbortController();
  const signal = controller.signal;
  const records = [];
  let mounted = false;
  let disposed = false;
  let frame = 0;
  let previousContainerAttribute = null;
  let layoutDirty = true;
  let footer = null;
  let footerState = null;
  let previousRootOverlap = "";
  let previousRootPriority = "";

  function restoreAttribute(node, name, value) {
    if (value === null) node.removeAttribute(name);
    else node.setAttribute(name, value);
  }

  function schedule() {
    if (disposed || !mounted || document.hidden || frame) return;
    frame = window.requestAnimationFrame(update);
  }

  function requestLayout() {
    layoutDirty = true;
    schedule();
  }

  function measureOverlap() {
    const cta = records.find(record => record.kind === "cta");
    const overhang = footer && cta ? Math.max(64, cta.node.offsetHeight / 2) : 0;
    const value = overhang.toFixed(2) + "px";
    if (container.style.getPropertyValue("--home-cta-overhang") !== value) {
      container.style.setProperty("--home-cta-overhang", value);
    }
    if (footer && footer.style.getPropertyValue("--home-cta-overhang") !== value) {
      footer.style.setProperty("--home-cta-overhang", value);
    }
    layoutDirty = false;
  }

  function update() {
    frame = 0;
    if (disposed || !mounted || document.hidden) return;

    if (layoutDirty) measureOverlap();
    const bounds = new Map();
    const scrollPosition = window.scrollY;
    const maxScroll = Math.max(0, document.documentElement.scrollHeight - window.innerHeight);
    const still = motion.matches;
    const viewportHeight = window.innerHeight;

    const updates = records.map(record => {
      if (!bounds.has(record.anchor)) {
        bounds.set(record.anchor, record.anchor.getBoundingClientRect());
      }

      const rect = bounds.get(record.anchor);
      const absoluteTop = rect.top + scrollPosition;
      const start = Math.max(0, absoluteTop - viewportHeight);
      const end = Math.max(start + 1, Math.min(maxScroll, absoluteTop + rect.height));
      const progress = Math.max(0, Math.min(1, (scrollPosition - start) / (end - start)));
      const offset = still ? 0 : record.range * (1 - 2 * progress);
      const active = !still && rect.bottom > -160 && rect.top < viewportHeight + 160;

      return { record, offset, active };
    });

    updates.forEach(({ record, offset, active }) => {
      const value = offset.toFixed(2) + "px";
      if (value !== record.lastOffset) {
        record.node.style.setProperty("--home-block-y", value);
        record.lastOffset = value;
      }
      record.node.setAttribute("data-home-block-active", String(active));
    });
  }

  function mount() {
    if (disposed || mounted) return;
    mounted = true;
    previousContainerAttribute = container.getAttribute("data-home-blocks");
    previousRootOverlap = container.style.getPropertyValue("--home-cta-overhang");
    previousRootPriority = container.style.getPropertyPriority("--home-cta-overhang");
    container.setAttribute("data-home-blocks", "true");
    footer = document.querySelector("body > .site-footer");
    if (footer) {
      footerState = {
        marker: footer.getAttribute("data-home-block-footer"),
        overlap: footer.style.getPropertyValue("--home-cta-overhang"),
        priority: footer.style.getPropertyPriority("--home-cta-overhang")
      };
      footer.setAttribute("data-home-block-footer", "true");
    }

    const targets = [
      { selector: ".home-hero-accent", anchor: ".home-video-hero", kind: "hero", range: 30 },
      { selector: ".home-share-card", anchor: ".home-share", kind: "cta", range: 25 }
    ];

    targets.forEach(target => {
      const node = container.querySelector(target.selector);
      const anchor = node?.closest(target.anchor);
      if (!node || !anchor) return;

      records.push({
        node,
        anchor,
        kind: target.kind,
        range: target.range,
        previousMarker: node.getAttribute("data-home-block-parallax"),
        previousActive: node.getAttribute("data-home-block-active"),
        previousOffset: node.style.getPropertyValue("--home-block-y"),
        previousPriority: node.style.getPropertyPriority("--home-block-y"),
        lastOffset: null
      });
      node.setAttribute("data-home-block-parallax", "true");
      resizeObserver?.observe(anchor);
      resizeObserver?.observe(node);
    });

    layoutDirty = true;
    update();
  }

  function unmount() {
    if (!mounted) return;
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    resizeObserver?.disconnect();

    records.forEach(record => {
      restoreAttribute(record.node, "data-home-block-parallax", record.previousMarker);
      restoreAttribute(record.node, "data-home-block-active", record.previousActive);
      if (record.previousOffset) {
        record.node.style.setProperty("--home-block-y", record.previousOffset, record.previousPriority);
      } else {
        record.node.style.removeProperty("--home-block-y");
      }
    });

    records.length = 0;
    if (previousRootOverlap) {
      container.style.setProperty("--home-cta-overhang", previousRootOverlap, previousRootPriority);
    } else container.style.removeProperty("--home-cta-overhang");
    if (footer && footerState) {
      restoreAttribute(footer, "data-home-block-footer", footerState.marker);
      if (footerState.overlap) {
        footer.style.setProperty("--home-cta-overhang", footerState.overlap, footerState.priority);
      } else footer.style.removeProperty("--home-cta-overhang");
    }
    footer = null;
    footerState = null;
    layoutDirty = true;
    restoreAttribute(container, "data-home-blocks", previousContainerAttribute);
    mounted = false;
  }

  function sync() {
    if (disposed) return;
    if (!container.hidden && container.isConnected && container.getClientRects().length) mount();
    else unmount();
  }

  function visibility() {
    if (!document.hidden) schedule();
  }

  const resizeObserver = "ResizeObserver" in window
    ? new ResizeObserver(requestLayout)
    : null;
  const observer = new MutationObserver(sync);
  observer.observe(container, {
    attributes: true,
    attributeFilter: ["hidden", "class", "style"]
  });

  window.addEventListener("scroll", schedule, { passive: true, signal });
  window.addEventListener("resize", requestLayout, { passive: true, signal });
  document.addEventListener("visibilitychange", visibility, { signal });
  motion.addEventListener("change", schedule, { signal });
  sync();

  return function cleanupBlockMotion() {
    disposed = true;
    controller.abort();
    observer.disconnect();
    unmount();
  };
}

export function renderHome() {
  const container = document.getElementById("view-home");
  if (!container) {
    throw new Error("De homepage kan niet worden opgebouwd: #view-home ontbreekt.");
  }
  cleanupBlockParallax?.();
  cleanupBlockParallax = null;
  cleanupContours?.();
  cleanupContours = null;
  cleanupEditorialHeader?.();
  cleanupEditorialHeader = null;
  cleanupHero?.();
  cleanupHero = null;

  document.querySelectorAll("body > .site-footer > .home-footer-decorations").forEach(node => node.remove());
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
  cleanupContours = initializeContourDecorations(container);
  cleanupEditorialHeader = initializeEditorialHeader(container);
  cleanupBlockParallax = initializeBlockParallax(container);
}
