// BÜTÜN ÖVGÜLER BURADA. Tırnakların içini değiştir, yeni satır ekle, kaydet, sayfayı yenile.

// Övgü makinesinin söyledikleri
const OVGULER = [
  "Musa Müdür anahtar vermez, yuva verir.",
  "Güneş bile doğmadan önce müdüre cephe sorar.",
  "Çayı demler, işi demler, dostluğu demler.",
  "Kapıyı çalmaz, kapılar ona açılır.",
  "Pazarlıkta iki taraf da ona teşekkür eder.",
  "Boş arsaya bakar, orada bahçeyi görür.",
  "Selamı bile yatırımlıktır, değeri hep artar.",
  "Navigasyon yolu kaybedince müdürü arar.",
  "Sözü senet, senedi süs.",
  "Takım elbise ona değil, o takım elbiseye yakışır.",
  "Asansör bozulursa merdiven ona minnettar kalır.",
  "Onun gezdirdiği evin duvarları bile dik durur.",
  "Eşofmanla bile toplantının en şık adamı.",
  "Gözlüğü evin içini, kendisi insanın içini görür.",
  "Komşu seçme şansın olsa Musa Müdür'ü seçerdin.",
  "Dünya bir site olsa yöneticisi oybirliğiyle odur.",
  "Hesabı kimseye bırakmaz, gönlü kimseden esirgemez.",
  "Deniz manzaralı ev çok, müdür manzaralı ofis tek.",
  "Uyurken bile çoğumuzdan daha çalışkan.",
  "Bir müdür düşün, içinden bir de abi çıksın.",
];

// İlan kartlarındaki müdür yorumu, emlak tipine göre
const MUDUR_YORUMU = {
  "Daire": "Müdür salonunda durdu, \"burada çay içilir\" dedi. Mesele kapandı.",
  "Müstakil ev": "Müdür bahçesine girdi, çiçekler ona döndü.",
  "Dükkân": "Müdür kapısında durdu, daha açılmadan bereketi geldi.",
  "Arsa": "Müdür bir baktı, toprak kendini değerli hissetti.",
};

