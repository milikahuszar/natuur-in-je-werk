/*
 * NATUUR IN JE WERK — PROJECTGEGEVENS
 *
 * Deze drie voorbeelden zijn overgenomen uit de eerder
 * aangeleverde index.html.
 *
 * Belangrijk:
 * - De projectteksten zijn niet onafhankelijk geverifieerd.
 * - Ontbrekende gegevens blijven leeg.
 * - Beoogde resultaten, gemeten resultaten en onderbouwing
 *   zijn afzonderlijke velden.
 * - Een uitspraak onder "trots" of "wat werkte goed" wordt
 *   niet automatisch als gemeten resultaat aangemerkt.
 * - Dit bestand bevat uitsluitend openbare projectinformatie.
 * - Zet hier nooit indienersgegevens, interne notities,
 *   wachtwoorden of API-sleutels in.
 *
 * Publiceren gebeurt in deze statische versie door dit bestand
 * bewust aan te passen. Dit is geen beveiligde beheeromgeving.
 */

export const SITE_CONFIG = {
  name: "Natuur in je Werk",

  description:
    "Praktijkvoorbeelden voor biodiversiteit en duurzaamheid " +
    "op en rond de werkvloer.",

  /*
   * Er is nog geen centrale ontvangst of opslag aangesloten.
   * Deze instelling is alleen informatie voor de interface,
   * geen beveiligingsmaatregel.
   */
  submissionsEnabled: false,

  submissionMode: "local-draft",

  contentNotice:
    "Deze bibliotheek bevat drie overgenomen voorbeeldprojecten. " +
    "De projectinformatie is nog niet onafhankelijk gecontroleerd."
};


/*
 * De vier praktijkankers uit de oorspronkelijke website.
 * Er wordt geen externe bron of organisatie aan toegeschreven.
 */
export const PRAKTIJKANKERS = [
  "bodem als vertrekpunt",
  "natuurlijke bouwstenen & materialen",
  "restruimte & groen als leefgebied",
  "water vasthouden in het landschap"
];


export const OMGEVINGSTYPEN = [
  "bedrijventerrein",
  "agrarisch erf",
  "infrastructuur",
  "stedelijke omgeving",
  "natuur/overgangszone"
];


export const ORGANISATIETYPEN = [
  "bedrijf",
  "overheid",
  "onderwijs en onderzoek",
  "maatschappelijke organisaties",
  "bewonersinitiatief",
  "anders"
];


/*
 * Projectstructuur
 *
 * ankers en omgevingen:
 *   Lijsten, zodat een project meerdere keuzes kan bevatten.
 *
 * hoofdfoto:
 *   null, of:
 *   {
 *     url: "./images/bestandsnaam.jpg",
 *     alt: "Beschrijving van de afbeelding",
 *     onderschrift: "Bijschrift bij deze specifieke foto"
 *   }
 *
 * beeldmateriaal:
 *   Lijst van afbeeldingen met dezelfde structuur als hoofdfoto.
 *   Elk onderschrift staat direct bij de bijbehorende afbeelding.
 *
 * bronnen:
 *   Lijst van:
 *   {
 *     titel: "Naam van de bron",
 *     url: "https://..."
 *   }
 *
 * Datums:
 *   Een bekende datum als "JJJJ-MM-DD", anders een lege tekst.
 *
 * publicatiestatus:
 *   "Gepubliceerd" bepaalt welke records deze interface toont.
 *   Dit biedt geen privacybescherming: alles in dit bestand
 *   is onderdeel van de openbare website.
 */
