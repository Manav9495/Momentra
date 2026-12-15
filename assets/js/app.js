/* Momentra — content data and interactions.
   Edit prices, phone number and enquiry email here in one place. */
const CONFIG = {
  phoneDisplay: "+91 73035 17788",
  phoneDigits: "917303517788",
  email: "hello@momentra.in"
};

const IMG = (id, w) => `https://images.unsplash.com/${id}?auto=format&fit=crop&w=${w}&q=80`;

const THEMES = {
  royal: {
    name: "Royal Heritage", slug: "royal-heritage", cat: "weddings", tagline: "Wedding ceremony and reception",
    desc: "Deep maroon, antique gold and carved arches dressed in fresh roses.",
    bestFor: "Weddings, receptions", priceLabel: "From ₹2.4 lakh",
    base: 185000, perGuest: 650,
    palette: ["#7A2E2E", "#B9975B", "#F3E6CF"], paletteNames: "Maroon, antique gold, ivory",
    img: "photo-1519167758481-83f550bb49b3", alt: "Ornate reception hall with tall floral centrepieces"
  },
  botanical: {
    name: "Botanical Garden", slug: "botanical-garden", cat: "weddings", tagline: "Engagements and garden celebrations",
    desc: "Layered greenery, blush roses and linen under open sky.",
    bestFor: "Engagements, anniversaries", priceLabel: "From ₹1.9 lakh",
    base: 145000, perGuest: 520,
    palette: ["#3E5C3F", "#EBCDB4", "#F7EFE3"], paletteNames: "Fern green, blush, warm ivory",
    img: "photo-1523438885200-e635ba2c371e", alt: "Outdoor ceremony gazebo dressed with flowers and greenery"
  },
  pastel: {
    name: "Pastel Soirée", slug: "pastel-soiree", cat: "private", tagline: "Birthdays and baby showers",
    desc: "Blush roses, candlelight and sweet corners in pink, lilac and cream.",
    bestFor: "Birthdays, baby showers", priceLabel: "From ₹1.2 lakh",
    base: 95000, perGuest: 420,
    palette: ["#E8A7BF", "#C9A8D8", "#FBF3E4"], paletteNames: "Pastel pink, lilac, cream",
    img: "photo-1525772764200-be829a350797", alt: "Blush roses and candles on a celebration table"
  },
  conference: {
    name: "Modern Conference", slug: "modern-conference", cat: "corporate", tagline: "Summits, launches and galas",
    desc: "Clean stage design, precise lighting and branding that stays sharp on camera.",
    bestFor: "Corporate events, launches", priceLabel: "From ₹2.1 lakh",
    base: 165000, perGuest: 380,
    palette: ["#223A34", "#93A98F", "#E9DFC8"], paletteNames: "Deep green, sage, warm sand",
    img: "photo-1511578314322-379afb476865", alt: "Modern conference hall set with round tables and large screens"
  },
  terrace: {
    name: "Sunset Terrace", slug: "sunset-terrace", cat: "private", tagline: "Dinners that run into the evening",
    desc: "Amber light, long tables and candlelight as the sky turns.",
    bestFor: "Anniversaries, team dinners", priceLabel: "From ₹1.6 lakh",
    base: 125000, perGuest: 480,
    palette: ["#C2703E", "#7A4A2B", "#F3E3CE"], paletteNames: "Terracotta, walnut, peach cream",
    img: "photo-1511795409834-ef04bbd61622", alt: "Dinner table styled with candles and glassware"
  },
  festive: {
    name: "Festive Lights", slug: "festive-lights", cat: "festivals", tagline: "Diwali evenings and sangeet nights",
    desc: "Marigold, roses and warm light across a night made for dancing.",
    bestFor: "Festivals, haldi and sangeet", priceLabel: "From ₹1.7 lakh",
    base: 135000, perGuest: 460,
    palette: ["#E79A2E", "#C73E2C", "#F7C948"], paletteNames: "Marigold, rose red, turmeric gold",
    img: "photo-1470229722913-7c0e2dbbafd3", alt: "Festival crowd under warm stage lights at night"
  }
};

const FLOORS = {
  ballroom: { name: "Ballroom", note: "Stage at the far end, guest tables in even rows", multiplier: 1.15, layout: "ballroom" },
  garden: { name: "Garden lawn", note: "Round tables around a central aisle to the arch", multiplier: 1.0, layout: "garden" },
  terrace: { name: "Terrace", note: "One long table facing the sunset, lounge corner at the side", multiplier: 0.95, layout: "terrace" },
  banquet: { name: "Banquet hall", note: "Rounds of ten with a wide service aisle", multiplier: 1.05, layout: "banquet" },
  theatre: { name: "Conference hall", note: "Theatre seating facing the stage, centre aisle", multiplier: 1.1, layout: "conference" }
};

const FLOWERS = {
  ivory: { name: "Ivory and blush roses", add: 0, palette: ["#F7EFE3", "#EBCDB4", "#D9A08A"], paletteNames: "ivory, blush, dusty rose" },
  marigold: { name: "Marigold and rose", add: 18000, palette: ["#E79A2E", "#C73E2C", "#F2C14E"], paletteNames: "marigold, rose red, turmeric" },
  wildflower: { name: "Wildflower mix", add: 12000, palette: ["#E9D66B", "#9DBE8C", "#D97B9F"], paletteNames: "butter yellow, meadow green, pink" },
  orchid: { name: "Orchid and lilac", add: 34000, palette: ["#7C5CA8", "#C9A8D8", "#F1E6F5"], paletteNames: "orchid, lilac, pale lavender" },
  greenery: { name: "Seasonal greenery", add: 8000, palette: ["#3E5C3F", "#93A98F", "#5F7D5A"], paletteNames: "fern, sage, moss" }
};

const ENTRY_GATES = {
  standard: { name: "Standard entrance", add: 0 },
  floral: { name: "Floral arch gate", add: 35000 },
  carved: { name: "Carved royal gate", add: 65000 },
  tunnel: { name: "Light tunnel", add: 45000 },
  greenery: { name: "Greenery gate", add: 25000 },
  toran: { name: "Marigold toran", add: 18000 }
};

const STAGES = {
  classic: { name: "Classic elevated stage", add: 0 },
  floral: { name: "Floral arch backdrop", add: 55000 },
  led: { name: "LED screen backdrop", add: 85000 },
  lounge: { name: "Lounge stage", add: 30000 }
};

const SEATING = {
  rounds: { name: "Round tables", perGuest: 0 },
  banquet: { name: "Long banquet tables", perGuest: 40 },
  theatre: { name: "Theatre rows", perGuest: 0 },
  lounge: { name: "Lounge clusters", perGuest: 90 }
};

const LIGHTING = {
  natural: { name: "Daylight and venue lights", add: 0 },
  fairy: { name: "Warm fairy lights", add: 20000 },
  candle: { name: "Candlelight glow", add: 15000 },
  drama: { name: "Spot and uplighting", add: 40000 }
};

const LINEN = {
  ivory: { name: "Classic ivory linen", add: 0 },
  gold: { name: "Gold accent styling", add: 25000 },
  rustic: { name: "Rustic natural linen", add: 12000 }
};

const DENSITY = {
  balanced: { name: "Balanced florals", factor: 1, add: 0 },
  lush: { name: "Lush installations", factor: 1.6, add: 45000 },
  minimal: { name: "Minimal accents", factor: 0.5, add: 0 }
};

const ADDONS = [
  { id: "photo", name: "Photography and film", detail: "+₹45,000", price: 45000 },
  { id: "catering", name: "Catering coordination", detail: "+₹60,000", price: 60000 },
  { id: "entertainment", name: "Live entertainment", detail: "+₹55,000", price: 55000 },
  { id: "ceiling", name: "Floral ceiling and drapes", detail: "+₹38,000", price: 38000 },
  { id: "valet", name: "Guest welcome and valet", detail: "+₹25,000", price: 25000 },
  { id: "pyro", name: "Sparkler exit", detail: "+₹30,000", price: 30000 }
];

