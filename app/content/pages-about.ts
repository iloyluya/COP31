import type { ContentPage } from './types'
import { THEMES } from './conference'
import { NEWS } from './pages-media'
import { THEME_DETAILS } from './theme-details'

const themePages: ContentPage[] = THEMES.map((th): ContentPage => {
  const d = THEME_DETAILS[th.slug]!
  return {
    slug: `cop31-aksiyon-ajandasi/${th.slug}`,
    group: 'vision',
    title: th.title,
    lead: th.text,
    blocks: [
      { k: 'p', h: 'Neden önemli?', text: d.why },
      ...(d.goal ? [{ k: 'note' as const, text: d.goal }] : []),
      { k: 'cards', h: 'Temel odak alanları', items: d.focus },
      { k: 'docs', h: 'Konsept notları ve davet mektupları', items: d.docs },
      { k: 'cards', h: 'Devamı', items: [
        { title: 'Yeşil Bölge Programı', text: 'Bu temaya yakın oturumları filtreleyin.', to: 'program-takvimi' },
        { title: 'Tüm temalar', text: 'Aksiyon Ajandası’na dönün.', to: 'cop31-aksiyon-ajandasi' },
      ] },
    ],
  }
})

export const LEADERS = [
  { slug: 'recep-tayyip-erdogan', name: 'Recep Tayyip Erdoğan', area: { tr: 'Siyasi Liderlik', en: 'Political Leadership' }, role: { tr: 'Türkiye Cumhuriyeti Cumhurbaşkanı', en: 'President of the Republic of Türkiye' },
    summary: 'Mesajının özeti: Türkiye, müzakereden uygulamaya geçişte COP31’e ev sahipliği yapıyor ve tüm Tarafları iş birliğini güçlendirmeye, taahhütleri eyleme dönüştürmeye çağırıyor.',
    bio: [
      'Resmî biyografide; İstanbul Büyükşehir Belediye Başkanlığı, Başbakanlık ve Cumhurbaşkanlığı görevleri boyunca altyapı, çevre yatırımları, yenilenebilir enerji ve sürdürülebilir kalkınma alanındaki adımlar öne çıkarılıyor.',
      'Türkiye’nin iklim gündemindeki başlıkları arasında 2053 Net Sıfır Emisyon Hedefi, Sıfır Atık Hareketi, İklim Kanunu, dirençli şehirler ve yeşil dönüşüm sayılıyor.',
    ] },
  { slug: 'emine-erdogan', name: 'Emine Erdoğan', area: { tr: 'İklim Eyleminde Ahlaki Liderlik', en: 'Moral Leadership in Climate Action' }, role: { tr: 'Cumhurbaşkanı Eşi; BM Sıfır Atık Yüksek Düzeyli Şahsiyetler Danışma Kurulu Başkanı', en: 'First Lady; Chair of the UN High-Level Advisory Board on Zero Waste' },
    summary: 'Mesajının özeti: İklim krizi aynı zamanda ahlaki bir sorumluluktur; tüketim, üretim ve doğayla ilişkimizin yeniden düşünülmesini gerektirir.',
    bio: [
      'Çevre bilinci, sürdürülebilir yaşam ve toplumsal farkındalık alanında çalışıyor. Himayesinde 2017’de başlatılan Sıfır Atık Hareketi, atıkların azaltılması ve sürdürülebilir tüketim için uluslararası bir örnek olarak sunuluyor.',
      'COP31 sürecinde Sıfır Atık vizyonunun; döngüsel ekonomi, sürdürülebilir şehirler ve gelecek nesillere karşı sorumluluk anlayışıyla küresel gündeme taşınması hedefleniyor.',
    ] },
  { slug: 'murat-kurum', name: 'Murat Kurum', area: { tr: 'COP31 Başkanı', en: 'COP31 President' }, role: { tr: 'Çevre, Şehircilik ve İklim Değişikliği Bakanı', en: 'Minister of Environment, Urbanisation and Climate Change' },
    summary: 'Mesajının özeti: COP31; diyalog, uzlaşı ve aksiyonu buluşturan, uygulamaya odaklı ve sonuç üreten bir zirve olmayı hedefliyor.',
    bio: [
      'Çevre, şehircilik, kentsel dönüşüm ve afet yönetimi alanlarında deneyime sahip. Bakanlık görevlerinde dirençli şehirler, sosyal konut, millet bahçeleri, sıfır atık ve iklim değişikliğiyle mücadele üzerine çalıştı.',
      'Türkiye’de ilk kez düzenlenecek Taraflar Konferansı için Cumhurbaşkanlığı genelgesiyle COP31 Başkanı olarak atandı.',
    ] },
  { slug: 'chris-bowen', name: 'Chris Bowen', area: { tr: 'COP31 Müzakereler Başkanı', en: 'COP31 President of Negotiations' }, role: { tr: 'Avustralya İklim Değişikliği ve Enerji Bakanı', en: 'Australian Minister for Climate Change and Energy' },
    summary: 'Mesajının özeti: Müzakereler, ülkeler arasında güveni artıran, ortak zemini güçlendiren ve taahhütleri uygulanabilir sonuçlara dönüştüren bir süreç olacak.',
    bio: [
      'Avustralya’da yenilenebilir enerji, emisyon azaltımı, temiz enerji yatırımları ve adil geçiş politikalarını yürütüyor.',
      'COP31’de müzakerelerin yürütülmesine, ortak zeminin güçlendirilmesine ve Pasifik ülkeleri ile iklim değişikliğinden en çok etkilenen toplumların önceliklerinin gündeme taşınmasına katkı sunacak.',
    ] },
]

