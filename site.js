// King Smart website. Contact details live in CONTACT below: fill them in and every button on the page uses them.
// Leave a value empty ("") and the page simply leaves that line out.
const CONTACT = {
  phone: "0706 385 6522",     // (shown and used for the Call button)
  whatsapp: "2347063856522", // (international form, no + or spaces)
  email: "",      // e.g. "sales@kingsmart.ng"
  address: "No 12 Luvu Dadaki, by Angwa Lemu Road, Masaka, Karu, Nasarawa State, Nigeria",
  hours: "Monday – Saturday, 8am – 6pm",
};

// Sample products. Items without a photo use a picture drawn in code (no file to download).
// To show a photo, put a 4:3 image in images/ and set photo: "images/name.webp" and alt: "what it shows".
const PRODUCTS = [
  { group: "solar", art: "panel", photo: "images/solar-panel-mono.webp", alt: "Two monocrystalline solar panels on a stand", name: "Monocrystalline solar panels", spec: "300W – 550W · 25-year rated life", text: "High-efficiency panels for rooftops and ground mounts." },
  { group: "solar", art: "bifacial", name: "Bifacial solar panels", spec: "450W – 600W", text: "Collect light on both sides for more power on open ground." },
  { group: "solar", art: "mppt", photo: "images/mppt-controller.webp", alt: "Solar charge controller with display and terminals", name: "MPPT charge controllers", spec: "30A – 100A · 12/24/48V", text: "Get the most out of your panels and protect your batteries." },
  { group: "solar", art: "streetlight", name: "Solar street & flood lights", spec: "All-in-one · auto dusk-to-dawn", text: "For estates, compounds, streets and car parks." },
  { group: "solar", art: "mount", name: "Mounting kits & accessories", spec: "Rails, clamps, MC4 connectors", text: "Everything needed to fix panels firmly and safely." },
  { group: "inverter", art: "inverter", photo: "images/inverter.webp", alt: "Inverter unit with display, cooling fan and power outlets", name: "Pure sine wave inverters", spec: "1.5kVA – 5kVA", text: "Clean, quiet power that is safe for TVs, laptops and fridges." },
  { group: "inverter", art: "hybrid", photo: "images/inverter-hybrid.webp", alt: "Wall-mounted hybrid inverter with display showing power and battery voltage", name: "Hybrid solar inverters", spec: "3.5kVA – 10kVA · built-in MPPT", text: "Grid, solar and battery in one smart unit with app monitoring." },
  { group: "inverter", art: "lithium", photo: "images/battery-lithium.webp", alt: "Floor-standing lithium battery cabinet with control panel", name: "Lithium (LiFePO4) batteries", spec: "2.5kWh – 15kWh · 6000+ cycles", text: "Long life, fast charging and no maintenance." },
  { group: "inverter", art: "tubular", photo: "images/battery-tubular.webp", alt: "12V deep-cycle battery with two terminals", name: "Tubular deep-cycle batteries", spec: "200Ah – 220Ah · 12V", text: "Tough, dependable batteries for everyday backup." },
  { group: "inverter", art: "stabilizer", name: "Stabilizers & AVRs", spec: "2kVA – 20kVA", text: "Protect your appliances from low and high voltage." },
  { group: "electrical", art: "breaker", name: "Circuit breakers & DB boxes", spec: "MCBs, RCDs, isolators", text: "Distribution boards and breakers for safe circuits." },
  { group: "electrical", art: "cable", name: "Cables & wires", spec: "1.5mm – 16mm · solar DC cable", text: "Quality copper wiring for houses, offices and solar." },
  { group: "electrical", art: "changeover", name: "Changeover switches", spec: "Manual & automatic (ATS)", text: "Switch safely between grid, generator and inverter." },
  { group: "electrical", art: "bulb", photo: "images/led-bulb.webp", alt: "Energy-saving light bulb", name: "LED bulbs & panel lights", spec: "Energy-saving · long life", text: "Bright lighting that makes your batteries last longer." },
  { group: "electrical", art: "socket", name: "Sockets & switches", spec: "Single, double, industrial", text: "Durable fittings for homes and businesses." },
  { group: "electrical", art: "surge", name: "Surge protectors", spec: "AC & DC protection", text: "Guard your system against lightning and power surges." },
];