const OCCASIONS = [
  { id: "wedding", cat: "weddings", catLabel: "Weddings", title: "Wedding ceremony and reception", meta: "Royal Heritage · 200 to 800 guests", desc: "Ceremony arch, reception styling and guest flow held by one team from vows to farewell.", price: "From ₹2.4 lakh", theme: "royal", floor: "ballroom", img: "photo-1469371670807-013ccf25f16a", alt: "Outdoor wedding reception under evening lights" },
  { id: "engagement", cat: "weddings", catLabel: "Weddings", title: "Engagement", meta: "Botanical Garden · 80 to 300 guests", desc: "A garden arch, blush florals and a ring exchange moment your families will retell.", price: "From ₹1.6 lakh", theme: "botanical", floor: "garden", img: "photo-1529636798458-92182e662485", alt: "Floral arch corner with blush roses and flowing drapes" },
  { id: "haldi", cat: "weddings", catLabel: "Weddings", title: "Haldi and sangeet", meta: "Festive Lights · 100 to 500 guests", desc: "Marigold, colour and music, with rituals sequenced so nothing feels rushed.", price: "From ₹1.4 lakh", theme: "festive", floor: "garden", img: "photo-1513151233558-d860c5398176", alt: "Colourful confetti falling over a celebration" },
  { id: "reception", cat: "weddings", catLabel: "Weddings", title: "Reception evening", meta: "Royal Heritage · 300 to 1000 guests", desc: "A glittering first evening as a married couple, with a managed guest list and a dance floor that stays full.", price: "From ₹2.6 lakh", theme: "royal", floor: "ballroom", img: "photo-1519741497674-611481863552", alt: "Bride holding a bouquet in warm evening light" },
  { id: "birthday", cat: "private", catLabel: "Private celebrations", title: "Birthday celebration", meta: "Pastel Soirée · 40 to 200 guests", desc: "Balloons, a cake table worth photographing and little corners for every age group.", price: "From ₹85,000", theme: "pastel", floor: "terrace", img: "photo-1530103862676-de8c9debad1d", alt: "Colourful balloons clustered for a birthday celebration" },
  { id: "baby-shower", cat: "private", catLabel: "Private celebrations", title: "Baby shower", meta: "Pastel Soirée · 30 to 120 guests", desc: "Gentle pastels, games corners and a gift table styled as carefully as the cake.", price: "From ₹75,000", theme: "pastel", floor: "garden", img: "photo-1519225421980-715cb0215aed", alt: "Softly styled celebration table with fresh flowers and linen" },
  { id: "anniversary", cat: "private", catLabel: "Private celebrations", title: "Anniversary dinner", meta: "Sunset Terrace · 30 to 150 guests", desc: "One long table, candlelight and the photographs you both want on your wall.", price: "From ₹95,000", theme: "terrace", floor: "terrace", img: "photo-1527529482837-4698179dc6ce", alt: "Guests raising glasses at a candlelit dinner" },
  { id: "corporate", cat: "corporate", catLabel: "Corporate events", title: "Conference and summit", meta: "Modern Conference · 200 to 1000 guests", desc: "Stage, seating and branding composed for the room and for every camera in it.", price: "From ₹2.1 lakh", theme: "conference", floor: "theatre", img: "photo-1540575467063-178a50c2df87", alt: "Conference audience seated facing the stage" },
  { id: "gala", cat: "corporate", catLabel: "Corporate events", title: "Launch and gala evening", meta: "Modern Conference · 150 to 600 guests", desc: "A reveal moment, press-ready lighting and a floor that keeps conversations flowing.", price: "From ₹2.3 lakh", theme: "conference", floor: "ballroom", img: "photo-1505373877841-8d25f7d46678", alt: "Stage lighting at a corporate launch event" },
  { id: "team-dinner", cat: "corporate", catLabel: "Corporate events", title: "Team celebration dinner", meta: "Sunset Terrace · 50 to 300 guests", desc: "The offsite dinner people actually talk about the next morning.", price: "From ₹1.3 lakh", theme: "terrace", floor: "terrace", img: "photo-1414235077428-338989a2e8c0", alt: "Elegant team dinner table with plated courses" },
  { id: "festival", cat: "festivals", catLabel: "Festivals and cultural", title: "Diwali and cultural evening", meta: "Festive Lights · 100 to 800 guests", desc: "Marigold, music and a programme paced for elders and children alike.", price: "From ₹1.5 lakh", theme: "festive", floor: "garden", img: "photo-1492684223066-81342ee5ff30", alt: "Confetti falling over a festival crowd at night" },
  { id: "cultural", cat: "festivals", catLabel: "Festivals and cultural", title: "Music and cultural festival", meta: "Festive Lights · 300 to 1000 guests", desc: "Stage, sound and crowd flow for evenings that end with everyone dancing.", price: "From ₹3.2 lakh", theme: "festive", floor: "garden", img: "photo-1533174072545-7a4b6ad7a6c3", alt: "Festival crowd with hands raised toward the stage" }
];

const GALLERY = [
  { cat: "weddings", title: "A reception under strings of light", sub: "Wedding · Royal Heritage", img: "photo-1469371670807-013ccf25f16a", alt: "Outdoor wedding reception at dusk" },
  { cat: "weddings", title: "The ceremony hall, ready early", sub: "Wedding · Royal Heritage", img: "photo-1519167758481-83f550bb49b3", alt: "Reception hall with tall floral centrepieces" },
  { cat: "weddings", title: "Chairs dressed for the garden", sub: "Engagement · Botanical Garden", img: "photo-1522673607200-164d1b6ce486", alt: "Chairs decorated with flowers on a green lawn" },
  { cat: "corporate", title: "Summit audience, stage sharp", sub: "Corporate · Modern Conference", img: "photo-1540575467063-178a50c2df87", alt: "Conference audience" },
  { cat: "corporate", title: "Launch night, lights up", sub: "Corporate · Modern Conference", img: "photo-1505373877841-8d25f7d46678", alt: "Corporate stage lighting" },
  { cat: "celebrations", title: "Birthday, balloons up", sub: "Private · Pastel Soirée", img: "photo-1530103862676-de8c9debad1d", alt: "Colourful balloons at a birthday celebration" },
  { cat: "celebrations", title: "Toasts at golden hour", sub: "Private · Sunset Terrace", img: "photo-1527529482837-4698179dc6ce", alt: "Guests raising glasses at a candlelit dinner" },
  { cat: "celebrations", title: "Confetti, on cue", sub: "Private · Pastel Soirée", img: "photo-1513151233558-d860c5398176", alt: "Celebration with falling confetti" },
  { cat: "festivals", title: "Confetti over the crowd", sub: "Festival · Festive Lights", img: "photo-1492684223066-81342ee5ff30", alt: "Confetti falling over a festival crowd at night" },
  { cat: "festivals", title: "The crowd becomes the stage", sub: "Festival · Festive Lights", img: "photo-1533174072545-7a4b6ad7a6c3", alt: "Festival crowd with raised hands" },
  { cat: "weddings", title: "Golden hour, bouquet in hand", sub: "Wedding · Royal Heritage", img: "photo-1519741497674-611481863552", alt: "Bride holding a bouquet in warm evening light" },
  { cat: "corporate", title: "Gala dinner, candles low", sub: "Corporate · Sunset Terrace", img: "photo-1414235077428-338989a2e8c0", alt: "Fine dining table set for an evening event" }
];

/* Helpers */
const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];
const esc = s => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
const inr = (n) => "₹" + Math.round(n).toLocaleString("en-IN");
const inrShort = (n) => {
  if (n >= 100000) { const v = (n / 100000); return "₹" + (Number.isInteger(v) ? v : v.toFixed(2).replace(/0$/, "")) + " lakh"; }
  return inr(n);
};
const dots = (colors) => colors.map(c => `<i style="background:${c}" aria-hidden="true"></i>`).join("");

/* Occasion cards */
function renderOccasions() {
  const grid = $("#occasionGrid");
  if (!grid) return;
  grid.innerHTML = OCCASIONS.map((o, i) => {
    const t = THEMES[o.theme];
    const href = `builder.html?occasion=${o.id}&theme=${o.theme}&floor=${o.floor}`;
    return `
    <article class="event-card occasion-card" data-cat="${o.cat}">
      <a class="occasion-frame" href="${href}" aria-label="Plan a ${o.title.toLowerCase()} in the builder">
        <img src="${IMG(o.img, 1000)}" alt="${o.alt}" loading="lazy" width="1000" height="1100">
        <span class="card-chip">${o.catLabel}</span>
        <span class="card-price-badge"><small>From</small>${o.price.replace("From ", "")}</span>
      </a>
      <div class="occasion-body">
        <div class="occasion-head">
          <h3>${o.title}</h3>
          <span class="occasion-num" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
        </div>
        <p class="occasion-desc">${o.desc}</p>
        <div class="occasion-foot">
          <p class="occasion-meta"><span class="occasion-dots" aria-hidden="true">${t.palette.map(c => `<i style="background:${c}"></i>`).join("")}</span>${t.name}<span class="occasion-guests">${o.meta.split("·")[1].trim()}</span></p>
          <a class="card-cta" href="${href}">Plan this <svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></a>
        </div>
      </div>
    </article>`;
  }).join("");
}

function renderThemes() {
  const grid = $("#themeGrid");
  if (!grid) return;
  grid.innerHTML = Object.entries(THEMES).map(([id, t], i) => `
    <article class="event-card theme-card" data-cat="${t.cat}">
      <a class="theme-portal" href="themes/${t.slug}.html" aria-label="Explore the ${t.name} theme">
        <img src="${IMG(t.img, 900)}" alt="${t.alt}" loading="lazy" width="900" height="1245">
        <span class="theme-portal-index" aria-hidden="true">${String(i + 1).padStart(2, "0")}</span>
        <span class="theme-portal-copy">
          <span class="theme-portal-cat">${t.bestFor}<span class="theme-portal-dots">${dots(t.palette)}</span></span>
          <strong>${t.name}</strong>
          <p>${t.desc}</p>
          <span class="theme-portal-foot">
            <span class="theme-portal-price">${t.priceLabel}</span>
            <span class="theme-portal-cta">Enter this world <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" stroke-width="1.8" aria-hidden="true"><path d="M5 12h14m-6-6 6 6-6 6"/></svg></span>
          </span>
        </span>
      </a>
    </article>`).join("");
}

function renderThemeFilterCounts() {
  const btns = $$("[data-theme-filter]");
  if (!btns.length) return;
  const counts = { all: Object.keys(THEMES).length };
  Object.values(THEMES).forEach(t => { counts[t.cat] = (counts[t.cat] || 0) + 1; });
  btns.forEach(btn => {
    let badge = btn.querySelector(".filter-count");
    if (!badge) { badge = document.createElement("span"); badge.className = "filter-count"; btn.appendChild(badge); }
    badge.textContent = counts[btn.dataset.themeFilter] || 0;
  });
}

