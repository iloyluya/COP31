import type { ContentPage, T } from './types'

export type NewsKind = 'news' | 'letter' | 'speech' | 'contest'

export interface NewsItem { slug: string, title: T, date?: string, summary?: string, kind: NewsKind }

/** Özet ve tarihi resmî listeden okunan haberler önce gelir. */
export const NEWS: NewsItem[] = [
  { slug: 'cop31-enerji-verimli-binalar-icin-antalya-mutabakatini-duyurdu', kind: 'news', date: '2026-10-29', title: "COP31 Başkanlığı Enerji Verimli Binalar için Antalya Mutabakatı'nı duyurdu", summary: 'Tüm Taraflara açık Mutabakat, 2035 için iki küresel hedefi destekliyor ve altı öncelikli eylem alanı belirliyor.' },
  { slug: 'cop31de-genc-delegelere-konaklama-destegi', kind: 'news', date: '2026-10-26', title: "COP31'de Genç Delegelere Konaklama Desteği", summary: 'SIDS ve LDC ülkelerinden 18–35 yaş genç delegelere 8–22 Kasım için oda ve kahvaltı desteği. Son başvuru 2 Kasım 23.59 (TSİ) idi.' },
  { slug: 'cop31de-surdurulebilirlik-alaninda-tarihi-bir-ilk', kind: 'news', date: '2026-10-23', title: "COP31'de Sürdürülebilirlik Alanında Tarihî Bir İlk", summary: 'TS ISO 20121:2024 ve Sıfır Atık Belgesi, COP tarihinde ilk kez konferans öncesinde alındı.' },
  { slug: 'cop31-iklim-finansmani-ve-direncli-sehirler-icin-yeni-adimlar', kind: 'news', date: '2026-09-24', title: 'İklim finansmanı ve dirençli şehirler için yeni adımlar', summary: "New York İklim Haftası'nda BRIDGE'in ilk beş pilot ülkesi açıklandı; İLBANK, BM-Habitat ve Dünya Bankası iş birliğiyle SURFF başlatıldı." },
  { slug: 'cop31-baskanligi-35-by-35-ve-antalya-yapay-zeka-taahhutleri', kind: 'news', date: '2026-09-21', title: "New York'ta 35'e 35 ve Antalya Yapay Zekâ Taahhütleri", summary: "BM Genel Merkezi'nde elektrifikasyon taahhüdü, altı girişim, Antalya Yapay Zekâ Taahhüdü ve AI for Clean Technologies Girişimi tanıtıldı." },
  { slug: 'cop31-35-by-35-kuresel-elektrifikasyon-taahhudu', kind: 'news', date: '2026-09-21', title: "35'e 35 Küresel Elektrifikasyon Taahhüdü", summary: "Elektriğin nihai enerji tüketimindeki payını 2035'e kadar %35'e çıkarma niyetini içeren taahhüdün tam metni." },
  { slug: 'cop31-trabzonda-deniz-copleri-eylem-platformunu-baslatti', kind: 'news', title: "COP31 Trabzon'da Deniz Çöpleri Eylem Platformu" },
  { slug: 'cop31-iklim-kisa-film-yarismasi', kind: 'contest', title: 'COP31 İklim Kısa Film Yarışması' },
  { slug: 'cop31-baskani-iklim-finansmani-ucurumunu-kapatma-cagrisi', kind: 'news', title: 'İklim finansmanı uçurumunu kapatma çağrısı' },
  { slug: 'cop31-tematik-gunleri-belli-oldu', kind: 'news', title: 'COP31 tematik günleri belli oldu' },
  { slug: 'cop31-medya-kaydi-acildi', kind: 'news', title: 'COP31 medya kaydı açıldı' },
  { slug: 'cop-science-2026', kind: 'news', title: 'COP-Science 2026' },
  { slug: 'cop31-paydas-katilimi-yan-etkinlik-basvurulari', kind: 'news', title: 'Paydaş katılımı ve yan etkinlik başvuruları' },
  { slug: 'cop31-baskanligi-londra-iklim-eylem-haftasini-acti', kind: 'news', title: 'Londra İklim Eylem Haftası açılışı' },
  { slug: 'hukumetler-electrify-now-girisimi-baslatildi', kind: 'news', title: 'Electrify Now girişimi başlatıldı' },
  { slug: 'bloomberg-philanthropies-partnership-2026', kind: 'news', title: 'Bloomberg Philanthropies iş birliği' },
  { slug: 'murat-kurum-13-dunya-sehircilik-forumu-katildi', kind: 'news', title: '13. Dünya Şehircilik Forumu katılımı' },
  { slug: 'cop31-baskani-petersberg-iklim-diyalogunda-konustu', kind: 'news', title: 'Petersberg İklim Diyaloğu' },
  { slug: 'iklim-direncli-ve-surdurulebilir-kentler-hatay-bildirgesi', kind: 'news', title: 'İklim Dirençli ve Sürdürülebilir Kentler Hatay Bildirgesi' },
  { slug: 'cop31-baskani-murat-kurumdan-dunyaya-elektrifikasyon-cagrisi', kind: 'news', title: 'Dünyaya elektrifikasyon çağrısı' },
  { slug: 'cop31-baskanligi-2035-e-kadar-35-elektrifikasyon-hedefi', kind: 'news', title: "2035'e kadar %35 elektrifikasyon hedefi" },
  { slug: 'cop31-baskaninin-taraflara-ucuncu-mektubu', kind: 'letter', date: '2026-08-28', title: "COP31 Başkanı'nın Taraflara Üçüncü Mektubu", summary: 'Ölçülebilir 2035 hedefleri ve on öncelikli temayla Aksiyon Ajandası’nın uygulamayı nasıl hızlandıracağını; Tematik Günleri ve Liderler Zirvesi’ni anlatıyor.' },
  { slug: 'cop31-baskani-ve-muzakereler-baskanindan-ortak-mektup', kind: 'letter', date: '2026-05-20', title: 'COP31 Başkanı ve Müzakereler Başkanından Ortak Mektup', summary: 'Murat Kurum ve Chris Bowen’den Kopenhag’da yayımlanan mektup: Türkiye–Avustralya ortaklığı, liderlik atamaları ve COP31’in görev tanımı.' },
  { slug: 'cop31-baskani-taraflara-ilk-mektubu', kind: 'letter', date: '2026-04-13', title: "COP31 Başkanı'nın Taraflara İlk Mektubu", summary: 'Başkanlığın vizyonu; Diyalog, Uzlaşı ve Aksiyon ilkeleri ve Antalya için dokuz öncelik.' },
  { slug: 'belem-1-5-misyonu', kind: 'letter', date: '2026-01-01', title: 'Belém 1,5 Misyonu', summary: 'COP30’da kabul edilen Küresel Mutirão Kararı çerçevesinde Türkiye, Avustralya, Brezilya ve Azerbaycan’ın ortaklaşa yürüttüğü misyon.' },
  { slug: 'cop31-baskani-dunya-meteoroloji-orgutu-acilis-konusmasi', kind: 'speech', date: '2026-09-16', title: 'Dünya Meteoroloji Örgütü Üst Düzey Oturumu açılış konuşması', summary: 'Cenevre’de gözlem, tahmin ve erken uyarı sistemlerinin uygulamadaki yeri; Nepal’deki buzul felaketi, Türkiye’deki yağış salınımları ve MeteoUYARI örnekleri.' },
  { slug: 'londra-iklim-inovasyon-forumu-cop31-acilisi', kind: 'speech', date: '2026-06-22', title: 'Londra İklim İnovasyon Forumu açılışı', summary: 'Londra İklim Eylem Haftası’nda “2035’e kadar %35” elektrifikasyon hedefi ve iş dünyasına, kurumlara ve sivil topluma çağrı.' },
  { slug: 'cop31-eylem-gundemi-sunumu', kind: 'speech', date: '2026-06-09', title: 'COP31 Eylem Gündemi sunumu', summary: 'Bonn’da on öncelikli tema ve küresel hedeflerin sunulması; niyetten ölçülebilir sonuca geçme çağrısı.' },
  { slug: 'cop31-baskani-kopenhag-bakanlar-toplantisi-acilis-konusmasi', kind: 'speech', date: '2026-05-20', title: 'Kopenhag İklim Bakanlar Toplantısı açılış konuşması', summary: 'Elektrifikasyon üzerine küresel diyalog çağrısı; donörlere Bakü Finansman Hedefi taahhütlerini yerine getirme daveti.' },
  { slug: 'cop31-baskani-hatay-direncli-sehirler-programi-ust-duzey-acilis-konusmasi', kind: 'speech', date: '2026-05-08', title: 'Hatay Dirençli Şehirler Programı üst düzey açılış konuşması', summary: 'Şehirleri iklim eyleminin merkezine koyan konuşmada 2023 depremi sonrası yeniden inşa deneyimi paylaşıldı.' },
  { slug: 'petersberg-iklim-diyalogu-acilis-konusmasi-cop31-dokuz-onceligi', kind: 'speech', date: '2026-04-21', title: 'Petersberg İklim Diyaloğu açılış konuşması', summary: 'Berlin’de küresel enerji krizinin dersleri, COP31’in dokuz tematik önceliği ve uygulama moduna geçme çağrısı.' },
]