const PROJECT_DATA = [
  {
    id: "biobuddy",

    titel:
      "BioBuddy: biodiversiteit monitoren op projectlocaties",

    organisatie: "Heijmans",

    typeOrganisatie: "bedrijf",

    locatie:
      "Nederland (o.a. Soesterberg en TU Eindhoven)",

    ankers: [
      "restruimte & groen als leefgebied"
    ],

    omgevingen: [
      "infrastructuur"
    ],

    thema: "biodiversiteit op eigen terrein",

    trots:
      "Automatische monitoring maakt vogelsoorten en " +
      "leefgebiedontwikkeling direct inzichtelijk voor projectteams.",

    samenvatting:
      "BioBuddy is een meetbox waarmee Heijmans biodiversiteit " +
      "op projectlocaties volgt met sensoren en AI-analyse.",

    projectfase: "in uitvoering",

    startdrempelEnSchaal: "middelgroot",

    doorlooptijd: "",

    budgetcategorie: "",

    regelsSubsidieOfKader: "",

    aanleiding:
      "Noodzaak om natuurontwikkeling op bouw- en infraprojecten " +
      "over langere tijd objectief en geautomatiseerd te volgen.",

    aanpak: [
      "1. Plaatsen van meetboxen met akoestische en optische sensoren.",
      "2. Continue automatische dataverzameling naar centrale opslag.",
      "3. AI-herkenning van soorten (startend met vogelgeluiden via BirdBuddy).",
      "4. Terugkoppeling naar projectleiders en ecologen."
    ].join("\n"),

    benodigdeKennisMaterialenEnPartners:
      "Ecologische vakkennis, sensorhardware, cloud-database " +
      "en getrainde AI-herkenningsmodellen.",

    geschikteSituatie:
      "Bouw- en infraprojecten waar langdurige effecten van " +
      "inrichting en beheer gevolgd moeten worden.",

    randvoorwaarden:
      "Vooraf bepalen welke soortgroepen relevant zijn en " +
      "wie de data vertaalt naar maatregelen.",

    actiestappen: [
      "Kies 1 projectlocatie en formuleer een gerichte monitoringvraag.",

      "Toets met een ecoloog welke sensoren en soortgroepen geschikt zijn.",

      "Spreek af op welke beslismomenten de meetdata besproken worden."
    ],

    beoogdeResultaten: "",

    gemetenResultaten: "",

    onderbouwingOfMeetmethode: "",

    watWerkteGoed:
      "Vogelherkenning op basis van geluid werkt betrouwbaar " +
      "en levert doorlopend inzicht.",

    watWerkteNietOfAnders:
      "Dataverzameling leidt niet vanzelf tot actie; " +
      "borging in projectoverleggen is cruciaal.",

    hoofdfoto: {
      url: "./images/biobuddy.jpg",
      alt: "Meetopstelling met zonnepaneel naast een hoge kast in een grasberm.",
      onderschrift: ""
    },
    beeldmateriaal: [],

    projectwebsite: "",

    bronnen: [],

    laatstInhoudelijkBijgewerkt: "",

    publicatiestatus: "Gepubliceerd",

    uitgelicht: true,

    inhoudscontrole: "Nog niet onafhankelijk gecontroleerd"
  },

  {
    id: "groene-daken",

    titel:
      "Het verbeteren van biodiversiteit op groene daken",

    organisatie:
      "Naturalis Biodiversity Center & Universal Greenfields",

    typeOrganisatie: "onderwijs en onderzoek",

    locatie: "Nederland",

    ankers: [
      "bodem als vertrekpunt"
    ],

    omgevingen: [
      "stedelijke omgeving"
    ],

    thema: "biodiversiteit op eigen terrein",

    trots:
      "Toevoeging van minerale wol leidde in proefopstellingen " +
      "tot significant meer bloemen, zaden en plantensoorten.",

    samenvatting:
      "Onderzoek naar hoe waterbergende lagen en voedingsstoffen " +
      "sedumdaken aantrekkelijker maken voor bestuivers.",

    projectfase: "afgerond",

    startdrempelEnSchaal: "middelgroot",

    doorlooptijd: "",

    budgetcategorie: "",

    regelsSubsidieOfKader: "",

    aanleiding:
      "Standaard sedumdaken bloeien kort; onderzoekers zochten " +
      "naar manieren om de bloeiperiode en diversiteit te verruimen.",

    aanpak: [
      "1. Aanleg van experimentele groendakmodellen op grondniveau.",
      "2. Toevoegen van minerale wol (waterretentie) en compost (voeding).",
      "3. Tellen van bloemen, zaden en soortenrijkdom over het seizoen."
    ].join("\n"),

    benodigdeKennisMaterialenEnPartners:
      "Botanische ecologie, kennis van substraat en dakdraagkracht.",

    geschikteSituatie:
      "Ontwerp van nieuwe of renovatie van bestaande sedumdaken.",

    randvoorwaarden:
      "Draagkracht van het dak moet geschikt zijn voor extra substraatgewicht.",

    actiestappen: [
      "Onderzoek de dakconstructie en het draagvermogen van het gebouw.",

      "Kies samen met een groendakleverancier voor een substraat " +
      "met waterbergende component.",

      "Zaai een inheems kruidenmengsel in dat de bloeiboog verlengt."
    ],

    beoogdeResultaten: "",

    gemetenResultaten: "",

    onderbouwingOfMeetmethode: "",

    watWerkteGoed:
      "Minerale wol als waterbergende onderlaag versterkte " +
      "de bloei en vestiging aanzienlijk.",

    watWerkteNietOfAnders:
      "Compost toevoegen had in deze proef geen meetbaar " +
      "effect op de indicatoren.",

    hoofdfoto: {
      url: "./images/groene-daken.jpg",
      alt: "",
      onderschrift: ""
    },
    
    beeldmateriaal: [],

    projectwebsite: "",

    bronnen: [],

    laatstInhoudelijkBijgewerkt: "",

    publicatiestatus: "Gepubliceerd",

    uitgelicht: true,

    inhoudscontrole: "Nog niet onafhankelijk gecontroleerd"
  },

  {
    id: "arise",

    titel:
      "ARISE: Soortenherkenning en monitoringinfrastructuur",

    organisatie:
      "Naturalis, UvA, UTwente, Westerdijk Instituut",

    typeOrganisatie: "onderwijs en onderzoek",

    locatie: "Nederland",

    ankers: [
      "restruimte & groen als leefgebied"
    ],

    omgevingen: [
      "natuur/overgangszone"
    ],

    thema: "medewerkers en bewustwording",

    trots:
      "Een nationale infrastructuur met tienduizenden " +
      "referentiemonsters voor snelle soortidentificatie.",

    samenvatting:
      "Combinatie van DNA-barcoding, beeldherkenning en " +
      "geluidsmodellen om alle Nederlandse soorten traceerbaar te maken.",

    projectfase: "in uitvoering",

    startdrempelEnSchaal: "langjarig & complex",

    doorlooptijd: "",

    budgetcategorie: "",

    regelsSubsidieOfKader: "",

    aanleiding:
      "Handmatige soortdeterminatie kost veel specialistische tijd; " +
      "behoefte aan schaalbare monitoring.",

    aanpak: [
      "1. Opbouwen van een DNA-referentiebibliotheek met experts.",
      "2. Ontwikkelen van open access tools (zoals ADA en dnabarcoder).",
      "3. Koppelen van veldwaarnemingen aan data-infrastructuur."
    ].join("\n"),

    benodigdeKennisMaterialenEnPartners:
      "Moleculaire biologie, bio-informatica en AI.",

    geschikteSituatie:
      "Onderzoeks- en monitoringprogramma's door overheden, " +
      "ecologen en terreinbeheerders.",

    randvoorwaarden:
      "Controleer vooraf of de gezochte soortgroep al gedekt " +
      "is in de referentielijst.",

    actiestappen: [
      "Bekijk de Target List om te zien welke soorten gedekt zijn.",

      "Kies de juiste tool (DNA, geluid of beeld) voor jouw vraag.",

      "Bespreek bij complexe monitoring vooraf de protocollen " +
      "met het ARISE-team."
    ],

    beoogdeResultaten: "",

    gemetenResultaten: "",

    onderbouwingOfMeetmethode: "",

    watWerkteGoed:
      "Enorme kenniswinst door nauwe samenwerking met soortenexperts.",

    watWerkteNietOfAnders:
      "Tools moeten continu gebruiksvriendelijker worden gemaakt " +
      "voor niet-technische gebruikers.",

   hoofdfoto: {
      url: "./images/arise.jpg",
      alt: "",
      onderschrift: ""
    },

    beeldmateriaal: [],

    projectwebsite: "",

    bronnen: [],

    laatstInhoudelijkBijgewerkt: "",

    publicatiestatus: "Gepubliceerd",

    uitgelicht: true,

    inhoudscontrole: "Nog niet onafhankelijk gecontroleerd"
  }
];


