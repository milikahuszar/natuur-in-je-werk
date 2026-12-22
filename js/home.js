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
 * Projectstart:
 * - Acht natuurambassadeurs
 * - Interactieve illustraties met zoom
 * - Ecosysteem en betrokken actoren
 * - Roadmaps voor Algemeen, Subsidie en Aanbesteding
 * - Aantekeningen per dier, projecttype en stap
 */

import {
  SITE_CONFIG,
  getFeaturedProjects
} from "./data.js";


const HERO_VIDEO_URL = "./videos/hero-natuur.mp4.mov";

const PROJECT_START_URL = "./projectstart.html";

let cleanupHero = null;


/* =====================================================
   1. Hulpfuncties
   ===================================================== */

/*
 * Tekst wordt als tekst geplaatst, niet als HTML.
 */
function createElement(
  tag,
  className = "",
  text = ""
) {
  const element = document.createElement(tag);

  if (className) {
    element.className = className;
  }

  if (text !== "") {
    element.textContent = text;
  }

  return element;
}


function createLink(
  text,
  href,
  className = ""
) {
  const link = createElement(
    "a",
    className,
    text
  );

  link.setAttribute("href", href);

  return link;
}


function hasProjectImage(project) {
  return Boolean(
    project &&
    project.hoofdfoto &&
    typeof project.hoofdfoto.url === "string" &&
    project.hoofdfoto.url.trim()
  );
}


/* =====================================================
   2. Grote video-opening
   ===================================================== */

/*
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

  media.setAttribute(
    "aria-hidden",
    "true"
  );

  const fallbackProject = projects.find(
    hasProjectImage
  );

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

    fallbackImage.src =
      fallbackProject.hoofdfoto.url;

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
    video.poster =
      fallbackProject.hoofdfoto.url;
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

  media.append(
    video,
    overlay
  );

  const content = createElement(
    "div",
    "home-video-content"
  );

  const eyebrow = createElement(
    "p",
    "home-eyebrow",
    "GROENE IDEEËN. ECHTE PROJECTEN."
  );

  const title = createElement(
    "h1",
    "",
    "Geef de natuur een plek in je project."
  );

  title.id = "home-title";

  const introduction = createElement(
    "p",
    "home-video-intro",
    "Kijk hoe anderen het aanpakken. " +
    "Of kies een dier en ontdek wat jouw project kan betekenen " +
    "voor de natuur, het landschap en de mensen die er werken en leven."
  );

  const actions = createElement(
    "div",
    "button-row home-video-actions"
  );

  actions.append(
    createLink(
      "Bekijk projectvoorbeelden →",
      "#projects",
      "button home-button-lime"
    ),

    createLink(
      "Kies een natuurambassadeur ↗",
      PROJECT_START_URL,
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

  status.setAttribute(
    "role",
    "status"
  );

  status.setAttribute(
    "aria-live",
    "polite"
  );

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
        section.isConnected &&
        container.getClientRects().length > 0
      );
    }


    function handlePlaybackBlocked(error) {
      if (
        destroyed ||
        videoFailed ||
        error?.name === "AbortError"
      ) {
        return;
      }

      playbackBlocked = true;

      status.textContent =
        "De achtergrondvideo is niet automatisch gestart. " +
        "Gebruik de afspeelknop om deze te starten.";

      updateButton();
    }


    function attemptPlayback() {
      if (destroyed || videoFailed) {
        return;
      }

      try {
        const promise = video.play();

        if (
          promise &&
          typeof promise.catch === "function"
        ) {
          promise.catch(
            handlePlaybackBlocked
          );
        }
      } catch (error) {
        handlePlaybackBlocked(error);
      }
    }


    function syncPlayback() {
      if (destroyed) {
        return;
      }

      const prefersStillImage =
        reducedMotion.matches;

      video.hidden =
        prefersStillImage || videoFailed;

      toggleButton.hidden =
        prefersStillImage || videoFailed;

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
      if (
        videoFailed ||
        reducedMotion.matches ||
        destroyed
      ) {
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
      if (destroyed) {
        return;
      }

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
    const observer = new MutationObserver(
      syncPlayback
    );

    observer.observe(container, {
      attributes: true,
      attributeFilter: [
        "hidden",
        "class",
        "style"
      ]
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


/* =====================================================
   3. Uitgelichte projectkaart
   ===================================================== */

