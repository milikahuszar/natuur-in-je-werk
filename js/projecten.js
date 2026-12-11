/*
 * NATUUR IN JE WERK — PROJECTENBIBLIOTHEEK
 *
 * Gebruikt:
 * - ./data.js
 * - De gedeelde vormgeving uit css/style.css
 *
 * Gestart vanuit app.js via renderProjects().
 *
 * Alleen openbare projectgegevens uit data.js worden getoond.
 * Lokale concepten worden hier niet ingelezen.
 *
 * Algemene teksten en kaartlinkjes zijn aangepast.
 * Filterlabels, opties, categorieën en anker-tags blijven behouden.
 */

import {
  SITE_CONFIG,
  getPublishedProjects,
  getProjectFilterOptions
} from "./data.js";


/*
 * Bewaar de filters zolang de pagina openstaat.
 * Zo blijven ze behouden als je terugkomt van een projectdetail.
 */
const filterState = {
  search: "",
  anker: "",
  omgeving: "",
  thema: "",
  projectfase: "",
  startdrempelEnSchaal: "",
  typeOrganisatie: ""
};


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
 * Zoeken zonder onderscheid tussen hoofdletters en kleine letters.
 * Accenten worden voor het zoeken genegeerd.
 */
function normalizeSearch(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("nl")
    .trim();
}


/*
 * Tekstvelden die doorzoekbaar zijn.
 */
function searchableText(project) {
  return normalizeSearch(
    [
      project.titel,
      project.organisatie,
      project.typeOrganisatie,
      project.locatie,
      ...project.ankers,
      ...project.omgevingen,
      project.thema,
      project.trots,
      project.samenvatting,
      project.projectfase,
      project.startdrempelEnSchaal,
      project.doorlooptijd,
      project.budgetcategorie,
      project.regelsSubsidieOfKader,
      project.aanleiding,
      project.aanpak,
      project.benodigdeKennisMaterialenEnPartners,
      project.geschikteSituatie,
      project.randvoorwaarden,
      ...project.actiestappen,
      project.beoogdeResultaten,
      project.gemetenResultaten,
      project.onderbouwingOfMeetmethode,
      project.watWerkteGoed,
      project.watWerkteNietOfAnders
    ]
      .filter(Boolean)
      .join(" ")
  );
}


/*
 * Alle gekozen filters gelden tegelijk.
 * Bij een zoekopdracht moeten alle losse zoekwoorden voorkomen.
 */
function filterProjects(projects) {
  const searchWords = normalizeSearch(filterState.search)
    .split(/\s+/)
    .filter(Boolean);

  return projects.filter(project => {
    if (
      searchWords.length > 0 &&
      !searchWords.every(word => searchableText(project).includes(word))
    ) {
      return false;
    }

    if (
      filterState.anker &&
      !project.ankers.includes(filterState.anker)
    ) {
      return false;
    }

    if (
      filterState.omgeving &&
      !project.omgevingen.includes(filterState.omgeving)
    ) {
      return false;
    }

    if (
      filterState.thema &&
      project.thema !== filterState.thema
    ) {
      return false;
    }

    if (
      filterState.projectfase &&
      project.projectfase !== filterState.projectfase
    ) {
      return false;
    }

    if (
      filterState.startdrempelEnSchaal &&
      project.startdrempelEnSchaal !==
        filterState.startdrempelEnSchaal
    ) {
      return false;
    }

    if (
      filterState.typeOrganisatie &&
      project.typeOrganisatie !== filterState.typeOrganisatie
    ) {
      return false;
    }

    return true;
  });
}


/*
 * Eén projectkaart.
 * Alle gegevens worden als tekst geplaatst, niet als HTML uitgevoerd.
 *
 * De oorspronkelijke anker-tags blijven ongewijzigd.
 */
