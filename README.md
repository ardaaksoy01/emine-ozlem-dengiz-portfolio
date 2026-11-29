# Dr. Öğr. Üyesi Emine Özlem Dengiz — Kurumsal Akademik Portfolyo

**Samsun Üniversitesi**, Mühendislik ve Doğa Bilimleri Fakültesi, Makine Mühendisliği Bölümü (Konstrüksiyon ve İmalat Anabilim Dalı) öğretim üyesi ve Fakülte Dekan Yardımcısı **Dr. Öğr. Üyesi Emine Özlem Dengiz** için **AVESİS** verileri temel alınarak geliştirilen kurumsal ve iş temalı kişisel akademik portfolyo web sitesi.

## Tasarım ve Kurumsal Kimlik Özellikleri
- **Samsun Üniversitesi Kurumsal Renk Paleti:** Resmi kurumsal kimlik kılavuzundaki renk kodları esas alınmıştır:
  - Kurumsal Lacivert: `#044074`
  - Kurumsal Turkuaz: `#1C7373`
  - Kurumsal Kırmızı: `#BB001B`
- **Teknoloji Yığını:** HTML5, CSS3, Vanilla JavaScript (ES6+), **Bootstrap 5.3.3** ve Bootstrap Icons.
- **Kullanılan Bootstrap 5 Bileşenleri:** Responsive Grid, Sticky Navbar & ScrollSpy, Nav Pills (Özgeçmiş sekmeleri), Accordion (24 ders grubu), Modal (Yeni Duyuru Ekleme & İletişim Onayı), Toast bildirimleri ve Client-side Form Validation (`needs-validation`).

## Dinamik Haberler & Duyurular Sistemi
Sitenin **Haberler ve Güncel Duyurular (`#haberler`)** bölümü, yeni bilgi ve duyuruların site HTML kodunu değiştirmeden sürekli güncel kalabilmesi için tasarlanmıştır:
1. **Otomatik JSON Akışı (`data/news.json`):** Sayfa her açıldığında ve arka planda periyodik olarak `data/news.json` kaynağını kontrol eder; ek olarak **"Şimdi Yenile"** butonu ile anlık yenilenebilir.
2. **En Yeni Üstte & Canlı Manşet Bandı:** Yeni eklenen veya sabitlenen duyurular otomatik olarak en üstte ve sayfanın üstündeki **"GÜNCEL"** şeridinde görünür.
3. **Hızlı Duyuru Yayınlama:** **"Yeni Haber / Duyuru Ekle"** penceresi üzerinden kategori ve tarih seçilerek anında yeni duyuru eklenebilir.

## Proje Klasör Yapısı
```text
emine-ozlem-dengiz-portfolio/
├── index.html               # Ana sayfa ve Bootstrap 5 bileşenleri
├── css/
│   └── style.css            # SAMÜ kurumsal renk sistemi, responsive ve print CV stilleri
├── data/
│   └── news.json            # Dinamik haberler ve güncel duyurular veri akışı
├── js/
│   ├── data.js              # Doğrulanmış AVESİS akademik veri katmanı
│   ├── i18n.js              # Türkçe / İngilizce (TR / EN) arayüz çevirileri
│   └── main.js              # Dinamik haber motoru, filtreler, arama ve APA kopyalama
├── assets/
│   └── avatar-fallback.svg  # SAMÜ kurumsal renklerinde yedek monogram görseli
├── .gitignore
└── README.md
```

## Çalıştırma
- `index.html` dosyasını doğrudan tarayıcıda açarak veya VS Code **Live Server** ile çalıştırabilirsiniz.
- Tüm akademik bilgiler `https://avesis.samsun.edu.tr/eozlem.dengiz` resmi profilinden derlenmiştir.