/** Resmî blog listesinin 1. sayfasından alınan özetler önce gelir. */
const BLOG = [
  { slug: 'surff-iklim-direncli-sehirler-icin-finansmandan-uygulamaya', date: '2026-10-08', title: 'SURFF: İklim Dirençli Şehirler İçin Finansmandan Uygulamaya', text: 'İLBANK’ın geliştirdiği SURFF yeni bir fon değil; şehirlerin iklim hedeflerini mevcut kaynaklarla finansmana hazır projelere dönüştürüyor.' },
  { slug: 'cop-tan-cop31-e-taraflar-konferansi-sureci', date: '2026-09-08', title: "COP'tan COP31'e: Taraflar Konferansı Süreci", text: '1995’ten bu yana süren mekanizma, Kyoto’dan Paris’e dönüm noktaları ve COP31’in bu süreçteki yeri.' },
  { slug: 'cop31-ile-iklim-uygulama-koprusu', date: '2026-09-07', title: 'COP31 ile İklim Uygulama Köprüsü', text: 'Ulusal Katkı Beyanlarını finanse edilebilir projelere dönüştürmeyi hedefleyen girişimin çerçevesi.' },
  { slug: 'cop-science-platformu', date: '2026-09-02', title: 'COP-Science Platformu', text: 'Akademisyenleri iklim diplomasisiyle buluşturan ve bilim-politika köprüsünü güçlendiren platform.' },
  { slug: 'cop31-uc-ilkesi-ne-anlama-geliyor', date: '2026-09-02', title: 'COP31’in Üç İlkesi Ne Anlama Geliyor?', text: 'Diyalog, Uzlaşı ve Aksiyon ilkeleri; Sıfır Atık, İklim Uygulama Köprüsü ve Türkiye-Avustralya ortaklığı örnekleriyle.' },
  { slug: 'cop31-acilimi-ve-kuresel-surecteki-yeri', date: '2026-08-29', title: 'COP31 Açılımı ve Küresel Süreçteki Yeri', text: 'Konferansın uluslararası iklim iş birliğindeki yeri ve daha güçlü hedefler için önemi.' },
  { slug: 'cop31-ne-zaman-nerede-katilim-rehberi', title: 'COP31 ne zaman, nerede? Katılım rehberi' },
  { slug: 'cop31-e-kimler-katilabilir', title: "COP31'e kimler katılabilir?" },
  { slug: 'yesil-alan-mavi-alan-farki', title: 'Yeşil Alan ve Mavi Alan farkı' },
  { slug: 'cop31-antalyaya-nasil-gelindi', title: "COP31 Antalya'ya nasıl gelindi?" },
  { slug: 'bloomberg-philanthropies-is-birligi-analizi', title: 'Bloomberg Philanthropies iş birliği analizi' },
]