const GROUP_NAME = { solar: "Solar", inverter: "Inverters & batteries", electrical: "Electrical" };

// Product drawings (viewBox 0 0 160 120).
const ART = {
  panel: `<rect x="22" y="14" width="116" height="84" rx="4" fill="#123a6b" stroke="#c9d6e8" stroke-width="3"/>
    <path d="M51 14v84M80 14v84M109 14v84M22 42h116M22 70h116" stroke="#6f93c2" stroke-width="2"/>
    <path d="M30 20l18 16" stroke="#fff" stroke-opacity=".35" stroke-width="5" stroke-linecap="round"/>
    <path d="M70 98v12M90 98v12M60 110h40" stroke="#5b6573" stroke-width="4" stroke-linecap="round"/>`,
  bifacial: `<g transform="skewX(-12) translate(18 0)"><rect x="22" y="16" width="110" height="74" rx="3" fill="#1d4e89" stroke="#e8eef6" stroke-width="3"/>
    <path d="M44 16v74M66 16v74M88 16v74M110 16v74M22 41h110M22 65h110" stroke="#9fb8d8" stroke-width="1.5"/></g>
    <path d="M40 90l-6 22M120 90l-6 22" stroke="#5b6573" stroke-width="4" stroke-linecap="round"/>
    <circle cx="140" cy="20" r="10" fill="#ffb703"/>`,
  mppt: `<rect x="36" y="14" width="88" height="92" rx="8" fill="#f2f4f7" stroke="#0b2545" stroke-width="3"/>
    <rect x="50" y="26" width="60" height="26" rx="3" fill="#1b998b"/><text x="80" y="44" font-size="13" text-anchor="middle" fill="#fff" font-family="monospace">MPPT</text>
    <circle cx="58" cy="66" r="5" fill="#ffb703"/><circle cx="80" cy="66" r="5" fill="#1b998b"/><circle cx="102" cy="66" r="5" fill="#c8553d"/>
    <path d="M50 84h60M50 94h60" stroke="#a3acb9" stroke-width="5" stroke-linecap="round"/>`,
  streetlight: `<path d="M60 112V30q0-12 12-12h40" stroke="#5b6573" stroke-width="6" fill="none" stroke-linecap="round"/>
    <rect x="96" y="10" width="44" height="18" rx="3" fill="#123a6b" stroke="#c9d6e8" stroke-width="2"/>
    <path d="M100 28l-14 40h60l-14-40z" fill="#ffe08a" opacity=".55"/>
    <rect x="102" y="28" width="32" height="8" rx="2" fill="#f2f4f7" stroke="#0b2545" stroke-width="2"/>
    <rect x="46" y="108" width="28" height="6" rx="3" fill="#5b6573"/>`,
  mount: `<path d="M20 90L110 30M50 100l90-60" stroke="#8a96a8" stroke-width="7" stroke-linecap="round"/>
    <path d="M40 78v28M126 50v30" stroke="#5b6573" stroke-width="5" stroke-linecap="round"/>
    <rect x="60" y="56" width="14" height="10" rx="2" fill="#0b2545" transform="rotate(-33 67 61)"/>
    <rect x="96" y="66" width="22" height="12" rx="4" fill="#1b998b"/><rect x="118" y="69" width="16" height="6" rx="2" fill="#0b2545"/>`,
  inverter: `<rect x="34" y="12" width="92" height="98" rx="10" fill="#fff" stroke="#0b2545" stroke-width="3"/>
    <rect x="48" y="26" width="64" height="30" rx="4" fill="#0b2545"/><text x="80" y="46" font-size="13" text-anchor="middle" fill="#7ee0d0" font-family="monospace">230V~</text>
    <circle cx="60" cy="72" r="6" fill="#1b998b"/><circle cx="80" cy="72" r="6" fill="#ffb703"/><circle cx="100" cy="72" r="6" fill="#c8553d"/>
    <path d="M52 92h56" stroke="#d6dbe3" stroke-width="8" stroke-linecap="round"/>`,
  hybrid: `<rect x="30" y="10" width="100" height="100" rx="12" fill="#f7f9fc" stroke="#0b2545" stroke-width="3"/>
    <rect x="44" y="22" width="72" height="34" rx="4" fill="#0b2545"/>
    <path d="M52 44l8-12 8 12M78 30v18M96 32l-6 12h8l-6 12" stroke="#ffb703" stroke-width="2.5" fill="none" stroke-linecap="round" stroke-linejoin="round"/>
    <text x="80" y="76" font-size="12" text-anchor="middle" fill="#0b2545" font-family="sans-serif" font-weight="700">HYBRID</text>
    <circle cx="64" cy="92" r="4" fill="#1b998b"/><circle cx="80" cy="92" r="4" fill="#1b998b"/><circle cx="96" cy="92" r="4" fill="#ffb703"/>`,
  lithium: `<rect x="40" y="10" width="80" height="102" rx="8" fill="#e9eef5" stroke="#0b2545" stroke-width="3"/>
    <rect x="52" y="24" width="56" height="20" rx="3" fill="#1b998b"/><text x="80" y="38" font-size="11" text-anchor="middle" fill="#fff" font-family="sans-serif" font-weight="700">LiFePO4</text>
    <rect x="54" y="56" width="52" height="40" rx="4" fill="#fff" stroke="#a3acb9" stroke-width="2"/>
    <rect x="58" y="80" width="10" height="12" fill="#1b998b"/><rect x="70" y="72" width="10" height="20" fill="#1b998b"/><rect x="82" y="66" width="10" height="26" fill="#1b998b"/><rect x="94" y="60" width="8" height="32" fill="#1b998b"/>`,
  tubular: `<rect x="26" y="34" width="108" height="72" rx="6" fill="#2b2d42"/>
    <rect x="26" y="34" width="108" height="16" rx="6" fill="#40435e"/>
    <rect x="40" y="22" width="16" height="14" rx="2" fill="#c8553d"/><rect x="104" y="22" width="16" height="14" rx="2" fill="#5b6573"/>
    <text x="48" y="32" font-size="12" text-anchor="middle" fill="#fff" font-family="sans-serif">+</text><text x="112" y="32" font-size="12" text-anchor="middle" fill="#fff" font-family="sans-serif">−</text>
    <text x="80" y="84" font-size="15" text-anchor="middle" fill="#ffb703" font-family="sans-serif" font-weight="700">220Ah</text>`,
  stabilizer: `<rect x="30" y="22" width="100" height="84" rx="10" fill="#fff" stroke="#0b2545" stroke-width="3"/>
    <circle cx="62" cy="62" r="22" fill="#f2f4f7" stroke="#0b2545" stroke-width="2"/><path d="M62 62l12-12" stroke="#c8553d" stroke-width="3" stroke-linecap="round"/>
    <path d="M46 62a16 16 0 0 1 32 0" stroke="#1b998b" stroke-width="3" fill="none"/>
    <rect x="94" y="44" width="24" height="12" rx="2" fill="#0b2545"/><circle cx="106" cy="76" r="7" fill="#ffb703"/>`,
  breaker: `<rect x="18" y="20" width="124" height="80" rx="6" fill="#f2f4f7" stroke="#0b2545" stroke-width="3"/>
    ${[0, 1, 2, 3, 4].map((i) => `<rect x="${28 + i * 22}" y="34" width="18" height="52" rx="2" fill="#fff" stroke="#8a96a8" stroke-width="2"/><rect x="${32 + i * 22}" y="${i % 2 ? 54 : 44}" width="10" height="12" rx="1" fill="${i === 0 ? "#c8553d" : "#0b2545"}"/>`).join("")}`,
  cable: `<circle cx="66" cy="62" r="42" fill="#c8553d"/><circle cx="66" cy="62" r="30" fill="#a8432f"/><circle cx="66" cy="62" r="16" fill="#f2f4f7"/>
    <path d="M36 40a42 42 0 0 1 60 0M30 62a36 36 0 0 1 72 0" stroke="#e07a62" stroke-width="3" fill="none"/>
    <path d="M100 76q30 10 44 32" stroke="#c8553d" stroke-width="7" fill="none" stroke-linecap="round"/><path d="M142 106l6 8" stroke="#d4a017" stroke-width="4" stroke-linecap="round"/>`,
  changeover: `<rect x="34" y="14" width="92" height="94" rx="6" fill="#e6e9ee" stroke="#0b2545" stroke-width="3"/>
    <rect x="70" y="30" width="20" height="62" rx="4" fill="#5b6573"/><rect x="62" y="34" width="36" height="16" rx="3" fill="#c8553d"/>
    <text x="50" y="40" font-size="10" text-anchor="middle" fill="#0b2545" font-family="sans-serif">I</text><text x="50" y="66" font-size="10" text-anchor="middle" fill="#0b2545" font-family="sans-serif">0</text><text x="50" y="92" font-size="10" text-anchor="middle" fill="#0b2545" font-family="sans-serif">II</text>`,
  bulb: `<circle cx="80" cy="50" r="32" fill="#fff3c4" stroke="#ffb703" stroke-width="3"/>
    <path d="M66 50h28M70 60h20" stroke="#ffb703" stroke-width="3" stroke-linecap="round"/>
    <rect x="66" y="80" width="28" height="22" rx="3" fill="#a3acb9"/><path d="M66 87h28M66 94h28" stroke="#5b6573" stroke-width="2"/>
    <path d="M38 22l-10-8M122 22l10-8M30 52H16M130 52h14" stroke="#ffb703" stroke-width="3" stroke-linecap="round"/>`,
  socket: `<rect x="30" y="20" width="100" height="80" rx="10" fill="#fff" stroke="#0b2545" stroke-width="3"/>
    <rect x="44" y="36" width="34" height="48" rx="4" fill="#f2f4f7"/><rect x="58" y="42" width="6" height="12" rx="1" fill="#0b2545"/><rect x="50" y="64" width="6" height="10" rx="1" fill="#0b2545"/><rect x="66" y="64" width="6" height="10" rx="1" fill="#0b2545"/>
    <rect x="90" y="40" width="26" height="40" rx="4" fill="#f2f4f7" stroke="#a3acb9" stroke-width="2"/><rect x="96" y="46" width="14" height="14" rx="2" fill="#c8553d"/>`,
  surge: `<rect x="46" y="14" width="68" height="96" rx="6" fill="#fff" stroke="#0b2545" stroke-width="3"/>
    <rect x="56" y="24" width="48" height="16" rx="2" fill="#0b2545"/>
    <path d="M86 50l-16 26h14l-8 24 22-32H84l8-18z" fill="#ffb703" stroke="#c88a00" stroke-width="1.5" stroke-linejoin="round"/>`,
};

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]);
const waLink = (text) => CONTACT.whatsapp ? `https://wa.me/${CONTACT.whatsapp}?text=${encodeURIComponent(text)}` : null;

