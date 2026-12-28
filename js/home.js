/*
 * NATUUR IN JE WERK — HOMEPAGE
 * Vijf blokken, inclusief uitleg en roadmap onder de hero.
 * De bestaande footer blijft in index.html.
 * Versie: tweelaags homepage-menu en scharrelende hero-woelmuis.
 */

import { getFeaturedProjects } from "./data.js";

const HERO_VIDEO_URL = "./videos/hero-natuur.mp4.mov";
const PROJECT_START_URL = "./projectstart.html";
const PROJECT_CARDS_URL = `${PROJECT_START_URL}#ambassadeurskaarten`;
const PROJECT_RANDOM_CARD_URL =
  `${PROJECT_START_URL}?kaart=willekeurig#ambassadeurskaarten`;

const FEATURED_AMBASSADORS = [
  {
    id: "eekhoorn",
    name: "De Eekhoorn",
    habitat: "Bossen & houtwallen",
    image: "./images/Eekhoorn.jpg",
    trigger: "Oude bomen? Check voor je kapt."
  },
  {
    id: "bever",
    name: "De Bever",
    habitat: "Rivieren, beken & uiterwaarden",
    image: "./images/Bever.jpg",
    trigger: "Water in je plan? Voorkom gedoe."
  },
  {
    id: "grutto",
    name: "De Grutto",
    habitat: "Natte graslanden & veenweiden",
    image: "./images/Grutto.jpg",
    trigger: "Open terrein? Check broedrust."
  },
  {
    id: "zandhagedis",
    name: "De Zandhagedis",
    habitat: "Heide & zandgronden",
    image: "./images/Zandhagedis.jpg",
    trigger: "Zand of warmte? Check risico's."
  }
];

let cleanupHero = null;
let cleanupHomeMotion = null;
let cleanupWalkingLizard = null;
let cleanupHeroMouse = null;
let cleanupEditorialHeader = null;

const HOME_WATERMARK_SHAPES = {
  "grutto": {
    "viewBox": "0 0 280 320",
    "paths": [
      "M146 119C127 114 105 120 90 134C75 148 69 168 75 184C81 202 99 213 118 214C139 215 159 203 167 186C178 163 167 136 146 119Z",
      "M139 135C150 116 156 98 152 77C149 65 152 55 162 50C173 44 185 48 190 58L271 65L191 69C188 78 179 82 172 78C175 100 171 126 159 149Z",
      "M81 157C67 158 54 162 39 170L78 178Z",
      "M106 204C106 226 106 255 103 284L90 296L91 299L109 292L119 292L119 289L112 286L116 207Z",
      "M135 208L146 251C147 256 159 266 172 277L178 277L160 259L154 250L146 206Z"
    ],
    "details": [
      "M92 154C108 132 140 134 153 153C146 174 124 185 98 182",
      "M99 164C116 148 136 149 148 156",
      "M105 174C120 162 133 161 143 163",
      "M160 65C165 60 171 58 177 60",
      "M159 86C163 103 158 121 150 136",
      "M87 188C103 201 127 203 143 192",
      "M185 63L239 65"
    ]
  },
  "eekhoorn": {
    "viewBox": "0 0 360 280",
    "paths": [
      "M17 240C81 227 131 231 186 226C242 222 293 215 343 203L345 211C292 225 242 234 189 236C133 240 80 238 17 251Z",
      "M247 224C257 212 264 201 275 187L280 190L259 225Z",
      "M157 209C126 214 93 210 72 194C48 176 40 148 47 122C54 95 75 78 98 78C122 76 144 92 148 112C153 133 141 151 126 154C110 158 96 147 99 133C102 122 111 120 118 125C118 115 111 109 102 110C87 111 77 126 80 142C84 166 107 180 136 174L157 181Z",
      "M138 213C126 195 132 173 146 157C158 144 176 138 189 140C183 130 185 118 194 111L191 86C198 90 203 97 206 103C219 103 229 111 232 121L250 130L233 138C228 148 219 154 216 163C211 175 213 188 221 201L236 217L228 227L208 218L189 195L170 213L181 225L172 234L149 225Z",
      "M211 155C221 158 232 164 239 161L245 153L251 158L247 171C236 175 225 171 212 169Z"
    ],
    "details": [
      "M66 142C62 117 79 95 99 96C122 96 134 112 131 126",
      "M64 160C78 186 103 195 129 193",
      "M78 171C87 179 98 183 111 184",
      "M90 95L84 108M105 92L103 105M118 99L113 110",
      "M161 159C147 173 148 195 163 203C176 207 185 197 184 187C182 174 170 170 161 176",
      "M200 119C207 112 217 115 222 122",
      "M223 132L235 132",
      "M214 144C221 145 228 146 234 149",
      "M204 146L202 161",
      "M35 241C99 233 165 236 214 229"
    ]
  },
  "zandhagedis": {
    "viewBox": "0 0 180 80",
    "paths": [
      "M65 36C68 28 80 25 92 26C104 26 114 28 123 31L133 35L134 45L123 49C112 53 99 55 86 54C75 53 67 49 65 44Z"
    ],
    "details": []
  },
  "bever": {
    "viewBox": "0 0 360 220",
    "paths": [
      "M108 153C88 131 58 124 36 133C17 140 8 155 15 170C23 190 46 197 69 190C87 185 101 175 116 164Z",
      "M109 158C104 136 113 113 130 97C154 74 187 70 215 80C226 84 234 90 242 95C250 82 269 78 281 85C285 78 293 80 296 87C306 93 310 102 311 111L337 119L324 133L296 139C289 164 268 179 239 182L217 193L191 194L188 187L195 180L158 180L142 192L117 191L121 181Z"
    ],
    "details": [
      "M29 151L81 180M23 162L62 187M43 138L95 167M72 138L30 176M91 148L48 188",
      "M129 124C140 101 169 89 194 93",
      "M138 149C151 138 173 139 182 153C191 168 182 179 168 180",
      "M252 102C263 94 279 99 282 109",
      "M286 119L307 123",
      "M295 130L318 128",
      "M275 117L278 116",
      "M304 124L326 118M304 127L328 130",
      "M202 168L211 182M222 167L227 179"
    ]
  },
  "noordse-woelmuis": {
    "viewBox": "0 0 300 180",
    "paths": [
      "M77 128C58 128 43 139 28 142C18 144 11 141 8 136C18 140 27 136 37 130L71 113Z",
      "M62 119C56 97 64 73 83 59C101 45 131 42 155 49C172 49 189 54 198 65C206 59 218 63 222 72C238 75 251 85 260 95L279 107L264 119L244 122C228 140 204 146 179 143L163 153L145 153L148 145L111 143L96 153L78 153L84 141C72 137 66 129 62 119Z"
    ],
    "details": [
      "M97 70C113 57 137 56 154 62",
      "M204 76C207 69 214 69 217 76",
      "M234 94L237 93",
      "M246 107L266 107",
      "M242 111L267 119M242 105L266 99",
      "M174 101C184 112 182 128 172 134",
      "M80 105C78 118 88 130 101 131",
      "M115 144L126 137",
      "M169 144L180 137"
    ]
  },
  "egel": {
    "viewBox": "0 0 340 200",
    "paths": [
      "M26 144L34 126L31 112L45 114L44 94L60 99L65 77L80 85L91 61L106 73L121 51L136 65L154 45L168 60L189 45L199 63L221 55L225 74L245 72L243 94C260 95 273 104 282 115L315 133L303 143L279 147C259 162 226 168 192 167L175 177L155 176L160 167L114 166L98 176L80 175L84 162C56 160 38 155 26 144Z"
    ],
    "details": [
      "M52 124L64 110M66 138L79 123M86 113L99 97M104 141L119 124M126 107L138 91M145 139L156 121M168 107L182 90M184 144L197 126M211 111L222 96",
      "M64 150L77 140M105 157L116 147M147 157L159 146M189 157L204 148",
      "M258 117L261 116",
      "M285 135L302 136",
      "M258 126C263 132 271 136 280 137"
    ]
  },
  "gewone-zeehond": {
    "viewBox": "0 0 360 220",
    "paths": [
      "M82 153C63 152 46 145 25 139L35 155L17 167C36 170 56 168 74 164C97 188 130 197 164 193C205 191 235 176 252 156C269 154 284 144 289 128C300 120 307 107 303 92C300 78 287 69 273 71C256 73 249 86 244 99C231 105 219 113 209 123C183 114 151 115 125 124C106 130 92 140 82 153Z",
      "M207 149C218 149 225 160 233 168L257 185C244 192 224 184 213 177L196 160Z"
    ],
    "details": [
      "M104 151C132 131 173 129 200 138",
      "M101 172C122 185 151 186 174 182",
      "M253 110C263 115 278 114 288 107",
      "M271 91L274 90",
      "M291 102L300 103",
      "M282 105L306 96M283 108L308 108M280 111L302 119",
      "M219 161L239 179",
      "M39 153L66 159",
      "M149 147L152 147M165 155L168 155M132 164L134 164M182 143L184 143"
    ]
  }
};
let watermarkSequence = 0;

function createWatermark(name, options = {}) {
  const shape = HOME_WATERMARK_SHAPES[name];
  const ns = "http://www.w3.org/2000/svg";
  const wrapper = createElement("div", `home-watermark home-watermark-${name}` +
    (options.footer ? ` home-watermark-footer home-watermark-footer-${options.side}` : ""));
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.setAttribute("data-home-shape", name);
  wrapper.setAttribute("data-home-parallax", options.footer ? "10" : "30");
  wrapper.setAttribute("data-home-direction", String(options.direction ??
    (name === "eekhoorn" || name === "zandhagedis" ? -1 : 1)));
  wrapper.setAttribute("data-home-rotation", "0");
  wrapper.setAttribute("data-home-horizontal", "0");

  const svg = document.createElementNS(ns, "svg");
  svg.setAttribute("class", "home-watermark-art");
  svg.setAttribute("viewBox", shape.viewBox);
  svg.setAttribute("aria-hidden", "true");
  svg.setAttribute("focusable", "false");
  svg.setAttribute("fill", "currentColor");
  const maskId = `home-watermark-detail-${++watermarkSequence}`;
  const dims = shape.viewBox.split(" ").map(Number);
  const defs = document.createElementNS(ns, "defs");
  const mask = document.createElementNS(ns, "mask");
  mask.setAttribute("id", maskId);
  mask.setAttribute("maskUnits", "userSpaceOnUse");
  mask.setAttribute("x", "0"); mask.setAttribute("y", "0");
  mask.setAttribute("width", String(dims[2]));
  mask.setAttribute("height", String(dims[3]));
  const paper = document.createElementNS(ns, "rect");
  paper.setAttribute("width", String(dims[2]));
  paper.setAttribute("height", String(dims[3]));
  paper.setAttribute("fill", "white");
  mask.append(paper);
  for (const data of shape.details) {
    const detail = document.createElementNS(ns, "path");
    detail.setAttribute("d", data);
    detail.setAttribute("fill", "none");
    detail.setAttribute("stroke", "black");
    detail.setAttribute("stroke-width", "1.8");
    detail.setAttribute("stroke-linecap", "round");
    detail.setAttribute("stroke-linejoin", "round");
    mask.append(detail);
  }
  defs.append(mask);
  const art = document.createElementNS(ns, "g");
  art.setAttribute("mask", `url(#${maskId})`);
  for (const data of shape.paths) {
    const path = document.createElementNS(ns, "path");
    path.setAttribute("d", data);
    art.append(path);
  }
  svg.append(defs, art);
  wrapper.append(svg);
  return wrapper;
}

function createHeroMouse() {
  const wrapper = createWatermark("noordse-woelmuis");
  wrapper.className = "home-hero-mouse";
  for (const name of ["data-home-parallax", "data-home-direction", "data-home-rotation", "data-home-horizontal"]) {
    wrapper.removeAttribute(name);
  }
  const svg = wrapper.querySelector("svg");
  svg.setAttribute("class", "home-hero-mouse-art");
  const art = svg.querySelector("g[mask]");
  const tailPath = art.querySelector("path");
  const tail = document.createElementNS("http://www.w3.org/2000/svg", "g");
  tail.setAttribute("class", "home-mouse-tail");
  tail.append(tailPath);
  art.prepend(tail);
  const scurry = createElement("div", "home-mouse-scurry");
  scurry.append(svg);
  wrapper.append(scurry);
  return wrapper;
}

function initializeHeroMouse(container) {
  const mouse = container.querySelector(".home-hero-mouse");
  const block = mouse?.closest(".home-hero-accent");
  if (!mouse || !block) return () => {};
  const reduced = matchMedia("(prefers-reduced-motion: reduce)");
  let visible = !("IntersectionObserver" in window);
  let disposed = false;
  function playback() {
    if (disposed) return;
    mouse.classList.toggle("home-mouse-running", visible && !reduced.matches &&
      !container.hidden && !document.hidden && container.getClientRects().length > 0);
  }
  function measure() {
    if (!disposed && block.clientWidth) {
      mouse.style.setProperty("--mouse-route-x", (block.clientWidth * 1.15) + "px");
    }
  }
  const intersection = "IntersectionObserver" in window ? new IntersectionObserver(entries => {
    visible = entries.some(entry => entry.isIntersecting); playback();
  }, { rootMargin: "60px 0px" }) : null;
  const resize = "ResizeObserver" in window ? new ResizeObserver(measure) : null;
  const mutation = new MutationObserver(playback);
  mutation.observe(container, { attributes: true, attributeFilter: ["hidden", "class", "style"] });
  intersection?.observe(block); resize?.observe(block);
  window.addEventListener("resize", measure, { passive: true });
  document.addEventListener("visibilitychange", playback);
  reduced.addEventListener("change", playback);
  measure(); playback();
  return () => {
    disposed = true;
    intersection?.disconnect(); resize?.disconnect(); mutation.disconnect();
    window.removeEventListener("resize", measure);
    document.removeEventListener("visibilitychange", playback);
    reduced.removeEventListener("change", playback);
    mouse.classList.remove("home-mouse-running");
  };
}

