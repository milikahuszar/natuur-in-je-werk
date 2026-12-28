/*
 * NATUUR IN JE WERK — HOMEPAGE
 *
 * Vier blokken:
 * 1. Videohero met één primaire Projectstart-knop.
 * 2. Vier ambassadeurskaarten.
 * 3. Drie uitgelichte praktijkvoorbeelden.
 * 4. Rustige uitnodiging om een project te delen.
 *
 * De bestaande footer wordt vanuit index.html behouden.
 *
 * Gebruikt:
 * - ./data.js
 * - ../css/style.css, geladen vanuit index.html
 */

import {
  getFeaturedProjects
} from "./data.js";


const HERO_VIDEO_URL = "./videos/hero-natuur.mp4.mov";

const PROJECT_START_URL = "./projectstart.html";

const PROJECT_CARDS_URL =
  `${PROJECT_START_URL}#ambassadeurskaarten`;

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


/*
 * Veilige DOM-hulpfuncties.
 * Tekst wordt niet als HTML geïnterpreteerd.
 */
function createElement(tag, className = "", text = "") {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== "") {
    element.textContent = text;
  }

  return element;
}


function createLink(text, href, className = "") {
  const link = createElement("a", className, text);

  link.setAttribute("href", href);

  return link;
}


/*
 * Homepagevormgeving.
 *
 * Het eerdere stijlblok wordt vervangen, zodat oude
 * ambassadeursopmaak niet naast de nieuwe blijft staan.
 */