export const MEDIA_PAGES: ContentPage[] = [
  {
    slug: 'basin-bultenleri', group: 'media',
    title: { tr: 'Basın Bültenleri', en: 'Press Releases' },
    lead: { tr: 'Resmî basın bültenleri PDF olarak.', en: 'Official press releases as PDF.' },
    blocks: [{ k: 'links', items: [
      { label: 'Enerji Verimli Binalar için Antalya Mutabakatı', href: 'https://cop31.tr/api/media/file/cop31-antalya-compact-energy-efficient-buildings-en.pdf', note: 'PDF' },
      { label: 'BRIDGE ve SURFF', href: 'https://cop31.tr/api/media/file/cop31-new-york-bridge-surff-en.pdf', note: 'PDF' },
      { label: 'New York İklim Haftası', href: 'https://cop31.tr/api/media/file/cop31-new-york-climate-week-electrification-ai-pledges-en.pdf', note: 'PDF' },
      { label: 'Trabzon Okyanuslar ve Denizler Zirvesi', href: 'https://cop31.tr/api/media/file/cop31-trabzon-oceans-seas-summit-en.pdf', note: 'PDF' },
      { label: 'COP31 Eylem Gündemi', href: 'https://cop31.tr/api/media/file/cop31-action-agenda-press-release-2026.pdf', note: 'PDF' },
    ] }],
  },
  {
    slug: 'medya-akreditasyonu', group: 'media',
    title: { tr: 'Medya Akreditasyonu', en: 'Media Accreditation' },
    lead: { tr: 'Tek resmî başvuru platformu UNFCCC Çevrimiçi Kayıt Sistemi’dir (ORS).', en: 'The UNFCCC Online Registration System (ORS) is the only official platform.' },
    blocks: [
      { k: 'note', text: 'Yoğun talep beklendiği için en kısa sürede başvurun.' },
      { k: 'list', h: 'Başvuru rehberi', items: ['Medya Akreditasyonu Rehberi, Türkçe (PDF, 2,7 MB)', 'Medya Akreditasyonu Rehberi, İngilizce (PDF, 2,7 MB)'] },
      { k: 'links', items: [{ label: 'UNFCCC', href: 'https://unfccc.int/' }] },
      { k: 'contacts', h: 'Medya ekibi', items: [{ label: 'E-posta', email: 'media@cop31.tr' }] },
    ],
  },
  {
    slug: 'medya-hizmetleri', group: 'media',
    title: { tr: 'Medya Hizmetleri', en: 'Media Services' },
    lead: { tr: 'Alan dışı çekim izni ve medya ekipmanı gümrük işlemleri.', en: 'Off-site filming permits and customs procedures for media equipment.' },
    blocks: [
      { k: 'steps', h: 'COP31 alanı dışında çekim', items: [
        'Alan Dışı Çekim Kayıt Formunu doldurun (DOCX; Türkçe ve İngilizce).',
        'Formu media@cop31.tr adresine, konu satırına “COP31 alanı dışında video ve/veya fotoğraf çekimi için kayıt formu” yazarak gönderin.',
        'Çekim planınızı en az 5 gün önceden iletin; sonuç size bildirilir.',
      ] },
      { k: 'list', h: 'Gümrük: kapsanan profesyonel ekipman', items: ['Kamera gövdeleri ve lensler', 'Mikrofon ve ses sistemleri', 'Tripod ve destek ekipmanı', 'Aydınlatma', 'Yayın ve prodüksiyon ekipmanı', 'Ses ve görüntü aktarımı', 'Veri depolama ve kayıt'] },
      { k: 'p', h: 'Gümrük notları', text: ['Kargoyla gelen ekipman ticari gönderi sayılır ve Lojistik sayfasındaki süreç uygulanır. Refakatli bagajdaki büyük miktarlı ekipman standart muafiyetlerden yararlanamayabilir. Geçici getirilen ekipman için ATA Karnesi kullanılabilir; karne seyahatten önce genellikle ticaret odasından alınır.'] },
      { k: 'note', tone: 'warn', text: 'Medya Ekipmanı Gümrük Beyan Formu’nun son tarihi 6 Kasım 2026. Konu satırı: COP31–MEDIA CUSTOMS–[ORGANIZATION NAME]. Form göndermek otomatik muafiyet sağlamaz.' },
      { k: 'contacts', h: 'İletişim', items: [{ label: 'Medya', email: 'media@cop31.tr' }, { label: 'Medya gümrük', email: 'media.customs@cop31.tr' }] },
    ],
  },
  {
    slug: 'radyo-spektrum', group: 'media',
    title: { tr: 'Radyo Spektrum Portalı', en: 'Radio Spectrum Portal' },
    lead: { tr: 'Yayın ve kablosuz ekipman için frekans işlemleri resmî portaldan yürütülür.', en: 'Frequency procedures for broadcast and wireless equipment run through the official portal.' },
    blocks: [
      { k: 'p', text: ['Bilgi Teknolojileri ve İletişim Kurumu (BTK), 5809 sayılı Elektronik Haberleşme Kanunu’nun 10. maddesi uyarınca başvuranlara geçici süreli izin verir. Tüm akredite katılımcılar, radyo-elektronik ekipmanlarını portal üzerinden kaydettirip spektrum başvurusu yapmaya davet edilir.'] },
      { k: 'note', text: 'Başvuruyu göndermeden önce tüm bilgilerin eksiksiz ve doğru olduğundan emin olun. Başvurular portal üzerinden takip edilebilir.' },
      { k: 'links', h: 'Portal ve kılavuzlar', items: [
        { label: 'COP31 Radyo Spektrum Yönetim Portalı', href: 'https://cop31.btk.gov.tr', note: 'Başvuru ve takip' },
        { label: 'Teknik Kılavuz', href: 'https://cop31.btk.gov.tr/technical-guide', note: 'Ekipman kullanımı, frekans bantları, teknik gereklilikler' },
        { label: 'Kullanıcı Kılavuzu', href: 'https://cop31.btk.gov.tr/user-guide', note: 'Başvuru yapma ve yönetme, adım adım' },
      ] },
      { k: 'contacts', h: 'İletişim', items: [{ label: 'COP31 Radyo Spektrum Yönetim Ekibi', email: 'cop31.spectrum@btk.gov.tr' }] },
    ],
  },
  {
    slug: 'medya-kutuphanesi', group: 'media', partial: true,
    title: { tr: 'Medya Kütüphanesi', en: 'Media Library' },
    lead: { tr: 'Fotoğraf ve video arşivi resmî kütüphanede yer alır.', en: 'The photo and video archive is held in the official library.' },
    blocks: [{ k: 'links', h: 'Video ve canlı yayın', items: [{ label: 'COP31 YouTube kanalı', href: 'https://www.youtube.com/@Turkiyecop31' }] }],
  },
  {
    slug: 'kurumsal-kimlik', group: 'media',
    title: { tr: 'Kurumsal Kimlik', en: 'Brand Identity' },
    lead: { tr: 'Resmî COP31 logoları, iletişim çalışmaları ve yayınlar için indirilebilir.', en: 'Official COP31 logos can be downloaded for communications and publications.' },
    blocks: [
      { k: 'links', h: 'Resmî logolar', items: [
        { label: 'Yatay logo', href: 'https://cop31.tr/assets/downloads/brand/cop31-turkiye-yatay-logo.pdf', note: 'PDF' },
        { label: 'Dikey logo', href: 'https://cop31.tr/assets/downloads/brand/cop31-turkiye-dikey-logo.pdf', note: 'PDF' },
      ] },
      { k: 'p', h: 'Kullanım', text: ['Logoları özgün oran ve renkleriyle kullanın. Ayrıntılı kurumsal kimlik kılavuzu henüz yayımlanmadı.'] },
      { k: 'contacts', h: 'Sorular', items: [{ label: 'Kurumsal kimlik', email: 'brand@cop31.tr' }] },
    ],
  },
  {
    slug: 'blog', group: 'media',
    title: { tr: 'COP31 Blog', en: 'COP31 Blog' },
    lead: { tr: 'COP31 sürecini anlatan rehber yazılar.', en: 'Guides explaining the COP31 process.' },
    blocks: [{ k: 'cards', items: BLOG.map(b => ({ ...b, href: `https://cop31.tr/tr/${b.slug}` })) }],
  },
  {
    slug: 'iletisim', group: 'media',
    title: { tr: 'İletişim', en: 'Contact' },
    lead: { tr: 'Doğru ekibe ilk seferde ulaşın.', en: 'Reach the right team first time.' },
    blocks: [
      { k: 'contacts', h: 'COP31 ekipleri', items: [
        { label: 'Başkanlık Ofisi: talep, öneri ve koordinasyon', email: 'cop31presidency@cop31.tr' },
        { label: 'Medya ve basın: akreditasyon, röportaj', email: 'media@cop31.tr' },
        { label: 'Medya gümrük', email: 'media.customs@cop31.tr' },
        { label: 'Sponsorluk: Yeşil Bölge sponsorluğu ve sergi', email: 'sponsorship@cop31.tr' },
        { label: 'Ortaklıklar', email: 'partnerships@cop31.tr' },
        { label: 'STK ilişkileri: sivil toplumun Yeşil Bölge katılımı', email: 'ngorelations@cop31.tr' },
        { label: 'Yeşil Bölge', email: 'greenzone@cop31.tr' },
        { label: 'Tercüme: simültane, ardıl, fısıltı ve uzaktan', email: 'interpretation@cop31.tr' },
        { label: 'Erişilebilirlik', email: 'accessibility@cop31.tr' },
        { label: 'Sürdürülebilirlik', email: 'sustainability@cop31.tr' },
        { label: 'Kurumsal kimlik', email: 'brand@cop31.tr' },
      ] },
      { k: 'contacts', h: 'Hizmet ortakları', items: [
        { label: 'Vize soruları (UNFCCC)', email: 'visas@unfccc.int' },
        { label: 'Konaklama (Coral Travel)', email: 'COP31booking@coraltravel.com', phone: '+90 444 71 17' },
        { label: 'Uçak bileti (Section Turizm)', email: 'section@sectionturizm.com', phone: '+90 850 308 11 11' },
        { label: 'Özel ulaşım (BoB)', email: 'COP31@bob.com.tr' },
        { label: 'Lojistik (OMSAN)', email: 'COP31@omsan.com' },
      ] },
      { k: 'facts', h: 'Etkinlik alanı', items: [{ label: 'Adres', value: 'COP31 Antalya, Solak Alanya Yolu, Serik Caddesi, Antalya Expo Center, Aksu – Antalya' }] },
      { k: 'links', items: [
        { label: 'Yol tarifi al', href: 'https://www.google.com/maps/dir/?api=1&destination=36.9474033,30.8813193' },
        { label: 'Google Haritalar’da aç', href: 'https://www.google.com/maps/search/?api=1&query=36.9474033,30.8813193' },
      ] },
      { k: 'note', tone: 'warn', text: 'Acil sağlık durumlarında 112’yi arayın.' },
    ],
  },
  {
    slug: 'partnerler/sponsorluk', group: 'partners',
    title: { tr: 'Sponsorluk', en: 'Sponsorship' },
    lead: { tr: 'COP31 Antalya’yı kapsayıcı bir küresel platform hâline getiren sponsorlar.', en: 'The sponsors helping make COP31 Antalya an inclusive global platform.' },
    blocks: [
      { k: 'names', h: 'Master Ortaklar', items: [{ name: 'BBVA Group & Garanti BBVA', note: 'Küresel Bankacılık Ortağı' }, { name: 'Koç Holding', note: 'Küresel İş Ortağı' }, { name: 'Türk Telekom', note: 'Küresel Dijital Dönüşüm ve Teknoloji Ortağı' }] },
      { k: 'names', h: 'Ana Ortaklar', items: [{ name: 'Ziraat Bankası', note: 'Kültür ve Medeniyet Ortağı' }, { name: 'Halkbank' }, { name: 'Vakıfbank' }, { name: 'Emlak Katılım Bankası' }, { name: 'Emlak Konut' }, { name: 'Türk Hava Yolları', note: 'Küresel Havayolu Ortağı' }] },
      { k: 'names', h: 'Stratejik Ortaklar', items: [{ name: 'Togg', note: 'Mobilite Ortağı' }] },
      { k: 'names', h: 'Sektör Ortakları', items: [{ name: 'Turkcell', note: 'COPArt Master Uygulama Ortağı' }] },
      { k: 'names', h: 'Katkı Ortakları', items: [{ name: 'Sabancı Holding', note: 'Elektrifikasyon Ortağı' }] },
      { k: 'names', h: 'Uygulama Ortakları', items: [{ name: 'Türkiye Çevre Ajansı', note: 'Sürdürülebilirlik Ortağı' }, { name: 'Cengiz Holding', note: 'Sürdürülebilir Dönüşüm Ortağı' }, { name: 'Kalyon Holding', note: 'Karbon Denkleştirme Ortağı' }, { name: 'ACWA', note: 'İklim Çözümleri Ortağı' }] },
      { k: 'contacts', h: 'Sponsor olun', items: [{ label: 'Sponsorluk ekibi', email: 'sponsorship@cop31.tr' }] },
    ],
  },
  {
    slug: 'partnerler/iklim-destekcileri', group: 'partners',
    title: { tr: 'İklim Destekçileri', en: 'Climate Supporters' },
    lead: { tr: 'Kamu, özel sektör ve sivil toplumdan COP31 vizyonunu paylaşan paydaşlar.', en: 'Public, private and civil-society stakeholders who share the COP31 vision.' },
    blocks: [
      { k: 'names', h: 'Destekçiler', items: ['Türkiye İş Bankası', 'Cimpor Oyak Çimento', 'Rönesans Holding', 'IC Holding', 'Kuzu Grup', 'Folkart', 'Siemens', 'Şişecam', 'Nordex', 'Limak Holding', 'Türkiye Sınai Kalkınma Bankası', 'SAP', 'QNB', 'Pasha Holding', 'Yaşar Holding', 'Deloitte', 'İGA', 'Cisco', 'Revego Çevresel Çözümler', 'Europower', 'Trendyol', 'Yıldızlar Yatırım Holding', 'GE Vernova', 'Sinpaş', 'İstanbul Finans Merkezi', 'MNG Havayolları', 'Sütaş', 'IKEA'].map((name): { name: string, note?: string } => ({ name })).concat({ name: 'Nurol Holding', note: 'Kongre Merkezi İsim Ortağı' }) },
      { k: 'names', h: 'Sağlayıcılar', items: ['Uludağ İçecek', 'Bolçi', 'Hayat Holding', 'Viamola', 'Sanko Holding', 'Kütahya Porselen', 'Tetra Pak', 'Plastic Move', 'Sunar NP', 'Türkiye Sigorta', 'Anadolu Grubu', 'Paşabahçe | NUDE'].map(name => ({ name })) },
    ],
  },
  {
    slug: 'partnerler/ortakliklar', group: 'partners',
    title: { tr: 'Ortaklıklar', en: 'Partnerships' },
    lead: { tr: 'Enerji, finans, teknoloji, gıda güvenliği ve doğa temelli çözümlerde küresel ve yerel iş birlikleri.', en: 'Global and local partnerships across energy, finance, technology, food security and nature-based solutions.' },
    blocks: [
      { k: 'names', h: 'Ortak kurumlar', items: ['T.C. İçişleri Bakanlığı Afet ve Acil Durum Yönetimi Başkanlığı', 'AIRLITE - GREEN GENERATION', 'T.C. Aile ve Sosyal Hizmetler Bakanlığı', 'Ak Parti Gençlik Kolları Başkanlığı', 'Ak Parti Kadın Kolları', 'Ak Parti Çevre ve Şehircilik Politikaları Başkanlığı', 'Akdeniz Koruma Vakfı', 'T.C. Ankara Büyükşehir Belediyesi', 'T.C. Antalya Büyükşehir Belediyesi', 'T.C. Arnavutköy Belediyesi', 'Ankara Su ve Kanalizasyon İdaresi Genel Müdürlüğü', 'Bilkent Holding', 'Cemre Vakfı', 'Çevre Kuruluşları Dayanışma Derneği', 'Danube Delta National Institute for Research & Development', 'Earth Alarm', 'T.C. Edirne Belediyesi', 'T.C. Esenler Belediyesi', 'Kıbrıs Türk Girişimci Kadınlar Derneği', 'Global Biofuels Alliance', 'İLBANK', 'T.C. Cumhurbaşkanlığı İletişim Başkanlığı', 'İSBAV - İklim ve Sürdürülebilirlik Bilimleri Araştırma Vakfı', 'T.C. İzmir Büyükşehir Belediyesi', 'Kalkınma Atölyesi - SGP Türkiye', 'T.C. Kültür ve Turizm Bakanlığı Kapadokya Alan Başkanlığı', 'Karton Ambalaj Sanayicileri Derneği', 'T.C. Keçiören Belediyesi', 'Kentsel Dönüşüm Başkanlığı', 'T.C. Kocaeli Büyükşehir Belediyesi', 'T.C. Konya Büyükşehir Belediyesi', 'Ministry of Foreign Affairs, Dhaka, Bangladesh', 'T.C. Niğde Belediyesi', 'Turkish Plastics Industry Research, Development and Education Foundation', 'T.C. Pendik Belediyesi', 'T.C. Rize Belediyesi', 'T.C. Sağlık Bakanlığı', 'T.C. Sakarya Büyükşehir Belediyesi', 'T.C. Samsun Büyükşehir Belediyesi', 'T.C. Sanayi ve Teknoloji Bakanlığı', 'Siyaset, Ekonomi ve Toplum Araştırmaları Vakfı', 'Taipei Medical University-Shuang Ho Hospital, Ministry of Health and Welfare', 'Sıfır Atık Vakfı', 'STUF United Fund', 'T.C. Sultanbeyli Belediyesi', 'T3 VAKFI', 'Türkiye Belediyeler Birliği', 'Tarım ve Kırsal Kalkınmayı Destekleme Kurumu', 'Tapu ve Kadastro Genel Müdürlüğü (TKGM)', 'Türkiye Odalar ve Borsalar Birliği', 'Toplu Konut İdaresi Başkanlığı', 'T.C. Trabzon Büyükşehir Belediyesi', 'Türkiye Radyo Televizyon Kurumu', 'Tabii', 'Türk Kızılay', 'Uluslararası Çevre ve İletişim Derneği', 'Uluslararası Güneş Enerjisi Topluluğu Türkiye Bölümü', 'T.C. Ulaştırma ve Altyapı Bakanlığı', 'Yükseköğretim Kurulu'].map(name => ({ name })) },
      { k: 'links', h: 'Ortak olun', items: [{ label: 'COP31 Ortaklık Portalı', href: 'https://partnership.cop31.center/' }] },
      { k: 'contacts', items: [{ label: 'Ortaklık ekibi', email: 'partnerships@cop31.tr' }, { label: 'STK ilişkileri', email: 'ngorelations@cop31.tr' }] },
    ],
  },
  {
    slug: 'partnerler/girisimler', group: 'partners',
    title: { tr: 'Girişimler', en: 'Start-ups' },
    lead: { tr: 'İklim krizine yenilikçi çözümler üreten girişimler ve destekçileri.', en: 'Start-ups building innovative climate solutions, and those who back them.' },
    blocks: [
      { k: 'names', h: 'Katılımcı girişimler ve destekçiler', items: ['Areka Carbon Hub', 'ATAK', 'AtıkNakit', 'Below280', 'Blue Desk', 'Carbonance', 'Carboreal', 'CEVGO', 'Commited', 'Demirören Medya ve Teknoloji MTAL', 'EnerwiseAI', 'ESG Data Core', 'Good Sanitation Company', 'Harves Technology', 'Helios', 'Hyfibe', 'İSİAS Eğitim', 'Jospong Group of Companies', 'Landfill OS', 'MEMSIS', 'Netzence', 'Novocycle', 'Prana Climatech', 'SBT Tracker', 'Studio Blai', 'ST-QRT', 'SustainabilityReports.com', 'SustainES', 'Valmira', 'WeeZEnergies', 'ZerOnity'].map(name => ({ name })) },
      { k: 'cards', items: [{ title: "Startup Zone'a başvurun", text: 'İklim inovasyonunuzu küresel sahnede sergileyin.', to: 'startup-basvurusu' }] },
    ],
  },
  {
    slug: 'ortaklik-basvurusu', group: 'partners',
    title: { tr: 'Ortaklık Başvurusu', en: 'Partnership Application' },
    lead: { tr: 'COP31 ile iş birliği yapmak isteyen kuruluşlar üç adımlı form doldurur; Başkanlık başvuruları değerlendirip seçilen kuruluşlarla iletişime geçer.', en: 'Organisations wishing to work with COP31 complete a three-step form. The Presidency reviews applications and contacts those selected.' },
    blocks: [
      { k: 'list', h: 'Kuruluş bilgileri', items: ['Kuruluş adı, türü, web adresi ve ülkesi', 'Kuruluşun kısa tanımı', 'Daha önce COP veya uluslararası iklim girişimlerine katılım', 'Ortaklık türü: sponsorluk, stratejik ortaklık, resmî ortak, medya ortağı, katılımcı/stand veya diğer'] },
      { k: 'list', h: 'Ortaklık ilgisi', items: ['Destek alanı: azaltım, uyum ve direnç, iklim finansmanı, yenilik ve teknoloji, gençlik ve eğitim, iletişim ve kampanyalar veya diğer', 'COP31’e nasıl katkı sunulacağının kısa açıklaması'] },
      { k: 'list', h: 'İletişim', items: ['İletişim kişisi, ünvan ve departman', 'E-posta ve telefon', 'Bilgilerin doğruluğuna ilişkin onay'] },
      { k: 'links', h: 'Başvuru', items: [{ label: 'Resmî başvuru sayfası', href: 'https://cop31.tr/tr/ortaklik-basvurusu' }, { label: 'COP31 Ortaklık Portalı', href: 'https://partnership.cop31.center/' }] },
    ],
  },
  {
    slug: 'yesil-alan-basvurusu', group: 'partners',
    title: { tr: 'Yeşil Bölge Başvurusu', en: 'Green Zone Application' },
    lead: { tr: 'Kuruluşlar ve paydaşlar toplantı, etkinlik ve sunum alanı ayırarak Yeşil Bölge’ye katılabilir.', en: 'Organisations and stakeholders can join the Green Zone by booking meeting, event and presentation space.' },
    blocks: [
      { k: 'list', h: 'Kurum bilgileri', items: ['Ad, soyad, e-posta ve telefon', 'Kurum adı, ünvan, ülke ve web adresi', 'Ana sektör: özel sektör, girişim, sivil toplum, akademi, kamu, medya veya diğer', 'Kuruluşun kısa tanımı', 'Birlikte başvurulan ortak kurum ve devam eden iklim projeleri'] },
      { k: 'facts', h: 'Alan ve süre seçenekleri', items: [
        { label: 'Konferans Salonu', value: '30, 50, 70 veya 100 kişilik' },
        { label: 'B2B Toplantı Odası', value: '4, 6, 8 veya 10 kişilik' },
        { label: 'Oturum süresi', value: '1 oturum (60 dakika), yarım gün (4 saat), 2 veya daha fazla oturum, tam gün' },
        { label: 'Oturum zamanı', value: 'Sabah veya öğleden sonra' },
      ] },
      { k: 'list', h: 'Program bilgileri', items: ['Resmî program adı ve özeti', 'Beklenen çıktı veya sonuç', 'Tercih edilen gün'] },
      { k: 'list', h: 'Ek hizmetler', items: ['Çeviri ve simültane hizmetleri', 'Yüksek hızlı internet', 'Video çekimi', 'Fotoğraf çekimi', 'Catering: kahve molası ve ikramlar'] },
      { k: 'links', h: 'Başvuru', items: [{ label: 'Resmî başvuru sayfası', href: 'https://cop31.tr/tr/yesil-alan-basvurusu' }, { label: 'greenzone@cop31.tr', href: 'mailto:greenzone@cop31.tr' }] },
    ],
  },
  {
    slug: 'startup-basvurusu', group: 'partners',
    title: { tr: 'Startup Zone Başvurusu', en: 'Startup Zone Application' },
    lead: { tr: 'İklim girişimleri, Startup Zone için aşağıdaki bilgilerle başvurur.', en: 'Climate start-ups apply for the Startup Zone with the information below.' },
    blocks: [
      { k: 'list', h: 'İstenen bilgiler', items: ['Ad, soyad, e-posta ve telefon', 'Kurum adı, ünvan, ülke ve web adresi', 'Ana sektör: özel sektör, girişim, sivil toplum, akademi, kamu, medya veya diğer', 'Kuruluşun kısa tanımı', 'Bilgilerin doğruluğuna ilişkin onay'] },
      { k: 'links', h: 'Başvuru', items: [{ label: 'Resmî başvuru sayfası', href: 'https://cop31.tr/tr/startup-basvurusu' }] },
    ],
  },
]