function renderGallery() {
  const grid = $("#galleryGrid");
  if (!grid) return;
  grid.classList.add("carousel-mode");
  const figures = GALLERY.map((g, i) => `
    <figure class="gallery-item" data-cat="${g.cat}">
      <button type="button" class="gallery-open" data-index="${i}" aria-label="View photograph: ${g.title}" style="border:0;padding:0;background:none;width:100%;height:100%;cursor:pointer">
        <img src="${IMG(g.img, 760)}" alt="${g.alt}" loading="lazy" width="760" height="950" style="width:100%;height:100%;object-fit:cover">
        <figcaption><small>${g.sub}</small>${g.title}</figcaption>
      </button>
    </figure>`).join("");
  grid.innerHTML = `
    <div class="carousel" id="galleryCarousel">
      <div class="carousel-top">
        <div class="carousel-heading">
          <h3 class="carousel-title" id="carouselTitle"></h3>
          <p class="carousel-sub" id="carouselSub"></p>
        </div>
        <p class="carousel-count"><span id="carouselIndex">01</span><span class="carousel-count-sep" aria-hidden="true">/</span><span id="carouselTotal">${GALLERY.length}</span></p>
      </div>
      <div class="carousel-stage" id="carouselStage">${figures}</div>
      <button type="button" class="carousel-btn carousel-prev" id="carouselPrev" aria-label="Previous photograph"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m15 18-6-6 6-6"/></svg></button>
      <button type="button" class="carousel-btn carousel-next" id="carouselNext" aria-label="Next photograph"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.8"><path d="m9 18 6-6-6-6"/></svg></button>
      <div class="carousel-dots" id="carouselDots"></div>
    </div>`;
  initCarousel();
}

let carouselActive = 0;
let carouselPaused = false;
let carouselTimer = null;

function carouselWrap(pos, n) {
  let off = ((pos % n) + n) % n;
  if (off > n / 2) off -= n;
  return off;
}

function renderCarousel() {
  const stage = $("#carouselStage");
  if (!stage) return;
  const vis = visibleGallery();
  if (!vis.length) return;
  carouselActive = ((carouselActive % vis.length) + vis.length) % vis.length;
  const slideW = stage.querySelector(".gallery-item")?.offsetWidth || 400;
  const items = $$("#galleryGrid .gallery-item");
  vis.forEach((g, pos) => {
    const el = items[g.i];
    if (!el) return;
    const off = carouselWrap(pos - carouselActive, vis.length);
    const x = off * slideW * 0.8;
    el.style.transform = `translate(-50%,-50%) translateX(${x}px) rotateY(${-off * 26}deg) translateZ(${-Math.abs(off) * 70}px) scale(${1 - Math.abs(off) * 0.045})`;
    el.style.zIndex = String(100 - Math.abs(off));
    el.style.opacity = Math.abs(off) > 3 ? "0" : String(1 - Math.abs(off) * 0.1);
    el.style.pointerEvents = Math.abs(off) <= 2 ? "auto" : "none";
    const btn = el.querySelector(".gallery-open");
    if (btn) btn.tabIndex = Math.abs(off) <= 1 ? 0 : -1;
  });
  const cur = vis[carouselActive];
  const title = $("#carouselTitle"), sub = $("#carouselSub"), idx = $("#carouselIndex"), total = $("#carouselTotal");
  if (title) title.textContent = cur.title;
  if (sub) sub.textContent = cur.sub;
  if (idx) idx.textContent = String(carouselActive + 1).padStart(2, "0");
  if (total) total.textContent = String(vis.length).padStart(2, "0");
  const dotsBox = $("#carouselDots");
  if (dotsBox && dotsBox.children.length !== vis.length) {
    dotsBox.innerHTML = vis.map((g, pos) =>
      `<button type="button" data-pos="${pos}" aria-label="Show photograph ${pos + 1}: ${g.title}"></button>`).join("");
    $$("button", dotsBox).forEach(d => d.addEventListener("click", () => goToSlide(Number(d.dataset.pos))));
  }
  if (dotsBox) $$("button", dotsBox).forEach((d, pos) => d.classList.toggle("is-active", pos === carouselActive));
}

function goToSlide(pos) {
  const vis = visibleGallery();
  if (!vis.length) return;
  carouselActive = ((pos % vis.length) + vis.length) % vis.length;
  renderCarousel();
}

function stepCarousel(dir) {
  goToSlide(carouselActive + dir);
}

function initCarousel() {
  const stage = $("#carouselStage");
  if (!stage) return;
  carouselActive = 0;
  renderCarousel();

  $("#carouselPrev")?.addEventListener("click", () => stepCarousel(-1));
  $("#carouselNext")?.addEventListener("click", () => stepCarousel(1));
  stage.addEventListener("mouseenter", () => { carouselPaused = true; });
  stage.addEventListener("mouseleave", () => { carouselPaused = false; });
  stage.addEventListener("focusin", () => { carouselPaused = true; });
  stage.addEventListener("focusout", () => { carouselPaused = false; });

  let dragX = null;
  stage.addEventListener("pointerdown", e => { dragX = e.clientX; carouselPaused = true; });
  stage.addEventListener("pointerup", e => {
    carouselPaused = false;
    if (dragX === null) return;
    const dx = e.clientX - dragX;
    dragX = null;
    if (Math.abs(dx) > 50) stepCarousel(dx < 0 ? 1 : -1);
  });

  addEventListener("resize", () => renderCarousel());

  let onScreen = true;
  if ("IntersectionObserver" in window) {
    new IntersectionObserver(entries => { onScreen = entries[0].isIntersecting; }).observe(stage);
  }
  document.addEventListener("keydown", e => {
    const t = e.target;
    if (!onScreen || $("#lightbox")?.open) return;
    if (t.closest && t.closest("input,select,textarea")) return;
    if (e.key === "ArrowLeft") stepCarousel(-1);
    if (e.key === "ArrowRight") stepCarousel(1);
  });

  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!reduced && !carouselTimer) {
    carouselTimer = setInterval(() => { if (!carouselPaused && onScreen && !document.hidden) stepCarousel(1); }, 3200);
  }
}

/* Filters */
function wireFilter(btnSelector, attr, gridSelector, emptySelector) {
  $$(btnSelector).forEach(btn => btn.addEventListener("click", () => {
    $$(btnSelector).forEach(b => { b.classList.remove("is-active"); b.setAttribute("aria-pressed", "false"); });
    btn.classList.add("is-active"); btn.setAttribute("aria-pressed", "true");
    const f = btn.dataset[attr];
    let visible = 0;
    $$(gridSelector).forEach(card => {
      const show = f === "all" || card.dataset.cat === f;
      card.hidden = !show;
      if (show) visible++;
    });
    if (emptySelector) { const e = $(emptySelector); if (e) e.hidden = visible > 0; }
  }));
}

/* Builder */
const state = { occasion: "wedding", theme: "royal", floor: "ballroom", flowers: "ivory", guests: 300, entry: "standard", stage: "classic", seating: "rounds", lighting: "natural", linen: "ivory", density: "balanced", customName: "", addons: new Set() };

function fpVar(name, fallback) {
  return getComputedStyle(document.documentElement).getPropertyValue(name).trim() || fallback;
}

/* Builder · 3D floor plan
   The room is modelled in 3D (x across, y deep, z up). Faces are projected
   with a yaw/pitch camera, depth-sorted and drawn as SVG polygons, so the
   plan can be orbited by drag, wheel, pinch, keyboard or the toolbar. */
const PLAN_HOME = { yaw: -0.32, pitch: 0.93, zoom: 1, panX: 0, panY: 0 };
const PLAN_TOP = Math.PI / 2 - 0.02;
const planView = { ...PLAN_HOME };

function planCamera(yaw, pitch, zoom, panX = 0, panY = 0) {
  const W = 560, H = 372, PAD = 30;
  const cy = Math.cos(yaw), sy = Math.sin(yaw);
  const sp = Math.sin(pitch), cp = Math.cos(pitch);
  const raw = (x, y, z = 0) => {
    const rx = x * cy - y * sy;
    const ry = x * sy + y * cy;
    return { x: rx, y: ry * sp - z * cp, d: ry * cp + z * sp };
  };
  let minX = Infinity, maxX = -Infinity, minY = Infinity, maxY = -Infinity;
  [[0, 0, 0], [560, 0, 0], [0, 372, 0], [560, 372, 0], [0, 0, 96], [560, 0, 96], [0, 372, 96], [560, 372, 96]]
    .forEach(([x, y, z]) => {
      const p = raw(x, y, z);
      minX = Math.min(minX, p.x); maxX = Math.max(maxX, p.x);
      minY = Math.min(minY, p.y); maxY = Math.max(maxY, p.y);
    });
  const s = Math.min((W - PAD * 2) / (maxX - minX || 1), (H - PAD * 2) / (maxY - minY || 1)) * zoom;
  const ox = W / 2 - ((minX + maxX) / 2) * s;
  const oy = H / 2 - ((minY + maxY) / 2) * s;
  const project = (x, y, z = 0) => {
    const p = raw(x, y, z);
    return { x: p.x * s + ox + panX, y: p.y * s + oy + panY, d: p.d };
  };
  project.scale = s;
  return project;
}