const leaderPages: ContentPage[] = LEADERS.map((l): ContentPage => ({
  slug: `lider/${l.slug}`,
  group: 'presidency',
  title: l.name,
  lead: l.area,
  blocks: [
    { k: 'facts', items: [{ label: { tr: 'Görev', en: 'Role' }, value: l.role }] },
    { k: 'note', text: l.summary },
    { k: 'p', h: 'Biyografi', text: l.bio },
  ],
}))

const newsCards = (kind: 'letter' | 'speech') => NEWS.filter(n => n.kind === kind).map(n => ({
  title: n.title,
  text: n.summary,
  date: n.date,
  href: `https://cop31.tr/tr/${n.slug}`,
}))

export const ABOUT_PAGES: ContentPage[] = [
  ...themePages,
  ...leaderPages,
  {
    slug: 'liderlik', group: 'presidency', official: '/tr/lider/murat-kurum',
    title: { tr: 'Liderlik', en: 'Leadership' },
    lead: { tr: 'COP31 sürecine yön veren siyasi, sosyal ve müzakere liderliği.', en: 'The political, social and negotiating leadership steering COP31.' },
    blocks: [{ k: 'cards', items: LEADERS.map(l => ({ title: l.name, tag: l.area, text: l.role, to: `lider/${l.slug}` })) }],
  },
  {
    slug: 'cop-nedir', group: 'presidency',
    title: { tr: 'COP Nedir? COP31 Nedir?', en: 'What Is COP? What Is COP31?' },
    lead: { tr: "COP, BM İklim Değişikliği Çerçeve Sözleşmesi'nin en üst karar organıdır. COP31, bu sürecin 31. oturumudur.", en: 'COP is the supreme decision-making body of the UN climate convention. COP31 is its 31st session.' },
    blocks: [
      { k: 'facts', h: 'Hızlı bilgiler', items: [
        { label: 'Tam adı', value: 'UNFCCC 31. Taraflar Konferansı' },
        { label: 'Tarih', value: '9–20 Kasım 2026' },
        { label: 'Yer', value: 'Antalya, Türkiye' },
        { label: 'COP31 Başkanı', value: 'Murat Kurum' },
        { label: 'Müzakereler Başkanı', value: 'Chris Bowen' },
        { label: 'Önceki COP', value: 'COP30, Belém, Brezilya (2025)' },
      ] },
      { k: 'p', h: 'COP ne yapar?', text: ['Taraflar her yıl toplanarak Sözleşme’nin uygulanmasını gözden geçirir, ulusal bildirimleri ve sera gazı envanterlerini inceler, küresel ilerlemeyi değerlendirir ve gerekli kararları alır. Bu süreç şeffaflığı, hesap verebilirliği ve iş birliğini güvence altına alır.'] },
      { k: 'list', h: "COP31'in üç ekseni", items: ['Emisyon hedefleri ve uygulama: güçlendirilmiş ulusal katkıların hayata geçirilmesi', "İklim finansmanı: COP29'da belirlenen yeni hedefin gelişmekte olan ülkelere ulaştırılması", 'Uyum ve dayanıklılık: savunmasız ülke ve toplulukların korunması'] },
      { k: 'timeline', h: 'UNFCCC kilometre taşları', items: [
        { year: '1992', title: 'UNFCCC’nin kabulü', text: "Rio'daki Dünya Zirvesi'nde kabul edildi." },
        { year: '1995', title: 'COP1, Berlin', text: 'Resmî hükümetlerarası müzakereler başladı.' },
        { year: '1997', title: 'COP3, Kyoto Protokolü', text: 'Gelişmiş ülkelere bağlayıcı azaltım hedefleri getirildi.' },
        { year: '2009', title: 'COP15, Kopenhag', text: 'İklim en üst siyasi düzeye taşındı.' },
        { year: '2015', title: 'COP21, Paris Anlaşması', text: 'Isınmayı 2°C’nin çok altında tutma ve 1,5°C için çaba taahhüdü.' },
        { year: '2021', title: 'COP26, Glasgow İklim Paktı', text: 'Azaltım, uyum ve finans taahhütleri güçlendirildi.' },
        { year: '2022', title: 'COP27, Şarm El-Şeyh', text: 'Kayıp ve Zarar Fonu üzerinde uzlaşıldı.' },
        { year: '2023', title: 'COP28, BAE Uzlaşısı', text: 'Enerji sistemlerinde fosil yakıtlardan geçiş kabul edildi.' },
        { year: '2024', title: 'COP29, Bakü', text: 'Yeni toplu nicel iklim finansmanı hedefi.' },
        { year: '2025', title: 'COP30, Belém', text: 'Güçlendirilmiş ulusal katkılar ve uygulama.' },
        { year: '2026', title: 'COP31, Antalya', text: 'Finansman, teknoloji ve dayanıklılıkta uygulamayı hızlandırma.' },
      ] },
      { k: 'list', h: 'Müzakereden uygulamaya', items: ['İklim finansmanının harekete geçirilmesi', 'Teknoloji transferi ve kapasite geliştirme', 'Uyum ve dayanıklılık stratejileri', 'Kamu-özel ortaklıkları', 'İnovasyon ve uygulama'] },
    ],
  },
  {
    slug: 'danisma-kurullari', group: 'presidency',
    title: { tr: 'Danışma Kurulları', en: 'Advisory Boards' },
    lead: { tr: 'Stratejik yönlendirme, bilimsel uzmanlık ve paydaş katılımı sağlayan danışma organları.', en: 'Advisory bodies providing strategic guidance, scientific expertise and stakeholder engagement.' },
    blocks: [
      { k: 'people', h: 'Önceki COP Başkanları', items: [
        { name: 'Laurent Fabius', role: 'COP21 Başkanı, Paris (2015)' },
        { name: 'Salaheddine Mezouar', role: 'COP22 Başkanı, Marakeş (2016)' },
        { name: 'Michal Kurtyka', role: 'COP24 Başkanı, Katoviçe (2018)' },
        { name: 'Carolina Schmidt', role: 'COP25 Başkanı, Madrid (2019)' },
        { name: 'Alok Sharma', role: 'COP26 Başkanı, Glasgow (2021)' },
        { name: 'Sameh Shoukry', role: 'COP27 Başkanı, Şarm El-Şeyh (2022)' },
        { name: 'Dr. Sultan Al Jaber', role: 'COP28 Başkanı, Dubai (2023)' },
        { name: 'Mukhtar Babayev', role: 'COP29 Başkanı, Bakü (2024)' },
        { name: 'André Corrêa do Lago', role: 'COP30 Başkanı, Belém (2025)' },
      ] },
      { k: 'people', h: 'Uluslararası Örgütler ve Diplomasi', items: [
        { name: 'Ovais Sarmad', role: 'UNFCCC Eski İcra Direktörü Yardımcısı (2017–2023)' },
        { name: 'Nabeel Munir', role: "Eski UNFCCC-SBI Başkanı; Pakistan'ın Eski Güney Kore Büyükelçisi" },
        { name: 'Adnan Z. Amin', role: 'COP28 İcra Kurulu Başkanı (CEO)' },
        { name: 'Maria Fernanda Espinosa', role: '73. BM Genel Kurul Başkanı' },
        { name: 'Volkan Bozkır', role: '75. BM Genel Kurul Başkanı' },
        { name: 'Yalçın Rafiev', role: 'COP29 Baş Müzakerecisi; Azerbaycan Dışişleri Bakan Yardımcısı' },
        { name: 'Jose Manuel Moller', role: 'Başkan Yardımcısı, BM Sıfır Atık Yüksek Düzeyli Şahsiyetler Danışma Kurulu' },
        { name: 'Dr. Kilaparti (Rama) Ramakrishna', role: 'WHOI Başkanı’nın Kıdemli Danışmanı; Okyanus ve İklim Politikası Direktörü' },
      ] },
      { k: 'people', h: 'Çevre ve Bölgesel İşbirliği', items: [
        { name: 'Hakima El Haite', role: 'Fas Eski Çevre Bakanı; COP23 Üst Düzey İklim Şampiyonu' },
        { name: 'Prof. Kokoroko Komla Dodz', role: 'Çevre ve Orman Kaynakları Bakanı, Togo' },
        { name: 'Dr. Amna Abdalla Matar Al Dahhak Alshamsi', role: 'İklim Değişikliği ve Çevre Bakanı' },
        { name: 'Doumbia Mariam Tangara', role: 'Çevre, Sanitasyon ve Sürdürülebilir Kalkınma Bakanı' },
        { name: 'Mosese Drecala Bulitavu', role: 'Fiji Çevre ve İklim Değişikliği Bakanı' },
        { name: 'Cvetan Tripunovski', role: 'Tarım, Ormancılık ve Su Ekonomisi Bakanı, Kuzey Makedonya' },
        { name: 'Kolinda Grabar Kitarovic', role: 'Hırvatistan Eski Cumhurbaşkanı' },
      ] },
      { k: 'people', h: 'Bilim ve Akademi', items: [
        { name: 'Nilüfer Oral', role: 'NUS Uluslararası Hukuk Merkezi Direktörü; BM Uluslararası Hukuk Komisyonu Üyesi' },
        { name: 'Hoesung Lee', role: 'Eski IPCC Başkanı' },
        { name: 'Jorge Viñuales', role: 'Cambridge Üniversitesi Hukuk ve Çevre Politikası Profesörü' },
        { name: 'Christian Breyer', role: 'Güneş Ekonomisi Profesörü, LUT Üniversitesi' },
        { name: 'Jeffrey D. Sachs', role: 'Üniversite Profesörü; Sürdürülebilir Kalkınma Merkezi Direktörü, Columbia Üniversitesi' },
      ] },
      { k: 'people', h: 'Finans, Ekonomi ve Politika', items: [
        { name: 'Vera Songwe', role: 'Kamerunlu Ekonomist; G20 Brezilya Görev Gücü İklim Finansmanı Raporu Yazarı' },
        { name: 'Manal Awad', role: 'Mısır Yerel Kalkınma Bakanı ve Çevre Bakanı Vekili' },
      ] },
      { k: 'people', h: 'Yerel Yönetimler', items: [
        { name: 'Uğur İbrahim Altay', role: 'UCLG Başkanı' },
        { name: 'Emilia Saiz', role: 'UCLG Genel Sekreteri' },
      ] },
    ],
  },
  {
    slug: 'baskanlik-oncelikleri', group: 'presidency',
    title: { tr: 'Başkanlık Öncelikleri', en: 'Presidency Priorities' },
    lead: { tr: 'İş birliği ve ortak eylemle uygulamayı ilerletmek için altı öncelik alanı.', en: 'Six priority areas to advance implementation through cooperation and joint action.' },
    blocks: [
      { k: 'targets', h: 'Öncelik alanları' },
      { k: 'links', items: [
        { label: "COP31 Başkanı'nın Taraflara İlk Mektubu", href: 'https://cop31.tr/tr/cop31-baskani-taraflara-ilk-mektubu' },
        { label: 'Petersberg açılış konuşması ve dokuz öncelik', href: 'https://cop31.tr/tr/petersberg-iklim-diyalogu-acilis-konusmasi-cop31-dokuz-onceligi' },
      ] },
    ],
  },
  {
    slug: 'mektuplar', group: 'presidency',
    title: { tr: 'Başkanlıktan Mektuplar', en: 'Letters from the Presidency' },
    lead: { tr: 'COP31 Başkanlığının Taraflara yazdığı mektuplar.', en: 'Letters from the COP31 Presidency to the Parties.' },
    blocks: [{ k: 'cards', items: newsCards('letter') }],
  },
  {
    slug: 'konusmalar', group: 'presidency',
    title: { tr: 'Konuşmalar', en: 'Speeches' },
    lead: { tr: 'COP31 Başkanının uluslararası toplantılardaki konuşmaları ve sunumları.', en: "The COP31 President's speeches and presentations at international meetings." },
    blocks: [{ k: 'cards', items: newsCards('speech') }],
  },
  {
    slug: 'cop31-vizyonu', group: 'vision',
    title: { tr: 'COP31 Vizyonu', en: 'COP31 Vision' },
    lead: { tr: '“Geleceğin COP’u”: iklim eylemini kâğıt üzerindeki taahhütlerden sahada doğrulanabilir uygulamaya taşımak.', en: '“The COP of the Future”: moving climate action from pledges on paper to verifiable delivery.' },
    blocks: [
      { k: 'cards', h: 'Üç temel sütun', items: [
        { title: 'Diyalog', tag: 'Güvenin yeniden inşası', text: 'Kırılgan toplulukların, yerel yönetimlerin, sivil toplumun ve gençlerin sesini müzakerelere taşımak.' },
        { title: 'Uzlaşı', tag: 'Ortak sorumluluk', text: 'Enerji güvenliği ve iklim hedeflerini tamamlayıcı unsurlar olarak ele alan adil yeşil dönüşüm.' },
        { title: 'Aksiyon', tag: 'Taahhütlerin sahaya inmesi', text: 'Elektrifikasyondan Sıfır Atığa kadar taahhütleri somut projeler ve İklim Uygulama Köprüsü ile desteklemek.' },
      ] },
      { k: 'targets', h: 'Küresel Uygulama Hedefleri' },
    ],
  },
  {
    slug: 'cop31-aksiyon-ajandasi', group: 'vision',
    title: { tr: 'Aksiyon Ajandası', en: 'Action Agenda' },
    lead: { tr: 'On öncelikli tema. Finans, teknoloji ve kapasite geliştirme tüm temalarda yatay etkinleştiricidir.', en: 'Ten priority themes, with finance, technology and capacity-building as cross-cutting enablers.' },
    blocks: [{ k: 'themes' }, { k: 'targets', h: 'Küresel Uygulama Hedefleri' }],
  },
  {
    slug: 'mavi-iklim-ittifaki', group: 'vision',
    title: { tr: 'Mavi İklim İttifakı', en: 'Blue Climate Alliance' },
    lead: { tr: 'Okyanus korumasını küresel iklim politikasına entegre etmeyi hedefleyen girişim.', en: 'An initiative to integrate ocean protection into global climate policy.' },
    blocks: [
      { k: 'p', h: 'Neden önemli?', text: ['Okyanuslar Dünya yüzeyinin %70’inden fazlasını kaplar, küresel sıcaklıkları düzenler ve karbon emisyonlarının yaklaşık dörtte birini emer. Isınma, kirlilik ve ekosistem bozulması bu dengeyi tehdit ediyor.'] },
      { k: 'cards', h: 'Odak alanları', items: [
        { title: 'Deniz Karbonu Entegrasyonu', text: 'Mangrov, deniz çayırı ve tuz bataklıklarının iklim stratejilerinde tanınması.' },
        { title: 'Okyanus Koruması ve Hukuk', text: 'Deniz biyoçeşitliliği için hukuki güvencelerin güçlendirilmesi.' },
        { title: 'Sıfır Emisyonlu Denizcilik', text: 'Düşük karbonlu deniz taşımacılığına geçiş.' },
        { title: 'Mavi-Yeşil Koridorlar', text: 'Temiz enerji ve sürdürülebilir ticaret rotalarının birleştirilmesi.' },
        { title: 'Biyoçeşitlilik ve Gıda', text: 'Balıkçılığı ve gıda güvenliğini sürdüren ekosistemlerin korunması.' },
        { title: 'Kirliliğin Azaltılması', text: 'Plastik, kimyasal kirlilik ve okyanus asitlenmesi.' },
      ] },
      { k: 'list', h: 'Beklenen etki', items: ['Okyanusların küresel iklim çerçevelerine entegrasyonu', 'Deniz ekosistemlerinin korunması ve restorasyonu', 'Mavi karbonun küresel ölçekte tanınması', 'Sürdürülebilir denizcilik inovasyonu', 'Sürdürülebilir mavi ekonomi girişimleri', 'Kıyı toplumlarının dayanıklılığı', 'Okyanus yönetiminde uluslararası iş birliği'] },
    ],
  },
  {
    slug: 'turkiye-iklim-hikayesi', group: 'vision',
    title: { tr: "Türkiye'nin İklim Hikâyesi", en: "Türkiye's Climate Story" },
    lead: { tr: "Göbeklitepe'den COP31'e: medeniyet hafızasından ortak iklim sorumluluğuna.", en: 'From Göbeklitepe to COP31: from the memory of civilisation to shared climate responsibility.' },
    blocks: [
      { k: 'p', h: 'Medeniyetin başladığı yer', text: ['Anlatı, Göbeklitepe’yi insan ile doğa arasındaki denge fikrinin simgesi olarak ele alır. Farklı kültür ve inançların yüzyıllardır birlikte yaşadığı Anadolu, uzlaşı ve iş birliği hafızasını bugünün iklim diyaloğuna taşır.'] },
      { k: 'cards', h: 'Üç ilke', items: [
        { title: 'Diyalog', tag: 'İklim Diplomasisi', text: 'Anlayış inşa eder; çözümleri paydaşlarla birlikte kurar.' },
        { title: 'Uzlaşı', tag: 'Küresel İş Birliği', text: 'Farklı bakışları ortak sorumluluk etrafında buluşturur.' },
        { title: 'Aksiyon', tag: 'Sözden Uygulamaya', text: 'Taahhütleri çözümlere dönüştürür; Sıfır Atık hareketi bunun örneğidir.' },
      ] },
    ],
  },
  {
    slug: 'iklim-isbirligi', group: 'vision',
    title: { tr: 'İklim İşbirliği', en: 'Climate Cooperation' },
    lead: { tr: 'Taahhütlerin ötesine geçen, çok taraflı ve kapsayıcı iş birliği modeli.', en: 'A multilateral, inclusive model of cooperation that goes beyond pledges.' },
    blocks: [
      { k: 'cards', items: [
        { title: 'Yenilikçi Ortaklık Modelleri', text: 'Türkiye ve Avustralya’nın COP31 hazırlığında geliştirdiği özgün ortaklık yapısı.' },
        { title: 'İklim Uygulama Köprüsü', text: 'Ulusal iklim planlarını finanse edilebilir projelere dönüştüren tamamlayıcı girişim.' },
        { title: 'Küresel Sektörel Koalisyonlar', text: 'IEA ve IRENA ile “Electrify Now” platformu gibi çok uluslu ortaklıklar.' },
        { title: 'Kentsel Dayanıklılık', text: 'BM-Habitat desteğiyle kabul edilen Hatay Deklarasyonu ve yerel iş birliği ağı.' },
      ] },
      { k: 'contacts', h: 'Bize ulaşın', items: [{ label: 'COP31 Başkanlık Ofisi', email: 'cop31presidency@cop31.tr' }] },
    ],
  },
  {
    slug: 'surdurulebilirlik-politikasi', group: 'vision',
    title: { tr: 'Sürdürülebilirlik', en: 'Sustainability' },
    lead: { tr: 'Planlamadan kalıcı mirasa, konferansın tüm yaşam döngüsünü kapsayan yaklaşım.', en: 'An approach covering the whole conference lifecycle, from planning to legacy.' },
    blocks: [
      { k: 'note', text: 'TS ISO 20121:2024 Etkinlik Sürdürülebilirliği Yönetim Sistemi Belgesi ve Sıfır Atık Belgesi, COP tarihinde ilk kez konferans başlamadan önce alındı.' },
      { k: 'cards', h: 'Dokuz uygulama alanı', items: [
        { title: 'İklim Eylemi ve Emisyon Yönetimi', text: 'Emisyonları ölçmek, kaynağında azaltmak ve şeffaf raporlamak.' },
        { title: 'Döngüsel Ekonomi', text: 'Atığı önlemek, tek kullanımlık plastiği azaltmak, su verimliliğini artırmak.' },
        { title: 'Sorumlu Satın Alma', text: 'Sürdürülebilirlik kriterleri; yerel işletme, kooperatif ve kadın girişimci katılımı.' },
        { title: 'Erişilebilirlik ve Kapsayıcılık', text: 'Mekân, ulaşım ve dijitalde ayrımcılığa yol açmayan katılım.' },
        { title: 'Sağlık, Güvenlik ve Esenlik', text: 'Çalışan, gönüllü ve katılımcılar için risk değerlendirme ve hazırlık.' },
        { title: 'İş Birliği ve Kapasite', text: 'Paydaş katılımı, farkındalık ve bilgi paylaşımı.' },
        { title: 'Şeffaflık ve Yönetişim', text: 'Hedef ve Gösterge Matrisi ile performans takibi.' },
        { title: 'Olumlu Miras', text: 'Yeşillendirme, restorasyon, temiz enerji ve inovasyonda uzun vadeli etki.' },
        { title: 'Kişisel Verilerin Korunması', text: '6698 sayılı KVKK’ya uyum; anonim veya toplulaştırılmış raporlama.' },
      ] },
      { k: 'contacts', h: 'Geri bildirim', items: [{ label: 'Sürdürülebilirlik ekibi', email: 'sustainability@cop31.tr' }] },
    ],
  },
]