function ensureHomeStyles() {
  const styleId = "home-ambassador-teaser-styles";

  let style = document.getElementById(styleId);

  if (!style) {
    style = document.createElement("style");
    style.id = styleId;
    document.head.append(style);
  }

  style.textContent = `
    /*
     * Basis en gedeelde afmetingen.
     */

    #view-home {
      --home-navy: #1B364C;
      --home-white: #FFFFFF;
      --home-lime: #DDF067;
      --home-lime-soft: #F3F8D8;
      --home-text: #0F172A;
      --home-muted: #475569;
      --home-light-text: #E2E8F0;

      --home-content-width: var(--container-width, 1152px);
      --home-gutter: var(--page-gutter, 20px);
      --home-section-space: 80px;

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

    #view-home [hidden] {
      display: none !important;
    }

    #view-home .home-inner {
      width: min(
        calc(100% - var(--home-gutter) - var(--home-gutter)),
        var(--home-content-width)
      );

      min-width: 0;
      max-width: none;
      margin-inline: auto;
    }

    /*
     * Gedeelde knoppen.
     */

    #view-home .home-action {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      flex: 0 1 auto;
      gap: 8px;

      min-height: 48px;
      max-width: 100%;
      padding: 12px 20px;

      border: 1px solid transparent;
      border-radius: 12px;

      font-family: var(--font-body, system-ui, sans-serif);
      font-size: 0.9375rem;
      font-weight: 650;
      line-height: 1.5;
      text-align: center;
      text-decoration: none;

      transition:
        background-color 160ms ease,
        border-color 160ms ease,
        box-shadow 160ms ease;
    }

    #view-home .home-action-lime {
      border-color: var(--home-lime);
      background: var(--home-lime);
      color: var(--home-navy);
    }

    #view-home .home-action-lime:hover {
      border-color: var(--home-lime);
      background: var(--home-lime);
      color: var(--home-navy);

      box-shadow: 0 4px 14px rgb(27 54 76 / 14%);
    }

    #view-home .home-action-outline {
      border-color: rgb(255 255 255 / 55%);
      background: transparent;
      color: var(--home-white);
    }

    #view-home .home-action-outline:hover {
      border-color: var(--home-white);
      background: rgb(255 255 255 / 8%);
      color: var(--home-white);
    }

    #view-home .home-action-navy {
      border-color: var(--home-navy);
      background: var(--home-navy);
      color: var(--home-white);
    }

    #view-home .home-action-navy:hover {
      border-color: var(--home-navy);
      background: var(--home-navy);
      color: var(--home-white);

      box-shadow: 0 4px 14px rgb(27 54 76 / 16%);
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

    /*
     * 1. Hero.
     */

    #view-home > .home-video-hero {
      position: relative;
      isolation: isolate;

      display: grid;
      align-items: center;

      width: 100%;
      max-width: none;
      min-height: clamp(500px, 72vh, 720px);
      margin: 0;
      padding: 88px 0;

      overflow: hidden;

      border: 0;
      border-radius: 0;

      background: var(--home-navy);
      color: var(--home-white);
    }

    #view-home .home-video-media {
      position: absolute;
      inset: 0;
      z-index: 0;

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

      background: linear-gradient(
        90deg,
        rgb(27 54 76 / 94%) 0%,
        rgb(27 54 76 / 84%) 48%,
        rgb(27 54 76 / 64%) 100%
      );
    }

    #view-home .home-video-content {
      position: relative;
      z-index: 1;

      padding: 0;
    }

    #view-home .home-video-content h1 {
      max-width: 920px;
      margin: 0;

      color: var(--home-white);
      font-size: clamp(2.25rem, 5vw, 4rem);
      line-height: 1.1;
      letter-spacing: -0.035em;
    }

    #view-home .home-video-intro {
      max-width: 760px;
      margin: 24px 0 0;

      color: var(--home-light-text);
      font-size: clamp(1.0625rem, 1.8vw, 1.25rem);
      line-height: 1.7;
      text-wrap: pretty;
    }

    #view-home .home-video-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-start;
      gap: 12px;

      margin: 30px 0 0;
      padding: 0;
    }

    #view-home .home-video-controls {
      position: absolute;
      right: var(--home-gutter);
      bottom: 20px;
      z-index: 2;

      display: flex;
      align-items: center;

      margin: 0;
      padding: 0;
    }

    #view-home .home-video-toggle {
      min-height: 38px;
      padding: 8px 12px;

      border: 1px solid rgb(255 255 255 / 35%);
      border-radius: 9px;

      background: rgb(27 54 76 / 60%);
      color: var(--home-white);

      font: 400 0.75rem/1.5
        var(--font-body, system-ui, sans-serif);

      cursor: pointer;
    }

    #view-home .home-video-toggle:hover {
      border-color: rgb(255 255 255 / 70%);
      background: rgb(27 54 76 / 85%);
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

    /*
     * 2. Ambassadeurs.
     * Direct onder de hero, zonder tussenliggend uitlegblok.
     */

    #view-home > .home-ambassador-teaser {
      width: 100%;
      max-width: none;
      margin: 0;
      padding: var(--home-section-space) 0;

      border: 0;
      border-radius: 0;

      background: var(--home-navy);
      color: var(--home-white);
    }

    #view-home .home-ambassador-heading {
      display: block;
      margin: 0 0 32px;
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

      color: var(--home-light-text);
      font-size: 1rem;
      line-height: 1.65;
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

      box-shadow: 0 4px 12px rgb(0 0 0 / 8%);

      transition:
        transform 180ms ease,
        box-shadow 180ms ease;
    }

    #view-home .home-ambassador-card:hover {
      transform: translateY(-3px);

      background: var(--home-white);
      color: var(--home-navy);

      box-shadow: 0 12px 26px rgb(0 0 0 / 18%);
    }

    #view-home .home-ambassador-image {
      display: block;
      flex-shrink: 0;

      width: 100%;
      height: auto;
      aspect-ratio: 4 / 5;

      border-radius: 12px;
      background: #F8FAFC;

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

      color: var(--home-text);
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
      background: var(--home-lime-soft);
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
      gap: 8px 30px;

      margin: 28px 0 0;
      padding: 0;
    }

    #view-home .home-ambassador-text-link {
      display: inline-flex;
      align-items: center;

      min-height: 44px;
      max-width: 100%;
      padding: 8px 0;

      color: var(--home-light-text);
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

    /*
     * 3. Praktijkvoorbeelden.
     */

    #view-home > .home-featured {
      width: 100%;
      max-width: none;
      margin: 0;
      padding: var(--home-section-space) 0;

      border: 0;
      border-radius: 0;

      background: var(--home-white);
      color: var(--home-navy);
    }

    #view-home .home-featured-heading {
      margin: 0 0 32px;
    }

    #view-home .home-featured-heading h2 {
      max-width: 900px;
      margin: 0;

      color: var(--home-navy);
    }

    #view-home .home-projects-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      align-items: stretch;
      gap: 24px;
    }

    #view-home .home-featured-card {
      display: flex;
      flex-direction: column;

      min-width: 0;
      height: 100%;
      margin: 0;
      padding: 0;

      overflow: hidden;

      border: 1px solid #E2E8F0;
      border-radius: 16px;

      background: var(--home-white);
      box-shadow: none;
    }

    #view-home .home-project-figure {
      flex-shrink: 0;

      width: 100%;
      margin: 0;

      overflow: hidden;

      background: #F1F5F9;
    }

    #view-home .home-project-image {
      display: block;

      width: 100%;
      height: auto;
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
      padding: 24px;
    }

    #view-home .home-project-title {
      margin: 0 0 12px;

      color: var(--home-navy);
      font-size: 1.375rem;
      line-height: 1.3;
      letter-spacing: -0.02em;
    }

    #view-home .home-project-description {
      margin: 0 0 24px;

      color: var(--home-muted);
      font-size: 0.9375rem;
      line-height: 1.7;
    }

    #view-home .home-project-button {
      align-self: flex-start;
      margin-top: auto;
    }

    #view-home .home-projects-empty {
      margin: 0;
      color: var(--home-muted);
      line-height: 1.7;
    }

    /*
     * 4. Rustige afsluiter.
     */

    #view-home > .home-share {
      width: 100%;
      max-width: none;
      margin: 0;
      padding: var(--home-section-space) 0;

      border: 0;
      border-top: 1px solid #E2E8F0;
      border-radius: 0;

      background: var(--home-white);
      color: var(--home-navy);
    }

    #view-home .home-share-inner {
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 24px 40px;
    }

    #view-home .home-share-title {
      max-width: 720px;
      margin: 0;

      color: var(--home-navy);
      text-wrap: pretty;
    }

    #view-home .home-share-action {
      flex-shrink: 0;
    }

    /*
     * Bestaande footer.
     * Geen extra footer toevoegen vanuit deze module.
     */

    @media screen {
      body:has(#view-home:not([hidden])) > .site-footer {
        width: 100%;
        max-width: none;
        margin-top: 0;

        border-top: 1px solid rgb(255 255 255 / 10%);

        background: #1B364C;
        color: #CBD5E1;
      }

      body:has(#view-home:not([hidden]))
        > .site-footer .footer-title {
        color: #FFFFFF;
      }

      body:has(#view-home:not([hidden]))
        > .site-footer .footer-description,
      body:has(#view-home:not([hidden]))
        > .site-footer .footer-copyright {
        color: #CBD5E1;
      }

      body:has(#view-home:not([hidden]))
        > .site-footer a {
        color: #E2E8F0;
      }

      body:has(#view-home:not([hidden]))
        > .site-footer a:hover {
        color: #FFFFFF;
        text-decoration: underline;
        text-underline-offset: 4px;
      }

      body:has(#view-home:not([hidden]))
        > .site-footer a:focus-visible {
        outline: 3px solid #DDF067;
        outline-offset: 4px;
      }
    }

    /*
     * Tablet.
     */

    @media (max-width: 1100px) {
      #view-home .home-ambassador-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 960px) {
      #view-home {
        --home-section-space: 64px;
      }

      #view-home .home-projects-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      #view-home .home-share-inner {
        flex-direction: column;
        align-items: flex-start;
      }
    }

    /*
     * Mobiel.
     */

    @media (max-width: 640px) {
      #view-home {
        --home-section-space: 48px;
      }

      #view-home > .home-video-hero {
        min-height: 540px;
        padding: 64px 0 88px;
      }

      #view-home .home-video-content h1 {
        font-size: clamp(2rem, 8vw, 2.75rem);
        line-height: 1.12;
      }

      #view-home .home-video-intro {
        margin-top: 20px;
        font-size: 1rem;
      }

      #view-home .home-video-actions {
        gap: 10px;
        margin-top: 24px;
      }

      #view-home .home-video-actions .home-action {
        padding: 12px 16px;
        font-size: 0.875rem;
      }

      #view-home .home-ambassador-heading,
      #view-home .home-featured-heading {
        margin-bottom: 24px;
      }

      #view-home .home-ambassador-grid {
        grid-template-columns: minmax(0, 1fr);
        gap: 20px;
      }

      #view-home .home-ambassador-card {
        max-width: 380px;
        margin-inline: auto;
      }

      #view-home .home-ambassador-links {
        gap: 4px 24px;
        margin-top: 24px;
      }

      #view-home .home-projects-grid {
        grid-template-columns: minmax(0, 1fr);
        gap: 20px;
      }

      #view-home .home-project-body {
        padding: 22px;
      }

      #view-home .home-share-inner {
        gap: 24px;
      }
    }

    /*
     * Minder beweging.
     */

    @media (prefers-reduced-motion: reduce) {
      #view-home .home-ambassador-card,
      #view-home .home-action {
        transition: none;
      }

      #view-home .home-ambassador-card:hover {
        transform: none;
      }
    }

    /*
     * Afdrukken.
     */

    @media print {
      #view-home > .home-video-hero {
        min-height: 0;
        padding-block: 24px;

        background: #FFFFFF;
        color: #000000;
      }

      #view-home .home-video-media,
      #view-home .home-video-controls {
        display: none;
      }

      #view-home .home-video-content h1,
      #view-home .home-video-intro {
        color: #000000;
      }

      #view-home > .home-ambassador-teaser,
      #view-home > .home-featured,
      #view-home > .home-share {
        padding-block: 24px;

        background: #FFFFFF;
        color: #000000;
      }

      #view-home .home-ambassador-heading h2,
      #view-home .home-ambassador-intro,
      #view-home .home-ambassador-text-link {
        color: #000000;
      }

      #view-home .home-ambassador-grid,
      #view-home .home-projects-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }

      #view-home .home-ambassador-card,
      #view-home .home-featured-card {
        border-color: #CBD5E1;
        box-shadow: none;
        break-inside: avoid;
      }
    }
  `;
}


