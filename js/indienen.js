/*
 * NATUUR IN JE WERK — PROJECT INDIENEN
 *
 * - Formulier met drie stappen.
 * - Automatische lokale opslag van projectantwoorden.
 * - Behoud van bestaande opgeslagen concepten.
 * - JSON-export van projectbeschrijvingen.
 * - Contactgegevens en toestemming voor verzending.
 * - Rechtstreekse verzending naar Supabase.
 * - E-mailfallback naar de beheerder.
 *
 * Vereist de eerder aangemaakte Supabase-functie:
 * public.submit_project(p_payload jsonb)
 *
 * Contactgegevens en toestemming worden niet in
 * lokale concepten of projectexports opgeslagen.
 */

import {
  PRAKTIJKANKERS,
  OMGEVINGSTYPEN,
  ORGANISATIETYPEN
} from "./data.js";


/* ==========================================================
   VERBINDING EN OPSLAG
   ========================================================== */

const SUBMISSION_SUPABASE = {
  url: "https://hwbuuzenyokppkkonbsc.supabase.co",
  publishableKey: "sb_publishable_sjRigXpxUQ3CF4-yu1fkoA_Abwns_AN"
};

const ADMIN_EMAIL = "milikahuszar@icloud.com";

const STORAGE_KEY = "natuur_concepten_v3";
const WORKING_KEY = "natuur_project_invoer_v1";

const MAX_DRAFTS = 30;
const MAX_TEXT_LENGTH = 10000;

const PROJECT_PHASES = [
  "in uitvoering",
  "afgerond",
  "doorlopend"
];

const LEGACY_PROJECT_PHASES = [
  "idee",
  "in voorbereiding"
];

let activeDraftId = null;


/* ==========================================================
   FORMULIERSTAPPEN
   De bestaande veldsleutels en keuzelijsten blijven behouden.
   ========================================================== */

const FORM_STEPS = [
  {
    title: "1. Waar gaat het over?",

    description:
      "Vertel kort wie jullie zijn en waar het gebeurde.",

    fields: [
      {
        key: "titel",
        label: "Projecttitel",
        type: "text",
        required: true,
        placeholder:
          "Geef jullie project een pakkende naam " +
          "(bijv. 'Bijenparadijs op het dak')",
        maxLength: 250
      },
      {
        key: "organisatie",
        label: "Organisatienaam of initiatief",
        type: "text",
        placeholder:
          "Hoe heet jullie organisatie of initiatief?",
        maxLength: 250
      },
      {
        key: "typeOrganisatie",
        label: "Type organisatie of initiatief",
        type: "select",
        options: ORGANISATIETYPEN,
        help:
          "Kies wat het beste bij jullie past."
      },
      {
        key: "locatie",
        label: "Locatie",
        type: "text",
        placeholder:
          "In welke plaats of regio gebeurde het?",
        maxLength: 250
      },
      {
        key: "projectfase",
        label: "Projectfase",
        type: "select",
        options: PROJECT_PHASES,
        help:
          "Zijn jullie bezig, al klaar of gaat het werk steeds door? " +
          "Kies wat nu het beste past."
      },
      {
        key: "thema",
        label: "Thema",
        type: "text",
        placeholder:
          "Bijvoorbeeld vergroening, water of natuurinclusief bouwen",
        maxLength: 250
      },
      {
        key: "samenvatting",
        label:
          "Vertel in gewone mensentaal: wat hebben jullie gedaan?",
        type: "textarea",
        placeholder:
          "Leg het uit alsof je het aan de buurvrouw vertelt..."
      },
      {
        key: "aanleiding",
        label:
          "Hoe zag het er eerst uit (en waarom moest dat anders)?",
        type: "textarea",
        placeholder:
          "Bijv. 'Een saaie grijze parkeerplaats waar niemand blij van werd'"
      },
      {
        key: "omgevingen",
        label: "Omgevingstypen",
        type: "checkboxes",
        options: OMGEVINGSTYPEN,
        help:
          "Waar gebeurde het? Vink gerust meer dan één plek aan."
      }
    ]
  },

  {
    title: "2. Hoe hebben jullie het geflikt?",

    description:
      "De slimme trucs, de kosten en hoe jullie het voor elkaar kregen.",

    fields: [
      {
        key: "ankers",
        label: "Ecologische praktijkankers",
        type: "checkboxes",
        options: PRAKTIJKANKERS,
        help:
          "Welke natuur-trucs passen bij jullie project? " +
          "Je mag er meer dan één kiezen."
      },
      {
        key: "aanpak",
        label:
          "Wat hebben jullie precies veranderd voor de natuur?",
        type: "textarea",
        placeholder:
          "Tegels eruit, bloemen erin? Een groene oever gemaakt? " +
          "Vertel wat jullie hebben aangepakt en voor wie."
      },
      {
        key: "startdrempelEnSchaal",
        label:
          "Hoe groot was het en hoeveel werk kostte het?",
        type: "text",
        placeholder:
          "Bijv. 'Een strook van 20 meter, met zes collega's in één middag'",
        help:
          "Klein hoekje of heel terrein? " +
          "Vertel ook hoeveel handen en tijd er nodig waren.",
        maxLength: 500
      },
      {
        key: "doorlooptijd",
        label: "Uitvoeringsperiode of doorlooptijd",
        type: "text",
        placeholder:
          "Bijv. 'Twee zaterdagen' of 'Sinds het voorjaar, steeds een stukje'",
        maxLength: 250
      },
      {
        key: "budgetcategorie",
        label: "Wat kostte het ongeveer?",
        type: "text",
        placeholder:
          "Een grove schatting is helemaal prima, bijv. 'minder dan €500'",
        maxLength: 250
      },
      {
        key: "benodigdeKennisMaterialenEnPartners",
        label:
          "Wie hielpen er mee en welke spullen gebruikten jullie?",
        type: "textarea",
        placeholder:
          "Bijv. collega's, een hovenier, advies van een ecoloog " +
          "en planten van de buurtkweker. Geen privécontactgegevens hier."
      },
      {
        key: "regelsSubsidieOfKader",
        label:
          "Moesten jullie nog langs de gemeente of een potje geld regelen?",
        type: "textarea",
        placeholder:
          "Welke toestemming, regels of subsidie kwamen jullie tegen? " +
          "Was niets nodig? Dat mag je ook opschrijven."
      },
      {
        key: "randvoorwaarden",
        label: "Randvoorwaarden en beheer",
        type: "textarea",
        placeholder:
          "Wat moet geregeld zijn om het te laten slagen? " +
          "Denk aan ruimte, hulp van anderen en iemand die het onderhoud doet."
      },
      {
        key: "stap1",
        label: "Uitvoeringsstap 1: voorbereiding",
        type: "textarea",
        help:
          "Voorbereiding: Wat deden jullie als eerste?",
        placeholder:
          "Waar begon het mee? Een plan tekenen, toestemming vragen " +
          "of samen de plek bekijken?"
      },
      {
        key: "stap2",
        label: "Uitvoeringsstap 2: realisatie",
        type: "textarea",
        help:
          "Aan de slag: Hoe ging het uitvoeren zelf?",
        placeholder:
          "Wie deed wat en hoe pakten jullie het aan?"
      },
      {
        key: "stap3",
        label: "Uitvoeringsstap 3: beheer en vervolg",
        type: "textarea",
        help:
          "Blijvend groen: Wie zorgt dat het mooi blijft?",
        placeholder:
          "Wie geeft water, maait of houdt een oogje in het zeil? " +
          "Wat is al geregeld en wat moet nog?"
      }
    ]
  },

  {
    title: "3. Het resultaat & jullie eerlijke tips",

    description:
      "Waar zijn jullie trots op — en wat ging er stiekem mis?",

    fields: [
      {
        key: "beoogdeResultaten",
        label: "Doelen van het project",
        type: "textarea",
        help:
          "Wat hoopten jullie voor de natuur te bereiken?",
        placeholder:
          "Bijv. meer bloemen voor bijen of een plek waar regenwater kan zakken."
      },
      {
        key: "gemetenResultaten",
        label:
          "Wat zie je nu al gebeuren? " +
          "(Meer bloemen, insecten, blije collega's?)",
        type: "textarea",
        help:
          "Vertel wat je echt hebt gezien of geteld. " +
          "Nog te vroeg om iets te zien? Schrijf dat gerust op.",
        placeholder:
          "Wat is er veranderd? Zet erbij of je het zelf zag " +
          "of met een telling hebt bijgehouden."
      },
      {
        key: "onderbouwingOfMeetmethode",
        label: "Hoe weten jullie dat het werkt?",
        type: "textarea",
        help:
          "Wanneer hebben jullie gekeken of geteld? " +
          "En wat weten jullie nog niet zeker?",
        placeholder:
          "Gewoon goed kijken en tellen telt ook!"
      },
      {
        key: "trots",
        label:
          "Waar scheppen jullie over op bij de koffieautomaat? 🏆",
        type: "textarea",
        placeholder:
          "Dat ene moment waarop jullie dachten: kijk, daar doen we het voor!"
      },
      {
        key: "watWerkteGoed",
        label: "Wat was jullie beste zet?",
        type: "textarea",
        placeholder:
          "Welke keuze, hulp of slimme truc maakte echt verschil?"
      },
      {
        key: "watWerkteNietOfAnders",
        label:
          "De eerlijke biecht: wat ging er mis of doe je volgende keer anders? 😅",
        type: "textarea",
        placeholder:
          "Niet alles hoeft in één keer goed te gaan. " +
          "Juist van jullie omwegen kunnen anderen leren."
      },
      {
        key: "geschikteSituatie",
        label:
          "Gouden tip voor mensen die dit willen nadoen",
        type: "textarea",
        placeholder:
          "Wat moeten anderen vooral doen, laten of vooraf regelen?"
      },
      {
        key: "projectwebsite",
        label: "Openbare projectwebsite of bron",
        type: "url",
        placeholder: "https://",
        maxLength: 2000,
        help:
          "Een openbare link is welkom. " +
          "Laat besloten documenten en inloglinks achterwege."
      }
    ]
  }
];

