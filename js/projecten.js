/*
 * NATUUR IN JE WERK — PROJECTENBIBLIOTHEEK (NATURALIS-STIJL)
 *
 * Gebruikt:
 * - ./data.js
 * - Tailwind CSS utility-classes / Naturalis-kleurenpalet:
 *   #1B364C (marineblauw), #DDF067 (limoengeel), #FFFFFF (wit), #F4F6F5 (lichtgrijs)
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
 * De 'match' array koppelt de kaart aan eventuele ankers/woorden in data.js.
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

/*
 * Controleert of een project bij een ambassadeur hoort.
 */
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

/*
 * Alle gekozen filters gelden tegelijk.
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
      filterState.ambassador &&
      !matchesAmbassador(project, filterState.ambassador)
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
      project.startdrempelEnSchaal !== filterState.startdrempelEnSchaal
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
 * Zoek de eerste passende ambassadeur voor de kaarttag.
 */
function getMatchingAmbassadorLabel(project) {
  for (const amb of AMBASSADORS) {
    if (amb.id && matchesAmbassador(project, amb.id)) {
      return amb.label;
    }
  }
  return null;
}

/*
 * 1. Tweelaagse Naturalis-header (gelijk aan homepage)
 */
function createSiteHeader() {
  const header = createElement(
    "header",
    "w-full bg-white border-b border-[#1B364C]/10 sticky top-0 z-50"
  );

  // Bovenste servicelaag
  const topBar = createElement(
    "div",
    "border-b border-[#1B364C]/10 bg-[#F4F6F5]/60"
  );
  const topInner = createElement(
    "div",
    "max-w-7xl mx-auto px-6 md:px-10 h-9 flex items-center justify-between text-xs text-[#1B364C]/80"
  );
  const topLeft = createElement(
    "span",
    "font-medium tracking-wide uppercase",
    "Natuur in je werk"
  );
  const topRight = createElement("div", "flex items-center gap-5");
  topRight.append(
    createLink("Over dit platform", "#home", "hover:text-[#1B364C] transition-colors"),
    createLink("Contact", "#contact", "hover:text-[#1B364C] transition-colors")
  );
  topInner.append(topLeft, topRight);
  topBar.append(topInner);

  // Hoofdlaag met logo, navigatie en accentknop
  const mainBar = createElement(
    "div",
    "max-w-7xl mx-auto px-6 md:px-10 h-20 flex items-center justify-between gap-6"
  );

  const brand = createLink("", "#home", "flex items-center gap-3 text-[#1B364C] no-underline");
  const brandMark = createElement("span", "w-6 h-[2px] bg-[#DDF067] inline-block");
  const brandText = createElement("span", "text-lg tracking-tight");
  brandText.innerHTML = `<strong class="font-bold">Natuur</strong> <span class="font-light">in je werk</span>`;
  brand.append(brandMark, brandText);

  const nav = createElement("nav", "hidden md:flex items-center gap-8 text-sm font-medium text-[#1B364C]");
  nav.setAttribute("aria-label", "Hoofdnavigatie");
  nav.append(
    createLink("Start", "#home", "hover:text-[#1B364C]/70 transition-colors py-2"),
    createLink(
      "Spiekbriefjes uit de praktijk",
      "#projects",
      "text-[#1B364C] border-b-2 border-[#DDF067] py-2 font-semibold"
    ),
    createLink("Kennis & tips", "#kennis", "hover:text-[#1B364C]/70 transition-colors py-2")
  );

  const cta = createLink(
    "Projectstart →",
    "#projectstart",
    "inline-flex items-center justify-center bg-[#DDF067] text-[#1B364C] font-semibold text-sm px-5 py-3 rounded-none hover:bg-[#cde055] transition-colors whitespace-nowrap"
  );

  mainBar.append(brand, nav, cta);
  header.append(topBar, mainBar);

  return header;
}

/*
 * 4. Eén praktijkkaart in Naturalis-stijl
 */