export const LEGAL_PAGES: ContentPage[] = [
  {
    slug: 'gizlilik-politikasi', group: 'legal', own: true,
    title: { tr: 'Gizlilik', en: 'Privacy' },
    lead: { tr: 'Bu site kişisel veri toplamaz.', en: 'This site collects no personal data.' },
    blocks: [
      { k: 'list', h: 'Uygulama', items: [
        'Form, hesap, analiz aracı, reklam veya üçüncü taraf betik yoktur.',
        'Erişilebilirlik tercihleri yalnızca tarayıcınızda (localStorage) kalır ve sunucuya gönderilmez.',
        'Sunucu, güvenlik için istek başına geçici hız sınırı sayacı tutar; kalıcı kullanıcı kaydı oluşturmaz.',
      ] },
      { k: 'note', text: 'Bu metin yalnızca bu site için geçerlidir. Resmî COP31 hizmetlerinin aydınlatma metni için resmî siteye bakın.' },
    ],
  },
  {
    slug: 'cerez-politikasi', group: 'legal', own: true,
    title: { tr: 'Çerez Politikası', en: 'Cookie Policy' },
    lead: { tr: 'Çerez kullanılmaz, bu yüzden çerez onay penceresi de yoktur.', en: 'No cookies are used, so there is no consent banner.' },
    blocks: [{ k: 'p', text: ['Dil seçimi adresten okunur. Görünüm ve erişilebilirlik tercihleri çerez yerine tarayıcıdaki yerel depolamada tutulur; panelden tek tıkla silinebilir.'] }],
  },
  {
    slug: 'kullanim-kosullari', group: 'legal', own: true,
    title: { tr: 'Kullanım Koşulları', en: 'Terms of Use' },
    lead: { tr: 'Bu site bağımsız bir tasarım çalışmasıdır; COP31 Başkanlığı veya UNFCCC’nin resmî sitesi değildir.', en: 'This site is an independent design project and is not an official site of the COP31 Presidency or the UNFCCC.' },
    blocks: [{ k: 'list', items: ['Bilgiler 6 Kasım 2026 itibarıyla resmî kaynaklardan derlenmiştir ve güncel olmayabilir.', 'Vize, akreditasyon, ulaşım gibi işlemlerde resmî kaynak esastır.', 'Marka, kurum ve kişi adları sahiplerine aittir ve yalnızca bilgi amacıyla anılır.'] }],
  },
]