function createWalkingLizard() {
  const ns = "http://www.w3.org/2000/svg";
  const element = (tag, attributes = {}) => {
    const node = document.createElementNS(ns, tag);
    Object.entries(attributes).forEach(([key, value]) => node.setAttribute(key, value));
    return node;
  };
  const wrapper = createElement(
    "div", "home-watermark home-watermark-zandhagedis home-walking-lizard"
  );
  wrapper.setAttribute("aria-hidden", "true");
  wrapper.setAttribute("data-home-shape", "zandhagedis");
  const bearing = createElement("div", "home-lizard-bearing");
  const svg = element("svg", {
    class: "home-walking-lizard-art", viewBox: "0 0 180 80",
    fill: "currentColor", "aria-hidden": "true", focusable: "false"
  });

  const legs = [
    { name: "leg-front-left", phase: "a", x: 115, y: 30,
      path: "M112 32C114 26 120 25 122 22L126 15L130 16L127 25C124 29 120 31 118 34Z",
      toes: "M127 16L128 11M128 17L134 13M129 19L136 18" },
    { name: "leg-back-right", phase: "a", x: 70, y: 49,
      path: "M73 47C71 54 65 54 62 58L57 65L53 63L57 54C60 50 65 48 68 46Z",
      toes: "M56 64L54 70M55 63L49 67M54 61L47 62" },
    { name: "leg-front-right", phase: "b", x: 115, y: 50,
      path: "M112 48C114 54 120 55 122 58L126 65L130 64L127 55C124 51 120 49 118 46Z",
      toes: "M127 64L128 69M128 63L134 67M129 61L136 62" },
    { name: "leg-back-left", phase: "b", x: 70, y: 31,
      path: "M73 33C71 26 65 26 62 22L57 15L53 17L57 26C60 30 65 32 68 34Z",
      toes: "M56 16L54 10M55 17L49 13M54 19L47 18" }
  ];
  const body = element("g", { class: "home-lizard-body" });
  for (const leg of legs) {
    const group = element("g", {
      class: `${leg.name} home-lizard-step-${leg.phase}`,
      "data-joint-x": leg.x, "data-joint-y": leg.y
    });
    group.style.transformBox = "view-box";
    group.style.transformOrigin = `${leg.x}px ${leg.y}px`;
    group.append(
      element("circle", { cx: leg.x, cy: leg.y, r: 3.3 }),
      element("path", { d: leg.path }),
      element("path", {
        d: leg.toes, fill: "none", stroke: "currentColor",
        "stroke-width": 1.2, "stroke-linecap": "round"
      })
    );
    body.append(group);
  }

  const tail = element("g", { id: "tail", class: "home-lizard-tail" });
  tail.style.transformOrigin = "70px 40px";
  tail.style.transformBox = "view-box";
  tail.append(
    element("circle", { cx: 70, cy: 40, r: 5 }),
    element("path", {
      d: "M72 34C60 32 51 40 39 42L38 51C50 51 60 43 72 46Z"
    })
  );
  const tip = element("g", { class: "home-lizard-tail-tip" });
  tip.append(
    element("circle", { cx: 40, cy: 46, r: 4.5 }),
    element("path", {
      d: "M42 42C27 47 16 40 5 31C15 47 29 55 43 50Z"
    })
  );
  tail.append(tip);
  body.append(tail);

  const torso = element("path", {
    class: "home-lizard-torso",
    d: "M65 36C68 28 80 25 92 26C104 26 114 28 123 31L133 35L134 45L123 49C112 53 99 55 86 54C75 53 67 49 65 44Z"
  });
  body.append(torso);
  const maskId = `home-lizard-head-detail-${++watermarkSequence}`;
  const defs = element("defs");
  const mask = element("mask", {
    id: maskId, maskUnits: "userSpaceOnUse", x: 0, y: 0, width: 180, height: 80
  });
  mask.append(
    element("rect", { width: 180, height: 80, fill: "white" }),
    element("circle", { cx: 154, cy: 33.5, r: 1.2, fill: "black" }),
    element("circle", { cx: 154, cy: 46.5, r: 1.2, fill: "black" })
  );
  defs.append(mask);
  const head = element("g", { class: "home-lizard-head" });
  head.append(
    element("circle", { cx: 130, cy: 40, r: 5 }),
    element("path", {
      mask: `url(#${maskId})`,
      d: "M125 35C135 30 142 27 150 28C158 29 166 33 171 40C166 47 158 51 150 52C142 53 135 50 125 45Z"
    })
  );
  body.append(head);
  svg.append(defs, body);
  bearing.append(svg);
  wrapper.append(bearing);
  return wrapper;
}