function picture(p) {
  if (p.photo) return `<img src="${esc(p.photo)}" alt="${esc(p.alt || p.name)}" width="1200" height="900" loading="lazy" decoding="async">`;
  return `<svg viewBox="0 0 160 120" role="img" aria-label="${esc(p.name)}">${ART[p.art] ?? ""}</svg>`;
}

function renderProducts(group) {
  const grid = document.getElementById("product-grid");
  grid.innerHTML = PRODUCTS.filter((p) => group === "all" || p.group === group).map((p) => {
    const ask = `Hello King Smart, please what is the price of: ${p.name} (${p.spec})?`;
    const href = waLink(ask) ?? "#contact";
    return `<article class="product">
      <div class="pic ${p.group}${p.photo ? " photo" : ""}">${picture(p)}</div>
      <div class="body">
        <span class="kind">${esc(GROUP_NAME[p.group])}</span>
        <h3>${esc(p.name)}</h3>
        <p class="spec">${esc(p.spec)}</p>
        <p>${esc(p.text)}</p>
        <a class="btn small ghost" href="${esc(href)}" ${CONTACT.whatsapp ? 'target="_blank" rel="noopener"' : ""} data-quote="${esc(ask)}">Ask for price</a>
      </div>
    </article>`;
  }).join("");
}

