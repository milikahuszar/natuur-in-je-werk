/*
 * NATUUR IN JE WERK — CENTRAAL STARTBESTAND
 *
 * Verwachte bestanden in dezelfde map:
 * - data.js
 * - home.js
 * - projecten.js
 * - projectdetail.js
 * - indienen.js
 *
 * Navigatie:
 * #home
 * #projects
 * #submit
 * #detail/PROJECT-ID
 *
 * Dit bestand verzorgt alleen de interface en navigatie.
 * Het voegt geen server, authenticatie of centrale opslag toe.
 */


/*
 * Dynamisch importeren maakt het mogelijk een zichtbare
 * foutmelding te tonen als een module ontbreekt of niet laadt.
 */
let modules = null;
let navigationVersion = 0;

const VIEW_NAMES = [
  "home",
  "projects",
  "detail",
  "submit",
  "not-found"
];


/*
 * Bepaal de pagina aan de hand van de URL.
 * Ongeldige of onbekende routes krijgen een niet-gevondenpagina.
 */
function readRoute() {
  const hash = window.location.hash.slice(1);

  if (hash === "" || hash === "home") {
    return { view: "home" };
  }

  if (hash === "projects") {
    return { view: "projects" };
  }

  if (hash === "submit") {
    return { view: "submit" };
  }

  const detailMatch = /^detail\/([^/]+)$/.exec(hash);

  if (detailMatch) {
    try {
      const projectId = decodeURIComponent(detailMatch[1]);

      if (projectId.trim() !== "") {
        return {
          view: "detail",
          projectId
        };
      }
    } catch {
      return { view: "not-found" };
    }
  }

  return { view: "not-found" };
}


/*
 * Toon precies één scherm.
 */
function showView(viewName) {
  VIEW_NAMES.forEach(name => {
    const section = document.getElementById(`view-${name}`);

    if (section) {
      section.hidden = name !== viewName;
    }
  });
}


/*
 * Werk de actieve hoofdnavigatie bij.
 * Op projectdetails blijft "Projecten" de actieve rubriek.
 */
function updateNavigation(viewName) {
  const activeSection = viewName === "detail"
    ? "projects"
    : viewName;

  document.querySelectorAll("[data-nav]").forEach(link => {
    if (link.dataset.nav === activeSection) {
      link.setAttribute("aria-current", "page");
    } else {
      link.removeAttribute("aria-current");
    }
  });
}


function clearError() {
  const errorBox = document.getElementById("app-error");

  if (!errorBox) {
    return;
  }

  errorBox.hidden = true;
  errorBox.replaceChildren();
}


/*
 * Een foutmelding wordt als tekst opgebouwd,
 * niet als uitvoerbare HTML.
 */
function showError() {
  const errorBox = document.getElementById("app-error");

  if (!errorBox) {
    return;
  }

  const title = document.createElement("h2");
  title.textContent = "Deze pagina kon niet worden geladen";

  const explanation = document.createElement("p");

  explanation.textContent =
    "Controleer of alle JavaScript-bestanden in de map js staan " +
    "en of de bestandsnamen exact overeenkomen. " +
    "Probeer daarna de pagina opnieuw te laden.";

  const retryButton = document.createElement("button");

  retryButton.type = "button";
  retryButton.className = "button button-outline";
  retryButton.textContent = "Pagina opnieuw laden";

  retryButton.addEventListener("click", () => {
    window.location.reload();
  });

  errorBox.replaceChildren(
    title,
    explanation,
    retryButton
  );

  errorBox.hidden = false;
  errorBox.tabIndex = -1;
  errorBox.focus();
}


/*
 * Schermtitel voor de browsertab.
 */