function createFooterWatermarks() {
  const footer = document.querySelector("body > .site-footer");
  if (!footer) return null;
  footer.querySelector(".home-footer-decorations")?.remove();
  const layer = createElement("div", "home-footer-decorations");
  layer.setAttribute("aria-hidden", "true");
  layer.append(
    createWatermark("bever", { footer: true, side: "left", direction: 1 }),
    createWatermark("egel", { footer: true, side: "center", direction: -1 }),
    createWatermark("gewone-zeehond", { footer: true, side: "right", direction: 1 })
  );
  footer.append(layer);
  return { footer, layer };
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

function createEditorialHeading(id, strongText, lightText, className = "") {
  const heading = createElement(
    "h2", `${className} home-editorial-title`.trim()
  );
  heading.id = id;
  heading.append(
    createElement("span", "home-title-strong", strongText + " "),
    createElement("span", "home-title-light", lightText)
  );
  return heading;
}

function ensureHomeStyles() {
  const styleId = "home-ambassador-teaser-styles";
  let style = document.getElementById(styleId);

  if (!style) {
    style = document.createElement("style");
    style.id = styleId;
    document.head.append(style);
  }

  style.textContent = `
    #view-home {
      --home-navy: var(--color-navy, #1B364C);
      --home-lime: var(--color-lime, #DDF067);
      --home-white: var(--color-white, #FFFFFF);
      --home-canvas: var(--color-canvas, #F4F6F5);
      --home-muted: var(--color-muted, #475569);
      --home-on-dark: var(--color-on-dark, #E2E8F0);
      --home-width: 1152px;
      --home-gutter: 24px;
      --home-space: 80px;

      width: 100%;
      max-width: none;
      margin: 0;
      padding: 0;
      background: var(--home-white);
      color: var(--home-navy);
    }

    #view-home,
    #view-home *,
    #view-home *::before,
    #view-home *::after {
      box-sizing: border-box;
    }

    #view-home:not([hidden]) { display: block; }
    #view-home[hidden],
    #view-home [hidden] { display: none !important; }

    #view-home .home-inner {
      width: 100%;
      min-width: 0;
      max-width: var(--home-width);
      margin-inline: auto;
      padding-inline: var(--home-gutter);
    }

    #view-home .home-action {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      gap: 8px;
      min-height: 48px;
      max-width: 100%;
      padding: 13px 22px;
      border: 1px solid transparent;
      border-radius: 4px;
      font-family: var(--font-body, system-ui, sans-serif);
      font-size: 0.9375rem;
      font-weight: 650;
      line-height: 1.5;
      text-align: center;
      text-decoration: none;
      transition: box-shadow 180ms ease, background-color 180ms ease;
    }

    #view-home .home-action-lime,
    #view-home .home-action-lime:hover {
      border-color: var(--home-lime);
      background: var(--home-lime);
      color: var(--home-navy);
    }

    #view-home .home-action-lime:hover {
      box-shadow: 0 5px 16px rgb(27 54 76 / 16%);
    }

    #view-home .home-action-outline {
      border-color: rgb(255 255 255 / 65%);
      background: transparent;
      color: var(--home-white);
    }

    #view-home .home-action-outline:hover {
      border-color: var(--home-white);
      background: rgb(255 255 255 / 10%);
      color: var(--home-white);
    }

    #view-home .home-action-navy,
    #view-home .home-action-navy:hover {
      border-color: var(--home-navy);
      background: var(--home-navy);
      color: var(--home-white);
    }

    #view-home .home-action-navy:hover {
      box-shadow: 0 5px 16px rgb(27 54 76 / 20%);
    }

    #view-home a:focus-visible,
    #view-home button:focus-visible {
      outline: 3px solid var(--home-navy);
      outline-offset: 5px;
    }

    #view-home .home-video-hero a:focus-visible,
    #view-home .home-video-hero button:focus-visible,
    #view-home .home-ambassador-teaser a:focus-visible {
      outline-color: var(--home-lime);
    }

    /* 1. Hero met video, foto als terugval en donkere gradient. */
    #view-home > .home-video-hero {
      position: relative;
      isolation: isolate;
      display: grid;
      grid-template-columns: minmax(0, 1fr);
      grid-template-rows: auto 1fr 1fr;
      align-items: stretch;
      width: 100%;
      max-width: none;
      min-height: 0;
      margin: 0;
      padding: 0;
      overflow: hidden;
      border: 0;
      border-radius: 0;
      background: var(--home-white);
      color: var(--home-white);
    }

    #view-home .home-video-media {
      position: relative;
      inset: auto;
      grid-column: 1;
      grid-row: 1 / 3;
      align-self: stretch;
      z-index: 0;
      width: 100%;
      overflow: hidden;
      background: var(--home-navy);
    }

    #view-home .home-video-fallback,
    #view-home .home-video-background {
      position: absolute;
      inset: 0;
      display: block;
      width: 100%;
      height: 100%;
      max-width: none;
      object-fit: cover;
      object-position: center;
    }

    #view-home .home-video-overlay {
      position: absolute;
      inset: 0;
      background:
        linear-gradient(
          0deg,
          rgb(27 54 76 / 82%) 0%,
          rgb(27 54 76 / 0%) 48%
        ),
        linear-gradient(
          90deg,
          rgb(27 54 76 / 88%) 0%,
          rgb(27 54 76 / 66%) 55%,
          rgb(27 54 76 / 30%) 100%
        );
    }

    #view-home .home-video-content {
      position: relative;
      grid-column: 1;
      grid-row: 1;
      z-index: 1;
      display: flex;
      flex-direction: column;
      justify-content: center;
      min-height: clamp(380px, 52vh, 560px);
      padding: 96px 24px 72px;
    }

    #view-home .home-video-content h1 {
      max-width: 900px;
      margin: 0;
      color: var(--home-white);
      font-size: clamp(2.4rem, 5.2vw, 4.25rem);
      line-height: 1.08;
      letter-spacing: -0.035em;
      text-wrap: balance;
    }

    #view-home .home-video-intro {
      max-width: 100%;
      margin: 0;
      color: var(--home-navy);
      font-family: var(--font-body, system-ui, sans-serif);
      font-size: 1.0625rem;
      line-height: 1.7;
      text-wrap: pretty;
    }

    #view-home .home-video-actions {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: flex-start;
      gap: 12px;
      margin: 22px 0 0;
      padding: 0;
    }

    #view-home .home-video-controls {
      position: relative;
      inset: auto;
      grid-column: 1;
      grid-row: 1 / 3;
      justify-self: start;
      align-self: end;
      z-index: 2;
      margin: 0 0 20px max(24px, calc(50% - 552px));
      padding: 0;
    }

    #view-home .home-video-toggle {
      min-height: 38px;
      padding: 8px 12px;
      border: 1px solid rgb(255 255 255 / 40%);
      border-radius: 9px;
      background: rgb(27 54 76 / 65%);
      color: var(--home-white);
      font: 400 0.75rem/1.5 var(--font-body, system-ui, sans-serif);
      cursor: pointer;
    }

    #view-home .home-video-status {
      position: absolute;
      width: 1px;
      height: 1px;
      margin: -1px;
      padding: 0;
      overflow: hidden;
      clip-path: inset(50%);
      border: 0;
      white-space: nowrap;
    }

    /* 2. Uitleg en roadmap, direct onder de hero. */
    #view-home > .home-roadmap {
      display: block;
      width: 100%;
      max-width: none;
      margin: 0;
      padding: 64px 0;
      border: 0;
      border-radius: 0;
      background: var(--home-white);
      color: var(--home-navy);
    }

    #view-home .home-roadmap > .home-inner {
      max-width: 1152px;
    }

    #view-home .home-roadmap-heading {
      margin: 0;
      text-align: center;
    }

    #view-home .home-roadmap-eyebrow {
      display: inline-block;
      margin: 0 0 18px;
      padding: 6px 11px;
      border-radius: 999px;
      background: var(--home-lime);
      color: var(--home-navy);
      font: 700 0.625rem/1.5 var(--font-body, system-ui, sans-serif);
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    #view-home .home-roadmap-title {
      max-width: 900px;
      margin: 0 auto 16px;
      color: var(--home-navy);
      font-size: clamp(1.75rem, 3.2vw, 2.25rem);
      font-weight: 700;
      line-height: 1.25;
      letter-spacing: -0.025em;
      text-wrap: balance;
    }

    #view-home .home-roadmap-intro {
      max-width: 820px;
      margin: 0 auto;
      color: var(--home-muted);
      font-size: 1rem;
      line-height: 1.75;
      text-wrap: pretty;
    }

    #view-home .home-roadmap-steps {
      position: relative;
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      align-items: start;
      gap: 32px;
      margin: 44px 0 0;
      padding: 0;
      list-style: none;
    }

    #view-home .home-roadmap-steps::before {
      content: "";
      position: absolute;
      top: 28px;
      right: 16.6667%;
      left: 16.6667%;
      height: 1px;
      background: rgb(27 54 76 / 16%);
      pointer-events: none;
    }

    #view-home .home-roadmap-step {
      display: flex;
      flex-direction: column;
      align-items: center;
      min-width: 0;
      margin: 0;
      padding: 0;
      text-align: center;
    }

    #view-home .home-roadmap-number {
      position: relative;
      z-index: 1;
      display: grid;
      place-items: center;
      flex: 0 0 56px;
      width: 56px;
      height: 56px;
      border-radius: 50%;
      background: var(--home-lime);
      color: var(--home-navy);
      box-shadow: 0 0 0 8px var(--home-white);
      font: 700 1rem/1 var(--font-body, system-ui, sans-serif);
      font-variant-numeric: tabular-nums;
    }

    #view-home .home-roadmap-step-title {
      margin: 20px 0 8px;
      color: var(--home-navy);
      font-family: var(--font-body, system-ui, sans-serif);
      font-size: 1.0625rem;
      font-weight: 700;
      line-height: 1.4;
    }

    #view-home .home-roadmap-step-text {
      max-width: 260px;
      margin: 0;
      color: var(--home-muted);
      font-size: 0.9375rem;
      line-height: 1.7;
      text-wrap: pretty;
    }

    /* 3. Ambassadeurs. */
    #view-home > .home-ambassador-teaser {
      width: 100%;
      max-width: none;
      margin: 0;
      padding: var(--home-space) 0;
      border: 0;
      border-radius: 0;
      background: var(--home-navy);
      color: var(--home-white);
    }

    #view-home .home-ambassador-heading {
      display: block;
      margin: 0 0 36px;
    }

    #view-home .home-ambassador-eyebrow {
      display: inline-block;
      margin: 0 0 18px;
      padding: 6px 11px;
      border-radius: 999px;
      background: var(--home-lime);
      color: var(--home-navy);
      font: 700 0.625rem/1.5 var(--font-body, system-ui, sans-serif);
      letter-spacing: 0.1em;
      text-transform: uppercase;
    }

    #view-home .home-ambassador-heading h2 {
      max-width: none;
      margin: 0 0 14px;
      color: var(--home-white);
    }

    #view-home .home-ambassador-intro {
      width: 100%;
      max-width: none;
      margin: 0;
      color: var(--home-on-dark);
      font-size: 1rem;
      line-height: 1.7;
      text-wrap: pretty;
    }

    #view-home .home-ambassador-grid {
      display: grid;
      grid-template-columns: repeat(4, minmax(0, 1fr));
      grid-auto-rows: 1fr;
      align-items: stretch;
      gap: 24px;
    }

    #view-home .home-ambassador-card {
      display: flex;
      flex-direction: column;
      align-self: stretch;
      width: 100%;
      min-width: 0;
      height: 100%;
      margin: 0;
      padding: 10px 10px 0;
      overflow: hidden;
      border: 1px solid rgb(255 255 255 / 70%);
      border-radius: 16px;
      background: var(--home-white);
      color: var(--home-navy);
      text-align: center;
      text-decoration: none;
      box-shadow: 0 6px 18px rgb(0 0 0 / 10%);
      transition: transform 180ms ease, box-shadow 180ms ease;
    }

    #view-home .home-ambassador-card:hover {
      transform: translateY(-4px);
      background: var(--home-white);
      color: var(--home-navy);
      box-shadow: 0 16px 30px rgb(0 0 0 / 20%);
    }

    #view-home .home-ambassador-image {
      display: block;
      flex-shrink: 0;
      width: 100%;
      height: auto;
      aspect-ratio: 4 / 5;
      border-radius: 12px;
      background: var(--home-canvas);
      object-fit: cover;
      object-position: center;
    }

    #view-home .home-ambassador-card-body {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      align-items: center;
      min-width: 0;
      padding: 16px 16px 24px;
    }

    #view-home .home-ambassador-name {
      margin: 0 0 6px;
      color: var(--home-navy);
      font-family: var(--font-body, system-ui, sans-serif);
      font-size: 1.125rem;
      font-weight: 700;
      line-height: 1.35;
      letter-spacing: -0.02em;
    }

    #view-home .home-ambassador-habitat {
      display: inline-block;
      flex-shrink: 0;
      max-width: 100%;
      margin: 0;
      padding: 5px 10px;
      border-radius: 999px;
      background: var(--home-lime);
      color: var(--home-navy);
      font-size: 0.7rem;
      font-weight: 500;
      line-height: 1.6;
    }

    #view-home .home-ambassador-trigger {
      position: static;
      display: block;
      width: 100%;
      max-width: 100%;
      margin: 10px 0 0;
      padding: 0;
      overflow: hidden;
      color: var(--home-muted);
      font-family: var(--font-body, system-ui, sans-serif);
      font-size: 0.75rem;
      font-weight: 400;
      line-height: 1.375;
      letter-spacing: normal;
      text-align: center;
      text-overflow: ellipsis;
      white-space: nowrap;
    }

    #view-home .home-ambassador-links {
      display: flex;
      flex-wrap: wrap;
      align-items: center;
      justify-content: center;
      gap: 6px 32px;
      margin: 28px 0 0;
      padding: 0;
    }

    #view-home .home-ambassador-text-link {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      padding: 8px 0;
      color: var(--home-on-dark);
      font-size: 0.9375rem;
      font-weight: 500;
      line-height: 1.5;
      text-decoration: none;
      text-underline-offset: 4px;
    }

    #view-home .home-ambassador-text-link:hover {
      color: var(--home-white);
      text-decoration: underline;
      text-decoration-thickness: 1px;
    }

    /* Eén waardestrip, onderaan het lichte roadmap-blok. */
    #view-home .home-value-strip {
      display: flex;
      flex-wrap: nowrap;
      align-items: center;
      justify-content: center;
      gap: 24px 40px;
      width: 100%;
      margin: 40px 0 0;
      padding: 24px 0 0;
      border-top: 1px solid #E2E8F0;
      list-style: none;
      color: var(--home-muted);
    }

    #view-home .home-value-item {
      position: relative;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 9px;
      min-width: 0;
      margin: 0;
      padding: 0;
      font-family: var(--font-body, system-ui, sans-serif);
      font-size: 0.875rem;
      font-weight: 400;
      line-height: 1.6;
      text-align: center;
      white-space: nowrap;
    }

    #view-home .home-value-item + .home-value-item::before {
      content: "·";
      position: absolute;
      left: -22px;
      color: var(--home-muted);
    }

    #view-home .home-value-check {
      flex: 0 0 auto;
      color: var(--home-navy);
      font-size: 0.875rem;
      line-height: 1;
    }

    /* 4. Praktijkvoorbeelden op zacht lichtgrijs. */
    #view-home > .home-featured {
      width: 100%;
      max-width: none;
      margin: 0;
      padding: var(--home-space) 0;
      border: 0;
      border-radius: 0;
      background: var(--home-canvas);
      color: var(--home-navy);
    }

    #view-home .home-featured-heading { margin: 0 0 36px; }

    #view-home .home-featured-heading h2 {
      max-width: 900px;
      margin: 0;
      color: var(--home-navy);
    }

    #view-home .home-projects-grid {
      display: grid;
      grid-template-columns: repeat(3, minmax(0, 1fr));
      grid-auto-rows: 1fr;
      align-items: stretch;
      gap: 24px;
    }

    #view-home .home-featured-card {
      display: flex;
      flex-direction: column;
      align-self: stretch;
      min-width: 0;
      height: 100%;
      margin: 0;
      padding: 24px;
      overflow: hidden;
      border: 1px solid rgb(27 54 76 / 8%);
      border-radius: 4px;
      background: var(--home-white);
      box-shadow: 0 8px 24px rgb(27 54 76 / 9%);
    }

    #view-home .home-project-figure {
      flex-shrink: 0;
      width: 100%;
      aspect-ratio: 16 / 10;
      margin: 0;
      padding: 0;
      overflow: hidden;
      border-radius: 2px;
      background: var(--home-canvas);
    }

    #view-home .home-project-image {
      display: block;
      width: 100%;
      height: 100%;
      aspect-ratio: 16 / 10;
      object-fit: cover;
      object-position: center;
    }

    #view-home .home-project-body {
      display: flex;
      flex: 1 1 auto;
      flex-direction: column;
      align-items: flex-start;
      min-width: 0;
      padding: 24px 0 0;
    }

    #view-home .home-project-title {
      margin: 0 0 12px;
      color: var(--home-navy);
      font-size: 1.375rem;
      line-height: 1.3;
      letter-spacing: -0.02em;
    }

    #view-home .home-project-description {
      margin: 0 0 26px;
      color: var(--home-muted);
      font-size: 0.9375rem;
      line-height: 1.75;
    }

    #view-home .home-project-actions {
      display: flex;
      align-items: flex-end;
      width: 100%;
      margin-top: auto;
    }

    #view-home .home-project-button {
      align-self: flex-start;
      margin: 0;
    }

    #view-home .home-projects-empty {
      margin: 0;
      color: var(--home-muted);
      line-height: 1.7;
    }

    /* 5. CTA: volledige buitenste sectie, gecentreerde binnenkaart. */
    #view-home > .home-share {
      display: block;
      width: 100%;
      max-width: none;
      margin: 0;
      padding: 64px 0;
      border: 0;
      border-radius: 0;
      background: var(--home-canvas);
      color: var(--home-navy);
    }

    #view-home > .home-share > .home-inner {
      display: block;
      float: none;
      width: 100%;
      max-width: 1152px;
      margin: 0 auto;
      padding: 0 24px;
    }

    #view-home .home-share-card {
      position: relative;
      inset: auto;
      float: none;
      display: flex;
      align-items: center;
      justify-content: space-between;
      gap: 28px 40px;
      width: 100%;
      max-width: 1024px;
      margin: 0 auto;
      transform: none;
      padding: clamp(32px, 4.5vw, 48px);
      border-radius: 4px;
      background: var(--home-lime);
      color: var(--home-navy);
      text-align: left;
    }

    #view-home .home-share-copy {
      flex: 1 1 0;
      min-width: 0;
      text-align: left;
    }

    #view-home .home-share-title {
      max-width: 720px;
      margin: 0;
      color: var(--home-navy);
      text-wrap: balance;
    }

    #view-home .home-share-description {
      max-width: 630px;
      margin: 16px 0 0;
      color: var(--home-navy);
      font-size: 1rem;
      line-height: 1.75;
      text-wrap: pretty;
    }

    #view-home .home-share-action {
      flex: 0 0 auto;
      align-self: center;
    }

    /* Bestaande footer: geen tweede footer vanuit JavaScript. */
    @media screen {
      body:has(#view-home:not([hidden])) > .site-footer {
        width: 100%;
        max-width: none;
        margin-top: 0;
        box-sizing: border-box;
        padding-inline: max(24px, calc(50% - 552px));
        border-top: 1px solid rgb(255 255 255 / 10%);
        background: #1B364C;
        color: #E2E8F0;
      }
      body:has(#view-home:not([hidden])) > .site-footer > * {
        width: 100%;
        max-width: none;
        box-sizing: border-box;
        margin-inline: auto;
        padding-inline: 0;
      }
      body:has(#view-home:not([hidden])) > .site-footer .footer-title {
        color: #FFFFFF;
      }
      body:has(#view-home:not([hidden])) > .site-footer .footer-description,
      body:has(#view-home:not([hidden])) > .site-footer .footer-copyright,
      body:has(#view-home:not([hidden])) > .site-footer a {
        color: #E2E8F0;
      }
      body:has(#view-home:not([hidden])) > .site-footer a:hover {
        color: #FFFFFF;
        text-decoration: underline;
        text-underline-offset: 4px;
      }
      body:has(#view-home:not([hidden])) > .site-footer a:focus-visible {
        outline: 3px solid #DDF067;
        outline-offset: 4px;
      }
    }

    /* Redactionele accenten; het eigen kleurenpalet blijft leidend. */
    #view-home .home-hero-accent-row {
      position: relative;
      grid-column: 1;
      grid-row: 2 / 4;
      align-self: stretch;
      z-index: 3;
      pointer-events: none;
    }

    #view-home .home-hero-accent {
      width: 100%;
      max-width: 560px;
      margin: 0 0 0 auto;
      padding: 32px;
      border: 0;
      border-radius: 0;
      background: var(--home-lime);
      color: var(--home-navy);
      pointer-events: auto;
    }

    #view-home .home-action-outline-navy {
      border-color: var(--home-navy);
      background: transparent;
      color: var(--home-navy);
    }

    #view-home .home-action-outline-navy:hover {
      background: rgb(27 54 76 / 6%);
      color: var(--home-navy);
    }

    #view-home .home-hero-accent a:focus-visible {
      outline-color: var(--home-navy);
    }

    #view-home .home-editorial-title {
      position: relative;
      display: block;
      width: fit-content;
      max-width: 100%;
      padding: 0 0 0 64px;
      font-family: var(--font-body, system-ui, sans-serif);
      font-size: clamp(1.75rem, 3.2vw, 2.5rem);
      font-weight: 400;
      line-height: 1.12;
      letter-spacing: -0.035em;
      text-align: left;
    }

    #view-home .home-editorial-title::before {
      content: "";
      position: absolute;
      top: 0.55em;
      left: 0;
      width: 40px;
      height: 2px;
      background: var(--home-navy);
    }

    #view-home .home-title-strong,
    #view-home .home-title-light {
      display: block;
      font-size: inherit;
      line-height: inherit;
    }

    #view-home .home-title-strong { font-weight: 750; }
    #view-home .home-title-light { font-weight: 300; }

    #view-home .home-roadmap-heading .home-editorial-title {
      margin: 0 auto 20px;
    }

    #view-home .home-ambassador-heading .home-editorial-title,
    #view-home .home-featured-heading .home-editorial-title {
      margin: 0 0 20px;
    }

    #view-home .home-ambassador-heading .home-editorial-title::before {
      background: var(--home-lime);
    }

    #view-home .home-share-title.home-editorial-title {
      margin: 0;
      font-size: clamp(1.375rem, 2.7vw, 2rem);
    }

    #view-home > .home-roadmap,
    #view-home > .home-featured {
      position: relative;
      isolation: isolate;
      overflow: hidden;
    }

    #view-home .home-roadmap > .home-inner,
    #view-home .home-featured > .home-inner {
      position: relative;
      z-index: 1;
    }

    @media (max-width: 1100px) {
      #view-home .home-ambassador-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
    }

    @media (max-width: 960px) {
      #view-home { --home-space: 64px; }
      #view-home .home-projects-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      #view-home .home-share-card {
        flex-direction: column;
        align-items: flex-start;
      }
      #view-home .home-share-action { align-self: flex-start; }
    }

    @media (max-width: 900px) {
      #view-home .home-value-strip {
        flex-direction: column;
        gap: 16px;
      }
      #view-home .home-value-item { white-space: normal; }
      #view-home .home-value-item + .home-value-item::before {
        content: none;
      }
    }

    @media (max-width: 760px) {
      #view-home .home-roadmap-steps {
        grid-template-columns: minmax(0, 1fr);
        gap: 32px;
        margin-top: 36px;
      }
      #view-home .home-roadmap-steps::before { display: none; }
      #view-home .home-roadmap-step-title { margin-top: 16px; }
      #view-home .home-roadmap-step-text { max-width: 340px; }
    }

    @media (max-width: 640px) {
      #view-home { --home-space: 48px; }
      #view-home > .home-video-hero {
        min-height: 0;
        padding: 0;
      }
      #view-home .home-video-content {
        min-height: 360px;
        padding: 64px 24px;
      }
      #view-home .home-video-content h1 {
        font-size: clamp(2.125rem, 8vw, 3rem);
        line-height: 1.12;
      }
      #view-home .home-video-intro {
        margin: 0;
        font-size: 1rem;
      }
      #view-home .home-video-actions { gap: 10px; }
      #view-home .home-hero-accent { padding: 26px 24px; }
      #view-home .home-video-controls { grid-row: 1; }
      #view-home .home-editorial-title { padding-left: 48px; }
      #view-home .home-editorial-title::before { width: 32px; }
      #view-home .home-video-actions .home-action {
        padding: 12px 16px;
        font-size: 0.875rem;
      }
      #view-home .home-ambassador-heading,
      #view-home .home-featured-heading { margin-bottom: 28px; }
      #view-home .home-projects-grid {
        grid-template-columns: minmax(0, 1fr);
        gap: 22px;
      }
      #view-home .home-project-body { padding: 24px 0 0; }
      #view-home .home-share-card {
        padding: 30px 24px;
        border-radius: 4px;
      }
      #view-home .home-ambassador-links { gap: 4px 24px; }
    }

    @media (max-width: 560px) {
      #view-home .home-ambassador-grid {
        grid-template-columns: minmax(0, 1fr);
        gap: 22px;
      }
      #view-home .home-ambassador-card {
        max-width: 380px;
        margin-inline: auto;
      }
    }

    @media (prefers-reduced-motion: reduce) {
      #view-home .home-ambassador-card,
      #view-home .home-action { transition: none; }
      #view-home .home-ambassador-card:hover { transform: none; }
    }

    @media print {
      #view-home > .home-video-hero {
        display: block;
        min-height: 0;
        padding-block: 24px;
        background: #FFFFFF;
      }
      #view-home .home-video-content {
        display: block;
        min-height: 0;
        padding-block: 0;
      }
      #view-home .home-hero-accent-row { padding-top: 24px; }
      #view-home .home-hero-accent { max-width: none; }
      #view-home .home-video-media,
      #view-home .home-video-controls { display: none; }
      #view-home .home-video-content h1,
      #view-home .home-video-intro { color: #1B364C; }
      #view-home > .home-roadmap,
      #view-home > .home-ambassador-teaser,
      #view-home > .home-featured,
      #view-home > .home-share {
        padding-block: 24px;
        background: #FFFFFF;
        color: #1B364C;
      }
      #view-home .home-ambassador-heading h2,
      #view-home .home-ambassador-intro,
      #view-home .home-ambassador-text-link { color: #1B364C; }
      #view-home .home-ambassador-grid,
      #view-home .home-projects-grid {
        grid-template-columns: repeat(2, minmax(0, 1fr));
      }
      #view-home .home-ambassador-card,
      #view-home .home-featured-card {
        border-color: #1B364C;
        box-shadow: none;
        break-inside: avoid;
      }
      #view-home .home-share-card,
      #view-home .home-roadmap-step { break-inside: avoid; }
    }

    #view-home > .home-video-hero { z-index: 2; }

    /* Decoratieve SVG's: geen invloed op interactie of documentflow. */
    #view-home .home-watermark,
    body > .site-footer .home-footer-decorations .home-watermark {
      position: absolute;
      z-index: 0;
      display: block;
      height: auto;
      max-width: none;
      color: #1B364C;
      fill: #1B364C;
      opacity: 0.07;
      pointer-events: none;
      user-select: none;
      -webkit-user-select: none;
      transform: translate3d(0, var(--home-parallax-y, 0px), 0)
        rotate(var(--home-parallax-rotation, 0deg));
      transform-origin: center;
    }

    #view-home .home-watermark-grutto {
      top: 40px;
      right: 48px;
      width: 208px;
    }

    #view-home .home-watermark-eekhoorn {
      bottom: 40px;
      left: 24px;
      width: 224px;
      opacity: 0.06;
    }

    #view-home .home-watermark-noordse-woelmuis {
      top: 40px;
      right: 32px;
      width: 144px;
      opacity: 0.06;
    }

    #view-home .home-watermark-zandhagedis {
      right: 12px;
      bottom: 4px;
      width: 208px;
      opacity: 0.1;
    }

    #view-home .home-share-card {
      isolation: isolate;
      overflow: hidden;
    }

    #view-home .home-share-copy,
    #view-home .home-share-action {
      position: relative;
      z-index: 1;
    }

    #view-home .home-hero-accent {
      transform: translate3d(0, var(--home-parallax-y, 0px), 0);
    }

    #view-home .home-parallax-active,
    body > .site-footer .home-footer-decorations .home-parallax-active {
      will-change: transform;
    }

    body > .site-footer > .home-footer-decorations {
      display: none;
    }

    body:has(#view-home:not([hidden])) > .site-footer {
      position: relative;
      isolation: isolate;
      overflow: hidden;
    }

    body:has(#view-home:not([hidden])) > .site-footer
      > .home-footer-decorations {
      position: absolute;
      inset: 0;
      z-index: 0;
      display: block;
      width: 100%;
      height: 100%;
      max-width: none;
      margin: 0;
      padding: 0;
      overflow: hidden;
      pointer-events: none;
      user-select: none;
    }

    body:has(#view-home:not([hidden])) > .site-footer
      > :not(.home-footer-decorations) {
      position: relative;
      z-index: 1;
    }

    body > .site-footer .home-footer-decorations .home-watermark.home-watermark-footer {
      bottom: 16px;
      color: #FFFFFF;
      fill: #FFFFFF;
      opacity: 0.06;
    }

    body > .site-footer .home-watermark-footer-left {
      left: 24px;
      width: 128px;
    }

    body > .site-footer .home-watermark-footer-right {
      right: 24px;
      width: 96px;
    }

    /* Reveals worden pas door de observer geactiveerd. */
    #view-home [data-home-reveal] {
      --home-reveal-y: 0px;
      --home-hover-y: 0px;
      opacity: 1;
      transform: translate3d(
        0,
        calc(var(--home-reveal-y, 0px) + var(--home-hover-y, 0px)),
        0
      );
      transition: opacity 500ms ease-out, transform 500ms ease-out;
    }

    #view-home [data-home-reveal="pending"] {
      --home-reveal-y: 16px;
      opacity: 0;
    }

    #view-home .home-ambassador-card[data-home-reveal],
    #view-home .home-featured-card[data-home-reveal] {
      transform: translate3d(
        0,
        calc(var(--home-reveal-y, 0px) + var(--home-hover-y, 0px)),
        0
      );
      transition: opacity 500ms ease-out, transform 500ms ease-out,
                  box-shadow 300ms ease-out;
    }

    #view-home .home-featured-card {
      transition: transform 300ms ease-out, box-shadow 300ms ease-out;
    }

    #view-home .home-featured-card:hover {
      transform: translateY(-4px);
      box-shadow: 0 12px 28px rgb(27 54 76 / 13%);
    }

    #view-home .home-ambassador-card:hover,
    #view-home .home-featured-card:hover {
      --home-hover-y: -4px;
    }

    #view-home .home-ambassador-card[data-home-reveal]:hover,
    #view-home .home-featured-card[data-home-reveal]:hover {
      transform: translate3d(
        0,
        calc(var(--home-reveal-y, 0px) + var(--home-hover-y, 0px)),
        0
      );
    }

    #view-home .home-ambassador-card[data-home-reveal="visible"],
    #view-home .home-featured-card[data-home-reveal="visible"] {
      transition: opacity 500ms ease-out, transform 300ms ease-out,
                  box-shadow 300ms ease-out;
    }

    #view-home [data-home-reveal]:focus-within {
      opacity: 1;
      transform: translate3d(0, var(--home-hover-y, 0px), 0);
      transition: none;
    }

    @media (max-width: 767px) {
      #view-home .home-watermark-grutto { width: 160px; right: 24px; }
      #view-home .home-watermark-eekhoorn { width: 176px; left: 8px; }
      #view-home .home-watermark-noordse-woelmuis { width: 112px; right: 16px; }
      body > .site-footer .home-watermark-footer-left {
        left: 24px;
        bottom: 16px;
        width: 80px;
      }
      body > .site-footer .home-watermark-footer-right {
        right: 24px;
        bottom: 16px;
        width: 64px;
      }
      #view-home .home-watermark-zandhagedis { width: 160px; }
    }

    @media (prefers-reduced-motion: reduce) {
      #view-home [data-home-parallax],
      #view-home [data-home-reveal],
      #view-home .home-ambassador-card:hover,
      #view-home .home-featured-card:hover {
        opacity: 1 !important;
        transform: none !important;
        transition: none !important;
        will-change: auto !important;
      }
      #view-home .home-watermark { opacity: 0.07 !important; }
      #view-home .home-watermark-eekhoorn,
      #view-home .home-watermark-noordse-woelmuis { opacity: 0.06 !important; }
      #view-home .home-watermark-zandhagedis { opacity: 0.1 !important; }
      body > .site-footer .home-footer-decorations [data-home-parallax] {
        transform: none !important;
        transition: none !important;
        will-change: auto !important;
      }
    }

    @media print {
      #view-home .home-watermark,
      body > .site-footer > .home-footer-decorations {
        display: none !important;
      }
      #view-home [data-home-parallax],
      #view-home [data-home-reveal] {
        opacity: 1 !important;
        transform: none !important;
        transition: none !important;
      }
    }

    @keyframes slowFloat {
      0% { transform: translateY(0px) rotate(0deg); }
      100% { transform: translateY(-8px) rotate(2deg); }
    }

    #view-home .home-watermark > .home-watermark-art,
    body > .site-footer .home-footer-decorations .home-watermark-art {
      display: block;
      width: 100%;
      height: auto;
      overflow: visible;
      transform-origin: center;
      pointer-events: none;
      user-select: none;
      animation: slowFloat 8s ease-in-out infinite alternate;
      animation-play-state: paused;
    }

    #view-home .home-parallax-active > .home-watermark-art,
    body > .site-footer .home-footer-decorations .home-parallax-active > .home-watermark-art {
      animation-play-state: running;
    }

    @media (prefers-reduced-motion: reduce) {
      #view-home .home-watermark-art,
      body > .site-footer .home-footer-decorations .home-watermark-art {
        animation: none !important;
        transform: none !important;
      }
    }

    @media print {
      #view-home .home-watermark-art,
      body > .site-footer .home-footer-decorations .home-watermark-art {
        animation: none !important;
        transform: none !important;
      }
    }

    /* De CTA-hagedis heeft een eigen route, los van scroll-parallax. */
    #view-home .home-share-card {
      position: relative;
      overflow: hidden;
      isolation: isolate;
    }

    #view-home .home-share-card > .home-share-copy,
    #view-home .home-share-card > .home-share-action {
      position: relative;
      z-index: 10;
    }

    @keyframes lizardRoute {
      0% {
        transform: translate3d(0, 0, 0);
        opacity: 0;
      }
      6% { opacity: 0.1; }
      92% { opacity: 0.1; }
      100% {
        transform: translate3d(
          var(--lizard-route-x, 0px), var(--lizard-route-y, 0px), 0
        );
        opacity: 0;
      }
    }

    @keyframes walkStep {
      0% { transform: rotate(-20deg); }
      100% { transform: rotate(20deg); }
    }

    @keyframes lizardTailSway {
      0% { transform: rotate(10deg); }
      100% { transform: rotate(-10deg); }
    }

    @keyframes lizardHeadSway {
      0% { transform: rotate(-4deg); }
      100% { transform: rotate(4deg); }
    }

    @keyframes lizardTailTip {
      0% { transform: rotate(-5deg); }
      100% { transform: rotate(5deg); }
    }

    #view-home .home-share-card > .home-walking-lizard {
      position: absolute;
      z-index: 0;
      left: -12%;
      right: auto;
      bottom: 5%;
      top: auto;
      width: 208px;
      max-width: none;
      color: #1B364C;
      opacity: 0;
      pointer-events: none;
      user-select: none;
      -webkit-user-select: none;
      transform-origin: center;
      animation: lizardRoute 20s linear infinite;
      animation-play-state: paused;
    }

    #view-home .home-lizard-bearing {
      width: 100%;
      transform: rotate(-12deg);
      transform-origin: center;
    }

    #view-home .home-walking-lizard-art {
      display: block;
      width: 100%;
      height: auto;
      overflow: visible;
      pointer-events: none;
      user-select: none;
    }

    #view-home .home-lizard-body { transform: none; }

    #view-home .home-lizard-head {
      transform-box: view-box;
      transform-origin: 130px 40px;
      animation: lizardHeadSway 0.7s ease-in-out infinite alternate;
      animation-play-state: paused;
    }

    #view-home .home-lizard-tail {
      transform-box: view-box;
      transform-origin: 70px 40px;
      animation: lizardTailSway 0.7s ease-in-out infinite alternate;
      animation-play-state: paused;
    }

    #view-home .home-lizard-tail-tip {
      transform-box: view-box;
      transform-origin: 40px 46px;
      animation: lizardTailTip 0.7s ease-in-out infinite alternate;
      animation-play-state: paused;
    }

    #view-home .home-lizard-step-a,
    #view-home .home-lizard-step-b {
      transform-box: view-box;
      animation: walkStep 0.7s ease-in-out infinite alternate;
      animation-play-state: paused;
    }

    #view-home .home-lizard-step-b { animation-direction: alternate-reverse; }

    #view-home .home-walking-lizard.home-lizard-running,
    #view-home .home-lizard-running .home-lizard-head,
    #view-home .home-lizard-running .home-lizard-tail,
    #view-home .home-lizard-running .home-lizard-tail-tip,
    #view-home .home-lizard-running .home-lizard-step-a,
    #view-home .home-lizard-running .home-lizard-step-b {
      animation-play-state: running;
    }

    @media (max-width: 640px) {
      #view-home .home-share-card > .home-walking-lizard { width: 160px; }
    }

    @media (prefers-reduced-motion: reduce) {
      #view-home .home-share-card > .home-walking-lizard {
        left: auto;
        right: 16px;
        top: auto;
        bottom: 12px;
        opacity: 0.1 !important;
      }
      #view-home .home-walking-lizard,
      #view-home .home-walking-lizard * {
        animation: none !important;
        transform: none !important;
        will-change: auto !important;
      }
    }

    @media print {
      #view-home .home-walking-lizard { display: none !important; }
    }

    #view-home > section,
    #view-home .home-hero-accent,
    #view-home .home-share-card {
      position: relative;
      overflow: hidden;
    }

    #view-home .home-hero-accent { isolation: isolate; }

    #view-home .home-hero-accent > :not(.home-hero-mouse),
    #view-home .home-hero-accent .home-action {
      position: relative;
      z-index: 10;
    }

    body > .site-footer .home-watermark-footer-center {
      left: 50%;
      bottom: 16px;
      width: 104px;
    }


    /* Alleen de bestaande header van de homepage krijgt deze presentatie. */
    body > .site-header[data-home-editorial] {
      position: sticky;
      top: 0;
      z-index: 50;
      width: 100%;
      padding: 0;
      border: 0;
      border-bottom: 1px solid rgb(27 54 76 / 10%);
      border-radius: 0;
      background: rgb(255 255 255 / 94%);
      color: #1B364C;
      backdrop-filter: blur(8px);
      -webkit-backdrop-filter: blur(8px);
    }
    body > .site-header[data-home-editorial][data-editorial-scrolled="true"] {
      background: #FFFFFF;
      box-shadow: 0 2px 8px rgb(27 54 76 / 8%);
    }
    body > .site-header[data-home-editorial] *,
    body > .site-header[data-home-editorial] *::before,
    body > .site-header[data-home-editorial] *::after { box-sizing: border-box; }
    body > .site-header[data-home-editorial] [hidden] { display: none !important; }
    body > .site-header[data-home-editorial] .editorial-topbar {
      min-height: 10px;
      border-bottom: 1px solid rgb(27 54 76 / 7%);
      background: #FFFFFF;
    }
    body > .site-header[data-home-editorial] .editorial-utilities {
      display: flex;
      align-items: center;
      justify-content: flex-end;
      flex-wrap: wrap;
      gap: 4px 20px;
      max-width: 1152px;
      margin: 0 auto;
      padding: 0 24px;
    }
    body > .site-header[data-home-editorial] .editorial-utilities a,
    body > .site-header[data-home-editorial] .editorial-utilities button {
      display: inline-flex;
      align-items: center;
      min-height: 28px;
      margin: 0;
      padding: 3px 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      color: rgb(27 54 76 / 70%);
      font: 400 11px/1.5 var(--font-body, system-ui, sans-serif);
      text-decoration: none;
    }
    body > .site-header[data-home-editorial] .editorial-mainrow {
      position: relative;
      display: grid;
      grid-template-columns: auto minmax(0, 1fr) auto;
      align-items: center;
      gap: 24px;
      max-width: 1152px;
      min-height: 76px;
      margin: 0 auto;
      padding: 10px 24px;
    }
    body > .site-header[data-home-editorial] .editorial-mainrow > .site-logo {
      display: inline-flex;
      align-items: center;
      gap: 10px;
      min-width: 0;
      max-width: 240px;
      margin: 0;
      color: #1B364C;
      text-decoration: none;
      font-size: 17px;
      line-height: 1.2;
    }
    body > .site-header[data-home-editorial] .site-logo svg { flex: 0 0 30px; }
    body > .site-header[data-home-editorial] .editorial-navigation {
      display: flex;
      align-items: center;
      justify-content: center;
      flex-wrap: nowrap;
      gap: 4px 18px;
      min-width: 0;
      margin: 0;
      padding: 0;
    }
    body > .site-header[data-home-editorial] .editorial-navigation > a,
    body > .site-header[data-home-editorial] .editorial-navigation summary {
      display: inline-flex;
      align-items: center;
      min-height: 44px;
      margin: 0;
      padding: 8px 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      color: #1B364C;
      font: 400 14px/1.4 var(--font-body, system-ui, sans-serif);
      white-space: nowrap;
      text-decoration: none;
      cursor: pointer;
      list-style: none;
    }
    body > .site-header[data-home-editorial] summary::-webkit-details-marker { display: none; }
    body > .site-header[data-home-editorial] summary::marker { content: ""; }
    body > .site-header[data-home-editorial] .editorial-navigation > a:hover,
    body > .site-header[data-home-editorial] .editorial-navigation a[aria-current="page"] {
      text-decoration: underline;
      text-underline-offset: 6px;
    }
    body > .site-header[data-home-editorial] .editorial-mainrow > .editorial-start {
      display: inline-flex;
      align-items: center;
      justify-content: center;
      width: auto;
      min-height: 44px;
      margin: 0;
      padding: 11px 18px;
      border: 1px solid #1B364C;
      border-radius: 0;
      background: #1B364C;
      color: #FFFFFF;
      font: 600 13px/1.4 var(--font-body, system-ui, sans-serif);
      text-decoration: none;
      white-space: nowrap;
    }
    body > .site-header[data-home-editorial] .editorial-start:hover { filter: brightness(1.12); }
    body > .site-header[data-home-editorial] .editorial-dropdown { position: static; margin: 0; }
    body > .site-header[data-home-editorial] .editorial-dropdown summary::after {
      content: "⌄";
      margin-left: 7px;
      font-size: 12px;
    }
    body > .site-header[data-home-editorial] .editorial-dropdown-panel {
      position: absolute;
      top: 100%;
      left: 50%;
      z-index: 1;
      display: grid;
      grid-template-columns: minmax(0, 1.2fr) minmax(0, 1fr);
      gap: 30px;
      width: min(720px, calc(100vw - 32px));
      max-height: min(520px, 70dvh);
      overflow-y: auto;
      padding: 26px;
      border: 1px solid rgb(27 54 76 / 10%);
      border-radius: 0;
      background: #FFFFFF;
      box-shadow: 0 10px 25px rgb(27 54 76 / 12%);
      transform: translateX(-50%);
    }
    body > .site-header[data-home-editorial] .editorial-dropdown:not([open]) .editorial-dropdown-panel {
      display: none;
    }
    body > .site-header[data-home-editorial] .editorial-dropdown-links a {
      display: block;
      width: 100%;
      margin: 0;
      padding: 10px 0;
      border: 0;
      border-radius: 0;
      background: transparent;
      color: #1B364C;
      font: 400 14px/1.5 var(--font-body, system-ui, sans-serif);
      white-space: normal;
      text-decoration: none;
    }
    body > .site-header[data-home-editorial] .editorial-dropdown-note {
      padding-left: 24px;
      border-left: 1px solid rgb(27 54 76 / 12%);
      color: rgb(27 54 76 / 75%);
      font-size: 13px;
      line-height: 1.7;
    }
    body > .site-header[data-home-editorial] .editorial-dropdown-note a {
      display: inline-block;
      padding: 8px 0;
      color: #1B364C;
      text-underline-offset: 4px;
    }
    body > .site-header[data-home-editorial] :focus-visible {
      outline: 2px solid #1B364C;
      outline-offset: 4px;
    }
    body > .site-header[data-home-editorial] .editorial-start:focus-visible { outline-offset: 3px; }
    body > .site-header[data-home-editorial] .editorial-menu-toggle {
      min-height: 44px;
      margin: 0;
      padding: 8px 10px;
      border: 1px solid rgb(27 54 76 / 30%);
      border-radius: 0;
      background: #FFFFFF;
      color: #1B364C;
      font: 400 13px/1.4 var(--font-body, system-ui, sans-serif);
      cursor: pointer;
    }
    @media (max-width: 1100px) and (min-width: 901px) {
      body > .site-header[data-home-editorial] .editorial-mainrow { gap: 16px; }
      body > .site-header[data-home-editorial] .editorial-navigation { gap: 12px; }
      body > .site-header[data-home-editorial] .editorial-navigation > a,
      body > .site-header[data-home-editorial] .editorial-navigation summary { font-size: 13px; }
      body > .site-header[data-home-editorial] .editorial-mainrow > .site-logo { font-size: 15px; }
    }
    @media (max-width: 900px) {
      body > .site-header[data-home-editorial] .editorial-mainrow {
        grid-template-columns: minmax(0, 1fr) auto auto;
        gap: 8px;
        padding: 10px 16px;
      }
      body > .site-header[data-home-editorial] .editorial-mainrow > .site-logo { grid-column: 1; grid-row: 1; font-size: 14px; }
      body > .site-header[data-home-editorial] .site-logo span { white-space: normal; }
      body > .site-header[data-home-editorial] .editorial-menu-toggle { grid-column: 2; grid-row: 1; }
      body > .site-header[data-home-editorial] .editorial-mainrow > .editorial-start {
        grid-column: 3; grid-row: 1; padding: 10px 12px; font-size: 12px;
      }
      body > .site-header[data-home-editorial] .editorial-navigation {
        grid-column: 1 / -1;
        display: flex;
        flex-direction: column;
        align-items: stretch;
        gap: 0;
        max-height: calc(100dvh - 130px);
        overflow-y: auto;
        padding: 12px 0;
        border-top: 1px solid rgb(27 54 76 / 12%);
      }
      body > .site-header[data-home-editorial] .editorial-dropdown-panel {
        position: static;
        grid-template-columns: minmax(0, 1fr);
        gap: 16px;
        width: 100%;
        max-height: none;
        padding: 16px;
        box-shadow: none;
        transform: none;
      }
      body > .site-header[data-home-editorial] .editorial-dropdown-note {
        padding: 12px 0 0;
        border-left: 0;
        border-top: 1px solid rgb(27 54 76 / 12%);
      }
    }
    @media print { body > .site-header[data-home-editorial] { display: none !important; } }

    @keyframes heroMouseRoute {
      0% { transform: translate3d(0, 0, 0); opacity: 0; }
      6%, 94% { opacity: 0.14; }
      100% { transform: translate3d(var(--mouse-route-x, 0px), 0, 0); opacity: 0; }
    }
    @keyframes mouseScurry {
      0% { transform: translateY(0); }
      100% { transform: translateY(-1.5px); }
    }
    @keyframes mouseTailWiggle {
      0% { transform: rotate(-6deg); }
      100% { transform: rotate(6deg); }
    }
    #view-home .home-hero-accent > .home-hero-mouse {
      position: absolute;
      z-index: 0;
      left: -10%;
      right: auto;
      bottom: 6px;
      width: 64px;
      color: #1B364C;
      opacity: 0;
      pointer-events: none;
      user-select: none;
      -webkit-user-select: none;
      animation: heroMouseRoute 20s linear infinite;
      animation-play-state: paused;
    }
    #view-home .home-mouse-scurry {
      width: 100%;
      animation: mouseScurry 0.45s ease-in-out infinite alternate;
      animation-play-state: paused;
    }
    #view-home .home-hero-mouse-art {
      display: block;
      width: 100%;
      height: auto;
      overflow: visible;
      pointer-events: none;
      user-select: none;
    }
    #view-home .home-mouse-tail {
      transform-box: view-box;
      transform-origin: 72px 120px;
      animation: mouseTailWiggle 0.45s ease-in-out infinite alternate;
      animation-play-state: paused;
    }
    #view-home .home-hero-mouse.home-mouse-running,
    #view-home .home-mouse-running .home-mouse-scurry,
    #view-home .home-mouse-running .home-mouse-tail { animation-play-state: running; }
    @media (max-width: 767px) {
      #view-home .home-hero-accent > .home-hero-mouse { width: 56px; bottom: 4px; }
    }
    @media (prefers-reduced-motion: reduce) {
      #view-home .home-hero-accent > .home-hero-mouse {
        left: auto;
        right: 12px;
        bottom: 6px;
        opacity: 0.14 !important;
      }
      #view-home .home-hero-mouse,
      #view-home .home-hero-mouse * {
        animation: none !important;
        transform: none !important;
      }
    }
    @media print { #view-home .home-hero-mouse { display: none !important; } }
  `;
}

function createHero(projects) {
  const section = createElement("section", "home-video-hero");
  section.setAttribute("aria-labelledby", "home-title");

  const media = createElement("div", "home-video-media");
  media.setAttribute("aria-hidden", "true");

  const fallbackProject = projects.find(project => (
    project.hoofdfoto &&
    typeof project.hoofdfoto.url === "string" &&
    project.hoofdfoto.url.trim()
  ));

  if (fallbackProject) {
    const image = createElement("img", "home-video-fallback");
    image.alt = "";
    image.decoding = "async";
    image.loading = "eager";
    image.addEventListener("error", () => {
      image.hidden = true;
    }, { once: true });
    image.src = fallbackProject.hoofdfoto.url;
    media.append(image);
  }

  const video = createElement("video", "home-video-background");
  video.muted = true;
  video.defaultMuted = true;
  video.loop = true;
  video.playsInline = true;
  video.preload = "metadata";
  video.setAttribute("muted", "");
  video.setAttribute("playsinline", "");
  video.setAttribute("aria-hidden", "true");
  video.setAttribute("tabindex", "-1");
  if (fallbackProject) video.poster = fallbackProject.hoofdfoto.url;
  video.src = HERO_VIDEO_URL;

  media.append(video, createElement("div", "home-video-overlay"));

  const content = createElement("div", "home-inner home-video-content");
  const title = createElement(
    "h1", "", "Bouw een project waar je straks trots op bent."
  );
  title.id = "home-title";

  const accentRow = createElement("div", "home-inner home-hero-accent-row");
  const accent = createElement("aside", "home-hero-accent");
  accent.setAttribute("aria-label", "Begin met Projectstart");
  accent.setAttribute("data-home-parallax", "15");
  const introduction = createElement(
    "p", "home-video-intro",
    "Ontdek in 5 minuten hoe jouw plan en de natuur elkaar versterken. " +
    "Zonder inlog of kennis van de natuur."
  );

  const actions = createElement("div", "home-video-actions");
  actions.append(
    createLink(
      "Projectstart →", PROJECT_CARDS_URL,
      "home-action home-action-navy"
    ),
    createLink(
      "Spiek bij andere projecten →", "#projects",
      "home-action home-action-outline-navy"
    )
  );
  content.append(title);
  accent.append(createHeroMouse(), introduction, actions);
  accentRow.append(accent);

  const controls = createElement("div", "home-video-controls");
  const toggleButton = createElement(
    "button", "home-video-toggle", "Video afspelen"
  );
  toggleButton.type = "button";
  toggleButton.setAttribute("aria-label", "Achtergrondvideo afspelen");
  controls.append(toggleButton);

  const status = createElement("p", "home-video-status");
  status.setAttribute("role", "status");
  status.setAttribute("aria-live", "polite");
  section.append(media, content, accentRow, controls, status);

  function initialize(container) {
    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    );
    let userPaused = false;
    let playbackBlocked = false;
    let videoFailed = false;
    let destroyed = false;

    function updateButton() {
      toggleButton.textContent = video.paused
        ? "Video afspelen" : "Video pauzeren";
      toggleButton.setAttribute(
        "aria-label",
        video.paused
          ? "Achtergrondvideo afspelen" : "Achtergrondvideo pauzeren"
      );
    }

    function attemptPlayback() {
      const promise = video.play();
      if (promise && typeof promise.catch === "function") {
        promise.catch(error => {
          if (destroyed || error.name === "AbortError" || videoFailed) return;
          playbackBlocked = true;
          status.textContent =
            "De achtergrondvideo is niet automatisch gestart. " +
            "Gebruik de afspeelknop om deze te starten.";
          updateButton();
        });
      }
    }

    function syncPlayback() {
      if (destroyed) return;
      video.hidden = reducedMotion.matches || videoFailed;
      toggleButton.hidden = reducedMotion.matches || videoFailed;
      const shouldPlay =
        !container.hidden && !document.hidden && section.isConnected &&
        !reducedMotion.matches && !videoFailed &&
        !userPaused && !playbackBlocked;
      if (shouldPlay) attemptPlayback();
      else video.pause();
      updateButton();
    }

    function handleToggle() {
      if (videoFailed || reducedMotion.matches) return;
      if (video.paused) {
        userPaused = false;
        playbackBlocked = false;
        status.textContent = "";
        attemptPlayback();
      } else {
        userPaused = true;
        video.pause();
      }
    }

    function handleError() {
      videoFailed = true;
      video.pause();
      video.hidden = true;
      toggleButton.hidden = true;
      status.textContent =
        "De achtergrondvideo kan niet worden afgespeeld. " +
        "De pagina blijft beschikbaar met een stilstaande achtergrond.";
    }

    function handleMotionChange() {
      playbackBlocked = false;
      status.textContent = "";
      syncPlayback();
    }

    toggleButton.addEventListener("click", handleToggle);
    video.addEventListener("play", updateButton);
    video.addEventListener("pause", updateButton);
    video.addEventListener("error", handleError);
    reducedMotion.addEventListener("change", handleMotionChange);
    document.addEventListener("visibilitychange", syncPlayback);

    const observer = new MutationObserver(syncPlayback);
    observer.observe(container, {
      attributes: true,
      attributeFilter: ["hidden", "class", "style"]
    });

    if (video.error) handleError();
    syncPlayback();

    return function cleanup() {
      destroyed = true;
      observer.disconnect();
      video.pause();
      toggleButton.removeEventListener("click", handleToggle);
      video.removeEventListener("play", updateButton);
      video.removeEventListener("pause", updateButton);
      video.removeEventListener("error", handleError);
      reducedMotion.removeEventListener("change", handleMotionChange);
      document.removeEventListener("visibilitychange", syncPlayback);
    };
  }

  return { section, initialize };
}