function floorplanSVG(layout, seating, stageStyle, stageLabel, flowerColor, entryStyle, opts = {}) {
  const P = planCamera(planView.yaw, planView.pitch, planView.zoom, planView.panX, planView.panY);
  const F = fpVar("--paper", "#FFF5E1"), C = fpVar("--gold", "#D1A450"), B = fpVar("--blush", "#F2D7A4");
  const INK = fpVar("--ink", "#2E1A05"), NIGHT = fpVar("--moss-night", "#1F1104"), BRONZE = fpVar("--clay-bright", "#A66B2E");
  const { lighting = "natural", linen = "ivory", density = "balanced", theme = [] } = opts;
  const accent = theme[1] || BRONZE;
  const accent2 = theme[0] || BRONZE;
  const linenTop = { ivory: F, gold: C, rustic: BRONZE }[linen] || B;
  const level = { minimal: 0, balanced: 1, lush: 2 }[density] ?? 1;

  const faces = [];
  const add = (pts, attrs = {}) => {
    const proj = pts.map(([x, y, z]) => P(x, y, z));
    const d = proj.reduce((sum, p) => sum + p.d, 0) / proj.length;
    faces.push({ pts: proj, d, ...attrs });
  };
  const addCircle = (x, y, z, r, fill, opacity = 1) => {
    const p = P(x, y, z);
    faces.push({ kind: "circle", cx: p.x, cy: p.y, r: r * P.scale, fill, opacity, d: p.d });
  };
  const addBox = (x0, x1, y0, y1, z0, z1, top, side, front = side) => {
    add([[x0, y0, z1], [x1, y0, z1], [x1, y1, z1], [x0, y1, z1]], { fill: top });
    add([[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]], { fill: side, opacity: .35 });
    add([[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]], { fill: side, opacity: .8 });
    add([[x0, y1, z0], [x1, y1, z0], [x1, y1, z1], [x0, y1, z1]], { fill: front });
    add([[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]], { fill: side, opacity: .9 });
    add([[x1, y0, z0], [x1, y1, z0], [x1, y1, z1], [x1, y0, z1]], { fill: side, opacity: .9 });
  };
  const addCyl = (cx, cy, r, z0, z1, top, side, seg = 16) => {
    const ring = z => Array.from({ length: seg }, (_, i) => {
      const a = i / seg * Math.PI * 2;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
    });
    const b = ring(z0), t = ring(z1);
    add([...b, ...t.slice().reverse()], { fill: side, opacity: .85, order: 0 });
    add(t, { fill: top, order: 1 });
  };
  const addDisc = (cx, cy, r, z, fill, opacity = 1, seg = 12) => {
    add(Array.from({ length: seg }, (_, i) => {
      const a = i / seg * Math.PI * 2;
      return [cx + r * Math.cos(a), cy + r * Math.sin(a), z];
    }), { fill, opacity });
  };
  const addDotY = (cx, y, cz, r, fill, seg = 8) => {
    add(Array.from({ length: seg }, (_, i) => {
      const a = i / seg * Math.PI * 2;
      return [cx + r * Math.cos(a), y, cz + r * Math.sin(a)];
    }), { fill });
  };
  const arch = (x0, x1, y, z0, zSpring, zTop, steps = 16) => {
    const cx = (x0 + x1) / 2, rx = (x1 - x0) / 2, rz = zTop - zSpring;
    const pts = [[x0, y, z0], [x1, y, z0], [x1, y, zSpring]];
    for (let i = 0; i <= steps; i++) {
      const a = i / steps * Math.PI;
      pts.push([cx + rx * Math.cos(a), y, zSpring + rz * Math.sin(a)]);
    }
    pts.push([x0, y, zSpring]);
    return pts;
  };
  const archCurve = (x0, x1, y, zSpring, zTop, steps = 16) => Array.from({ length: steps + 1 }, (_, i) => {
    const a = i / steps * Math.PI;
    return [(x0 + x1) / 2 + ((x1 - x0) / 2) * Math.cos(a), y, zSpring + (zTop - zSpring) * Math.sin(a)];
  });
  const tableDecor = (x, y, z = 8) => {
    const n = [1, 3, 5][level];
    for (let i = 0; i < n; i++) {
      const a = i / n * Math.PI * 2;
      const r = i === 0 ? 0 : 7;
      addDisc(x + r * Math.cos(a), y + r * Math.sin(a), i === 0 ? 5 : 3.4, z, i === 0 ? flowerColor : accent2, .95, 8);
    }
  };

  const labels = [];
  const text = (x, y, z, str, opts = {}) => {
    const p = P(x, y, z);
    const size = opts.size || Math.max(8, Math.min(13, 11 * P.scale));
    labels.push(`<text x="${p.x.toFixed(1)}" y="${p.y.toFixed(1)}" text-anchor="${opts.anchor || "middle"}" font-size="${size.toFixed(1)}" font-weight="${opts.weight || 700}"${opts.spacing ? ` letter-spacing="${opts.spacing}"` : ""} fill="${opts.fill || F}" opacity="${opts.opacity ?? 1}" font-family="Manrope,sans-serif">${esc(str)}</text>`);
  };

  /* Ground: floor, grid and aisle sit behind every object. */
  const bg = [];
  const seg = (a, b, stroke, sw = 1, opacity = 1) => {
    const p1 = P(...a), p2 = P(...b);
    bg.push(`<line x1="${p1.x.toFixed(1)}" y1="${p1.y.toFixed(1)}" x2="${p2.x.toFixed(1)}" y2="${p2.y.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" opacity="${opacity}"/>`);
  };
  const bgPoly = (pts, attrs) => {
    const proj = pts.map(([x, y, z]) => P(x, y, z));
    bg.push(`<polygon points="${proj.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ")}"${Object.entries(attrs).map(([k, v]) => ` ${k}="${v}"`).join("")}/>`);
  };
  bgPoly([[0, 0, 0], [560, 0, 0], [560, 372, 0], [0, 372, 0]], { fill: F, "fill-opacity": ".05", stroke: F, "stroke-opacity": ".38", "stroke-width": "1.4" });
  for (let gx = 70; gx < 560; gx += 70) seg([gx, 0, 0], [gx, 372, 0], F, 1, .05);
  for (let gy = 62; gy < 372; gy += 62) seg([0, gy, 0], [560, gy, 0], F, 1, .05);
  bgPoly([[260, 96, 0], [300, 96, 0], [300, 326, 0], [260, 326, 0]], { fill: accent, "fill-opacity": ".2" });
  for (let y = 108; y < 322; y += 26) seg([280, y, 0], [280, Math.min(y + 12, 322), 0], flowerColor, 1.4, .4);

  /* Stage and backdrop */
  addBox(160, 400, 36, 96, 0, 12, C, BRONZE, C);
  if (stageStyle === "led") {
    add([[212, 40, 12], [348, 40, 12], [348, 40, 62], [212, 40, 62]], { fill: NIGHT, stroke: C, sw: 2 });
  } else if (stageStyle === "floral") {
    add(arch(200, 360, 40, 12, 40, 66), { fill: B, opacity: .16 });
    add(archCurve(202, 358, 39, 40, 66), { kind: "polyline", stroke: B, sw: 2.6 });
    const dots = 4 + level * 3;
    for (let i = 0; i <= dots; i++) {
      const a = Math.PI * i / dots;
      addDotY(280 + 78 * Math.cos(a), 38, 40 + 26 * Math.sin(a), 5.5, i % 2 ? accent2 : flowerColor);
    }
  } else if (stageStyle === "lounge") {
    addBox(192, 252, 58, 82, 12, 24, B, BRONZE, B);
    addBox(308, 368, 58, 82, 12, 24, B, BRONZE, B);
    addCyl(280, 74, 18, 12, 18, B, BRONZE);
    tableDecor(280, 74, 19);
  } else {
    add(arch(200, 360, 40, 12, 40, 66), { fill: C, opacity: .92 });
    const n = 3 + level * 2;
    for (let i = 0; i <= n; i++) {
      const a = Math.PI * i / n;
      addDotY(280 + 70 * Math.cos(a), 38, 44 + 20 * Math.sin(a), 4.6, i % 2 ? flowerColor : F, 6);
    }
  }
  text(280, 36, stageStyle === "led" ? 38 : 44, stageLabel, {
    fill: stageStyle === "classic" ? INK : F,
    size: Math.max(8, Math.min(12, 11 * P.scale))
  });

  /* Entry gate */
  const gateH = entryStyle === "carved" ? 30 : entryStyle === "standard" ? 10 : 24;
  addBox(244, 252, 326, 334, 0, gateH, BRONZE, BRONZE, C);
  addBox(308, 316, 326, 334, 0, gateH, BRONZE, BRONZE, C);
  if (entryStyle === "carved") {
    addBox(238, 322, 326, 334, 26, 32, C, BRONZE, C);
  } else if (entryStyle === "tunnel") {
    add(archCurve(252, 308, 330, 18, 30), { kind: "polyline", stroke: C, sw: 1.6, dash: "4 5", opacity: .9 });
    [26, 22, 18].forEach((z, row) => {
      for (let i = 0; i <= 4; i++) addDotY(256 + i * 12 + (row % 2) * 6, 330, z, 2.6, B);
    });
  } else if (entryStyle === "greenery") {
    add(archCurve(252, 308, 330, 18, 30), { kind: "polyline", stroke: C, sw: 2.4 });
    [0, .25, .5, .75, 1].forEach(t => addDotY(280 + 28 * Math.cos(Math.PI * t), 330, 18 + 12 * Math.sin(Math.PI * t), 4.5, C));
  } else if (entryStyle === "toran") {
    add([[252, 330, 24], [308, 330, 24]], { kind: "polyline", stroke: C, sw: 2 });
    for (let i = 0; i < 5; i++) {
      const x = 256 + i * 12;
      add([[x - 5, 330, 24], [x + 5, 330, 24], [x, 330, 14]], { fill: i % 2 ? BRONZE : C });
    }
  } else if (entryStyle === "floral") {
    add(archCurve(252, 308, 330, 18, 30), { kind: "polyline", stroke: B, sw: 2.4 });
    const n = 3 + level * 2;
    for (let i = 0; i <= n; i++) {
      const a = Math.PI * i / n;
      addDotY(280 + 28 * Math.cos(a), 330, 18 + 12 * Math.sin(a), 4.6, i % 2 ? accent2 : flowerColor);
    }
  } else {
    addBox(252, 308, 327, 333, 0, 3, B, BRONZE, B);
  }

  /* Seating */
  const seatDot = (x, y) => addDisc(x, y, 5.5, 1, C, .8, 8);
  if (seating === "theatre") {
    [120, 166, 212, 258].forEach(y => [70, 112, 154, 216, 258, 300, 362, 404, 446].forEach(x => {
      addBox(x, x + 34, y, y + 16, 0, 7, B, BRONZE, B);
      add([[x, y + 16, 7], [x + 34, y + 16, 7], [x + 34, y + 16, 16], [x, y + 16, 16]], { fill: C, opacity: .65 });
    }));
  } else if (seating === "banquet") {
    [118, 178, 238].forEach(y => [75, 225, 375].forEach(x => {
      addBox(x, x + 120, y, y + 38, 0, 7, linenTop, BRONZE, linenTop);
      [x + 18, x + 48, x + 78].forEach(cx => { seatDot(cx, y + 47); seatDot(cx, y - 9); });
      [x + 30, x + 60, x + 90].forEach(cx => tableDecor(cx, y + 19));
    }));
  } else if (seating === "lounge") {
    [[128, 150], [432, 150], [128, 256], [432, 256]].forEach(([x, y]) => {
      addBox(x - 56, x + 56, y - 15, y + 15, 0, 10, linenTop, BRONZE, linenTop);
      addBox(x - 56, x + 56, y + 9, y + 15, 10, 22, C, BRONZE, C);
      addCyl(x, y + 34, 13, 0, 5, linenTop, BRONZE, 12);
      tableDecor(x, y + 34, 6);
    });
    add(Array.from({ length: 25 }, (_, i) => {
      const a = i / 24 * Math.PI * 2;
      return [280 + 40 * Math.cos(a), 205 + 40 * Math.sin(a), 1];
    }), { kind: "polyline", stroke: F, sw: 1.4, dash: "4 6", opacity: .65 });
  } else if (layout === "garden") {
    [[120, 145], [440, 145], [105, 240], [455, 240], [165, 292], [395, 292]].forEach(([x, y]) => {
      addCyl(x, y, 24, 0, 7, linenTop, BRONZE);
      tableDecor(x, y);
      for (let i = 0; i < 6; i++) {
        const a = i / 6 * Math.PI * 2;
        seatDot(x + 34 * Math.cos(a), y + 34 * Math.sin(a));
      }
    });
  } else {
    [140, 205, 270].forEach(y => [130, 280, 430].forEach(x => {
      addCyl(x, y, 26, 0, 7, linenTop, BRONZE);
      tableDecor(x, y);
      for (let i = 0; i < 6; i++) {
        const a = i / 6 * Math.PI * 2;
        seatDot(x + 36 * Math.cos(a), y + 36 * Math.sin(a));
      }
    }));
  }

  /* Lighting */
  if (lighting === "fairy") {
    [70, 170, 270].forEach((y, row) => {
      const pts = [];
      for (let x = 20; x <= 540; x += 26) {
        const z = 72 - 9 * Math.sin((x - 20) / 520 * Math.PI);
        pts.push([x, y, z]);
        addCircle(x, y, z, 10, "url(#planGlow)", .5);
        addCircle(x, y, z, 2.1, C, .95);
      }
      add(pts, { kind: "polyline", stroke: F, sw: .8, opacity: .22 });
    });
  } else if (lighting === "candle") {
    addCircle(280, 60, 22, 26, "url(#planGlow)", .5);
    addCircle(280, 60, 22, 4.5, B, .9);
  } else if (lighting === "drama") {
    const cone = (cx, cy, h, r) => {
      for (let i = 0; i < 8; i++) {
        const a1 = i / 8 * Math.PI * 2, a2 = (i + 1) / 8 * Math.PI * 2;
        add([[cx, cy, h], [cx + r * Math.cos(a1), cy + r * Math.sin(a1), 0], [cx + r * Math.cos(a2), cy + r * Math.sin(a2), 0]], { fill: C, opacity: .06 });
      }
      addCircle(cx, cy, h, 5, C, .9);
      addCircle(cx, cy, 0, 12, "url(#planGlow)", .35);
    };
    [[24, 24], [536, 24], [24, 348], [536, 348]].forEach(([x, y]) => cone(x, y, 48, 14));
    cone(280, 66, 92, 34);
  }

  text(280, 356, 1, "ENTRANCE", { size: Math.max(7.5, 8.5 * P.scale), spacing: 2, opacity: .6, weight: 600 });
  if (layout === "terrace") text(505, 342, 1, "Sunset side", { size: Math.max(7.5, 9 * P.scale), opacity: .55, anchor: "end", weight: 500 });

  const body = faces
    .sort((a, b) => a.d - b.d || (a.order || 0) - (b.order || 0))
    .map(f => {
      if (f.kind === "circle") {
        return `<circle cx="${f.cx.toFixed(1)}" cy="${f.cy.toFixed(1)}" r="${f.r.toFixed(1)}" fill="${f.fill}" opacity="${f.opacity ?? 1}"/>`;
      }
      const pts = f.pts.map(p => `${p.x.toFixed(1)},${p.y.toFixed(1)}`).join(" ");
      if (f.kind === "polyline") {
        return `<polyline points="${pts}" fill="none" stroke="${f.stroke || f.fill}" stroke-width="${f.sw || 1.5}"${f.dash ? ` stroke-dasharray="${f.dash}"` : ""} opacity="${f.opacity ?? 1}" stroke-linecap="round"/>`;
      }
      return `<polygon points="${pts}" fill="${f.fill}"${f.stroke ? ` stroke="${f.stroke}" stroke-width="${f.sw || 1}"` : ""} opacity="${f.opacity ?? 1}"/>`;
    }).join("");
  const defs = `<defs><radialGradient id="planGlow"><stop offset="0" stop-color="${C}" stop-opacity=".85"/><stop offset="1" stop-color="${C}" stop-opacity="0"/></radialGradient></defs>`;
  return `<svg viewBox="0 0 560 372" aria-hidden="true">${defs}${bg.join("")}${body}${labels.join("")}</svg>`;
}

