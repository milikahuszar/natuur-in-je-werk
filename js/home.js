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
 * Navigatie:
 * #home
 * #projects
 * #submit
 * #detail/PROJECT-ID
 *
 * Los werkinstrument:
 * ./projectstart.html
 */

import {
  SITE_CONFIG,
  getFeaturedProjects
} from "./data.js";


const HERO_VIDEO_URL = "./videos/hero-natuur.mp4.mov";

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

    /*
     * De foto is hier een decoratieve achtergrond.
     */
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

  /*
   * Geen geforceerd MIME-type:
   * de huidige bestandsnaam eindigt op .mov.
   */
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

  actions.append(
    createLink(
      "Spiek bij andere projecten →",
      "#projects",
      "button home-button-lime"
    ),
    createLink(
      "Start in 5 minuten ↗",
      "./projectstart.html",
      "button home-button-light-outline"
    )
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

  /*
   * Afspelen wordt pas ingesteld nadat de hero
   * aan de homepage is toegevoegd.
   */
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

    /*
     * Pauzeer wanneer app.js de homepage verbergt.
     */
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
 * Alleen de zichtbare ankernamen en actielink zijn aangepast.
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
 *
 * Teksten aangepast; opbouw en CSS-klassen behouden.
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
 * Projectstart is een los werkinstrument.
 *
 * Teksten en knoptekst aangepast.
 * De bestaande opbouw en CSS-klassen blijven behouden.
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

  content.append(
    createElement(
      "p",
      "home-eyebrow",
      "EVEN SAMEN KLETSEN · 5 MINUTEN"
    ),
    title,
    createElement(
      "p",
      "",
      "Praat er 5 minuten over vóórdat alles al vaststaat. " +
      "Pak dit kaartje erbij aan tafel of tijdens jullie overleg."
    ),
    createLink(
      "Start in 5 minuten ↗",
      "./projectstart.html",
      "button home-button-navy"
    ),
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
      text: "Waar is hier nog ruimte voor groen, water of beestjes?"
    },
    {
      title: "Kies iets om trots op te zijn",
      text: "Wat gaan we maken waar we straks blij van worden?"
    },
    {
      title: "Spreek af wie wat doet",
      text: "Wat pakken we meteen op en wie helpt ons daarbij?"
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

  return section;
}


/*
 * Leren van de projectenbibliotheek.
 *
 * Ongewijzigd.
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
    "Van een goed voorbeeld naar jouw praktijk."
  );

  title.id = "how-it-works-title";

  const grid = createElement(
    "div",
    "steps-grid"
  );

  [
    {
      number: "01",
      title: "Ontdek wat er kan",
      description:
        "Zoek een praktijkvoorbeeld dat past bij " +
        "jouw werkomgeving of natuurvraag."
    },
    {
      number: "02",
      title: "Kijk achter het resultaat",
      description:
        "Lees over de uitvoering, randvoorwaarden " +
        "en lessen van het projectteam."
    },
    {
      number: "03",
      title: "Vertaal het naar jouw plek",
      description:
        "Bepaal welke maatregelen, kennis en partners " +
        "in jouw situatie kunnen helpen."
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
      "Leren van elkaar"
    ),
    title,
    grid
  );

  return section;
}


/*
 * Bestaande projecten beschrijven.
 * Geen verzending of publicatie vanuit deze homepage.
 *
 * Ongewijzigd.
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
    "Jullie ervaring kan anderen verder helpen."
  );

  title.id = "share-project-title";

  content.append(
    createElement(
      "p",
      "home-eyebrow",
      "Voor lopende en afgeronde projecten"
    ),
    title,
    createElement(
      "p",
      "",
      "Werk je aan een project voor natuur en biodiversiteit, " +
      "of is het al afgerond? Beschrijf jullie aanpak, " +
      "resultaten en lessen. Ook wat lastig was, is waardevol."
    )
  );

  const actions = createElement(
    "div",
    "home-share-actions"
  );

  actions.append(
    createLink(
      "Bereid je projectbeschrijving voor →",
      "#submit",
      "button home-button-navy"
    ),
    createElement(
      "p",
      "home-share-note",
      "Je bewaart voorlopig een lokaal concept. " +
      "Verzending naar de redactie is nog niet aangesloten."
    )
  );

  section.append(content, actions);

  return section;
}


/*
 * Publieke functie voor app.js.
 *
 * Opnieuw aanroepen vervangt de bestaande homepage.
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

  const featured = getFeaturedProjects(3);
  const projects = Array.isArray(featured) ? featured : [];

  const hero = createHero(projects);

  container.replaceChildren(
    hero.section,
    createFeaturedSection(projects),
    createProjectStartSection(),
    createHowItWorks(),
    createSubmissionSection()
  );

  cleanupHero = hero.initialize(container);
}