/*
 * 1. Videohero.
 */
function createHero(projects) {
  const section = createElement(
    "section",
    "home-video-hero"
  );

  section.setAttribute("aria-labelledby", "home-title");

  const media = createElement(
    "div",
    "home-video-media"
  );

  media.setAttribute("aria-hidden", "true");

  const fallbackProject = projects.find(project => (
    project.hoofdfoto &&
    typeof project.hoofdfoto.url === "string" &&
    project.hoofdfoto.url.trim()
  ));

  if (fallbackProject) {
    const fallbackImage = createElement(
      "img",
      "home-video-fallback"
    );

    fallbackImage.alt = "";
    fallbackImage.decoding = "async";
    fallbackImage.loading = "eager";

    fallbackImage.addEventListener(
      "error",
      () => {
        fallbackImage.hidden = true;
      },
      { once: true }
    );

    fallbackImage.src = fallbackProject.hoofdfoto.url;

    media.append(fallbackImage);
  }

  const video = createElement(
    "video",
    "home-video-background"
  );

  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = "metadata";

  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("aria-hidden", "true");
  video.setAttribute("tabindex", "-1");

  if (fallbackProject) {
    video.poster = fallbackProject.hoofdfoto.url;
  }

  video.src = HERO_VIDEO_URL;

  const overlay = createElement(
    "div",
    "home-video-overlay"
  );

  media.append(video, overlay);

  const content = createElement(
    "div",
    "home-inner home-video-content"
  );

  const title = createElement(
    "h1",
    "",
    "Voorkom dure verrassingen bij je projectstart."
  );

  title.id = "home-title";

  const introduction = createElement(
    "p",
    "home-video-intro",
    "Een 5-minuten blinde-vlek-check zonder ecologische voorkennis. " +
    "Direct bruikbaar in jullie eigen overleg, " +
    "zonder inlog of nieuwe software."
  );

  const actions = createElement(
    "div",
    "home-video-actions"
  );

  const projectstartButton = createLink(
    "Projectstart →",
    PROJECT_CARDS_URL,
    "home-action home-action-lime"
  );

  const projectsButton = createLink(
    "Spiek bij andere projecten →",
    "#projects",
    "home-action home-action-outline"
  );

  actions.append(
    projectstartButton,
    projectsButton
  );

  content.append(
    title,
    introduction,
    actions
  );

  const controls = createElement(
    "div",
    "home-video-controls"
  );

  const toggleButton = createElement(
    "button",
    "home-video-toggle",
    "Video afspelen"
  );

  toggleButton.type = "button";

  toggleButton.setAttribute(
    "aria-label",
    "Achtergrondvideo afspelen"
  );

  const status = createElement(
    "p",
    "home-video-status"
  );

  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");

  controls.append(toggleButton);

  section.append(
    media,
    content,
    controls,
    status
  );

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
        ? "Video afspelen"
        : "Video pauzeren";

      toggleButton.setAttribute(
        "aria-label",
        video.paused
          ? "Achtergrondvideo afspelen"
          : "Achtergrondvideo pauzeren"
      );
    }

    function isHomeVisible() {
      return (
        !container.hidden &&
        !document.hidden &&
        section.isConnected
      );
    }

    function attemptPlayback() {
      const promise = video.play();

      if (promise && typeof promise.catch === "function") {
        promise.catch(error => {
          if (
            destroyed ||
            error.name === "AbortError" ||
            videoFailed
          ) {
            return;
          }

          playbackBlocked = true;

          status.textContent =
            "De achtergrondvideo is niet automatisch gestart. " +
            "Gebruik de afspeelknop om deze te starten.";

          updateButton();
        });
      }
    }

    function syncPlayback() {
      if (destroyed) {
        return;
      }

      const prefersStillImage = reducedMotion.matches;

      video.hidden = prefersStillImage || videoFailed;
      toggleButton.hidden = prefersStillImage || videoFailed;

      const shouldPlay =
        isHomeVisible() &&
        !prefersStillImage &&
        !videoFailed &&
        !userPaused &&
        !playbackBlocked;

      if (shouldPlay) {
        attemptPlayback();
      } else {
        video.pause();
      }

      updateButton();
    }

    function handleToggle() {
      if (videoFailed || reducedMotion.matches) {
        return;
      }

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

    function handleVisibilityChange() {
      syncPlayback();
    }

    toggleButton.addEventListener(
      "click",
      handleToggle
    );

    video.addEventListener(
      "play",
      updateButton
    );

    video.addEventListener(
      "pause",
      updateButton
    );

    video.addEventListener(
      "error",
      handleError
    );

    reducedMotion.addEventListener(
      "change",
      handleMotionChange
    );

    document.addEventListener(
      "visibilitychange",
      handleVisibilityChange
    );

    const observer = new MutationObserver(syncPlayback);

    observer.observe(container, {
      attributes: true,
      attributeFilter: ["hidden", "class", "style"]
    });

    if (video.error) {
      handleError();
    }

    syncPlayback();

    return function cleanup() {
      destroyed = true;

      observer.disconnect();
      video.pause();

      toggleButton.removeEventListener(
        "click",
        handleToggle
      );

      video.removeEventListener(
        "play",
        updateButton
      );

      video.removeEventListener(
        "pause",
        updateButton
      );

      video.removeEventListener(
        "error",
        handleError
      );

      reducedMotion.removeEventListener(
        "change",
        handleMotionChange
      );

      document.removeEventListener(
        "visibilitychange",
        handleVisibilityChange
      );
    };
  }

  return {
    section,
    initialize
  };
}


