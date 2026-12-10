/*
 * NATUUR IN JE WERK — PROJECTDETAIL
 *
 * Gebruikt:
 * - ./data.js
 * - De gedeelde vormgeving uit css/style.css
 *
 * Wordt straks vanuit app.js aangeroepen:
 *
 * renderProjectDetail(projectId)
 *
 * Geeft terug:
 * - true als het project gevonden en getoond is;
 * - false als het project niet bestaat.
 *
 * Dit bestand toont alleen openbare informatie.
 * Het bevat geen beheerfuncties of privégegevens.
 */

import {
  getProjectById
} from "./data.js";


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


function hasText(value) {
  return typeof value === "string" && value.trim() !== "";
}


function displayValue(value) {
  if (Array.isArray(value)) {
    const values = value.filter(hasText);

    return values.length > 0
      ? values.join(", ")
      : "Niet vermeld";
  }

  return hasText(value)
    ? value
    : "Niet vermeld";
}


/*
 * Alleen http- en https-links worden toegestaan.
 *
 * Externe links:
 * - moeten een volledig webadres hebben;
 * - mogen geen gebruikersnaam of wachtwoord bevatten.
 *
 * Afbeeldingen:
 * - mogen daarnaast een relatief pad gebruiken,
 *   bijvoorbeeld ./images/projectfoto.jpg.
 */
function safeUrl(value, allowRelative = false) {
  if (!hasText(value)) {
    return null;
  }

  const input = value.trim();

  if (
    !allowRelative &&
    !/^https?:\/\//i.test(input)
  ) {
    return null;
  }

  try {
    const url = allowRelative
      ? new URL(input, document.baseURI)
      : new URL(input);

    if (!["http:", "https:"].includes(url.protocol)) {
      return null;
    }

    if (url.username || url.password) {
      return null;
    }

    return url.href;
  } catch {
    return null;
  }
}


/*
 * Eén tekstonderdeel van de projectpagina.
 *
 * Tekst wordt via textContent geplaatst.
 * Regelafbrekingen blijven zichtbaar via de stylesheet.
 */
function createDetailSection(
  title,
  value,
  emptyMessage = "Niet vermeld in de beschikbare projectgegevens."
) {
  const section = createElement("section", "detail-section");

  const heading = createElement("h2", "", title);

  const text = createElement(
    "p",
    "",
    hasText(value) ? value : emptyMessage
  );

  section.append(heading, text);

  return section;
}


/*
 * Eén item in het gegevensoverzicht.
 */
function createMetadataItem(label, value) {
  const wrapper = document.createElement("div");

  const term = createElement("dt", "", label);

  const description = createElement(
    "dd",
    "",
    displayValue(value)
  );

  wrapper.append(term, description);

  return wrapper;
}


function createMetadata(project) {
  const list = createElement("dl", "project-metadata");

  const fields = [
    ["Organisatie", project.organisatie],
    ["Type organisatie", project.typeOrganisatie],
    ["Locatie", project.locatie],
    ["Omgevingstype", project.omgevingen],
    ["Ecologisch praktijkanker", project.ankers],
    ["Thema", project.thema],
    ["Projectfase", project.projectfase],
    ["Startdrempel en schaal", project.startdrempelEnSchaal],
    ["Doorlooptijd", project.doorlooptijd],
    ["Budgetcategorie", project.budgetcategorie]
  ];

  fields.forEach(([label, value]) => {
    list.append(createMetadataItem(label, value));
  });

  return list;
}


/*
 * Projecttitel en badges.
 */
function createHeader(project) {
  const header = createElement(
    "header",
    "project-detail-header"
  );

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

  const title = createElement("h1", "", project.titel);
  title.id = "project-detail-title";

  const organisation = createElement(
    "p",
    "project-detail-organisation",
    [project.organisatie, project.locatie]
      .filter(Boolean)
      .join(" · ")
  );

  if (badges.childElementCount > 0) {
    header.append(badges);
  }

  header.append(title, organisation);

  return header;
}


/*
 * Een foto met het eigen onderschrift.
 *
 * Ontbrekende of ongeldige foto's worden niet toegevoegd.
 * Bij een laadfout verschijnt een korte melding.
 */
