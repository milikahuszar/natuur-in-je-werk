/*
 * NATUUR IN JE WERK — HOMEPAGE
 *
 * Gebruikt:
 * - ./data.js
 * - ../css/style.css, geladen vanuit index.html
 *
 * Wordt straks gestart vanuit app.js via renderHome().
 *
 * Navigatieafspraak voor de overige modules:
 * #home
 * #projects
 * #submit
 * #detail/PROJECT-ID
 */

import {
  SITE_CONFIG,
  getFeaturedProjects
} from "./data.js";


/*
 * Maak een HTML-element.
 * Tekst wordt via textContent geplaatst en niet als HTML uitgevoerd.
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
 * Introductie bovenaan de homepage.
 */
function createHero() {
  const section = createElement("section", "hero");

  section.setAttribute("aria-labelledby", "home-title");

  const title = createElement(
    "h1",
    "",
    "Ontdek wat anderen doen. Zet zelf de volgende stap."
  );

  title.id = "home-title";

  const introduction = createElement(
    "p",
    "lead",
    "Vind praktijkvoorbeelden voor biodiversiteit en duurzaamheid " +
    "op en rond de werkvloer. Ontdek hoe ze zijn aangepakt, " +
    "wat ervoor nodig is en hoe je zelf kunt beginnen."
  );

  const actions = createElement("div", "button-row");

  actions.append(
    createLink(
      "Ontdek projecten →",
      "#projects",
      "button button-primary"
    ),

    createLink(
      "Deel jouw project",
      "#submit",
      "button button-secondary"
    )
  );

  section.append(title, introduction, actions);

  return section;
}


/*
 * Eén uitgelicht project.
 *
 * Er worden geen foto's of ontbrekende gegevens verzonnen.
 * Alle teksten komen uit data.js.
 */
function createFeaturedCard(project) {
  const article = createElement("article", "project-card");
    // Toon alleen een afbeelding als het project een foto heeft.
  if (project.hoofdfoto && project.hoofdfoto.url) {
    const figure = createElement("figure", "project-card-figure");

    figure.style.margin = "0";

    const image = createElement("img", "project-card-image");

    image.alt = project.hoofdfoto.alt || "";
    image.loading = "lazy";
    image.decoding = "async";

    image.style.display = "block";
    image.style.width = "100%";
    image.style.aspectRatio = "16 / 9";
    image.style.objectFit = "cover";

    // Verberg het fotoblok als het bestand niet geladen kan worden.
    image.addEventListener("error", () => {
      figure.remove();
    }, { once: true });

    image.src = project.hoofdfoto.url;

    figure.append(image);

    if (project.hoofdfoto.onderschrift) {
      const caption = createElement(
        "figcaption",
        "project-card-caption",
        project.hoofdfoto.onderschrift
      );

      caption.style.padding = "8px 16px";
      caption.style.fontSize = "0.875rem";

      figure.append(caption);
    }

    article.append(figure);
  }

  const body = createElement("div", "project-card-body");

  const badges = createElement("div", "badges");

  project.ankers.forEach(anchor => {
    badges.append(
      createElement("span", "badge", anchor)
    );
  });

  if (project.projectfase) {
    badges.append(
      createElement(
        "span",
        "badge badge-neutral",
        project.projectfase
      )
    );
  }

  const detailUrl = `#detail/${encodeURIComponent(project.id)}`;

  const title = createElement("h3", "project-card-title");

  title.append(
    createLink(project.titel, detailUrl)
  );

  const metadata = [
    project.organisatie,
    project.locatie
  ].filter(Boolean).join(" · ");

  const organisation = createElement(
    "p",
    "project-card-meta",
    metadata
  );

  const description = createElement(
    "p",
    "project-card-description",
    project.samenvatting
  );

  const detailLink = createLink(
    "Bekijk de aanpak →",
    detailUrl,
    "project-card-link"
  );

  detailLink.setAttribute(
    "aria-label",
    `Bekijk de aanpak van ${project.titel}`
  );

  if (badges.childElementCount > 0) {
    body.append(badges);
  }

  body.append(
    title,
    organisation,
    description,
    detailLink
  );

  article.append(body);

  return article;
}


/*
 * De uitgelichte projecten en de zichtbare inhoudswaarschuwing.
 */
