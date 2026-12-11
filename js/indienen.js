/*
 * NATUUR IN JE WERK — PROJECT INDIENEN
 *
 * Voor het beschrijven van lopende en afgeronde projecten.
 * Dit formulier staat los van de pagina Projectstart.
 *
 * Gebruikt:
 * - ./data.js
 * - De gedeelde vormgeving uit css/style.css
 *
 * Gestart vanuit app.js met:
 * renderSubmit()
 *
 * Deze versie:
 * - bouwt een formulier met drie blokken;
 * - bewaart concepten lokaal in deze browser;
 * - kan concepten exporteren als JSON;
 * - kan opgeslagen lokale concepten opnieuw openen;
 * - verstuurt en publiceert niets;
 * - verwerkt geen bestanden of privécontactgegevens.
 */

import {
  PRAKTIJKANKERS,
  OMGEVINGSTYPEN,
  ORGANISATIETYPEN
} from "./data.js";


/*
 * De bestaande opslagsleutel blijft behouden,
 * zodat eerder opgeslagen concepten beschikbaar blijven.
 */
const STORAGE_KEY = "natuur_concepten_v3";

const MAX_DRAFTS = 30;
const MAX_TEXT_LENGTH = 10000;

const PROJECT_PHASES = [
  "in uitvoering",
  "afgerond",
  "doorlopend"
];

/*
 * Oude fasewaarden blijven leesbaar en exporteerbaar.
 * Ze worden niet aangeboden voor nieuwe projecten.
 */
const LEGACY_PROJECT_PHASES = [
  "idee",
  "in voorbereiding"
];

let activeDraftId = null;


/*
 * De veldsleutels blijven gelijk aan de vorige versie,
 * zodat bestaande conceptgegevens behouden blijven.
 */