function createProjectCard(project) {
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

  const title = createElement("h2", "project-card-title");

  title.append(
    createLink(project.titel, detailUrl)
  );

  const metadata = [
    project.organisatie,
    project.locatie
  ]
    .filter(Boolean)
    .join(" · ");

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
    "Hoe deden ze dat? →",
    detailUrl,
    "project-card-link"
  );

  detailLink.setAttribute(
    "aria-label",
    `Hoe deden ze dat? Bekijk het project: ${project.titel}`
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
 * Maak een gelabelde keuzelijst.
 */
function createSelectFilter({
  key,
  label,
  emptyLabel,
  options,
  onChange
}) {
  const wrapper = createElement("div", "filter-field");
  const id = `projects-filter-${key}`;

  const labelElement = createElement("label", "", label);
  labelElement.htmlFor = id;

  const select = document.createElement("select");
  select.id = id;
  select.name = key;

  select.add(new Option(emptyLabel, ""));

  options.forEach(value => {
    select.add(new Option(value, value));
  });

  /*
   * Als een opgeslagen keuze niet meer bestaat,
   * vervalt dat filter.
   */
  if (
    filterState[key] &&
    !options.includes(filterState[key])
  ) {
    filterState[key] = "";
  }

  select.value = filterState[key];

  select.addEventListener("change", () => {
    filterState[key] = select.value;
    onChange();
  });

  wrapper.append(labelElement, select);

  return wrapper;
}


/*
 * Bouw de complete bibliotheek op.
 *
 * Opnieuw aanroepen vervangt de bestaande inhoud.
 * De gekozen filters blijven in filterState behouden.
 */
export function renderProjects() {
  const container = document.getElementById("view-projects");

  if (!container) {
    throw new Error(
      "De projectenbibliotheek kan niet worden opgebouwd: " +
      "#view-projects ontbreekt."
    );
  }

  const projects = getPublishedProjects();
  const options = getProjectFilterOptions();

  /*
   * Paginatitel
   */
  const header = createElement("header", "page-header");

  const title = createElement(
    "h1",
    "",
    "Spiekbriefjes uit de praktijk"
  );

  title.id = "projects-title";

  container.setAttribute(
    "aria-labelledby",
    "projects-title"
  );

  const introduction = createElement(
    "p",
    "",
    "Waarom het wiel opnieuw uitvinden? " +
    "Kijk hoe anderen meer groen, water en beestjes op hun werk " +
    "hebben geregeld — inclusief hun slimme tips."
  );

  header.append(title, introduction);

  /*
   * Filterpaneel
   */
  const filters = createElement(
    "section",
    "filters projects-lime-filters"
  );

  filters.setAttribute(
    "aria-labelledby",
    "projects-filters-title"
  );

  const filtersTitle = createElement(
    "h2",
    "sr-only",
    "Zoek iets dat bij jouw plek past"
  );

  filtersTitle.id = "projects-filters-title";

  const filterDropdown = createElement(
    "details",
    "project-filter-dropdown"
  );

  const filterSummary = createElement(
    "summary",
    "project-filter-summary"
  );

  const filterSummaryText = createElement(
    "span",
    "",
    "Zoek iets dat bij jouw plek past"
  );

  const filterSummaryIcon = createElement(
    "span",
    "project-filter-icon",
    "⌄"
  );

  filterSummaryIcon.setAttribute("aria-hidden", "true");

  filterSummary.append(
    filterSummaryText,
    filterSummaryIcon
  );

  const filtersGrid = createElement("div", "filters-grid");

  filterDropdown.append(filterSummary, filtersGrid);

  /*
   * Resultatengebied
   */
  const resultsGrid = createElement("div", "projects-grid");
  resultsGrid.id = "projects-results";

  const emptyState = createElement("div", "empty-state");

  emptyState.append(
    createElement(
      "h2",
      "",
      "Geen projecten gevonden"
    ),
    createElement(
      "p",
      "",
      "Probeer een andere zoekterm of wis de filters."
    )
  );

  const resultsCount = createElement(
    "p",
    "results-count"
  );

  resultsCount.id = "projects-results-count";
  resultsCount.setAttribute("role", "status");
  resultsCount.setAttribute("aria-live", "polite");
  resultsCount.setAttribute("aria-atomic", "true");

  /*
   * Alleen de resultaten bijwerken.
   * Het zoekveld blijft daardoor zijn focus behouden.
   */
  function updateResults() {
    const filtered = filterProjects(projects);

    resultsGrid.replaceChildren(
      ...filtered.map(createProjectCard)
    );

    const hasResults = filtered.length > 0;

    resultsGrid.hidden = !hasResults;
    emptyState.hidden = hasResults;

    resultsCount.textContent =
      `Je bekijkt nu ${filtered.length} van de ` +
      `${projects.length} voorbeelden`;
  }

  /*
   * Zoekveld — label en placeholder ongewijzigd.
   */
  const searchWrapper = createElement("div", "filter-field");

  const searchLabel = createElement(
    "label",
    "",
    "Zoek op trefwoord"
  );

  searchLabel.htmlFor = "projects-filter-search";

  const searchInput = document.createElement("input");

  searchInput.id = "projects-filter-search";
  searchInput.name = "search";
  searchInput.type = "search";

  searchInput.placeholder =
    "Titel, organisatie, locatie of aanpak";

  searchInput.value = filterState.search;

  searchInput.setAttribute(
    "aria-controls",
    resultsGrid.id
  );

  searchInput.addEventListener("input", () => {
    filterState.search = searchInput.value;
    updateResults();
  });

  searchWrapper.append(searchLabel, searchInput);
  filtersGrid.append(searchWrapper);

  /*
   * Keuzefilters — labels en opties ongewijzigd.
   */
  const filterDefinitions = [
    {
      key: "anker",
      label: "Ecologisch praktijkanker",
      emptyLabel: "Alle praktijkankers",
      options: options.ankers
    },

    {
      key: "omgeving",
      label: "Omgevingstype",
      emptyLabel: "Alle omgevingstypen",
      options: options.omgevingen
    },

    {
      key: "thema",
      label: "Thema",
      emptyLabel: "Alle thema’s",
      options: options.thema
    },

    {
      key: "projectfase",
      label: "Projectfase",
      emptyLabel: "Alle projectfasen",
      options: options.projectfase
    },

    {
      key: "startdrempelEnSchaal",
      label: "Startdrempel en schaal",
      emptyLabel: "Alle schalen",
      options: options.startdrempelEnSchaal
    },

    {
      key: "typeOrganisatie",
      label: "Type organisatie",
      emptyLabel: "Alle organisatietypen",
      options: options.typeOrganisatie
    }
  ];

  filterDefinitions.forEach(definition => {
    const field = createSelectFilter({
      ...definition,
      onChange: updateResults
    });

    field.querySelector("select").setAttribute(
      "aria-controls",
      resultsGrid.id
    );

    filtersGrid.append(field);
  });

  /*
   * Alle filters terugzetten.
   */
  function clearFilters() {
    Object.keys(filterState).forEach(key => {
      filterState[key] = "";
    });

    searchInput.value = "";

    filtersGrid.querySelectorAll("select").forEach(select => {
      select.value = "";
    });

    updateResults();
  }

  const filterActions = createElement(
    "div",
    "filter-actions"
  );

  const resetButton = createElement(
    "button",
    "link-button",
    "Opnieuw beginnen"
  );

  resetButton.type = "button";
  resetButton.addEventListener("click", clearFilters);

  filterActions.append(resultsCount, resetButton);

  filters.append(
    filtersTitle,
    filterDropdown,
    filterActions
  );

  /*
   * Extra resetknop bij nul resultaten.
   */
  const emptyResetButton = createElement(
    "button",
    "button button-outline",
    "Opnieuw beginnen"
  );

  emptyResetButton.type = "button";

  emptyResetButton.addEventListener("click", () => {
    clearFilters();
    searchInput.focus();
  });

  emptyState.append(emptyResetButton);

  /*
   * Pagina plaatsen
   */
  const pageContent = [header];

  if (SITE_CONFIG.contentNotice) {
    pageContent.push(
      createElement(
        "p",
        "notice",
        "🌱 Dit zijn de eerste 3 voorbeelden om je op weg te helpen. " +
        "Binnenkort komen er nog veel meer bij!"
      )
    );
  }

  pageContent.push(
    filters,
    resultsGrid,
    emptyState
  );

  container.replaceChildren(...pageContent);

  updateResults();
}