function renderContact() {
  const list = document.getElementById("contact-list");
  const rows = [];
  if (CONTACT.phone) rows.push(`<li><span>📞</span><a href="tel:${esc(CONTACT.phone.replace(/\s/g, ""))}">${esc(CONTACT.phone)}</a></li>`);
  if (CONTACT.whatsapp) rows.push(`<li><span>💬</span><a href="${esc(waLink("Hello King Smart, I'd like to make an enquiry."))}" target="_blank" rel="noopener">Chat on WhatsApp</a></li>`);
  if (CONTACT.email) rows.push(`<li><span>✉️</span><a href="mailto:${esc(CONTACT.email)}">${esc(CONTACT.email)}</a></li>`);
  if (CONTACT.address) rows.push(`<li><span>📍</span>${esc(CONTACT.address)}</li>`);
  if (CONTACT.hours) rows.push(`<li><span>🕘</span>${esc(CONTACT.hours)}</li>`);
  list.innerHTML = rows.join("");
  const float = document.getElementById("wa-float");
  if (CONTACT.whatsapp) { float.href = waLink("Hello King Smart, I'd like to make an enquiry."); float.target = "_blank"; float.rel = "noopener"; float.hidden = false; }
}

// "Ask for price" without WhatsApp set: fill the quote form with the item and jump to it.
document.addEventListener("click", (e) => {
  const a = e.target.closest("a[data-quote]");
  if (!a || a.getAttribute("href") !== "#contact") return;
  const need = document.querySelector("#quote-form [name=need]");
  if (need && !need.value) need.value = a.dataset.quote;
});

