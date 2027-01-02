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

/* ---- Canlı destek (tawk.to): sitenin kendi düğmesi ve karşılama kutusu, sohbeti açar ---- */
if (AYARLAR.tawk) window.addEventListener("load", () => setTimeout(() => {
  const yer = { position: "bl", xOffset: 18, yOffset: 20 };
  const T = window.Tawk_API = window.Tawk_API || {};
  T.customStyle = { visibility: { desktop: yer, mobile: yer } };

  const kutu = document.createElement("div");
  kutu.className = "destek";
  kutu.innerHTML = `
    <div class="destek__kart" id="destekKart" role="dialog" aria-label="Canlı destek" hidden>
      <button class="destek__kapat" type="button" aria-label="Kapat">&times;</button>
      <small>Tema Yapı Sistemleri</small>
      <h3>Merhaba, hoş geldiniz</h3>
      <p>Tema Aura, Tema Panorama ve diğer sistemlerimiz için size yardımcı olalım.</p>
      <button class="destek__sec" type="button" data-konu="fiyat-almak-istiyor">Fiyat almak istiyorum</button>
      <button class="destek__sec" type="button" data-konu="ucretsiz-kesif-istiyor">Ücretsiz keşif istiyorum</button>
      <button class="destek__sec" type="button" data-konu="soru-sormak-istiyor">Bir sorum var</button>
    </div>
    <button class="destek__ac" type="button" aria-expanded="false" aria-controls="destekKart">
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 3h16a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2h-8l-5 4v-4H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2zm3 6v2h2V9zm4 0v2h2V9zm4 0v2h2V9z"/></svg>
      <span>Canlı Destek</span><b hidden></b>
    </button>`;
  const kart = $(".destek__kart", kutu), ac = $(".destek__ac", kutu), rozet = $("b", ac);
  const kartGoster = v => { kart.hidden = !v; ac.setAttribute("aria-expanded", v); };
  const sohbetAc = () => { kartGoster(false); rozet.hidden = true; kutu.hidden = true; T.showWidget(); T.maximize(); };
  let konustu = false;

  ac.addEventListener("click", () => konustu || !rozet.hidden ? sohbetAc() : kartGoster(kart.hidden));
  $(".destek__kapat", kutu).addEventListener("click", () => { kartGoster(false); ac.focus(); });
  kutu.addEventListener("keydown", e => { if (e.key === "Escape") { kartGoster(false); ac.focus(); } });
  $$(".destek__sec", kutu).forEach(b => b.addEventListener("click", () => {
    /* Seçilen konu tawk.to'ya olay olarak bildirilir */
    T.addEvent(b.dataset.konu, { sayfa: location.pathname }, () => {});
    sohbetAc();
  }));

  T.onLoad = () => {
    if (T.isChatMaximized()) kutu.hidden = true; else T.hideWidget();
    konustu = T.isChatOngoing();
    document.body.appendChild(kutu);
    /* Bilgisayarda karşılama kutusu oturumda bir kez kendiliğinden açılır */
    if (innerWidth > 760 && !konustu && !sessionStorage.getItem("destekGoruldu")) setTimeout(() => {
      if (!kutu.hidden) kartGoster(true);
      sessionStorage.setItem("destekGoruldu", "1");
    }, 4000);
  };
  T.onChatMaximized = () => { kutu.hidden = true; };
  T.onChatMinimized = () => { T.hideWidget(); kutu.hidden = false; };
  T.onChatStarted = () => { konustu = true; };
  T.onChatMessageAgent = () => {
    if (!kutu.hidden) { rozet.hidden = false; rozet.textContent = "1"; rozet.title = "Yeni mesaj"; }
  };

  /* Metinler değişince sürümü artırın: eski metinle açılmış sohbet kaydı tarayıcıdan bir kez silinir */
  const SURUM = "3";
  try {
    if (localStorage.getItem("destekSurum") !== SURUM) {
      [localStorage, sessionStorage].forEach(d => Object.keys(d).filter(k => k.startsWith("twk_")).forEach(k => d.removeItem(k)));
      const alan = location.hostname.replace(/^www\./, "");
      document.cookie.split("; ").map(c => c.split("=")[0]).filter(c => /^(twk_|TawkConnectionTime)/.test(c)).forEach(c =>
        ["", "; domain=" + location.hostname, "; domain=." + alan].forEach(d => { document.cookie = c + "=; path=/; max-age=0" + d; }));
      localStorage.setItem("destekSurum", SURUM);
    }
  } catch { /* depolama kapalıysa sohbet yine açılır */ }

  window.Tawk_LoadStart = new Date();
  const s = document.createElement("script");
  s.async = true;
  s.src = "https://embed.tawk.to/" + AYARLAR.tawk;
  s.charset = "UTF-8";
  s.setAttribute("crossorigin", "*");
  document.head.appendChild(s);
}, 2500));