function createImageFigure(image, fallbackAlt, isCover = false) {
  if (!image || typeof image !== "object") {
    return null;
  }

  const url = safeUrl(image.url, true);

  if (!url) {
    return null;
  }

  const figure = createElement(
    "figure",
    isCover ? "project-cover" : ""
  );

  const img = document.createElement("img");

  img.alt = hasText(image.alt)
    ? image.alt
    : fallbackAlt;

  img.loading = isCover ? "eager" : "lazy";
  img.decoding = "async";
  img.referrerPolicy = "no-referrer";

  img.addEventListener(
    "error",
    () => {
      const message = createElement(
        "p",
        "notice",
        "Deze afbeelding kon niet worden geladen."
      );

      img.replaceWith(message);
    },
    { once: true }
  );

  img.src = url;

  figure.append(img);

  if (hasText(image.onderschrift)) {
    figure.append(
      createElement(
        "figcaption",
        "",
        image.onderschrift
      )
    );
  }

  return figure;
}


/*
 * Waar het team trots op is.
 * Dit wordt niet automatisch als gemeten resultaat getoond.
 */
function createPrideBlock(project) {
  if (!hasText(project.trots)) {
    return null;
  }

  const section = createElement("section", "pride-block");

  section.append(
    createElement(
      "h2",
      "",
      "Waar het projectteam trots op is"
    ),

    createElement("p", "", project.trots)
  );

  return section;
}


/*
 * Drie actiestappen.
 */
function createActionSteps(project) {
  const section = createElement("section", "action-steps");

  section.append(
    createElement("h2", "", "Zelf aan de slag")
  );

  const list = document.createElement("ol");

  for (let index = 0; index < 3; index += 1) {
    const step = project.actiestappen[index];

    list.append(
      createElement(
        "li",
        "",
        hasText(step) ? step : "Deze stap is niet vermeld."
      )
    );
  }

  section.append(list);

  return section;
}


/*
 * Ervaringen van het projectteam.
 */
function createLessons(project) {
  const grid = createElement("div", "detail-grid");

  const worked = createDetailSection(
    "Wat werkte goed?",
    project.watWerkteGoed
  );

  worked.classList.add("detail-panel");

  const different = createDetailSection(
    "Wat werkte niet of zou je anders doen?",
    project.watWerkteNietOfAnders
  );

  different.classList.add("detail-panel");

  grid.append(worked, different);

  return grid;
}


/*
 * Aanvullende afbeeldingen.
 *
 * Elk onderschrift blijft bij zijn eigen afbeelding.
 */
function createGallery(project) {
  const images = Array.isArray(project.beeldmateriaal)
    ? project.beeldmateriaal
    : [];

  const figures = images
    .map((image, index) => {
      return createImageFigure(
        image,
        `Aanvullende afbeelding ${index + 1} bij ${project.titel}`
      );
    })
    .filter(Boolean);

  if (figures.length === 0) {
    return null;
  }

  const section = createElement("section", "detail-section");

  const title = createElement(
    "h2",
    "",
    "Meer beeldmateriaal"
  );

  const gallery = createElement("div", "project-gallery");

  gallery.append(...figures);

  section.append(title, gallery);

  return section;
}


/*
 * Projectwebsite en bronverwijzingen.
 * Alleen geldige webadressen worden klikbaar.
 */
function createSources(project) {
  const section = createElement("section", "detail-section");

  section.append(
    createElement("h2", "", "Projectwebsite en bronnen")
  );

  const list = document.createElement("ul");

  const projectUrl = safeUrl(project.projectwebsite);

  if (projectUrl) {
    const item = document.createElement("li");

    const link = createLink(
      "Bezoek de projectwebsite",
      projectUrl
    );

    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.referrerPolicy = "no-referrer";

    item.append(link);
    list.append(item);
  }

  const sources = Array.isArray(project.bronnen)
    ? project.bronnen
    : [];

  sources.forEach((source, index) => {
    if (!source || typeof source !== "object") {
      return;
    }

    const url = safeUrl(source.url);

    if (!url) {
      return;
    }

    const item = document.createElement("li");

    const link = createLink(
      hasText(source.titel)
        ? source.titel
        : `Bron ${index + 1}`,
      url
    );

    link.target = "_blank";
    link.rel = "noopener noreferrer";
    link.referrerPolicy = "no-referrer";

    item.append(link);
    list.append(item);
  });

  if (list.childElementCount > 0) {
    section.append(list);
  } else {
    section.append(
      createElement(
        "p",
        "",
        "In de aangeleverde projectgegevens zijn nog geen " +
        "projectwebsite of bronlinks opgenomen."
      )
    );
  }

  return section;
}


/*
 * Toon alleen een geldige, opgegeven datum.
 * Er wordt geen huidige datum als projectdatum ingevuld.
 */
