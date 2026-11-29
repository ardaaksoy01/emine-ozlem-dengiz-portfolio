/**
 * Dr. Öğr. Üyesi Emine Özlem Dengiz — Akademik Portfolyo Veri Katmanı
 * Kaynak: Samsun Üniversitesi AVESİS (https://avesis.samsun.edu.tr/eozlem.dengiz)
 */

window.ACADEMIC_DATA = {
  profile: {
    titleTr: "Dr. Öğr. Üyesi",
    titleEn: "Asst. Prof. Dr.",
    fullName: "Emine Özlem Dengiz",
    institutionTr: "Samsun Üniversitesi",
    institutionEn: "Samsun University",
    facultyTr: "Mühendislik ve Doğa Bilimleri Fakültesi",
    facultyEn: "Faculty of Engineering and Natural Sciences",
    departmentTr: "Makine Mühendisliği Bölümü",
    departmentEn: "Department of Mechanical Engineering",
    subdivisionTr: "Konstrüksiyon ve İmalat Anabilim Dalı",
    subdivisionEn: "Division of Design and Manufacturing",
    adminHighlightTr: "Mühendislik ve Doğa Bilimleri Fakültesi Dekan Yardımcısı",
    adminHighlightEn: "Vice Dean, Faculty of Engineering and Natural Sciences",
    email: "eozlem.dengiz@samsun.edu.tr",
    photoUrl: "https://avesis.samsun.edu.tr/user/image/100126",
    avesisUrl: "https://avesis.samsun.edu.tr/eozlem.dengiz",
    orcidId: "0000-0002-2889-008X",
    orcidUrl: "https://orcid.org/0000-0002-2889-008X",
    scholarId: "M8DNd1sAAAAJ",
    scholarUrl: "https://scholar.google.com.tr/citations?user=M8DNd1sAAAAJ",
    wosId: "OSN-5098-2025",
    wosUrl: "https://publons.com/researcher/OSN-5098-2025",
    yoksisUrl: "https://akademik.yok.gov.tr/academician-details?authorGuidId=98AE7340CC412087",
    languages: ["Türkçe", "İngilizce"],
    publicationNames: ["Dengiz, Emine Ozlem", "Emine Ozlem Dengiz", "E. O. Dengiz"]
  },

  metrics: {
    totalPublications: 12,
    wosPublications: 2,
    scopusPublications: 2,
    scopusCitations: 5,
    scopusHIndex: 1,
    scholarCitations: 6,
    scholarHIndex: 2,
    totalProjects: 20,
    totalPatents: 2,
    totalCourses: 24,
    firstAuthorRatio: 50,
    correspondingAuthorRatio: 25
  },

  sdgs: [
    {
      code: "SDG 9",
      color: "#FD6925",
      titleTr: "Sanayi, Yenilikçilik ve Altyapı",
      titleEn: "Industry, Innovation and Infrastructure"
    },
    {
      code: "SDG 12",
      color: "#BF8B2E",
      titleTr: "Sorumlu Üretim ve Tüketim",
      titleEn: "Responsible Consumption and Production"
    },
    {
      code: "SDG 17",
      color: "#044074",
      titleTr: "Amaçlar İçin Ortaklıklar",
      titleEn: "Partnerships for the Goals"
    }
  ],

  /**
   * data/news.json için çevrimdışı (file://) yedek haber akışı.
   * Web sunucusu veya GitHub Pages üzerinde çalıştığında data/news.json otomatik çekilir.
   */
  defaultNews: [
    {
      id: "news-2026-dekan-yard",
      date: "2026-09-15",
      category: "duyuru",
      pinned: true,
      titleTr: "Mühendislik ve Doğa Bilimleri Fakültesi Dekan Yardımcılığı Görevi",
      titleEn: "Appointment as Vice Dean of Faculty of Engineering and Natural Sciences",
      summaryTr: "Dr. Öğr. Üyesi Emine Özlem Dengiz, Samsun Üniversitesi Mühendislik ve Doğa Bilimleri Fakültesi Dekan Yardımcısı olarak idari görevini yürütmektedir. Akademik iş birlikleri, öğrenci proje danışmanlığı ve kalite süreçleri için kurumsal e-posta üzerinden iletişime geçilebilir.",
      summaryEn: "Asst. Prof. Dr. Emine Özlem Dengiz serves as Vice Dean of the Faculty of Engineering and Natural Sciences at Samsun University. Reach out via institutional email for academic collaborations and student project advising.",
      link: "https://avesis.samsun.edu.tr/eozlem.dengiz",
      linkLabelTr: "AVESİS Profilini İncele",
      linkLabelEn: "View AVESİS Profile"
    },
    {
      id: "news-2026-patent",
      date: "2026-06-20",
      category: "basari",
      pinned: true,
      titleTr: "TÜRKPATENT Tescili: Modüler Toz Kalıplama Sistemi Patenti Tescillendi",
      titleEn: "TURKPATENT Grant: Modular Powder Molding System Patent Registered",
      summaryTr: "“Presleme Sırasında Esneyerek Kendini Koruyan Modüler Toz Kalıplama Sistemi” başlıklı buluş, 2025/016192 tescil numarası ile Türk Patent ve Marka Kurumu tarafından tescil edildi.",
      summaryEn: "The invention titled 'Modular Powder Molding System That Protects Itself by Flexing During Pressing' has been officially granted under registration no. 2025/016192 by TURKPATENT.",
      link: "#projeler",
      linkLabelTr: "Patent Detaylarını Gör",
      linkLabelEn: "View Patent Details"
    },
    {
      id: "news-2026-tubitak-2209",
      date: "2026-05-28",
      category: "proje",
      pinned: false,
      titleTr: "2026–2027 Dönemi 4 Yeni TÜBİTAK 2209-A ve 2209-B Proje Desteği",
      titleEn: "4 New TÜBİTAK 2209-A & 2209-B Projects Supported for 2026–2027",
      summaryTr: "Tramvay boji presi tasarımı, geri dönüştürülmüş titanyumun İHA iniş takımlarında kullanımı, grafen takviyeli Ti64 kompozitlerin sonlu elemanlar analizi ve drone tabanlı modüler aparat projeleri TÜBİTAK desteği almaya hak kazandı.",
      summaryEn: "Four student and industry-oriented R&D projects covering tram bogie press design, recycled titanium UAV landing gear, FEM modeling of graphene-reinforced Ti64, and modular drone attachments received TÜBİTAK 2209-A/B funding.",
      link: "#projeler",
      linkLabelTr: "Projeleri İncele",
      linkLabelEn: "Explore Projects"
    },
    {
      id: "news-2026-icens-varna",
      date: "2026-05-25",
      category: "etkinlik",
      pinned: false,
      titleTr: "Uluslararası Mühendislik Kongrelerinde İki Yeni Tam Metin Bildiri",
      titleEn: "Two New Full-Text Papers at International Engineering Congresses",
      summaryTr: "Ordu'da düzenlenen 20th ICENS'te “Şerit Döküm Cihazı Tasarımı ve Üretimi” (DOI: 10.5281/zenodo.20668955) ve Varna'da düzenlenen 1st International Varna Scientific Research Congress'te metal geri kazanım çalışması sunuldu.",
      summaryEn: "Presented full-text studies on tape-casting equipment design at 20th ICENS (Ordu) and metal particle recovery from electropolishing waste at the 1st International Varna Scientific Research Congress.",
      link: "#yayinlar",
      linkLabelTr: "Bildirilere Git",
      linkLabelEn: "Go to Publications"
    },
    {
      id: "news-2026-ideaton",
      date: "2026-04-18",
      category: "etkinlik",
      pinned: false,
      titleTr: "Samsun Üniversitesi IDEATON & Girişimcilik Zirvesi Jüri Üyeliği",
      titleEn: "Jury Member at Samsun University IDEATON & Entrepreneurship Summit",
      summaryTr: "Nisan 2026'da gerçekleştirilen Samsun Üniversitesi IDEATON & Girişimcilik Zirvesi'nde öğrenci ve girişimci ekiplerin yenilikçi teknoloji projeleri jüri üyesi olarak değerlendirildi.",
      summaryEn: "Served as an evaluation jury member reviewing innovative technology and entrepreneurship team pitches at the Samsun University IDEATON & Entrepreneurship Summit in April 2026.",
      link: "#dersler",
      linkLabelTr: "Faaliyetleri Gör",
      linkLabelEn: "View Activities"
    },
    {
      id: "news-2026-article",
      date: "2026-02-12",
      category: "basari",
      pinned: false,
      titleTr: "Yeni Makale Yayını: Biyomedikal Amaçlı Grafen Takviyeli Magnezyum Kompozitler",
      titleEn: "New Journal Article: Biomedical Graphene-Reinforced Magnesium Composites",
      summaryTr: "Niğde Ömer Halisdemir Üniversitesi Mühendislik Bilimleri Dergisi'nde (Sayı 15, TR Dizin) biyomedikal uygulamalar için grafen takviyeli magnezyum kompozitlerin üretim ve biyouyumluluk sonuçları yayımlandı.",
      summaryEn: "Published new TR Dizin research on production and biocompatibility of graphene-reinforced magnesium composites for biomedical applications in Niğde Ömer Halisdemir Univ. Journal of Engineering Sciences.",
      link: "https://doi.org/10.28948/ngumuh.1793201",
      linkLabelTr: "DOI ile Oku",
      linkLabelEn: "Read via DOI"
    }
  ],

  researchGroups: [
    {
      id: "composites",
      icon: "bi-hexagon-fill",
      titleTr: "İleri Malzemeler & Kompozitler",
      titleEn: "Advanced Materials & Composites",
      descTr: "Grafen takviyeli magnezyum (Mg) ve titanyum (Ti6Al4V) metal matrisli kompozitlerin sentezi, nanomalzemeler ve yapı-özellik ilişkisi.",
      descEn: "Synthesis of graphene-reinforced magnesium (Mg) and titanium (Ti6Al4V) metal matrix composites, nanomaterials, and structure-property relationships.",
      tags: ["Kompozitler", "Nanomalzemeler", "Biyomalzemeler", "Mekanik Metalurji", "Yapı-Özellik İlişkisi"]
    },
    {
      id: "manufacturing",
      icon: "bi-gear-wide-connected",
      titleTr: "İmalat Sistemleri & Sanayi Ar-Ge",
      titleEn: "Manufacturing Systems & Industrial R&D",
      descTr: "Şerit döküm (tape casting), toz metalürjisi, geleneksel olmayan imalat yöntemleri, kalıp/makine tasarımı, kaplama teknolojileri ve CAD/CAM çözümleri.",
      descEn: "Tape/strip casting, powder metallurgy, non-traditional manufacturing, die/machine design, coating technologies, and CAD/CAM engineering.",
      tags: ["Konstrüksiyon ve İmalat", "Toz Metalürjisi", "Şerit Döküm", "CAD / CAM", "Geleneksel Olmayan İmalat", "Kaplama Teknolojileri"]
    },
    {
      id: "characterization",
      icon: "bi-graph-up-arrow",
      titleTr: "Karakterizasyon, Triboloji & Modelleme",
      titleEn: "Characterization, Tribology & Modeling",
      descTr: "Mekanik test ve kontrol süreçleri, aşınma ve korozyon/biyouyumluluk analizleri, sonlu elemanlar modellemesi ve üniversite-sanayi proje geliştirme.",
      descEn: "Mechanical testing and quality control, wear and corrosion/biocompatibility analysis, finite element modeling, and university-industry project development.",
      tags: ["Malzeme Karakterizasyonu", "Mekanik Özellikler", "Malzeme Testi ve Kontrolü", "Triboloji", "Sonlu Elemanlar"]
    }
  ],

  education: [
    {
      period: "2018 – 2024",
      degreeTr: "Doktora",
      degreeEn: "Ph.D.",
      institution: "Ondokuz Mayıs Üniversitesi",
      facultyTr: "Mühendislik Fakültesi",
      facultyEn: "Faculty of Engineering",
      departmentTr: "Makine Mühendisliği Bölümü",
      departmentEn: "Department of Mechanical Engineering",
      thesisTitle: "Şerit döküm yöntemiyle grafen takviyeli Ti6Al4V kompozitlerin üretimi ve karakterizasyonu",
      thesisTitleEn: "Production and characterization of graphene-reinforced Ti6Al4V composites by strip casting method",
      highlight: true
    },
    {
      period: "2015 – 2018",
      degreeTr: "Yüksek Lisans",
      degreeEn: "M.Sc.",
      institution: "Ondokuz Mayıs Üniversitesi",
      facultyTr: "Mühendislik Fakültesi",
      facultyEn: "Faculty of Engineering",
      departmentTr: "Makine Mühendisliği Bölümü",
      departmentEn: "Department of Mechanical Engineering",
      thesisTitle: "Grafen takviyeli magnezyum kompozitlerin üretimi ve karakterizasyonu",
      thesisTitleEn: "Production and characterization of graphene-reinforced magnesium composites",
      highlight: true
    },
    {
      period: "2014 – Devam Ediyor",
      periodEn: "2014 – Present",
      degreeTr: "Lisans (Çift Anadal)",
      degreeEn: "B.Sc. (Double Major)",
      institution: "Ondokuz Mayıs Üniversitesi",
      facultyTr: "Mühendislik Fakültesi",
      facultyEn: "Faculty of Engineering",
      departmentTr: "Endüstri Mühendisliği Bölümü",
      departmentEn: "Department of Industrial Engineering",
      highlight: false
    },
    {
      period: "2013 – 2015",
      degreeTr: "Lisans",
      degreeEn: "B.Sc.",
      institution: "Ondokuz Mayıs Üniversitesi",
      facultyTr: "Mühendislik Fakültesi",
      facultyEn: "Faculty of Engineering",
      departmentTr: "Makine Mühendisliği Bölümü",
      departmentEn: "Department of Mechanical Engineering",
      highlight: false
    },
    {
      period: "2007 – 2011",
      degreeTr: "Lisans",
      degreeEn: "B.Sc.",
      institution: "Pamukkale Üniversitesi",
      facultyTr: "Fen Edebiyat Fakültesi",
      facultyEn: "Faculty of Arts and Sciences",
      departmentTr: "Fizik Bölümü",
      departmentEn: "Department of Physics",
      highlight: false
    }
  ],

  administrativeDuties: [
    {
      period: "2026 – Devam Ediyor",
      periodEn: "2026 – Present",
      roleTr: "Dekan Yardımcısı",
      roleEn: "Vice Dean",
      unitTr: "Samsun Üniversitesi, Mühendislik ve Doğa Bilimleri Fakültesi",
      unitEn: "Samsun University, Faculty of Engineering and Natural Sciences",
      active: true
    },
    {
      period: "2024 – Devam Ediyor",
      periodEn: "2024 – Present",
      roleTr: "Birim Kalite Komisyonu Başkanı",
      roleEn: "Head of Unit Quality Commission",
      unitTr: "Samsun Üniversitesi, Kavak Meslek Yüksekokulu, Elektrik ve Enerji Bölümü",
      unitEn: "Samsun University, Kavak Vocational School, Dept. of Electricity and Energy",
      active: true
    },
    {
      period: "2025",
      periodEn: "2025",
      roleTr: "MYO Müdür Yardımcısı",
      roleEn: "Vice Director of Vocational School",
      unitTr: "Samsun Üniversitesi, Kavak Meslek Yüksekokulu",
      unitEn: "Samsun University, Kavak Vocational School",
      active: false
    }
  ],

  academicExperience: [
    {
      period: "2025 – Devam Ediyor",
      periodEn: "2025 – Present",
      roleTr: "Dr. Öğr. Üyesi / Öğretim Görevlisi Dr.",
      roleEn: "Asst. Prof. Dr. / Lecturer Dr.",
      unitTr: "Samsun Üniversitesi — Mühendislik ve Doğa Bilimleri Fakültesi (Makine Müh.) & Teknik Bilimler MYO (Makine ve Metal Teknolojileri)",
      unitEn: "Samsun University — Faculty of Engineering & Natural Sciences (Mechanical Eng.) & Technical Sciences Vocational School",
      type: "academic"
    },
    {
      period: "2023 – Devam Ediyor",
      periodEn: "2023 – Present",
      roleTr: "Öğretim Görevlisi Dr.",
      roleEn: "Lecturer Dr.",
      unitTr: "Samsun Üniversitesi, Kavak Meslek Yüksekokulu, Motorlu Araçlar ve Ulaştırma Teknolojileri Bölümü",
      unitEn: "Samsun University, Kavak Vocational School, Dept. of Motor Vehicles and Transportation Technologies",
      type: "academic"
    },
    {
      period: "2019 – Devam Ediyor",
      periodEn: "2019 – Present",
      roleTr: "Öğretim Görevlisi",
      roleEn: "Lecturer",
      unitTr: "Samsun Üniversitesi, Kavak Meslek Yüksekokulu, Elektrik ve Enerji Bölümü",
      unitEn: "Samsun University, Kavak Vocational School, Dept. of Electricity and Energy",
      type: "academic"
    },
    {
      period: "2019 – 2023",
      periodEn: "2019 – 2023",
      roleTr: "Öğretim Görevlisi",
      roleEn: "Lecturer",
      unitTr: "Samsun Üniversitesi, Teknoloji Transfer Ofisi Uygulama ve Araştırma Merkezi",
      unitEn: "Samsun University, Technology Transfer Office Application and Research Center",
      type: "academic"
    },
    {
      period: "2019",
      periodEn: "2019",
      roleTr: "İş ve Proje Geliştirme Uzmanı",
      roleEn: "Business & Project Development Specialist",
      unitTr: "Samsun Teknoloji Geliştirme Bölgesi Yönetici A.Ş. (Samsun Teknopark)",
      unitEn: "Samsun Technology Development Zone Management Inc. (Samsun Technopark)",
      type: "industry"
    }
  ],

  publications: [
    {
      id: "pub-1",
      type: "article",
      indexCategory: "trdizin",
      indexes: ["TR Dizin"],
      year: 2026,
      title: "Grafen takviyeli magnezyum kompozitlerin biyomedikal amaçlı üretimi ve biyouyumluluk çalışmaları",
      authors: "Dengiz, E. Ö., & Gürbüz, M.",
      venue: "Niğde Ömer Halisdemir Üniversitesi Mühendislik Bilimleri Dergisi, Sayı 15, ss. 1–9",
      doi: "10.28948/ngumuh.1793201",
      apa: "Dengiz, E. Ö., & Gürbüz, M. (2026). Grafen takviyeli magnezyum kompozitlerin biyomedikal amaçlı üretimi ve biyouyumluluk çalışmaları. Niğde Ömer Halisdemir Üniversitesi Mühendislik Bilimleri Dergisi, (15), 1-9. https://doi.org/10.28948/ngumuh.1793201"
    },
    {
      id: "pub-2",
      type: "article",
      indexCategory: "scie",
      indexes: ["SCI-Expanded", "Scopus"],
      year: 2025,
      title: "Experimental and numerical study on the influence of graphene reinforcement and processing parameters on the mechanical and tribological behavior of magnesium composites",
      authors: "Dengiz, E. Ö., Dengiz, C. G., & Gürbüz, M.",
      venue: "Proceedings of the Institution of Mechanical Engineers, Part L: Journal of Materials: Design and Applications",
      doi: "10.1177/14644207251369076",
      apa: "Dengiz, E. Ö., Dengiz, C. G., & Gürbüz, M. (2025). Experimental and numerical study on the influence of graphene reinforcement and processing parameters on the mechanical and tribological behavior of magnesium composites. Proceedings of the Institution of Mechanical Engineers, Part L: Journal of Materials: Design and Applications. https://doi.org/10.1177/14644207251369076"
    },
    {
      id: "pub-3",
      type: "article",
      indexCategory: "trdizin",
      indexes: ["TR Dizin"],
      year: 2023,
      title: "Şerit Döküm Yöntemiyle Tek Katmanlı ve Çok Katmanlı Yapıda Malzeme Üretimi",
      authors: "Dengiz, E. Ö., & Gürbüz, M.",
      venue: "Karadeniz Fen Bilimleri Dergisi, Cilt 13, Sayı 4, ss. 1807–1823",
      doi: "10.31466/kfbd.1337108",
      apa: "Dengiz, E. Ö., & Gürbüz, M. (2023). Şerit döküm yöntemiyle tek katmanlı ve çok katmanlı yapıda malzeme üretimi. Karadeniz Fen Bilimleri Dergisi, 13(4), 1807-1823. https://doi.org/10.31466/kfbd.1337108"
    },
    {
      id: "pub-4",
      type: "conference",
      indexCategory: "conference",
      indexes: ["Tam Metin Bildiri"],
      year: 2026,
      title: "Şerit Döküm Cihazı Tasarımı ve Üretimi",
      authors: "Dengiz, E. Ö.",
      venue: "20th International Conference on Engineering & Natural Sciences, Ordu, Türkiye, 23–30 Mayıs 2026, ss. 467–476",
      doi: "10.5281/zenodo.20668955",
      apa: "Dengiz, E. Ö. (2026). Şerit döküm cihazı tasarımı ve üretimi. 20th International Conference on Engineering & Natural Sciences, Ordu, Türkiye, 467-476. https://doi.org/10.5281/zenodo.20668955"
    },
    {
      id: "pub-5",
      type: "conference",
      indexCategory: "conference",
      indexes: ["Tam Metin Bildiri"],
      year: 2026,
      title: "Atık Elektropolisaj Karışımı İçerisindeki Metal Partiküllerin Ayrıştırılması ve Geri Kazanımı",
      authors: "Dengiz, E. Ö.",
      venue: "1st International Varna Scientific Research and Innovation Congress, Varna, Bulgaristan, 7–8 Mayıs 2026, ss. 73–82",
      doi: null,
      apa: "Dengiz, E. Ö. (2026). Atık elektropolisaj karışımı içerisindeki metal partiküllerin ayrıştırılması ve geri kazanımı. 1st International Varna Scientific Research and Innovation Congress, Varna, Bulgaristan, 73-82."
    },
    {
      id: "pub-6",
      type: "conference",
      indexCategory: "conference",
      indexes: ["Tam Metin Bildiri"],
      year: 2025,
      title: "Meslek Yüksekokullarında İş Makineleri Bakım ve Onarım Eğitim Müfredatının Sektörel Gereksinimlerle Uyumunun İncelenmesi",
      authors: "Dengiz, E. Ö.",
      venue: "XI. Uluslararası Katılımlı Bakım Teknolojileri Kongresi ve Sergisi, Denizli, Türkiye, 16–18 Ekim 2025",
      doi: null,
      apa: "Dengiz, E. Ö. (2025). Meslek yüksekokullarında iş makineleri bakım ve onarım eğitim müfredatının sektörel gereksinimlerle uyumunun incelenmesi. XI. Uluslararası Katılımlı Bakım Teknolojileri Kongresi ve Sergisi, Denizli, Türkiye."
    },
    {
      id: "pub-7",
      type: "conference",
      indexCategory: "conference",
      indexes: ["Tam Metin Bildiri"],
      year: 2022,
      title: "Improvement of the Hydrophobic Property of PET Powder Made From Waste",
      authors: "Dengiz, E. Ö., & Gürbüz, M.",
      venue: "Cooperation for Climate and Green Deal Symposium, Cilt 1, 24–26 Ekim 2022",
      doi: null,
      apa: "Dengiz, E. Ö., & Gürbüz, M. (2022). Improvement of the hydrophobic property of PET powder made from waste. Cooperation for Climate and Green Deal Symposium, Vol. 1."
    },
    {
      id: "pub-8",
      type: "conference",
      indexCategory: "conference",
      indexes: ["Tam Metin Bildiri"],
      year: 2022,
      title: "Katmanlı Ti64 Tabakalarının Üretimine Yönelik Şerit Döküm Bulamacının Optimizasyonu",
      authors: "Dengiz, E. Ö., & Gürbüz, M.",
      venue: "2nd International Conference on Engineering and Applied Natural Sciences, 15 Ekim 2022",
      doi: null,
      apa: "Dengiz, E. Ö., & Gürbüz, M. (2022). Katmanlı Ti64 tabakalarının üretimine yönelik şerit döküm bulamacının optimizasyonu. 2nd International Conference on Engineering and Applied Natural Sciences."
    },
    {
      id: "pub-9",
      type: "conference",
      indexCategory: "conference",
      indexes: ["Özet Bildiri"],
      year: 2018,
      title: "The Studies on Graphene-Reinforced Metal Matrix Composites",
      authors: "Gürbüz, M., Mutuk, T., Şenel, M. C., Dengiz, E. Ö., & Koç, E.",
      venue: "1st International Symposium on Light Alloys and Composite Materials (ISLAC’18), Türkiye, 22–24 Mart 2018",
      doi: null,
      apa: "Gürbüz, M., Mutuk, T., Şenel, M. C., Dengiz, E. Ö., & Koç, E. (2018). The studies on graphene-reinforced metal matrix composites. 1st International Symposium on Light Alloys and Composite Materials (ISLAC’18), Türkiye."
    },
    {
      id: "pub-10",
      type: "conference",
      indexCategory: "conference",
      indexes: ["Özet Bildiri"],
      year: 2017,
      title: "Effect of the Graphene Addition on Magnesium Composite Properties",
      authors: "Dengiz, E. Ö., & Gürbüz, M.",
      venue: "1st International Conference on Advanced Materials and Manufacturing Technologies, Karabük, Türkiye, 25–27 Ekim 2017",
      doi: null,
      apa: "Dengiz, E. Ö., & Gürbüz, M. (2017). Effect of the graphene addition on magnesium composite properties. 1st International Conference on Advanced Materials and Manufacturing Technologies, Karabük, Türkiye."
    }
  ],

  patents: [
    {
      year: "2026",
      statusTr: "Tescil Edildi",
      statusEn: "Granted Patent",
      registered: true,
      title: "Presleme Sırasında Esneyerek Kendini Koruyan Modüler Toz Kalıplama Sistemi",
      titleEn: "Modular Powder Molding System That Protects Itself by Flexing During Pressing",
      numberLabelTr: "Tescil No",
      numberLabelEn: "Registration No",
      number: "2025/016192",
      typeTr: "Standart Patent Tescili · TÜRKPATENT",
      typeEn: "Standard Patent Registration · TURKPATENT"
    },
    {
      year: "2025",
      statusTr: "Başvuru Yapıldı",
      statusEn: "Patent Application",
      registered: false,
      title: "Trafik Yönlendirme için Orta Refüjde Hareketli ve Taşınabilir Geçiş Rampası Sistemi",
      titleEn: "Movable and Portable Median Crossing Ramp System for Traffic Guidance",
      numberLabelTr: "Durum",
      numberLabelEn: "Status",
      number: "İnceleme / Başvuru",
      typeTr: "Standart Patent Başvurusu",
      typeEn: "Standard Patent Application"
    }
  ],

  projects: [
    { period: "2026 – 2027", title: "Tramvaylar için Boji Presi Tasarımı", fund: "TÜBİTAK 2209-B", category: "2209", roleTr: "Danışman / Proje Ekibi", roleEn: "Advisor / Team", isLead: false },
    { period: "2026 – 2027", title: "Geri Dönüştürülen Titanyumun İHA'nın İniş Takımlarında Kullanılması", fund: "TÜBİTAK 2209-A", category: "2209", roleTr: "Danışman / Proje Ekibi", roleEn: "Advisor / Team", isLead: false },
    { period: "2026 – 2027", title: "Grafen Takviyesi Yapılmış Ti64 Matrisli Kompozitlerin Termal İletkenlik Davranışının Sonlu Elemanlar Yöntemiyle Modellenmesi", fund: "TÜBİTAK 2209-A", category: "2209", roleTr: "Danışman / Proje Ekibi", roleEn: "Advisor / Team", isLead: false },
    { period: "2026 – 2027", title: "Drone Tabanlı Modüler Tırpan Aparatı Tasarlama", fund: "TÜBİTAK 2209-B", category: "2209", roleTr: "Proje Ekibi", roleEn: "Project Team", isLead: false },
    { period: "2025 – 2026", title: "Elektronik Su Tahliye ve Etkin Erken Uyarı Sisteminin Tasarımı ve Üretimi", fund: "TÜBİTAK 2209-B", category: "2209", roleTr: "Danışman / Proje Ekibi", roleEn: "Advisor / Team", isLead: false },
    { period: "2025", title: "DoğaKamp: Geleceği Koru", fund: "TÜBİTAK 4004", category: "edu", roleTr: "Proje Ekibi", roleEn: "Project Team", isLead: false },
    { period: "2024 – 2025", title: "Grafen Takviyesiyle Güçlendirilmiş Ti64 Malzemelerin Şerit Döküm Yöntemiyle Çok Katmanlı Üretimi", fund: "TÜBİTAK 1002", category: "research", roleTr: "Proje Yürütücüsü", roleEn: "Principal Investigator", isLead: true },
    { period: "2023 – 2024", title: "TR83 Bölgesi Genç Akademisyenlerinin Ufuk Avrupa ve Diğer Dış Kaynaklı Bilimsel Program Çağrılarına Başvuru Kapasitesinin Arttırılması", fund: "TÜBİTAK 2237", category: "edu", roleTr: "Proje Ekibi", roleEn: "Project Team", isLead: false },
    { period: "2023 – 2024", title: "Multidisipliner Bilim Kampı", fund: "TÜBİTAK 4004", category: "edu", roleTr: "Proje Ekibi", roleEn: "Project Team", isLead: false },
    { period: "2023 – 2024", title: "Samsun Üniversitesi Havacılık ve Uzay Bilimleri Kampı (SAMÜ-HUB Kamp)", fund: "TÜBİTAK 4004", category: "edu", roleTr: "Proje Ekibi", roleEn: "Project Team", isLead: false },
    { period: "2023 – 2024", title: "Samsun Hava Araçları Bakım Onarım Hizmet Kapasitesinin Güçlendirilmesi ve Özel Sektörle İşbirliklerinin Oluşturulması Projesi", fund: "CB Strateji ve Bütçe Başkanlığı", category: "other", roleTr: "Proje Ekibi", roleEn: "Project Team", isLead: false },
    { period: "2022 – 2024", title: "Şerit Döküm Yöntemiyle Ti64 Kompozitlerin Üretimi ve Karakterizasyonu", fund: "BAP Araştırma Projesi", category: "research", roleTr: "Araştırmacı", roleEn: "Researcher", isLead: false },
    { period: "2022 – 2023", title: "Öğrenci Proje Başvurularına Yönelik Danışmanlık Yetkinliklerinin Geliştirilmesi", fund: "TÜBİTAK 2237", category: "edu", roleTr: "Proje Ekibi", roleEn: "Project Team", isLead: false },
    { period: "2022 – 2023", title: "Şerit Döküm Cihazı Tasarımı ve Üretimi", fund: "TÜBİTAK 2209-B", category: "2209", roleTr: "Danışman / Proje Ekibi", roleEn: "Advisor / Team", isLead: false },
    { period: "2022 – 2023", title: "Grafen Takviyeli Magnezyum Kompozitlerin Biyomedikal Amaçlı Üretimi, Aşınma ve Biyouyumluluk Çalışmaları", fund: "TÜBİTAK 2209-B", category: "2209", roleTr: "Danışman / Proje Ekibi", roleEn: "Advisor / Team", isLead: false },
    { period: "2021 – 2022", title: "Atık Elektropolisaj Karışımı İçerisindeki Metal Partiküllerin Ayrıştırılması ve Geri Kazanımı", fund: "TÜBİTAK 2209-B", category: "2209", roleTr: "Danışman / Proje Ekibi", roleEn: "Advisor / Team", isLead: false },
    { period: "2019 – 2020", title: "Bilim Tarihiyle Gençler Geleceğe Işık Tutuyor", fund: "Gençlik ve Spor Bakanlığı", category: "other", roleTr: "Proje Yürütücüsü", roleEn: "Principal Investigator", isLead: true },
    { period: "2019", title: "Sağlık Bilimleri Alanında TÜBİTAK 1001 Proje Çağrılarına Yönelik Uygulamalı Proje Hazırlama Eğitimi", fund: "TÜBİTAK 2237", category: "edu", roleTr: "Proje Ekibi", roleEn: "Project Team", isLead: false },
    { period: "2019", title: "Tarım Sektöründe Üniversite Sanayi İşbirliğine Yönelik Proje Hazırlama Eğitimi", fund: "TÜBİTAK 2237", category: "edu", roleTr: "Proje Ekibi", roleEn: "Project Team", isLead: false },
    { period: "2017 – 2018", title: "Grafen Takviyeli Magnezyum Kompozitlerin Üretimi ve Karakterizasyonu", fund: "BAP Araştırma Projesi", category: "research", roleTr: "Araştırmacı", roleEn: "Researcher", isLead: false }
  ],

  courseGroups: [
    {
      id: "materials-design",
      icon: "bi-layers",
      titleTr: "Malzeme, İmalat ve Konstrüksiyon",
      titleEn: "Materials, Manufacturing & Design",
      courses: [
        "Malzeme Teknolojisi",
        "İmalat Yöntemleri",
        "Makine Elemanları",
        "Makine Bilimi ve Elemanları",
        "Makine Konstrüksiyonunda Temel İlkeler",
        "Mekanizma Tekniği",
        "Teknolojinin Bilimsel İlkeleri"
      ]
    },
    {
      id: "cad-tech",
      icon: "bi-cpu",
      titleTr: "Bilgisayar Destekli Tasarım ve Çizim",
      titleEn: "Computer-Aided Design & Drawing",
      courses: [
        "Bilgisayar Destekli Çizim I",
        "Bilgisayar Destekli Proje",
        "Makine Resmi I",
        "Teknik Resim",
        "Mesleki Bilgisayar Uygulamaları",
        "Temel Bilgi Teknolojileri"
      ]
    },
    {
      id: "automotive-machinery",
      icon: "bi-truck-front",
      titleTr: "Motor, Otomotiv ve İş Makineleri",
      titleEn: "Engines, Automotive & Heavy Machinery",
      courses: [
        "Motor Teknolojisi",
        "Dizel Motorlar Teknolojisi",
        "Otomotiv Elektriği ve Elektroniği",
        "Yakıtlar ve Yağlar",
        "İş Makineleri-I",
        "İş Makineleri Bakım Onarım-II",
        "Transport Tekniği"
      ]
    },
    {
      id: "ethics-professional",
      icon: "bi-journal-check",
      titleTr: "Araştırma Etiği, Hukuk ve Mesleki Beceriler",
      titleEn: "Research Ethics, Law & Professional Skills",
      courses: [
        "Araştırma Yöntemleri ve Etik",
        "İş Sağlığı ve Güvenliği",
        "İş Hukuku",
        "Mesleki Yabancı Dil"
      ]
    }
  ],

  recognition: [
    {
      badgeTr: "Uluslararası Araştırma Ağı",
      badgeEn: "International Research Network",
      period: "2025 – Devam Ediyor",
      periodEn: "2025 – Present",
      title: "COST Action CA21121 — MecaNano",
      subtitleTr: "European Network for the Mechanics of Matter at the Nano-Scale · Çalışma Grubu Üyesi",
      subtitleEn: "European Network for the Mechanics of Matter at the Nano-Scale · Working Group Member",
      url: "https://mecanano.com/",
      icon: "bi-globe-europe-africa"
    },
    {
      badgeTr: "Akademik Burs",
      badgeEn: "Academic Fellowship",
      period: "2018 – 2020",
      periodEn: "2018 – 2020",
      title: "TÜBİTAK Münir Birsel Bursu",
      subtitleTr: "TÜBİTAK Lisansüstü Burs Programı",
      subtitleEn: "TÜBİTAK Graduate Scholarship Program",
      url: null,
      icon: "bi-award-fill"
    },
    {
      badgeTr: "Jüri Üyeliği",
      badgeEn: "Jury Membership",
      period: "Nisan 2026",
      periodEn: "April 2026",
      title: "Samsun Üniversitesi IDEATON & Girişimcilik Zirvesi",
      subtitleTr: "Yarışma Değerlendirme Jürisi",
      subtitleEn: "Competition Evaluation Jury",
      url: null,
      icon: "bi-trophy-fill"
    }
  ]
};