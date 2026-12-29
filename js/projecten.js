/*
 * NATUUR IN JE WERK — PROJECTENBIBLIOTHEEK (NATURALIS-STIJL)
 *
 * Gebruikt:
 * - ./data.js
 * - Eigen gescopede CSS (werkt zonder Tailwind en laat de rest van de site heel)
 *
 * Gestart vanuit app.js via renderProjects().
 */

import {
  SITE_CONFIG,
  getPublishedProjects,
  getProjectFilterOptions
} from "./data.js";

/*
 * De 8 ambassadeurskaarten uit Projectstart (de rode draad).
 */
const AMBASSADORS = [
  { id: "", label: "Alles" },
  { id: "eekhoorn", label: "Eekhoorn · Bos", match: ["bos", "boom", "bomen", "houtwal", "eekhoorn"] },
  { id: "bever", label: "Bever · Water", match: ["water", "vijver", "sloot", "oever", "bever", "wadi", "regen"] },
  { id: "grutto", label: "Grutto · Grasland", match: ["gras", "weide", "berm", "bloemrijk", "grutto", "gazon"] },
  { id: "zandhagedis", label: "Zandhagedis · Heide", match: ["heide", "zand", "stenen", "warm", "zandhagedis", "droog"] },
  { id: "konijn", label: "Konijn · Duinen", match: ["duin", "kustzand", "konijn", "open"] },
  { id: "noordse-woelmuis", label: "Noordse woelmuis · Riet", match: ["riet", "moeras", "nat", "woelmuis", "ruigte"] },
  { id: "zeehond", label: "Zeehond · Kust", match: ["kust", "zee", "strand", "zout", "zeehond"] },
  { id: "egel", label: "Egel · Tuin/Erf", match: ["tuin", "erf", "terrein", "egel", "haag", "bedrijventerrein", "gebouw"] }
];

/*
 * Bewaar de filters zolang de pagina openstaat.
 */
const filterState = {
  search: "",
  ambassador: "",
  anker: "",
  omgeving: "",
  thema: "",
  projectfase: "",
  startdrempelEnSchaal: "",
  typeOrganisatie: ""
};

/*
 * injecteer éénmalig gescopede Naturalis-CSS voor #view-projects
 * zodat er niets verspringt en Tailwind niet nodig is.
 */