const ALL_FIELDS = FORM_STEPS.flatMap(step => step.fields);


/* ==========================================================
   HULPFUNCTIES
   ========================================================== */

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

function createButton(
  text,
  className = "button button-outline"
) {
  const button = createElement("button", className, text);
  button.type = "button";
  return button;
}

function createEmptyValues() {
  const values = {};

  ALL_FIELDS.forEach(field => {
    values[field.key] =
      field.type === "checkboxes" ? [] : "";
  });

  return values;
}

function normalizeValues(input) {
  const values = createEmptyValues();

  if (
    !input ||
    typeof input !== "object" ||
    Array.isArray(input)
  ) {
    return values;
  }

  ALL_FIELDS.forEach(field => {
    const value = input[field.key];

    if (field.type === "checkboxes") {
      values[field.key] = Array.isArray(value)
        ? field.options.filter(option => value.includes(option))
        : [];

      return;
    }

    if (typeof value !== "string") {
      return;
    }

    const text = value.slice(
      0,
      field.maxLength || MAX_TEXT_LENGTH
    );

    if (field.type === "select") {
      const isLegacyPhase =
        field.key === "projectfase" &&
        LEGACY_PROJECT_PHASES.includes(text);

      values[field.key] =
        field.options.includes(text) || isLegacyPhase
          ? text
          : "";
    } else {
      values[field.key] = text;
    }
  });

  return values;
}

function readDrafts() {
  const raw = localStorage.getItem(STORAGE_KEY);

  if (!raw) {
    return [];
  }

  const parsed = JSON.parse(raw);

  if (!Array.isArray(parsed)) {
    throw new Error(
      "De opgeslagen concepten hebben een onjuist formaat."
    );
  }

  return parsed
    .filter(item => (
      item &&
      typeof item === "object" &&
      typeof item.id === "string" &&
      item.values &&
      typeof item.values === "object"
    ))
    .slice(0, MAX_DRAFTS)
    .map(item => ({
      id: item.id,
      updatedAt:
        typeof item.updatedAt === "string"
          ? item.updatedAt
          : "",
      values: normalizeValues(item.values)
    }));
}

function writeDrafts(drafts) {
  localStorage.setItem(
    STORAGE_KEY,
    JSON.stringify(drafts)
  );
}