function createUpdatedNote(value) {
  if (
    !hasText(value) ||
    !/^\d{4}-\d{2}-\d{2}$/.test(value)
  ) {
    return null;
  }

  const date = new Date(`${value}T00:00:00Z`);

  if (
    Number.isNaN(date.getTime()) ||
    date.toISOString().slice(0, 10) !== value
  ) {
    return null;
  }

  const note = createElement("p", "source-note");

  const time = document.createElement("time");
  time.dateTime = value;

  time.textContent = new Intl.DateTimeFormat("nl-NL", {
    dateStyle: "long",
    timeZone: "UTC"
  }).format(date);

  note.append(
    document.createTextNode("Laatst inhoudelijk bijgewerkt: "),
    time
  );

  return note;
}


/*
 * Fallback als een project niet bestaat.
 */
function renderMissingProject(container) {
  const backLink = createLink(
    "← Terug naar alle projecten",
    "#projects",
    "back-link"
  );

  const empty = createElement("div", "empty-state");

  const title = createElement(
    "h1",
    "",
    "Project niet gevonden"
  );

  title.id = "project-detail-title";

  empty.append(
    title,

    createElement(
      "p",
      "",
      "Dit project bestaat niet of is niet beschikbaar " +
      "in de openbare bibliotheek."
    ),

    createLink(
      "Bekijk alle projecten",
      "#projects",
      "button button-primary"
    )
  );

  container.setAttribute(
    "aria-labelledby",
    title.id
  );

  container.replaceChildren(backLink, empty);
}


/*
 * Publieke functie voor app.js.
 *
 * Dit bouwt de inhoud op, maar wisselt zelf niet van scherm.
 * Het tonen van #view-detail wordt door app.js geregeld.
 */
export function renderProjectDetail(projectId) {
  const container = document.getElementById("view-detail");

  if (!container) {
    throw new Error(
      "De projectpagina kan niet worden opgebouwd: " +
      "#view-detail ontbreekt."
    );
  }

  const project = getProjectById(projectId);

  if (!project) {
    renderMissingProject(container);
    return false;
  }

  const backLink = createLink(
    "← Terug naar alle projecten",
    "#projects",
    "back-link"
  );

  const article = createElement("article", "project-detail");

  article.setAttribute(
    "aria-labelledby",
    "project-detail-title"
  );

  article.append(createHeader(project));

  /*
   * Toon de inhoudscontrole zoals die in data.js staat.
   * Geen aanname dat de voorbeeldteksten al geverifieerd zijn.
   */
  if (hasText(project.inhoudscontrole)) {
    article.append(
      createElement(
        "p",
        "notice",
        `Inhoudscontrole: ${project.inhoudscontrole}.`
      )
    );
  }

  const cover = createImageFigure(
    project.hoofdfoto,
    `Afbeelding bij ${project.titel}`,
    true
  );

  if (cover) {
    article.append(cover);
  }

  article.append(createMetadata(project));

  const pride = createPrideBlock(project);

  if (pride) {
    article.append(pride);
  }

  article.append(
    createDetailSection(
      "Samenvatting",
      project.samenvatting
    ),

    createDetailSection(
      "Aanleiding en probleem",
      project.aanleiding
    ),

    createDetailSection(
      "Aanpak in concrete stappen",
      project.aanpak
    ),

    createDetailSection(
      "Benodigde kennis, materialen en partners",
      project.benodigdeKennisMaterialenEnPartners
    ),

    createDetailSection(
      "Geschikte situatie",
      project.geschikteSituatie
    ),

    createDetailSection(
      "Randvoorwaarden",
      project.randvoorwaarden
    ),

    createDetailSection(
      "Regels, subsidie of kader",
      project.regelsSubsidieOfKader
    ),

    createActionSteps(project),

    createDetailSection(
      "Beoogde resultaten",
      project.beoogdeResultaten,
      "Er zijn geen afzonderlijke beoogde resultaten ingevuld."
    ),

    createDetailSection(
      "Waargenomen of gemeten resultaten",
      project.gemetenResultaten,
      "Er zijn geen afzonderlijke waarnemingen of meetresultaten ingevuld."
    ),

    createDetailSection(
      "Onderbouwing en meetmethode",
      project.onderbouwingOfMeetmethode,
      "Er is geen afzonderlijke onderbouwing of meetmethode ingevuld."
    ),

    createLessons(project)
  );

  const gallery = createGallery(project);

  if (gallery) {
    article.append(gallery);
  }

  article.append(createSources(project));

  const updatedNote = createUpdatedNote(
    project.laatstInhoudelijkBijgewerkt
  );

  if (updatedNote) {
    article.append(updatedNote);
  }

  container.setAttribute(
    "aria-labelledby",
    "project-detail-title"
  );

  container.replaceChildren(backLink, article);

  return true;
}
