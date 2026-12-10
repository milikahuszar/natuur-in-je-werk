/*
 * NATUUR IN JE WERK — PROJECTCONCEPT
 *
 * Gebruikt:
 * - ./data.js
 * - De gedeelde vormgeving uit css/style.css
 *
 * Wordt straks gestart vanuit app.js:
 *
 * renderSubmit()
 *
 * Dit bestand:
 * - bouwt een formulier met drie blokken;
 * - bewaart concepten lokaal in deze browser;
 * - kan concepten exporteren als JSON;
 * - kan een opgeslagen concept opnieuw openen;
 * - verstuurt en publiceert niets;
 * - verwerkt geen bestanden of privécontactgegevens.
 *
 * Geen authenticatie of beveiligde beheeromgeving.
 */

import {
  PRAKTIJKANKERS,
  OMGEVINGSTYPEN,
  ORGANISATIETYPEN
} from "./data.js";


const STORAGE_KEY = "natuur_concepten_v3";

const MAX_DRAFTS = 30;
const MAX_TEXT_LENGTH = 10000;

let activeDraftId = null;


/*
 * De velddefinities bepalen het formulier en de toegestane opslag.
 */
const FORM_STEPS = [
  {
    title: "Projectstart en inspiratie",

    description:
      "Beschrijf het project en de situatie. " +
      "Alleen de projecttitel is verplicht voor een lokaal concept.",

    fields: [
      {
        key: "titel",
        label: "Projecttitel",
        type: "text",
        required: true,
        maxLength: 250
      },
      {
        key: "organisatie",
        label: "Organisatienaam of initiatief",
        type: "text",
        maxLength: 250
      },
      {
        key: "typeOrganisatie",
        label: "Type organisatie of initiatief",
        type: "select",
        options: ORGANISATIETYPEN
      },
      {
        key: "locatie",
        label: "Locatie",
        type: "text",
        placeholder: "Plaats of regio",
        maxLength: 250
      },
      {
        key: "ankers",
        label: "Ecologische praktijkankers",
        type: "checkboxes",
        options: PRAKTIJKANKERS,
        help: "Je kunt meerdere praktijkankers kiezen."
      },
      {
        key: "omgevingen",
        label: "Omgevingstypen",
        type: "checkboxes",
        options: OMGEVINGSTYPEN,
        help: "Je kunt meerdere omgevingstypen kiezen."
      },
      {
        key: "thema",
        label: "Thema",
        type: "text",
        maxLength: 250
      },
      {
        key: "trots",
        label: "Waar is het projectteam het meest trots op?",
        type: "textarea"
      },
      {
        key: "samenvatting",
        label: "Korte samenvatting",
        type: "textarea"
      },
      {
        key: "aanleiding",
        label: "Aanleiding of probleem",
        type: "textarea"
      }
    ]
  },

  {
    title: "Haalbaarheid en uitvoering",

    description:
      "Beschrijf wat nodig was, wat anderen kunnen overnemen " +
      "en welke randvoorwaarden gelden.",

    fields: [
      {
        key: "projectfase",
        label: "Projectfase",
        type: "select",
        options: [
          "idee",
          "in voorbereiding",
          "in uitvoering",
          "afgerond",
          "doorlopend"
        ]
      },
      {
        key: "startdrempelEnSchaal",
        label: "Startdrempel en schaal",
        type: "text",
        help:
          "Beschrijf de omvang en wat nodig is om te beginnen.",
        maxLength: 500
      },
      {
        key: "doorlooptijd",
        label: "Doorlooptijd",
        type: "text",
        maxLength: 250
      },
      {
        key: "budgetcategorie",
        label: "Budgetcategorie of kostenindicatie",
        type: "text",
        maxLength: 250
      },
      {
        key: "regelsSubsidieOfKader",
        label: "Regels, subsidie of kader",
        type: "textarea"
      },
      {
        key: "aanpak",
        label: "Aanpak van het project",
        type: "textarea"
      },
      {
        key: "benodigdeKennisMaterialenEnPartners",
        label: "Benodigde kennis, materialen en partners",
        type: "textarea"
      },
      {
        key: "geschikteSituatie",
        label: "Voor welke situatie is dit geschikt?",
        type: "textarea"
      },
      {
        key: "randvoorwaarden",
        label: "Randvoorwaarden",
        type: "textarea"
      },
      {
        key: "stap1",
        label: "Actiestap 1: start",
        type: "textarea"
      },
      {
        key: "stap2",
        label: "Actiestap 2: uitvoering",
        type: "textarea"
      },
      {
        key: "stap3",
        label: "Actiestap 3: borging",
        type: "textarea"
      }
    ]
  },

  {
    title: "Resultaten, lessen en afronding",

    description:
      "Houd doelen en daadwerkelijk waargenomen resultaten uit elkaar. " +
      "Laat velden leeg als de informatie nog niet bekend is.",

    fields: [
      {
        key: "beoogdeResultaten",
        label: "Beoogde resultaten",
        type: "textarea",
        help: "Wat wil of wilde het project bereiken?"
      },
      {
        key: "gemetenResultaten",
        label: "Waargenomen of gemeten resultaten",
        type: "textarea",
        help:
          "Wat is daadwerkelijk waargenomen of gemeten? " +
          "Maak duidelijk of het om een observatie of meting gaat."
      },
      {
        key: "onderbouwingOfMeetmethode",
        label: "Onderbouwing en meetmethode",
        type: "textarea",
        help:
          "Hoe zijn de resultaten vastgesteld? " +
          "Vermeld eventuele beperkingen."
      },
      {
        key: "watWerkteGoed",
        label: "Wat werkte goed?",
        type: "textarea"
      },
      {
        key: "watWerkteNietOfAnders",
        label: "Wat werkte niet of zou je anders doen?",
        type: "textarea"
      },
      {
        key: "projectwebsite",
        label: "Openbare projectwebsite of bron",
        type: "url",
        placeholder: "https://",
        maxLength: 2000,
        help:
          "Gebruik alleen een openbaar webadres, " +
          "geen besloten deel- of inloglink."
      }
    ]
  }
];


