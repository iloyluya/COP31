import type { T } from './types'

export const OFFICIAL = 'https://cop31.tr'
export const OPENS_AT = '2026-11-09T09:00:00+03:00'
export const FIRST_DAY = '2026-11-09'
export const LAST_DAY = '2026-11-20'

export interface ThematicDay {
  date: string
  n: number
  title: T
  topics: T[]
  leaders?: boolean
  /** Bu gün Yeşil Bölge ziyaretçilere kapalı. */
  greenClosed?: boolean
  /** Yeşil Bölge programı Mavi Bölge'den ayrıldığında. */
  green?: { title: T, topics: T[] }
}

export const DAYS: ThematicDay[] = [
  { date: '2026-11-09', n: 1, title: { tr: 'Gıda, Tarım ve Sağlık', en: 'Food, Agriculture and Health' }, topics: ['Tarım ve Gıda Güvenliği', 'Sulama ve Su Verimliliği', 'Gıda Sistemleri', 'İklim Değişikliği ve Sağlık'] },
  { date: '2026-11-10', n: 2, title: { tr: 'Enerji ve Ulaştırma', en: 'Energy and Transport' }, topics: ['Enerji Arz Güvenliği', 'Elektrifikasyon', 'Şebeke Altyapısı', 'Enerji Çeşitlendirmesi ve Verimliliği', 'Sürdürülebilir Ulaşım'] },
  { date: '2026-11-11', n: 3, leaders: true, greenClosed: true, title: { tr: 'Sıfır Atık', en: 'Zero Waste' }, topics: ['Sıfır Atık', 'Kaynak Verimliliği', 'Metan', 'Döngüsel Ekonomi'] },
  { date: '2026-11-12', n: 4, leaders: true, greenClosed: true, title: { tr: 'Dayanıklı Şehirler ve Yapılı Çevre', en: 'Resilient Cities and the Built Environment' }, topics: ['İklim Dostu Binalar', 'Yerleşimler ve Kentsel Dayanıklılık', 'Afet Riski Yönetimi', 'Yerel Yönetimler', 'Akıllı Şehirler', 'Doğa Temelli Çözümler', 'Akıllı Hareketlilik', 'Yapılı Çevre ve Altyapı', 'Sürdürülebilir Atık Sistemleri'] },
  { date: '2026-11-13', n: 5, title: { tr: 'Finans ve Ticaret', en: 'Finance and Trade' }, topics: ['Yeşil Dönüşüm', 'İklim Temelli Yatırım', 'Yeşil Finansman', 'Değer Zincirleri', 'Karbon Piyasaları'] },
  { date: '2026-11-14', n: 6, title: { tr: 'Çocuklar, Gençlik, Eğitim ve Beceriler', en: 'Children, Youth, Education and Skills' }, topics: ['İklim Okuryazarlığı ve Eğitim', 'Yeşil Beceriler ve İş Gücü', 'Akademi', 'Müfredat Geliştirme', 'Yaşam Boyu Öğrenme'] },
  { date: '2026-11-15', n: 7, title: { tr: "Antalya'da Bir Nefes", en: 'A Breath in Antalya' }, topics: ['Sosyal ve Kültürel Programlar'], green: { title: { tr: 'Hub Odaklı Tematik Gün', en: 'Hub-Focused Thematic Day' }, topics: ['Her hub kendi ana temasıyla', '13.00–17.30', 'Sahne başına 4 oturum'] } },
  { date: '2026-11-16', n: 8, title: { tr: 'Bilim, Sanayi ve Teknoloji', en: 'Science, Industry and Technology' }, topics: ['Bilim', 'Yeşil Sanayileşme', 'Teknoloji ve İnovasyon', "KOBİ'ler", 'Dijitalleşme', 'Yapay Zekâ', 'Düşük Karbonlu Üretim'] },
  { date: '2026-11-17', n: 9, title: { tr: 'Okyanus, Denizler, Doğa ve Arazi Kullanımı: Rio Sinerjisi', en: 'Ocean, Seas, Nature and Land Use: Rio Synergy' }, topics: ['Okyanus ve Deniz Ekosistemleri', 'İç Su Ekosistemleri', 'Kıyı Dayanıklılığı', 'Mavi Ekonomi', 'Biyoçeşitlilik ve Ekosistem Hizmetleri', 'Orman ve Ekosistem Restorasyonu'] },
  { date: '2026-11-18', n: 10, title: { tr: 'İnsani ve Sosyal Kalkınma', en: 'Human and Social Development' }, topics: ['Turizm', 'Kültürel Miras', 'İstihdam ve Geçim Kaynakları', 'Geleneksel ve Yerel Bilgi', 'Kırılgan Gruplar', 'Engelli Grupları', 'Kadınların Güçlenmesi', 'Adil Geçiş'] },
  { date: '2026-11-19', n: 11, title: { tr: 'İmece: Uygulamanın Güçlendirilmesi', en: 'Imece: Strengthening Implementation' }, topics: ['Kurumsal ve Teknik Kapasite Geliştirme', 'Yatırıma Hazır Projeler', 'Finansmana Erişim'] },
  { date: '2026-11-20', n: 12, title: { tr: 'Nihai Müzakereler', en: 'Final Negotiations' }, topics: ['Müzakerelerin kapanışı'], green: { title: { tr: 'Finansman ve Teşvikler Günü', en: 'Finance and Incentives Day' }, topics: ['Connect To Funds', 'Ulusal ve uluslararası fonlar ve teşvikler', '10.00–17.00'] } },
]