function ensureProjectsStyles() {
  if (document.getElementById("niw-projects-style")) return;

  const style = document.createElement("style");
  style.id = "niw-projects-style";
  style.textContent = `
    #view-projects.niw-projects {
      display: block;
      width: 100%;
      margin: 0;
      padding: 0;
      background: #F4F6F5;
      color: #1B364C;
      box-sizing: border-box;
    }

    #view-projects.niw-projects *,
    #view-projects.niw-projects *::before,
    #view-projects.niw-projects *::after {
      box-sizing: border-box;
    }

    .niw-hero {
      width: 100%;
      background: #1B364C;
      color: #FFFFFF;
      padding: 56px 0 48px;
    }

    .niw-container {
      width: 100%;
      max-width: 1200px;
      margin: 0 auto;
      padding: 0 24px;
    }

    .niw-title-row {
      display: flex;
      align-items: center;
      gap: 16px;
      margin-bottom: 18px;
    }

    .niw-accent-line {
      display: inline-block;
      width: 32px;
      height: 2px;
      background: #DDF067;
      flex-shrink: 0;
    }

    .niw-title {
      margin: 0;
      font-size: clamp(2rem, 4vw, 3rem);
      line-height: 1.15;
      letter-spacing: -0.02em;
      color: #FFFFFF;
      font-weight: 300;
    }

    .niw-title strong {
      font-weight: 700;
    }

    .niw-intro {
      margin: 0 0 24px;
      max-width: 680px;
      font-size: 1.0625rem;
      line-height: 1.6;
      color: rgba(255, 255, 255, 0.86);
    }

    .niw-notice {
      margin: 0 0 32px;
      max-width: 680px;
      padding: 12px 16px;
      border-left: 2px solid #DDF067;
      background: rgba(255, 255, 255, 0.06);
      color: rgba(255, 255, 255, 0.92);
      font-size: 0.9rem;
      line-height: 1.5;
      border-radius: 0;
    }

    .niw-filter-bar {
      background: #FFFFFF;
      color: #1B364C;
      padding: 24px;
      border-radius: 0;
      border: 1px solid rgba(255, 255, 255, 0.12);
    }

    .niw-filter-section-label {
      margin: 0 0 12px;
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.05em;
      text-transform: uppercase;
      color: rgba(27, 54, 76, 0.65);
    }

    .niw-ambassador-group {
      padding-bottom: 20px;
      margin-bottom: 20px;
      border-bottom: 1px solid rgba(27, 54, 76, 0.1);
    }

    .niw-ambassador-row {
      display: flex;
      flex-wrap: wrap;
      gap: 8px;
    }

    .niw-amb-btn {
      appearance: none;
      padding: 8px 14px;
      font-size: 0.85rem;
      font-weight: 500;
      line-height: 1.2;
      color: #1B364C;
      background: #FFFFFF;
      border: 1px solid rgba(27, 54, 76, 0.22);
      border-radius: 0;
      cursor: pointer;
      transition: background-color 0.2s ease, border-color 0.2s ease;
    }

    .niw-amb-btn:hover {
      background: #F4F6F5;
      border-color: #1B364C;
    }

    .niw-amb-btn.is-active {
      background: #DDF067;
      border-color: #1B364C;
      font-weight: 700;
    }

    .niw-basic-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 16px;
    }

    .niw-extra-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      gap: 16px;
      margin-top: 16px;
      padding-top: 16px;
      border-top: 1px solid rgba(27, 54, 76, 0.1);
    }

    .niw-extra-grid[hidden] {
      display: none !important;
    }

    .niw-field {
      display: flex;
      flex-direction: column;
      gap: 6px;
      min-width: 0;
    }

    .niw-field label {
      font-size: 0.75rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: rgba(27, 54, 76, 0.72);
    }

    .niw-field input,
    .niw-field select {
      width: 100%;
      height: 42px;
      padding: 0 12px;
      font-size: 0.9rem;
      color: #1B364C;
      background: #FFFFFF;
      border: 1px solid rgba(27, 54, 76, 0.22);
      border-radius: 0;
      outline: none;
    }

    .niw-field input:focus,
    .niw-field select:focus {
      border-color: #1B364C;
    }

    .niw-actions-row {
      display: flex;
      align-items: center;
      justify-content: space-between;
      flex-wrap: wrap;
      gap: 16px;
      margin-top: 20px;
      padding-top: 16px;
      border-top: 1px solid rgba(27, 54, 76, 0.1);
    }

    .niw-toggle-extra {
      appearance: none;
      padding: 8px 14px;
      font-size: 0.8rem;
      font-weight: 700;
      letter-spacing: 0.04em;
      text-transform: uppercase;
      color: #1B364C;
      background: #FFFFFF;
      border: 1px solid rgba(27, 54, 76, 0.28);
      border-radius: 0;
      cursor: pointer;
    }

    .niw-toggle-extra:hover {
      background: #F4F6F5;
      border-color: #1B364C;
    }

    .niw-actions-right {
      display: flex;
      align-items: center;
      gap: 20px;
      margin-left: auto;
    }

    .niw-results-count {
      margin: 0;
      font-size: 0.875rem;
      font-weight: 500;
      color: rgba(27, 54, 76, 0.82);
    }

    .niw-reset-link {
      appearance: none;
      padding: 0;
      border: 0;
      background: transparent;
      font-size: 0.875rem;
      font-weight: 700;
      color: #1B364C;
      text-decoration: underline;
      text-underline-offset: 4px;
      text-decoration-color: rgba(27, 54, 76, 0.35);
      cursor: pointer;
    }

    .niw-reset-link:hover {
      text-decoration-color: #1B364C;
    }

    .niw-results-section {
      width: 100%;
      background: #F4F6F5;
      padding: 64px 0 80px;
    }

    .niw-projects-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      gap: 28px;
    }

    .niw-projects-grid[hidden] {
      display: none !important;
    }

    .niw-card {
      display: flex;
      flex-direction: column;
      background: #FFFFFF;
      border: 1px solid rgba(27, 54, 76, 0.1);
      border-radius: 2px;
      overflow: hidden;
      transition: transform 0.3s ease, box-shadow 0.3s ease;
    }

    .niw-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 10px 24px rgba(27, 54, 76, 0.08);
    }

    .niw-card-figure {
      margin: 0;
      overflow: hidden;
      background: rgba(27, 54, 76, 0.05);
    }

    .niw-card-img {
      display: block;
      width: 100%;
      aspect-ratio: 16 / 9;
      object-fit: cover;
    }

    .niw-card-caption {
      padding: 8px 20px;
      font-size: 0.8rem;
      color: rgba(27, 54, 76, 0.65);
      background: rgba(244, 246, 245, 0.85);
      border-bottom: 1px solid rgba(27, 54, 76, 0.06);
    }

    .niw-card-body {
      display: flex;
      flex-direction: column;
      flex: 1;
      padding: 24px;
    }

    .niw-badges {
      display: flex;
      flex-wrap: wrap;
      gap: 6px;
      margin-bottom: 14px;
    }

    .niw-badge {
      display: inline-block;
      padding: 4px 10px;
      font-size: 0.75rem;
      font-weight: 600;
      line-height: 1.2;
      color: #1B364C;
      background: #F4F6F5;
      border: 1px solid rgba(27, 54, 76, 0.1);
      border-radius: 0;
    }

    .niw-badge-accent {
      background: #DDF067;
      border-color: #DDF067;
      font-weight: 700;
    }

    .niw-card-title {
      margin: 0 0 8px;
      font-size: 1.25rem;
      line-height: 1.3;
      font-weight: 700;
      color: #1B364C;
    }

    .niw-card-title a {
      color: inherit;
      text-decoration: none;
    }

    .niw-card-title a:hover {
      text-decoration: underline;
      text-decoration-color: #DDF067;
      text-decoration-thickness: 2px;
      text-underline-offset: 4px;
    }

    .niw-card-meta {
      margin: 0 0 12px;
      font-size: 0.78rem;
      font-weight: 600;
      letter-spacing: 0.03em;
      text-transform: uppercase;
      color: rgba(27, 54, 76, 0.6);
    }

    .niw-card-desc {
      margin: 0 0 24px;
      font-size: 0.92rem;
      line-height: 1.55;
      color: rgba(27, 54, 76, 0.82);
      flex: 1;
    }

    .niw-card-footer {
      margin-top: auto;
      padding-top: 16px;
      border-top: 1px solid rgba(27, 54, 76, 0.1);
    }

    .niw-card-link {
      display: inline-block;
      font-size: 0.9rem;
      font-weight: 700;
      color: #1B364C;
      text-decoration: none;
    }

    .niw-card-link:hover {
      text-decoration: underline;
      text-decoration-color: #DDF067;
      text-decoration-thickness: 2px;
      text-underline-offset: 4px;
    }

    .niw-empty-state {
      max-width: 480px;
      margin: 0 auto;
      padding: 40px 24px;
      text-align: center;
      background: #FFFFFF;
      border: 1px solid rgba(27, 54, 76, 0.1);
      border-radius: 2px;
    }

    .niw-empty-state[hidden] {
      display: none !important;
    }

    .niw-empty-btn {
      appearance: none;
      margin-top: 12px;
      padding: 10px 20px;
      background: #DDF067;
      color: #1B364C;
      border: 0;
      border-radius: 0;
      font-size: 0.9rem;
      font-weight: 700;
      cursor: pointer;
    }

    @media (max-width: 960px) {
      .niw-projects-grid,
      .niw-extra-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 720px) {
      .niw-basic-grid,
      .niw-extra-grid,
      .niw-projects-grid {
        grid-template-columns: 1fr;
      }

      .niw-actions-right {
        width: 100%;
        justify-content: space-between;
        margin-left: 0;
      }
    }
  `;

  document.head.append(style);
}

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