document.querySelectorAll(".chip").forEach((chip) => chip.addEventListener("click", () => {
  document.querySelectorAll(".chip").forEach((c) => { c.classList.toggle("on", c === chip); c.setAttribute("aria-selected", c === chip); });
  renderProducts(chip.dataset.group);
}));

document.getElementById("quote-form").addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(e.target);
  const text = `Hello King Smart, I'd like a quote.\nName: ${f.get("name")}\nPhone: ${f.get("phone")}\nLocation: ${f.get("place") || "-"}\nNeed: ${f.get("need")}`;
  const note = document.getElementById("form-note");
  if (CONTACT.whatsapp) { window.open(waLink(text), "_blank", "noopener"); note.textContent = "WhatsApp is opening with your message — just press send."; }
  else if (CONTACT.email) { location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("Quote request")}&body=${encodeURIComponent(text)}`; }
  else if (CONTACT.phone) { note.innerHTML = `Please call us on <a href="tel:${esc(CONTACT.phone.replace(/\s/g, ""))}">${esc(CONTACT.phone)}</a> with these details.`; }
  else { note.textContent = "Our contact line will be here very soon — please check back."; }
});

const menuBtn = document.querySelector(".menu-btn");
menuBtn.addEventListener("click", () => {
  const open = document.querySelector(".nav").classList.toggle("open");
  menuBtn.setAttribute("aria-expanded", open);
});
document.querySelectorAll(".nav a").forEach((a) => a.addEventListener("click", () => document.querySelector(".nav").classList.remove("open")));

document.getElementById("year").textContent = new Date().getFullYear();
renderProducts("all");
renderContact();