function createProjectCard(project) {
  const article = createElement(
    "article",
    "group flex flex-col bg-white rounded-sm border border-[#1B364C]/10 overflow-hidden hover:-translate-y-1 hover:shadow-md transition-all duration-300"
  );

  if (project.hoofdfoto && project.hoofdfoto.url) {
    const figure = createElement("figure", "m-0 overflow-hidden bg-[#1B364C]/5 relative");

    const image = createElement(
      "img",
      "block w-full aspect-[16/9] object-cover group-hover:scale-[1.02] transition-transform duration-500"
    );
    image.alt = project.hoofdfoto.alt || "";
    image.loading = "lazy";
    image.decoding = "async";

    image.addEventListener("error", () => {
      figure.remove();
    }, { once: true });

    image.src = project.hoofdfoto.url;
    figure.append(image);

    if (project.hoofdfoto.onderschrift) {
      const caption = createElement(
        "figcaption",
        "px-5 py-2 text-xs text-[#1B364C]/65 bg-[#F4F6F5]/80 border-b border-[#1B364C]/5",
        project.hoofdfoto.onderschrift
      );
      figure.append(caption);
    }

    article.append(figure);
  }

  const body = createElement("div", "flex flex-col flex-1 p-6");

  // Rechthoekige tags (rounded-none) passend bij ambassadeur/landschap
  const badges = createElement("div", "flex flex-wrap gap-2 mb-4");

  const ambLabel = getMatchingAmbassadorLabel(project);
  if (ambLabel) {
    badges.append(
      createElement(
        "span",
        "inline-block bg-[#DDF067] text-[#1B364C] text-xs font-semibold px-2.5 py-1 rounded-none",
        ambLabel
      )
    );
  }

  project.ankers.forEach(anchor => {
    badges.append(
      createElement(
        "span",
        "inline-block bg-[#F4F6F5] text-[#1B364C] border border-[#1B364C]/10 text-xs font-medium px-2.5 py-1 rounded-none",
        anchor
      )
    );
  });

  if (project.projectfase) {
    badges.append(
      createElement(
        "span",
        "inline-block bg-[#1B364C]/5 text-[#1B364C]/80 text-xs font-medium px-2.5 py-1 rounded-none",
        project.projectfase
      )
    );
  }

  const detailUrl = `#detail/${encodeURIComponent(project.id)}`;

  const title = createElement("h2", "text-xl font-bold text-[#1B364C] leading-snug mb-2");
  title.append(
    createLink(project.titel, detailUrl, "hover:underline decoration-[#DDF067] decoration-2 underline-offset-4")
  );

  const metadata = [project.organisatie, project.locatie]
    .filter(Boolean)
    .join(" · ");

  const organisation = createElement(
    "p",
    "text-xs font-medium uppercase tracking-wide text-[#1B364C]/60 mb-3",
    metadata
  );

  const description = createElement(
    "p",
    "text-sm text-[#1B364C]/80 leading-relaxed mb-6 flex-1",
    project.samenvatting
  );

  const linkWrapper = createElement("div", "pt-4 border-t border-[#1B364C]/10 mt-auto");
  const detailLink = createLink(
    "Hoe deden ze dat? →",
    detailUrl,
    "inline-flex items-center text-sm font-semibold text-[#1B364C] hover:translate-x-1 transition-transform"
  );
  detailLink.setAttribute(
    "aria-label",
    `Hoe deden ze dat? Bekijk het project: ${project.titel}`
  );
  linkWrapper.append(detailLink);

  if (badges.childElementCount > 0) body.append(badges);
  body.append(title, organisation, description, linkWrapper);
  article.append(body);

  return article;
}

/*
 * Gelabelde keuzelijst in strakke Naturalis-stijl (rounded-none)
 */
