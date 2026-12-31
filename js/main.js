/* ===== Tema Yapı Concept ===== */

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
$$("[data-wa]").forEach(a => { if (AYARLAR.whatsapp) a.href = "https://wa.me/" + intl(AYARLAR.whatsapp); else a.hidden = true; });
[["eposta", "a"], ["adres", "span"], ["saat", "span"]].forEach(([k, el]) => {
  const box = $(`[data-${k}]`), v = AYARLAR[k];
  box.hidden = !v;
  $(el, box).textContent = v;
  if (k === "eposta" && v) $(el, box).href = "mailto:" + v;
});
$("#contactForm").hidden = !AYARLAR.eposta;
$("#contactSoon").hidden = !!(AYARLAR.telefon1 || AYARLAR.telefon2 || AYARLAR.whatsapp || AYARLAR.eposta);

/* ---- Açılış ---- */
window.addEventListener("load", () => {
  const intro = $("#intro");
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
window.addEventListener("scroll", onScroll, { passive: true });
onScroll();

/* Bulunulan bölümü menüde işaretle */
const sections = $$("main section[id]");
const navObs = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      $$("#navLinks a").forEach(a => a.classList.toggle("is-current", a.getAttribute("href") === "#" + e.target.id));
    }
  });
}, { rootMargin: "-45% 0px -50% 0px" });
sections.forEach(s => navObs.observe(s));

/* ---- Hero slayt ---- */
const slides = $$(".hero__slide");
const dots = $$("#heroDots button");
let cur = 0, timer;
function go(i) {
  slides[cur].classList.remove("is-active"); dots[cur].classList.remove("is-active");
  cur = (i + slides.length) % slides.length;
  slides[cur].classList.add("is-active"); dots[cur].classList.add("is-active");
}
function auto() { clearInterval(timer); timer = setInterval(() => go(cur + 1), 6500); }
dots.forEach((d, i) => d.addEventListener("click", () => { go(i); auto(); }));
auto();

/* ---- Projeler ---- */
const DURUM = { tamamlandi: "Tamamlandı", devam: "Devam Ediyor", ornek: "Temsili Görsel" };
const tagHtml = p => `<span class="tag ${p.durum === "tamamlandi" ? "" : "tag--devam"}">${DURUM[p.durum]}</span>`;
$("#projectsNote").hidden = !PROJELER.some(p => p.durum === "ornek");
const grid = $("#projectsGrid");
grid.innerHTML = PROJELER.map((p, i) => `
  <article class="project reveal" data-tur="${p.tur}" data-i="${i}" tabindex="0" role="button" aria-label="${p.ad} detayları">
    <img src="${p.img}" alt="${p.ad}" loading="lazy">
    <div class="project__overlay">
      ${tagHtml(p)}
      <h3>${p.ad}</h3>
      <div class="project__meta">${[p.yer, p.tur, p.yil].filter(Boolean).join(" · ")}</div>
    </div>
    <span class="project__more" aria-hidden="true">+</span>
  </article>`).join("");

$$("#filters button").forEach(b => b.addEventListener("click", () => {
  $$("#filters button").forEach(x => x.classList.toggle("is-active", x === b));
  const f = b.dataset.filter;
  $$(".project").forEach(p => p.classList.toggle("is-hidden", f !== "all" && p.dataset.tur !== f));
}));

const modal = $("#modal");
function openProject(i) {
  const p = PROJELER[i];
  $("#modalImg").src = p.img; $("#modalImg").alt = p.ad;
  const tag = $("#modalTag");
  tag.textContent = DURUM[p.durum]; tag.className = "tag" + (p.durum === "tamamlandi" ? "" : " tag--devam");
  $("#modalTitle").textContent = p.ad;
  $("#modalDesc").textContent = p.aciklama;
  $("#modalFacts").innerHTML = [["Konum", p.yer], ["Tür", p.tur], ["İnşaat Alanı", p.alan], ["Birim", p.birim], ["Yıl", p.yil]]
    .filter(([, v]) => v).map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  modal.classList.add("is-open"); modal.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}
function closeModal() {
  modal.classList.remove("is-open"); modal.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}
grid.addEventListener("click", e => { const c = e.target.closest(".project"); if (c) openProject(c.dataset.i); });
grid.addEventListener("keydown", e => { const c = e.target.closest(".project"); if (c && (e.key === "Enter" || e.key === " ")) { e.preventDefault(); openProject(c.dataset.i); } });
$$("[data-close]", modal).forEach(el => el.addEventListener("click", closeModal));
document.addEventListener("keydown", e => { if (e.key === "Escape") closeModal(); });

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
$("#contactForm").addEventListener("submit", e => {
  e.preventDefault();
  const f = new FormData(e.target);
  const body = `Ad Soyad: ${f.get("ad")}\nTelefon: ${f.get("tel")}\nHizmet: ${f.get("hizmet")}\n\n${f.get("mesaj")}`;
  location.href = `mailto:${AYARLAR.eposta}?subject=${encodeURIComponent("Teklif Talebi - " + f.get("ad"))}&body=${encodeURIComponent(body)}`;
});

$("#year").textContent = new Date().getFullYear();