/*
 * De oorspronkelijke projectgegevens blijven behouden.
 */
function createFeaturedCard(project) {
  const article = createElement(
    "article",
    "project-card home-featured-card"
  );

  const projectTitle =
    project.titel || "Project";

  const detailUrl =
    `#detail/${encodeURIComponent(project.id)}`;


  if (hasProjectImage(project)) {
    const figure = createElement(
      "figure",
      "project-card-figure"
    );

    const image = createElement(
      "img",
      "project-card-image"
    );

    image.alt =
      project.hoofdfoto.alt || "";

    image.loading = "lazy";
    image.decoding = "async";

    image.addEventListener(
      "error",
      () => {
        figure.remove();
      },
      { once: true }
    );

    image.src =
      project.hoofdfoto.url;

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
  ]
    .filter(Boolean)
    .join(" · ");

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
        "Groen als leefgebied",

      "bodem als vertrekpunt":
        "Levende bodem",

      "natuurlijke bouwstenen & materialen":
        "Natuurvriendelijk bouwen",

      "water vasthouden in het landschap":
        "Ruimte voor water"
    };

    const badges = createElement(
      "div",
      "badges home-project-anchors"
    );

    project.ankers.forEach(anchor => {
      const originalLabel =
        String(anchor);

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
    "Hoe pakten zij het aan? →",
    detailUrl,
    "project-card-link"
  );

  detailLink.setAttribute(
    "aria-label",
    `Bekijk de aanpak van het project: ${projectTitle}`
  );

  body.append(detailLink);
  article.append(body);

  return article;
}


/* =====================================================
   4. Uitgelichte projecten
   ===================================================== */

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
    "Kijk hoe anderen de natuur al ruimte geven."
  );

  title.id = "featured-projects-title";

  headingText.append(
    createElement(
      "p",
      "home-eyebrow",
      "VAN IDEE NAAR PRAKTIJK"
    ),

    title,

    createElement(
      "p",
      "home-section-intro",
      "Echte projecten, met slimme keuzes en lessen uit de praktijk. " +
      "Ontdek wat werkt voor groen, water, bodem en de mensen " +
      "die samen aan een plek werken."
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


  /*
   * Gebruik een tekstuele mededeling uit de bestaande configuratie.
   * Bij een niet-tekstuele vlag wordt een algemene melding getoond.
   */
  if (SITE_CONFIG.contentNotice) {
    const noticeText =
      typeof SITE_CONFIG.contentNotice === "string"
        ? SITE_CONFIG.contentNotice
        : "De projectenbibliotheek groeit. " +
          "Bekijk de beschikbare voorbeelden en deel ook je eigen aanpak.";

    section.append(
      createElement(
        "p",
        "notice",
        noticeText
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
    grid.append(
      createFeaturedCard(project)
    );
  });

  section.append(grid);

  return section;
}


/* =====================================================
   5. Projectstart met de Natuur
   ===================================================== */

/*
 * Projectstart blijft een los werkinstrument.
 *
 * De homepage beschrijft de vernieuwde werkwijze:
 * 1. Kies een ambassadeur.
 * 2. Ontdek het ecosysteem en de actoren.
 * 3. Kies een projecttype en roadmapstap.
 * 4. Leg aantekeningen vast.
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
    "Een nieuw project? Kijk eens door andere ogen."
  );

  title.id = "home-start-title";

  content.append(
    createElement(
      "p",
      "home-eyebrow",
      "PROJECTSTART MET DE NATUUR"
    ),

    title,

    createElement(
      "p",
      "",
      "Kies een dier en zie in 1 minuut hoe jouw project " +
      "de natuur een handje helpt. Zoom in op het ecosysteem, " +
      "ontdek wie er invloed op heeft en kies een passende " +
      "stap voor jouw project."
    ),

    createLink(
      "Kies jouw natuurambassadeur ↗",
      PROJECT_START_URL,
      "button home-button-navy"
    ),

    createElement(
      "p",
      "home-start-note",
      "Voor een algemeen project, subsidie of aanbesteding. " +
      "Je aantekeningen worden lokaal in je browser op dit " +
      "apparaat bewaard."
    )
  );


  const steps = createElement(
    "ol",
    "home-start-steps"
  );

  const introductionSteps = [
    {
      title: "Kies een dier",
      text:
        "Acht ambassadeurs laten je anders naar je project kijken: " +
        "van de egel in de wijk tot de bever langs de rivier."
    },

    {
      title: "Ontdek het ecosysteem",
      text:
        "Klik op de plusjes in de illustratie om in te zoomen. " +
        "Bekijk ook welke soorten, landschapsvoorwaarden " +
        "en actoren bij deze plek horen."
    },

    {
      title: "Kies jouw projecttype",
      text:
        "Algemeen, Subsidie of Aanbesteding: " +
        "de roadmap laat zien op welke momenten je " +
        "de natuur kunt meenemen."
    },

    {
      title: "Leg jullie volgende stap vast",
      text:
        "Noteer per roadmapstap wat jullie willen doen. " +
        "Kopieer de ingevulde aantekeningen of print ze " +
        "voor jullie overleg."
    }
  ];

  introductionSteps.forEach((step, index) => {
    const item = createElement("li");

    const number = createElement(
      "span",
      "home-start-number",
      String(index + 1).padStart(2, "0")
    );

    number.setAttribute(
      "aria-hidden",
      "true"
    );

    const text = createElement("div");

    text.append(
      createElement(
        "h3",
        "",
        step.title
      ),

      createElement(
        "p",
        "",
        step.text
      )
    );

    item.append(
      number,
      text
    );

    steps.append(item);
  });

  section.append(
    content,
    steps
  );

  return section;
}


/* =====================================================
   6. Leren van de projectenbibliotheek
   ===================================================== */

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
    "Een goed idee hoef je niet alleen te bedenken."
  );

  title.id = "how-it-works-title";

  const grid = createElement(
    "div",
    "steps-grid"
  );

  const librarySteps = [
    {
      number: "01",
      title: "Vind een passend voorbeeld",
      description:
        "Zoek een project dat past bij jouw plek, " +
        "landschap of vraagstuk."
    },

    {
      number: "02",
      title: "Ontdek de keuzes erachter",
      description:
        "Lees welke maatregelen zijn genomen, " +
        "wie betrokken waren en welke lessen de makers delen."
    },

    {
      number: "03",
      title: "Vertaal het naar jouw project",
      description:
        "Neem een bruikbaar idee mee naar je eigen situatie " +
        "en bespreek met de betrokken partijen wat hier past."
    }
  ];

  librarySteps.forEach(step => {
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
      "LEREN VAN ELKAAR"
    ),

    title,

    grid
  );

  return section;
}


