import type { T } from './types'

const DOCS = 'https://cop31.tr/assets/docs/action-agenda/cop31-'
const NOTE = 'Konsept Notu'
const LETTER = 'Davet Mektubu'
const COMPACT = 'Mutabakat Metni'
const PLEDGE = 'Taahhüt Metni'

export interface ThemeDoc { name: string, files: { label: T, href: string }[] }
export interface ThemeDetail {
  why: T[]
  goal?: T
  focus: { title: T, text: T }[]
  docs: ThemeDoc[]
}

/** Dosya adları resmî sayfadaki PDF bağlantılarından alınmıştır. */
const doc = (name: string, key: string, first = NOTE, firstFile = 'concept-note'): ThemeDoc => ({
  name,
  files: [
    { label: first, href: `${DOCS}${key}-${firstFile}.pdf` },
    { label: LETTER, href: `${DOCS}${key}-invitation-letter.pdf` },
  ],
})

export const THEME_DETAILS: Record<string, ThemeDetail> = {
  'sifir-atik': {
    why: ['Atık sektörü, insan kaynaklı metanın üçüncü büyük kaynağıdır ve metan, Sanayi Devrimi’nden bu yana görülen ısınmanın yaklaşık %30’undan sorumludur. Küresel atık üretiminin 2050’ye kadar %50 artması bekleniyor. COP31, emisyonu kaynağında önleyen döngüsel çözümleri yaygınlaştırmak istiyor.'],
    goal: 'Başkanlık hedefi: küresel yıllık atık üretiminde öngörülen artışı 2035’e kadar yarıya indirmek.',
    focus: [
      { title: 'Gıda israfının önlenmesi', text: 'Üretimden tüketime tüm zincirde kayıpları azaltan, ölçülebilir taahhütlere dayalı çözümler.' },
      { title: 'Döngüsel ekonomi politikaları', text: 'Yeniden kullanım, geri dönüşüm ve döngüsel tasarımı güçlendiren düzenleyici ve finansal araçlar.' },
      { title: 'Metanın NDC’lere entegrasyonu', text: 'Atık kaynaklı metan azaltımının ulusal katkı beyanlarına hedef ve yol haritasıyla eklenmesi.' },
    ],
    docs: [doc('Global High-Level Dialogue on Methane Emissions from the Waste Sector', 'hld-methane-waste')],
  },
  'okyanuslar-ve-denizler': {
    why: ['Okyanuslar insan kaynaklı karbondioksitin yaklaşık %25’ini emer ve küresel iklimi düzenler. Artan emisyonlar ise asitlenmeye, deniz sıcak hava dalgalarına ve kıyı ekosistemlerinin bozulmasına yol açıyor. COP31, gözlem, veri paylaşımı ve bölgesel iş birliğiyle okyanus-iklim eylemini güçlendirecek.'],
    focus: [
      { title: 'Mavi karbon entegrasyonu', text: 'Deniz çayırı, tuzlu bataklık ve mangrovların ulusal iklim stratejilerine ve NDC’lere dâhil edilmesi.' },
      { title: 'Kıyı ekosistemi dayanıklılığı', text: 'Kıyı ve deniz ekosistemlerini koruyup onaran ortak dayanıklılık çerçeveleri.' },
      { title: 'Okyanus gözlem ve veri ortaklıkları', text: 'Kanıta dayalı politika ve erken uyarı için güçlü gözlem sistemleri ve açık veri paylaşımı.' },
      { title: 'Kıyı topluluklarına destek', text: 'Deniz seviyesi yükselmesi ve erozyonla karşılaşan toplulukların geçim kaynaklarını ve uyum kapasitesini korumak.' },
    ],
    docs: [
      doc('Marine Litter Action Platform', 'marine-litter-action-platform'),
      doc('Regional and International Cooperation for Oceans Initiative', 'oceans-cooperation'),
    ],
  },
  'gida-guvenligi': {
    why: ['İklim şokları yaklaşık 318 milyon insanı akut gıda güvensizliğiyle karşı karşıya bırakıyor. Gıda sistemleri küresel emisyonların üçte birinden sorumlu olsa da iklim finansmanının yalnızca %4’ünü alıyor. COP31, bu açığı kapatacak dönüşümü hızlandırmayı amaçlıyor.'],
    focus: [
      { title: 'Gıda-su-iklim bağlantısı', text: 'Gıda, su ve iklim politikalarını bütüncül ele alarak kaynak verimliliğini ve dayanıklılığı artırmak.' },
      { title: 'Kadın çiftçiler için finansman', text: 'Kadın çiftçilerin iklim finansmanına erişimindeki engelleri azaltan hedefli araçlar.' },
      { title: 'Gıda ve iklim için gençlik', text: 'Tarımda yeşil istihdamı, beceri gelişimini ve genç liderliğini destekleyen girişim.' },
      { title: 'İklime dayanıklı tarım', text: 'Üreticileri kuraklık ve selden koruyan uyum uygulamalarının ve teknolojilerin yaygınlaştırılması.' },
    ],
    docs: [doc('Turquoise Nexus Initiative', 'turquoise-nexus-initiative')],
  },
  'iklim-direncli-sehirler': {
    why: ['Şehirler küresel sera gazı emisyonlarının yaklaşık %70’ini üretiyor; büyük şehirlerin yaklaşık %15’i hem aşırı sel hem de kuraklık riski altında. Aksiyon gündemi düşük karbonlu çözümleri ölçeklendirmeyi, enerji performansını iyileştirmeyi ve dirençli kentsel sistemlere yatırım çekmeyi amaçlıyor.'],
    goal: 'Başkanlık hedefi: bina sektöründeki enerji yoğunluğunu 2035’e kadar en az %25 azaltmak.',
    focus: [
      { title: 'Yapıların yaşam döngüsü emisyonları', text: 'Tasarımdan yıkıma kadar emisyonları düşük karbonlu malzeme ve verimli tasarımla azaltmak.' },
      { title: 'Yeşil bina sertifikasyonu', text: 'Şeffaf ve karşılaştırılabilir standartlarla yüksek performanslı yapıları öne çıkarmak.' },
      { title: 'Şehirler için sürdürülebilir finansman', text: 'Kamu ve özel sermayeyi harekete geçirerek yerel yönetimlerin altyapı yatırımlarına erişimini güçlendirmek.' },
      { title: 'Dirençli altyapı ve standartlar', text: 'Kentleri aşırı hava olaylarına ve uzun vadeli risklere karşı koruyan normları yaygınlaştırmak.' },
    ],
    docs: [
      doc('Sustainable Urban Resilience Financing Facility (SURFF)', 'surff'),
      doc('Antalya Compact for Energy Efficient Buildings', 'energy-efficient-buildings', COMPACT, 'compact-text'),
    ],
  },
  'iklim-uygulama-koprusu': {
    why: [
      'BRIDGE, iklim taahhütlerinin somut sonuca dönüşmesini hızlandıran, ülke odaklı bir girişimdir. Ülkeler NDC, NAP ve uzun vadeli stratejilerle hedef koymuş olsa da sınırlı kurumsal kapasite, dağınık yatırım fırsatları ve politika ile finansman arasındaki uyumsuzluk uygulamayı yavaşlatıyor.',
      'BRIDGE yeni bir fon, kurum veya platform kurmaz; mevcut sistemin işleyişini güçlendirir. Hükümetler, uluslararası kuruluşlar, kalkınma bankaları, iklim fonları ve özel sektörle çalışır; NDC Ortaklığı, UNDP, İklimle Uyumlu Büyüme (CCG) ve 2050 Yol Haritaları Platformu gibi yapıların işini tekrar etmeden tamamlar.',
    ],
    goal: 'Başkanlık hedefi: NDC’lerin uygulanmasını hızlandırmak, yatırım yapılabilir proje portföyleri geliştirmek ve iklim hedefleri ile finansman arasındaki açığı daraltmak.',
    focus: [
      { title: 'Ülke odaklı, talebe dayalı destek', text: 'Desteği her ülkenin önceliklerine, kapasitesine ve kalkınma hedeflerine göre şekillendirmek.' },
      { title: 'Ulusal uygulama mimarisi', text: 'Veri, modelleme ve kurumsal koordinasyon kapasitesini güçlendirmek.' },
      { title: 'NDC ve NAP’lerin projeye dönüşmesi', text: 'Öncelikleri yatırıma hazır ve ölçeklenebilir proje portföylerine çevirmek.' },
      { title: 'Finanse edilebilir proje hatları', text: 'Ortak ölçüt ve hazırlık standartlarıyla finansmana erişimi hızlandırmak ve riski azaltmak.' },
      { title: 'Finansmanın harekete geçirilmesi', text: 'Kamu, özel ve çok taraflı kaynakları karma finansman dâhil bir araya getirmek.' },
    ],
    docs: [doc('Climate Implementation Bridge', 'climate-implementation-bridge')],
  },
  'genclik-ve-egitim': {
    why: ['10–24 yaş arasındaki 1,8 milyar genç, iklim etkilerini en uzun süre yaşayacak kuşak; ancak karar süreçlerine katılımları hâlâ sınırlı. COP31 iklim okuryazarlığını, kuşaklar arası bilgi paylaşımını ve gençlerin sürece katılımını güçlendirecek.'],
    goal: 'Başkanlık hedefi: iklim değişikliğini 2030’a kadar eğitim müfredatlarına entegre etmek ve 2035’e kadar toplum genelinde güçlü bir iklim bilinci oluşturmak.',
    focus: [
      { title: 'Müzakerelerde anlamlı katılım', text: 'Genç delegelere yapılandırılmış katılım kanalları ve karar mekanizmalarına doğrudan erişim.' },
      { title: 'İklim okuryazarlığı ve eğitim', text: 'Müfredata uyarlanabilir kaynaklar ve öğretmenler için kapasite programları.' },
      { title: 'Uluslararası gençlik iş birliği', text: 'Gençlik ağları ile kurumlar arasında bilgi paylaşımı ve ortak girişimler için kalıcı platformlar.' },
      { title: 'Yeşil iş gücü kapasitesi', text: 'Gençleri yeşil ekonominin ihtiyaç duyduğu becerilerle donatan eğitim ve mesleki gelişim.' },
      { title: 'Üst düzey gençlik diyaloğu', text: 'Genç liderleri karar vericilerle buluşturan kalıcı bir diyalog platformu.' },
    ],
    docs: [doc('Antalya High-Level Dialogue on Children, Youth and Climate Resilience', 'hld-children-youth')],
  },
  'yesil-sanayilesme': {
    why: ['Sanayi küresel emisyonların yaklaşık %25’inden sorumlu ve azaltılması zor sektörler en karmaşık dönüşüm yollarıyla karşı karşıya. Birçok gelişmekte olan ülke de yeşil sanayi temellerini baştan kurmak için desteğe ihtiyaç duyuyor. Gündem; çelik, çimento, kimyasallar, alüminyum ve gübre için çözümleri ölçeklendirmeyi, finans ve teknolojiye erişimi güçlendirmeyi hedefliyor.'],
    goal: 'Başkanlık hedefi: imalat sanayisinde geri dönüştürülmüş malzeme payını 2035’e kadar en az %15’e çıkarmak.',
    focus: [
      { title: 'Uluslararası iş birliği', text: 'Ülkeler, sanayi ve finans aktörleri arasında ortak standart, bilgi ve teknoloji transferi platformları.' },
      { title: 'Karbonsuzlaştırma merkezleri', text: 'Bölgesel kaynaklara dayalı, yatırıma hazırlığı güçlendiren ülke liderliğinde merkezler.' },
      { title: 'Pazar oluşumu ve talep', text: 'Kamu alımları ve yeşil ürün standartlarıyla düşük karbonlu ürünlere talep yaratmak.' },
      { title: 'Sıfıra yakın emisyon teknolojileri', text: 'Azaltılması zor sektörlerde pilot uygulamalardan ticari ölçeğe geçişi hızlandırmak.' },
      { title: 'Sürdürülebilir değer zincirleri', text: 'Hammaddeden nihai ürüne kadar yenilik, döngüsellik ve iş birliğini teşvik etmek.' },
    ],
    docs: [
      doc('Circularity Knowledge Sharing Network', 'circularity-knowledge-sharing-network'),
      doc('AI-Enabled Cleantech Initiative', 'ai-enabled-cleantech'),
      doc('Least Developed Countries – Green Industrialisation Facilitation Mechanism (LDC-GIF)', 'ldc-gif'),
      doc('Antalya Green Industrialisation Compact', 'green-industrialisation', COMPACT, 'compact-text'),
      doc('Antalya Artificial Intelligence Pledge', 'antalya-ai', PLEDGE, 'pledge-text'),
    ],
  },
  'temiz-enerji-donusumu': {
    why: ['Enerji geçişi şebekeyi, depolamayı, verimliliği, elektrifikasyonu ve kritik teknolojilere erişimi kapsar. Yaklaşık 730 milyon insan elektriğe erişemiyor; 2 milyar insan kirletici pişirme yöntemlerine bağımlı ve bu durum yılda 3,7 milyon erken ölüme yol açıyor.'],
    goal: 'Başkanlık hedefi: nihai enerji tüketiminde elektriğin payını 2035’e kadar %35’e çıkarmak.',
    focus: [
      { title: 'Temiz pişirme erişimi', text: 'Yüksek bütünlüklü finansman modelleriyle temiz pişirme teknolojilerini savunmasız topluluklara ulaştırmak.' },
      { title: 'Şebeke, depolama ve esneklik', text: 'Yenilenebilir enerjinin güvenilir entegrasyonu için altyapı ve depolama yatırımları.' },
      { title: 'Verimlilik ve sürdürülebilir soğutma', text: 'Artan soğutma talebini karşılarken emisyonu azaltmak ve enerji güvenliğini güçlendirmek.' },
      { title: 'Elektrifikasyon yolları', text: 'Ulaşım, sanayi ve binalarda elektrifikasyonu temiz arzla eşleştirmek; erişimi olmayanlara adil yollar sunmak.' },
      { title: 'Ulusal koşullara saygılı geçiş', text: 'Her ülkenin kalkınma düzeyini ve kaynaklarını gözeten, kimseyi geride bırakmayan dönüşüm.' },
    ],
    docs: [
      doc('COP31 Global Electrification Initiative', 'global-electrification'),
      doc('COP31 35-by-35 Global Electrification Pledge', '35-by-35-electrification', PLEDGE, 'pledge-text'),
      doc('COP31 Global Geothermal Ambition 2050', 'global-geothermal-ambition', PLEDGE, 'pledge-text'),
      { name: 'Global Green Freight Corridors Initiative', files: [{ label: NOTE, href: `${DOCS}global-green-freight-corridors-concept-note.pdf` }] },
    ],
  },
  'rio-sinerjisi': {
    why: ['Akdeniz, Afrika ve Pasifik gibi ön cephe bölgelerinde kuraklık, su kıtlığı, arazi bozulumu ve orman yangınları birbirini besliyor. Bu nedenle iklim, biyoçeşitlilik ve çölleşme birbirine bağlı sorunlar olarak birlikte ele alınmalı.'],
    focus: [
      { title: 'Yangın ve restorasyon pilotları', text: 'Orman yangını yönetimi ile ekosistem onarımını tek çerçevede buluşturan saha uygulamaları.' },
      { title: 'Karbon yutakları ve arazi yönetimi', text: 'Orman, mera ve sulak alanları korurken emisyon azaltımına ve toprak sağlığına katkı sağlamak.' },
      { title: 'Adaptasyonda biyoçeşitlilik', text: 'Doğa temelli çözümlerle ekosistem direncini güçlendirip toplulukların riskini azaltmak.' },
      { title: 'Sözleşmeler arası koordinasyon', text: 'Üç Rio Sözleşmesi için ortak uygulama ve raporlama modelleri geliştirmek.' },
      { title: 'Kopyalanabilir bölgesel modeller', text: 'Akdeniz’de denenen yaklaşımları Afrika ve Pasifik’e taşınabilir hâle getirmek.' },
    ],
    docs: [doc('Rio Synergies', 'rio-synergies')],
  },
  'saglik-sistemleri': {
    why: [
      'İklim değişikliği sıcağa bağlı hastalık ve ölümleri artırıyor, bulaşıcı hastalıkların örüntüsünü değiştiriyor ve sağlık altyapısına baskı yapıyor. Sağlık sistemlerinin şokları öngörebilen, soğurabilen ve hızla toparlanabilen bir yapıya kavuşması gerekiyor.',
      'COP31 veriye dayalı risk yönetişimi, dayanıklı altyapı yatırımları, çoklu tehlike erken uyarı sistemleri ve geleceğe hazır iş gücüyle kırılgan kesimler başta olmak üzere halk sağlığını korumayı hedefliyor.',
    ],
    focus: [
      { title: 'Dayanıklı, düşük karbonlu altyapı', text: 'Hastanelerde enerji verimliliği, sürdürülebilir tasarım ve afette hizmet sürekliliği.' },
      { title: 'Risk değerlendirmesi ve sürveyans', text: 'İklim risklerini ulusal sağlık planlamasına ve bütünleşik izleme sistemlerine katmak.' },
      { title: 'Erken uyarı ve müdahale', text: 'İklime duyarlı hastalıklar için çoklu tehlike temelli erken uyarı ve hızlı müdahale.' },
      { title: 'Yapay zekâ ve dijital sağlık', text: 'Tahminleme ve kanıta dayalı karar için dijital çözümler.' },
      { title: 'İklim yetkin sağlık iş gücü', text: 'Hedefli eğitim ve yeşil dönüşümle uyumlu istihdam.' },
      { title: 'Tek Sağlık ve koordinasyon', text: 'İnsan, hayvan ve çevre sağlığını sektörler arası koordinasyonla birlikte ele almak.' },
      { title: 'İş birliği ve sürdürülebilir finansman', text: 'Hakkaniyetli sağlık sistemleri için uluslararası iş birliği ve bilgi paylaşımı.' },
    ],
    docs: [{
      name: 'Antalya Initiative for Health Resilience (AIR)',
      files: [
        { label: NOTE, href: `${DOCS}air-health-resilience-concept-note.pdf` },
        { label: 'Konsept Notu Eki', href: `${DOCS}air-health-resilience-concept-note-annex.pdf` },
        { label: LETTER, href: `${DOCS}air-health-resilience-invitation-letter.pdf` },
      ],
    }],
  },
}
