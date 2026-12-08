// Logique commune : langue, en-tête, pied de page, cartes, Supabase, confirmation.
const sb = (window.supabase && /^https:\/\//.test(SUPABASE_URL) && !SUPABASE_URL.includes("VOTRE-PROJET"))
  ? window.supabase.createClient(SUPABASE_URL, SUPABASE_ANON_KEY) : null;

const LANGS = [
  { code: "fr", name: "Français" }, { code: "en", name: "English" }, { code: "es", name: "Español" },
  { code: "zh", name: "中文" }, { code: "ja", name: "日本語" }, { code: "it", name: "Italiano" }, { code: "de", name: "Deutsch" }
];
let lang = localStorage.getItem("moova-lang") || "fr";
if (!LANGS.some((l) => l.code === lang)) lang = "fr";
document.documentElement.lang = lang;
const T = (k) => (UI[lang] && UI[lang][k]) || UI.fr[k] || k;
// Repli : langue demandée, puis anglais, puis français
const L = (o) => (o && (o[lang] || o.en || o.fr)) || "";
const $ = (id) => document.getElementById(id);
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const LOCALE = { fr: "fr-FR", en: "en-AU", es: "es-ES", zh: "zh-CN", ja: "ja-JP", it: "it-IT", de: "de-DE" };
const fmtDate = (d) => new Date(d + "T00:00:00").toLocaleDateString(LOCALE[lang], { day: "numeric", month: "long", year: "numeric" });

function setLang(l) {
  lang = l;
  localStorage.setItem("moova-lang", l);
  document.documentElement.lang = l;
  renderChrome();
  document.dispatchEvent(new Event("langchange"));
}
// Sélecteur de langue (menu déroulant, adapté à 7 langues)
document.addEventListener("change", (e) => {
  if (e.target.classList && e.target.classList.contains("lang-sel")) setLang(e.target.value);
});

function renderChrome() {
  const page = document.body.dataset.page || "";
  const links = NAV.map((i) => {
    if (!i.children) return `<a href="${i.href}" class="${i.id === page ? "current" : ""}">${esc(L(i.label))}</a>`;
    const kids = i.children.map((c) => `<a href="${c.href}" class="${c.id === page ? "current" : ""}">${esc(L(c.label))}</a>`).join("");
    const parentCurrent = i.id === page || i.children.some((c) => c.id === page);
    const head = `<span class="dd-main ${parentCurrent ? "current" : ""}">${esc(L(i.label))}</span>`;
    return `<details class="dd"><summary>${head}<span class="dd-caret" aria-hidden="true">▾</span></summary><div class="dd-menu">${i.href ? `<a href="${i.href}">${esc(L(i.label))}</a>` : ""}${kids}</div></details>`;
  }).join("");
  const h = $("site-header");
  if (h) h.innerHTML = `
    <header class="site-header"><div class="wrap head">
      <a href="index.html" class="logo">MOOVA</a>
      <nav class="nav" aria-label="Navigation">${links}</nav>
      <select class="lang-sel" aria-label="Language">
        ${LANGS.map((l) => `<option value="${l.code}" ${l.code === lang ? "selected" : ""}>${esc(l.name)}</option>`).join("")}
      </select>
    </div></header>`;
  const f = $("site-footer");
  if (f) f.innerHTML = `
    <footer class="site-footer"><div class="wrap foot">
      <div><span class="logo">MOOVA</span><p class="small">${esc(T("footer_about"))}</p><p class="small">${esc(T("brand_tag"))}</p></div>
      <div><h4>${esc(T("footer_links"))}</h4>
        <a href="contact.html">${esc(T("contact"))}</a>
        <a href="index.html#newsletter">${esc(T("newsletter"))}</a>
        <a href="checklist.html">${esc(T("ck_title"))}</a>
        <a href="#" data-soon>${esc(T("about"))}</a>
        <a href="#" data-soon>${esc(T("privacy"))}</a>
        <a href="#" data-soon>${esc(T("legal"))}</a>
      </div>
      <div><h4>${esc(T("footer_social"))}</h4>
        <button class="btn btn-soon" disabled>Instagram : ${esc(T("soon"))}</button>
        <button class="btn btn-soon" disabled>YouTube : ${esc(T("soon"))}</button>
        <button class="btn btn-soon" disabled>TikTok : ${esc(T("soon"))}</button>
      </div>
      <p class="small">${esc(T("footer_ref"))}</p>
    </div></footer>`;
  document.querySelectorAll("[data-i18n]").forEach((el) => (el.textContent = T(el.dataset.i18n)));
  document.querySelectorAll("[data-i18n-ph]").forEach((el) => (el.placeholder = T(el.dataset.i18nPh)));
  document.querySelectorAll("[data-soon]").forEach((el) => el.addEventListener("click", (e) => e.preventDefault()));
}

// Carte de rubrique : visuel provisoire en dégradé, bouton désactivé si lien non renseigné
function card(c, color) {
  const cls = `ph ph-${c.color || color || "ocean"}`;
  const btn = c.link === null || c.link === undefined
    ? `<button class="btn btn-soon" disabled>${esc(T("soon"))}</button>`
    : c.link === "newsletter"
      ? `<a class="btn btn-primary" href="index.html#newsletter">${esc(L(c.label))}</a>`
      : `<a class="btn btn-primary" href="${esc(c.link)}" target="_blank" rel="noopener">${esc(L(c.label))}</a>`;
  const ref = c.referral ? `<small class="ref-note">${esc(T("referral_note"))}</small>` : "";
  return `<li class="card ${c.highlight ? "card-hl" : ""}">
    <div class="${cls}" aria-hidden="true"></div>
    <div class="card-body"><h3>${esc(L(c.title))}</h3><p>${esc(L(c.text))}</p>${btn}${ref}</div>
  </li>`;
}

function renderRubrique() {
  const id = new URLSearchParams(location.search).get("p");
  const p = PAGES[id];
  const main = $("main");
  if (!main) return;
  if (!p) { main.innerHTML = `<section class="wrap pad"><p>${esc(T("not_found"))}</p></section>`; return; }
  document.title = `${L(p.title)} · MOOVA`;
  main.innerHTML = `
    <section class="hero-sm"><div class="wrap"><h1>${esc(L(p.title))}</h1><p>${esc(L(p.intro))}</p></div></section>
    <section class="wrap pad"><ul class="cards">${p.cards.map((c) => card(c, p.color)).join("")}</ul></section>`;
}

// Activités : Supabase si disponible, sinon exemples signalés
async function fetchActivities() {
  if (!sb) return { data: DEMO_ACTIVITIES, demo: true };
  const { data, error } = await sb.from("activities").select("*")
    .order("event_date", { ascending: true, nullsFirst: false })
    .order("created_at", { ascending: false });
  if (error || !data || !data.length) return { data: DEMO_ACTIVITIES, demo: true, error: !!error };
  return { data, demo: false };
}

// Confirmation personnalisée (remplace confirm())
function askConfirm(message) {
  return new Promise((resolve) => {
    const wrap = document.createElement("div");
    wrap.className = "modal";
    wrap.innerHTML = `<div class="modal-box" role="dialog" aria-modal="true">
      <p>${esc(message)}</p>
      <div class="form-actions"><button class="btn btn-primary" data-y>${esc(T("yes"))}</button>
      <button class="btn btn-ghost" data-n>${esc(T("no"))}</button></div></div>`;
    document.body.appendChild(wrap);
    const done = (v) => { wrap.remove(); resolve(v); };
    wrap.querySelector("[data-y]").onclick = () => done(true);
    wrap.querySelector("[data-n]").onclick = () => done(false);
  });
}

// Formulaires contact et newsletter (présents sur les pages concernées)
document.addEventListener("submit", async (e) => {
  const f = e.target;
  if (f.id === "contactForm") {
    e.preventDefault();
    if (!sb) { $("contactMsg").textContent = T("contact_error"); return; }
    const { error } = await sb.from("contact_messages").insert({ name: f.name.value.trim(), email: f.email.value.trim(), message: f.message.value.trim() });
    $("contactMsg").textContent = error ? T("contact_error") : T("contact_ok");
    if (!error) f.reset();
  }
  if (f.id === "newsletterForm") {
    e.preventDefault();
    if (!f.consent.checked) { $("newsletterMsg").textContent = T("nl_required"); return; }
    if (!sb) { $("newsletterMsg").textContent = T("nl_error"); return; }
    const { error } = await sb.from("newsletter_subscribers").insert({ email: f.email.value.trim().toLowerCase(), first_name: f.first_name.value.trim() });
    $("newsletterMsg").textContent = error ? T("nl_error") : T("nl_ok");
    if (!error) f.reset();
  }
});

renderChrome();
