// SİTEDEKİ BİLGİLER BURADAN DEĞİŞİR. Tırnakların içini düzenle, kaydet, sayfayı yenile.
const BILGI = {
  telefon: "",   // Örnek: "0532 000 00 00"  (Ara, WhatsApp ve formlar bunu kullanır)
  adres: "",     // Örnek: "Cumhuriyet Cad. No 1, ..."
  instagram: "", // Örnek: "musamudur"
  video: "",     // YouTube video kodu. Örnek: youtube.com/watch?v=ABC123 ise "ABC123"
  dogumYeri: "", // Örnek: "Kayseri"
  baslangicYili: "", // Mesleğe başladığı yıl. Örnek: "2009"
  calisma: { acilis: "09:00", kapanis: "19:00", kapaliGunler: ["Pazar"] }, // ÖRNEK saatler, gerçeğini yaz. Göstermek istemezsen acilis: "" yap.
  sesKaydi: "", // Müdürün sesi: mp3 dosyasını klasöre koy, adını yaz. Örnek: "musa-ses.mp3"
};

// MÜŞTERİ YORUMLARI: sadece gerçek müşterilerin yazdıklarını, izinlerini alarak ekle.
// Örnek satır:  { isim: "Ad S.", yorum: "Yazdığı yorum" },
const YORUMLAR = [
];

// PORTFÖY. ornek: true olanlar uydurmadır, sitede "Örnek ilan" yazar. Gerçek ilanda false yap.
// tip: "Daire", "Müstakil ev", "Dükkân" veya "Arsa"     durum: "", "Fırsat", "Satıldı" veya "Kiralandı"
// fiyat: sadece rakam, noktasız.  no: her ilanda farklı olsun, paylaşma linki bundan oluşur.
// resimler: "resimler" klasöründeki dosya adı ("ilan-1") ya da internet adresi. İstediğin kadar ekle.
// Şu anki fotoğraflar Unsplash'tan alınmış temsili fotoğraflardır, Musa Müdür'ün evleri değildir.
const U = kod => `https://images.unsplash.com/photo-${kod}?w=1200&h=800&fit=crop&q=75&fm=jpg`;
const SALON = U("1560448204-e02f11c3d0e2"), MUTFAK1 = U("1556911220-bff31c812dba"), MUTFAK2 = U("1484154218962-a197022b5858"),
      ODA = U("1522771739844-6a9f6d5f14af"), BANYO = U("1552321554-5fefe8c9ef14"), SALON2 = U("1505691938895-1758d7feb511");

const ILANLAR = [
  { no: 101, tur: "Satılık", tip: "Daire", durum: "Fırsat", baslik: "Geniş balkonlu 3+1 daire", mahalle: "Merkez", oda: "3+1", m2: 135, kat: "3. kat", fiyat: 4750000,
    aciklama: "Balkonlu, ferah salonlu, ailece oturmalık daire.",
    ozellik: { "Isıtma": "Kombi", "Bina yaşı": "8", "Aidat": "750 TL", "Asansör": "Var", "Otopark": "Açık", "Krediye uygun": "Evet", "Tapu durumu": "Kat mülkiyetli" },
    resimler: [U("1545324418-cc1a3fa10c00"), SALON, MUTFAK2, ODA, BANYO], ornek: true },
  { no: 102, tur: "Satılık", tip: "Müstakil ev", durum: "", baslik: "Havuzlu müstakil ev", mahalle: "Bahçelievler", oda: "4+1", m2: 210, kat: "2 katlı", fiyat: 12500000,
    aciklama: "Bahçesi, havuzu ve geniş üst kat balkonu olan iki katlı ev.",
    ozellik: { "Isıtma": "Yerden ısıtma", "Bina yaşı": "5", "Otopark": "Kapalı", "Krediye uygun": "Evet", "Tapu durumu": "Kat mülkiyetli" },
    resimler: [U("1564013799919-ab600027ffc6"), SALON2, MUTFAK1, ODA], ornek: true },
  { no: 103, tur: "Kiralık", tip: "Daire", durum: "", baslik: "Eşyalı 1+1 daire", mahalle: "Çarşı", oda: "1+1", m2: 55, kat: "2. kat", fiyat: 22000,
    aciklama: "Açık mutfaklı, büyük pencereli, eşyalı daire. Hemen taşınılır.",
    ozellik: { "Isıtma": "Klima", "Bina yaşı": "12", "Aidat": "500 TL", "Asansör": "Var", "Depozito": "1 kira" },
    resimler: [U("1522708323590-d24dbb6b0267"), ODA, BANYO], ornek: true },
  { no: 104, tur: "Kiralık", tip: "Dükkân", durum: "Fırsat", baslik: "Cadde üstü dükkân", mahalle: "Çarşı", oda: "", m2: 90, kat: "Zemin kat", fiyat: 45000,
    aciklama: "Rafları ve aydınlatması hazır, giyim mağazasına uygun dükkân.",
    ozellik: { "Isıtma": "Klima", "Bina yaşı": "15", "Depozito": "2 kira" },
    resimler: [U("1441986300917-64674bd600d8")], ornek: true },
  { no: 105, tur: "Satılık", tip: "Arsa", durum: "", baslik: "Manzaraya açık geniş arazi", mahalle: "Yeni Mahalle", oda: "", m2: 4800, kat: "", fiyat: 6200000,
    aciklama: "Önü açık, düz, geniş arazi.",
    ozellik: { "Tapu durumu": "Müstakil tapu", "Krediye uygun": "Hayır" },
    resimler: [U("1500382017468-9049fed747ef")], ornek: true },
  { no: 106, tur: "Satılık", tip: "Daire", durum: "Satıldı", baslik: "Aydınlık 2+1 daire", mahalle: "Merkez", oda: "2+1", m2: 95, kat: "5. kat", fiyat: 3400000,
    aciklama: "Bol ışık alan salonlu, parke zeminli daire.",
    ozellik: { "Isıtma": "Kombi", "Bina yaşı": "10", "Aidat": "600 TL", "Asansör": "Var", "Krediye uygun": "Evet", "Tapu durumu": "Kat mülkiyetli" },
    resimler: [U("1502672260266-1c1ef2d93688"), MUTFAK1, ODA, BANYO], ornek: true },
];