const ALL_FIELDS = FORM_STEPS.flatMap(step => step.fields);


/*
 * Veilige tekstopbouw: ingevoerde tekst wordt niet als HTML uitgevoerd.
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


function createButton(text, className = "button button-outline") {
  const button = createElement("button", className, text);
  button.type = "button";

  return button;
}


function createEmptyValues() {
  const values = {};

  ALL_FIELDS.forEach(field => {
    values[field.key] = field.type === "checkboxes" ? [] : "";
  });

  return values;
}


/*
 * Alleen bekende velden overnemen.
 * Beschadigde of onverwachte opslag wordt niet rechtstreeks gebruikt.
 */
function normalizeValues(input) {
  const values = createEmptyValues();

  if (!input || typeof input !== "object") {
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
      values[field.key] = field.options.includes(text) ? text : "";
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
    throw new Error("De opgeslagen concepten hebben een onjuist formaat.");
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
        typeof item.updatedAt === "string" ? item.updatedAt : "",
      values: normalizeValues(item.values)
    }));
}


function writeDrafts(drafts) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(drafts));
}


function newId() {
  return globalThis.crypto?.randomUUID?.() ||
    `concept-${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}


function downloadJson(value, filename) {
  const blob = new Blob(
    [JSON.stringify(value, null, 2)],
    { type: "application/json;charset=utf-8" }
  );

  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");

  link.href = url;
  link.download = filename;

  document.body.append(link);
  link.click();
  link.remove();

  setTimeout(() => URL.revokeObjectURL(url), 1000);
}


/*
 * Een export is een concept, geen publicatieopdracht.
 */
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


/*
 * Publieke functie voor app.js.
 *
 * Eenmaal opgebouwd blijft het formulier staan,
 * zodat navigeren naar een ander scherm de invoer niet wist.
 */
export function renderSubmit() {
  const container = document.getElementById("view-submit");

  if (!container) {
    throw new Error(
      "Het formulier kan niet worden opgebouwd: #view-submit ontbreekt."
    );
  }

  if (container.dataset.initialized === "true") {
    return;
  }

  let currentStep = 0;
  let dirty = false;

  const controls = new Map();

  const header = createElement("header", "page-header");
  const title = createElement("h1", "", "Werk jouw project uit");

  title.id = "submit-title";

  header.append(
    title,
    createElement(
      "p",
      "",
      "Beschrijf je project in drie blokken. " +
      "Je kunt tussendoor opslaan en later verdergaan."
    )
  );

  container.setAttribute("aria-labelledby", title.id);

  const notice = createElement("aside", "notice");

  notice.append(
    createElement(
      "h2",
      "",
      "Dit is een lokaal concept, nog geen inzending"
    ),
    createElement(
      "p",
      "",
      "Opslaan bewaart je concept alleen in deze browser. " +
      "Het wordt niet verzonden of gepubliceerd. " +
      "Wissen van browsergegevens kan je concepten verwijderen. " +
      "Exporteer een eigen kopie en vul geen persoonsgegevens " +
      "of vertrouwelijke informatie in."
    ),
    createElement(
      "p",
      "",
      "Foto-uploads, privécontactgegevens, publicatietoestemming " +
      "en verzending naar de redactie zijn nog niet aangesloten."
    )
  );

  const form = createElement("form", "project-form");
  form.noValidate = true;

  const progressWrapper = createElement("div", "form-progress");
  const progressLabel = createElement("p", "form-progress-label");
  const progress = document.createElement("progress");

  progress.max = FORM_STEPS.length;
  progress.setAttribute("aria-label", "Voortgang van het formulier");

  progressWrapper.append(progressLabel, progress);

  const panels = FORM_STEPS.map((step, index) => {
    const panel = createElement("fieldset", "form-section");

    const legend = createElement("legend", "", step.title);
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

      /*
       * Meerdere keuzes: een eigen fieldset met legend.
       */
      if (field.type === "checkboxes") {
        const group = createElement("fieldset", "form-field");
        group.style.border = "0";
        group.style.padding = "0";
        group.style.minWidth = "0";

        const groupLegend = createElement(
          "legend",
          "field-label",
          field.label
        );

        groupLegend.style.fontFamily = "var(--font-body)";
        groupLegend.style.fontSize = "0.9rem";

        const options = createElement("div", "checkbox-group");
        const inputs = [];

        field.options.forEach((option, optionIndex) => {
          const label = createElement("label", "checkbox-label");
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

        group.append(groupLegend, options);

        if (field.help) {
          const help = createElement("p", "field-help", field.help);
          help.id = `${id}-help`;

          group.append(help);
          group.setAttribute("aria-describedby", help.id);
        }

        controls.set(field.key, inputs);
        panel.append(group);

        return;
      }

      const wrapper = createElement("div", "form-field");
      const label = createElement(
        "label",
        "",
        field.label + (field.required ? " *" : "")
      );

      label.htmlFor = id;

      let input;

      if (field.type === "textarea") {
        input = document.createElement("textarea");
        input.rows = 3;
      } else if (field.type === "select") {
        input = document.createElement("select");
        input.add(new Option("Maak een keuze", ""));

        field.options.forEach(option => {
          input.add(new Option(option, option));
        });
      } else {
        input = document.createElement("input");
        input.type = field.type;
      }

      input.id = id;
      input.name = field.key;

      if (field.required) {
        input.required = true;
      }

      if (field.placeholder) {
        input.placeholder = field.placeholder;
      }

      if ("maxLength" in input) {
        input.maxLength = field.maxLength || MAX_TEXT_LENGTH;
      }

      wrapper.append(label, input);

      if (field.help) {
        const help = createElement("p", "field-help", field.help);
        help.id = `${id}-help`;

        input.setAttribute("aria-describedby", help.id);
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

  function showMessage(text, isError = false) {
    message.textContent = text;
    message.className = isError ? "notice notice-error" : "notice";
    message.hidden = false;
  }

  function getValues() {
    const values = {};

    ALL_FIELDS.forEach(field => {
      const control = controls.get(field.key);

      values[field.key] = Array.isArray(control)
        ? control.filter(input => input.checked).map(input => input.value)
        : control.value.trim();
    });

    return normalizeValues(values);
  }

  function setValues(input) {
    const values = normalizeValues(input);

    ALL_FIELDS.forEach(field => {
      const control = controls.get(field.key);

      if (Array.isArray(control)) {
        control.forEach(checkbox => {
          checkbox.checked = values[field.key].includes(checkbox.value);
        });
      } else {
        control.value = values[field.key];
        control.setCustomValidity("");
      }
    });
  }

  function showStep(index, focus = true) {
    currentStep = Math.max(
      0,
      Math.min(index, FORM_STEPS.length - 1)
    );

    panels.forEach((panel, panelIndex) => {
      panel.hidden = panelIndex !== currentStep;
    });

    progress.value = currentStep + 1;

    progressLabel.textContent =
      `Blok ${currentStep + 1} van ${FORM_STEPS.length}: ` +
      FORM_STEPS[currentStep].title;

    previousButton.hidden = currentStep === 0;
    nextButton.hidden = currentStep === FORM_STEPS.length - 1;

    if (focus) {
      panels[currentStep].querySelector("legend").focus();
    }
  }

  function validateStep(index) {
    const step = FORM_STEPS[index];

    for (const field of step.fields) {
      const control = controls.get(field.key);

      if (Array.isArray(control)) {
        continue;
      }

      control.setCustomValidity("");

      if (field.required && !control.value.trim()) {
        control.setCustomValidity("Vul een projecttitel in.");
      }

      if (field.type === "url" && control.value.trim()) {
        try {
          const url = new URL(control.value.trim());

          if (
            !["http:", "https:"].includes(url.protocol) ||
            url.username ||
            url.password
          ) {
            throw new Error("Ongeldig webadres");
          }
        } catch {
          control.setCustomValidity(
            "Gebruik een volledig openbaar webadres met https:// of http://."
          );
        }
      }

      if (!control.checkValidity()) {
        showStep(index, false);
        control.reportValidity();
        control.focus();

        return false;
      }
    }

    return true;
  }

  function validateAll() {
    for (let index = 0; index < FORM_STEPS.length; index += 1) {
      if (!validateStep(index)) {
        return false;
      }
    }

    return true;
  }

  /*
   * Concept opslaan. Bestaande concepten worden alleen vervangen
   * als je ze bewust via "Openen" hebt geladen.
   */
  function saveCurrentDraft() {
    const titleInput = controls.get("titel");

    titleInput.setCustomValidity("");

    if (!titleInput.value.trim()) {
      showStep(0, false);
      titleInput.setCustomValidity(
        "Geef je concept een projecttitel voordat je het opslaat."
      );
      titleInput.reportValidity();
      titleInput.focus();

      return;
    }

    try {
      const drafts = readDrafts();

      const existingIndex = drafts.findIndex(
        draft => draft.id === activeDraftId
      );

      if (existingIndex < 0 && drafts.length >= MAX_DRAFTS) {
        showMessage(
          `Er zijn al ${MAX_DRAFTS} lokale concepten. ` +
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
      dirty = false;

      showMessage(
        "Je concept is opgeslagen in deze browser. " +
        "Het is niet verzonden of gepubliceerd."
      );

      renderDraftList();
    } catch {
      showMessage(
        "Opslaan is niet gelukt. De browseropslag is niet beschikbaar, " +
        "vol of bevat onleesbare gegevens. Je invoer blijft staan. " +
        "Gebruik ‘Exporteer huidige invoer’ voor een eigen kopie.",
        true
      );
    }
  }

  const actions = createElement("div", "form-actions");
  const navigation = createElement("div", "button-row");

  const previousButton = createButton("Vorige");
  const nextButton = createButton("Volgende", "button button-primary");
  const saveButton = createButton(
    "Concept opslaan",
    "button button-secondary"
  );

  previousButton.addEventListener("click", () => {
    showStep(currentStep - 1);
  });

  nextButton.addEventListener("click", () => {
    if (validateStep(currentStep)) {
      showStep(currentStep + 1);
    }
  });

  saveButton.addEventListener("click", saveCurrentDraft);

  navigation.append(previousButton, nextButton);
  actions.append(navigation, saveButton);

  const extraActions = createElement("div", "button-row");

  const exportButton = createButton("Exporteer huidige invoer");

  exportButton.addEventListener("click", () => {
    if (validateAll()) {
      exportConcept(getValues());

      showMessage(
        "De export is aangemaakt. Bewaar het bestand op je eigen apparaat. " +
        "Er is niets naar de redactie verzonden."
      );
    }
  });

  const newButton = createButton("Nieuw leeg concept");

  newButton.addEventListener("click", () => {
    if (
      dirty &&
      !confirm(
        "Je hebt niet-opgeslagen wijzigingen. " +
        "Toch met een leeg concept beginnen?"
      )
    ) {
      return;
    }

    setValues(createEmptyValues());
    activeDraftId = null;
    dirty = false;
    message.hidden = true;

    showStep(0);
  });

  extraActions.append(exportButton, newButton);

  form.append(
    progressWrapper,
    ...panels,
    message,
    actions,
    extraActions
  );

  form.addEventListener("input", event => {
    dirty = true;

    if (typeof event.target.setCustomValidity === "function") {
      event.target.setCustomValidity("");
    }
  });

  form.addEventListener("change", () => {
    dirty = true;
  });

  form.addEventListener("submit", event => {
    event.preventDefault();

    if (currentStep < FORM_STEPS.length - 1) {
      if (validateStep(currentStep)) {
        showStep(currentStep + 1);
      }
    } else {
      saveCurrentDraft();
    }
  });

  window.addEventListener("beforeunload", event => {
    if (!dirty) {
      return;
    }

    event.preventDefault();
    event.returnValue = "";
  });

  /*
   * Overzicht van opgeslagen lokale concepten.
   */
  const draftPanel = createElement("section", "draft-panel");

  const draftList = createElement("div", "draft-list");

  draftPanel.append(
    createElement("h2", "", "Jouw lokale concepten"),
    createElement(
      "p",
      "text-muted",
      "Deze concepten staan alleen in deze browser. " +
      "Open een concept om verder te werken of exporteer een eigen kopie."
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
          "De opgeslagen concepten kunnen niet worden gelezen. " +
          "Er zijn geen opgeslagen gegevens door deze melding verwijderd."
        )
      );
      return;
    }

    if (drafts.length === 0) {
      draftList.append(
        createElement(
          "p",
          "text-muted",
          "Er zijn nog geen opgeslagen concepten."
        )
      );
      return;
    }

    drafts.forEach(draft => {
      const row = createElement("div", "draft-item");

      const name = createElement(
        "p",
        "draft-item-title",
        draft.values.titel || "Naamloos concept"
      );

      const buttons = createElement("div", "draft-actions");

      const openButton = createButton("Openen", "link-button");

      openButton.addEventListener("click", () => {
        if (
          dirty &&
          !confirm(
            "Je hebt niet-opgeslagen wijzigingen. " +
            "Toch dit opgeslagen concept openen?"
          )
        ) {
          return;
        }

        setValues(draft.values);
        activeDraftId = draft.id;
        dirty = false;
        message.hidden = true;

        showStep(0);
      });

      const exportSavedButton = createButton(
        "Exporteren",
        "link-button"
      );

      exportSavedButton.addEventListener("click", () => {
        exportConcept(draft.values);
      });

      const deleteButton = createButton(
        "Verwijderen",
        "link-button"
      );

      deleteButton.addEventListener("click", () => {
        if (!confirm("Dit opgeslagen lokale concept verwijderen?")) {
          return;
        }

        try {
          writeDrafts(
            readDrafts().filter(item => item.id !== draft.id)
          );

          if (activeDraftId === draft.id) {
            activeDraftId = null;
            dirty = true;
          }

          renderDraftList();

          showMessage(
            "Het opgeslagen concept is verwijderd. " +
            "Eventuele invoer in het formulier is blijven staan."
          );
        } catch {
          showMessage(
            "Het concept kon niet worden verwijderd.",
            true
          );
        }
      });

      buttons.append(openButton, exportSavedButton, deleteButton);
      row.append(name, buttons);
      draftList.append(row);
    });
  }

  /*
   * Oude browsergegevens niet overschrijven.
   * Ze worden niet automatisch overgenomen of gepubliceerd.
   */
  const legacyPanel = createElement("aside", "notice");

  legacyPanel.append(
    createElement("h2", "", "Gegevens uit een eerdere versie"),
    createElement(
      "p",
      "",
      "Heb je eerder lokaal projecten opgeslagen? " +
      "Met deze knop kun je controleren of oude opslag aanwezig is " +
      "en daarvan een reservekopie exporteren."
    )
  );

  const legacyButton = createButton("Exporteer oude browsergegevens");

  legacyButton.addEventListener("click", () => {
    try {
      const oldData = {};

      [
        "natuur_projects",
        "natuur_concepten_v2"
      ].forEach(key => {
        const raw = localStorage.getItem(key);

        if (raw !== null) {
          /*
           * Als een oude waarde geen geldige JSON is,
           * blijft de oorspronkelijke tekst exporteerbaar.
           */
          try {
            oldData[key] = JSON.parse(raw);
          } catch {
            oldData[key] = raw;
          }
        }
      });

      if (Object.keys(oldData).length === 0) {
        showMessage(
          "In deze browser zijn geen gegevens van die eerdere versies gevonden."
        );
        return;
      }

      downloadJson(
        oldData,
        `natuur-oude-browsergegevens-${Date.now()}.json`
      );
    } catch {
      showMessage(
        "De oude browsergegevens konden niet worden gelezen.",
        true
      );
    }
  });

  legacyPanel.append(legacyButton);

  container.replaceChildren(
    header,
    notice,
    form,
    draftPanel,
    legacyPanel
  );

  renderDraftList();
  showStep(0, false);

  container.dataset.initialized = "true";
}
