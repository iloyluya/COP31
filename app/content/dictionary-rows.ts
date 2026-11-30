import { BODY_VISIT } from './body-visit'
import { BODY_FAQ } from './body-faq'
import { BODY_ZONES } from './body-zones'
import { BODY_REST } from './body-rest'

/**
 * Türkçe kaynak metinden diğer dillere sözlük. Sözlükte olmayan metin için sıra:
 * varsa içeriğin İngilizcesi, yoksa Türkçe özgün metin.
 */
export type ExtraLocale = 'fr' | 'es' | 'ru' | 'zh' | 'ar'
type Row = [source: string, fr: string, es: string, ru: string, zh: string, ar: string]

const ROWS: Row[] = [
  // Menü grupları
  ['Katılım', 'Participer', 'Asistir', 'Участие', '参会', 'المشاركة'],
  ['Program', 'Programme', 'Programa', 'Программа', '议程', 'البرنامج'],
  ['Vizyon', 'Vision', 'Visión', 'Видение', '愿景', 'الرؤية'],
  ['Başkanlık', 'Présidence', 'Presidencia', 'Председательство', '主席团', 'الرئاسة'],
  ['Paydaşlar', 'Partenaires', 'Socios', 'Партнёры', '利益相关方', 'الشركاء'],
  ['Medya', 'Médias', 'Medios', 'СМИ', '媒体', 'الإعلام'],
  ['Gelmeden önce ve alanda ihtiyacınız olanlar', 'Tout ce qu’il vous faut avant et pendant votre visite', 'Lo que necesita antes y durante su visita', 'Всё необходимое до приезда и на месте', '行前与现场所需信息', 'ما تحتاجه قبل الزيارة وأثناءها'],
  ['Günler, oturumlar ve mekânlar', 'Journées, sessions et lieux', 'Días, sesiones y espacios', 'Дни, сессии и площадки', '日程、会议与场地', 'الأيام والجلسات والأماكن'],
  ['COP31 neyi hedefliyor?', 'Quels sont les objectifs de la COP31 ?', '¿Qué busca la COP31?', 'Каковы цели COP31?', 'COP31的目标是什么？', 'ما الذي يهدف إليه COP31؟'],
  ['Kim yönetiyor, neler söyleniyor?', 'Qui dirige et ce qui a été dit', 'Quién lidera y qué se ha dicho', 'Кто руководит и что было сказано', '谁在领导，说了什么', 'من يقود وماذا قيل'],
  ['Destekçiler ve başvurular', 'Soutiens et candidatures', 'Colaboradores y solicitudes', 'Партнёры и заявки', '支持方与申请', 'الداعمون والطلبات'],
  ['Haberler ve basın kaynakları', 'Actualités et ressources presse', 'Noticias y recursos de prensa', 'Новости и материалы для прессы', '新闻与媒体资源', 'الأخبار والموارد الصحفية'],

  // Katılım
  ['Ziyaretçi Rehberi', 'Guide du visiteur', 'Guía del visitante', 'Путеводитель для посетителей', '参观指南', 'دليل الزائر'],
  ['Yeşil Bölge Ziyaretçi Kaydı', 'Inscription à la zone verte', 'Registro en la Zona Verde', 'Регистрация в зелёной зоне', '绿区访客注册', 'التسجيل في المنطقة الخضراء'],
  ['Akreditasyon', 'Accréditation', 'Acreditación', 'Аккредитация', '资格认证', 'الاعتماد'],
  ['Vize ve Giriş', 'Visa et entrée', 'Visado y entrada', 'Виза и въезд', '签证与入境', 'التأشيرة والدخول'],
  ['Seyahatinizi Planlayın', 'Préparer votre voyage', 'Planifique su viaje', 'Планирование поездки', '行程规划', 'خطط لرحلتك'],
  ['Uçak Bileti', 'Billets d’avion', 'Vuelos', 'Авиабилеты', '机票', 'تذاكر الطيران'],
  ['Konaklama', 'Hébergement', 'Alojamiento', 'Проживание', '住宿', 'الإقامة'],
  ['Ulaşım ve Dijital Haritalar', 'Transports et cartes numériques', 'Transporte y mapas digitales', 'Транспорт и цифровые карты', '交通与数字地图', 'النقل والخرائط الرقمية'],
  ['Lojistik', 'Logistique', 'Logística', 'Логистика', '物流', 'الخدمات اللوجستية'],
  ['Tercümanlık', 'Interprétation', 'Interpretación', 'Устный перевод', '口译', 'الترجمة الفورية'],
  ['Catering', 'Restauration', 'Catering', 'Кейтеринг', '餐饮', 'خدمات الطعام'],
  ['Erişilebilirlik', 'Accessibilité', 'Accesibilidad', 'Доступность', '无障碍', 'إمكانية الوصول'],
  ['Sıkça Sorulan Sorular', 'Questions fréquentes', 'Preguntas frecuentes', 'Частые вопросы', '常见问题', 'الأسئلة الشائعة'],

  // Program
  ['Konferans Genel Bakışı', 'Aperçu de la conférence', 'Resumen de la conferencia', 'Обзор конференции', '会议概览', 'نظرة عامة على المؤتمر'],
  ['Tematik Günler', 'Journées thématiques', 'Días temáticos', 'Тематические дни', '主题日', 'الأيام المواضيعية'],
  ['Yeşil Bölge Programı', 'Programme de la zone verte', 'Programa de la Zona Verde', 'Программа зелёной зоны', '绿区议程', 'برنامج المنطقة الخضراء'],
  ['Mavi Bölge Programı', 'Programme de la zone bleue', 'Programa de la Zona Azul', 'Программа синей зоны', '蓝区议程', 'برنامج المنطقة الزرقاء'],
  ['Liderler Zirvesi', 'Sommet des dirigeants', 'Cumbre de Líderes', 'Саммит лидеров', '领导人峰会', 'قمة القادة'],
  ['Üst Düzey Segment', 'Segment de haut niveau', 'Segmento de alto nivel', 'Сегмент высокого уровня', '高级别会议', 'الجزء الرفيع المستوى'],
  ['Gençlik ve İş Dünyası Forumları', 'Forums de la jeunesse et des entreprises', 'Foros de juventud y empresas', 'Молодёжный и бизнес-форумы', '青年与商业论坛', 'منتديات الشباب والأعمال'],
  ['Yeşil Bölge', 'Zone verte', 'Zona Verde', 'Зелёная зона', '绿区', 'المنطقة الخضراء'],
  ['Mavi Bölge', 'Zone bleue', 'Zona Azul', 'Синяя зона', '蓝区', 'المنطقة الزرقاء'],
  ['COP31 Alanı ve Harita', 'Site et plan de la COP31', 'Sede y mapa de la COP31', 'Площадка и карта COP31', 'COP31场地与地图', 'موقع COP31 والخريطة'],
  ['Salonlar', 'Salles', 'Salas', 'Залы', '会议厅', 'القاعات'],
  ['Geri Sayım', 'Compte à rebours', 'Cuenta atrás', 'Обратный отсчёт', '倒计时', 'العد التنازلي'],

  // Vizyon
  ['COP31 Vizyonu', 'Vision de la COP31', 'Visión de la COP31', 'Видение COP31', 'COP31愿景', 'رؤية COP31'],
  ['Aksiyon Ajandası', 'Programme d’action', 'Agenda de Acción', 'Повестка действий', '行动议程', 'جدول أعمال العمل'],
  ['Mavi İklim İttifakı', 'Alliance bleue pour le climat', 'Alianza Azul por el Clima', 'Голубой климатический альянс', '蓝色气候联盟', 'التحالف الأزرق للمناخ'],
  ["Türkiye'nin İklim Hikâyesi", 'Le récit climatique de la Türkiye', 'La historia climática de Türkiye', 'Климатическая история Турции', '土耳其的气候故事', 'قصة تركيا المناخية'],
  ['İklim İşbirliği', 'Coopération climatique', 'Cooperación climática', 'Климатическое сотрудничество', '气候合作', 'التعاون المناخي'],
  ['Sürdürülebilirlik', 'Durabilité', 'Sostenibilidad', 'Устойчивое развитие', '可持续性', 'الاستدامة'],
  ['Caretta ile Tanışın', 'Rencontrez Caretta', 'Conozca a Caretta', 'Познакомьтесь с Каретта', '认识Caretta', 'تعرف على كاريتا'],

  // Başkanlık
  ['COP Nedir?', 'Qu’est-ce que la COP ?', '¿Qué es la COP?', 'Что такое COP?', '什么是COP？', 'ما هو مؤتمر الأطراف؟'],
  ['COP Nedir? COP31 Nedir?', 'Qu’est-ce que la COP et la COP31 ?', '¿Qué es la COP y la COP31?', 'Что такое COP и COP31?', '什么是COP和COP31？', 'ما هو مؤتمر الأطراف وCOP31؟'],
  ['Liderlik', 'Direction', 'Liderazgo', 'Руководство', '领导层', 'القيادة'],
  ['Danışma Kurulları', 'Conseils consultatifs', 'Consejos asesores', 'Консультативные советы', '咨询委员会', 'المجالس الاستشارية'],
  ['Başkanlık Öncelikleri', 'Priorités de la présidence', 'Prioridades de la Presidencia', 'Приоритеты председательства', '主席团优先事项', 'أولويات الرئاسة'],
  ['Başkanlıktan Mektuplar', 'Lettres de la présidence', 'Cartas de la Presidencia', 'Письма председательства', '主席团信函', 'رسائل الرئاسة'],
  ['Konuşmalar', 'Discours', 'Discursos', 'Выступления', '演讲', 'الخطب'],

  // Paydaşlar
  ['Sponsorluk', 'Parrainage', 'Patrocinio', 'Спонсорство', '赞助', 'الرعاية'],
  ['İklim Destekçileri', 'Soutiens du climat', 'Colaboradores climáticos', 'Сторонники климатических действий', '气候支持方', 'داعمو المناخ'],
  ['Ortaklıklar', 'Partenariats', 'Alianzas', 'Партнёрства', '合作伙伴', 'الشراكات'],
  ['Girişimler', 'Start-ups', 'Empresas emergentes', 'Стартапы', '初创企业', 'الشركات الناشئة'],
  ['Ortaklık Başvurusu', 'Demande de partenariat', 'Solicitud de alianza', 'Заявка на партнёрство', '合作申请', 'طلب الشراكة'],
  ['Yeşil Bölge Başvurusu', 'Candidature à la zone verte', 'Solicitud para la Zona Verde', 'Заявка в зелёную зону', '绿区申请', 'طلب المنطقة الخضراء'],
  ['Startup Zone Başvurusu', 'Candidature à la Startup Zone', 'Solicitud para la Startup Zone', 'Заявка в Startup Zone', 'Startup Zone申请', 'طلب منطقة الشركات الناشئة'],

  // Medya
  ['Haberler ve Duyurular', 'Actualités et annonces', 'Noticias y anuncios', 'Новости и объявления', '新闻与公告', 'الأخبار والإعلانات'],
  ['Basın Bültenleri', 'Communiqués de presse', 'Comunicados de prensa', 'Пресс-релизы', '新闻稿', 'البيانات الصحفية'],
  ['Medya Akreditasyonu', 'Accréditation des médias', 'Acreditación de medios', 'Аккредитация СМИ', '媒体认证', 'اعتماد وسائل الإعلام'],
  ['Medya Hizmetleri', 'Services aux médias', 'Servicios para medios', 'Услуги для СМИ', '媒体服务', 'خدمات الإعلام'],
  ['Radyo Spektrum Portalı', 'Portail du spectre radio', 'Portal del espectro radioeléctrico', 'Портал радиочастот', '无线电频谱门户', 'بوابة الطيف الراديوي'],
  ['Medya Kütüphanesi', 'Médiathèque', 'Mediateca', 'Медиатека', '媒体库', 'المكتبة الإعلامية'],
  ['Kurumsal Kimlik', 'Identité visuelle', 'Identidad visual', 'Фирменный стиль', '品牌标识', 'الهوية المؤسسية'],
  ['COP31 Blog', 'Blog de la COP31', 'Blog de la COP31', 'Блог COP31', 'COP31博客', 'مدونة COP31'],
  ['İletişim', 'Contact', 'Contacto', 'Контакты', '联系我们', 'اتصل بنا'],
  ['Gizlilik', 'Confidentialité', 'Privacidad', 'Конфиденциальность', '隐私', 'الخصوصية'],
  ['Çerez Politikası', 'Politique relative aux cookies', 'Política de cookies', 'Политика cookies', 'Cookie政策', 'سياسة ملفات الارتباط'],
  ['Kullanım Koşulları', 'Conditions d’utilisation', 'Condiciones de uso', 'Условия использования', '使用条款', 'شروط الاستخدام'],

  // Tematik günler
  ['Gıda, Tarım ve Sağlık', 'Alimentation, agriculture et santé', 'Alimentación, agricultura y salud', 'Продовольствие, сельское хозяйство и здоровье', '粮食、农业与卫生', 'الغذاء والزراعة والصحة'],
  ['Enerji ve Ulaştırma', 'Énergie et transports', 'Energía y transporte', 'Энергетика и транспорт', '能源与交通', 'الطاقة والنقل'],
  ['Sıfır Atık', 'Zéro déchet', 'Residuo cero', 'Ноль отходов', '零废弃', 'صفر نفايات'],
  ['Dayanıklı Şehirler ve Yapılı Çevre', 'Villes résilientes et environnement bâti', 'Ciudades resilientes y entorno construido', 'Устойчивые города и застроенная среда', '韧性城市与建成环境', 'المدن القادرة على الصمود والبيئة العمرانية'],
  ['Finans ve Ticaret', 'Finance et commerce', 'Finanzas y comercio', 'Финансы и торговля', '金融与贸易', 'التمويل والتجارة'],
  ['Çocuklar, Gençlik, Eğitim ve Beceriler', 'Enfants, jeunesse, éducation et compétences', 'Infancia, juventud, educación y habilidades', 'Дети, молодёжь, образование и навыки', '儿童、青年、教育与技能', 'الأطفال والشباب والتعليم والمهارات'],
  ["Antalya'da Bir Nefes", 'Une respiration à Antalya', 'Un respiro en Antalya', 'Передышка в Анталье', '安塔利亚的呼吸', 'استراحة في أنطاليا'],
  ['Hub Odaklı Tematik Gün', 'Journée thématique des pôles', 'Día temático de los centros', 'Тематический день хабов', '中心主题日', 'يوم مواضيعي للمراكز'],
  ['Bilim, Sanayi ve Teknoloji', 'Science, industrie et technologie', 'Ciencia, industria y tecnología', 'Наука, промышленность и технологии', '科学、工业与技术', 'العلوم والصناعة والتكنولوجيا'],
  ['Okyanus, Denizler, Doğa ve Arazi Kullanımı: Rio Sinerjisi', 'Océan, mers, nature et usage des terres : synergie de Rio', 'Océano, mares, naturaleza y uso de la tierra: sinergia de Río', 'Океан, моря, природа и землепользование: синергия Рио', '海洋、自然与土地利用：里约协同', 'المحيطات والبحار والطبيعة واستخدام الأراضي: تضافر ريو'],
  ['İnsani ve Sosyal Kalkınma', 'Développement humain et social', 'Desarrollo humano y social', 'Человеческое и социальное развитие', '人类与社会发展', 'التنمية البشرية والاجتماعية'],
  ['İmece: Uygulamanın Güçlendirilmesi', 'Imece : renforcer la mise en œuvre', 'Imece: reforzar la aplicación', 'Имедже: усиление реализации', 'Imece：加强落实', 'إيميجه: تعزيز التنفيذ'],
  ['Nihai Müzakereler', 'Négociations finales', 'Negociaciones finales', 'Заключительные переговоры', '最后谈判', 'المفاوضات النهائية'],
  ['Finansman ve Teşvikler Günü', 'Journée du financement et des incitations', 'Día de la financiación y los incentivos', 'День финансирования и стимулов', '融资与激励日', 'يوم التمويل والحوافز'],

  // Temalar
  ['Okyanuslar ve Denizler', 'Océans et mers', 'Océanos y mares', 'Океаны и моря', '海洋', 'المحيطات والبحار'],
  ['Gıda Güvenliği', 'Sécurité alimentaire', 'Seguridad alimentaria', 'Продовольственная безопасность', '粮食安全', 'الأمن الغذائي'],
  ['İklim Dirençli Şehirler', 'Villes résilientes au climat', 'Ciudades resilientes al clima', 'Климатически устойчивые города', '气候韧性城市', 'مدن قادرة على الصمود أمام المناخ'],
  ['İklim Uygulama Köprüsü (BRIDGE)', 'Pont de mise en œuvre climatique (BRIDGE)', 'Puente de Aplicación Climática (BRIDGE)', 'Мост реализации климатических мер (BRIDGE)', '气候落实桥梁（BRIDGE）', 'جسر التنفيذ المناخي (BRIDGE)'],
  ['Gençlik ve Eğitim', 'Jeunesse et éducation', 'Juventud y educación', 'Молодёжь и образование', '青年与教育', 'الشباب والتعليم'],
  ['Yeşil Sanayileşme', 'Industrialisation verte', 'Industrialización verde', 'Зелёная индустриализация', '绿色工业化', 'التصنيع الأخضر'],
  ['Temiz Enerji Dönüşümü', 'Transition vers une énergie propre', 'Transición a la energía limpia', 'Переход к чистой энергии', '清洁能源转型', 'التحول إلى الطاقة النظيفة'],
  ['Rio Sinerjisi', 'Synergie de Rio', 'Sinergia de Río', 'Синергия Рио', '里约协同', 'تضافر ريو'],
  ['Dinamik ve Dayanıklı Sağlık Sistemleri', 'Systèmes de santé dynamiques et résilients', 'Sistemas de salud dinámicos y resilientes', 'Динамичные и устойчивые системы здравоохранения', '灵活且有韧性的卫生系统', 'نظم صحية ديناميكية وقادرة على الصمود'],
  ['Döngüsel ekonomi çözümleriyle atık yönetiminin iklim potansiyelini büyütmek.', 'Accroître le potentiel climatique de la gestion des déchets grâce à l’économie circulaire.', 'Ampliar el potencial climático de la gestión de residuos con la economía circular.', 'Раскрыть климатический потенциал управления отходами через циркулярную экономику.', '通过循环经济扩大废弃物管理的气候潜力。', 'تعزيز الإمكانات المناخية لإدارة النفايات عبر الاقتصاد الدائري.'],
  ['Deniz ekosistemlerini korumak, mavi karbonu iklim dayanıklılığına katmak.', 'Protéger les écosystèmes marins et mobiliser le carbone bleu pour la résilience.', 'Proteger los ecosistemas marinos y aprovechar el carbono azul para la resiliencia.', 'Защищать морские экосистемы и использовать голубой углерод для устойчивости.', '保护海洋生态系统，发挥蓝碳的气候韧性作用。', 'حماية النظم البيئية البحرية وتسخير الكربون الأزرق لتعزيز القدرة على الصمود.'],
  ['Sürdürülebilir ve dayanıklı gıda sistemlerine küresel geçişi hızlandırmak.', 'Accélérer la transition mondiale vers des systèmes alimentaires durables et résilients.', 'Acelerar la transición mundial a sistemas alimentarios sostenibles y resilientes.', 'Ускорить глобальный переход к устойчивым продовольственным системам.', '加快全球向可持续、有韧性的粮食系统转型。', 'تسريع التحول العالمي إلى نظم غذائية مستدامة وقادرة على الصمود.'],
  ['Herkes için yaşanabilir, iklim risklerine dayanıklı kentler.', 'Des villes agréables à vivre pour tous et résilientes face aux risques climatiques.', 'Ciudades habitables para todos y resilientes a los riesgos climáticos.', 'Комфортные для всех города, устойчивые к климатическим рискам.', '人人宜居、能抵御气候风险的城市。', 'مدن صالحة للعيش للجميع وقادرة على مواجهة مخاطر المناخ.'],
  ['Taahhütleri öncelik, yatırım ve uygulama arasında kurulan köprüyle hayata geçirmek.', 'Concrétiser les engagements en reliant priorités, investissement et mise en œuvre.', 'Hacer realidad los compromisos uniendo prioridades, inversión y aplicación.', 'Воплощать обязательства, связывая приоритеты, инвестиции и реализацию.', '连接优先事项、投资与实施，兑现承诺。', 'تحويل التعهدات إلى واقع بالربط بين الأولويات والاستثمار والتنفيذ.'],
  ['Gençleri iklim risklerinin mirasçısı değil, çözümlerin mimarı olarak konumlamak.', 'Faire des jeunes les architectes des solutions, et non les héritiers des risques.', 'Situar a los jóvenes como arquitectos de soluciones, no como herederos de riesgos.', 'Видеть в молодёжи архитекторов решений, а не наследников рисков.', '让青年成为解决方案的设计者，而非风险的继承者。', 'جعل الشباب مهندسي الحلول لا ورثة المخاطر.'],
  ['Kalkınma, rekabet ve adil dönüşümü destekleyen düşük karbonlu sanayi yolları.', 'Des trajectoires industrielles bas carbone au service du développement et d’une transition juste.', 'Vías industriales bajas en carbono que apoyan el desarrollo y una transición justa.', 'Низкоуглеродные пути развития промышленности и справедливый переход.', '支持发展、竞争力和公正转型的低碳工业路径。', 'مسارات صناعية منخفضة الكربون تدعم التنمية والتحول العادل.'],
  ['Herkes için temiz, güvenli ve erişilebilir enerjiye geçişi hızlandırmak.', 'Accélérer le passage à une énergie propre, sûre et abordable pour tous.', 'Acelerar el paso a una energía limpia, segura y asequible para todos.', 'Ускорить переход к чистой, надёжной и доступной энергии для всех.', '加快实现人人可及的清洁、安全能源。', 'تسريع التحول إلى طاقة نظيفة وآمنة وميسورة للجميع.'],
  ['İklim, biyoçeşitlilik ve çölleşme gündemlerini bütünleşik çözümlerde buluşturmak.', 'Réunir climat, biodiversité et désertification dans des solutions intégrées.', 'Unir clima, biodiversidad y desertificación en soluciones integradas.', 'Объединить климат, биоразнообразие и опустынивание в комплексных решениях.', '以综合方案统筹气候、生物多样性与荒漠化议程。', 'الجمع بين المناخ والتنوع البيولوجي والتصحر في حلول متكاملة.'],
  ['İklime dayanıklı, düşük karbonlu ve hakkaniyetli sağlık sistemleri kurmak.', 'Bâtir des systèmes de santé résilients, bas carbone et équitables.', 'Crear sistemas de salud resilientes, bajos en carbono y equitativos.', 'Создавать устойчивые, низкоуглеродные и справедливые системы здравоохранения.', '建设有气候韧性、低碳且公平的卫生系统。', 'بناء نظم صحية قادرة على الصمود ومنخفضة الكربون ومنصفة.'],

  // Küresel hedefler
  ['Elektrifikasyon', 'Électrification', 'Electrificación', 'Электрификация', '电气化', 'الكهربة'],
  ['Sıfır Atık ve Metan', 'Zéro déchet et méthane', 'Residuo cero y metano', 'Ноль отходов и метан', '零废弃与甲烷', 'صفر نفايات والميثان'],
  ['Dirençli Şehirler ve Binalar', 'Villes et bâtiments résilients', 'Ciudades y edificios resilientes', 'Устойчивые города и здания', '韧性城市与建筑', 'مدن ومبانٍ قادرة على الصمود'],
  ['Her Alanda Farkındalık', 'Sensibilisation partout', 'Concienciación en todos los ámbitos', 'Осведомлённость повсюду', '全面提高意识', 'الوعي في كل مكان'],
  ['İklim Uygulama Köprüsü', 'Pont de mise en œuvre', 'Puente de Aplicación', 'Мост реализации', '落实桥梁', 'جسر التنفيذ'],
  ["2035'e kadar küresel elektrifikasyon oranını %35'e çıkarmak", 'Porter l’électrification mondiale à 35 % d’ici 2035', 'Elevar la electrificación mundial al 35 % para 2035', 'Довести мировую электрификацию до 35 % к 2035 году', '到2035年将全球电气化率提高到35%', 'رفع نسبة الكهربة العالمية إلى 35% بحلول 2035'],
  ["Atık üretimindeki artışı 2035'e kadar yarıya indirmek", 'Réduire de moitié la hausse des déchets d’ici 2035', 'Reducir a la mitad el aumento de residuos para 2035', 'Вдвое снизить рост образования отходов к 2035 году', '到2035年将废弃物增长减半', 'خفض الزيادة في النفايات إلى النصف بحلول 2035'],
  ["Binalarda enerji kullanım yoğunluğunu 2035'e kadar en az %25 azaltmak", 'Réduire d’au moins 25 % l’intensité énergétique des bâtiments d’ici 2035', 'Reducir al menos un 25 % la intensidad energética de los edificios para 2035', 'Снизить энергоёмкость зданий минимум на 25 % к 2035 году', '到2035年将建筑能耗强度至少降低25%', 'خفض كثافة استخدام الطاقة في المباني بنسبة 25% على الأقل بحلول 2035'],
  ["Üretimde döngüsel malzeme oranını 2035'e kadar en az %15'e çıkarmak", 'Porter à au moins 15 % les matériaux circulaires dans la production d’ici 2035', 'Elevar al menos al 15 % los materiales circulares en la producción para 2035', 'Довести долю вторичных материалов в производстве минимум до 15 % к 2035 году', '到2035年将制造业循环材料比例提高到至少15%', 'رفع نسبة المواد الدائرية في الإنتاج إلى 15% على الأقل بحلول 2035'],
  ["İklim dirençli tarım ve iklim eğitimlerini 2035'e kadar toplumun her kesimine ulaştırmak", 'Étendre l’agriculture résiliente et l’éducation climatique à toute la société d’ici 2035', 'Llevar la agricultura resiliente y la educación climática a toda la sociedad para 2035', 'Охватить всё общество устойчивым земледелием и климатическим образованием к 2035 году', '到2035年让气候韧性农业和气候教育覆盖全社会', 'إيصال الزراعة القادرة على الصمود والتعليم المناخي إلى المجتمع كله بحلول 2035'],
  ["Ulusal katkıları hızlandıran mekanizmayı 2035'e kadar yaygınlaştırmak", 'Étendre d’ici 2035 le mécanisme qui accélère les contributions nationales', 'Extender para 2035 el mecanismo que acelera las contribuciones nacionales', 'К 2035 году расширить механизм, ускоряющий национальные вклады', '到2035年推广加速国家自主贡献的机制', 'توسيع الآلية التي تسرع المساهمات الوطنية بحلول 2035'],

  // Liderlik
  ['Siyasi Liderlik', 'Direction politique', 'Liderazgo político', 'Политическое руководство', '政治领导', 'القيادة السياسية'],
  ['Ahlaki ve Sosyal Liderlik', 'Direction morale et sociale', 'Liderazgo moral y social', 'Нравственное и социальное лидерство', '道德与社会领导', 'القيادة الأخلاقية والاجتماعية'],
  ['COP31 Başkanı', 'Président de la COP31', 'Presidente de la COP31', 'Председатель COP31', 'COP31主席', 'رئيس COP31'],
  ['COP31 Müzakereler Başkanı', 'Président des négociations de la COP31', 'Presidente de las negociaciones de la COP31', 'Председатель переговоров COP31', 'COP31谈判主席', 'رئيس مفاوضات COP31'],
  ['Türkiye Cumhuriyeti Cumhurbaşkanı', 'Président de la République de Türkiye', 'Presidente de la República de Türkiye', 'Президент Турецкой Республики', '土耳其共和国总统', 'رئيس الجمهورية التركية'],
  ['Cumhurbaşkanı Eşi; BM Sıfır Atık Yüksek Düzeyli Şahsiyetler Danışma Kurulu Başkanı', 'Première dame ; présidente du Conseil consultatif de haut niveau de l’ONU sur le zéro déchet', 'Primera dama; presidenta del Consejo Asesor de Alto Nivel de la ONU sobre Residuo Cero', 'Первая леди; председатель Консультативного совета высокого уровня ООН по нулевым отходам', '第一夫人；联合国零废弃高级别咨询委员会主席', 'السيدة الأولى؛ رئيسة المجلس الاستشاري الرفيع المستوى للأمم المتحدة المعني بصفر نفايات'],
  ['Çevre, Şehircilik ve İklim Değişikliği Bakanı', 'Ministre de l’Environnement, de l’Urbanisme et du Changement climatique', 'Ministro de Medio Ambiente, Urbanismo y Cambio Climático', 'Министр окружающей среды, урбанизации и изменения климата', '环境、城市化与气候变化部长', 'وزير البيئة والتحضر وتغير المناخ'],
  ['Avustralya temsilcisi; resmî müzakereleri yönetir', 'Représentant de l’Australie ; dirige les négociations officielles', 'Representante de Australia; dirige las negociaciones oficiales', 'Представитель Австралии; руководит официальными переговорами', '澳大利亚代表，主持正式谈判', 'ممثل أستراليا؛ يدير المفاوضات الرسمية'],

  // Bağlantılar
  ['Ortak Olun', 'Devenir partenaire', 'Sea colaborador', 'Стать партнёром', '成为合作伙伴', 'كن شريكا'],
  ['Gönüllülük Programı', 'Programme de bénévolat', 'Programa de voluntariado', 'Программа волонтёров', '志愿者计划', 'برنامج التطوع'],
  ['Pre-COP Pasifik', 'Pré-COP Pacifique', 'Pre-COP Pacífico', 'Пре-COP Тихий океан', '太平洋会前会议', 'ما قبل المؤتمر في المحيط الهادئ'],
  ['Antalya hava durumu (MGM)', 'Météo à Antalya (MGM)', 'Tiempo en Antalya (MGM)', 'Погода в Анталье (MGM)', '安塔利亚天气（MGM）', 'طقس أنطاليا (MGM)'],
  ['Paris Anlaşması', 'Accord de Paris', 'Acuerdo de París', 'Парижское соглашение', '《巴黎协定》', 'اتفاق باريس'],
  ['Çevre, Şehircilik ve İklim Değişikliği Bakanlığı', 'Ministère de l’Environnement, de l’Urbanisme et du Changement climatique', 'Ministerio de Medio Ambiente, Urbanismo y Cambio Climático', 'Министерство окружающей среды, урбанизации и изменения климата', '环境、城市化与气候变化部', 'وزارة البيئة والتحضر وتغير المناخ'],
  ['T.C. Cumhurbaşkanlığı', 'Présidence de la République de Türkiye', 'Presidencia de la República de Türkiye', 'Администрация президента Турции', '土耳其共和国总统府', 'رئاسة الجمهورية التركية'],

  // Ana sayfa görevleri
  ['Oturumları keşfet', 'Parcourir les sessions', 'Explorar las sesiones', 'Смотреть сессии', '浏览会议', 'تصفح الجلسات'],
  ['Alana ulaşım', 'Se rendre sur le site', 'Cómo llegar a la sede', 'Как добраться', '前往会场', 'الوصول إلى الموقع'],
  ['Alan haritası', 'Plan du site', 'Mapa de la sede', 'Карта площадки', '场地地图', 'خريطة الموقع'],
  ['COP31 Vizesi', 'Visa COP31', 'Visado COP31', 'Виза COP31', 'COP31签证', 'تأشيرة COP31'],
  ['Uçak ve konaklama', 'Vols et hôtels', 'Vuelos y hoteles', 'Перелёт и проживание', '机票与住宿', 'الطيران والفنادق'],
  ['Medya akreditasyonu', 'Accréditation des médias', 'Acreditación de medios', 'Аккредитация СМИ', '媒体认证', 'اعتماد وسائل الإعلام'],
  ['Çekim izni ve gümrük', 'Autorisations de tournage et douanes', 'Permisos de rodaje y aduanas', 'Разрешения на съёмку и таможня', '拍摄许可与海关', 'تصاريح التصوير والجمارك'],
  ['Basın bültenleri', 'Communiqués de presse', 'Comunicados de prensa', 'Пресс-релизы', '新闻稿', 'البيانات الصحفية'],
  ['Radyo spektrum', 'Spectre radio', 'Espectro radioeléctrico', 'Радиочастоты', '无线电频谱', 'الطيف الراديوي'],
  ['Ortaklık başvurusu', 'Demande de partenariat', 'Solicitud de alianza', 'Заявка на партнёрство', '合作申请', 'طلب الشراكة'],
  ['Startup Zone', 'Startup Zone', 'Startup Zone', 'Startup Zone', 'Startup Zone', 'منطقة الشركات الناشئة'],
  ['Lojistik ve gönderi', 'Logistique et expédition', 'Logística y envíos', 'Логистика и доставка', '物流与运输', 'اللوجستيات والشحن'],
  ['Catering ve tercümanlık', 'Restauration et interprétation', 'Catering e interpretación', 'Кейтеринг и перевод', '餐饮与口译', 'الطعام والترجمة الفورية'],
  ['Herkes', 'Tous', 'Todos', 'Все', '全民', 'الجميع'],
  ['Köprü', 'Pont', 'Puente', 'Мост', '桥梁', 'جسر'],
]

const INDEX: Record<ExtraLocale, number> = { fr: 1, es: 2, ru: 3, zh: 4, ar: 5 }
const BODY_INDEX: Record<ExtraLocale | 'en', number> = { en: 1, fr: 2, es: 3, ru: 4, zh: 5, ar: 6 }
const BODY = [...BODY_VISIT, ...BODY_FAQ, ...BODY_ZONES, ...BODY_REST]

/** Dil başına kaynak → çeviri tablosu. `scripts/build-dicts.mjs` ve testler kullanır; uygulama paketine girmez. */
export function buildDicts(): Record<string, Record<string, string>> {
  const dicts: Record<string, Record<string, string>> = {
    en: Object.fromEntries(BODY.map(row => [row[0], row[BODY_INDEX.en]!])),
  }
  for (const locale of Object.keys(INDEX) as ExtraLocale[]) {
    dicts[locale] = Object.fromEntries([
      ...ROWS.map((row): [string, string] => [row[0], row[INDEX[locale]]!]),
      ...BODY.map((row): [string, string] => [row[0], row[BODY_INDEX[locale]]!]),
    ])
  }
  return dicts
}