function createRoadmapSection() {
  const section = createElement("section", "home-roadmap");
  section.setAttribute("aria-labelledby", "home-roadmap-title");
  const inner = createElement("div", "home-inner");
  const heading = createElement("div", "home-roadmap-heading");
  const title = createEditorialHeading(
    "home-roadmap-title", "Hoe & waarom", "in 5 minuten", "home-roadmap-title"
  );

  heading.append(
    createElement("p", "home-roadmap-eyebrow", "HOE & WAAROM"),
    title,
    createElement(
      "p", "home-roadmap-intro",
      "Dit platform is gemaakt zodat je aan het begin van elk project " +
      "makkelijk een kans voor de natuur meeneemt — zonder dikke " +
      "rapporten, inlog of kennis van de natuur."
    )
  );

  const steps = createElement("ol", "home-roadmap-steps");
  [
    {
      title: "Kies een landschap",
      text: "Pak de kaart die past bij de plek van jouw plan."
    },
    {
      title: "Kies jouw moment",
      text: "Algemeen, subsidie of aanbesteding? Zie direct waar je het verschil maakt."
    },
    {
      title: "Spreek 1 ding af",
      text: "Kopieer je aantekeningen direct naar je eigen agenda of notulen."
    }
  ].forEach((step, index) => {
    const item = createElement("li", "home-roadmap-step");
    const number = createElement(
      "span", "home-roadmap-number", String(index + 1).padStart(2, "0")
    );
    number.setAttribute("aria-hidden", "true");
    item.append(
      number,
      createElement("h3", "home-roadmap-step-title", step.title),
      createElement("p", "home-roadmap-step-text", step.text)
    );
    steps.append(item);
  });

  const values = createElement("ul", "home-value-strip");
  values.setAttribute("aria-label", "Praktisch aan de slag");

  [
    "Geen inlog of nieuwe software",
    "Klaar in 5 minuten",
    "Direct bruikbaar in Teams of op tafel"
  ].forEach(text => {
    const item = createElement("li", "home-value-item");
    const check = createElement("span", "home-value-check", "✓");
    check.setAttribute("aria-hidden", "true");
    item.append(check, createElement("span", "", text));
    values.append(item);
  });

  inner.append(heading, steps, values);
  section.append(createWatermark("grutto"), inner);
  return section;
}

