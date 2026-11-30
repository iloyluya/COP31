import type { GroupId, T } from './types'

export interface NavLink { label: T, to: string }
export interface NavGroup { id: GroupId, label: T, hint: T, links: NavLink[] }

/** Tüm kategoriler korunur; gruplar kurum yapısına göre değil, kullanıcının işine göre sıralanır. */
export const NAV: NavGroup[] = [
  {
    id: 'visit',
    label: { tr: 'Katılım', en: 'Attend' },
    hint: { tr: 'Gelmeden önce ve alanda ihtiyacınız olanlar', en: 'What you need before and during your visit' },
    links: [
      { label: { tr: 'Ziyaretçi Rehberi', en: 'Visitor Guide' }, to: 'ziyaretci-rehberi' },
      { label: { tr: 'Yeşil Bölge Ziyaretçi Kaydı', en: 'Green Zone Registration' }, to: 'ziyaret-kaydi' },
      { label: { tr: 'Akreditasyon', en: 'Accreditation' }, to: 'cop31-akreditasyon' },
      { label: { tr: 'Vize ve Giriş', en: 'Visa and Entry' }, to: 'vize-ve-giris' },
      { label: { tr: 'Seyahatinizi Planlayın', en: 'Plan Your Travel' }, to: 'seyahat-planla' },
      { label: { tr: 'Uçak Bileti', en: 'Flights' }, to: 'ucak-bileti' },
      { label: { tr: 'Konaklama', en: 'Accommodation' }, to: 'konaklama' },
      { label: { tr: 'Ulaşım ve Dijital Haritalar', en: 'Transport and Digital Maps' }, to: 'ulasim' },
      { label: { tr: 'Lojistik', en: 'Logistics' }, to: 'lojistik' },
      { label: { tr: 'Tercümanlık', en: 'Interpretation' }, to: 'tercumanlik' },
      { label: { tr: 'Catering', en: 'Catering' }, to: 'catering' },
      { label: { tr: 'Erişilebilirlik', en: 'Accessibility' }, to: 'erisilebilirlik' },
      { label: { tr: 'Sıkça Sorulan Sorular', en: 'FAQ' }, to: 'sss' },
    ],
  },
  {
    id: 'program',
    label: { tr: 'Program', en: 'Programme' },
    hint: { tr: 'Günler, oturumlar ve mekânlar', en: 'Days, sessions and venues' },
    links: [
      { label: { tr: 'Konferans Genel Bakışı', en: 'Conference Overview' }, to: 'cop31-konferans-programi' },
      { label: { tr: 'Tematik Günler', en: 'Thematic Days' }, to: 'tematik-gunler' },
      { label: { tr: 'Yeşil Bölge Programı', en: 'Green Zone Programme' }, to: 'program-takvimi' },
      { label: { tr: 'Mavi Bölge Programı', en: 'Blue Zone Programme' }, to: 'mavi-alan-programi' },
      { label: { tr: 'Liderler Zirvesi', en: 'Leaders Summit' }, to: 'cop31-liderler-zirvesi' },
      { label: { tr: 'Üst Düzey Segment', en: 'High-Level Segment' }, to: 'ust-duzey-segment' },
      { label: { tr: 'Gençlik ve İş Dünyası Forumları', en: 'Youth and Business Forums' }, to: 'genclik-is-forumlari' },
      { label: { tr: 'Yeşil Bölge', en: 'Green Zone' }, to: 'yesil-bolge' },
      { label: { tr: 'Mavi Bölge', en: 'Blue Zone' }, to: 'mavi-bolge' },
      { label: { tr: 'COP31 Alanı ve Harita', en: 'Venue and Map' }, to: 'antalya-cop31-alani-etkinlik-alani-haritasi' },
      { label: { tr: 'Salonlar', en: 'Halls' }, to: 'salonlar' },
      { label: { tr: 'Geri Sayım', en: 'Countdown' }, to: 'geri-sayim' },
    ],
  },
  {
    id: 'vision',
    label: { tr: 'Vizyon', en: 'Vision' },
    hint: { tr: 'COP31 neyi hedefliyor?', en: 'What COP31 aims to achieve' },
    links: [
      { label: { tr: 'COP31 Vizyonu', en: 'COP31 Vision' }, to: 'cop31-vizyonu' },
      { label: { tr: 'Aksiyon Ajandası', en: 'Action Agenda' }, to: 'cop31-aksiyon-ajandasi' },
      { label: { tr: 'Mavi İklim İttifakı', en: 'Blue Climate Alliance' }, to: 'mavi-iklim-ittifaki' },
      { label: { tr: "Türkiye'nin İklim Hikâyesi", en: "Türkiye's Climate Story" }, to: 'turkiye-iklim-hikayesi' },
      { label: { tr: 'İklim İşbirliği', en: 'Climate Cooperation' }, to: 'iklim-isbirligi' },
      { label: { tr: 'Sürdürülebilirlik', en: 'Sustainability' }, to: 'surdurulebilirlik-politikasi' },
      { label: { tr: 'Caretta ile Tanışın', en: 'Meet Caretta' }, to: 'caretta' },
    ],
  },
  {
    id: 'presidency',
    label: { tr: 'Başkanlık', en: 'Presidency' },
    hint: { tr: 'Kim yönetiyor, neler söyleniyor?', en: 'Who leads, and what has been said' },
    links: [
      { label: { tr: 'COP Nedir?', en: 'What is COP?' }, to: 'cop-nedir' },
      { label: { tr: 'Liderlik', en: 'Leadership' }, to: 'liderlik' },
      { label: { tr: 'Danışma Kurulları', en: 'Advisory Boards' }, to: 'danisma-kurullari' },
      { label: { tr: 'Başkanlık Öncelikleri', en: 'Presidency Priorities' }, to: 'baskanlik-oncelikleri' },
      { label: { tr: 'Başkanlıktan Mektuplar', en: 'Letters from the Presidency' }, to: 'mektuplar' },
      { label: { tr: 'Konuşmalar', en: 'Speeches' }, to: 'konusmalar' },
    ],
  },
  {
    id: 'partners',
    label: { tr: 'Paydaşlar', en: 'Stakeholders' },
    hint: { tr: 'Destekçiler ve başvurular', en: 'Supporters and applications' },
    links: [
      { label: { tr: 'Sponsorluk', en: 'Sponsorship' }, to: 'partnerler/sponsorluk' },
      { label: { tr: 'İklim Destekçileri', en: 'Climate Supporters' }, to: 'partnerler/iklim-destekcileri' },
      { label: { tr: 'Ortaklıklar', en: 'Partnerships' }, to: 'partnerler/ortakliklar' },
      { label: { tr: 'Girişimler', en: 'Start-ups' }, to: 'partnerler/girisimler' },
      { label: { tr: 'Ortaklık Başvurusu', en: 'Partnership Application' }, to: 'ortaklik-basvurusu' },
      { label: { tr: 'Yeşil Bölge Başvurusu', en: 'Green Zone Application' }, to: 'yesil-alan-basvurusu' },
      { label: { tr: 'Startup Zone Başvurusu', en: 'Startup Zone Application' }, to: 'startup-basvurusu' },
    ],
  },
  {
    id: 'media',
    label: { tr: 'Medya', en: 'Media' },
    hint: { tr: 'Haberler ve basın kaynakları', en: 'News and press resources' },
    links: [
      { label: { tr: 'Haberler ve Duyurular', en: 'News and Announcements' }, to: 'haberler' },
      { label: { tr: 'Basın Bültenleri', en: 'Press Releases' }, to: 'basin-bultenleri' },
      { label: { tr: 'Medya Akreditasyonu', en: 'Media Accreditation' }, to: 'medya-akreditasyonu' },
      { label: { tr: 'Medya Hizmetleri', en: 'Media Services' }, to: 'medya-hizmetleri' },
      { label: { tr: 'Radyo Spektrum Portalı', en: 'Radio Spectrum Portal' }, to: 'radyo-spektrum' },
      { label: { tr: 'Medya Kütüphanesi', en: 'Media Library' }, to: 'medya-kutuphanesi' },
      { label: { tr: 'Kurumsal Kimlik', en: 'Brand Identity' }, to: 'kurumsal-kimlik' },
      { label: { tr: 'COP31 Blog', en: 'COP31 Blog' }, to: 'blog' },
      { label: { tr: 'İletişim', en: 'Contact' }, to: 'iletisim' },
    ],
  },
]

export const LEGAL_LINKS: NavLink[] = [
  { label: { tr: 'Gizlilik', en: 'Privacy' }, to: 'gizlilik-politikasi' },
  { label: { tr: 'Çerez Politikası', en: 'Cookie Policy' }, to: 'cerez-politikasi' },
  { label: { tr: 'Kullanım Koşulları', en: 'Terms of Use' }, to: 'kullanim-kosullari' },
]