let planSpin = false;
function wirePlan3D() {
  const box = $("#floorplan");
  if (!box || box.dataset.orbit) return;
  box.dataset.orbit = "on";
  const clamp = (v, lo, hi) => Math.min(hi, Math.max(lo, v));
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const card = box.closest(".studio-draft");
  let raf = 0;
  const schedule = () => {
    if (raf) return;
    raf = requestAnimationFrame(() => { raf = 0; renderPlan(); });
  };
  const pointers = new Map();
  let pinchStart = 0, pinchZoom = 1, pinchMid = null, panning = false;
  let vx = 0, vy = 0, inertiaRaf = 0, spinRaf = 0;
  const stopInertia = () => { if (inertiaRaf) cancelAnimationFrame(inertiaRaf); inertiaRaf = 0; };
  const setPressed = (act, on) => {
    const b = document.querySelector(`[data-plan="${act}"]`);
    if (b) b.setAttribute("aria-pressed", String(on));
  };
  const spinStep = () => {
    if (!planSpin) { spinRaf = 0; return; }
    planView.yaw += .0035;
    renderPlan();
    spinRaf = requestAnimationFrame(spinStep);
  };
  const toggleSpin = on => {
    planSpin = reduced ? false : (on ?? !planSpin);
    setPressed("spin", planSpin);
    if (planSpin && !spinRaf) spinRaf = requestAnimationFrame(spinStep);
  };
  const toggleExpand = on => {
    if (!card) return;
    const expanded = on ?? !card.classList.contains("is-expanded");
    card.classList.toggle("is-expanded", expanded);
    document.body.classList.toggle("plan-expanded", expanded);
    setPressed("expand", expanded);
  };
  box.addEventListener("contextmenu", e => e.preventDefault());
  box.addEventListener("pointerdown", e => {
    stopInertia();
    if (planSpin) toggleSpin(false);
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    panning = e.shiftKey || e.button === 2;
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      pinchStart = Math.hypot(a.x - b.x, a.y - b.y);
      pinchZoom = planView.zoom;
      pinchMid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
    }
    box.setPointerCapture(e.pointerId);
    box.classList.add("is-dragging");
    vx = vy = 0;
  });
  box.addEventListener("pointermove", e => {
    const prev = pointers.get(e.pointerId);
    if (!prev) return;
    const dx = e.clientX - prev.x, dy = e.clientY - prev.y;
    pointers.set(e.pointerId, { x: e.clientX, y: e.clientY });
    if (pointers.size === 2) {
      const [a, b] = [...pointers.values()];
      const dist = Math.hypot(a.x - b.x, a.y - b.y);
      if (pinchStart) planView.zoom = clamp(pinchZoom * dist / pinchStart, .6, 2.4);
      const mid = { x: (a.x + b.x) / 2, y: (a.y + b.y) / 2 };
      if (pinchMid) { planView.panX += mid.x - pinchMid.x; planView.panY += mid.y - pinchMid.y; }
      pinchMid = mid;
    } else if (panning) {
      planView.panX += dx;
      planView.panY += dy;
    } else {
      planView.yaw -= dx * 0.008;
      planView.pitch = clamp(planView.pitch + dy * 0.006, .35, Math.PI / 2 - .01);
      vx = -dx * 0.008;
      vy = dy * 0.006;
    }
    schedule();
  });
  const release = e => {
    pointers.delete(e.pointerId);
    if (!pointers.size) {
      box.classList.remove("is-dragging");
      if (!reduced && !panning && (Math.abs(vx) > .0015 || Math.abs(vy) > .0015)) {
        const step = () => {
          planView.yaw += vx;
          planView.pitch = clamp(planView.pitch + vy, .35, Math.PI / 2 - .01);
          vx *= .93; vy *= .93;
          renderPlan();
          inertiaRaf = (Math.abs(vx) > .0005 || Math.abs(vy) > .0005) ? requestAnimationFrame(step) : 0;
        };
        inertiaRaf = requestAnimationFrame(step);
      }
    }
    if (pointers.size < 2) { pinchStart = 0; pinchMid = null; }
  };
  box.addEventListener("pointerup", release);
  box.addEventListener("pointercancel", release);
  box.addEventListener("wheel", e => {
    e.preventDefault();
    planView.zoom = clamp(planView.zoom * (e.deltaY < 0 ? 1.08 : .92), .6, 2.4);
    schedule();
  }, { passive: false });
  box.addEventListener("dblclick", () => { Object.assign(planView, PLAN_HOME); toggleSpin(false); schedule(); });
  box.addEventListener("keydown", e => {
    const step = .1;
    if (e.shiftKey && e.key.startsWith("Arrow")) {
      if (e.key === "ArrowLeft") planView.panX += 20;
      else if (e.key === "ArrowRight") planView.panX -= 20;
      else if (e.key === "ArrowUp") planView.panY += 20;
      else if (e.key === "ArrowDown") planView.panY -= 20;
    }
    else if (e.key === "ArrowLeft") planView.yaw += step;
    else if (e.key === "ArrowRight") planView.yaw -= step;
    else if (e.key === "ArrowUp") planView.pitch = clamp(planView.pitch - step * .6, .35, Math.PI / 2 - .01);
    else if (e.key === "ArrowDown") planView.pitch = clamp(planView.pitch + step * .6, .35, Math.PI / 2 - .01);
    else if (e.key === "+" || e.key === "=") planView.zoom = clamp(planView.zoom * 1.1, .6, 2.4);
    else if (e.key === "-") planView.zoom = clamp(planView.zoom / 1.1, .6, 2.4);
    else if (e.key === "Home" || e.key === "0") Object.assign(planView, PLAN_HOME);
    else if (e.key === "t" || e.key === "T") planView.pitch = planView.pitch > 1.4 ? PLAN_HOME.pitch : PLAN_TOP;
    else if (e.key === "Escape") { toggleExpand(false); toggleSpin(false); }
    else return;
    e.preventDefault();
    schedule();
  });
  document.addEventListener("keydown", e => {
    if (e.key === "Escape" && card?.classList.contains("is-expanded")) toggleExpand(false);
  });
  $$("[data-plan]").forEach(btn => btn.addEventListener("click", () => {
    const act = btn.dataset.plan;
    if (act === "left") planView.yaw += .35;
    else if (act === "right") planView.yaw -= .35;
    else if (act === "in") planView.zoom = clamp(planView.zoom * 1.15, .6, 2.4);
    else if (act === "out") planView.zoom = clamp(planView.zoom / 1.15, .6, 2.4);
    else if (act === "top") planView.pitch = planView.pitch > 1.4 ? PLAN_HOME.pitch : PLAN_TOP;
    else if (act === "spin") toggleSpin();
    else if (act === "expand") toggleExpand();
    else if (act === "reset") { Object.assign(planView, PLAN_HOME); toggleSpin(false); }
    schedule();
  }));
  const spinBtn = document.querySelector('[data-plan="spin"]');
  if (spinBtn && reduced) spinBtn.hidden = true;
}