function normalizeSearch(value) {
  return String(value ?? "")
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLocaleLowerCase("nl")
    .trim();
}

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

function matchesAmbassador(project, ambassadorId) {
  if (!ambassadorId) return true;
  const ambassador = AMBASSADORS.find(a => a.id === ambassadorId);
  if (!ambassador || !ambassador.match) return true;

  const projectText = normalizeSearch(
    [
      ...(project.ankers || []),
      ...(project.omgevingen || []),
      project.thema,
      project.titel,
      project.samenvatting
    ].join(" ")
  );

  return ambassador.match.some(term => projectText.includes(normalizeSearch(term)));
}

function getMatchingAmbassadorLabel(project) {
  for (const amb of AMBASSADORS) {
    if (amb.id && matchesAmbassador(project, amb.id)) {
      return amb.label;
    }
  }
  return null;
}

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
    if (filterState.ambassador && !matchesAmbassador(project, filterState.ambassador)) {
      return false;
    }
    if (filterState.anker && !project.ankers.includes(filterState.anker)) {
      return false;
    }
    if (filterState.omgeving && !project.omgevingen.includes(filterState.omgeving)) {
      return false;
    }
    if (filterState.thema && project.thema !== filterState.thema) {
      return false;
    }
    if (filterState.projectfase && project.projectfase !== filterState.projectfase) {
      return false;
    }
    if (
      filterState.startdrempelEnSchaal &&
      project.startdrempelEnSchaal !== filterState.startdrempelEnSchaal
    ) {
      return false;
    }
    if (filterState.typeOrganisatie && project.typeOrganisatie !== filterState.typeOrganisatie) {
      return false;
    }
    return true;
  });
}