const FORM_STEPS = [
  {
    title: "Projectgegevens",

    description:
      "Beschrijf het project dat jullie uitvoeren of hebben afgerond. " +
      "Alleen de projecttitel is verplicht om een lokaal concept op te slaan.",

    fields: [
      {
        key: "titel",
        label: "Projecttitel",
        type: "text",
        required: true,
        placeholder: "Hoe heet jullie project?",
        maxLength: 250
      },
      {
        key: "organisatie",
        label: "Organisatienaam of initiatief",
        type: "text",
        placeholder: "Welke organisatie of welk initiatief voert het project uit?",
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
        key: "projectfase",
        label: "Projectfase",
        type: "select",
        options: PROJECT_PHASES,
        help:
          "Dit formulier is bedoeld voor lopende en afgeronde projecten. " +
          "Kies ‘doorlopend’ als de uitvoering structureel doorgaat."
      },
      {
        key: "thema",
        label: "Thema",
        type: "text",
        placeholder: "Bijvoorbeeld vergroening, water of natuurinclusief bouwen",
        maxLength: 250
      },
      {
        key: "samenvatting",
        label: "Korte samenvatting van het project",
        type: "textarea",
        placeholder:
          "Wat doen jullie of hebben jullie gedaan, en waarom is dit een " +
          "interessant praktijkvoorbeeld?"
      },
      {
        key: "aanleiding",
        label: "Aanleiding en beginsituatie",
        type: "textarea",
        placeholder:
          "Wat was de situatie vóór het project? " +
          "Welke vraag, kans of welk probleem was de aanleiding?"
      },
      {
        key: "omgevingen",
        label: "Omgevingstypen",
        type: "checkboxes",
        options: OMGEVINGSTYPEN,
        help:
          "Selecteer de omgevingen waarin het project wordt of is uitgevoerd. " +
          "Je kunt meerdere opties kiezen."
      }
    ]
  },

  {
    title: "Aanpak en natuurmeerwaarde",

    description:
      "Beschrijf de maatregelen die jullie uitvoeren of hebben uitgevoerd, " +
      "hun bijdrage aan natuur en biodiversiteit en de praktische uitvoering.",

    fields: [
      {
        key: "ankers",
        label: "Ecologische praktijkankers",
        type: "checkboxes",
        options: PRAKTIJKANKERS,
        help:
          "Welke praktijkankers passen bij de maatregelen in jullie project? " +
          "Deze keuzes beschrijven het project; het is geen startoefening. " +
          "Je kunt meerdere opties kiezen."
      },
      {
        key: "aanpak",
        label: "Uitgevoerde of lopende maatregelen en natuurmeerwaarde",
        type: "textarea",
        placeholder:
          "Welke maatregelen nemen jullie of hebben jullie genomen? " +
          "Leg uit hoe deze bijdragen aan bijvoorbeeld bodemleven, water, " +
          "planten, bestuivers of andere dieren."
      },
      {
        key: "startdrempelEnSchaal",
        label: "Omvang en benodigde inzet",
        type: "text",
        help:
          "Beschrijf de schaal van het project en welke inzet " +
          "nodig was of is om het uit te voeren.",
        maxLength: 500
      },
      {
        key: "doorlooptijd",
        label: "Uitvoeringsperiode of doorlooptijd",
        type: "text",
        placeholder: "Bijvoorbeeld: maart–oktober 2025, of sinds 2024 doorlopend",
        maxLength: 250
      },
      {
        key: "budgetcategorie",
        label: "Budgetcategorie of kostenindicatie",
        type: "text",
        placeholder: "Een globale indicatie is voldoende",
        maxLength: 250
      },
      {
        key: "benodigdeKennisMaterialenEnPartners",
        label: "Ingezette kennis, materialen en partners",
        type: "textarea",
        placeholder:
          "Welke deskundigheid, materialen en samenwerkingspartners " +
          "zijn of waren betrokken? Noem geen privécontactgegevens."
      },
      {
        key: "regelsSubsidieOfKader",
        label: "Vergunningen, regels, subsidies of andere kaders",
        type: "textarea",
        placeholder:
          "Welke voorwaarden, toestemmingen of financieringsregelingen " +
          "spelen of speelden een rol?"
      },
      {
        key: "randvoorwaarden",
        label: "Randvoorwaarden en beheer",
        type: "textarea",
        placeholder:
          "Wat is nodig voor een goede uitvoering en blijvend resultaat? " +
          "Denk aan ruimte, draagvlak, onderhoud en beheer."
      },
      {
        key: "stap1",
        label: "Uitvoeringsstap 1: voorbereiding",
        type: "textarea",
        placeholder:
          "Hoe hebben jullie de uitvoering voorbereid? " +
          "Beschrijf wat daadwerkelijk is gedaan."
      },
      {
        key: "stap2",
        label: "Uitvoeringsstap 2: realisatie",
        type: "textarea",
        placeholder:
          "Hoe zijn de maatregelen uitgevoerd, of hoe verloopt " +
          "de uitvoering op dit moment?"
      },
      {
        key: "stap3",
        label: "Uitvoeringsstap 3: beheer en vervolg",
        type: "textarea",
        placeholder:
          "Hoe organiseren jullie beheer, onderhoud en het vervolg? " +
          "Geef aan wat al geregeld is en wat nog moet gebeuren."
      }
    ]
  },

  {
    title: "Resultaten en ervaringen",

    description:
      "Deel wat het project tot nu toe heeft opgeleverd en wat anderen " +
      "ervan kunnen leren. Bij een lopend project zijn definitieve " +
      "resultaten niet nodig. Houd verwachtingen en vastgestelde " +
      "resultaten duidelijk uit elkaar.",

    fields: [
      {
        key: "beoogdeResultaten",
        label: "Doelen van het project",
        type: "textarea",
        help: "Wat wil of wilde het project bereiken?",
        placeholder:
          "Beschrijf de beoogde natuurwinst en eventuele andere doelen."
      },
      {
        key: "gemetenResultaten",
        label: "Resultaten tot nu toe",
        type: "textarea",
        help:
          "Wat is daadwerkelijk waargenomen of gemeten? " +
          "Vermeld het ook als er nog geen resultaten beschikbaar zijn.",
        placeholder:
          "Beschrijf concrete resultaten en maak onderscheid tussen " +
          "een eigen observatie en een meting."
      },
      {
        key: "onderbouwingOfMeetmethode",
        label: "Onderbouwing en meetmethode",
        type: "textarea",
        help:
          "Hoe zijn de resultaten vastgesteld? " +
          "Noem de meetperiode, eventuele bronnen en beperkingen.",
        placeholder:
          "Bijvoorbeeld een telling, monitoring, onderzoek of " +
          "praktijkwaarneming. Nog niet onderzocht? Vermeld dat dan."
      },
      {
        key: "trots",
        label: "Waar zijn jullie het meest trots op?",
        type: "textarea",
        placeholder:
          "Welk onderdeel, welke samenwerking of welk resultaat " +
          "springt er voor jullie uit?"
      },
      {
        key: "watWerkteGoed",
        label: "Wat werkt of werkte goed?",
        type: "textarea",
        placeholder:
          "Welke keuzes of omstandigheden helpen of hielpen " +
          "bij het realiseren van het project?"
      },
      {
        key: "watWerkteNietOfAnders",
        label: "Wat zijn de knelpunten of leerpunten?",
        type: "textarea",
        placeholder:
          "Wat loopt of liep anders dan verwacht? " +
          "Wat zouden jullie een volgende keer anders doen?"
      },
      {
        key: "geschikteSituatie",
        label: "Wat kunnen anderen hiervan overnemen?",
        type: "textarea",
        placeholder:
          "Voor welke andere locaties of organisaties is deze aanpak " +
          "bruikbaar, en waar moeten zij rekening mee houden?"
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
 * Ingevoerde tekst wordt als tekst toegevoegd, niet als HTML.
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
 * Oudere projectfasen blijven bewaard voor bestaande concepten.
 */
function normalizeValues(input) {
  const values = createEmptyValues();

  if (!input || typeof input !== "object" || Array.isArray(input)) {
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
        field.options.includes(text) || isLegacyPhase ? text : "";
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
 * Een export blijft een concept, geen publicatieopdracht.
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
 * Een eenmaal opgebouwd formulier blijft staan,
 * zodat interne navigatie de invoer niet wist.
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
  const title = createElement("h1", "", "Dien jouw project in");

  title.id = "submit-title";

  header.append(
    title,
    createElement(
      "p",
      "",
      "Werk je aan een project dat bijdraagt aan natuur en biodiversiteit, " +
      "of is je project al afgerond? Deel jullie aanpak, ervaringen en " +
      "resultaten als praktijkvoorbeeld voor anderen."
    ),
    createElement(
      "p",
      "text-muted",
      "Beschrijf je project in drie blokken. " +
      "Je kunt tussendoor een lokaal concept opslaan en later verdergaan."
    )
  );

  container.setAttribute("aria-labelledby", title.id);

  const notice = createElement("aside", "notice");

  notice.append(
    createElement(
      "h2",
      "",
      "Verzending is nog niet aangesloten"
    ),
    createElement(
      "p",
      "",
      "Je kunt de projectbeschrijving alvast invullen, lokaal opslaan " +
      "en exporteren. Je project wordt in deze versie nog niet naar " +
      "de redactie verzonden en niet gepubliceerd."
    ),
    createElement(
      "p",
      "",
      "Opgeslagen concepten staan alleen in deze browser. " +
      "Wissen van browsergegevens kan je concepten verwijderen. " +
      "Exporteer daarom een eigen kopie en vul geen persoonsgegevens " +
      "of vertrouwelijke informatie in."
    ),
    createElement(
      "p",
      "",
      "Foto-uploads, privécontactgegevens en publicatietoestemming " +
      "zijn nog niet aangesloten."
    )
  );

  const form = createElement("form", "project-form");
  form.noValidate = true;

  const progressWrapper = createElement("div", "form-progress");
  const progressLabel = createElement("p", "form-progress-label");
  const progress = document.createElement("progress");

  progress.max = FORM_STEPS.length;
  progress.setAttribute(
    "aria-label",
    "Voortgang van de projectbeschrijving"
  );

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
          const help = createElement(
            "p",
            "field-help",
            field.help
          );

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
        input.rows = 4;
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
        const help = createElement(
          "p",
          "field-help",
          field.help
        );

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

    /*
     * Een oude fase niet stilzwijgend verwijderen.
     * De oude waarde is alleen zichtbaar voor dat oude concept.
     */
    phaseControl
      .querySelectorAll("[data-legacy-phase]")
      .forEach(option => option.remove());

    if (LEGACY_PROJECT_PHASES.includes(values.projectfase)) {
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
            values[field.key].includes(checkbox.value);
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
    nextButton.hidden =
      currentStep === FORM_STEPS.length - 1;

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
        control.setCustomValidity(
          "Vul een projecttitel in."
        );
      }

      if (
        field.key === "projectfase" &&
        LEGACY_PROJECT_PHASES.includes(control.value)
      ) {
        control.setCustomValidity(
          "Dit concept heeft nog een oude projectfase. " +
          "Kies de actuele fase als het project inmiddels loopt " +
          "of is afgerond. Je kunt het concept ook lokaal " +
          "blijven bewaren of exporteren zonder de fase te veranderen."
        );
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
            "Gebruik een volledig openbaar webadres " +
            "met https:// of http://."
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

  /*
   * Opslaan en exporteren mogen ook onvolledige concepten bevatten.
   * Alleen een titel is nodig om een concept herkenbaar op te slaan.
   */
  function validateDraftTitle() {
    const titleInput = controls.get("titel");

    titleInput.setCustomValidity("");

    if (!titleInput.value.trim()) {
      showStep(0, false);

      titleInput.setCustomValidity(
        "Geef je concept een projecttitel voordat je het opslaat."
      );

      titleInput.reportValidity();
      titleInput.focus();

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
        "Je projectconcept is opgeslagen in deze browser. " +
        "Het is nog niet ingediend of gepubliceerd."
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

  const nextButton = createButton(
    "Volgende",
    "button button-primary"
  );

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

  saveButton.addEventListener(
    "click",
    saveCurrentDraft
  );

  navigation.append(previousButton, nextButton);
  actions.append(navigation, saveButton);

  const extraActions = createElement("div", "button-row");

  const exportButton = createButton(
    "Exporteer huidige invoer"
  );

  exportButton.addEventListener("click", () => {
    exportConcept(getValues());

    showMessage(
      "De export is aangemaakt. Bewaar het bestand op je eigen apparaat. " +
      "Het kan nog onvolledige gegevens bevatten. " +
      "Er is niets naar de redactie verzonden."
    );
  });

  const newButton = createButton(
    "Nieuw leeg projectconcept"
  );

  newButton.addEventListener("click", () => {
    if (
      dirty &&
      !confirm(
        "Je hebt niet-opgeslagen wijzigingen. " +
        "Toch met een leeg projectconcept beginnen?"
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

  const submissionNote = createElement(
    "p",
    "field-help",
    "Concept opslaan en exporteren zijn nog geen inzending. " +
    "Verzending naar de redactie wordt later aangesloten."
  );

  form.append(
    progressWrapper,
    ...panels,
    message,
    actions,
    extraActions,
    submissionNote
  );

  form.addEventListener("input", event => {
    dirty = true;

    if (
      typeof event.target.setCustomValidity === "function"
    ) {
      event.target.setCustomValidity("");
    }

    message.hidden = true;
  });

  form.addEventListener("change", event => {
    dirty = true;

    if (
      typeof event.target.setCustomValidity === "function"
    ) {
      event.target.setCustomValidity("");
    }

    message.hidden = true;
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
   * Overzicht van opgeslagen lokale projectconcepten.
   */
  const draftPanel = createElement(
    "section",
    "draft-panel"
  );

  const draftList = createElement("div", "draft-list");

  draftPanel.append(
    createElement(
      "h2",
      "",
      "Jouw opgeslagen projectconcepten"
    ),
    createElement(
      "p",
      "text-muted",
      "Deze concepten staan alleen in deze browser en zijn niet ingediend. " +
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
          "Er zijn nog geen opgeslagen projectconcepten."
        )
      );

      return;
    }

    drafts.forEach(draft => {
      const row = createElement("div", "draft-item");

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

        if (
          LEGACY_PROJECT_PHASES.includes(
            draft.values.projectfase
          )
        ) {
          showMessage(
            "Dit oudere concept heeft de projectfase ‘" +
            draft.values.projectfase +
            "’. De bestaande gegevens zijn behouden. " +
            "Dit formulier is nu bedoeld voor lopende en afgeronde " +
            "projecten. Werk de fase bij zodra dat van toepassing is. " +
            "Je kunt het concept ook ongewijzigd bewaren of exporteren."
          );
        }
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
            dirty = true;
          }

          renderDraftList();

          showMessage(
            "Het opgeslagen projectconcept is verwijderd. " +
            "Eventuele invoer in het formulier is blijven staan."
          );
        } catch {
          showMessage(
            "Het projectconcept kon niet worden verwijderd.",
            true
          );
        }
      });

      buttons.append(
        openButton,
        exportSavedButton,
        deleteButton
      );

      row.append(name, buttons);
      draftList.append(row);
    });
  }

  /*
   * Browsergegevens uit eerdere versies blijven exporteerbaar.
   */
  const legacyPanel = createElement("aside", "notice");

  legacyPanel.append(
    createElement(
      "h2",
      "",
      "Gegevens uit een eerdere versie"
    ),
    createElement(
      "p",
      "",
      "Heb je eerder lokaal projecten opgeslagen? " +
      "Met deze knop kun je controleren of oude opslag aanwezig is " +
      "en daarvan een reservekopie exporteren."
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

      showMessage(
        "De reservekopie van oude browsergegevens is aangemaakt. " +
        "De oorspronkelijke opslag is niet gewijzigd."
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
