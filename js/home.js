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
 *
 * Koppelingen naar het werkinstrument:
 * ./projectstart.html#ambassadeurskaarten
 * ./projectstart.html?kaart=willekeurig#ambassadeurskaarten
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

  /*
   * Projectstart is de eerste, primaire actie.
   */
  const projectstartButton = createLink(
    "Projectstart →",
    PROJECT_CARDS_URL,
    "button home-button-lime"
  );

  projectstartButton.style.background = "#DDF067";
  projectstartButton.style.borderColor = "#DDF067";
  projectstartButton.style.color = "#1B364C";

  /*
   * Praktijkvoorbeelden blijven als tweede,
   * secundaire actie beschikbaar.
   */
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
 * Projectstart is een los werkinstrument.
 *
 * De introductie en de drie stappen sluiten aan
 * op de ambassadeurskaarten:
 *
 * 01 — Kijk om je heen
 * 02 — Kies een kans om trots op te zijn
 * 03 — Spreek af wie wat doet
 *
 * De links verwijzen naar het kaartenoverzicht
 * en het openen van een willekeurige kaart.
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

  /*
   * Alleen de balk krijgt deze kleuren.
   * De rest van de homepage blijft ongewijzigd.
   */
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

  /*
   * Beide links naast elkaar waar voldoende ruimte is.
   * Op een smaller scherm mogen ze onder elkaar komen.
   */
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

  /*
   * Marineblauwe tekst binnen uitsluitend deze balk.
   */
  section.querySelectorAll("h2, h3, p").forEach(element => {
    element.style.color = "#1B364C";
  });

  /*
   * Zachte limoenaccenten voor de bestaande nummers.
   */
  section.querySelectorAll(".home-start-number").forEach(element => {
    element.style.background = "#F3F8D8";
    element.style.color = "#1B364C";
  });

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
 * Geen verzending of publicatie vanuit deze homepage.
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
 * Opnieuw aanroepen vervangt de bestaande homepage.
 *
 * De projectstartbalk staat direct onder de video.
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
    createProjectStartSection(),
    createFeaturedSection(projects),
    createHowItWorks(),
    createSubmissionSection()
  );

  cleanupHero = hero.initialize(container);
}