function createProjectCard(project) {
  const article = createElement("article", "niw-card");

  if (project.hoofdfoto && project.hoofdfoto.url) {
    const figure = createElement("figure", "niw-card-figure");
    const image = createElement("img", "niw-card-img");
    image.alt = project.hoofdfoto.alt || "";
    image.loading = "lazy";
    image.decoding = "async";

    image.addEventListener("error", () => {
      figure.remove();
    }, { once: true });

    image.src = project.hoofdfoto.url;
    figure.append(image);

    if (project.hoofdfoto.onderschrift) {
      figure.append(
        createElement("figcaption", "niw-card-caption", project.hoofdfoto.onderschrift)
      );
    }

    article.append(figure);
  }

  const body = createElement("div", "niw-card-body");
  const badges = createElement("div", "niw-badges");

  const ambLabel = getMatchingAmbassadorLabel(project);
  if (ambLabel) {
    badges.append(createElement("span", "niw-badge niw-badge-accent", ambLabel));
  }

  project.ankers.forEach(anchor => {
    badges.append(createElement("span", "niw-badge", anchor));
  });

  if (project.projectfase) {
    badges.append(createElement("span", "niw-badge", project.projectfase));
  }

  const detailUrl = `#detail/${encodeURIComponent(project.id)}`;
  const title = createElement("h2", "niw-card-title");
  title.append(createLink(project.titel, detailUrl));

  const metadata = [project.organisatie, project.locatie].filter(Boolean).join(" · ");
  const organisation = createElement("p", "niw-card-meta", metadata);
  const description = createElement("p", "niw-card-desc", project.samenvatting);

  const footer = createElement("div", "niw-card-footer");
  const detailLink = createLink("Hoe deden ze dat? →", detailUrl, "niw-card-link");
  detailLink.setAttribute(
    "aria-label",
    `Hoe deden ze dat? Bekijk het project: ${project.titel}`
  );
  footer.append(detailLink);

  if (badges.childElementCount > 0) body.append(badges);
  body.append(title, organisation, description, footer);
  article.append(body);

  return article;
}

