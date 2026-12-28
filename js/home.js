/*
 * NATUUR IN JE WERK — HOMEPAGE MET VIDEO
 *
 * Gebruikt:
 * - ./data.js
 * - ../css/style.css, geladen vanuit index.html
 *
 * Video:
 * ./videos/hero-natuur.mp4.mov
 *
 * Projectstart-koppelingen:
 * ./projectstart.html#ambassadeurskaarten
 * ./projectstart.html?kaart=willekeurig#ambassadeurskaarten
 * ./projectstart.html?kaart=DIER-ID#ambassadeurskaarten
 */

import {
  SITE_CONFIG,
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
 * Tekst wordt als tekst geplaatst, niet als HTML.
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
 * Homepagevormgeving:
 *
 * - Marineblauwe achtergrond rond het limoengele kaartje.
 * - Naadloze aansluiting op de ambassadeursteaser.
 * - Vier gelijkhoge, witte ambassadeurskaarten.
 * - Ruime tekstvlakken en subtiele triggerregels.
 * - Marineblauwe footer, uitsluitend op de homepage.
 *
 * Het bestaande stijlblok wordt bij opnieuw renderen bijgewerkt.
 */
function ensureAmbassadorTeaserStyles() {
  const styleId = "home-ambassador-teaser-styles";

  let style = document.getElementById(styleId);

  if (!style) {
    style = document.createElement("style");
    style.id = styleId;
    document.head.append(style);
  }

  style.textContent = `
    /*
     * Ambassadeursteaser.
     */

    #view-home > .home-ambassador-teaser {
      width: 100%;
      max-width: none;
      padding-block: 64px;

      border: 0;
      border-radius: 0;

      background: #1B364C;
      color: #FFFFFF;
    }

    #view-home .home-ambassador-inner {
      width: min(
        calc(100% - var(--page-gutter, 20px) - var(--page-gutter, 20px)),
        var(--container-width, 1152px)
      );

      min-width: 0;
      margin-inline: auto;
    }

    /*
     * Ruime kopregel.
     */

    #view-home .home-ambassador-heading {
      display: flex;
      align-items: flex-end;
      justify-content: space-between;
      gap: 24px;

      margin-bottom: 32px;
    }

    #view-home .home-ambassador-heading-copy {
      flex: 1 1 auto;
      min-width: 0;
    }

    #view-home .home-ambassador-teaser h2 {
      max-width: 780px;
      margin: 0 0 14px;

      color: #FFFFFF;
    }

    #view-home .home-ambassador-intro {
      width: 100%;
      max-width: none;
      margin: 0;

      color: #CBD5E1;
      font-size: 1rem;
      line-height: 1.65;
      text-wrap: pretty;
    }

    #view-home .home-ambassador-all-link {
      display: inline-flex;
      align-items: center;
      flex-shrink: 0;

      min-height: 44px;
      padding-block: 8px;

      color: #DDF067;
      font-size: 0.9rem;
      font-weight: 650;
      line-height: 1.5;
      text-decoration: none;
      text-underline-offset: 4px;
    }

    #view-home .home-ambassador-all-link:hover {
      color: #DDF067;
      text-decoration: underline;
      text-decoration-thickness: 1px;
    }

    /*
     * Gelijkhoge kaarten.
     */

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

      min-width: 0;
      height: 100%;
      padding: 10px 10px 0;
      overflow: hidden;

      border: 1px solid rgb(255 255 255 / 70%);
      border-radius: 16px;

      background: #FFFFFF;
      color: #1B364C;

      text-align: center;
      text-decoration: none;

      transition:
        transform 180ms ease,
        box-shadow 180ms ease;
    }

    #view-home .home-ambassador-card:hover {
      transform: translateY(-4px);

      background: #FFFFFF;
      color: #1B364C;

      box-shadow: 0 14px 28px rgb(0 0 0 / 20%);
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

    /*
     * Tekstgedeelte:
     * 16px boven en aan de zijkanten.
     * 24px onder de triggerzin.
     */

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

      color: #0F172A;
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
      margin: 0 0 10px;
      padding: 5px 10px;

      border-radius: 999px;
      background: #F3F8D8;
      color: #1B364C;

      font-size: 0.7rem;
      font-weight: 500;
      line-height: 1.6;
    }

    /*
     * De trigger staat in de normale documentstroom.
     * Geen absolute positionering en geen afgekapte tekst.
     */

    #view-home .home-ambassador-trigger {
      position: static;

      display: block;
      width: 100%;
      max-width: 100%;
      margin: 0;
      padding: 0;

      overflow: visible;

      color: #475569;
      font-family: var(--font-body, system-ui, sans-serif);
      font-size: 0.75rem;
      font-weight: 400;
      line-height: 1.375;
      letter-spacing: normal;
      text-align: center;
      text-overflow: clip;
      white-space: normal;
      text-wrap: pretty;
    }

    #view-home .home-ambassador-teaser a:focus-visible {
      outline: 3px solid #DDF067;
      outline-offset: 5px;
    }

    /*
     * Marineblauwe band rond het bestaande limoengele kaartje.
     * De kaart zelf behoudt de oorspronkelijke vormgeving.
     */

    @media screen {
      #view-home > .home-start-band {
        width: 100%;
        max-width: none;

        margin-top: 0;
        margin-inline: 0;
        padding-top: 64px;

        border: 0;
        border-radius: 0;

        background: #1B364C;
      }

      #view-home .home-start-band > .home-start {
        width: min(
          calc(100% - var(--page-gutter, 20px) - var(--page-gutter, 20px)),
          var(--container-width, 1152px)
        );

        margin-block: 0;
        margin-inline: auto;
      }

      /*
       * Geen witte marge tussen de band en de teaser.
       */

      #view-home > .home-start-band + .home-ambassador-teaser {
        margin-top: 0;
      }

      /*
       * Marineblauwe footer uitsluitend op de homepage.
       */

      body:has(#view-home:not([hidden])) > .site-footer {
        width: 100%;
        max-width: none;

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
        > .site-footer .footer-nav a {
        color: #FFFFFF;
      }

      body:has(#view-home:not([hidden]))
        > .site-footer .footer-nav a:hover {
        color: #DDF067;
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
     * Geef de ondertitel op kleinere schermen meer breedte
     * door de overzichtslink op een eigen regel te zetten.
     */

    @media (max-width: 1100px) {
      #view-home .home-ambassador-heading {
        flex-direction: column;
        align-items: flex-start;
        gap: 14px;
      }

      #view-home .home-ambassador-heading-copy {
        width: 100%;
      }
    }

    @media (max-width: 960px) {
      #view-home .home-ambassador-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        gap: 22px;
      }
    }

    @media (max-width: 640px) {
      #view-home > .home-ambassador-teaser {
        padding-block: 48px;
      }

      #view-home .home-ambassador-heading {
        margin-bottom: 24px;
      }

      #view-home .home-ambassador-intro {
        font-size: 1rem;
      }

      #view-home .home-ambassador-grid {
        gap: 16px;
      }

      #view-home .home-ambassador-card {
        padding: 8px 8px 0;
      }
    }

    @media screen and (max-width: 640px) {
      #view-home > .home-start-band {
        padding-top: 48px;
      }
    }

    @media (max-width: 380px) {
      #view-home .home-ambassador-grid {
        grid-template-columns: minmax(0, 1fr);
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #view-home .home-ambassador-card {
        transition: none;
      }

      #view-home .home-ambassador-card:hover {
        transform: none;
      }
    }

    @media print {
      #view-home > .home-ambassador-teaser {
        padding-block: 24px;
        background: #FFFFFF;
        color: #000000;
      }

      #view-home .home-ambassador-teaser h2,
      #view-home .home-ambassador-intro,
      #view-home .home-ambassador-all-link {
        color: #000000;
      }

      #view-home .home-ambassador-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
        grid-auto-rows: auto;
      }

      #view-home .home-ambassador-card {
        border-color: #CBD5E1;
        box-shadow: none;
        break-inside: avoid;
      }
    }
  `;
}


/*
 * Grote video-opening.
 *
 * De donkere laag krijgt vormgeving in style.css.
 * De tekst blijft echte HTML boven de video.
 *
 * Als terugvalbeeld wordt een bestaande projectfoto gebruikt.
 */
function createHero(projects) {
  const section = createElement(
    "section",
    "home-video-hero"
  );

  section.setAttribute(
    "aria-labelledby",
    "home-title"
  );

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

  let fallbackImage = null;

  if (fallbackProject) {
    fallbackImage = createElement(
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
    "home-video-content"
  );

  const eyebrow = createElement(
    "p",
    "home-eyebrow",
    "GROEN DOEN OP JE WERK"
  );

  const title = createElement(
    "h1",
    "",
    "Geef de natuur een plekje op je werk."
  );

  title.id = "home-title";

  const introduction = createElement(
    "p",
    "home-video-intro",
    "Meer groen, meer bijen en minder saaie stenen. " +
    "Kijk hoe anderen dat gewoon hebben gedaan — " +
    "en begin vandaag in 5 minuten."
  );

  const actions = createElement(
    "div",
    "button-row home-video-actions"
  );

  const projectstartButton = createLink(
    "Projectstart →",
    PROJECT_CARDS_URL,
    "button home-button-lime"
  );

  projectstartButton.style.background = "#DDF067";
  projectstartButton.style.borderColor = "#DDF067";
  projectstartButton.style.color = "#1B364C";

  const projectsButton = createLink(
    "Spiek bij andere projecten →",
    "#projects",
    "button home-button-light-outline"
  );

  actions.append(
    projectstartButton,
    projectsButton
  );

  content.append(
    eyebrow,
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
    "sr-only"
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
 * Uitgelichte projectkaart.
 *
 * De oorspronkelijke projectgegevens blijven behouden.
 */
function createFeaturedCard(project) {
  const article = createElement(
    "article",
    "project-card home-featured-card"
  );

  const projectTitle = project.titel || "Project";

  const detailUrl =
    `#detail/${encodeURIComponent(project.id)}`;

  if (project.hoofdfoto && project.hoofdfoto.url) {
    const figure = createElement(
      "figure",
      "project-card-figure"
    );

    const image = createElement(
      "img",
      "project-card-image"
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

    if (project.hoofdfoto.onderschrift) {
      figure.append(
        createElement(
          "figcaption",
          "project-card-caption",
          project.hoofdfoto.onderschrift
        )
      );
    }

    article.append(figure);
  }

  const body = createElement(
    "div",
    "project-card-body"
  );

  if (project.projectfase) {
    body.append(
      createElement(
        "p",
        "home-project-phase",
        project.projectfase
      )
    );
  }

  const title = createElement(
    "h3",
    "project-card-title"
  );

  title.append(
    createLink(
      projectTitle,
      detailUrl
    )
  );

  body.append(title);

  const metadata = [
    project.organisatie,
    project.locatie
  ].filter(Boolean).join(" · ");

  if (metadata) {
    body.append(
      createElement(
        "p",
        "project-card-meta",
        metadata
      )
    );
  }

  if (project.samenvatting) {
    body.append(
      createElement(
        "p",
        "project-card-description",
        project.samenvatting
      )
    );
  }

  if (
    Array.isArray(project.ankers) &&
    project.ankers.length > 0
  ) {
    const anchorLabels = {
      "restruimte & groen als leefgebied":
        "Groene hoekjes voor dieren",

      "bodem als vertrekpunt":
        "Gezonde grond onder je voeten",

      "natuurlijke bouwstenen & materialen":
        "Natuurvriendelijk bouwen",

      "water vasthouden in het landschap":
        "Water opvangen in het groen"
    };

    const badges = createElement(
      "div",
      "badges home-project-anchors"
    );

    project.ankers.forEach(anchor => {
      const originalLabel = String(anchor);

      const normalizedLabel = originalLabel
        .trim()
        .replace(/\s+/g, " ")
        .toLowerCase();

      const displayLabel =
        Object.prototype.hasOwnProperty.call(
          anchorLabels,
          normalizedLabel
        )
          ? anchorLabels[normalizedLabel]
          : originalLabel;

      badges.append(
        createElement(
          "span",
          "badge",
          displayLabel
        )
      );
    });

    body.append(badges);
  }

  const detailLink = createLink(
    "Hoe deden ze dat? →",
    detailUrl,
    "project-card-link"
  );

  detailLink.setAttribute(
    "aria-label",
    `Hoe deden ze dat? Bekijk het project: ${projectTitle}`
  );

  body.append(detailLink);
  article.append(body);

  return article;
}


/*
 * Uitgelichte projecten.
 */
function createFeaturedSection(projects) {
  const section = createElement(
    "section",
    "home-featured home-featured-editorial"
  );

  section.setAttribute(
    "aria-labelledby",
    "featured-projects-title"
  );

  const heading = createElement(
    "div",
    "section-heading"
  );

  const headingText = createElement(
    "div",
    "home-featured-heading-text"
  );

  const title = createElement(
    "h2",
    "",
    "Kijk eens wat anderen al hebben gemaakt!"
  );

  title.id = "featured-projects-title";

  headingText.append(
    createElement(
      "p",
      "home-eyebrow",
      "KIJK EN DOE MEE"
    ),
    title,
    createElement(
      "p",
      "home-section-intro",
      "Geen dikke plannen, maar echte voorbeelden. " +
      "Wat werkte goed, wat ging er mis en wat kun jij meteen nadoen?"
    )
  );

  heading.append(
    headingText,
    createLink(
      "Bekijk alle voorbeelden →",
      "#projects",
      "section-link"
    )
  );

  section.append(heading);

  if (SITE_CONFIG.contentNotice) {
    section.append(
      createElement(
        "p",
        "notice",
        "Dit zijn de eerste 3 voorbeelden om je op weg te helpen. " +
        "Binnenkort komen er meer bij!"
      )
    );
  }

  if (projects.length === 0) {
    const emptyState = createElement(
      "div",
      "empty-state"
    );

    emptyState.append(
      createElement(
        "p",
        "",
        "Er zijn momenteel geen uitgelichte projecten."
      ),
      createLink(
        "Bekijk de projectenbibliotheek",
        "#projects",
        "button button-outline"
      )
    );

    section.append(emptyState);

    return section;
  }

  const grid = createElement(
    "div",
    "projects-grid"
  );

  projects.forEach(project => {
    grid.append(createFeaturedCard(project));
  });

  section.append(grid);

  return section;
}


/*
 * Bestaande limoengele Projectstart-kaart.
 *
 * Teksten, kleuren, stappen en links blijven behouden.
 */
function createProjectStartSection() {
  const section = createElement(
    "section",
    "home-start"
  );

  section.setAttribute(
    "aria-labelledby",
    "home-start-title"
  );

  section.style.background = "#DDF067";
  section.style.color = "#1B364C";

  const content = createElement(
    "div",
    "home-start-content"
  );

  const title = createElement(
    "h2",
    "",
    "Nieuw plan? Vergeet de natuur niet!"
  );

  title.id = "home-start-title";

  const introduction = createElement(
    "p",
    "",
    "Praat er 5 minuten over vóórdat alles al vaststaat. " +
    "Kies een kaartje als gespreksstarter en doorloop samen " +
    "de 3 stappen tijdens jullie overleg."
  );

  const actions = createElement(
    "div",
    "home-start-actions"
  );

  actions.style.display = "flex";
  actions.style.flexWrap = "wrap";
  actions.style.alignItems = "center";
  actions.style.gap = "0.75rem 1.25rem";

  const startButton = createLink(
    "Projectstart →",
    PROJECT_CARDS_URL,
    "button home-button-navy"
  );

  startButton.style.background = "#1B364C";
  startButton.style.borderColor = "#1B364C";
  startButton.style.color = "#FFFFFF";

  const surpriseLink = createLink(
    "Of laat je verrassen →",
    PROJECT_RANDOM_CARD_URL,
    "home-start-surprise-link"
  );

  surpriseLink.style.display = "inline-block";
  surpriseLink.style.background = "transparent";
  surpriseLink.style.color = "#1B364C";
  surpriseLink.style.font = "inherit";
  surpriseLink.style.textDecoration = "underline";
  surpriseLink.style.textUnderlineOffset = "0.2em";

  actions.append(
    startButton,
    surpriseLink
  );

  content.append(
    createElement(
      "p",
      "home-eyebrow",
      "PROJECTSTART MET DE NATUUR"
    ),
    title,
    introduction,
    actions,
    createElement(
      "p",
      "home-start-note",
      "Gewoon een hulpje voor jullie gesprek. " +
      "Niemand anders kan meelezen."
    )
  );

  const steps = createElement(
    "ol",
    "home-start-steps"
  );

  [
    {
      title: "Kijk om je heen",
      text:
        "Zoom in op de kaart en ontdek welke plek er is " +
        "voor groen, water en medebewoners."
    },
    {
      title: "Kies een kans om trots op te zijn",
      text:
        "Volg de roadmap (Algemeen, Subsidie of Aanbesteding) " +
        "en prik het beste moment."
    },
    {
      title: "Spreek af wie wat doet",
      text:
        "Noteer jullie afspraken direct bij de gekozen stap " +
        "en kopieer ze voor de agenda of kick-off."
    }
  ].forEach((step, index) => {
    const item = createElement("li");

    const number = createElement(
      "span",
      "home-start-number",
      String(index + 1).padStart(2, "0")
    );

    number.setAttribute("aria-hidden", "true");

    const text = createElement("div");

    text.append(
      createElement("h3", "", step.title),
      createElement("p", "", step.text)
    );

    item.append(number, text);
    steps.append(item);
  });

  section.append(content, steps);

  section.querySelectorAll("h2, h3, p").forEach(element => {
    element.style.color = "#1B364C";
  });

  section.querySelectorAll(".home-start-number").forEach(element => {
    element.style.background = "#F3F8D8";
    element.style.color = "#1B364C";
  });

  return section;
}


/*
 * Schermbrede achtergrond rond de bestaande kaart.
 *
 * De binnenste .home-start blijft de limoengele kaart.
 * Alleen deze buitenste band is marineblauw.
 */
function createProjectStartBand() {
  const band = createElement(
    "div",
    "home-start-band"
  );

  band.append(createProjectStartSection());

  return band;
}


/*
 * Marineblauwe teaser met vier ambassadeurskaarten.
 *
 * Onder elk leefgebied-label staat één korte trigger.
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
    "home-ambassador-inner"
  );

  const heading = createElement(
    "div",
    "home-ambassador-heading"
  );

  const headingCopy = createElement(
    "div",
    "home-ambassador-heading-copy"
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

  headingCopy.append(
    title,
    introduction
  );

  const allCardsLink = createLink(
    "Bekijk alle 8 kaarten →",
    PROJECT_CARDS_URL,
    "home-ambassador-all-link"
  );

  heading.append(
    headingCopy,
    allCardsLink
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

  inner.append(
    heading,
    grid
  );

  section.append(inner);

  return section;
}


/*
 * Leren van de projectenbibliotheek.
 */
function createHowItWorks() {
  const section = createElement(
    "section",
    "home-how"
  );

  section.setAttribute(
    "aria-labelledby",
    "how-it-works-title"
  );

  const title = createElement(
    "h2",
    "",
    "Beter goed gejat dan slecht bedacht."
  );

  title.id = "how-it-works-title";

  const grid = createElement(
    "div",
    "steps-grid"
  );

  [
    {
      number: "01",
      title: "Zoek een leuk idee",
      description:
        "Kies een voorbeeld dat past bij jouw gebouw, tuin of straat."
    },
    {
      number: "02",
      title: "Kijk hoe het echt ging",
      description:
        "Lees de slimme tips en valkuilen van de makers."
    },
    {
      number: "03",
      title: "Doe het zelf",
      description:
        "Kies je eerste kleine stap en ga gewoon beginnen."
    }
  ].forEach(step => {
    const article = createElement(
      "article",
      "step-card"
    );

    article.append(
      createElement(
        "span",
        "step-number",
        step.number
      ),
      createElement(
        "h3",
        "",
        step.title
      ),
      createElement(
        "p",
        "",
        step.description
      )
    );

    grid.append(article);
  });

  section.append(
    createElement(
      "p",
      "home-eyebrow",
      "AFKIJKEN MAG"
    ),
    title,
    grid
  );

  return section;
}


/*
 * Bestaande projecten beschrijven.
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

  const content = createElement("div");

  const title = createElement(
    "h2",
    "",
    "Heb jij al iets groens gemaakt? Laat het zien!"
  );

  title.id = "share-project-title";

  content.append(
    createElement(
      "p",
      "home-eyebrow",
      "HEB JIJ OOK EEN MOOI VOORBEELD?"
    ),
    title,
    createElement(
      "p",
      "",
      "Vertel hoe jullie het hebben aangepakt. " +
      "Ook als het nog een klein begin is — of als er iets mislukte!"
    )
  );

  const actions = createElement(
    "div",
    "home-share-actions"
  );

  actions.append(
    createLink(
      "Zet jouw project erbij →",
      "#submit",
      "button home-button-navy"
    ),
    createElement(
      "p",
      "home-share-note",
      "Je tekst wordt eerst veilig op je eigen computer bewaard."
    )
  );

  section.append(content, actions);

  return section;
}


/*
 * Publieke functie voor app.js.
 *
 * Volgorde:
 * 1. Videohero.
 * 2. Marineblauwe band met het limoengele Projectstart-kaartje.
 * 3. Aansluitende marineblauwe ambassadeursteaser.
 * 4. Uitgelichte praktijkvoorbeelden.
 * 5. Afkijkstappen.
 * 6. Projectdeelblok.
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

  ensureAmbassadorTeaserStyles();

  const featured = getFeaturedProjects(3);
  const projects = Array.isArray(featured) ? featured : [];

  const hero = createHero(projects);

  container.replaceChildren(
    hero.section,
    createProjectStartBand(),
    createAmbassadorTeaserSection(),
    createFeaturedSection(projects),
    createHowItWorks(),
    createSubmissionSection()
  );

  cleanupHero = hero.initialize(container);
}
