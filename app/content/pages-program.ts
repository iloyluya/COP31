import type { ContentPage } from './types'

const rooms = (...items: string[]) => items.map((row) => {
  const [code = '', name = '', place = ''] = row.split('|')
  return { code, name, place }
})

export const PROGRAM_PAGES: ContentPage[] = [
  {
    slug: 'cop31-konferans-programi', group: 'program',
    title: { tr: 'Konferans Genel Bakışı', en: 'Conference Overview' },
    lead: { tr: '12 gün, iki bölge, tek amaç: taahhütleri somut eyleme dönüştürmek.', en: 'Twelve days, two zones, one aim: turning commitments into action.' },
    blocks: [
      { k: 'cards', h: 'Programın bölümleri', items: [
        { title: 'Liderler Zirvesi', tag: '11–12 Kasım', text: 'Devlet ve hükümet başkanlarının küresel iklim eylemi zirvesi.', to: 'cop31-liderler-zirvesi' },
        { title: 'Üst Düzey Segment', tag: 'Mavi Bölge', text: 'Resmî ulusal açıklamalar ve bakanlık düzeyinde diyalog.', to: 'ust-duzey-segment' },
        { title: 'Tematik Günler', tag: '12 gün', text: 'Her gün belirli bir iklim önceliğine odaklanır.', to: 'tematik-gunler' },
        { title: 'Gençlik ve İş Dünyası Forumları', text: 'Yenilik ve iş birliği odaklı forumlar.', to: 'genclik-is-forumlari' },
        { title: 'Yeşil Bölge Programı', tag: '462 oturum', text: 'Oturumları güne, hub’a ve temaya göre filtreleyin.', to: 'program-takvimi' },
        { title: 'Mavi Bölge Programı', text: 'Resmî müzakere programı.', to: 'mavi-alan-programi' },
      ] },
      { k: 'list', h: 'Tematik odak alanları', items: ['Temiz enerji geçişi', 'Doğa ve biyoçeşitliliğin korunması', 'Sürdürülebilir gıda sistemleri', 'Dayanıklı şehirler ve altyapı', 'İklim finansmanı', 'Teknolojik yenilik', 'Gençlik, eğitim ve kapsayıcı kalkınma'] },
      { k: 'days', h: '12 günlük takvim', zone: 'blue' },
    ],
  },
  {
    slug: 'tematik-gunler', group: 'program',
    title: { tr: 'Tematik Günler', en: 'Thematic Days' },
    lead: { tr: "Konferansın her günü bir iklim önceliğine odaklanır. Yeşil Bölge, Mavi Bölge'nin temalarını izler.", en: 'Each day focuses on one climate priority. The Green Zone follows the Blue Zone themes.' },
    blocks: [
      { k: 'days', h: 'Mavi Bölge teması', zone: 'blue' },
      { k: 'note', text: "15 ve 20 Kasım'da Yeşil Bölge'nin kendine özgü programı vardır: Hub Odaklı Tematik Gün ve Finansman ve Teşvikler Günü (Connect To Funds)." },
      { k: 'list', h: 'Etkinlik türleri', items: ['Bakanlık düzeyinde yuvarlak masalar', 'Üst düzey paneller', 'İş ve yenilik forumları', 'Ortaklık duyuruları', 'Teknik atölyeler', 'Sivil toplum ve gençlik diyalogları'] },
    ],
  },
  {
    slug: 'mavi-alan-programi', group: 'program',
    title: { tr: 'Mavi Bölge Programı', en: 'Blue Zone Programme' },
    lead: { tr: 'Mavi Bölge’deki paneller, yan etkinlikler ve pavilyon oturumları.', en: 'Panels, side events and pavilion sessions in the Blue Zone.' },
    blocks: [
      { k: 'sessions', zone: 'blue' },
      { k: 'days', h: 'Tematik takvim', zone: 'blue' },
      { k: 'links', h: 'Resmî müzakere takvimi', items: [
        { label: 'UNFCCC', href: 'https://unfccc.int/' },
      ] },
    ],
  },
  {
    slug: 'cop31-liderler-zirvesi', group: 'program',
    title: { tr: 'Liderler Zirvesi', en: 'Leaders Summit' },
    lead: { tr: 'Dünya Liderleri İklim Eylemi Zirvesi, 11–12 Kasım 2026.', en: 'The World Leaders Climate Action Summit, 11–12 November 2026.' },
    blocks: [
      { k: 'p', text: ["Türkiye Cumhuriyeti Cumhurbaşkanının himayesinde Antalya'da düzenlenen zirve, liderlerin ulusal taahhütlerini sunduğu, ikili görüşmeler yaptığı ve Paris Anlaşması'nın uygulanmasını hızlandırmayı hedeflediği üst düzey bir platformdur."] },
      { k: 'list', h: 'Temel amaçlar', items: ['Siyasi taahhüdün güçlendirilmesi', 'İklim eyleminin hızlandırılması', 'Küresel iş birliğinin teşvik edilmesi', 'Kapsayıcı iklim çözümlerinin desteklenmesi'] },
      { k: 'list', h: 'Program öne çıkanları', items: ['Üst Düzey Açılış Oturumu', 'Ulusal Açıklamalar', 'Liderler Yuvarlak Masaları: dayanıklı şehirler, iklim finansmanı, karbonsuzlaşma, döngüsel ekonomi, Mavi İklim Eylemi', 'İkili görüşmeler', 'İklim Liderliği Yuvarlak Masaları', 'Emine Erdoğan’ın liderliğinde Sıfır Atık ve döngüsel ekonomi özel programları'] },
      { k: 'note', tone: 'warn', text: "Yeşil Bölge, 11 ve 12 Kasım'da ziyaretçilere kapalıdır." },
    ],
  },
  {
    slug: 'ust-duzey-segment', group: 'program',
    title: { tr: 'Üst Düzey Segment', en: 'High-Level Segment' },
    lead: { tr: "Mavi Bölge'de resmî ulusal açıklamalar ve üst düzey diyalog.", en: 'Formal national statements and high-level dialogue in the Blue Zone.' },
    blocks: [
      { k: 'cards', h: 'Temel unsurlar', items: [
        { title: 'Ulusal Açıklamalar', text: 'Liderler ve bakanlar iklim politikalarını ve ilerlemelerini sunar.' },
        { title: 'Bakanlık Düzeyinde Katılım', text: 'Azaltım, uyum, finans ve iş birliği üzerine üst düzey tartışmalar.' },
        { title: 'Küresel Diyalog', text: 'Kolektif eylem için ülkeler arası diplomatik görüşmeler.' },
        { title: 'Politika Yönü', text: 'Uluslararası iklim politikasına yön veren tartışmalar.' },
      ] },
      { k: 'p', h: 'Konum', text: ['Segment, akredite delegasyonların ve gözlemcilerin katıldığı Mavi Bölge’de gerçekleşir.'] },
    ],
  },
  {
    slug: 'genclik-is-forumlari', group: 'program',
    title: { tr: 'Gençlik ve İş Dünyası Forumları', en: 'Youth and Business Forums' },
    lead: { tr: 'Genç liderleri, girişimcileri, yatırımcıları ve sektör temsilcilerini iklim çözümleri için buluşturan forumlar.', en: 'Forums bringing young leaders, entrepreneurs, investors and industry together around climate solutions.' },
    blocks: [
      { k: 'p', h: 'Gençlik İklim Forumu', text: ['Genç liderlerin küresel iklim diyaloğuna katkısını güçlendirir. Katılımcılar fikirlerini paylaşır, çözüm geliştirir ve politika yapıcılarla doğrudan görüşür.'] },
      { k: 'list', h: 'Etkinlikler', items: ['Gençlik politika diyalogları', 'Yenilik ve iklim çözümü oturumları', 'Gençlik liderliğinde atölyeler', 'Ağ kurma ve iş birliği etkinlikleri'] },
      { k: 'p', h: 'İklim İş Dünyası ve İnovasyon Forumu', text: ['Şirketleri, yatırımcıları, girişimcileri ve yenilikçileri ölçeklenebilir çözümler için buluşturur. Odak noktası, yatırım ve teknolojiyle düşük karbonlu ekonomilere geçişi hızlandırmaktır.'] },
      { k: 'list', h: 'Odak alanları', items: ['İklim finansmanı ve yeşil yatırım', 'Temiz teknolojiler ve inovasyon', 'Sürdürülebilir sanayi çözümleri', 'Kamu-özel sektör ortaklıkları'] },
      { k: 'p', h: 'İş birliği oturumları', text: ['Ortak oturumlar genç yenilikçileri, girişimleri, iş dünyasını ve politika yapıcıları buluşturur; fikirleri yatırımla eşleştirip uygulanabilir çözümlere dönüştürmeyi amaçlar.'] },
      { k: 'list', h: 'Beklenen sonuçlar', items: ['İklim politikasında gençlik katılımının güçlenmesi', 'Özel sektör liderliğinin teşvik edilmesi', 'Yenilikçi girişim ve teknolojilerin desteklenmesi', 'Sürdürülebilir kalkınma için küresel ortaklıklar'] },
      { k: 'cards', items: [
        { title: 'COP31 İş Dünyası Forumu', tag: '12–13 Kasım', text: 'Yatırım ortamı, sürdürülebilir ticaret, küresel değer zincirleri ve KOBİ’lerin yeşil dönüşümü.' },
        { title: 'Gençlik programları', text: '14 Kasım tematik günü ve Yeşil Bölge’deki Gençlik ve Çocuk Merkezi.', to: 'yesil-bolge' },
      ] },
    ],
  },
  {
    slug: 'yesil-bolge', group: 'program',
    title: { tr: 'Yeşil Bölge', en: 'Green Zone' },
    lead: { tr: "COP31'in toplumla buluştuğu yer. Müzakere edilen hedefler burada projelere ve iş birliklerine dönüşür.", en: 'Where COP31 meets the public, and negotiated goals become projects and partnerships.' },
    blocks: [
      { k: 'note', tone: 'warn', text: "Ziyaret için kayıt gereklidir. 11 ve 12 Kasım'da Liderler Zirvesi nedeniyle kapalıdır." },
      { k: 'cards', h: 'Yedi tematik sahne', items: [
        { title: 'İklim Finansmanı', text: 'Bankalar ve finans kuruluşları; geçiş finansmanı, sınırda karbon düzenlemesi, proje-finans köprüsü.' },
        { title: 'Dirençli Şehirler', tag: 'İki sahne', text: 'Belediyeler ve kent ağları; iklim dostu binalar, afet riski, akıllı şehirler.' },
        { title: 'Enerji ve Ulaşım', text: 'Arz güvenliği, şebeke, biyogaz, elektrikli mobilite. 10 Kasım en yoğun gün.' },
        { title: 'Bilim ve Teknoloji', text: 'Yapay zekâ, tedarik zinciri şeffaflığı, dijital atık takibi. 16 Kasım en yoğun gün.' },
        { title: 'Yeşil Sanayileşme', text: 'Düşük karbonlu çimento, döngüsel üretim, kadınların STEM katılımı.' },
        { title: 'Sıfır Atık', tag: 'İki sahne', text: 'Sıfır Atık Vakfı ile; depozito sistemi, metan azaltımı, Uygulama ve Atölye Merkezi.' },
        { title: 'COP31 İş Dünyası Forumu', text: 'Yatırım ortamı, sürdürülebilir ticaret, KOBİ’lerin dönüşümü.' },
      ] },
      { k: 'p', text: ['Oturumlar YouTube’dan canlı yayımlanır ve COP31 mobil uygulamasından takip edilebilir.'] },
      { k: 'days', h: 'Yeşil Bölge tematik günleri', zone: 'green' },
      { k: 'list', h: 'Keşfedilecek alanlar', items: [
        'Nurol Holding Kongre Merkezi, Gazze Salonu: büyük konferanslar ve konserler',
        'Türk Telekom Büyük Amfitiyatro ve Folkart Küçük Amfitiyatro: akşam konserleri ve gösteriler',
        'Fashion Hall, Seyir Terası: defile, dans ve tasarım',
        'Türkiye Pavilyonu ve Antalya Valiliği Alanı',
        'Yedi Bölge Evleri: bölgelerin kültürü ve gastronomisi',
        'Anadolu Bahçesi: açık havada buluşma',
        'Sıfır Atık Uygulama ve Atölye Merkezi',
        'Gençlik ve Çocuk Merkezi, Çocuk Oyun ve Etkinlik Alanı',
        'Kalyon Holding COP31 Kule: akşam ışık gösterileri',
        'Start Up Zone: iklim girişimleri ve iş dünyası',
        'COPArt: kültür ve sanat programı',
      ] },
      { k: 'contacts', h: 'İletişim', items: [{ label: 'Yeşil Bölge ekibi', email: 'greenzone@cop31.tr' }] },
    ],
  },
  {
    slug: 'mavi-bolge', group: 'program',
    title: { tr: 'Mavi Bölge', en: 'Blue Zone' },
    lead: { tr: "UNFCCC tarafından yönetilen resmî konferans alanı ve COP31'in diplomatik omurgası.", en: "The official conference area run by the UNFCCC, and COP31's diplomatic backbone." },
    blocks: [
      { k: 'list', h: 'Burada neler olur?', items: ['İklim müzakereleri ve resmî toplantılar', 'Üst düzey tartışmalar', 'Resmî yan etkinlikler', 'Basın brifingleri', 'İkili görüşmeler ve teknik oturumlar'] },
      { k: 'list', h: 'Kimler katılabilir?', items: ['Ulusal delegasyonlar', 'UNFCCC tarafından tanınan gözlemci kuruluşlar', 'Birleşmiş Milletler kurumları', 'Akredite medya'] },
      { k: 'note', tone: 'warn', text: 'Erişim yalnızca UNFCCC akreditasyonuyla mümkündür. Yaka kartı doğrulaması ve güvenlik taraması uygulanır; kart alan içinde her zaman görünür taşınmalıdır.' },
      { k: 'cards', items: [
        { title: 'Akreditasyon', text: 'Sürecin özetini inceleyin.', to: 'cop31-akreditasyon' },
      ] },
      { k: 'links', h: 'Başvuru ve bilgi', items: [
        { label: 'Türkiye Pavilyonu yan etkinlik başvurusu', href: 'https://turkiyepavilionsideevent.cop31.center/' },
        { label: 'UNFCCC', href: 'https://unfccc.int/' },
        { label: 'Gözlemci statüsü nasıl alınır?', href: 'https://unfccc.int/process-and-meetings/parties-non-party-stakeholders/non-party-stakeholders/overview/how-to-obtain-observer-status' },
      ] },
    ],
  },
  {
    slug: 'antalya-cop31-alani-etkinlik-alani-haritasi', group: 'program',
    title: { tr: 'COP31 Alanı ve Harita', en: 'Venue and Map' },
    lead: { tr: 'Antalya COP31 Alanı, Aksu’daki EXPO sahasında. Gelmeden önce girişleri ve otoparkları tanıyın.', en: 'The Antalya COP31 Venue is at the EXPO site in Aksu. Get to know entrances and parking before you arrive.' },
    blocks: [
      { k: 'venue', h: 'Yerleşim şeması' },
      { k: 'note', tone: 'warn', text: 'Şema yalnızca resmî haritadaki A, B, C ve D işaretlerini tanıtır. Konumlar temsilîdir ve ölçekli değildir; yön bulmak için resmî haritayı kullanın.' },
      { k: 'links', h: 'Haritalar', items: [
        { label: 'Resmî alan haritası ve galerisi', href: 'https://cop31.tr/tr/antalya-cop31-alani-etkinlik-alani-haritasi' },
        { label: 'İnteraktif ulaşım haritası', href: 'https://transport.cop31.tr' },
        { label: 'Alanın konumu', href: 'https://maps.app.goo.gl/jTHUAbBL358QwXN36' },
        { label: 'Antalya Havalimanı konumu', href: 'https://maps.app.goo.gl/f6j98uogSfMCkZLV8' },
      ] },
    ],
  },
  {
    slug: 'salonlar', group: 'program',
    title: { tr: 'Salonlar', en: 'Halls' },
    lead: { tr: 'Mavi Bölge’nin 45 salonu adını Türkiye’nin dört bir yanından alıyor. Her biri bir yerin ya da bir ismin hikâyesini taşıyor.', en: 'The 45 Blue Zone halls are named after places and people from across Türkiye, each carrying its own story.' },
    blocks: [
      { k: 'rooms', h: 'Genel Kurul', items: rooms('PH-1|Anadolu|Anadolu', 'PH-2|Akdeniz|Akdeniz') },
      { k: 'rooms', h: 'Toplantı Odaları', items: rooms(
        'MR-1|Selimiye|Edirne', 'MR-2|Ayder|Rize', 'MR-3|Topkapı|İstanbul', 'MR-4|Kapadokya|Nevşehir', 'MR-5|Evliya Çelebi|İstanbul', 'MR-6|Göbeklitepe|Şanlıurfa', 'MR-7|Zeugma|Gaziantep', 'MR-8|Kaçkar|Rize', 'MR-9|Pîrî Reis|Gelibolu', 'MR-10|Harput|Elazığ', 'MR-11|Mimar Sinan|Ağırnas, Kayseri', 'MR-12|Ağrı Dağı|Ağrı', 'MR-13|Fethiye|Muğla',
        'MR-14|Troya|Çanakkale', 'MR-15|Pamukkale|Denizli', 'MR-16|Van Gölü|Van', 'MR-17|Efes|İzmir', 'MR-18|Gelibolu|Çanakkale', 'MR-19|Ahlat|Bitlis', 'MR-20|Aspendos|Antalya', 'MR-21|Çatalhöyük|Konya', 'MR-22|Uludağ|Bursa', 'MR-23|Sümela|Trabzon', 'MR-24|Sezai Karakoç|Ergani, Diyarbakır', 'MR-25|Patara|Antalya', 'MR-26|Boğaziçi|İstanbul',
      ) },
      { k: 'rooms', h: 'Basın', items: rooms('PRESS-1|Mevlânâ|Konya', 'PRESS-2|Yunus Emre|Sarıköy, Eskişehir') },
      { k: 'rooms', h: 'Özel Etkinlik', items: rooms('SPE-1|Uzungöl|Trabzon', 'SPE-2|Likya|Teke Yarımadası', 'SPE-3|Assos|Çanakkale', 'SPE-4|Perge|Antalya', 'SPE-5|Ahi Evran|Kırşehir', 'SPE-6|Demre|Antalya') },
      { k: 'rooms', h: 'Yan Etkinlik', items: rooms('SE-1|Gordion|Ankara', 'SE-2|Dalyan|Muğla', 'SE-3|Zerzevan|Diyarbakır', 'SE-4|Âşık Veysel|Sivrialan, Şarkışla (Sivas)', 'SE-5|Hattuşa|Çorum', 'SE-6|Kâtip Çelebi|İstanbul', 'SE-7|Hasankeyf|Batman', 'SE-8|Bergama|İzmir', 'SE-9|Safranbolu|Karabük') },
      { k: 'list', h: 'Yeşil Bölge mekânları', items: ['Nurol Holding Kongre Merkezi (D1, Ahmed Yesevi 1 Salonu; Gazze Salonu)', 'Türk Telekom Büyük Amfitiyatro', 'Folkart Küçük Amfitiyatro', 'Türkiye Pavilyonu', 'Antalya Valiliği Alanı', 'Startup Zone Sahnesi', 'Turkcell COPArt', 'Sıfır Atık Programlama Alanı 1 ve 2', 'Dirençli Şehirler Programlama Alanı 1 ve 2', 'Enerji ve Ulaşım Programlama Alanı'] },
    ],
  },
]