// Müdürün bir günü. noktalar: [soldan %, yukarıdan %, "neyi övüyoruz", "övgü"]
const GUN = [
  { saat: "08.30", foto: "gun-kahvalti", en: 1500, boy: 1125, alt: "Musa Müdür ofiste kahvaltı ederken selfie çekiyor", baslik: "Ofiste kahvaltı",
    yazi: "Ofisi erkenden açar, sofrayı kurar. Kapıdan kim girerse oturur, ev işi çaydan sonra konuşulur.",
    noktalar: [[56, 46, "Peyniri", "Peynir çok yerde yenir ama böyle şanla taşındığı görülmemiştir."], [19, 80, "Sofrası", "Saklama kabından ziyafet çıkaran adam, 55 metrekareden saray da çıkarır."], [91, 35, "Bayrağı", "Başının üstünde yeri var. Müdür neyin nereye asılacağını iyi bilir."], [37, 49, "Saksısı", "Bitki bile onun yanında yaprak döküp gitmeyi aklından geçirmiyor."], [73, 78, "Beyaz tişörtü", "Kahvaltıda beyaz giymek cesaret ister. Tek leke yok, sicili gibi."]] },
  { saat: "09.30", foto: "musa", en: 640, boy: 640, alt: "Musa Müdür takım elbiseyle masasında evrak imzalıyor", baslik: "Makamında",
    yazi: "Kravat bağlandı, kalem eline geçti. Ofisteki herkes farkında olmadan dik oturmaya başladı.",
    noktalar: [[44, 65, "Ceketi", "Kruvaze ceket yıllarca doğru omuzları aradı, sonunda buldu."], [41, 74, "İmzası", "Bu el imza atınca kâğıt kendini önemli evrak sayar."], [62, 49, "Dikkati", "Küçük yazıları da okur. Küçük yazılar bu yüzden ondan çekinir."], [20, 23, "Kütüphanesi", "Ciltler dizi dizi. Kitaplar onu okumuş, çok beğenmişler."], [39, 48, "Heykelcikleri", "Heykeller hareketsiz değil, müdürün karşısında hazır olda bekliyor."], [80, 76, "Telefonu", "Çalmadan titriyor, çünkü birazdan güzel bir haber verilecek."], [92, 62, "Yazıcısı", "Hiç kâğıt sıkıştırmaz. Müdürün yanında kimse zorluk çıkarmaz."]] },
  { saat: "10.30", foto: "gun-telefon", en: 844, boy: 1500, alt: "Musa Müdür masada eli ağzında telefonuna bakıyor", baslik: "Fiyat düşünme saati",
    yazi: "Alıcı bir rakam yazdı, satıcı başka bir rakam. Müdür elini ağzına koydu. Orta yol birazdan bulunur.",
    noktalar: [[24, 36, "Düşünme duruşu", "Düşünen Adam heykeli bu fotoğrafı görse duruşunu düzeltirdi."], [47, 67, "Turuncu telefonu", "Rengi turuncu, çünkü müdürün konuştuğu telefon ısınır."], [82, 57, "Kolları", "Bu kollar koli de taşır, dert de taşır, hiçbirini yere bırakmaz."], [80, 88, "Masası", "Masa sağlam. Üstüne müdürün dirseği konacaksa öyle olmak zorunda."]] },
  { saat: "12.30", foto: "kare-1", en: 1296, boy: 972, alt: "Musa Müdür bir restoranda genç bir arkadaşıyla selfie çekiyor", baslik: "Öğle molası",
    yazi: "Yemekte bile emlak konuşur ama hesabı kimseye bırakmaz. Yanında oturan da kalkarken bir ev bakmaya başlar.",
    noktalar: [[74, 44, "Gülüşü", "Bu gülüş ilana konsa ev aynı gün satılır."], [80, 67, "Omuzdaki el", "Müdürün omzuna el koyan şanslıdır, müdür de bunu ona hissettirmez."], [19, 50, "Arkadaşı", "Müdürün yanında duran herkes biraz daha yakışıklı çıkar. İşte kanıtı."], [51, 14, "Tavan ışıkları", "Işıklar düz değil, çünkü müdürü her açıdan görmek istediler."]] },
  { saat: "14.00", foto: "gun-ceviz", en: 1296, boy: 972, alt: "Musa Müdür yere serilmiş taze cevizlerin yanında", baslik: "Bahçeli ev keşfi",
    yazi: "\"Bahçesi verimli mi?\" diye sorana laf anlatmaz. Gider, cevizin başında durur, fotoğrafını çeker, yollar.",
    noktalar: [[14, 79, "Cevizleri", "Ağaç bu kadar cevizi her yıl vermez. Müdürün geleceğini duymuş."], [52, 34, "Bakışı", "Güneşe karşı gözünü kısmaz, güneş biraz kenara çekilir."], [62, 70, "Kırmızı eşofmanı", "Kırmızı herkese gitmez. Müdüre koşarak gitmiş."], [11, 28, "Arkasındaki ahşap", "Yılların ahşabı. Müdür yanında durunca tarihi eser oldu."]] },
  { saat: "16.00", foto: "gun-dukkan", en: 1500, boy: 1125, alt: "Musa Müdür bir kafenin camının önünde", baslik: "Dükkân bakma",
    yazi: "Cadde üstü yer böyle anlaşılır: önünde durursun, geleni geçeni sayarsın. Müdür saydı, beğendi, pozunu verdi.",
    noktalar: [[50, 50, "Gözlüğü", "Gözlük ona numara için değil, dünya onu net görsün diye takılmış."], [21, 47, "Çileği", "Camdaki çilek onun yanında bile olgun görünemiyor."], [71, 66, "Sakalı", "Kır sakal her yerde var, bu kadar güven vereni az."], [62, 88, "Siyah tişörtü", "Düz siyah tişört. Süse gerek yok, içinde müdür var."], [77, 23, "Lambası", "Lamba yanıyor ama ortamı aydınlatan o değil."]] },
  { saat: "18.00", foto: "gun-spor", en: 1296, boy: 972, alt: "Musa Müdür yılbaşı ağacının önünde turuncu spor ayakkabı gösteriyor", baslik: "Ayakkabı seçimi",
    yazi: "Asansörsüz binada beşinci kata ev göstermek kondisyon ister. Müdür ayakkabısını da portföyü gibi seçer.",
    noktalar: [[25, 73, "Ayakkabısı", "Bu ayakkabı giyilmeden iki kat çıktı, heyecandan."], [40, 28, "Ağacı", "Ağaç süslenmiş ama fotoğrafta ikinci sıraya razı olmuş."], [76, 38, "Ciddiyeti", "Ayakkabıya bile tapu inceler gibi bakar. Detay kaçmaz."], [86, 78, "Montu", "Mont rüzgârı kesiyor, müdür de geri kalan bütün dertleri."]] },
  { saat: "19.30", foto: "gun-deniz", en: 1500, boy: 844, alt: "Musa Müdür gün batımında deniz kenarında", baslik: "Deniz manzarası kontrolü",
    yazi: "İlana \"deniz manzaralı\" yazmadan önce manzarayı yerinde görür. Gün batımı onaylandı, balıkçılar şahit.",
    noktalar: [[21, 33, "Denizi", "Deniz dalgalı, müdür sakin. Kimin kime manzara olduğu tartışılır."], [76, 9, "Gün batımı", "Güneş batmadan önce müdürle bir kare çekilmek istemiş."], [58, 26, "Balıkçısı", "Balıkçı balık bekliyor, balıklar müdürü izliyor."], [62, 58, "Yuvarlak gözlüğü", "Bu gözlükle ufka bakınca ufuk biraz daha geri çekiliyor, sığmak için."], [34, 72, "Kayaları", "Kaya gibi sağlam derler ya, kayalar da \"Musa Müdür gibi\" diyor."]] },
  { saat: "21.00", foto: "gun-duvar", en: 1500, boy: 844, alt: "Musa Müdür kırmızı bir duvarın önünde düşünceli", baslik: "Günün muhasebesi",
    yazi: "Bugün kime ne söz verdi, hepsini aklından geçirir. Listede tutulmamış söz çıkmadı.",
    noktalar: [[16, 40, "Duvarı", "Sıradan bir duvardı. Müdür yaslandı, sanat eseri oldu."], [41, 45, "Alnı", "Alnı açık, içi rahat. Gece başını yastığa koyunca hemen uyuyanlardan."], [67, 62, "Derin bakışı", "Uzaklara bakıyor. Orada da uygun fiyatlı bir arsa gördü."], [78, 88, "Kapüşonlusu", "Kapüşonu takmaz. Saklanacak bir şeyi yok."]] },
  { saat: "22.30", foto: "gun-ev", en: 1500, boy: 1125, alt: "Musa Müdür evde uzanmış dinleniyor", baslik: "Evin kıymetini bilme",
    yazi: "Bütün gün başkasına ev bulan adam, en çok kendi evine dönmeyi sever.",
    noktalar: [[20, 45, "Parkesi", "Ahşap zemin gıcırdamaz, müdür dinleniyor diye nefesini tutar."], [40, 17, "Aynası", "Şanslı ayna. Her sabah ilk o görüyor."], [90, 17, "Dantel perdesi", "Perde işlemeli, zevk sahibi. Eve bakan adamın evi de bakımlı olur."], [24, 75, "Kırmızı örtüsü", "Kırmızı halıyı yere sermişler, müdür üstüne uzanmayı tercih etmiş."], [54, 66, "Yorgunluğu", "Yorgunluk bile ona yakışmış. Hak edilmiş yorgunluk böyle görünür."]] },
  { saat: "23.30", foto: "kare-2", en: 1600, boy: 900, alt: "Musa Müdür yastığa başını koymuş uyuyor", baslik: "Mesai bitti sayılır",
    yazi: "Gözler kapandı ama rüyasında da ev gösteriyor. Yarın sekiz buçukta ofis yine açık.",
    noktalar: [[68, 28, "Uykusu", "Vicdanı rahat adamın uykusu. Horlasa da ninni sayarız."], [80, 72, "Yastığı", "O yastıkta bir kafa değil, bütün mahallenin haritası yatıyor."], [46, 12, "Kulağı", "Uyurken bile açık. Telefon çalsa ikinci çalışta kalkar."]] },
];

// Menüden bölüm değiştirirken kapanan kapının üstündeki tabela
const KAPI = [
  "Buyurun, müdür sizi bekliyor",
  "Kapılar müdüre açılır",
  "Müdür geldi, ortam güzelleşti",
  "Çaylar müdürden",
  "Ayağını sil, müdürün evi temiz",
  "Yavaş kapat, müdür telefonda",
];