/*
 * 2. Ambassadeurskaarten.
 */
function createAmbassadorTeaserSection() {
  const section = createElement(
    "section",
    "home-ambassador-teaser"
  );

  section.setAttribute(
    "aria-labelledby",
    "home-ambassador-title"
  );

  const inner = createElement(
    "div",
    "home-inner"
  );

  const heading = createElement(
    "div",
    "home-ambassador-heading"
  );

  const title = createElement(
    "h2",
    "",
    "Kies jouw ambassadeur"
  );

  title.id = "home-ambassador-title";

  const introduction = createElement(
    "p",
    "home-ambassador-intro",
    "Welk landschap raakt jouw plan? Kies een kaart " +
    "voor een snelle blinde-vlek-check."
  );

  heading.append(
    title,
    introduction
  );

  const grid = createElement(
    "div",
    "home-ambassador-grid"
  );

  FEATURED_AMBASSADORS.forEach(animal => {
    const cardUrl =
      `${PROJECT_START_URL}?kaart=${encodeURIComponent(animal.id)}` +
      "#ambassadeurskaarten";

    const card = createLink(
      "",
      cardUrl,
      "home-ambassador-card"
    );

    card.setAttribute(
      "aria-label",
      `${animal.name} — ${animal.trigger} Open de ambassadeurskaart.`
    );

    const image = createElement(
      "img",
      "home-ambassador-image"
    );

    image.src = animal.image;
    image.alt = `${animal.name} in een geïllustreerd leefgebied.`;
    image.width = 864;
    image.height = 1152;
    image.loading = "lazy";
    image.decoding = "async";

    const body = createElement(
      "div",
      "home-ambassador-card-body"
    );

    body.append(
      createElement(
        "h3",
        "home-ambassador-name",
        animal.name
      ),
      createElement(
        "span",
        "home-ambassador-habitat",
        animal.habitat
      ),
      createElement(
        "span",
        "home-ambassador-trigger",
        animal.trigger
      )
    );

    card.append(
      image,
      body
    );

    grid.append(card);
  });

  const links = createElement(
    "nav",
    "home-ambassador-links"
  );

  links.setAttribute(
    "aria-label",
    "Meer ambassadeurskaarten"
  );

  links.append(
    createLink(
      "Bekijk alle 8 kaarten →",
      PROJECT_CARDS_URL,
      "home-ambassador-text-link"
    ),
    createLink(
      "Of laat je verrassen →",
      PROJECT_RANDOM_CARD_URL,
      "home-ambassador-text-link"
    )
  );

  inner.append(
    heading,
    grid,
    links
  );

  section.append(inner);

  return section;
}