function createSelectFilter({
  key,
  label,
  emptyLabel,
  options,
  onChange
}) {
  const wrapper = createElement("div", "flex flex-col gap-1.5");
  const id = `projects-filter-${key}`;

  const labelElement = createElement(
    "label",
    "text-xs font-semibold uppercase tracking-wide text-[#1B364C]/70",
    label
  );
  labelElement.htmlFor = id;

  const select = document.createElement("select");
  select.id = id;
  select.name = key;
  select.className =
    "w-full h-11 px-3 bg-white border border-[#1B364C]/20 rounded-none text-sm text-[#1B364C] focus:outline-none focus:border-[#1B364C] transition-colors";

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
 * 5. Marineblauwe footer (#1B364C), gelijk aan homepage
 */
function createSiteFooter() {
  const footer = createElement("footer", "w-full bg-[#1B364C] text-white py-14 border-t border-white/10");
  const inner = createElement("div", "max-w-7xl mx-auto px-6 md:px-10 grid grid-cols-1 md:grid-cols-3 gap-10");

  // Kolom 1: Merk
  const col1 = createElement("div");
  const titleWrap = createElement("div", "flex items-center gap-3 mb-4");
  titleWrap.append(
    createElement("span", "w-6 h-[2px] bg-[#DDF067] inline-block")
  );
  const titleText = createElement("span", "text-lg tracking-tight");
  titleText.innerHTML = `<strong class="font-bold">Natuur</strong> <span class="font-light">in je werk</span>`;
  titleWrap.append(titleText);
  col1.append(
    titleWrap,
    createElement(
      "p",
      "text-sm text-white/75 leading-relaxed max-w-xs",
      "Praktijkvoorbeelden, slimme tips en inspiratie om meer groen, water en biodiversiteit op de werkvloer te realiseren."
    )
  );

  // Kolom 2: Navigatie
  const col2 = createElement("div");
  col2.append(createElement("h3", "text-xs font-semibold uppercase tracking-wider text-[#DDF067] mb-4", "Navigatie"));
  const navList = createElement("ul", "space-y-2.5 text-sm text-white/80");
  [
    ["Start", "#home"],
    ["Spiekbriefjes uit de praktijk", "#projects"],
    ["Projectstart", "#projectstart"]
  ].forEach(([label, href]) => {
    const li = createElement("li");
    li.append(createLink(label, href, "hover:text-white transition-colors"));
    navList.append(li);
  });
  col2.append(navList);

  // Kolom 3: CTA
  const col3 = createElement("div");
  col3.append(
    createElement("h3", "text-xs font-semibold uppercase tracking-wider text-[#DDF067] mb-4", "Zelf starten?"),
    createElement("p", "text-sm text-white/75 mb-4", "Ontdek welke ambassadeur en aanpak het beste bij jouw terrein passen."),
    createLink(
      "Projectstart →",
      "#projectstart",
      "inline-flex items-center bg-[#DDF067] text-[#1B364C] font-semibold text-sm px-5 py-2.5 rounded-none hover:bg-[#cde055] transition-colors"
    )
  );

  inner.append(col1, col2, col3);
  footer.append(inner);

  return footer;
}

/*
 * Bouw de complete bibliotheek op.
 */
export function renderProjects() {
  const container = document.getElementById("view-projects");

  if (!container) {
    throw new Error(
      "De projectenbibliotheek kan niet worden opgebouwd: #view-projects ontbreekt."
    );
  }

  const projects = getPublishedProjects();
  const options = getProjectFilterOptions();

  container.className = "w-full min-h-screen flex flex-col bg-[#F4F6F5]";
  container.setAttribute("aria-labelledby", "projects-title");

  /*
   * 1. Header
   */
  const siteHeader = createSiteHeader();

  /*
   * 2. Marineblauwe kopsectie (#1B364C) + Naturalis-titel + filters
   */
  const heroSection = createElement("section", "w-full bg-[#1B364C] text-white pt-14 pb-12");
  const heroInner = createElement("div", "max-w-7xl mx-auto px-6 md:px-10");

  // Naturalis-titel met limoengeel streepje
  const titleRow = createElement("div", "flex items-center gap-4 mb-5");
  const accentLine = createElement("span", "w-8 h-[2px] bg-[#DDF067] shrink-0");
  accentLine.setAttribute("aria-hidden", "true");

  const title = createElement("h1", "text-3xl md:text-5xl tracking-tight text-white m-0");
  title.id = "projects-title";
  title.innerHTML = `<strong class="font-bold">Spiekbriefjes</strong> <span class="font-light">uit de praktijk</span>`;

  titleRow.append(accentLine, title);

  const introduction = createElement(
    "p",
    "text-base md:text-lg text-white/85 leading-relaxed max-w-2xl mb-6",
    "Waarom het wiel opnieuw uitvinden? " +
    "Kijk hoe anderen meer groen, water en beestjes op hun werk " +
    "hebben geregeld — inclusief hun slimme tips."
  );

  heroInner.append(titleRow, introduction);

  // Subtiel rechthoekig infobalkje met linkeraccentlijn in #DDF067
  if (SITE_CONFIG.contentNotice) {
    const notice = createElement(
      "div",
      "border-l-2 border-[#DDF067] bg-white/5 px-4 py-3 text-sm text-white/90 rounded-none max-w-2xl mb-10",
      "Dit zijn de eerste 3 voorbeelden om je op weg te helpen. Binnenkort komen er nog veel meer bij!"
    );
    heroInner.append(notice);
  }

  /*
   * 3. Strakke filterbalk (in #FFFFFF met rounded-none op het marineblauwe vlak)
   */
  const filterBar = createElement(
    "section",
    "bg-white text-[#1B364C] p-6 md:p-8 rounded-none border border-white/10 shadow-sm"
  );
  filterBar.setAttribute("aria-labelledby", "projects-filters-title");

  const filtersTitle = createElement("h2", "sr-only", "Filter praktijkvoorbeelden");
  filtersTitle.id = "projects-filters-title";

  // Hoofdfilter: 8 ambassadeurskaarten uit Projectstart
  const ambassadorWrapper = createElement("div", "mb-6 pb-6 border-b border-[#1B364C]/10");
  ambassadorWrapper.append(
    createElement(
      "p",
      "text-xs font-semibold uppercase tracking-wide text-[#1B364C]/65 mb-3",
      "Filter op Ambassadeur / Landschap"
    )
  );

  const ambassadorButtonsRow = createElement("div", "flex flex-wrap gap-2");
  const ambassadorButtons = [];

  function syncAmbassadorButtons() {
    ambassadorButtons.forEach(({ btn, id }) => {
      const isActive = filterState.ambassador === id;
      btn.className = isActive
        ? "px-3.5 py-2 text-xs md:text-sm font-semibold rounded-none border border-[#1B364C] bg-[#DDF067] text-[#1B364C] transition-colors cursor-pointer"
        : "px-3.5 py-2 text-xs md:text-sm font-medium rounded-none border border-[#1B364C]/20 bg-white text-[#1B364C] hover:border-[#1B364C] hover:bg-[#F4F6F5] transition-colors cursor-pointer";
      btn.setAttribute("aria-pressed", String(isActive));
    });
  }

  /*
   * Resultatengebied (vast gedefinieerd voor aria-controls en updateResults)
   */
  const resultsGrid = createElement("div", "grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8");
  resultsGrid.id = "projects-results";

  const emptyState = createElement(
    "div",
    "bg-white rounded-sm border border-[#1B364C]/10 p-12 text-center max-w-lg mx-auto"
  );
  emptyState.append(
    createElement("h2", "text-xl font-bold text-[#1B364C] mb-2", "Geen projecten gevonden"),
    createElement("p", "text-sm text-[#1B364C]/75 mb-6", "Probeer een andere zoekterm of wis de filters.")
  );

  const resultsCount = createElement("p", "text-sm text-[#1B364C]/80 font-medium");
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

  AMBASSADORS.forEach(amb => {
    const btn = createElement("button", "", amb.label);
    btn.type = "button";
    btn.addEventListener("click", () => {
      filterState.ambassador = amb.id;
      syncAmbassadorButtons();
      updateResults();
    });
    ambassadorButtons.push({ btn, id: amb.id });
    ambassadorButtonsRow.append(btn);
  });

  syncAmbassadorButtons();
  ambassadorWrapper.append(ambassadorButtonsRow);

  // Basisrij: maximaal 3 compacte filters op één nette rij
  const basicFiltersRow = createElement("div", "grid grid-cols-1 md:grid-cols-3 gap-4");

  const searchWrapper = createElement("div", "flex flex-col gap-1.5");
  const searchLabel = createElement(
    "label",
    "text-xs font-semibold uppercase tracking-wide text-[#1B364C]/70",
    "Zoek op trefwoord"
  );
  searchLabel.htmlFor = "projects-filter-search";

  const searchInput = document.createElement("input");
  searchInput.id = "projects-filter-search";
  searchInput.name = "search";
  searchInput.type = "search";
  searchInput.placeholder = "Titel, organisatie, locatie of aanpak";
  searchInput.value = filterState.search;
  searchInput.className =
    "w-full h-11 px-3 bg-white border border-[#1B364C]/20 rounded-none text-sm text-[#1B364C] placeholder:text-[#1B364C]/40 focus:outline-none focus:border-[#1B364C] transition-colors";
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

  basicFiltersRow.append(searchWrapper, omgevingField, faseField);

  // Specialistische filters verborgen achter "+ Meer filters"
  const extraFiltersPanel = createElement(
    "div",
    "grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 mt-4 pt-4 border-t border-[#1B364C]/10"
  );
  extraFiltersPanel.id = "projects-extra-filters";
  extraFiltersPanel.hidden = true;

  const extraDefinitions = [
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
  ];

  extraDefinitions.forEach(definition => {
    const field = createSelectFilter({
      ...definition,
      onChange: updateResults
    });
    field.querySelector("select").setAttribute("aria-controls", resultsGrid.id);
    extraFiltersPanel.append(field);
  });

  // Onderste rij: "+ Meer filters" links, teller + "Filters wissen" rechts op één lijn
  const actionsRow = createElement(
    "div",
    "flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4 mt-5 pt-4 border-t border-[#1B364C]/10"
  );

  const toggleExtraButton = createElement(
    "button",
    "inline-flex items-center self-start px-3.5 py-2 text-xs font-semibold uppercase tracking-wide border border-[#1B364C]/25 rounded-none text-[#1B364C] hover:border-[#1B364C] hover:bg-[#F4F6F5] transition-colors cursor-pointer",
    "+ Meer filters"
  );
  toggleExtraButton.type = "button";
  toggleExtraButton.setAttribute("aria-expanded", "false");
  toggleExtraButton.setAttribute("aria-controls", extraFiltersPanel.id);

  toggleExtraButton.addEventListener("click", () => {
    const isOpen = !extraFiltersPanel.hidden;
    extraFiltersPanel.hidden = isOpen;
    toggleExtraButton.setAttribute("aria-expanded", String(!isOpen));
    toggleExtraButton.textContent = isOpen ? "+ Meer filters" : "− Minder filters";
  });

  function clearFilters() {
    Object.keys(filterState).forEach(key => {
      filterState[key] = "";
    });
    searchInput.value = "";
    filterBar.querySelectorAll("select").forEach(select => {
      select.value = "";
    });
    syncAmbassadorButtons();
    updateResults();
  }

  const rightActions = createElement("div", "flex items-center justify-between sm:justify-end gap-5");
  const resetButton = createElement(
    "button",
    "text-sm font-semibold text-[#1B364C] underline underline-offset-4 decoration-[#1B364C]/30 hover:decoration-[#1B364C] transition-colors cursor-pointer bg-transparent border-0 p-0",
    "Filters wissen"
  );
  resetButton.type = "button";
  resetButton.addEventListener("click", clearFilters);

  rightActions.append(resultsCount, resetButton);
  actionsRow.append(toggleExtraButton, rightActions);

  filterBar.append(
    filtersTitle,
    ambassadorWrapper,
    basicFiltersRow,
    extraFiltersPanel,
    actionsRow
  );

  heroInner.append(filterBar);
  heroSection.append(heroInner);

  /*
   * Extra resetknop bij nul resultaten
   */
  const emptyResetButton = createElement(
    "button",
    "inline-flex items-center justify-center bg-[#DDF067] text-[#1B364C] font-semibold text-sm px-5 py-2.5 rounded-none hover:bg-[#cde055] transition-colors cursor-pointer",
    "Filters wissen"
  );
  emptyResetButton.type = "button";
  emptyResetButton.addEventListener("click", () => {
    clearFilters();
    searchInput.focus();
  });
  emptyState.append(emptyResetButton);

  /*
   * 4. Praktijkkaarten op een rustig lichtgrijs vlak (#F4F6F5)
   */
  const resultsSection = createElement("section", "w-full bg-[#F4F6F5] py-16 md:py-20 flex-1");
  const resultsInner = createElement("div", "max-w-7xl mx-auto px-6 md:px-10");
  resultsInner.append(resultsGrid, emptyState);
  resultsSection.append(resultsInner);

  /*
   * 5. Footer
   */
  const siteFooter = createSiteFooter();

  container.replaceChildren(
    siteHeader,
    heroSection,
    resultsSection,
    siteFooter
  );

  updateResults();
}
