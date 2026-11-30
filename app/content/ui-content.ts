import type { T } from './types'

/** Ana sayfa ve Caretta gibi özel sayfaların metinleri; çeviri testi bunları da tarar. */

export const HOME_TASKS: Record<'visitor' | 'delegate' | 'media' | 'partner', { title: T, to: string }[]> = {
  visitor: [
    { title: { tr: 'Yeşil Bölge Ziyaretçi Kaydı', en: 'Register for the Green Zone' }, to: 'ziyaret-kaydi' },
    { title: { tr: 'Oturumları keşfet', en: 'Browse sessions' }, to: 'program-takvimi' },
    { title: { tr: 'Alana ulaşım', en: 'Getting to the venue' }, to: 'ulasim' },
    { title: { tr: 'Alan haritası', en: 'Venue map' }, to: 'antalya-cop31-alani-etkinlik-alani-haritasi' },
  ],
  delegate: [
    { title: { tr: 'Akreditasyon', en: 'Accreditation' }, to: 'cop31-akreditasyon' },
    { title: { tr: 'COP31 Vizesi', en: 'COP31 Visa' }, to: 'vize-ve-giris' },
    { title: { tr: 'Uçak ve konaklama', en: 'Flights and hotels' }, to: 'konaklama' },
    { title: { tr: 'Mavi Bölge', en: 'Blue Zone' }, to: 'mavi-bolge' },
  ],
  media: [
    { title: { tr: 'Medya akreditasyonu', en: 'Media accreditation' }, to: 'medya-akreditasyonu' },
    { title: { tr: 'Çekim izni ve gümrük', en: 'Filming permits and customs' }, to: 'medya-hizmetleri' },
    { title: { tr: 'Basın bültenleri', en: 'Press releases' }, to: 'basin-bultenleri' },
    { title: { tr: 'Radyo spektrum', en: 'Radio spectrum' }, to: 'radyo-spektrum' },
  ],
  partner: [
    { title: { tr: 'Ortaklık başvurusu', en: 'Partnership application' }, to: 'ortaklik-basvurusu' },
    { title: { tr: 'Startup Zone', en: 'Startup Zone' }, to: 'startup-basvurusu' },
    { title: { tr: 'Lojistik ve gönderi', en: 'Logistics and shipping' }, to: 'lojistik' },
    { title: { tr: 'Catering ve tercümanlık', en: 'Catering and interpretation' }, to: 'catering' },
  ],
}

export const HOME_FAQS: { q: T, a: T }[] = [
  { q: { tr: 'COP31 nedir?', en: 'What is COP31?' }, a: { tr: "UNFCCC'nin 31. Taraflar Konferansı. 9–20 Kasım 2026'da Antalya'da, Türkiye'nin ev sahipliğinde yapılıyor.", en: 'The 31st Conference of the Parties to the UNFCCC, held in Antalya on 9–20 November 2026 and hosted by Türkiye.' } },
  { q: { tr: 'Kimler katılabilir?', en: 'Who can attend?' }, a: { tr: 'Akredite delegasyonlar, gözlemciler, medya ve sivil toplum ortakları. Halk, kayıt olarak Yeşil Bölge’yi ziyaret edebilir.', en: 'Accredited delegations, observers, media and civil-society partners. The public can register to visit the Green Zone.' } },
  { q: { tr: 'Mavi ve Yeşil Bölge farkı nedir?', en: 'What separates the Blue and Green Zones?' }, a: { tr: 'Mavi Bölge akredite katılımcılara açık müzakere alanıdır. Yeşil Bölge kayıtla herkese açık sergi ve etkinlik alanıdır.', en: 'The Blue Zone is the negotiating area for accredited participants. The Green Zone is a public exhibition and events area with registration.' } },
  { q: { tr: 'Yeşil Bölge her gün açık mı?', en: 'Is the Green Zone open every day?' }, a: { tr: "Hayır. 11 ve 12 Kasım'da Liderler Zirvesi nedeniyle ziyaretçilere kapalıdır.", en: 'No. It is closed to visitors on 11 and 12 November because of the Leaders Summit.' } },
]

export interface CarettaTopic { label: T, keys: string[], answer: T, to?: string }