function createAmbassadorTeaserSection() {
  const section = createElement("section", "home-ambassador-teaser");
  section.setAttribute("aria-labelledby", "home-ambassador-title");
  const inner = createElement("div", "home-inner");
  const heading = createElement("div", "home-ambassador-heading");
  const title = createEditorialHeading(
    "home-ambassador-title", "Projectstart", "met de natuur"
  );

  heading.append(
    createElement(
      "p", "home-ambassador-eyebrow", "PROJECTSTART MET DE NATUUR"
    ),
    title,
    createElement(
      "p", "home-ambassador-intro",
      "Welk landschap raakt jouw plan? Kies een kaart en zie " +
      "waar jouw project het verschil maakt."
    )
  );

  const grid = createElement("div", "home-ambassador-grid");
  FEATURED_AMBASSADORS.forEach(animal => {
    const url =
      `${PROJECT_START_URL}?kaart=${encodeURIComponent(animal.id)}` +
      "#ambassadeurskaarten";
    const card = createLink("", url, "home-ambassador-card");
    card.setAttribute(
      "aria-label",
      `${animal.name} — ${animal.trigger} Open de ambassadeurskaart.`
    );

    const image = createElement("img", "home-ambassador-image");
    image.src = animal.image;
    image.alt = `${animal.name} in een geïllustreerd leefgebied.`;
    image.width = 864;
    image.height = 1152;
    image.loading = "lazy";
    image.decoding = "async";

    const body = createElement("div", "home-ambassador-card-body");
    body.append(
      createElement("h3", "home-ambassador-name", animal.name),
      createElement("span", "home-ambassador-habitat", animal.habitat),
      createElement("span", "home-ambassador-trigger", animal.trigger)
    );
    card.append(image, body);
    grid.append(card);
  });

  const links = createElement("nav", "home-ambassador-links");
  links.setAttribute("aria-label", "Meer ambassadeurskaarten");
  links.append(
    createLink(
      "Bekijk alle 8 kaarten →", PROJECT_CARDS_URL,
      "home-ambassador-text-link"
    ),
    createLink(
      "Of laat je verrassen →", PROJECT_RANDOM_CARD_URL,
      "home-ambassador-text-link"
    )
  );

  inner.append(heading, grid, links);
  section.append(inner);
  return section;
}