function choiceButtons(container, entries, activeKey, onPick, renderInner) {
  const el = $(container);
  el.innerHTML = entries.map(([key, label, inner]) => `
    <button type="button" class="choice-btn ${key === activeKey ? "is-active" : ""}" role="radio" aria-checked="${key === activeKey}" data-key="${key}">${renderInner(inner)}<span>${label}</span></button>`).join("");
  $$(".choice-btn", el).forEach(btn => btn.addEventListener("click", () => onPick(btn.dataset.key)));
}

function themeTiles(container, entries, activeKey, onPick) {
  const el = $(container);
  if (!el) return;
  if (!el.firstElementChild) {
    el.innerHTML = entries.map(([key, t]) => `
      <button type="button" class="choice-btn theme-tile" role="radio" aria-checked="false" data-key="${key}">
        <span class="theme-thumb"><img src="${IMG(t.img, 420)}" alt="" width="420" height="260" loading="lazy" decoding="async"></span>
        <span class="theme-tile-copy"><span class="theme-tile-name">${t.name}</span><span class="dots">${dots(t.palette)}</span></span>
      </button>`).join("");
    $$(".theme-tile", el).forEach(btn => btn.addEventListener("click", () => onPick(btn.dataset.key)));
  }
  $$(".theme-tile", el).forEach(btn => {
    const active = btn.dataset.key === activeKey;
    btn.classList.toggle("is-active", active);
    btn.setAttribute("aria-checked", String(active));
  });
}

function currentEstimate() {
  const t = THEMES[state.theme], f = FLOORS[state.floor], fl = FLOWERS[state.flowers];
  const base = Math.round((t.base + t.perGuest * state.guests) * f.multiplier / 500) * 500;
  const flowersCost = Math.round(fl.add * DENSITY[state.density].factor) + DENSITY[state.density].add;
  const seatingCost = SEATING[state.seating].perGuest * state.guests;
  const addonsTotal = [...state.addons].reduce((sum, id) => sum + ADDONS.find(a => a.id === id).price, 0);
  const lines = [
    ["Theme, floor plan and guests", base],
    ["Flowers", flowersCost],
    ["Entry gate", ENTRY_GATES[state.entry].add],
    ["Stage and backdrop", STAGES[state.stage].add],
    ["Floor seating", seatingCost],
    ["Lighting", LIGHTING[state.lighting].add],
    ["Table and linen", LINEN[state.linen].add],
    ["Add-ons", addonsTotal]
  ];
  const total = lines.reduce((sum, [, v]) => sum + v, 0);
  return { total, low: Math.round(total * 0.9 / 500) * 500, high: Math.round(total * 1.1 / 500) * 500, lines };
}

function occasionLabel() {
  const sel = $("#occasionSelect");
  if (sel) return sel.options[sel.selectedIndex].textContent.trim();
  try { return localStorage.getItem("momentraOccasion") || "celebration"; } catch (_) { return "celebration"; }
}

let planArgs = null;
function renderPlan() {
  const box = $("#floorplan");
  if (!box || !planArgs) return;
  box.innerHTML = floorplanSVG(...planArgs);
}

function updateBuilder() {
  if (!$("#themeChoices") || !$("#floorplan")) return;
  const t = THEMES[state.theme], f = FLOORS[state.floor], fl = FLOWERS[state.flowers];
  const est = currentEstimate();

  themeTiles("#themeChoices", Object.entries(THEMES), state.theme,
    k => { state.theme = k; updateBuilder(); });
  choiceButtons("#floorChoices", Object.entries(FLOORS).map(([k, v]) => [k, v.name, null]), state.floor,
    k => { state.floor = k; updateBuilder(); }, () => "");
  choiceButtons("#flowerChoices", Object.entries(FLOWERS).map(([k, v]) => [k, v.name, v.palette]), state.flowers,
    k => { state.flowers = k; updateBuilder(); },
    cols => `<span class="dots">${dots(cols)}</span>`);
  const plain = (container, table, key, set) => choiceButtons(container,
    Object.entries(table).map(([k, v]) => [k, v.name, null]), key, k => { set(k); updateBuilder(); }, () => "");
  plain("#entryChoices", ENTRY_GATES, state.entry, k => { state.entry = k; });
  plain("#stageChoices", STAGES, state.stage, k => { state.stage = k; });
  plain("#seatingChoices", SEATING, state.seating, k => { state.seating = k; });
  plain("#lightingChoices", LIGHTING, state.lighting, k => { state.lighting = k; });
  plain("#linenChoices", LINEN, state.linen, k => { state.linen = k; });
  plain("#densityChoices", DENSITY, state.density, k => { state.density = k; });

  planArgs = [f.layout, state.seating, state.stage, state.customName || "Stage", fl.palette[2], state.entry, {
    lighting: state.lighting, linen: state.linen, density: state.density, theme: t.palette
  }];
  renderPlan();
  $("#floorplanTitle").textContent = `${f.name} floor plan`;
  $("#floorplanNote").textContent = f.note;

  const themeImg = $("#builderThemeImg");
  if (themeImg && themeImg.dataset.theme !== state.theme) {
    themeImg.src = IMG(t.img, 720);
    themeImg.alt = t.alt;
    themeImg.dataset.theme = state.theme;
  }
  $("#builderThemeName").textContent = t.name;
  $("#builderThemePrice").textContent = t.priceLabel;

  const allColors = [...t.palette, ...fl.palette];
  $("#paletteDots").innerHTML = dots(allColors);
  $("#paletteNames").textContent = `${t.paletteNames}; ${fl.paletteNames}`;

  const addonNames = [...state.addons].map(id => ADDONS.find(a => a.id === id).name.toLowerCase());
  const seatingPhrases = { rounds: "round-table seating", banquet: "long banquet table seating", theatre: "theatre-row seating", lounge: "lounge-cluster seating" };
  const customBits = [
    (state.entry === "standard" || state.entry === "toran" ? ENTRY_GATES[state.entry].name.toLowerCase() + " entry" : ENTRY_GATES[state.entry].name.toLowerCase()),
    state.stage === "led" ? "LED screen backdrop" : STAGES[state.stage].name.toLowerCase(),
    seatingPhrases[state.seating],
    LIGHTING[state.lighting].name.toLowerCase(),
    LINEN[state.linen].name.toLowerCase(),
    DENSITY[state.density].name.toLowerCase()
  ];
  const summary = `A ${t.name} ${occasionLabel().toLowerCase().replace(" ceremony and reception", "")} in the ${f.name.toLowerCase()} for ${state.guests} guests, with ${fl.name.toLowerCase()}, ${customBits.join(", ")}.${addonNames.length ? " " + addonNames.map(n => n[0].toUpperCase() + n.slice(1)).join(", ") + " included." : ""}${state.customName ? " The stage is personalised for " + state.customName + "." : ""}`;
  $("#builderSummary").textContent = summary;

  $("#estimateValue").textContent = inr(est.total);
  $("#estimateRange").textContent = `Indicative range ${inrShort(est.low)} to ${inrShort(est.high)}`;
  const breakdownList = $("#breakdownList");
  if (breakdownList) {
    breakdownList.innerHTML = est.lines.map(([label, v]) =>
      `<li><span>${label}</span><span>${v > 0 ? inr(v) : "Included"}</span></li>`).join("") +
      `<li><span>Estimate</span><span>${inr(est.total)}</span></li>`;
  }

  $("#guestOutput").textContent = state.guests;
  const guestRange = $("#guestRange");
  if (guestRange) {
    const min = Number(guestRange.min) || 0, max = Number(guestRange.max) || 100;
    guestRange.style.setProperty("--fill", `${Math.round(((state.guests - min) / (max - min)) * 100)}%`);
  }
  const nameField = $("#customName");
  if (nameField && document.activeElement !== nameField && nameField.value !== state.customName) nameField.value = state.customName;
  const designText = `${summary}
Theme: ${t.name} (${t.bestFor})
Floor plan: ${f.name} · Seating: ${SEATING[state.seating].name}
Entry gate: ${ENTRY_GATES[state.entry].name} · Stage: ${STAGES[state.stage].name}${state.customName ? " (" + state.customName + ")" : ""}
Flowers: ${fl.name}, ${DENSITY[state.density].name.toLowerCase()}
Lighting: ${LIGHTING[state.lighting].name} · Table and linen: ${LINEN[state.linen].name}
Palette: ${t.paletteNames}; ${fl.paletteNames}
Estimated ${inr(est.total)} (range ${inrShort(est.low)} to ${inrShort(est.high)}).`;
  state.designText = designText;
  const designField = $("#fDesign");
  if (designField) designField.value = designText;
  const guestsField = $("#fGuests");
  if (guestsField && document.activeElement !== guestsField) guestsField.value = state.guests;
}