function pageTitle(route, projectFound) {
  const siteName = modules.data.SITE_CONFIG.name;

  if (route.view === "home") {
    return `${siteName} — Praktijkvoorbeelden voor biodiversiteit`;
  }

  if (route.view === "projects") {
    return `Projectenbibliotheek — ${siteName}`;
  }

  if (route.view === "submit") {
    return `Projectconcept uitwerken — ${siteName}`;
  }

  if (route.view === "detail") {
    if (projectFound) {
      const project = modules.data.getProjectById(route.projectId);

      if (project) {
        return `${project.titel} — ${siteName}`;
      }
    }

    return `Project niet gevonden — ${siteName}`;
  }

  return `Pagina niet gevonden — ${siteName}`;
}


/*
 * Verplaats de focus na een bewuste paginawisseling.
 * Tijdens het eerste laden wordt de focus niet overgenomen.
 */
function focusPage(viewName) {
  const section = document.getElementById(`view-${viewName}`);
  const heading = section?.querySelector("h1");

  if (heading) {
    heading.tabIndex = -1;
    heading.focus({ preventScroll: true });
    return;
  }

  document.getElementById("main-content")?.focus({
    preventScroll: true
  });
}


/*
 * Bouw de gevraagde pagina op.
 */
async function renderRoute({ initial = false } = {}) {
  const version = ++navigationVersion;
  const main = document.getElementById("main-content");

  if (!main || !modules) {
    return;
  }

  main.setAttribute("aria-busy", "true");
  clearError();

  const route = readRoute();

  try {
    let projectFound = true;

    switch (route.view) {
      case "home":
        modules.home.renderHome();
        break;

      case "projects":
        modules.projects.renderProjects();
        break;

      case "detail":
        projectFound = modules.detail.renderProjectDetail(
          route.projectId
        );
        break;

      case "submit":
        modules.submit.renderSubmit();
        break;

      default:
        break;
    }

    if (version !== navigationVersion) {
      return;
    }

    showView(route.view);
    updateNavigation(route.view);

    document.title = pageTitle(route, projectFound);

    window.scrollTo({
      top: 0,
      behavior: "auto"
    });

    if (!initial) {
      focusPage(route.view);
    }

    const status = document.getElementById("app-status");

    if (status) {
      status.textContent = document.title;
    }
  } catch (error) {
    console.error("Fout bij het opbouwen van de pagina:", error);

    if (version !== navigationVersion) {
      return;
    }

    /*
     * Verberg eventuele onvolledige scherminhoud.
     * De foutmelding staat buiten de afzonderlijke schermen.
     */
    showView(null);
    updateNavigation(null);

    document.title = "Pagina laden mislukt — Natuur in je Werk";

    showError();
  } finally {
    if (version === navigationVersion) {
      main.removeAttribute("aria-busy");
    }
  }
}


/*
 * Controleer of de verwachte HTML aanwezig is.
 */
function validatePageStructure() {
  const requiredIds = [
    "main-content",
    "app-error",
    "app-status",
    ...VIEW_NAMES.map(name => `view-${name}`)
  ];

  const missingIds = requiredIds.filter(id => {
    return !document.getElementById(id);
  });

  if (missingIds.length > 0) {
    throw new Error(
      "De volgende onderdelen ontbreken in index.html: " +
      missingIds.join(", ")
    );
  }
}


/*
 * Laad alle modules en start de website.
 */
async function startApp() {
  const main = document.getElementById("main-content");

  if (main) {
    main.setAttribute("aria-busy", "true");
  }

  try {
    validatePageStructure();

    const [
      data,
      home,
      projects,
      detail,
      submit
    ] = await Promise.all([
      import("./data.js"),
      import("./home.js"),
      import("./projecten.js"),
      import("./projectdetail.js"),
      import("./indienen.js")
    ]);

    modules = {
      data,
      home,
      projects,
      detail,
      submit
    };

    window.addEventListener("hashchange", () => {
      void renderRoute();
    });

    await renderRoute({ initial: true });
  } catch (error) {
    console.error("De website kon niet worden gestart:", error);

    showView(null);
    updateNavigation(null);

    document.title = "Website laden mislukt — Natuur in je Werk";

    showError();
  } finally {
    if (main) {
      main.removeAttribute("aria-busy");
    }
  }
}


void startApp();