function newId() {
  return globalThis.crypto?.randomUUID?.() ||
    `concept-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function downloadJson(value, filename) {
  const blob = new Blob(
    [JSON.stringify(value, null, 2)],
    {
      type: "application/json;charset=utf-8"
    }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;

  document.body.append(link);
  link.click();
  link.remove();

  setTimeout(
    () => URL.revokeObjectURL(url),
    1000
  );
}

function exportConcept(values) {
  downloadJson(
    {
      schemaVersion: 1,
      status: "Concept — niet verzonden",
      exportedAt: new Date().toISOString(),
      project: normalizeValues(values)
    },
    `natuur-projectconcept-${Date.now()}.json`
  );
}


/* ==========================================================
   PAGINA OPBOUWEN
   ========================================================== */

export function renderSubmit() {
  const container = document.getElementById("view-submit");

  if (!container) {
    throw new Error(
      "Het formulier kan niet worden opgebouwd: " +
      "#view-submit ontbreekt."
    );
  }

  if (container.dataset.initialized === "true") {
    return;
  }

  let currentStep = 0;
  let dirty = false;
  let sending = false;
  let completed = false;
  let autoSaveTimer = null;

  let attemptId = null;
  let attemptFingerprint = "";

  const controls = new Map();

  const header = createElement("header", "page-header");

  const title = createElement(
    "h1",
    "",
    "Deel jouw groene succes! 🌱"
  );

  title.id = "submit-title";

  header.append(
    title,
    createElement(
      "p",
      "",
      "Hebben jullie iets moois gemaakt voor bijen, vogels, bodem of water? " +
      "Vertel in 3 simpele stappen hoe jullie het hebben aangepakt. " +
      "Ook kleine projecten — of dingen die bijna mislukten — zijn goud waard!"
    )
  );

  container.setAttribute(
    "aria-labelledby",
    title.id
  );

  const notice = createElement(
    "aside",
    "notice submit-tip"
  );

  notice.append(
    createElement(
      "p",
      "",
      "💡 Geen haast: je projectantwoorden worden tussendoor automatisch " +
      "opgeslagen in je browser. Klaar? In stap 3 kun je ze naar de redactie sturen."
    )
  );

  const form = createElement("form", "project-form");
  form.noValidate = true;

  const progressWrapper = createElement(
    "div",
    "form-progress"
  );

  const progressLabel = createElement(
    "p",
    "form-progress-label"
  );

  const progress = document.createElement("progress");

  progress.max = FORM_STEPS.length;

  progress.setAttribute(
    "aria-label",
    "Voortgang van de projectbeschrijving"
  );

  progressWrapper.append(
    progressLabel,
    progress
  );

  const panels = FORM_STEPS.map((step, index) => {
    const panel = createElement(
      "fieldset",
      "form-section"
    );

    const legend = createElement(
      "legend",
      "",
      step.title
    );

    legend.tabIndex = -1;

    panel.append(
      legend,
      createElement(
        "p",
        "form-section-description",
        step.description
      )
    );

    step.fields.forEach(field => {
      const id = `concept-${field.key}`;

      if (field.type === "checkboxes") {
        const group = createElement(
          "fieldset",
          "form-field"
        );

        group.style.border = "0";
        group.style.padding = "0";
        group.style.minWidth = "0";

        const groupLegend = createElement(
          "legend",
          "field-label",
          field.label
        );

        groupLegend.style.fontFamily =
          "var(--font-body)";

        groupLegend.style.fontSize = "0.9rem";

        const options = createElement(
          "div",
          "checkbox-group"
        );

        const inputs = [];

        field.options.forEach((option, optionIndex) => {
          const label = createElement(
            "label",
            "checkbox-label"
          );

          const input = document.createElement("input");

          input.type = "checkbox";
          input.id = `${id}-${optionIndex}`;
          input.name = field.key;
          input.value = option;

          label.htmlFor = input.id;

          label.append(
            input,
            createElement("span", "", option)
          );

          inputs.push(input);
          options.append(label);
        });

        group.append(
          groupLegend,
          options
        );

        if (field.help) {
          const help = createElement(
            "p",
            "field-help",
            field.help
          );

          help.id = `${id}-help`;

          group.append(help);

          group.setAttribute(
            "aria-describedby",
            help.id
          );
        }

        controls.set(field.key, inputs);
        panel.append(group);

        return;
      }

      const wrapper = createElement(
        "div",
        "form-field"
      );

      const label = createElement(
        "label",
        "",
        field.label + (field.required ? " *" : "")
      );

      label.htmlFor = id;

      let input;

      if (field.type === "textarea") {
        input = document.createElement("textarea");
        input.rows = 4;
      } else if (field.type === "select") {
        input = document.createElement("select");

        input.add(
          new Option("Maak een keuze", "")
        );

        field.options.forEach(option => {
          input.add(
            new Option(option, option)
          );
        });
      } else {
        input = document.createElement("input");
        input.type = field.type;
      }

      input.id = id;
      input.name = field.key;
      input.required = Boolean(field.required);

      if (field.placeholder) {
        input.placeholder = field.placeholder;
      }

      if ("maxLength" in input) {
        input.maxLength =
          field.maxLength || MAX_TEXT_LENGTH;
      }

      wrapper.append(
        label,
        input
      );

      if (field.help) {
        const help = createElement(
          "p",
          "field-help",
          field.help
        );

        help.id = `${id}-help`;

        input.setAttribute(
          "aria-describedby",
          help.id
        );

        wrapper.append(help);
      }

      controls.set(field.key, input);
      panel.append(wrapper);
    });

    panel.hidden = index !== 0;

    return panel;
  });

  const message = createElement("p", "notice");

  message.hidden = true;
  message.setAttribute("role", "status");
  message.setAttribute("aria-live", "polite");
  message.setAttribute("aria-atomic", "true");

  const storageStatus = createElement(
    "p",
    "field-help"
  );

  storageStatus.setAttribute("role", "status");
  storageStatus.setAttribute("aria-live", "polite");


  /* ========================================================
     INVOER EN MELDINGEN
     ======================================================== */

  function showMessage(text, isError = false) {
    message.textContent = text;

    message.className = isError
      ? "notice notice-error"
      : "notice";

    message.hidden = false;
  }

  function getValues() {
    const values = {};

    ALL_FIELDS.forEach(field => {
      const control = controls.get(field.key);

      values[field.key] = Array.isArray(control)
        ? control
            .filter(input => input.checked)
            .map(input => input.value)
        : control.value.trim();
    });

    return normalizeValues(values);
  }

  function setValues(input) {
    const values = normalizeValues(input);

    const phaseControl = controls.get("projectfase");

    phaseControl
      .querySelectorAll("[data-legacy-phase]")
      .forEach(option => option.remove());

    if (
      LEGACY_PROJECT_PHASES.includes(
        values.projectfase
      )
    ) {
      const legacyOption = new Option(
        `${values.projectfase} — oude conceptwaarde`,
        values.projectfase
      );

      legacyOption.disabled = true;
      legacyOption.dataset.legacyPhase = "true";

      phaseControl.add(legacyOption);
    }

    ALL_FIELDS.forEach(field => {
      const control = controls.get(field.key);

      if (Array.isArray(control)) {
        control.forEach(checkbox => {
          checkbox.checked =
            values[field.key].includes(
              checkbox.value
            );
        });
      } else {
        control.value = values[field.key];
        control.setCustomValidity("");
      }
    });
  }


  /* ========================================================
     AUTOMATISCHE LOKALE OPSLAG
     ======================================================== */

  function saveWorkingCopy() {
    clearTimeout(autoSaveTimer);

    try {
      localStorage.setItem(
        WORKING_KEY,
        JSON.stringify({
          version: 1,
          updatedAt: new Date().toISOString(),
          activeDraftId,
          step: currentStep,
          values: getValues()
        })
      );

      dirty = false;

      storageStatus.className = "field-help";

      storageStatus.textContent =
        "Je projectantwoorden zijn automatisch bewaard in deze browser. " +
        "Contactgegevens en toestemming worden niet lokaal opgeslagen.";

      return true;
    } catch {
      dirty = true;

      storageStatus.className = "field-error";

      storageStatus.textContent =
        "Automatisch bewaren lukt niet. Je invoer blijft nu op het scherm staan. " +
        "Gebruik ‘Exporteer huidige invoer’ voor een eigen kopie.";

      return false;
    }
  }

  function restoreWorkingCopy() {
    try {
      const raw = localStorage.getItem(WORKING_KEY);

      if (!raw) {
        storageStatus.textContent =
          "Je projectantwoorden worden tijdens het typen automatisch bewaard. " +
          "Contactgegevens en toestemming niet.";

        return;
      }

      const saved = JSON.parse(raw);

      if (
        !saved ||
        saved.version !== 1 ||
        !saved.values ||
        typeof saved.values !== "object" ||
        Array.isArray(saved.values)
      ) {
        throw new Error("Onbekend opslagformaat");
      }

      setValues(saved.values);

      activeDraftId =
        typeof saved.activeDraftId === "string"
          ? saved.activeDraftId
          : null;

      currentStep = Number.isInteger(saved.step)
        ? Math.max(
            0,
            Math.min(
              saved.step,
              FORM_STEPS.length - 1
            )
          )
        : 0;

      storageStatus.textContent =
        "Je eerdere projectantwoorden staan weer klaar. " +
        "Contactgegevens en toestemming vul je opnieuw in.";
    } catch {
      storageStatus.className = "field-error";

      storageStatus.textContent =
        "De laatste werkinvoer kon niet worden teruggezet. " +
        "Je opgeslagen concepten kun je hieronder nog openen.";
    }
  }


  /* ========================================================
     STAPPEN EN VALIDATIE
     ======================================================== */

  function showStep(index, focus = true) {
    currentStep = Math.max(
      0,
      Math.min(
        index,
        FORM_STEPS.length - 1
      )
    );

    panels.forEach((panel, panelIndex) => {
      panel.hidden = panelIndex !== currentStep;
    });

    progress.value = currentStep + 1;

    progressLabel.textContent =
      `Blok ${currentStep + 1} van ${FORM_STEPS.length}`;

    previousButton.hidden = currentStep === 0;

    nextButton.hidden =
      currentStep === FORM_STEPS.length - 1;

    if (focus) {
      panels[currentStep]
        .querySelector("legend")
        .focus();
    }
  }

  function validateStep(index, forSubmission = false) {
    for (const field of FORM_STEPS[index].fields) {
      const control = controls.get(field.key);

      if (Array.isArray(control)) {
        continue;
      }

      control.setCustomValidity("");

      if (
        field.required &&
        !control.value.trim()
      ) {
        control.setCustomValidity(
          "Geef jullie project nog even een naam."
        );
      }

      if (
        field.key === "projectfase" &&
        LEGACY_PROJECT_PHASES.includes(
          control.value
        )
      ) {
        control.setCustomValidity(
          "Dit oudere concept heeft nog een oude projectfase. " +
          "Kies de actuele fase voordat je verdergaat. " +
          "Ongewijzigd bewaren en exporteren kan wel."
        );
      }

      if (
        field.type === "url" &&
        control.value.trim()
      ) {
        try {
          const url = new URL(
            control.value.trim()
          );

          if (
            !["http:", "https:"].includes(
              url.protocol
            ) ||
            url.username ||
            url.password
          ) {
            throw new Error("Ongeldig webadres");
          }
        } catch {
          control.setCustomValidity(
            "Gebruik een openbaar webadres dat begint met https:// of http://."
          );
        }
      }

      if (!control.checkValidity()) {
        showStep(index, false);

        control.reportValidity();
        control.focus();

        if (forSubmission) {
          showMessage(
            `Kijk nog even naar ‘${field.label}’. ` +
            control.validationMessage,
            true
          );
        }

        return false;
      }
    }

    return true;
  }

  function validateDraftTitle() {
    const input = controls.get("titel");

    input.setCustomValidity("");

    if (!input.value.trim()) {
      showStep(0, false);

      input.setCustomValidity(
        "Geef je concept een naam. Dan vind je het straks makkelijk terug."
      );

      input.reportValidity();
      input.focus();

      return false;
    }

    return true;
  }

  function saveCurrentDraft() {
    if (!validateDraftTitle()) {
      return;
    }

    try {
      const drafts = readDrafts();

      const existingIndex = drafts.findIndex(
        draft => draft.id === activeDraftId
      );

      if (
        existingIndex < 0 &&
        drafts.length >= MAX_DRAFTS
      ) {
        showMessage(
          `Er staan al ${MAX_DRAFTS} concepten in deze browser. ` +
          "Exporteer en verwijder eerst een oud concept.",
          true
        );

        return;
      }

      const draft = {
        id: activeDraftId || newId(),
        updatedAt: new Date().toISOString(),
        values: getValues()
      };

      if (existingIndex >= 0) {
        drafts[existingIndex] = draft;
      } else {
        drafts.unshift(draft);
      }

      writeDrafts(drafts);

      activeDraftId = draft.id;

      saveWorkingCopy();
      renderDraftList();

      showMessage(
        "Staat genoteerd! Je concept staat in deze browser klaar voor later. " +
        "Het is nog niet verstuurd."
      );
    } catch {
      showMessage(
        "Opslaan is niet gelukt. Je invoer blijft staan. " +
        "Gebruik ‘Exporteer huidige invoer’ voor een eigen kopie.",
        true
      );
    }
  }


  /* ========================================================
     CONTACT- EN VERZENDBLOK
     ======================================================== */

  const sendBlock = createElement(
    "section",
    "submit-send-block"
  );

  const sendHeading = createElement(
    "h2",
    "",
    "Klaar om te delen? Stuur het naar de redactie!"
  );

  sendHeading.id = "submit-send-title";

  sendBlock.setAttribute(
    "aria-labelledby",
    sendHeading.id
  );

  sendBlock.append(
    sendHeading,
    createElement(
      "p",
      "",
      "We kijken je verhaal nog even na voordat het live gaat. " +
      "Laat hieronder je gegevens achter zodat we je kunnen bereiken " +
      "als we een vraag hebben " +
      "(je e-mailadres komt natuurlijk niet openbaar op de site)."
    )
  );

  const contactControls = new Map();

  function addContactField({
    key,
    label,
    type,
    placeholder,
    required,
    autocomplete,
    maxLength
  }) {
    const wrapper = createElement(
      "div",
      "form-field"
    );

    const id = `submit-contact-${key}`;

    const labelElement = createElement(
      "label",
      "",
      label + (required ? " *" : "")
    );

    labelElement.htmlFor = id;

    const input = document.createElement("input");

    input.id = id;
    input.name = key;
    input.type = type;
    input.placeholder = placeholder;
    input.required = required;
    input.autocomplete = autocomplete;
    input.maxLength = maxLength;

    wrapper.append(
      labelElement,
      input
    );

    sendBlock.append(wrapper);
    contactControls.set(key, input);
  }

  addContactField({
    key: "naam",
    label: "Jouw naam",
    type: "text",
    placeholder: "Bijv. Sam de Vries",
    required: true,
    autocomplete: "name",
    maxLength: 250
  });

  addContactField({
    key: "email",
    label: "Jouw e-mailadres",
    type: "email",
    placeholder: "sam@organisatie.nl",
    required: true,
    autocomplete: "email",
    maxLength: 254
  });

  addContactField({
    key: "telefoon",
    label: "Telefoonnummer",
    type: "tel",
    placeholder: "Optioneel: voor een snelle vraag",
    required: false,
    autocomplete: "tel",
    maxLength: 60
  });

  const consentWrapper = createElement(
    "div",
    "form-field"
  );

  const consentLabel = createElement(
    "label",
    "checkbox-label"
  );

  const consentInput = document.createElement("input");

  consentInput.type = "checkbox";
  consentInput.id = "submit-consent";
  consentInput.name = "publicatietoestemming";
  consentInput.required = true;
  consentInput.checked = false;

  consentLabel.htmlFor = consentInput.id;

  consentLabel.append(
    consentInput,
    createElement(
      "span",
      "",
      "Ja, jullie mogen dit project op het platform zetten " +
      "zodat anderen ervan kunnen leren!"
    )
  );

  consentWrapper.append(consentLabel);
  sendBlock.append(consentWrapper);

  sendBlock.append(
    createElement(
      "p",
      "field-help",
      "Je naam en e-mailadres zijn verplicht voor verzenden. " +
      "Je telefoonnummer niet. Contactgegevens staan niet in je lokale " +
      "concept of projectexport. Zet ze ook niet in de openbare projecttekst."
    )
  );

  const sendButton = createButton(
    "Verstuur project naar de beheerder 🚀",
    "button button-primary"
  );


  /* ========================================================
     E-MAILFALLBACK
     ======================================================== */

  const fallbackPanel = createElement(
    "div",
    "submit-fallback"
  );

  fallbackPanel.hidden = true;

  const fallbackText = createElement("p");

  const emailButton = createButton(
    "Open een e-mail aan de beheerder",
    "button button-outline"
  );

  const copyEmailButton = createButton(
    "Kopieer de tekst voor je e-mail",
    "button button-outline"
  );

  const manualEmail = document.createElement("textarea");

  manualEmail.id = "submit-manual-email";
  manualEmail.readOnly = true;
  manualEmail.rows = 12;
  manualEmail.hidden = true;

  manualEmail.setAttribute(
    "aria-label",
    "Tekst om handmatig naar de beheerder te mailen"
  );

  fallbackPanel.append(
    fallbackText,
    emailButton,
    copyEmailButton,
    manualEmail
  );

  sendBlock.append(
    sendButton,
    fallbackPanel
  );

  panels[2].append(sendBlock);

  function getContact() {
    return {
      naam:
        contactControls.get("naam").value.trim(),
      email:
        contactControls.get("email").value.trim(),
      telefoon:
        contactControls.get("telefoon").value.trim()
    };
  }

  function clearContact() {
    contactControls.forEach(input => {
      input.value = "";
      input.setCustomValidity("");
    });

    consentInput.checked = false;
    consentInput.setCustomValidity("");

    fallbackPanel.hidden = true;
    manualEmail.hidden = true;
    manualEmail.value = "";
  }

  function validateSubmission() {
    for (
      let index = 0;
      index < FORM_STEPS.length;
      index++
    ) {
      if (!validateStep(index, true)) {
        return false;
      }
    }

    showStep(2, false);

    const messages = {
      naam:
        "Hoe heet je? Vul je naam nog even in.",
      email:
        "Op welk e-mailadres kan de redactie je bereiken?"
    };

    for (const [key, input] of contactControls) {
      input.setCustomValidity("");

      if (
        input.required &&
        !input.value.trim()
      ) {
        input.setCustomValidity(
          messages[key]
        );
      } else if (key === "email") {
        input.value = input.value.trim();

        if (input.validity.typeMismatch) {
          input.setCustomValidity(
            "Dit e-mailadres lijkt nog niet helemaal te kloppen."
          );
        }
      }

      if (!input.checkValidity()) {
        showMessage(
          input.validationMessage,
          true
        );

        input.reportValidity();
        input.focus();

        return false;
      }
    }

    consentInput.setCustomValidity("");

    if (!consentInput.checked) {
      consentInput.setCustomValidity(
        "Mogen we jullie project na beoordeling delen? " +
        "Vink de toestemming aan als je daarmee akkoord gaat."
      );

      showMessage(
        consentInput.validationMessage,
        true
      );

      consentInput.reportValidity();
      consentInput.focus();

      return false;
    }

    return true;
  }

  function emailText() {
    const project = getValues();
    const contact = getContact();

    const lines = [
      "PROJECTINZENDING — NATUUR IN JE WERK",
      "",

      ...FORM_STEPS.flatMap(step => [
        step.title,
        "",

        ...step.fields.flatMap(field => {
          const value = project[field.key];

          return [
            field.label,

            Array.isArray(value)
              ? value.join(", ") || "Niet ingevuld"
              : value || "Niet ingevuld",

            ""
          ];
        })
      ]),

      "CONTACT — ALLEEN VOOR DE REDACTIE",
      `Naam: ${contact.naam}`,
      `E-mailadres: ${contact.email}`,
      `Telefoonnummer: ${contact.telefoon || "Niet ingevuld"}`,
      "",

      "Toestemming voor publicatie na beoordeling: " +
      (consentInput.checked ? "Ja" : "Nee")
    ];

    return lines.join("\n");
  }

  function showFallback(uncertain = false) {
    fallbackPanel.hidden = false;

    fallbackText.textContent = uncertain
      ? "We konden de ontvangst niet bevestigen. Mogelijk is je inzending " +
        "wel aangekomen. Je invoer blijft staan. Je kunt opnieuw proberen " +
        "of de redactie mailen; vermeld dan dat je al een verzendpoging deed."
      : "Je kunt je verhaal ook via e-mail sturen. " +
        "Klik daarna in je e-mailprogramma zelf op Verzenden.";
  }

  emailButton.addEventListener("click", () => {
    if (!validateSubmission()) {
      return;
    }

    const subject = encodeURIComponent(
      `Projectinzending: ${getValues().titel}`
    );

    const text = emailText();
    const body = encodeURIComponent(text);

    const href =
      `mailto:${ADMIN_EMAIL}` +
      `?subject=${subject}&body=${body}`;

    manualEmail.value = text;
    manualEmail.hidden = false;

    if (href.length <= 1800) {
      window.location.href = href;
    } else {
      window.location.href =
        `mailto:${ADMIN_EMAIL}?subject=${subject}`;
    }

    showMessage(
      "De e-mail staat klaar om zelf te versturen. " +
      "Controleer je e-mailprogramma. Staat het verhaal er niet volledig in? " +
      "Kopieer dan de tekst uit het vak in het verzendblok. " +
      "Deze website kan niet controleren of je de e-mail verstuurt."
    );
  });

  copyEmailButton.addEventListener("click", async () => {
    if (!validateSubmission()) {
      return;
    }

    const text = emailText();

    try {
      await navigator.clipboard.writeText(text);

      showMessage(
        "De e-mailtekst is gekopieerd. Plak hem in een e-mail aan " +
        ADMIN_EMAIL +
        ". Er is met deze kopieerknop niets verstuurd."
      );
    } catch {
      manualEmail.value = text;
      manualEmail.hidden = false;

      manualEmail.focus();
      manualEmail.select();

      showMessage(
        "De tekst staat geselecteerd in het verzendblok. " +
        "Kopieer hem met Ctrl+C of Cmd+C."
      );
    }
  });


  /* ========================================================
     BEVESTIGINGSSCHERM
     ======================================================== */

  const confirmation = createElement(
    "section",
    "submit-confirmation"
  );

  confirmation.hidden = true;
  confirmation.tabIndex = -1;

  const confirmationTitle = createElement(
    "h2",
    "",
    "🎉 Woehoe! Je project is verstuurd naar de beheerder!"
  );

  const confirmationText = createElement("p");

  const confirmationReference = createElement(
    "p",
    "field-help"
  );

  const confirmationBack = createButton(
    "Terug naar mijn ingevulde project",
    "button button-outline"
  );

  confirmationBack.addEventListener("click", () => {
    confirmation.hidden = true;
    form.hidden = false;

    showStep(2);
  });

  confirmation.append(
    confirmationTitle,
    confirmationText,
    confirmationReference,
    confirmationBack
  );


  /* ========================================================
     VERZENDING NAAR SUPABASE
     ======================================================== */

  function setSending(value) {
    sending = value;

    form.setAttribute(
      "aria-busy",
      String(value)
    );

    panels.forEach(panel => {
      panel.disabled = value;
    });

    [
      previousButton,
      nextButton,
      saveButton,
      exportButton,
      newButton
    ].forEach(button => {
      button.disabled = value;
    });

    draftPanel.inert = value;
    legacyPanel.inert = value;

    sendButton.textContent = value
      ? "Even geduld, je verhaal is onderweg…"
      : completed
        ? "Ontvangen door de beheerder"
        : "Verstuur project naar de beheerder 🚀";

    sendButton.disabled = value || completed;
  }

  async function submitProject() {
    if (
      sending ||
      completed ||
      !validateSubmission()
    ) {
      return;
    }

    saveWorkingCopy();

    const project = getValues();
    const contact = getContact();

    const content = {
      project,
      contact,

      toestemming: {
        publicatieNaBeoordeling: true,

        tekst:
          "Ja, jullie mogen dit project op het platform zetten " +
          "zodat anderen ervan kunnen leren!"
      }
    };

    /*
     * Binnen deze paginasessie houdt dezelfde inhoud hetzelfde
     * verzendnummer bij opnieuw proberen.
     */
    const fingerprint = JSON.stringify(content);

    if (fingerprint !== attemptFingerprint) {
      attemptFingerprint = fingerprint;
      attemptId = newId();
    }

    const payload = {
      schemaVersion: 1,
      requestId: attemptId,
      ...content
    };

    const controller = new AbortController();

    const timeout = setTimeout(
      () => controller.abort(),
      20000
    );

    let serverMessage = "";

    setSending(true);
    fallbackPanel.hidden = true;

    try {
      const response = await fetch(
        SUBMISSION_SUPABASE.url +
        "/rest/v1/rpc/submit_project",
        {
          method: "POST",

          headers: {
            "apikey":
              SUBMISSION_SUPABASE.publishableKey,

            "Content-Type":
              "application/json",

            "Accept":
              "application/json"
          },

          body: JSON.stringify({
            p_payload: payload
          }),

          signal: controller.signal
        }
      );

      const result = await response.json();

      if (!response.ok) {
        /*
         * P0001 wordt gebruikt voor de vriendelijke
         * invoermeldingen uit onze ontvangstfunctie.
         */
        if (
          result?.code === "P0001" &&
          typeof result.message === "string"
        ) {
          serverMessage = result.message;
        }

        throw new Error(
          "De server heeft de inzending niet bevestigd."
        );
      }

      if (
        result?.received !== true ||
        typeof result.submissionId !== "string" ||
        !result.submissionId.trim()
      ) {
        throw new Error(
          "Geen geldig ontvangstbewijs."
        );
      }

      completed = true;
      dirty = false;

      confirmationText.textContent =
        `Bedankt ${contact.naam}! Je project staat klaar ` +
        "voor beoordeling door de beheerder. Na goedkeuring " +
        "kan het tussen de spiekbriefjes op het platform komen.";

      confirmationReference.textContent =
        `Ontvangstnummer: ${result.submissionId}`;

      form.hidden = true;
      confirmation.hidden = false;

      confirmation.focus();

      /*
       * Bestaande concepten en de lokale projectbeschrijving
       * blijven bewaard na verzending.
       */
    } catch {
      if (serverMessage) {
        showMessage(
          serverMessage,
          true
        );
      } else {
        showMessage(
          "We konden de ontvangst niet bevestigen. " +
          "Je invoer is blijven staan. Probeer opnieuw " +
          "of gebruik de e-mailmogelijkheid. " +
          "Mogelijk is een eerdere poging wel aangekomen.",
          true
        );

        showFallback(true);
      }
    } finally {
      clearTimeout(timeout);
      setSending(false);
    }
  }

  sendButton.addEventListener(
    "click",
    submitProject
  );


  /* ========================================================
     NAVIGATIE EN CONCEPTACTIES
     ======================================================== */

  const actions = createElement(
    "div",
    "form-actions"
  );

  const navigation = createElement(
    "div",
    "button-row"
  );

  const previousButton = createButton(
    "← Vorige"
  );

  const nextButton = createButton(
    "Volgende →",
    "button button-primary"
  );

  const saveButton = createButton(
    "Concept opslaan",
    "button button-secondary"
  );

  previousButton.addEventListener("click", () => {
    showStep(currentStep - 1);
    saveWorkingCopy();
  });

  nextButton.addEventListener("click", () => {
    if (validateStep(currentStep)) {
      showStep(currentStep + 1);
      saveWorkingCopy();
    }
  });

  saveButton.addEventListener(
    "click",
    saveCurrentDraft
  );

  navigation.append(
    previousButton,
    nextButton
  );

  actions.append(
    navigation,
    saveButton
  );

  const extraActions = createElement(
    "div",
    "button-row"
  );

  const exportButton = createButton(
    "Exporteer huidige invoer"
  );

  exportButton.addEventListener("click", () => {
    exportConcept(getValues());

    showMessage(
      "Je projectexport is aangemaakt. Bewaar hem op je eigen apparaat. " +
      "Contactgegevens zitten niet in dit bestand. Exporteren is geen verzending."
    );
  });

  const newButton = createButton(
    "Nieuw leeg projectconcept"
  );

  newButton.addEventListener("click", () => {
    if (
      !confirm(
        "Met een leeg project beginnen? " +
        "De huidige werkinvoer en contactvelden worden leeggemaakt. " +
        "Bewust opgeslagen concepten blijven behouden. " +
        "Sla je huidige project eerst als concept op als je het wilt bewaren."
      )
    ) {
      return;
    }

    clearTimeout(autoSaveTimer);

    setValues(createEmptyValues());
    clearContact();

    activeDraftId = null;
    completed = false;
    attemptId = null;
    attemptFingerprint = "";

    confirmation.hidden = true;
    form.hidden = false;
    message.hidden = true;

    sendButton.disabled = false;

    sendButton.textContent =
      "Verstuur project naar de beheerder 🚀";

    showStep(0);
    saveWorkingCopy();
  });

  extraActions.append(
    exportButton,
    newButton
  );

  const submissionNote = createElement(
    "p",
    "field-help",
    "Je projectantwoorden blijven in deze browser bewaard. " +
    "Op een gedeeld apparaat kunnen anderen die terugzien. " +
    "Bewaar ook een export: browsergegevens kunnen worden verwijderd. " +
    "Foto-uploads zijn in deze versie niet toegevoegd."
  );

  form.append(
    progressWrapper,
    ...panels,
    message,
    storageStatus,
    actions,
    extraActions,
    submissionNote
  );


  /* ========================================================
     WIJZIGINGEN EN PAGINA VERLATEN
     ======================================================== */

  function handleChange(event) {
    if (sending) {
      return;
    }

    if (
      typeof event.target.setCustomValidity === "function"
    ) {
      event.target.setCustomValidity("");
    }

    message.hidden = true;
    completed = false;

    sendButton.disabled = false;

    sendButton.textContent =
      "Verstuur project naar de beheerder 🚀";

    fallbackPanel.hidden = true;
    manualEmail.hidden = true;
    manualEmail.value = "";

    /*
     * Contactgegevens en toestemming niet
     * naar lokale opslag schrijven.
     */
    if (!controls.has(event.target.name)) {
      return;
    }

    dirty = true;

    storageStatus.textContent =
      "Je projectantwoorden worden bewaard…";

    clearTimeout(autoSaveTimer);

    autoSaveTimer = setTimeout(
      saveWorkingCopy,
      400
    );
  }

  form.addEventListener(
    "input",
    handleChange
  );

  form.addEventListener(
    "change",
    handleChange
  );

  form.addEventListener("submit", event => {
    event.preventDefault();

    if (sending) {
      return;
    }

    if (
      currentStep < FORM_STEPS.length - 1
    ) {
      if (validateStep(currentStep)) {
        showStep(currentStep + 1);
        saveWorkingCopy();
      }
    } else {
      /*
       * Enter slaat als concept op.
       * Werkelijk verzenden gebeurt met de verzendknop.
       */
      saveCurrentDraft();
    }
  });

  window.addEventListener(
    "beforeunload",
    event => {
      if (dirty) {
        saveWorkingCopy();
      }

      const hasUnsentContact =
        !completed &&
        [...contactControls.values()].some(
          input => input.value.trim()
        );

      if (
        !dirty &&
        !sending &&
        !hasUnsentContact
      ) {
        return;
      }

      event.preventDefault();
      event.returnValue = "";
    }
  );

  document.addEventListener(
    "visibilitychange",
    () => {
      if (
        document.visibilityState === "hidden" &&
        dirty
      ) {
        saveWorkingCopy();
      }
    }
  );


  /* ========================================================
     OPGESLAGEN CONCEPTEN
     ======================================================== */

  const draftPanel = createElement(
    "section",
    "draft-panel"
  );

  const draftList = createElement(
    "div",
    "draft-list"
  );

  draftPanel.append(
    createElement(
      "h2",
      "",
      "Jouw opgeslagen projectconcepten"
    ),

    createElement(
      "p",
      "text-muted",
      "Hier staan de concepten die je zelf hebt opgeslagen in deze browser. " +
      "Open er één om verder te werken of exporteer een eigen kopie. " +
      "Deze lijst houdt niet bij of een project al is verstuurd."
    ),

    draftList
  );

  function renderDraftList() {
    draftList.replaceChildren();

    let drafts;

    try {
      drafts = readDrafts();
    } catch {
      draftList.append(
        createElement(
          "p",
          "notice notice-error",
          "Je opgeslagen concepten konden niet worden gelezen. " +
          "Er zijn geen opgeslagen gegevens door deze melding verwijderd."
        )
      );

      return;
    }

    if (!drafts.length) {
      draftList.append(
        createElement(
          "p",
          "text-muted",
          "Nog geen opgeslagen concepten. Je eerste groene verhaal is welkom!"
        )
      );

      return;
    }

    drafts.forEach(draft => {
      const row = createElement(
        "div",
        "draft-item"
      );

      const name = createElement(
        "p",
        "draft-item-title",
        draft.values.titel || "Naamloos projectconcept"
      );

      const buttons = createElement(
        "div",
        "draft-actions"
      );

      const openButton = createButton(
        "Openen",
        "link-button"
      );

      openButton.addEventListener("click", () => {
        if (
          !confirm(
            "Dit concept openen? De huidige werkinvoer en contactvelden " +
            "worden vervangen. Sla je huidige project eerst als concept op " +
            "als je het apart wilt bewaren."
          )
        ) {
          return;
        }

        clearTimeout(autoSaveTimer);

        setValues(draft.values);
        clearContact();

        activeDraftId = draft.id;
        completed = false;
        attemptId = null;
        attemptFingerprint = "";

        sendButton.disabled = false;

        sendButton.textContent =
          "Verstuur project naar de beheerder 🚀";

        form.hidden = false;
        confirmation.hidden = true;
        message.hidden = true;

        showStep(0);
        saveWorkingCopy();

        if (
          LEGACY_PROJECT_PHASES.includes(
            draft.values.projectfase
          )
        ) {
          showMessage(
            "Dit oudere concept heeft de projectfase ‘" +
            draft.values.projectfase +
            "’. Je gegevens zijn behouden. Werk de fase bij zodra het " +
            "project loopt of is afgerond. Bewaren en exporteren kan ook " +
            "zonder die fase te veranderen."
          );
        }
      });

      const exportSavedButton = createButton(
        "Exporteren",
        "link-button"
      );

      exportSavedButton.addEventListener(
        "click",
        () => {
          exportConcept(draft.values);
        }
      );

      const deleteButton = createButton(
        "Verwijderen",
        "link-button"
      );

      deleteButton.addEventListener("click", () => {
        if (
          !confirm(
            "Dit opgeslagen lokale projectconcept verwijderen?"
          )
        ) {
          return;
        }

        try {
          writeDrafts(
            readDrafts().filter(
              item => item.id !== draft.id
            )
          );

          if (activeDraftId === draft.id) {
            activeDraftId = null;
            saveWorkingCopy();
          }

          renderDraftList();

          showMessage(
            "Het opgeslagen concept is verwijderd. " +
            "De huidige werkinvoer is blijven staan. " +
            "Begin met een leeg project als je die ook wilt wissen."
          );
        } catch {
          showMessage(
            "Dit concept kon niet worden verwijderd. Probeer het nog eens.",
            true
          );
        }
      });

      buttons.append(
        openButton,
        exportSavedButton,
        deleteButton
      );

      row.append(
        name,
        buttons
      );

      draftList.append(row);
    });
  }


  /* ========================================================
     OUDERE BROWSERGEGEVENS EXPORTEREN
     ======================================================== */

  const legacyPanel = createElement(
    "aside",
    "notice"
  );

  legacyPanel.append(
    createElement(
      "h2",
      "",
      "Gegevens uit een eerdere versie"
    ),

    createElement(
      "p",
      "",
      "Heb je hier eerder projecten opgeslagen? " +
      "Met deze knop kun je oude browsergegevens als reservekopie bewaren."
    )
  );

  const legacyButton = createButton(
    "Exporteer oude browsergegevens"
  );

  legacyButton.addEventListener("click", () => {
    try {
      const oldData = {};

      [
        "natuur_projects",
        "natuur_concepten_v2"
      ].forEach(key => {
        const raw = localStorage.getItem(key);

        if (raw !== null) {
          try {
            oldData[key] = JSON.parse(raw);
          } catch {
            oldData[key] = raw;
          }
        }
      });

      if (!Object.keys(oldData).length) {
        showMessage(
          "In deze browser zijn geen gegevens van die eerdere versies gevonden."
        );

        return;
      }

      downloadJson(
        oldData,
        `natuur-oude-browsergegevens-${Date.now()}.json`
      );

      showMessage(
        "Je reservekopie is aangemaakt. De oude opslag is niet veranderd."
      );
    } catch {
      showMessage(
        "De oude browsergegevens konden niet worden gelezen.",
        true
      );
    }
  });

  legacyPanel.append(legacyButton);


  /* ========================================================
     PAGINA PLAATSEN EN EERDERE INVOER TERUGZETTEN
     ======================================================== */

  container.replaceChildren(
    header,
    notice,
    confirmation,
    form,
    draftPanel,
    legacyPanel
  );

  restoreWorkingCopy();
  renderDraftList();
  showStep(currentStep, false);

  container.dataset.initialized = "true";
}
