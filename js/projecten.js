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
  ambassadeur: "",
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

    if (filterState.ambassadeur && !projectMatchesAmbassador(project, filterState.ambassadeur)) {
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

  AMBASSADORS.filter(item => projectMatchesAmbassador(project, item.id)).forEach(item => {
    const badge = createElement("span", "badge ambassador-badge", item.label);
    badge.dataset.ambassadeur = item.id;
    badges.append(badge);
  });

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

// Ambassadeurs worden afgeleid uit expliciete koppelingen en landschapstermen.
// De brondata worden niet gewijzigd; vrije projectbeschrijvingen tellen niet mee.
export const AMBASSADORS = Object.freeze([
  { id: "eekhoorn", label: "Eekhoorn · Bos", terms: ["eekhoorn", "bos"] },
  { id: "bever", label: "Bever · Water", terms: ["bever", "water"] },
  { id: "grutto", label: "Grutto · Grasland", terms: ["grutto", "grasland"] },
  { id: "zandhagedis", label: "Zandhagedis · Heide", terms: ["zandhagedis", "heide"] },
  { id: "konijn", label: "Konijn · Duinen", terms: ["konijn", "duinen"] },
  { id: "noordse-woelmuis", label: "Noordse woelmuis · Riet", terms: ["noordse woelmuis", "noordse-woelmuis", "riet"] },
  { id: "zeehond", label: "Gewone zeehond · Kust", terms: ["zeehond", "kust"] },
  { id: "egel", label: "Egel · Tuin/Erf", terms: ["egel", "tuin/erf", "tuin", "erf"] }
]);

const LANDSCAPE_TERMS = Object.freeze({
  eekhoorn: ["bos", "bossen", "bosrand", "bosgebied", "boom", "bomen", "bomenrij", "boomgaard"],
  bever: ["water", "oever", "oevers", "sloot", "sloten", "vijver", "beek", "rivier", "watergang"],
  grutto: ["grasland", "graslanden", "weide", "weiden", "weiland", "weilanden"],
  zandhagedis: ["heide", "heidegebied", "zand", "zandgrond", "zandvlakte"],
  konijn: ["duin", "duinen", "duingebied", "duinlandschap"],
  "noordse-woelmuis": ["riet", "rietland", "rietveld", "rietmoeras", "moeras", "moerassen", "moerasgebied"],
  zeehond: ["kust", "kustgebied", "kustlandschap", "strand", "zee"],
  egel: ["tuin", "tuinen", "erf", "erven", "stad", "stedelijk", "stedelijke", "stadsnatuur", "stadstuin", "binnentuin"]
});

function projectMatchesAmbassador(project, id) {
  const ambassador = AMBASSADORS.find(item => item.id === id);
  if (!ambassador) return false;
  const explicit = [project.ambassadeurId, project.ambassadeur,
    ...(Array.isArray(project.ambassadeurs) ? project.ambassadeurs : [])]
    .flat().filter(value => typeof value === "string").map(normalizeSearch);
  const labels = [ambassador.id, normalizeSearch(ambassador.label),
    normalizeSearch(ambassador.label.split(" · ")[0]),
    ...(id === "zeehond" ? ["gewone zeehond"] : [])];
  if (explicit.some(value => labels.includes(value))) return true;
  const environments = [project.landschap, ...(project.omgevingen || []), ...(project.ankers || [])]
    .filter(value => typeof value === "string").map(normalizeSearch);
  const terms = [...LANDSCAPE_TERMS[id], ...labels];
  return environments.some(value => {
    const words = value.split(/[^\p{L}\p{N}]+/u).filter(Boolean);
    return terms.some(term => value === term || words.includes(term));
  });
}

export function renderProjects() {
  const container = document.getElementById("view-projects");
  if (!container) throw new Error("#view-projects ontbreekt.");
  container.classList.add("naturalis-projects");
  container.setAttribute("aria-labelledby", "projects-title");
  const projects = getPublishedProjects();
  const options = getProjectFilterOptions();
  const hero = createElement("section", "projects-hero");
  const inner = createElement("div", "projects-inner");
  const header = createElement("header", "projects-heading");
  const title = createElement("h1", "projects-title");
  title.id = "projects-title";
  const dash = createElement("span", "projects-title-dash");
  dash.setAttribute("aria-hidden", "true");
  const titleText = createElement("span", "projects-title-text");
  titleText.append(createElement("strong", "", "Spiekbriefjes"),
    document.createTextNode(" "), createElement("span", "", "uit de praktijk"));
  title.append(dash, titleText);
  header.append(title, createElement("p", "projects-intro",
    "Waarom het wiel opnieuw uitvinden? Kijk hoe anderen meer groen, water en beestjes op hun werk hebben geregeld — inclusief hun slimme tips."));
  inner.append(header);
  if (SITE_CONFIG.contentNotice) {
    inner.append(createElement("p", "projects-notice",
      "Dit zijn de eerste 3 voorbeelden om je op weg te helpen. Binnenkort komen er nog veel meer bij!"));
  }
  const filters = createElement("section", "projects-filters");
  filters.setAttribute("aria-labelledby", "projects-filters-title");
  const filtersTitle = createElement("h2", "projects-filter-heading", "Filter op Ambassadeur / Landschap");
  filtersTitle.id = "projects-filters-title";
  const ambassadorButtons = createElement("div", "projects-ambassadors");
  ambassadorButtons.setAttribute("role", "group");
  ambassadorButtons.setAttribute("aria-labelledby", filtersTitle.id);
  const buttons = [];
  [{ id: "", label: "Alles" }, ...AMBASSADORS].forEach(item => {
    const button = createElement("button", "projects-ambassador", item.label);
    button.type = "button";
    button.dataset.ambassadeur = item.id;
    button.setAttribute("aria-controls", "projects-results");
    button.addEventListener("click", () => {
      filterState.ambassadeur = item.id;
      updateResults();
    });
    buttons.push(button);
    ambassadorButtons.append(button);
  });
  const basic = createElement("div", "projects-basic-filters");
  const searchWrapper = createElement("div", "filter-field");
  const searchLabel = createElement("label", "", "Zoek op trefwoord");
  searchLabel.htmlFor = "projects-filter-search";
  const searchInput = createElement("input");
  Object.assign(searchInput, { id: "projects-filter-search", name: "search", type: "search",
    placeholder: "Titel, organisatie, locatie of aanpak", value: filterState.search });
  searchInput.setAttribute("aria-controls", "projects-results");
  searchInput.addEventListener("input", () => { filterState.search = searchInput.value; updateResults(); });
  searchWrapper.append(searchLabel, searchInput);
  basic.append(searchWrapper);
  const more = createElement("details", "projects-more");
  const summary = createElement("summary", "projects-more-toggle", "+ Meer filters");
  const advanced = createElement("div", "projects-advanced-filters");
  more.append(summary, advanced);
  const definitions = [
    { key: "omgeving", label: "Omgevingstype", emptyLabel: "Alle omgevingstypen", options: options.omgevingen },
    { key: "projectfase", label: "Projectfase", emptyLabel: "Alle fasen",
      options: [...new Set(["In uitvoering", "Afgerond", ...(options.projectfase || [])])] },
    { key: "anker", label: "Ecologisch praktijkanker", emptyLabel: "Alle praktijkankers", options: options.ankers },
    { key: "thema", label: "Thema", emptyLabel: "Alle thema’s", options: options.thema },
    { key: "startdrempelEnSchaal", label: "Werkdrempel en schaal", emptyLabel: "Alle schalen", options: options.startdrempelEnSchaal },
    { key: "typeOrganisatie", label: "Type organisatie", emptyLabel: "Alle organisatietypen", options: options.typeOrganisatie }
  ];
  definitions.forEach((definition, index) => {
    const field = createSelectFilter({ ...definition, options: definition.options || [], onChange: updateResults });
    field.querySelector("select").setAttribute("aria-controls", "projects-results");
    (index < 2 ? basic : advanced).append(field);
  });
  more.open = definitions.slice(2).some(item => Boolean(filterState[item.key]));
  more.addEventListener("toggle", updateSummary);
  const bottom = createElement("div", "projects-filter-bottom");
  const actions = createElement("div", "projects-filter-actions");
  const count = createElement("p", "projects-results-count");
  count.id = "projects-results-count";
  count.setAttribute("role", "status");
  count.setAttribute("aria-live", "polite");
  count.setAttribute("aria-atomic", "true");
  const reset = createElement("button", "projects-reset", "Filters wissen");
  reset.type = "button";
  reset.addEventListener("click", clearFilters);
  actions.append(count, reset);
  bottom.append(more, actions);
  filters.append(filtersTitle, ambassadorButtons, basic, bottom);
  inner.append(filters);
  hero.append(inner);
  const results = createElement("section", "projects-results-section");
  results.setAttribute("aria-label", "Praktijkvoorbeelden");
  const resultsInner = createElement("div", "projects-inner");
  const grid = createElement("div", "projects-grid");
  grid.id = "projects-results";
  const empty = createElement("div", "projects-empty");
  empty.append(createElement("h2", "", "Geen projecten gevonden"),
    createElement("p", "", "Probeer een andere zoekterm of wis de filters."));
  const emptyReset = createElement("button", "projects-empty-reset", "Filters wissen");
  emptyReset.type = "button";
  emptyReset.addEventListener("click", () => { clearFilters(); searchInput.focus(); });
  empty.append(emptyReset);
  resultsInner.append(grid, empty);
  results.append(resultsInner);
  container.replaceChildren(hero, results);

  function updateSummary() {
    const active = definitions.slice(2).filter(item => filterState[item.key]).length;
    summary.textContent = `${more.open ? '−' : '+'} Meer filters${active ? ` (${active} actief)` : ''}`;
  }
  function updateResults() {
    const filtered = filterProjects(projects);
    grid.replaceChildren(...filtered.map(createProjectCard));
    grid.hidden = !filtered.length;
    empty.hidden = Boolean(filtered.length);
    count.textContent = `Je bekijkt nu ${filtered.length} van de ${projects.length} voorbeelden`;
    buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.ambassadeur === filterState.ambassadeur)));
    updateSummary();
  }
  function clearFilters() {
    Object.keys(filterState).forEach(key => { filterState[key] = ""; });
    searchInput.value = "";
    filters.querySelectorAll("select").forEach(select => { select.value = ""; });
    more.open = false;
    updateResults();
  }
  updateResults();
}
