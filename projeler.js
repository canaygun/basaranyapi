/* ------------------------------------------------------------------
   BAŞARAN YAPI: site içeriği
   Yeni proje eklemek için PROJELER listesindeki { ... } bloğunu kopyalayın,
   bilgileri değiştirin, görselleri assets klasörüne koyun. Tasarıma dokunmaya
   gerek yok. Boş bırakılan alanlar ('' ya da null) sitede görünmez.
------------------------------------------------------------------- */
const FIRMA = {
  telefon: '0532 473 16 88',
  whatsapp: '905324731688',
  unvan: '',                // şirketin resmi unvanı (yasal sayfada görünür)
  adres: '',                // şirketin açık adresi (yasal sayfada görünür)
  eposta: '',
  instagram: '',            // örnek: 'https://www.instagram.com/basaranyapi'
  tanitim: 'Başaran Yapı, yaşamak için tasarlanmış evler inşa eder. Geniş yaşam alanlarını, akıllı ev teknolojilerini ve modern mimariyi aynı çatı altında buluşturur.'
};

const PROJELER = [
  {
    id: 'epic-akcaova',
    ad: 'Epic Akçaova',
    slogan: 'Yaşamak için tasarlandı.',  // açılıştaki sade cümle (listedeki ilk proje açılışta görünür)
    logo: ['epic', 'Akçaova'],          // büyük yazı, yanındaki küçük yazı
    zemin: '#10231d',                   // projenin koyu rengi
    vurgu: '#a3cc2f',                   // projenin vurgu rengi
    konum: 'Akçaova, Menteşe / Muğla',
    harita: 'https://maps.google.com/?q=37.232597,28.300156',
    durum: 'Satışta, tamamlanmak üzere',
    kapak: 'cephe-sol',
    baslik: 'Hayata daha geniş bir yer açın.',
    metin: 'Muğla’nın Menteşe ilçesinde yükselen Epic Akçaova; geniş yaşam alanları, akıllı ev teknolojileri, yüzme havuzu ve modern mimarisiyle yaşam standartlarınızı yeniden tanımlıyor.',
    ozellikler: [
      ['2 blok', 'Ortasında havuz ve bahçe'],
      ['3 daire', 'Her katta yalnızca üç kapı'],
      ['2+1 ve 3+1', '99 m² ve 105 m² seçenekleri'],
      ['Akıllı ev', 'Teknolojinin konforunu yaşayın']
    ],
    galeri: [
      ['cephe-on', 'Ön cephe'],
      ['havuz', 'Havuz ve güneşlenme terası'],
      ['cephe-giris', 'Ana giriş'],
      ['havuz-kose', 'Havuz başında akşam'],
      ['havadan-sag', 'Havadan görünüm'],
      ['havuz-ust', 'Ahşap teras'],
      ['cephe-sag', 'Cadde cephesi'],
      ['havuz-su', 'Su seviyesinden'],
      ['havadan-karsi', 'Ağaçların arasında']
    ],
    yerlesim: {
      gorsel: 'kusbakisi',
      noktalar: [                       // soldan %, üstten %, ad, açıklama
        [51, 52, 'Havuz', 'İki bloğun arasında, bahçenin ortasında.'],
        [40, 70, 'Ön blok', 'Caddeye bakan blok.'],
        [64, 70, 'Arka blok', 'Ağaçlara komşu blok.'],
        [27, 57, 'Ön otopark', 'Girişin hemen önünde.'],
        [65, 20, 'Arka otopark', 'Site içinde, blokların arkasında.'],
        [51, 26, 'Güneşlenme terası', 'Havuzun iki ucunda.']
      ]
    },
    daireler: [
      { tip: '3+1', m2: 105, plan: 'plan-3arti1', not: 'Her katta 1 daire',
        odalar: [['Salon', 26], ['Ebeveyn odası', 14], ['Mutfak', 13], ['Büyük balkon', 13], ['Oda', 9], ['Oda', 9], ['Hol / antre', 9], ['Banyo', 4.5], ['Küçük balkon', 4], ['Ebeveyn banyosu', 3.5]] },
      { tip: '2+1', m2: 99, plan: 'plan-2arti1', not: 'Her katta 2 daire',
        odalar: [['Salon', 26], ['Balkon', 16], ['Ebeveyn odası', 13.5], ['Mutfak', 12], ['Oda', 11.5], ['Hol / antre', 10], ['Banyo', 5], ['Ebeveyn banyosu', 5]] }
    ],
    katPlani: {
      cizim: 'assets/kat-plani.svg', oran: '650/312',
      alanlar: [                        // daire sırası, soldan %, üstten %, en %, boy %
        [0, 0, 2, 33, 97], [1, 46.6, 0.5, 53.4, 49.5], [1, 46.6, 50, 53.4, 49.5]
      ]
    }
  }
];
