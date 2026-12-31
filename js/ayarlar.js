/* FİRMA BİLGİLERİ: boş bırakılan alan sitede görünmez.
   Telefonu 0 ile başlayarak yazın, örnek biçim: "0 (5xx) xxx xx xx" */
const AYARLAR = {
  telefon1: "0 (506) 112 90 34",
  telefon1Ad: "Onur Yıldırım",
  telefon2: "",
  telefon2Ad: "",
  whatsapp: "0 (506) 112 90 34",
  eposta: "",
  adres: "",
  saat: ""
};

/* PROJELER
   tur: "Konut", "Villa" ya da "Ticari"
   durum: "tamamlandi", "devam" ya da "ornek" (temsili görsel)
   İsteğe bağlı alanlar: yer, yil, alan, birim */
const PROJELER = [
  { ad: "Apartman", tur: "Konut", durum: "ornek", img: "img/proje-4.jpg", aciklama: "Balkonlu, modern cepheli apartman konsepti." },
  { ad: "Havuzlu Villa", tur: "Villa", durum: "ornek", img: "img/proje-2.jpg", aciklama: "Tek katlı, geniş teraslı ve havuzlu villa konsepti." },
  { ad: "Bahçeli Villa", tur: "Villa", durum: "ornek", img: "img/proje-3.jpg", aciklama: "İki katlı, bahçeli ve havuzlu villa konsepti." },
  { ad: "Müstakil Ev", tur: "Konut", durum: "ornek", img: "img/proje-1.jpg", aciklama: "Doğayla iç içe, geniş cam cepheli müstakil ev konsepti." },
  { ad: "Ticari Yapı", tur: "Ticari", durum: "ornek", img: "img/proje-5.jpg", aciklama: "Cam ve metal cepheli ticari yapı konsepti." },
  { ad: "Ahşap Cepheli Ev", tur: "Konut", durum: "ornek", img: "img/proje-6.jpg", aciklama: "Doğal malzeme ağırlıklı müstakil ev konsepti." },
  { ad: "İç Mekân", tur: "Konut", durum: "ornek", img: "img/proje-7.jpg", aciklama: "Açık mutfaklı, aydınlık yaşam alanı konsepti." },
  { ad: "Ofis Katı", tur: "Ticari", durum: "ornek", img: "img/proje-8.jpg", aciklama: "Açık planlı modern ofis konsepti." }
];