function getShortProjectDescription(project) {
  const text = typeof project.samenvatting === "string"
    ? project.samenvatting.replace(/\s+/g, " ").trim() : "";
  if (!text) return "Bekijk dit praktijkvoorbeeld.";

  const firstSentence = text.match(/^.*?[.!?](?=\s|$)/u);
  const sentence = firstSentence ? firstSentence[0] : text;
  const maxLength = 170;
  if (sentence.length <= maxLength) return sentence;

  const fragment = sentence.slice(0, maxLength - 1);
  const lastSpace = fragment.lastIndexOf(" ");
  const shortened = lastSpace > 0 ? fragment.slice(0, lastSpace) : fragment;
  return shortened.replace(/[,:;.!?…-]+$/u, "") + "…";
}

function createFeaturedCard(project) {
  const article = createElement("article", "home-featured-card");
  const projectTitle = project.titel || "Project";
  const detailUrl = `#detail/${encodeURIComponent(project.id)}`;

  const figure = createElement("figure", "home-project-figure");

  if (project.hoofdfoto && project.hoofdfoto.url) {
    const image = createElement("img", "home-project-image");
    image.alt = project.hoofdfoto.alt || "";
    image.loading = "lazy";
    image.decoding = "async";
    image.addEventListener("error", () => {
      image.hidden = true;
      figure.setAttribute("role", "img");
      figure.setAttribute("aria-label", "Geen projectfoto beschikbaar.");
    }, { once: true });
    image.src = project.hoofdfoto.url;
    figure.append(image);
  } else {
    figure.setAttribute("role", "img");
    figure.setAttribute("aria-label", "Geen projectfoto beschikbaar.");
  }

  article.append(figure);
  const body = createElement("div", "home-project-body");
  const detailButton = createLink(
    "Bekijk project →", detailUrl,
    "home-action home-action-lime home-project-button"
  );
  detailButton.setAttribute("aria-label", `Bekijk project: ${projectTitle}`);
  const actions = createElement("div", "home-project-actions");
  actions.append(detailButton);
  body.append(
    createElement("h3", "home-project-title", projectTitle),
    createElement(
      "p", "home-project-description", getShortProjectDescription(project)
    ),
    actions
  );
  article.append(body);
  return article;
}

function createFeaturedSection(projects) {
  const section = createElement("section", "home-featured");
  section.setAttribute("aria-labelledby", "featured-projects-title");
  const inner = createElement("div", "home-inner");
  const heading = createElement("div", "home-featured-heading");
  const title = createEditorialHeading(
    "featured-projects-title", "Kijk eens", "wat anderen maakten"
  );
  heading.append(title);
  inner.append(heading);

  if (projects.length) {
    const grid = createElement("div", "home-projects-grid");
    projects.forEach(project => grid.append(createFeaturedCard(project)));
    inner.append(grid);
  } else {
    inner.append(createElement(
      "p", "home-projects-empty",
      "Er zijn momenteel geen uitgelichte projecten."
    ));
  }

  section.append(
    createWatermark("eekhoorn"), inner
  );
  return section;
}

function createSubmissionSection() {
  const section = createElement("section", "home-share");
  section.setAttribute("aria-labelledby", "share-project-title");
  const inner = createElement("div", "home-inner");
  const card = createElement("div", "home-share-card");
  const copy = createElement("div", "home-share-copy");
  const title = createEditorialHeading(
    "share-project-title", "Heb jij al een", "slimme oplossing?", "home-share-title"
  );

  copy.append(
    title,
    createElement(
      "p", "home-share-description",
      "Deel jouw praktijkvoorbeeld en inspireer andere projectleiders " +
      "om iets moois neer te zetten."
    )
  );
  card.append(
    createWalkingLizard(),
    copy,
    createLink(
      "Zet jouw project erbij →", "#submit",
      "home-action home-action-navy home-share-action"
    )
  );
  inner.append(card);
  section.append(inner);
  return section;
}