export interface Theme { slug: string, title: T, text: T, focus: string[] }

export const THEMES: Theme[] = [
  { slug: 'sifir-atik', title: { tr: 'Sıfır Atık', en: 'Zero Waste' }, text: { tr: 'Döngüsel ekonomi çözümleriyle atık yönetiminin iklim potansiyelini büyütmek.', en: 'Scaling the climate potential of waste management through circular solutions.' }, focus: ['Atık oluşumunun önlenmesi', 'Metan azaltımı', 'Döngüsel ekonomi', 'Depozito iade sistemi'] },
  { slug: 'okyanuslar-ve-denizler', title: { tr: 'Okyanuslar ve Denizler', en: 'Oceans and Seas' }, text: { tr: 'Deniz ekosistemlerini korumak, mavi karbonu iklim dayanıklılığına katmak.', en: 'Protecting marine ecosystems and putting blue carbon to work for resilience.' }, focus: ['Mavi karbon', 'Deniz biyoçeşitliliği', 'Kıyı dayanıklılığı', 'Deniz kirliliği'] },
  { slug: 'gida-guvenligi', title: { tr: 'Gıda Güvenliği', en: 'Food Security' }, text: { tr: 'Sürdürülebilir ve dayanıklı gıda sistemlerine küresel geçişi hızlandırmak.', en: 'Accelerating the global shift to sustainable, resilient food systems.' }, focus: ['Tarım ve gıda güvenliği', 'Sulama ve su verimliliği', 'Gıda sistemleri'] },
  { slug: 'iklim-direncli-sehirler', title: { tr: 'İklim Dirençli Şehirler', en: 'Climate-Resilient Cities' }, text: { tr: 'Herkes için yaşanabilir, iklim risklerine dayanıklı kentler.', en: 'Liveable cities for everyone, resilient to climate risk.' }, focus: ['İklim dostu binalar', 'Afet riski yönetimi', 'Yerel yönetimler', 'Doğa temelli çözümler'] },
  { slug: 'iklim-uygulama-koprusu', title: { tr: 'İklim Uygulama Köprüsü (BRIDGE)', en: 'Climate Implementation Bridge (BRIDGE)' }, text: { tr: 'Taahhütleri öncelik, yatırım ve uygulama arasında kurulan köprüyle hayata geçirmek.', en: 'Turning commitments into delivery by linking priorities, investment and implementation.' }, focus: ['Ulusal katkı beyanlarının uygulanması', 'Yatırıma hazır proje portföyleri', 'İlk beş pilot ülke'] },
  { slug: 'genclik-ve-egitim', title: { tr: 'Gençlik ve Eğitim', en: 'Youth and Education' }, text: { tr: 'Gençleri iklim risklerinin mirasçısı değil, çözümlerin mimarı olarak konumlamak.', en: 'Positioning young people as architects of solutions, not heirs of risk.' }, focus: ['İklim okuryazarlığı', 'Yeşil beceriler', 'Müfredat geliştirme'] },
  { slug: 'yesil-sanayilesme', title: { tr: 'Yeşil Sanayileşme', en: 'Green Industrialisation' }, text: { tr: 'Kalkınma, rekabet ve adil dönüşümü destekleyen düşük karbonlu sanayi yolları.', en: 'Low-carbon industrial pathways that support development, competitiveness and a just transition.' }, focus: ['Döngüsel malzeme kullanımı', 'Düşük karbonlu üretim', 'KOBİ dönüşümü'] },
  { slug: 'temiz-enerji-donusumu', title: { tr: 'Temiz Enerji Dönüşümü', en: 'Clean Energy Transition' }, text: { tr: 'Herkes için temiz, güvenli ve erişilebilir enerjiye geçişi hızlandırmak.', en: 'Speeding the move to clean, secure and affordable energy for all.' }, focus: ['2035\'e kadar %35 elektrifikasyon', 'Şebeke altyapısı', 'Enerji verimliliği'] },
  { slug: 'rio-sinerjisi', title: { tr: 'Rio Sinerjisi', en: 'Rio Synergy' }, text: { tr: 'İklim, biyoçeşitlilik ve çölleşme gündemlerini bütünleşik çözümlerde buluşturmak.', en: 'Bringing climate, biodiversity and desertification together in integrated solutions.' }, focus: ['Biyoçeşitlilik', 'Arazi kullanımı', 'Ekosistem restorasyonu'] },
  { slug: 'saglik-sistemleri', title: { tr: 'Dinamik ve Dayanıklı Sağlık Sistemleri', en: 'Dynamic and Resilient Health Systems' }, text: { tr: 'İklime dayanıklı, düşük karbonlu ve hakkaniyetli sağlık sistemleri kurmak.', en: 'Building climate-resilient, low-carbon and equitable health systems.' }, focus: ['İklim ve sağlık', 'Dayanıklı sağlık altyapısı'] },
]

