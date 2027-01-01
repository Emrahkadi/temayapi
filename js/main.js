/* ===== Tema Yapı Sistemleri ===== */

const $ = (s, c = document) => c.querySelector(s);
const $$ = (s, c = document) => [...c.querySelectorAll(s)];

/* ---- İletişim bilgileri (js/ayarlar.js) ---- */
const intl = n => n.replace(/\D/g, "").replace(/^0/, "90");
$$("[data-tel]").forEach(a => {
  const no = AYARLAR[a.dataset.tel];
  if (!no) {
    /* "Hemen Arayın" düğmesi iletişim bölümüne götürür, diğerleri gizlenir */
    if (a.classList.contains("btn")) a.textContent = "İletişime Geçin"; else a.hidden = true;
    return;
  }
  a.href = "tel:+" + intl(no);
  const t = a.matches("[data-no]") ? a : $("[data-no]", a);
  if (t) t.textContent = no;
  const ad = $("[data-ad]", a);
  if (ad && AYARLAR[a.dataset.tel + "Ad"]) ad.textContent = AYARLAR[a.dataset.tel + "Ad"];
});
$$("[data-wa]").forEach(a => {
  if (!AYARLAR.whatsapp) { a.hidden = true; return; }
  const urun = a.dataset.wa;
  a.href = "https://wa.me/" + intl(AYARLAR.whatsapp) + (urun ? "?text=" + encodeURIComponent(`Merhaba, ${urun} için fiyat almak istiyorum.`) : "");
});
[["eposta", "a"], ["adres", "span"], ["saat", "span"]].forEach(([k, el]) => {
  const box = $(`[data-${k}]`), v = AYARLAR[k];
  if (!box) return;
  box.hidden = !v;
  $(el, box).textContent = v;
  if (k === "eposta" && v) $(el, box).href = "mailto:" + v;
});
const form = $("#contactForm");
if (form) form.hidden = !AYARLAR.eposta;
if ($("#contactSoon")) $("#contactSoon").hidden = !!(AYARLAR.telefon1 || AYARLAR.telefon2 || AYARLAR.whatsapp || AYARLAR.eposta);

/* ---- Açılış ---- */
window.addEventListener("load", () => {
  const intro = $("#intro");
  if (!intro) return;
  const wait = sessionStorage.getItem("introSeen") ? 300 : 2400;
  setTimeout(() => {
    intro.classList.add("is-done");
    document.body.classList.remove("is-loading");
    setTimeout(() => document.body.classList.add("is-ready"), 350);
    setTimeout(() => intro.classList.add("is-gone"), 1300);
    sessionStorage.setItem("introSeen", "1");
  }, wait);
});

/* ---- Menü ---- */
const nav = $("#nav");
const burger = $("#burger");
burger.addEventListener("click", () => {
  const open = nav.classList.toggle("is-open");
  burger.setAttribute("aria-expanded", open);
  document.body.style.overflow = open ? "hidden" : "";
});
$$("#navLinks a").forEach(a => a.addEventListener("click", () => {
  nav.classList.remove("is-open");
  burger.setAttribute("aria-expanded", false);
  document.body.style.overflow = "";
}));

const floatBtns = $(".float");
const band = $(".band__bg");
function onScroll() {
  const y = window.scrollY;
  nav.classList.toggle("is-scrolled", y > 40);
  floatBtns.classList.toggle("is-visible", y > window.innerHeight * 0.6);
  if (band) {
    const r = band.parentElement.getBoundingClientRect();
    if (r.bottom > 0 && r.top < innerHeight) band.style.transform = `translateY(${(r.top - innerHeight / 2) * -0.12}px)`;
  }
}
let waiting = false;
function queueScroll() {
  if (waiting) return;
  waiting = true;
  requestAnimationFrame(() => { waiting = false; onScroll(); });
}
window.addEventListener("scroll", queueScroll, { passive: true });
queueScroll();

/* ---- Kaydırınca belirme ---- */
const revObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (!e.isIntersecting) return;
    const el = e.target;
    const sibs = [...el.parentElement.children].filter(c => c.classList.contains("reveal"));
    el.style.transitionDelay = Math.min(sibs.indexOf(el), 6) * 0.08 + "s";
    el.classList.add("is-in");
    revObs.unobserve(el);
  });
}, { threshold: 0.12 });
$$(".reveal").forEach(el => revObs.observe(el));

/* ---- Form: e-posta uygulamasında açar ---- */
if (form) form.addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `Ad Soyad: ${f.get("ad")}\nTelefon: ${f.get("tel")}\nHizmet: ${f.get("hizmet")}\n\n${f.get("mesaj")}`;
  location.href = `mailto:${AYARLAR.eposta}?subject=${encodeURIComponent("Teklif Talebi - " + f.get("ad"))}&body=${encodeURIComponent(body)}`;
});

$("#year").textContent = new Date().getFullYear();

/* ---- Videolar: biri başlayınca diğerleri durur ---- */
const videos = $$("video");
videos.forEach(v => v.addEventListener("play", () => videos.forEach(o => { if (o !== v) o.pause(); })));

/* ---- Canlı destek (tawk.to): sayfa açıldıktan sonra yüklenir, sol altta durur ---- */
if (AYARLAR.tawk) window.addEventListener("load", () => setTimeout(() => {
  const yer = { position: "bl", xOffset: 18, yOffset: 20 };
  window.Tawk_API = window.Tawk_API || {};
  Tawk_API.customStyle = { visibility: { desktop: yer, mobile: yer } };
  window.Tawk_LoadStart = new Date();
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://embed.tawk.to/" + AYARLAR.tawk;
  s.charset = "UTF-8";
  s.setAttribute("crossorigin", "*");
  document.head.appendChild(s);
}, 2500));