/*
 * Eén korte beschrijving per project.
 *
 * Gebruikt de eerste zin uit de bestaande samenvatting.
 * Zeer lange zinnen worden op een woordgrens ingekort.
 */
function getShortProjectDescription(project) {
  const text = typeof project.samenvatting === "string"
    ? project.samenvatting.replace(/\s+/g, " ").trim()
    : "";

  if (!text) {
    return "Bekijk dit praktijkvoorbeeld.";
  }

  const firstSentence = text.match(
    /^.*?[.!?](?=\s|$)/u
  );

  const sentence = firstSentence
    ? firstSentence[0]
    : text;

  const maxLength = 170;

  if (sentence.length <= maxLength) {
    return sentence;
  }

  const fragment = sentence.slice(0, maxLength - 1);

  const lastSpace = fragment.lastIndexOf(" ");

  const shortened = lastSpace > 0
    ? fragment.slice(0, lastSpace)
    : fragment;

  return shortened.replace(/[,:;.!?…-]+$/u, "") + "…";
}


/*
 * Uitgelichte projectkaart.
 *
 * Alleen:
 * - Afbeelding.
 * - Titel.
 * - Eén korte beschrijving.
 * - Eén knop.
 *
 * Titel en afbeelding krijgen geen extra link.
 */
function createFeaturedCard(project) {
  const article = createElement(
    "article",
    "home-featured-card"
  );

  const projectTitle = project.titel || "Project";

  const detailUrl =
    `#detail/${encodeURIComponent(project.id)}`;

  if (project.hoofdfoto && project.hoofdfoto.url) {
    const figure = createElement(
      "figure",
      "home-project-figure"
    );

    const image = createElement(
      "img",
      "home-project-image"
    );

    image.alt = project.hoofdfoto.alt || "";
    image.loading = "lazy";
    image.decoding = "async";

    image.addEventListener(
      "error",
      () => figure.remove(),
      { once: true }
    );

    image.src = project.hoofdfoto.url;

    figure.append(image);
    article.append(figure);
  }

  const body = createElement(
    "div",
    "home-project-body"
  );

  const title = createElement(
    "h3",
    "home-project-title",
    projectTitle
  );

  const description = createElement(
    "p",
    "home-project-description",
    getShortProjectDescription(project)
  );

  const detailButton = createLink(
    "Bekijk project →",
    detailUrl,
    "home-action home-action-lime home-project-button"
  );

  detailButton.setAttribute(
    "aria-label",
    `Bekijk project: ${projectTitle}`
  );

  body.append(
    title,
    description,
    detailButton
  );

  article.append(body);

  return article;
}