function renderAddons() {
  if (!$("#addonList")) return;
  $("#addonList").innerHTML = ADDONS.map(a => `
    <label class="addon"><input type="checkbox" value="${a.id}"><span>${a.name}<small>${a.detail}</small></span></label>`).join("");
  $$("#addonList input").forEach(cb => cb.addEventListener("change", () => {
    cb.checked ? state.addons.add(cb.value) : state.addons.delete(cb.value);
    updateBuilder();
  }));
}

/* Lightbox */
let lightboxIndex = 0;
function visibleGallery() {
  return GALLERY.map((g, i) => ({ ...g, i })).filter(g => {
    const el = $$(".gallery-item")[g.i];
    return el && !el.hidden;
  });
}
function openLightbox(globalIndex) {
  const vis = visibleGallery();
  lightboxIndex = Math.max(0, vis.findIndex(g => g.i === globalIndex));
  showLightbox();
  $("#lightbox").showModal();
}
function showLightbox() {
  const vis = visibleGallery();
  if (!vis.length) return;
  lightboxIndex = (lightboxIndex + vis.length) % vis.length;
  const g = vis[lightboxIndex];
  $("#lightboxImg").src = IMG(g.img, 1200);
  $("#lightboxImg").alt = g.alt;
  $("#lightboxCaption").textContent = `${g.title} · ${g.sub}`;
}
function stepLightbox(dir) { lightboxIndex += dir; showLightbox(); }

/* Enquiry form */
function handleSubmit(e) {
  e.preventDefault();
  const name = $("#fName").value.trim();
  const phoneRaw = $("#fPhone").value.trim();
  const phoneDigits = phoneRaw.replace(/\D/g, "");
  const date = $("#fDate").value;
  const city = $("#fCity").value.trim();
  const guests = $("#fGuests").value.trim();
  const email = $("#fEmail").value.trim();
  const design = $("#fDesign").value.trim();
  const message = $("#fMessage").value.trim();
  const errorEl = $("#formError");

  const fail = (msg) => { errorEl.textContent = msg; errorEl.hidden = false; errorEl.focus?.(); };
  if (name.length < 2) return fail("Please tell us your name.");
  if (phoneDigits.length < 10) return fail("Please add a phone number we can reach you on.");
  if (!date) return fail("Please choose your event date. If it is not fixed yet, pick your best guess.");
  if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) return fail("That email looks incomplete. Please check it, or leave it blank.");

  errorEl.hidden = true;
  const ref = "MMT-" + Math.random().toString(36).slice(2, 7).toUpperCase();
  const enquiry = { ref, name, phone: phoneRaw, email, date, city, guests, design, message, at: new Date().toISOString() };
  try {
    const saved = JSON.parse(localStorage.getItem("momentraEnquiries") || "[]");
    saved.push(enquiry);
    localStorage.setItem("momentraEnquiries", JSON.stringify(saved));
  } catch (_) { /* storage unavailable; the WhatsApp and email links still carry the brief */ }

  const niceDate = new Date(date + "T00:00:00").toLocaleDateString("en-IN", { weekday: "long", day: "numeric", month: "long", year: "numeric" });
  $("#successSummary").textContent = `${name.split(" ")[0]}, we have your ${occasionLabel().toLowerCase()} brief for ${niceDate}${city ? " in " + city : ""}${guests ? " for around " + guests + " guests" : ""}.`;
  $("#successRef").textContent = ref;

  const bodyText = [
    `New Momentra enquiry (${ref})`,
    `Name: ${name}`,
    `Phone: ${phoneRaw}`,
    email ? `Email: ${email}` : null,
    `Date: ${niceDate}`,
    city ? `City: ${city}` : null,
    guests ? `Guests: ${guests}` : null,
    design ? `\nDesign:\n${design}` : null,
    message ? `\nNote:\n${message}` : null
  ].filter(Boolean).join("\n");
  $("#whatsappLink").href = `https://wa.me/${CONFIG.phoneDigits}?text=${encodeURIComponent(bodyText)}`;
  $("#emailLink").href = `mailto:${CONFIG.email}?subject=${encodeURIComponent("Event enquiry " + ref)}&body=${encodeURIComponent(bodyText)}`;

  $("#enquiryForm").hidden = true;
  const success = $("#enquirySuccess");
  success.hidden = false;
  success.focus();
}
function resetForm() {
  $("#enquiryForm").reset();
  $("#enquiryForm").hidden = false;
  $("#enquirySuccess").hidden = true;
  updateBuilder();
  $("#fName").focus();
}

