/*
 * NATUUR IN JE WERK — HOMEPAGE
 * Vijf blokken, inclusief uitleg en roadmap onder de hero.
 * De bestaande footer blijft in index.html.
 * Versie: actuele homepage met historische museumwatermerken.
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
let cleanupMuseum = null;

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

/* Historische scans als monochroom watermerk, zonder zichtbaar papierkader. */
[data-home-museum-host="true"]{position:relative;isolation:isolate}
[data-home-museum-host="true"] > .home-inner,
[data-home-museum-host="true"] > .footer-inner{position:relative;z-index:1}
.home-museum-layer{position:absolute;inset:0;z-index:0;overflow:hidden;pointer-events:none;user-select:none;-webkit-user-select:none}
.home-museum-svg{position:absolute;z-index:0;display:block;max-width:none;pointer-events:none;user-select:none;-webkit-user-select:none;transform:translate3d(0,var(--museum-shift,0px),0);transform-origin:center;transition:none!important}
.home-museum-svg[hidden]{display:none!important}
@media(prefers-reduced-motion:reduce){.home-museum-svg{transform:none!important;transition:none!important;animation:none!important}}
@media print{.home-museum-layer{display:none!important}}

/* Alleen op de homepage: ruimte voor de buitenmarges van de prenten. */
.main-content:has(#view-home:not([hidden])){width:100%;max-width:none;margin-inline:0;padding-inline:0}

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


// Bronbestanden blijven historische scans; geen nieuw getekende diercontouren.
const HOME_MUSEUM_PRINTS = [
  {
    "id": "grutto",
    "species": "Limosa limosa",
    "target": ".home-roadmap",
    "side": "right",
    "top": "25%",
    "width": 224,
    "offset": 48,
    "opacity": 0.04,
    "ink": "#1B364C",
    "widthOriginal": 474,
    "heightOriginal": 681,
    "file": "Limosa limosa.jpg",
    "credit": "Grutto, uit Naumann: Naturgeschichte der Vögel Mitteleuropas.",
    "rights": "Raadpleeg de rechtenvermelding op de Commons-bestandspagina.",
    "src": "https://upload.wikimedia.org/wikipedia/commons/b/b5/Limosa_limosa.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Limosa_limosa.jpg",
    "localSrc": null
  },
  {
    "id": "zandhagedis",
    "species": "Lacerta agilis",
    "target": ".home-ambassador-teaser",
    "side": "left",
    "top": "24%",
    "width": 160,
    "offset": 24,
    "opacity": 0.03,
    "ink": "#FFFFFF",
    "widthOriginal": 1364,
    "heightOriginal": 380,
    "file": "Brockhaus' Konversations-Lexikon (1892) (Lacerta agilis).jpg",
    "credit": "Brockhaus' Konversations-Lexikon (1892); digitalisering Internet Archive Book Images.",
    "rights": "Flickr Commons: no known copyright restrictions; dit is geen expliciete CC0-verklaring.",
    "src": "https://upload.wikimedia.org/wikipedia/commons/0/05/Brockhaus%27_Konversations-Lexikon_(1892)_(Lacerta_agilis).jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Brockhaus%27_Konversations-Lexikon_(1892)_(Lacerta_agilis).jpg",
    "localSrc": null
  },
  {
    "id": "bever",
    "species": "Castor fiber",
    "target": "body > .site-footer",
    "side": "left",
    "bottom": "16px",
    "width": 176,
    "offset": 24,
    "opacity": 0.03,
    "ink": "#FFFFFF",
    "widthOriginal": 708,
    "heightOriginal": 410,
    "file": "Die Gartenlaube (1858) b 068 white background.jpg",
    "credit": "Die Gartenlaube (1858), Der Biber; versie met witte achtergrond.",
    "rights": "Historische publicatie; controleer de afzonderlijke Commons-bestandspagina voor de scan en bewerking.",
    "src": "https://upload.wikimedia.org/wikipedia/commons/0/09/Die_Gartenlaube_(1858)_b_068_white_background.jpg",
    "sourcePage": "https://commons.wikimedia.org/wiki/File:Die_Gartenlaube_(1858)_b_068_white_background.jpg",
    "localSrc": null
  }
];
let museumInstance = 0;

function initializeMuseumWatermarks(container) {
  const namespace = "http://www.w3.org/2000/svg";
  const instance = ++museumInstance;
  const motion = matchMedia("(prefers-reduced-motion: reduce)");
  const controller = new AbortController();
  const signal = controller.signal;
  const records = [];
  const layers = new Map();
  let frame = 0;
  let needsLayout = true;
  let mounted = false;
  let disposed = false;
  let imageController = null;

  function svgNode(tag, attrs = {}) {
    const node = document.createElementNS(namespace, tag);
    Object.entries(attrs).forEach(([name, value]) => node.setAttribute(name, String(value)));
    return node;
  }
  function setVisible(node, visible) {
    if (visible) node.removeAttribute("hidden");
    else node.setAttribute("hidden", "");
  }
  function schedule() {
    if (disposed || !mounted || document.hidden || !records.length || frame) return;
    frame = requestAnimationFrame(paint);
  }
  function requestLayout() { needsLayout = true; schedule(); }
  function calculateLayout(record) {
    const { host, content, spec } = record;
    if (!content || !content.getClientRects().length) return { visible: false };
    const outer = host.getBoundingClientRect();
    const inner = content.getBoundingClientRect();
    const padding = getComputedStyle(content);
    const start = inner.left + parseFloat(padding.paddingLeft || "0");
    const end = inner.right - parseFloat(padding.paddingRight || "0");
    const gutter = spec.side === "left" ? start - outer.left : outer.right - end;
    const available = Math.max(0, gutter - 24);
    // Geen afbeelding achter tekst of kaarten: bij weinig marge geheel weglaten.
    if (available < Math.max(72, spec.width * 0.55)) return { visible: false };
    return { visible: true, offset: Math.min(spec.offset, available - spec.width) };
  }
  function paint() {
    frame = 0;
    if (disposed || !mounted || document.hidden) return;
    const updates = records.map(record => {
      const layout = needsLayout ? calculateLayout(record) : record.layout;
      const rect = record.host.getBoundingClientRect();
      const y = motion.matches || rect.bottom < 0 || rect.top > innerHeight
        ? 0 : Math.max(-20, Math.min(20, (innerHeight / 2 - rect.top - rect.height / 2) * 0.035));
      return { record, layout, y };
    });
    needsLayout = false;
    updates.forEach(({ record, layout, y }) => {
      record.layout = layout;
      if (layout?.visible && !record.requested) {
        record.requested = true;
        record.image.setAttribute("href", record.spec.localSrc || record.spec.src);
      }
      const visible = Boolean(layout?.visible && record.loaded && !record.failed);
      setVisible(record.node, visible);
      if (layout?.visible) record.node.style.setProperty(record.spec.side, layout.offset + "px");
      record.node.style.setProperty("--museum-shift", y.toFixed(2) + "px");
    });
  }
  const resizeObserver = "ResizeObserver" in window ? new ResizeObserver(requestLayout) : null;

  function mount() {
    if (mounted || disposed) return;
    mounted = true;
    imageController = new AbortController();
    HOME_MUSEUM_PRINTS.forEach(spec => {
      const host = spec.target.startsWith("body")
        ? document.querySelector(spec.target) : container.querySelector(spec.target);
      if (!host) return;
      if (!layers.has(host)) {
        const layer = createElement("div", "home-museum-layer");
        layer.setAttribute("aria-hidden", "true");
        const previous = host.getAttribute("data-home-museum-host");
        host.setAttribute("data-home-museum-host", "true");
        host.append(layer);
        layers.set(host, { layer, previous });
        resizeObserver?.observe(host);
      }
      const filterId = `museum-ink-${instance}-${spec.id}`;
      const node = svgNode("svg", {
        class: `home-museum-svg home-museum-${spec.id}`, viewBox: `0 0 ${spec.widthOriginal} ${spec.heightOriginal}`,
        "aria-hidden": "true", focusable: "false", role: "presentation", hidden: "",
        "data-species": spec.species, "data-source": spec.sourcePage,
        preserveAspectRatio: "xMidYMid meet"
      });
      node.style.width = spec.width + "px";
      node.style.height = (spec.width * spec.heightOriginal / spec.widthOriginal) + "px";
      node.style.opacity = String(spec.opacity);
      if (spec.top) node.style.top = spec.top;
      if (spec.bottom) node.style.bottom = spec.bottom;
      const defs = svgNode("defs");
      const filter = svgNode("filter", { id: filterId, x: "0%", y: "0%", width: "100%", height: "100%", "color-interpolation-filters": "sRGB" });
      const hex = spec.ink.replace("#", "");
      const rgb = [0,2,4].map(index => parseInt(hex.slice(index,index + 2), 16) / 255);
      filter.append(svgNode("feColorMatrix", { type: "matrix", values:
        `0 0 0 0 ${rgb[0]} 0 0 0 0 ${rgb[1]} 0 0 0 0 ${rgb[2]} -0.2126 -0.7152 -0.0722 0 1` }));
      const alpha = svgNode("feComponentTransfer");
      alpha.append(svgNode("feFuncA", { type: "linear", slope: "1.1", intercept: "-0.035" }));
      filter.append(alpha); defs.append(filter);
      const image = svgNode("image", { x: 0, y: 0, width: spec.widthOriginal, height: spec.heightOriginal,
        preserveAspectRatio: "xMidYMid meet", filter: `url(#${filterId})` });
      const record = { host, spec, node, image, requested: false, loaded: false, failed: false, layout: null,
        content: host.querySelector(".home-inner, .footer-inner"), usingRemote: !spec.localSrc };
      image.addEventListener("load", () => { record.loaded = true; record.failed = false; requestLayout(); }, { signal: imageController.signal });
      image.addEventListener("error", () => {
        if (!record.usingRemote && spec.src) {
          record.usingRemote = true;
          image.setAttribute("href", spec.src);
          return;
        }
        record.failed = true;
        record.loaded = false;
        setVisible(node, false);
        node.dataset.state = "unavailable";
      }, { signal: imageController.signal });
      node.append(defs, image);
      layers.get(host).layer.append(node);
      records.push(record);
      if (record.content) resizeObserver?.observe(record.content);
    });
    requestLayout();
  }
  function unmount() {
    if (frame) cancelAnimationFrame(frame);
    frame = 0;
    imageController?.abort(); imageController = null;
    resizeObserver?.disconnect();
    layers.forEach(({layer, previous}, host) => {
      layer.remove();
      if (previous === null) host.removeAttribute("data-home-museum-host");
      else host.setAttribute("data-home-museum-host", previous);
    });
    layers.clear(); records.length = 0;
    mounted = false; needsLayout = true;
  }
  function sync() {
    if (disposed) return;
    if (!container.hidden && container.isConnected && container.getClientRects().length) mount();
    else unmount();
  }
  const observer = new MutationObserver(sync);
  observer.observe(container, { attributes: true, attributeFilter: ["hidden", "class", "style"] });
  window.addEventListener("scroll", schedule, { passive: true, signal });
  window.addEventListener("resize", requestLayout, { passive: true, signal });
  document.addEventListener("visibilitychange", schedule, { signal });
  motion.addEventListener("change", schedule, { signal });
  sync();
  return () => { disposed = true; controller.abort(); observer.disconnect(); unmount(); };
}

export function renderHome() {
  const container = document.getElementById("view-home");
  if (!container) {
    throw new Error("De homepage kan niet worden opgebouwd: #view-home ontbreekt.");
  }
  cleanupMuseum?.();
  cleanupMuseum = null;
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
  cleanupMuseum = initializeMuseumWatermarks(container);
  cleanupEditorialHeader = initializeEditorialHeader(container);
}