function createSelectFilter({ key, label, emptyLabel, options, onChange }) {
  const wrapper = createElement("div", "niw-field");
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

  if (filterState[key] && !options.includes(filterState[key])) {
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
 * Bouw alleen #view-projects op (bestaande header en footer van de site blijven heel).
 */
export function renderProjects() {
  ensureProjectsStyles();

  const container = document.getElementById("view-projects");
  if (!container) {
    throw new Error(
      "De projectenbibliotheek kan niet worden opgebouwd: #view-projects ontbreekt."
    );
  }

  const projects = getPublishedProjects();
  const options = getProjectFilterOptions();

  container.classList.add("niw-projects");
  container.setAttribute("aria-labelledby", "projects-title");

  // Marineblauwe kopsectie (#1B364C)
  const hero = createElement("section", "niw-hero");
  const heroInner = createElement("div", "niw-container");

  const titleRow = createElement("div", "niw-title-row");
  const accentLine = createElement("span", "niw-accent-line");
  accentLine.setAttribute("aria-hidden", "true");

  const title = createElement("h1", "niw-title");
  title.id = "projects-title";
  title.innerHTML = `<strong>Spiekbriefjes</strong> uit de praktijk`;
  titleRow.append(accentLine, title);

  const introduction = createElement(
    "p",
    "niw-intro",
    "Waarom het wiel opnieuw uitvinden? Kijk hoe anderen meer groen, water en beestjes op hun werk hebben geregeld — inclusief hun slimme tips."
  );

  heroInner.append(titleRow, introduction);

  if (SITE_CONFIG.contentNotice) {
    heroInner.append(
      createElement(
        "p",
        "niw-notice",
        "Dit zijn de eerste 3 voorbeelden om je op weg te helpen. Binnenkort komen er nog veel meer bij!"
      )
    );
  }

  // Witte filterbalk met rechte hoeken
  const filterBar = createElement("section", "niw-filter-bar");
  filterBar.setAttribute("aria-labelledby", "projects-filters-title");

  const filtersTitle = createElement("h2", "sr-only", "Filter praktijkvoorbeelden");
  filtersTitle.id = "projects-filters-title";

  // Resultaten
  const resultsGrid = createElement("div", "niw-projects-grid");
  resultsGrid.id = "projects-results";

  const emptyState = createElement("div", "niw-empty-state");
  emptyState.append(
    createElement("h2", "", "Geen projecten gevonden"),
    createElement("p", "", "Probeer een andere zoekterm of wis de filters.")
  );

  const resultsCount = createElement("p", "niw-results-count");
  resultsCount.id = "projects-results-count";
  resultsCount.setAttribute("role", "status");
  resultsCount.setAttribute("aria-live", "polite");
  resultsCount.setAttribute("aria-atomic", "true");

  function updateResults() {
    const filtered = filterProjects(projects);
    resultsGrid.replaceChildren(...filtered.map(createProjectCard));

    const hasResults = filtered.length > 0;
    resultsGrid.hidden = !hasResults;
    emptyState.hidden = hasResults;

    resultsCount.textContent =
      `Je bekijkt nu ${filtered.length} van de ${projects.length} voorbeelden`;
  }

  // Hoofdfilter: 8 ambassadeurs
  const ambGroup = createElement("div", "niw-ambassador-group");
  ambGroup.append(
    createElement("p", "niw-filter-section-label", "Filter op Ambassadeur / Landschap")
  );
  const ambRow = createElement("div", "niw-ambassador-row");
  const ambButtons = [];

  function syncAmbButtons() {
    ambButtons.forEach(({ btn, id }) => {
      const isActive = filterState.ambassador === id;
      btn.classList.toggle("is-active", isActive);
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  AMBASSADORS.forEach(amb => {
    const btn = createElement("button", "niw-amb-btn", amb.label);
    btn.type = "button";
    btn.addEventListener("click", () => {
      filterState.ambassador = amb.id;
      syncAmbButtons();
      updateResults();
    });
    ambButtons.push({ btn, id: amb.id });
    ambRow.append(btn);
  });

  syncAmbButtons();
  ambGroup.append(ambRow);

  // Basisrij: Zoekveld, Omgevingstype, Projectfase
  const basicGrid = createElement("div", "niw-basic-grid");

  const searchWrapper = createElement("div", "niw-field");
  const searchLabel = createElement("label", "", "Zoek op trefwoord");
  searchLabel.htmlFor = "projects-filter-search";

  const searchInput = document.createElement("input");
  searchInput.id = "projects-filter-search";
  searchInput.name = "search";
  searchInput.type = "search";
  searchInput.placeholder = "Titel, organisatie, locatie of aanpak";
  searchInput.value = filterState.search;
  searchInput.setAttribute("aria-controls", resultsGrid.id);
  searchInput.addEventListener("input", () => {
    filterState.search = searchInput.value;
    updateResults();
  });
  searchWrapper.append(searchLabel, searchInput);

  const omgevingField = createSelectFilter({
    key: "omgeving",
    label: "Omgevingstype",
    emptyLabel: "Alle omgevingstypen",
    options: options.omgevingen,
    onChange: updateResults
  });
  omgevingField.querySelector("select").setAttribute("aria-controls", resultsGrid.id);

  const faseField = createSelectFilter({
    key: "projectfase",
    label: "Projectfase",
    emptyLabel: "Alle fasen",
    options: options.projectfase,
    onChange: updateResults
  });
  faseField.querySelector("select").setAttribute("aria-controls", resultsGrid.id);

  basicGrid.append(searchWrapper, omgevingField, faseField);

  // Uitklapbare specialistische filters
  const extraGrid = createElement("div", "niw-extra-grid");
  extraGrid.id = "projects-extra-filters";
  extraGrid.hidden = true;

  [
    {
      key: "anker",
      label: "Ecologisch praktijkanker",
      emptyLabel: "Alle praktijkankers",
      options: options.ankers
    },
    {
      key: "thema",
      label: "Thema",
      emptyLabel: "Alle thema’s",
      options: options.thema
    },
    {
      key: "startdrempelEnSchaal",
      label: "Werkdrempel en schaal",
      emptyLabel: "Alle schalen",
      options: options.startdrempelEnSchaal
    },
    {
      key: "typeOrganisatie",
      label: "Type organisatie",
      emptyLabel: "Alle organisatietypen",
      options: options.typeOrganisatie
    }
  ].forEach(definition => {
    const field = createSelectFilter({
      ...definition,
      onChange: updateResults
    });
    field.querySelector("select").setAttribute("aria-controls", resultsGrid.id);
    extraGrid.append(field);
  });

  // Onderste rij
  const actionsRow = createElement("div", "niw-actions-row");
  const toggleExtraBtn = createElement("button", "niw-toggle-extra", "+ Meer filters");
  toggleExtraBtn.type = "button";
  toggleExtraBtn.setAttribute("aria-expanded", "false");
  toggleExtraBtn.setAttribute("aria-controls", extraGrid.id);
  toggleExtraBtn.addEventListener("click", () => {
    const isOpen = !extraGrid.hidden;
    extraGrid.hidden = isOpen;
    toggleExtraBtn.setAttribute("aria-expanded", String(!isOpen));
    toggleExtraBtn.textContent = isOpen ? "+ Meer filters" : "− Minder filters";
  });

  function clearFilters() {
    Object.keys(filterState).forEach(key => {
      filterState[key] = "";
    });
    searchInput.value = "";
    filterBar.querySelectorAll("select").forEach(select => {
      select.value = "";
    });
    syncAmbButtons();
    updateResults();
  }

  const actionsRight = createElement("div", "niw-actions-right");
  const resetBtn = createElement("button", "niw-reset-link", "Filters wissen");
  resetBtn.type = "button";
  resetBtn.addEventListener("click", clearFilters);
  actionsRight.append(resultsCount, resetBtn);

  actionsRow.append(toggleExtraBtn, actionsRight);

  filterBar.append(filtersTitle, ambGroup, basicGrid, extraGrid, actionsRow);
  heroInner.append(filterBar);
  hero.append(heroInner);

  // Lege staat resetknop
  const emptyResetBtn = createElement("button", "niw-empty-btn", "Filters wissen");
  emptyResetBtn.type = "button";
  emptyResetBtn.addEventListener("click", () => {
    clearFilters();
    searchInput.focus();
  });
  emptyState.append(emptyResetBtn);

  // Praktijkkaarten sectie (#F4F6F5)
  const resultsSection = createElement("section", "niw-results-section");
  const resultsInner = createElement("div", "niw-container");
  resultsInner.append(resultsGrid, emptyState);
  resultsSection.append(resultsInner);

  container.replaceChildren(hero, resultsSection);
  updateResults();
}