/* Init */
document.addEventListener("DOMContentLoaded", () => {
  renderOccasions();
  renderThemes();
  renderThemeFilterCounts();
  renderGallery();
  renderAddons();

  wireFilter("[data-filter]", "filter", "#occasionGrid > .event-card", "#occasionEmpty");
  wireFilter("[data-theme-filter]", "themeFilter", "#themeGrid > .event-card", null);
  wireFilter("[data-gallery-filter]", "galleryFilter", "#galleryGrid .gallery-item", null);
  $$("[data-gallery-filter]").forEach(b => b.addEventListener("click", () => setTimeout(() => { carouselActive = 0; renderCarousel(); }, 0)));

  const occSel = $("#occasionSelect");
  if (occSel) occSel.addEventListener("change", e => { state.occasion = e.target.value; updateBuilder(); });
  const nameInput = $("#customName");
  if (nameInput) nameInput.addEventListener("input", e => { state.customName = e.target.value.trim(); updateBuilder(); });
  const guestRange = $("#guestRange");
  if (guestRange) guestRange.addEventListener("input", e => { state.guests = Number(e.target.value); updateBuilder(); });

  // Builder presets from links, for example builder.html?occasion=birthday&theme=pastel&floor=terrace
  const params = new URLSearchParams(location.search);
  if (params.get("theme") && THEMES[params.get("theme")]) state.theme = params.get("theme");
  if (params.get("floor") && FLOORS[params.get("floor")]) state.floor = params.get("floor");
  if (params.get("flowers") && FLOWERS[params.get("flowers")]) state.flowers = params.get("flowers");
  if (params.get("entry") && ENTRY_GATES[params.get("entry")]) state.entry = params.get("entry");
  if (params.get("stage") && STAGES[params.get("stage")]) state.stage = params.get("stage");
  if (params.get("seating") && SEATING[params.get("seating")]) state.seating = params.get("seating");
  if (params.get("lighting") && LIGHTING[params.get("lighting")]) state.lighting = params.get("lighting");
  if (params.get("linen") && LINEN[params.get("linen")]) state.linen = params.get("linen");
  if (params.get("density") && DENSITY[params.get("density")]) state.density = params.get("density");
  if (params.get("name")) state.customName = params.get("name").slice(0, 28);
  const catParam = params.get("cat");
  if (catParam) {
    const occBtn = $(`[data-filter="${catParam}"]`);
    if (occBtn) occBtn.click();
    const galBtn = $(`[data-gallery-filter="${catParam}"]`);
    if (galBtn) galBtn.click();
    const themeBtn = $(`[data-theme-filter="${catParam}"]`);
    if (themeBtn) themeBtn.click();
  }
  if (occSel && params.get("occasion") && [...occSel.options].some(o => o.value === params.get("occasion"))) {
    occSel.value = params.get("occasion");
    state.occasion = params.get("occasion");
  }

  // Hand the built design to the contact page form
  $$("#builderCta, #builderCtaBottom").forEach(link => link.addEventListener("click", () => {
    try {
      localStorage.setItem("momentraDesign", state.designText || "");
      localStorage.setItem("momentraOccasion", occasionLabel());
    } catch (_) { /* storage unavailable; the form still works without the prefill */ }
  }));

  // Chapter rail follows the section in view
  const stepLinks = $$(".studio-steps a");
  if (stepLinks.length) {
    const chapters = $$(".studio-chapter");
    const stepIO = new IntersectionObserver(entries => {
      entries.forEach(en => {
        if (!en.isIntersecting) return;
        const id = "#" + en.target.id;
        stepLinks.forEach(a => a.classList.toggle("is-active", a.getAttribute("href") === id));
      });
    }, { rootMargin: "-34% 0px -52% 0px" });
    chapters.forEach(c => { if (c.id) stepIO.observe(c); });
  }

  // Download the current 3D plan as a standalone SVG
  const downloadPlan = $("#downloadPlan");
  if (downloadPlan) downloadPlan.addEventListener("click", () => {
    const svg = $("#floorplan svg");
    if (!svg) return;
    const clone = svg.cloneNode(true);
    clone.setAttribute("xmlns", "http://www.w3.org/2000/svg");
    const title = document.createElementNS("http://www.w3.org/2000/svg", "title");
    title.textContent = "Momentra floor plan";
    clone.prepend(title);
    const blob = new Blob([new XMLSerializer().serializeToString(clone)], { type: "image/svg+xml" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "momentra-floor-plan.svg";
    document.body.appendChild(a);
    a.click();
    a.remove();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  });
  const savedDesign = (() => { try { return localStorage.getItem("momentraDesign"); } catch (_) { return null; } })();
  if (savedDesign && $("#fDesign") && !$("#fDesign").value) $("#fDesign").value = savedDesign;

  document.addEventListener("click", e => {
    const galBtn = e.target.closest(".gallery-open");
    if (!galBtn) return;
    if ($("#galleryCarousel")) {
      const vis = visibleGallery();
      const pos = vis.findIndex(g => g.i === Number(galBtn.dataset.index));
      if (pos !== -1 && pos !== carouselActive) { goToSlide(pos); return; }
    }
    if ($("#lightbox")) openLightbox(Number(galBtn.dataset.index));
  });

  if ($("#lightbox")) {
    $("#lightboxClose").addEventListener("click", () => $("#lightbox").close());
    $("#lightboxPrev").addEventListener("click", () => stepLightbox(-1));
    $("#lightboxNext").addEventListener("click", () => stepLightbox(1));
    $("#lightbox").addEventListener("click", e => { if (e.target === e.currentTarget) e.currentTarget.close(); });
  }
  document.addEventListener("keydown", e => {
    if (!$("#lightbox") || !$("#lightbox").open) return;
    if (e.key === "ArrowLeft") stepLightbox(-1);
    if (e.key === "ArrowRight") stepLightbox(1);
  });

  if ($("#enquiryForm")) $("#enquiryForm").addEventListener("submit", handleSubmit);
  if ($("#successReset")) $("#successReset").addEventListener("click", resetForm);

  const siteHeader = $("#siteHeader");
  if (siteHeader) {
    const onScroll = () => siteHeader.classList.toggle("is-scrolled", scrollY > 8);
    addEventListener("scroll", onScroll, { passive: true });
    onScroll();
  }

  const newsletterForm = $("#newsletterForm");
  if (newsletterForm) newsletterForm.addEventListener("submit", e => {
    e.preventDefault();
    const input = $("#newsletterEmail"), msg = $("#newsletterMsg");
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.value.trim())) {
      msg.textContent = "Please enter a valid email address.";
      input.focus();
      return;
    }
    msg.textContent = "Thank you. You are on the list.";
    input.value = "";
  });

  if (matchMedia("(max-width: 1080px)").matches) {
    $$(".nav-item.has-mega .nav-link").forEach(link => {
      link.addEventListener("click", e => {
        const item = link.closest(".nav-item");
        const willOpen = !item.classList.contains("open");
        $$(".nav-item.has-mega.open").forEach(i => { i.classList.remove("open"); i.querySelector(".nav-link").setAttribute("aria-expanded", "false"); });
        if (willOpen) { item.classList.add("open"); link.setAttribute("aria-expanded", "true"); e.preventDefault(); }
      });
    });
  }

  const menuBtn = $("#menuBtn"), nav = $("#mainNav");
  menuBtn.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    menuBtn.setAttribute("aria-expanded", String(open));
  });
  $$("#mainNav a").forEach(a => a.addEventListener("click", () => {
    if (a.classList.contains("nav-link")) return; // mega parents are handled by the accordion above
    nav.classList.remove("open"); menuBtn.setAttribute("aria-expanded", "false");
  }));

  const preloader = $("#preloader");
  if (preloader && !preloader.classList.contains("is-done")) {
    const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const countEl = $("#preloaderCount");
    const barFill = $("#preloaderBarFill");
    const DURATION = reduced ? 0 : 1350;
    const t0 = performance.now();
    const tick = t => {
      const p = DURATION ? Math.min(1, (t - t0) / DURATION) : 1;
      const eased = p < 0.5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2;
      if (countEl) countEl.textContent = Math.round(eased * 100) + "%";
      if (barFill) barFill.style.transform = `scaleX(${eased})`;
      if (p < 1) requestAnimationFrame(tick);
    };
    if (reduced) { tick(t0); } else { requestAnimationFrame(tick); }
    setTimeout(() => {
      preloader.classList.add("is-open");
      document.documentElement.classList.remove("is-loading");
      setTimeout(() => document.body.classList.add("is-revealed"), reduced ? 0 : 500);
      setTimeout(() => preloader.classList.add("is-done"), reduced ? 80 : 2050);
    }, DURATION);
  } else {
    document.body.classList.add("is-revealed");
  }

  const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  // Hero film: alternate the two clips and swap the heading to match each scene
  const heroVideo = $("#heroVideo");
  const heroNext = $("#heroVideoNext");
  if (heroVideo && heroNext) {
    const heroCopy = $("[data-hero-copy]");
    const heroTitle = $("[data-hero-title]");
    const heroSub = $("[data-hero-sub]");
    const heroIndex = $("[data-hero-index]");
    const heroTotal = $("[data-hero-total]");
    const heroToggle = $("[data-hero-toggle]");
    const heroProgress = $("[data-hero-progress]");
    const sources = $$("#heroVideo source").map(s => s.getAttribute("src"));
    const mobileSources = $$("#heroVideo source").map(s => s.dataset.mobile);
    const mobile = matchMedia("(max-width: 860px)").matches;
    if (mobile && mobileSources[0]) {
      heroVideo.src = mobileSources[0];
      sources[0] = mobileSources[0];
    }
    for (let i = 1; i < sources.length; i++) if (mobile && mobileSources[i]) sources[i] = mobileSources[i];
    const scenes = [
      { title: "An evening in the garden", sub: "Open-air celebrations, dressed in bloom and lit by strings of warm light." },
      { title: "The room, dressed in light", sub: "Indoor receptions, composed table by table and finished to the last detail." }
    ];
    let active = heroVideo, idle = heroNext, scene = 0, paused = reducedMotion;
    const pad = n => String(n + 1).padStart(2, "0");
    heroVideo.loop = false;
    heroNext.loop = false;
    heroVideo.dataset.scene = "0";
    if (heroTotal) heroTotal.textContent = pad(sources.length - 1);
    const label = () => {
      if (!heroToggle) return;
      const stopped = paused || active.paused;
      heroToggle.textContent = stopped ? "Play film" : "Pause film";
      heroToggle.classList.toggle("is-paused", stopped);
    };
    const showCopy = i => {
      const s = scenes[i % scenes.length];
      if (!s) return;
      if (heroTitle) heroTitle.textContent = s.title;
      if (heroSub) heroSub.textContent = s.sub;
      if (heroIndex) heroIndex.textContent = pad(i);
    };
    const swapCopy = i => {
      if (!heroCopy || reducedMotion) { showCopy(i); return; }
      heroCopy.classList.add("is-swapping");
      setTimeout(() => { showCopy(i); heroCopy.classList.remove("is-swapping"); }, 430);
    };
    const arm = () => {
      const next = (scene + 1) % sources.length;
      if (!sources[next] || idle.dataset.scene === String(next)) return;
      idle.dataset.scene = String(next);
      idle.preload = "auto";
      idle.src = sources[next];
      idle.load();
    };
    const swap = () => {
      if (paused) return;
      const next = (scene + 1) % sources.length;
      if (idle.dataset.scene !== String(next) || idle.readyState < 2) {
        active.currentTime = 0;
        active.play().catch(() => {});
        return;
      }
      const outgoing = active;
      idle.play().then(() => {
        idle.classList.add("is-active");
        outgoing.classList.remove("is-active");
        active = idle;
        idle = outgoing;
        scene = next;
        if (heroProgress) heroProgress.style.transform = "scaleX(0)";
        swapCopy(scene);
        label();
      }).catch(() => {
        active.currentTime = 0;
        active.play().catch(() => {});
      });
    };
    [heroVideo, heroNext].forEach(v => {
      v.addEventListener("ended", swap);
      v.addEventListener("play", label);
      v.addEventListener("pause", label);
      v.addEventListener("timeupdate", () => {
        if (v !== active || !v.duration) return;
        if (heroProgress) heroProgress.style.transform = `scaleX(${v.currentTime / v.duration})`;
        if (v.duration - v.currentTime < 4) arm();
      });
    });
    heroToggle?.addEventListener("click", () => {
      if (active.paused) { paused = false; active.play().catch(() => {}); }
      else { paused = true; active.pause(); }
      label();
    });
    document.addEventListener("visibilitychange", () => {
      if (document.hidden) { heroVideo.pause(); heroNext.pause(); }
      else if (!paused) active.play().catch(() => {});
    });
    if (reducedMotion) { heroVideo.pause(); heroNext.pause(); }
    else { heroVideo.play().catch(() => {}); }
    label();
  }

  if (!reducedMotion) {
    const counters = $$("[data-count]");
    if (counters.length) {
      const cio = new IntersectionObserver(entries => {
        entries.forEach(en => {
          if (!en.isIntersecting) return;
          cio.unobserve(en.target);
          const target = Number(en.target.dataset.count);
          const t0 = performance.now();
          const step = t => {
            const p = Math.min(1, (t - t0) / 1400);
            en.target.textContent = Math.round(target * (1 - Math.pow(1 - p, 3)));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
        });
      }, { threshold: 0.4 });
      counters.forEach(el => cio.observe(el));
    }

    const heroBg = $("#heroBg");
    if (heroBg) {
      let ticking = false;
      addEventListener("scroll", () => {
        if (ticking) return;
        ticking = true;
        requestAnimationFrame(() => {
          const y = scrollY;
          heroBg.style.transform = y < innerHeight ? `translateY(${y * 0.22}px) scale(1.08)` : "";
          ticking = false;
        });
      }, { passive: true });
    }
  }

  const io = new IntersectionObserver(entries => {
    entries.forEach(en => { if (en.isIntersecting) { en.target.classList.add("in"); io.unobserve(en.target); } });
  }, { threshold: .12 });
  $$(".reveal").forEach(el => io.observe(el));

  wirePlan3D();
  updateBuilder();
});