/*
 * Geef kopieën terug, zodat filters en schermen de oorspronkelijke
 * gegevens niet per ongeluk aanpassen.
 */
function copyProject(project) {
  return {
    ...project,

    ankers: [...project.ankers],

    omgevingen: [...project.omgevingen],

    actiestappen: [...project.actiestappen],

    hoofdfoto: project.hoofdfoto
      ? { ...project.hoofdfoto }
      : null,

    beeldmateriaal: project.beeldmateriaal.map(image => ({
      ...image
    })),

    bronnen: project.bronnen.map(source => ({
      ...source
    }))
  };
}


/*
 * Alle openbaar getoonde projecten.
 * Lokale concepten worden hier nooit aan toegevoegd.
 */
export function getPublishedProjects() {
  return PROJECT_DATA
    .filter(project => project.publicatiestatus === "Gepubliceerd")
    .map(copyProject);
}


/*
 * Eén openbaar project zoeken via de vaste project-ID.
 * Geeft null terug als het project niet gevonden wordt.
 */
export function getProjectById(projectId) {
  if (typeof projectId !== "string") {
    return null;
  }

  const project = PROJECT_DATA.find(item => {
    return (
      item.id === projectId &&
      item.publicatiestatus === "Gepubliceerd"
    );
  });

  return project ? copyProject(project) : null;
}


/*
 * Uitgelichte projecten voor de homepage.
 */
export function getFeaturedProjects(limit = 3) {
  const count = Number.isFinite(limit)
    ? Math.max(0, Math.floor(limit))
    : 3;

  return getPublishedProjects()
    .filter(project => project.uitgelicht === true)
    .slice(0, count);
}


/*
 * Beschikbare filterkeuzes afleiden uit de openbare projecten.
 * Hierdoor verschijnen er geen thema's of fasen zonder projecten.
 */
export function getProjectFilterOptions() {
  const projects = getPublishedProjects();

  function uniqueSorted(values) {
    return [...new Set(
      values.filter(value => (
        typeof value === "string" && value.trim() !== ""
      ))
    )].sort((a, b) => a.localeCompare(b, "nl"));
  }

  return {
    ankers: uniqueSorted(
      projects.flatMap(project => project.ankers)
    ),

    omgevingen: uniqueSorted(
      projects.flatMap(project => project.omgevingen)
    ),

    thema: uniqueSorted(
      projects.map(project => project.thema)
    ),

    projectfase: uniqueSorted(
      projects.map(project => project.projectfase)
    ),

    startdrempelEnSchaal: uniqueSorted(
      projects.map(project => project.startdrempelEnSchaal)
    ),

    typeOrganisatie: uniqueSorted(
      projects.map(project => project.typeOrganisatie)
    )
  };
}