export const CARETTA_TOPICS: CarettaTopic[] = [
  { label: { tr: 'Deniz gündemi', en: 'Ocean agenda' }, keys: ['deniz', 'okyanus', 'ocean', 'sea', 'mavi karbon', 'ittifak', 'océan', 'mer', 'mar', 'océano', 'океан', 'море', '海', '洋', 'بحر', 'محيط'], to: 'mavi-iklim-ittifaki', answer: { tr: 'Okyanuslar karbon emisyonlarının yaklaşık dörtte birini emer. Mavi İklim İttifakı, deniz ekosistemlerini iklim politikasının merkezine taşımayı hedefler. 17 Kasım da okyanus ve denizlere ayrıldı.', en: 'Oceans absorb about a quarter of carbon emissions. The Blue Climate Alliance puts marine ecosystems at the heart of climate policy, and 17 November is dedicated to oceans and seas.' } },
  { label: { tr: 'Bölgeler', en: 'Zones' }, keys: ['bölge', 'bolge', 'mavi', 'yeşil', 'yesil', 'zone', 'blue', 'green', 'zona', 'зона', '区', 'منطقة'], to: 'yesil-bolge', answer: { tr: 'Mavi Bölge akredite katılımcılara açık müzakere alanıdır. Yeşil Bölge kayıtla herkese açıktır; 11 ve 12 Kasım’da ziyaretçilere kapalıdır.', en: 'The Blue Zone is the negotiating area for accredited participants. The Green Zone is open to all with registration, except on 11 and 12 November.' } },
  { label: { tr: 'Tarihler', en: 'Dates' }, keys: ['tarih', 'ne zaman', 'gün', 'gun', 'date', 'when', 'kasım', 'kasim', 'quand', 'cuándo', 'fecha', 'когда', 'дата', '时间', '日期', 'متى', 'تاريخ'], to: 'tematik-gunler', answer: { tr: 'COP31, 9–20 Kasım 2026’da Antalya’da. Liderler Zirvesi 11–12 Kasım’da yapılır ve her günün ayrı bir teması vardır.', en: 'COP31 runs on 9–20 November 2026 in Antalya. The Leaders Summit is on 11–12 November, and each day has its own theme.' } },
  { label: { tr: 'Ulaşım', en: 'Transport' }, keys: ['ulaşım', 'ulasim', 'servis', 'havalimanı', 'havalimani', 'transport', 'airport', 'shuttle', 'aéroport', 'aeropuerto', 'транспорт', 'аэропорт', '交通', '机场', 'مطار', 'نقل'], to: 'ulasim', answer: { tr: 'Alan, havalimanına yaklaşık 20–30 dakika uzaklıkta. Resmî servisler havalimanı, resmî oteller ve şehir merkezini alana bağlar.', en: 'The venue is about 20–30 minutes from the airport. Official shuttles link the airport, official hotels and the city centre to the venue.' } },
  { label: { tr: 'Sıfır atık', en: 'Zero waste' }, keys: ['atık', 'atik', 'sıfır', 'sifir', 'waste', 'plastik', 'déchet', 'residuo', 'отход', '废', 'نفايات'], to: 'cop31-aksiyon-ajandasi/sifir-atik', answer: { tr: 'Denizlere ulaşan çöpü azaltmanın yolu atığı kaynağında önlemekten geçer. Hedef, 2035’e kadar atık artışını yarıya indirmek.', en: 'Keeping litter out of the sea starts with preventing waste at source. The goal is to halve the growth in waste by 2035.' } },
]

export const CARETTA_DEPTHS: { m: T, title: T, text: T }[] = [
  { m: '0 m', title: { tr: 'Kıyı', en: 'The shore' }, text: { tr: 'Antalya’nın sıcak kumlarında dünyaya gelen bir deniz kaplumbağasıyım: Caretta caretta. Atalarım 100 milyon yıldır bu kıyılara yumurta bırakıyor.', en: 'I am a sea turtle born on the warm sands of Antalya: Caretta caretta. My ancestors have been laying eggs on these shores for 100 million years.' } },
  { m: '20 m', title: { tr: 'Okyanus ve Denizler', en: 'Oceans and Seas' }, text: { tr: 'Sular ısınıyor, seviyeler yükseliyor, plastikler yolumu kesiyor. Okyanuslar COP31’in on önceliğinden biri, çünkü onlar olmadan iklim istikrarı olmaz.', en: 'The water is warming, levels are rising and plastic blocks my way. Oceans are one of the ten COP31 priorities, because there is no climate stability without them.' } },
  { m: '200 m', title: { tr: 'Okyanus Kâşifleri', en: 'Ocean Explorers' }, text: { tr: 'COP31’in Çocuk ve Gençlik alanında “Okyanus Kâşifleri” ile deniz kaplumbağalarının dünyasını keşfediyoruz. Geleceği birlikte yazacağız.', en: 'In the COP31 Children and Youth area, “Ocean Explorers” discovers the world of sea turtles. We will write the future together.' } },
  { m: { tr: 'Derin', en: 'Deep' }, title: { tr: 'Ortak gelecek', en: 'A shared future' }, text: { tr: 'Kirliliği azaltmak ve deniz biyoçeşitliliğini korumak, kıyı toplumlarının ve gıda güvenliğinin de güvencesidir.', en: 'Reducing pollution and protecting marine biodiversity also safeguards coastal communities and food security.' } },
]

export const CARETTA_AGENDA: T = { tr: 'Savunduğum gündem', en: 'The agenda I stand for' }
export const CARETTA_CLOSING: T = { tr: 'Okyanuslar olmadan iklim istikrarı olmaz. COP31 Antalya’da, benim kıyılarımda buluşalım.', en: 'There is no climate stability without oceans. Let’s meet at COP31 Antalya, on my shores.' }

export const VENUE_LEGEND: { k: string, cls: string, label: T }[] = [
  { k: 'A', cls: 'blue', label: { tr: 'Mavi Bölge girişi', en: 'Blue Zone entrance' } },
  { k: 'B', cls: 'green', label: { tr: 'Yeşil Bölge girişi ve transfer noktaları', en: 'Green Zone entrance and transfer points' } },
  { k: 'C', cls: 'plain', label: { tr: 'Otobüs park alanı', en: 'Bus parking' } },
  { k: 'D', cls: 'plain', label: { tr: 'Otopark alanı', en: 'Car parking' } },
]

export const TARGET_WORDS: Record<string, T> = {
  Herkes: { tr: 'Herkes', en: 'All' },
  Köprü: { tr: 'Köprü', en: 'Bridge' },
}