/* =====================================================
   7. Eigen praktijkvoorbeeld delen
   ===================================================== */

/*
 * Deze sectie verwijst alleen naar #submit.
 *
 * Er wordt vanuit deze homepage niets verzonden
 * of gepubliceerd.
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
    "Hebben jullie de natuur al ruimte gegeven?"
  );

  title.id = "share-project-title";

  content.append(
    createElement(
      "p",
      "home-eyebrow",
      "DEEL JOUW PRAKTIJKVOORBEELD"
    ),

    title,

    createElement(
      "p",
      "",
      "Laat zien hoe jullie het hebben aangepakt, " +
      "welke partijen meededen en wat jullie ervan leerden. " +
      "Ook een klein begin of een les uit iets dat anders " +
      "liep dan verwacht kan anderen verder helpen."
    )
  );

  const actions = createElement(
    "div",
    "home-share-actions"
  );

  actions.append(
    createLink(
      "Beschrijf jouw project →",
      "#submit",
      "button home-button-navy"
    ),

    createElement(
      "p",
      "home-share-note",
      "Deel je aanpak, de samenwerking en de belangrijkste les."
    )
  );

  section.append(
    content,
    actions
  );

  return section;
}


/* =====================================================
   8. Homepage opbouwen
   ===================================================== */

/*
 * Publieke functie voor app.js.
 *
 * Opnieuw aanroepen vervangt de bestaande homepage
 * en ruimt eerder videobeheer op.
 */
export function renderHome() {
  const container = document.getElementById(
    "view-home"
  );

  if (!container) {
    throw new Error(
      "De homepage kan niet worden opgebouwd: " +
      "#view-home ontbreekt."
    );
  }

  if (typeof cleanupHero === "function") {
    cleanupHero();
    cleanupHero = null;
  }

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
    createFeaturedSection(projects),
    createProjectStartSection(),
    createHowItWorks(),
    createSubmissionSection()
  );

  cleanupHero = hero.initialize(container);
}
