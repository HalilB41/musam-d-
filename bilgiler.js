// SİTEDEKİ BİLGİLER BURADAN DEĞİŞİR. Tırnakların içini düzenle, kaydet, sayfayı yenile.
const BILGI = {
  telefon: "",   // Örnek: "0532 000 00 00"  (Ara ve WhatsApp düğmeleri bunu kullanır)
  adres: "",     // Örnek: "Cumhuriyet Cad. No 1, ..."
  instagram: "", // Örnek: "musamudur"
};

// PORTFÖY. ornek: true olanlar uydurmadır, sitede "Örnek ilan" yazar.
// Gerçek ilanı girince ornek satırını false yap.
// tip: "Daire", "Müstakil ev", "Dükkân" veya "Arsa"
// Fotoğraf: "resimler" klasörüne ilan-1.jpg gibi koy. Yoksa çizim görünür.
const ILANLAR = [
  { tur: "Satılık", tip: "Daire", baslik: "Geniş balkonlu 3+1 daire", oda: "3+1", m2: 135, kat: "3. kat", fiyat: "Fiyat için sorun", aciklama: "Güney cepheli, kapalı mutfaklı, ebeveyn banyolu aile dairesi.", resim: "ilan-1", ornek: true },
  { tur: "Satılık", tip: "Müstakil ev", baslik: "Bahçeli müstakil ev", oda: "4+1", m2: 210, kat: "2 katlı", fiyat: "Fiyat için sorun", aciklama: "Meyve ağaçları olan bahçe içinde, otoparklı iki katlı ev.", resim: "ilan-2", ornek: true },
  { tur: "Kiralık", tip: "Daire", baslik: "Eşyalı 1+1 daire", oda: "1+1", m2: 55, kat: "2. kat", fiyat: "Kira için sorun", aciklama: "Asansörlü binada, eşyalı, hemen taşınmaya uygun.", resim: "ilan-3", ornek: true },
  { tur: "Kiralık", tip: "Dükkân", baslik: "Cadde üstü dükkân", oda: "", m2: 90, kat: "Zemin kat", fiyat: "Kira için sorun", aciklama: "Geniş vitrinli, arka tarafında deposu olan dükkân.", resim: "ilan-4", ornek: true },
  { tur: "Satılık", tip: "Arsa", baslik: "Yola cepheli köşe arsa", oda: "", m2: 480, kat: "", fiyat: "Fiyat için sorun", aciklama: "Düz zeminli, iki yola cepheli köşe parsel.", resim: "ilan-5", ornek: true },
  { tur: "Satılık", tip: "Daire", baslik: "Yeni binada 2+1 daire", oda: "2+1", m2: 95, kat: "5. kat", fiyat: "Fiyat için sorun", aciklama: "Açık mutfaklı, kapalı otoparklı, yeni binada daire.", resim: "ilan-6", ornek: true },
];