function initializeHomeMotion(container, footerDecorations = null) {
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  const revealTargets = [...container.querySelectorAll(
    ".home-editorial-title, .home-ambassador-card, .home-featured-card"
  )];
  const parallaxNodes = [
    ...container.querySelectorAll("[data-home-parallax]"),
    ...(footerDecorations?.layer.querySelectorAll("[data-home-parallax]") || [])
  ];
  const records = parallaxNodes.map(node => ({
    node,
    anchor: node.closest(
      ".home-roadmap, .home-featured, .home-share-card, .home-video-hero, .site-footer"
    ),
    range: Math.max(0, Number(node.getAttribute("data-home-parallax")) || 0),
    effectiveRange: Math.max(0, Number(node.getAttribute("data-home-parallax")) || 0),
    direction: Number(node.getAttribute("data-home-direction")) || 1,
    rotation: Number(node.getAttribute("data-home-rotation")) || 0,
    effectiveRotation: Number(node.getAttribute("data-home-rotation")) || 0,
    horizontal: Number(node.getAttribute("data-home-horizontal")) || 0,
    effectiveHorizontal: Number(node.getAttribute("data-home-horizontal")) || 0,
    currentX: null,
    lastX: null,
    currentOffset: null,
    currentRotation: null,
    lastOffset: null,
    lastRotation: null,
    fitVisible: true
  })).filter(record => record.anchor);
  const recordsByAnchor = new Map();
  for (const record of records) {
    if (!recordsByAnchor.has(record.anchor)) recordsByAnchor.set(record.anchor, []);
    recordsByAnchor.get(record.anchor).push(record);
  }
  const active = new Set();
  const revealed = new WeakSet();
  const revealTimers = new Map();
  let enabled = false;
  let disposed = false;
  let frame = 0;
  let revealObserver = null;
  let parallaxObserver = null;
  let layoutDirty = true;
  let lastFrameTime = 0;

  function showTarget(target, immediate = false) {
    revealed.add(target);
    revealObserver?.unobserve(target);
    const previous = target.getAttribute("data-home-reveal");
    if (immediate || reducedMotion.matches || !enabled) {
      if (revealTimers.has(target)) {
        window.clearTimeout(revealTimers.get(target));
        revealTimers.delete(target);
      }
      target.setAttribute("data-home-reveal", "visible");
      return;
    }
    if (previous === "visible" || previous === "revealing") return;
    target.setAttribute("data-home-reveal", "revealing");
    revealTimers.set(target, window.setTimeout(() => {
      target.setAttribute("data-home-reveal", "visible");
      revealTimers.delete(target);
    }, 500));
  }

  function showAll() {
    revealTargets.forEach(target => showTarget(target, true));
  }

  function localRect(rect, origin, gap = 4) {
    return {
      left: rect.left - origin.left - gap,
      right: rect.right - origin.left + gap,
      top: rect.top - origin.top - gap,
      bottom: rect.bottom - origin.top + gap
    };
  }

  function readProtectedRects(anchor, origin) {
    const rects = [];
    const walker = document.createTreeWalker(anchor, NodeFilter.SHOW_TEXT, {
      acceptNode(node) {
        if (!node.textContent.trim() || node.parentElement?.closest(
          ".home-watermark, .home-footer-decorations, .home-featured-card, script, style"
        )) return NodeFilter.FILTER_REJECT;
        return NodeFilter.FILTER_ACCEPT;
      }
    });
    while (walker.nextNode()) {
      const range = document.createRange();
      range.selectNodeContents(walker.currentNode);
      const revealParent = walker.currentNode.parentElement?.closest("[data-home-reveal]");
      const shift = revealParent
        ? new DOMMatrixReadOnly(getComputedStyle(revealParent).transform).m42 : 0;
      for (const rect of range.getClientRects()) {
        if (rect.width && rect.height) {
          const box = localRect(rect, origin);
          box.top -= shift;
          box.bottom -= shift;
          rects.push(box);
        }
      }
    }
    for (const element of anchor.querySelectorAll(
      ".home-featured-card, a, button, input, textarea, select"
    )) {
      if (element.closest(".home-footer-decorations")) continue;
      if (element.closest(".home-featured-card") &&
          !element.matches(".home-featured-card")) continue;
      const rect = element.getBoundingClientRect();
      if (rect.width && rect.height) {
        const box = localRect(rect, origin);
        if (element.matches(".home-featured-card")) {
          const shift = new DOMMatrixReadOnly(getComputedStyle(element).transform).m42;
          box.top -= shift;
          box.bottom -= shift;
        }
        rects.push(box);
      }
    }
    return rects;
  }

  function fitWatermarks() {
    layoutDirty = false;
    const wide = window.innerWidth >= 768;
    const scenes = new Map();
    const placements = [];
    const intersects = (a, b) => a.left < b.right && a.right > b.left &&
      a.top < b.bottom && a.bottom > b.top;

    for (const record of records) {
      const node = record.node;
      const shape = node.getAttribute("data-home-shape");
      if (!shape || shape === "zandhagedis") continue;
      if (!scenes.has(record.anchor)) {
        const box = record.anchor.getBoundingClientRect();
        scenes.set(record.anchor, {
          box, obstacles: readProtectedRects(record.anchor, box), used: []
        });
      }
      const scene = scenes.get(record.anchor);
      const W = scene.box.width, H = scene.box.height;
      if (!W || !H) continue;
      const footer = node.classList.contains("home-watermark-footer");
      const isLeft = footer
        ? node.classList.contains("home-watermark-footer-left")
        : shape === "eekhoorn";
      const isCenter = footer && node.classList.contains("home-watermark-footer-center");
      const isTop = !footer && shape !== "eekhoorn";
      const preferredWidth = footer
        ? (isCenter ? (wide ? 104 : 72)
          : isLeft ? (wide ? 128 : 80) : (wide ? 144 : 96))
        : shape === "grutto" ? (wide ? 208 : 160)
        : shape === "eekhoorn" ? (wide ? 224 : 176)
        : (wide ? 144 : 112);
      const xGap = footer ? 24
        : shape === "grutto" ? (wide ? 48 : 24)
        : shape === "eekhoorn" ? (wide ? 24 : 8)
        : (wide ? 32 : 16);
      const yGap = footer ? 16 : 40;
      const viewBox = HOME_WATERMARK_SHAPES[shape].viewBox.split(" ").map(Number);
      const ratio = viewBox[3] / viewBox[2];
      let placement = null;

      for (const minimum of [48, 24, 12]) {
        for (const edgeGap of [...new Set([yGap, Math.min(yGap, 8)])]) {
          const movements = [...new Set([
            record.range, 24, 16, 8, 4
          ])].filter(value => value <= record.range && value > 0);
          for (const movement of movements) {
            const widths = [...new Set([
              preferredWidth, 224, 192, 176, 160, 144, 128, 112,
              96, 80, 64, 56, 48, 40, 32, 24, 16, 12
            ])].filter(width => width <= preferredWidth && width >= minimum)
              .sort((a, b) => b - a);
            for (const rotation of [...new Set([record.rotation, 0])]) {
              for (const width of widths) {
                const height = width * ratio;
                const horizontal = rotation ? record.horizontal : 0;
                const angle = (rotation + 2) * Math.PI / 180;
                const dx = (width * Math.cos(angle) + height * Math.sin(angle) - width) / 2 + horizontal;
                const dy = (height * Math.cos(angle) + width * Math.sin(angle) - height) / 2 + 8;
                const x = isCenter ? (W - width) / 2
                  : isLeft ? Math.max(xGap, dx + 2)
                  : W - Math.max(xGap, dx + 2) - width;
                const lowY = movement + dy + 2;
                const highY = H - height - movement - dy - 2;
                if (highY < lowY) continue;
                const desiredY = isTop ? edgeGap : H - edgeGap - height;
                if (!footer && edgeGap === yGap &&
                    (shape === "grutto" || shape === "eekhoorn") &&
                    (desiredY < lowY || desiredY > highY)) continue;
                const y = Math.max(lowY, Math.min(highY, desiredY));
                const swept = {
                  left: x - dx, right: x + width + dx,
                  top: y - movement - dy, bottom: y + height + movement + dy
                };
                if (swept.left < 0 || swept.right > W || swept.top < 0 || swept.bottom > H) continue;
                if (scene.obstacles.some(rect => intersects(swept, rect))) continue;
                if (scene.used.some(rect => intersects(swept, rect))) continue;
                placement = { x, y, width, movement, rotation, horizontal, swept };
                break;
              }
              if (placement) break;
            }
            if (placement) break;
          }
          if (placement) break;
        }
        if (placement) break;
      }
      if (placement) scene.used.push(placement.swept);
      placements.push([record, placement]);
    }

    for (const [record, placement] of placements) {
      const node = record.node;
      record.fitVisible = Boolean(placement);
      node.style.visibility = placement ? "visible" : "hidden";
      if (!placement) {
        node.classList.remove("home-parallax-active");
        node.removeAttribute("data-home-effective-range");
        continue;
      }
      if (active.has(record)) node.classList.add("home-parallax-active");
      node.style.width = placement.width + "px";
      node.style.left = placement.x.toFixed(2) + "px";
      node.style.top = placement.y.toFixed(2) + "px";
      node.style.right = "auto";
      node.style.bottom = "auto";
      node.setAttribute("data-home-effective-range", String(placement.movement));
      record.effectiveRange = placement.movement;
      record.effectiveRotation = placement.rotation;
      record.effectiveHorizontal = placement.horizontal;
      node.setAttribute("data-home-effective-horizontal", String(placement.horizontal));
      node.setAttribute("data-home-effective-rotation", String(placement.rotation));
      if (record.currentOffset !== null) {
        record.currentOffset = Math.max(-record.effectiveRange,
          Math.min(record.effectiveRange, record.currentOffset));
        const value = record.currentOffset.toFixed(2) + "px";
        node.style.setProperty("--home-parallax-y", value);
        record.lastOffset = value;
      }
      if (record.currentRotation !== null) {
        record.currentRotation = Math.max(-record.effectiveRotation,
          Math.min(record.effectiveRotation, record.currentRotation));
        const value = record.currentRotation.toFixed(2) + "deg";
        node.style.setProperty("--home-parallax-rotation", value);
        record.lastRotation = value;
      }
      if (record.currentX !== null) {
        record.currentX = Math.max(-record.effectiveHorizontal,
          Math.min(record.effectiveHorizontal, record.currentX));
      }
      record.lastOffset = null;
      record.lastRotation = null;
      record.lastX = null;
    }
  }

  function updateFrame(timestamp) {
    frame = 0;
    if (!enabled || disposed || document.hidden || reducedMotion.matches) return;
    if (layoutDirty) fitWatermarks();
    const dt = lastFrameTime ? Math.min(64, timestamp - lastFrameTime) : 16;
    lastFrameTime = timestamp;
    const easing = 1 - Math.exp(-dt / 90);
    const bounds = new Map();
    const writes = [];
    let settling = false;

    for (const record of active) {
      if (!record.fitVisible) continue;
      if (!bounds.has(record.anchor)) {
        bounds.set(record.anchor, record.anchor.getBoundingClientRect());
      }
      const rect = bounds.get(record.anchor);
      let signed;
      if (record.node.hasAttribute("data-home-shape")) {
        const travel = record.anchor.classList.contains("site-footer")
          ? Math.max(1, Math.min(window.innerHeight, rect.height))
          : window.innerHeight + rect.height;
        const progress = Math.max(0, Math.min(1,
          (window.innerHeight - rect.top) / travel
        ));
        signed = (progress * 2 - 1) * record.direction;
      } else {
        const distance = (window.innerHeight / 2 - rect.top - rect.height / 2) * 0.08;
        signed = Math.max(-1, Math.min(1, distance / record.range));
      }
      const desiredY = signed * record.effectiveRange;
      const desiredRotation = signed * record.effectiveRotation;
      const desiredX = signed * record.effectiveHorizontal;
      if (record.currentX === null) record.currentX = desiredX;
      record.currentX += (desiredX - record.currentX) * easing;
      if (record.currentOffset === null) record.currentOffset = desiredY;
      if (record.currentRotation === null) record.currentRotation = desiredRotation;
      record.currentOffset += (desiredY - record.currentOffset) * easing;
      record.currentRotation += (desiredRotation - record.currentRotation) * easing;
      if (Math.abs(desiredX - record.currentX) > 0.025 ||
          Math.abs(desiredY - record.currentOffset) > 0.025 ||
          Math.abs(desiredRotation - record.currentRotation) > 0.01) settling = true;
      else {
        record.currentX = desiredX;
        record.currentOffset = desiredY;
        record.currentRotation = desiredRotation;
      }
      const y = record.currentOffset.toFixed(2) + "px";
      const rotation = record.currentRotation.toFixed(2) + "deg";
      const x = record.currentX.toFixed(2) + "px";
      if (x !== record.lastX || y !== record.lastOffset || rotation !== record.lastRotation) {
        writes.push([record, x, y, rotation]);
      }
    }

    for (const [record, x, y, rotation] of writes) {
      record.node.style.transform = `translate3d(${x}, ${y}, 0) rotate(${rotation})`;
      record.node.style.setProperty("--home-parallax-x", x);
      record.node.style.setProperty("--home-parallax-y", y);
      record.lastX = x;
      record.node.style.setProperty("--home-parallax-rotation", rotation);
      record.lastOffset = y;
      record.lastRotation = rotation;
    }
    if (settling) scheduleFrame();
    else lastFrameTime = 0;
  }

  function scheduleFrame() {
    if (!enabled || disposed || frame || (!active.size && !layoutDirty) || document.hidden) return;
    frame = window.requestAnimationFrame(updateFrame);
  }

  function stopMotion() {
    if (frame) window.cancelAnimationFrame(frame);
    frame = 0;
    enabled = false;
    revealObserver?.disconnect();
    parallaxObserver?.disconnect();
    revealObserver = null;
    parallaxObserver = null;
    active.clear();
    lastFrameTime = 0;
    for (const record of records) {
      record.node.style.removeProperty("transform");
      record.node.style.removeProperty("--home-parallax-x");
      record.node.style.removeProperty("--home-parallax-y");
      record.currentX = null;
      record.lastX = null;
      record.node.style.removeProperty("--home-parallax-rotation");
      record.node.classList.remove("home-parallax-active");
      record.lastOffset = null;
      record.lastRotation = null;
      record.currentOffset = null;
      record.currentRotation = null;
    }
    showAll();
  }

  function startMotion() {
    if (enabled || disposed) return;
    fitWatermarks();
    if (!("IntersectionObserver" in window)) {
      showAll();
      return;
    }
    enabled = true;
    revealObserver = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (entry.isIntersecting && entry.intersectionRatio >= 0.2) {
          showTarget(entry.target);
        }
      }
    }, { threshold: 0.2 });

    for (const target of revealTargets) {
      if (revealed.has(target) || target.getBoundingClientRect().bottom <= 0) {
        showTarget(target, true);
      } else {
        target.setAttribute("data-home-reveal", "pending");
        revealObserver.observe(target);
      }
    }

    parallaxObserver = new IntersectionObserver(entries => {
      if (!enabled) return;
      for (const entry of entries) {
        for (const record of recordsByAnchor.get(entry.target) || []) {
          if (entry.isIntersecting) {
            active.add(record);
            if (record.fitVisible) record.node.classList.add("home-parallax-active");
          } else {
            active.delete(record);
            record.node.classList.remove("home-parallax-active");
          }
        }
      }
      scheduleFrame();
    }, { rootMargin: "150px 0px", threshold: 0 });
    recordsByAnchor.forEach((items, anchor) => parallaxObserver.observe(anchor));
  }

  function syncMotion() {
    if (disposed) return;
    const visible = !container.hidden && !document.hidden &&
      container.isConnected && container.getClientRects().length > 0;
    if (visible && !reducedMotion.matches) startMotion();
    else if (enabled) stopMotion();
    else if (reducedMotion.matches) {
      fitWatermarks();
      showAll();
    }
  }

  function handleFocus(event) {
    const target = event.target.closest?.("[data-home-reveal]");
    if (target && container.contains(target)) showTarget(target, true);
  }

  const visibilityObserver = new MutationObserver(syncMotion);
  visibilityObserver.observe(container, {
    attributes: true,
    attributeFilter: ["hidden", "class", "style"]
  });
  function handleResize() {
    layoutDirty = true;
    if (enabled) scheduleFrame();
    else if (!container.hidden) fitWatermarks();
  }

  const sizeObserver = "ResizeObserver" in window
    ? new ResizeObserver(handleResize) : null;
  new Set(records.map(record => record.anchor))
    .forEach(anchor => sizeObserver?.observe(anchor));

  window.addEventListener("scroll", scheduleFrame, { passive: true });
  window.addEventListener("resize", handleResize, { passive: true });
  document.addEventListener("visibilitychange", syncMotion);
  reducedMotion.addEventListener("change", syncMotion);
  container.addEventListener("focusin", handleFocus);
  syncMotion();

  return function cleanup() {
    disposed = true;
    visibilityObserver.disconnect();
    sizeObserver?.disconnect();
    window.removeEventListener("scroll", scheduleFrame);
    window.removeEventListener("resize", handleResize);
    document.removeEventListener("visibilitychange", syncMotion);
    reducedMotion.removeEventListener("change", syncMotion);
    container.removeEventListener("focusin", handleFocus);
    stopMotion();
    revealTargets.forEach(target => target.removeAttribute("data-home-reveal"));
    footerDecorations?.layer.remove();
  };
}