function createFeaturedSection() {
  const section = createElement("section");

  section.setAttribute(
    "aria-labelledby",
    "featured-projects-title"
  );

  const heading = createElement("div", "section-heading");

  const title = createElement(
    "h2",
    "",
    "Uitgelichte projecten"
  );

  title.id = "featured-projects-title";

  heading.append(
    title,

    createLink(
      "Alle projecten bekijken →",
      "#projects",
      "section-link"
    )
  );

  section.append(heading);

  /*
   * De voorbeeldteksten zijn overgenomen, niet gecontroleerd.
   * Daarom blijft deze melding zichtbaar.
   */
  if (SITE_CONFIG.contentNotice) {
    const notice = createElement(
      "p",
      "notice",
      SITE_CONFIG.contentNotice
    );

    section.append(notice);
  }

  const projects = getFeaturedProjects(3);

  if (projects.length === 0) {
    const emptyState = createElement("div", "empty-state");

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

  const grid = createElement("div", "projects-grid");

  /*
   * Een bovenmarge houdt de kaarten vrij van de melding,
   * zonder een extra stylesheetwijziging nodig te maken.
   */
  grid.style.marginTop = "24px";

  projects.forEach(project => {
    grid.append(createFeaturedCard(project));
  });

  section.append(grid);

  return section;
}


/*
 * Uitleg van de drie stappen.
 */
function createHowItWorks() {
  const section = createElement(
    "section",
    "section how-it-works"
  );

  section.setAttribute(
    "aria-labelledby",
    "how-it-works-title"
  );

  const title = createElement(
    "h2",
    "",
    "Zo werkt het"
  );

  title.id = "how-it-works-title";

  const grid = createElement("div", "steps-grid");

  const steps = [
    {
      number: "Stap 1",

      title: "Ontdek een voorbeeld",

      description:
        "Zoek op ecologisch praktijkanker, werkomgeving of schaal " +
        "en vind een voorbeeld dat aansluit bij jouw situatie."
    },

    {
      number: "Stap 2",

      title: "Leer van de aanpak",

      description:
        "Lees wat er nodig was, welke randvoorwaarden golden " +
        "en welke lessen het projectteam deelt."
    },

    {
      number: "Stap 3",

      title: "Pas het toe in jouw situatie",

      description:
        "Gebruik de drie actiestappen als vertrekpunt. " +
        "Bekijk welke kennis, partners en voorwaarden " +
        "voor jouw eigen situatie nodig zijn."
    }
  ];

  steps.forEach(step => {
    const article = createElement("article", "step-card");

    article.append(
      createElement("span", "step-number", step.number),
      createElement("h3", "", step.title),
      createElement("p", "", step.description)
    );

    grid.append(article);
  });

  section.append(title, grid);

  return section;
}


/*
 * Oproep om een project te delen.
 *
 * Zolang centrale inzending niet is aangesloten,
 * wordt niet beweerd dat een project naar de redactie gaat.
 */
function createSubmissionSection() {
  const section = createElement(
    "section",
    "section cta-block"
  );

  section.setAttribute(
    "aria-labelledby",
    "share-project-title"
  );

  const title = createElement(
    "h2",
    "",
    "Deel jouw project, ook wat lastig was"
  );

  title.id = "share-project-title";

  const description = createElement(
    "p",
    "",
    "Heb je een project waar anderen van kunnen leren? " +
    "Het hoeft geen vlekkeloos succesverhaal te zijn: " +
    "eerlijke leerpunten helpen anderen juist verder."
  );

  section.append(title, description);

  if (SITE_CONFIG.submissionsEnabled === true) {
    section.append(
      createLink(
        "Deel jouw project →",
        "#submit",
        "button button-primary"
      )
    );
  } else {
    section.append(
      createElement(
        "p",
        "",
        "Je kunt je project alvast als lokaal concept uitwerken. " +
        "Verzenden voor redactionele beoordeling is nog niet aangesloten. " +
        "Een lokaal concept wordt niet gepubliceerd."
      ),

      createLink(
        "Werk je project uit →",
        "#submit",
        "button button-primary"
      )
    );
  }

  return section;
}


/*
 * Publieke functie voor app.js.
 *
 * Opnieuw aanroepen vervangt de bestaande inhoud,
 * zodat de homepage niet dubbel wordt opgebouwd.
 */
export function renderHome() {
  const container = document.getElementById("view-home");

  if (!container) {
    throw new Error(
      "De homepage kan niet worden opgebouwd: #view-home ontbreekt."
    );
  }

  container.replaceChildren(
    createHero(),
    createFeaturedSection(),
    createHowItWorks(),
    createSubmissionSection()
  );
}