/*
 * 3. Praktijkvoorbeelden.
 *
 * Geen extra uitleg, badges, metadata of dubbele links.
 */
function createFeaturedSection(projects) {
  const section = createElement(
    "section",
    "home-featured"
  );

  section.setAttribute(
    "aria-labelledby",
    "featured-projects-title"
  );

  const inner = createElement(
    "div",
    "home-inner"
  );

  const heading = createElement(
    "div",
    "home-featured-heading"
  );

  const title = createElement(
    "h2",
    "",
    "Kijk eens wat anderen al hebben gemaakt!"
  );

  title.id = "featured-projects-title";

  heading.append(title);
  inner.append(heading);

  if (projects.length === 0) {
    inner.append(
      createElement(
        "p",
        "home-projects-empty",
        "Er zijn momenteel geen uitgelichte projecten."
      )
    );

    section.append(inner);

    return section;
  }

  const grid = createElement(
    "div",
    "home-projects-grid"
  );

  projects.forEach(project => {
    grid.append(createFeaturedCard(project));
  });

  inner.append(grid);
  section.append(inner);

  return section;
}


/*
 * 4. Rustige afsluiter.
 */
function createSubmissionSection() {
  const section = createElement(
    "section",
    "home-share"
  );

  section.setAttribute(
    "aria-labelledby",
    "share-project-title"
  );

  const inner = createElement(
    "div",
    "home-inner home-share-inner"
  );

  const title = createElement(
    "h2",
    "home-share-title",
    "Heb jij al een slimme oplossing?"
  );

  title.id = "share-project-title";

  const submitButton = createLink(
    "Zet jouw project erbij →",
    "#submit",
    "home-action home-action-navy home-share-action"
  );

  inner.append(
    title,
    submitButton
  );

  section.append(inner);

  return section;
}


/*
 * Publieke functie voor app.js.
 *
 * Uitsluitend deze vier blokken worden opgebouwd.
 * De footer blijft de bestaande footer uit index.html.
 */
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
    ? featured.filter(project => (
        project &&
        typeof project === "object"
      ))
    : [];

  const hero = createHero(projects);

  container.replaceChildren(
    hero.section,
    createAmbassadorTeaserSection(),
    createFeaturedSection(projects),
    createSubmissionSection()
  );

  cleanupHero = hero.initialize(container);
}