function initializeWalkingLizard(container) {
  const walker = container.querySelector(".home-walking-lizard");
  const card = walker?.closest(".home-share-card");
  if (!walker || !card) return () => {};
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  let inView = !("IntersectionObserver" in window);
  let disposed = false;

  function updatePlayback() {
    if (disposed) return;
    const visible = !container.hidden && !document.hidden &&
      container.isConnected && container.getClientRects().length > 0;
    walker.classList.toggle(
      "home-lizard-running", visible && inView && !reducedMotion.matches
    );
  }

  function updateRoute() {
    if (disposed || !card.clientWidth || !card.clientHeight) return;
    walker.style.setProperty("--lizard-route-x", (card.clientWidth * 1.17) + "px");
    walker.style.setProperty("--lizard-route-y", (-card.clientHeight * 0.60) + "px");
  }

  const viewportObserver = "IntersectionObserver" in window
    ? new IntersectionObserver(entries => {
        inView = entries.some(entry => entry.isIntersecting);
        updatePlayback();
      }, { rootMargin: "80px 0px", threshold: 0.01 }) : null;
  const sizeObserver = "ResizeObserver" in window
    ? new ResizeObserver(updateRoute) : null;
  const visibilityObserver = new MutationObserver(updatePlayback);
  visibilityObserver.observe(container, {
    attributes: true, attributeFilter: ["hidden", "class", "style"]
  });
  viewportObserver?.observe(card);
  sizeObserver?.observe(card);
  window.addEventListener("resize", updateRoute, { passive: true });
  document.addEventListener("visibilitychange", updatePlayback);
  reducedMotion.addEventListener("change", updatePlayback);
  updateRoute();
  updatePlayback();

  return function cleanup() {
    disposed = true;
    viewportObserver?.disconnect();
    sizeObserver?.disconnect();
    visibilityObserver.disconnect();
    window.removeEventListener("resize", updateRoute);
    document.removeEventListener("visibilitychange", updatePlayback);
    reducedMotion.removeEventListener("change", updatePlayback);
    walker.classList.remove("home-lizard-running");
  };
}

function initializeEditorialHeader(container) {
  const header = document.querySelector("body > .site-header");
  const source = header?.querySelector(".header-inner");
  if (!header || !source || !source.querySelector(".site-logo")) return () => {};
  let teardown = null;

  function mount() {
    if (teardown) return;
    const abort = new AbortController();
    const signal = abort.signal;
    const undo = [];
    const logo = source.querySelector(".site-logo");
    const groups = [...source.querySelectorAll("details")].filter(node =>
      !node.matches(".site-menu") && node.querySelector("summary") &&
      node.querySelectorAll("a[href]").length > 1 &&
      !node.parentElement.closest("details:not(.site-menu)")
    );
    const links = [...source.querySelectorAll("a[href]")].filter(node =>
      node !== logo && !groups.some(group => group.contains(node))
    );
    const start = links.find(node => node.matches(".projectstart-menu-link") ||
      /projectstart/i.test(node.textContent)) ||
      createLink("Projectstart →", PROJECT_CARDS_URL);
    const utilities = links.filter(node => node !== start &&
      /^(contact|privacy|toegankelijkheid)$/i.test(node.textContent.trim())).slice(0, 3);
    const root = createElement("div", "editorial-header");
    const top = createElement("div", "editorial-topbar");
    const utilityNav = createElement("nav", "editorial-utilities");
    utilityNav.setAttribute("aria-label", "Servicenavigatie");
    top.append(utilityNav);
    const row = createElement("div", "editorial-mainrow");
    const nav = createElement("nav", "editorial-navigation");
    nav.id = "home-editorial-navigation";
    nav.setAttribute("aria-label", "Hoofdnavigatie");
    const toggle = createElement("button", "editorial-menu-toggle", "Menu");
    toggle.type = "button";
    toggle.setAttribute("aria-controls", nav.id);
    const compact = window.matchMedia("(max-width: 900px)");

    function move(node, parent) {
      if (node.parentNode) {
        const marker = document.createComment("editorial-header-position");
        node.before(marker);
        undo.push(() => marker.replaceWith(node));
      }
      parent.append(node);
    }

    const entryOrder = [...links.filter(link => link !== start && !utilities.includes(link)), ...groups]
      .sort((a, b) => a.compareDocumentPosition(b) & Node.DOCUMENT_POSITION_FOLLOWING ? -1 : 1);
    move(logo, row);
    row.append(toggle, nav);
    for (const link of utilities) move(link, utilityNav);
    for (const link of links) {
      if (link !== start && !utilities.includes(link)) move(link, nav);
    }
    for (const group of groups) {
      const originalChildren = [...group.childNodes];
      const originalClass = group.className;
      const wasOpen = group.open;
      const summary = group.querySelector("summary");
      const panel = createElement("div", "editorial-dropdown-panel");
      const list = createElement("div", "editorial-dropdown-links");
      const note = createElement("aside", "editorial-dropdown-note");
      const description = group.getAttribute("data-description") ||
        `Bekijk de onderdelen van ${summary.textContent.trim().toLocaleLowerCase("nl")}.`;
      note.append(createElement("p", "", description));
      const firstLink = group.querySelector("a[href]");
      if (firstLink) note.append(createLink("Bekijk het overzicht →", firstLink.getAttribute("href")));
      originalChildren.filter(node => node !== summary).forEach(node => list.append(node));
      panel.append(list, note);
      group.replaceChildren(summary, panel);
      group.classList.add("editorial-dropdown");
      group.open = false;
      const finePointer = window.matchMedia("(hover: hover) and (pointer: fine)");
      group.addEventListener("pointerenter", () => {
        if (finePointer.matches && !compact.matches) group.open = true;
      }, { signal });
      group.addEventListener("pointerleave", () => {
        if (finePointer.matches && !group.contains(document.activeElement)) group.open = false;
      }, { signal });
      summary.addEventListener("keydown", event => {
        if (event.key === "ArrowDown") {
          event.preventDefault(); group.open = true; firstLink?.focus();
        }
      }, { signal });
      move(group, nav);
      undo.push(() => {
        group.replaceChildren(...originalChildren);
        group.className = originalClass;
        group.open = wasOpen;
      });
    }
    nav.append(...entryOrder);
    const originalStartChildren = [...start.childNodes];
    const originalStartClass = start.className;
    start.replaceChildren(document.createTextNode("Projectstart →"));
    start.classList.add("editorial-start");
    move(start, row);
    undo.push(() => {
      start.replaceChildren(...originalStartChildren);
      start.className = originalStartClass;
    });
    // Existing utility buttons retain their original event listeners.
    for (const button of [...source.querySelectorAll("button")]) {
      if (!button.closest("summary") && !groups.some(group => group.contains(button))) {
        move(button, utilityNav);
      }
    }
    root.append(top, row);
    const oldHidden = source.hidden;
    source.hidden = true;
    header.append(root);
    header.setAttribute("data-home-editorial", "true");

    function mobileState(open = false) {
      nav.hidden = compact.matches && !open;
      toggle.hidden = !compact.matches;
      toggle.setAttribute("aria-expanded", String(compact.matches && open));
    }
    function closeDisclosures() {
      nav.querySelectorAll("details[open]").forEach(node => { node.open = false; });
    }
    function syncSize() { mobileState(); closeDisclosures(); }
    toggle.addEventListener("click", () => mobileState(nav.hidden), { signal });
    root.addEventListener("keydown", event => {
      if (event.key !== "Escape") return;
      const detail = event.target.closest("details[open]");
      if (detail) {
        detail.open = false; detail.querySelector("summary")?.focus();
      } else if (compact.matches && !nav.hidden) {
        mobileState(); toggle.focus();
      }
    }, { signal });
    root.addEventListener("click", event => {
      if (event.target.closest("a[href]")) { closeDisclosures(); mobileState(); }
    }, { signal });
    document.addEventListener("pointerdown", event => {
      if (!root.contains(event.target)) { closeDisclosures(); mobileState(); }
    }, { signal });
    root.addEventListener("focusout", () => {
      queueMicrotask(() => {
        if (!root.contains(document.activeElement)) { closeDisclosures(); mobileState(); }
      });
    }, { signal });
    let frame = 0;
    function updateScroll() {
      frame = 0;
      header.setAttribute("data-editorial-scrolled", String(window.scrollY > 12));
    }
    function scheduleScroll() {
      if (!frame) frame = requestAnimationFrame(updateScroll);
    }
    window.addEventListener("scroll", scheduleScroll, { passive: true, signal });
    compact.addEventListener("change", syncSize);
    mobileState(); updateScroll();
    teardown = () => {
      abort.abort();
      compact.removeEventListener("change", syncSize);
      if (frame) cancelAnimationFrame(frame);
      undo.reverse().forEach(restore => restore());
      root.remove();
      source.hidden = oldHidden;
      header.removeAttribute("data-home-editorial");
      header.removeAttribute("data-editorial-scrolled");
      teardown = null;
    };
  }
  function sync() {
    if (!container.hidden && container.isConnected && container.getClientRects().length) mount();
    else teardown?.();
  }
  const observer = new MutationObserver(sync);
  observer.observe(container, { attributes: true, attributeFilter: ["hidden", "class", "style"] });
  sync();
  return () => { observer.disconnect(); teardown?.(); };
}

export function renderHome() {
  const container = document.getElementById("view-home");
  if (!container) {
    throw new Error(
      "De homepage kan niet worden opgebouwd: #view-home ontbreekt."
    );
  }

  cleanupHeroMouse?.();
  cleanupHeroMouse = null;
  cleanupEditorialHeader?.();
  cleanupEditorialHeader = null;

  if (typeof cleanupWalkingLizard === "function") {
    cleanupWalkingLizard();
    cleanupWalkingLizard = null;
  }

  if (typeof cleanupHomeMotion === "function") {
    cleanupHomeMotion();
    cleanupHomeMotion = null;
  }

  if (typeof cleanupHero === "function") {
    cleanupHero();
    cleanupHero = null;
  }

  ensureHomeStyles();
  const featured = getFeaturedProjects(3);
  const projects = Array.isArray(featured)
    ? featured.filter(project => project && typeof project === "object").slice(0, 3)
    : [];
  const hero = createHero(projects);

  container.replaceChildren(
    hero.section,
    createRoadmapSection(),
    createAmbassadorTeaserSection(),
    createFeaturedSection(projects),
    createSubmissionSection()
  );
  cleanupHero = hero.initialize(container);
  const footerDecorations = createFooterWatermarks();
  cleanupHomeMotion = initializeHomeMotion(container, footerDecorations);
  cleanupWalkingLizard = initializeWalkingLizard(container);
  cleanupHeroMouse = initializeHeroMouse(container);
  cleanupEditorialHeader = initializeEditorialHeader(container);
}
