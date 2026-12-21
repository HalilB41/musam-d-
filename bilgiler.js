// SİTEDEKİ BİLGİLER BURADAN DEĞİŞİR. Tırnakların içini düzenle, kaydet, sayfayı yenile.
const BILGI = {
  telefon: "",   // Örnek: "0532 000 00 00"  (Ara ve WhatsApp düğmeleri bunu kullanır)
  adres: "",     // Örnek: "Cumhuriyet Cad. No 1, ..."
  instagram: "", // Örnek: "musamudur"
};

// PORTFÖY. ornek: true olanlar uydurmadır, sitede "Örnek ilan" yazar.
// Gerçek ilanı girince ornek satırını false yap.
// tip: "Daire", "Müstakil ev", "Dükkân" veya "Arsa"
// Fotoğraf: "resimler" klasörüne ilan-1.jpg gibi koy, resim kısmına "ilan-1" yaz.
// Şu anki fotoğraflar Unsplash'tan alınmış temsili fotoğraflardır, Musa Müdür'ün evleri değildir.
const ILANLAR = [
  { tur: "Satılık", tip: "Daire", baslik: "Geniş balkonlu 3+1 daire", oda: "3+1", m2: 135, kat: "3. kat", fiyat: "Fiyat için sorun", aciklama: "Güney cepheli, kapalı mutfaklı, ebeveyn banyolu aile dairesi.", resim: "https://images.unsplash.com/photo-1545324418-cc1a3fa10c00?w=900&h=600&fit=crop&q=75&fm=jpg", ornek: true },
  { tur: "Satılık", tip: "Müstakil ev", baslik: "Havuzlu müstakil ev", oda: "4+1", m2: 210, kat: "2 katlı", fiyat: "Fiyat için sorun", aciklama: "Bahçesi, havuzu ve geniş üst kat balkonu olan iki katlı ev.", resim: "https://images.unsplash.com/photo-1564013799919-ab600027ffc6?w=900&h=600&fit=crop&q=75&fm=jpg", ornek: true },
  { tur: "Kiralık", tip: "Daire", baslik: "Eşyalı 1+1 daire", oda: "1+1", m2: 55, kat: "2. kat", fiyat: "Kira için sorun", aciklama: "Açık mutfaklı, büyük pencereli, eşyalı daire. Hemen taşınılır.", resim: "https://images.unsplash.com/photo-1522708323590-d24dbb6b0267?w=900&h=600&fit=crop&q=75&fm=jpg", ornek: true },
  { tur: "Kiralık", tip: "Dükkân", baslik: "Cadde üstü dükkân", oda: "", m2: 90, kat: "Zemin kat", fiyat: "Kira için sorun", aciklama: "Rafları ve aydınlatması hazır, giyim mağazasına uygun dükkân.", resim: "https://images.unsplash.com/photo-1441986300917-64674bd600d8?w=900&h=600&fit=crop&q=75&fm=jpg", ornek: true },
  { tur: "Satılık", tip: "Arsa", baslik: "Manzaraya açık geniş arazi", oda: "", m2: 4800, kat: "", fiyat: "Fiyat için sorun", aciklama: "Önü açık, düz, geniş arazi.", resim: "https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=900&h=600&fit=crop&q=75&fm=jpg", ornek: true },
  { tur: "Satılık", tip: "Daire", baslik: "Aydınlık 2+1 daire", oda: "2+1", m2: 95, kat: "5. kat", fiyat: "Fiyat için sorun", aciklama: "Bol ışık alan salonlu, parke zeminli daire.", resim: "https://images.unsplash.com/photo-1502672260266-1c1ef2d93688?w=900&h=600&fit=crop&q=75&fm=jpg", ornek: true },
];