export const TARGETS: { value: string, title: T, text: T }[] = [
  { value: '%35', title: { tr: 'Elektrifikasyon', en: 'Electrification' }, text: { tr: "2035'e kadar küresel elektrifikasyon oranını %35'e çıkarmak", en: 'Raise global electrification to 35% by 2035' } },
  { value: '½', title: { tr: 'Sıfır Atık ve Metan', en: 'Zero Waste and Methane' }, text: { tr: "Atık üretimindeki artışı 2035'e kadar yarıya indirmek", en: 'Halve the growth in waste generation by 2035' } },
  { value: '%25', title: { tr: 'Dirençli Şehirler ve Binalar', en: 'Resilient Cities and Buildings' }, text: { tr: "Binalarda enerji kullanım yoğunluğunu 2035'e kadar en az %25 azaltmak", en: 'Cut building energy-use intensity by at least 25% by 2035' } },
  { value: '%15', title: { tr: 'Yeşil Sanayileşme', en: 'Green Industrialisation' }, text: { tr: "Üretimde döngüsel malzeme oranını 2035'e kadar en az %15'e çıkarmak", en: 'Raise circular material use in manufacturing to at least 15% by 2035' } },
  { value: 'Herkes', title: { tr: 'Her Alanda Farkındalık', en: 'Awareness Everywhere' }, text: { tr: "İklim dirençli tarım ve iklim eğitimlerini 2035'e kadar toplumun her kesimine ulaştırmak", en: 'Bring climate-resilient farming and climate education to all of society by 2035' } },
  { value: 'Köprü', title: { tr: 'İklim Uygulama Köprüsü', en: 'Implementation Bridge' }, text: { tr: "Ulusal katkıları hızlandıran mekanizmayı 2035'e kadar yaygınlaştırmak", en: 'Expand the mechanism that speeds national contributions by 2035' } },
]

export const SOCIALS = [
  { label: 'X', href: 'https://x.com/turkiyecop31' },
  { label: 'Instagram', href: 'https://www.instagram.com/turkiyecop31' },
  { label: 'Facebook', href: 'https://www.facebook.com/turkiyecop31' },
  { label: 'TikTok', href: 'https://www.tiktok.com/@turkiyecop31' },
  { label: 'N Sosyal', href: 'https://nsosyal.com/turkiyecop31' },
  { label: 'LinkedIn', href: 'https://www.linkedin.com/company/cop31turkiye/' },
  { label: 'YouTube', href: 'https://www.youtube.com/@Turkiyecop31' },
]

export const ECOSYSTEM = [
  { label: { tr: 'Ortak Olun', en: 'Become a Partner' }, href: 'https://partnership.cop31.center/' },
  { label: { tr: 'Gönüllülük Programı', en: 'Volunteer Programme' }, href: 'https://www.cop31volunteers.com' },
  { label: { tr: 'COP-Science', en: 'COP-Science' }, href: 'https://academy.cop31.center/' },
  { label: { tr: 'Impact Atlas', en: 'Impact Atlas' }, href: 'https://cop31impactatlas.org/' },
  { label: { tr: 'Pre-COP Pasifik', en: 'Pre-COP Pacific' }, href: 'https://www.cop31-pacific.com/' },
  { label: { tr: 'Antalya hava durumu (MGM)', en: 'Antalya weather (MGM)' }, href: 'https://cop31.mgm.gov.tr' },
]

export const OFFICIAL_LINKS = [
  { label: 'UNFCCC', href: 'https://unfccc.int/' },
  { label: { tr: 'Paris Anlaşması', en: 'Paris Agreement' }, href: 'https://unfccc.int/process-and-meetings/the-paris-agreement' },
  { label: { tr: 'Çevre, Şehircilik ve İklim Değişikliği Bakanlığı', en: 'Ministry of Environment, Urbanisation and Climate Change' }, href: 'https://www.csb.gov.tr/' },
  { label: { tr: 'T.C. Cumhurbaşkanlığı', en: 'Presidency of the Republic of Türkiye' }, href: 'https://www.tccb.gov.tr/' },
]

export const APP_LINKS = {
  ios: 'https://apps.apple.com/tr/app/cop31/id6789030250',
  android: 'https://play.google.com/store/apps/details?id=tr.gov.csb.cop31',
}
