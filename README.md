# Galatasaray SK — UI/UX Redesign Concept 🦁

> ⚠️ **DISCLAIMER / YASAL UYARI**
>
> **Bu proje Galatasaray Spor Kulübü A.Ş. ile hiçbir resmi bağlantısı olmayan, tamamen bağımsız bir fan projesidir.**
> Bu site Galatasaray'ın resmi web sitesi **değildir**. Resmi web sitesine [galatasaray.org](https://galatasaray.org) adresinden ulaşabilirsiniz.
>
> **This project has NO official affiliation with Galatasaray Spor Kulübü A.Ş.**
> This is NOT the official Galatasaray website. Visit [galatasaray.org](https://galatasaray.org) for the official site.
>
> Bu proje; **eğitim, kişisel gelişim ve portföy** amacıyla hazırlanmış bir UI/UX modernizasyon konsept çalışmasıdır.
> Galatasaray markası, logosu ve ticari unvanı Galatasaray Spor Kulübü A.Ş.'ye aittir. Tüm hakları saklıdır.
> Burada kullanılan marka ve görseller yalnızca referans amaçlıdır, ticari bir amaç güdülmemektedir.

---

## 🎓 Proje Hakkında / About This Project

Bu repo, **Next.js** ve **Tailwind CSS** öğrenme sürecinde, mevcut bir spor kulübü web sitesini referans alarak hazırlanmış bir **UI/UX konsept yeniden tasarım** çalışmasıdır.

This repository is a **personal learning & portfolio project** — a UI/UX redesign concept built while learning Next.js and Tailwind CSS, using an existing sports club website as a reference.

**Amaç / Purpose:**
- 🎯 Frontend geliştirme becerilerini pratik bir proje üzerinde uygulamak
- 📚 Next.js App Router, TypeScript ve modern CSS sistem tasarımını öğrenmek
- 💼 Portföy için gerçekçi bir UI/UX modernizasyon örneği oluşturmak
- 🔬 Komponent tabanlı mimari ve responsive tasarım pratiği yapmak

---

## ✨ Neler Modernize Edildi?

| Alan | Referans Yaklaşım | Bu Konsept |
|------|------|------|
| **Header** | Statik navigasyon | Sticky + mega menü + scroll efekti + mobil hamburger |
| **Hero** | Küçük slider | Sinematik tam genişlik hero + öne çıkan haberler |
| **Maç Merkezi** | Basit takvim widget | Canlı geri sayım + önceki sonuç + yaklaşan maçlar |
| **Haberler** | Grid ızgara | Büyük öne çıkan + kategori filtresi + modern kartlar |
| **Branşlar** | Metin listesi | Premium ikonlu kartlar + mobil swipe |
| **GSTV** | Küçük video kutusu | Öne çıkan video + video listesi + tag filtreleri |
| **GSPlus** | Logo görseli | Premium üyelik bölümü + avantajlar + animasyon |
| **GSStore** | — | Ürün kartları + promosyon banner |
| **Footer** | Basit linkler | Newsletter + 5 sütun + sosyal medya |
| **Mobil** | Zayıf | Sticky alt nav + swipe scroll + tam responsive |

---

## 🎨 Renk Sistemi

```css
--gs-red:        #8B1A1A  /* Galatasaray Kırmızı */
--gs-red-dark:   #6B1010  /* Koyu Kırmızı */
--gs-red-deep:   #4A0A0A  /* Derin Bordo */
--gs-gold:       #E8A000  /* Galatasaray Altını */
--gs-gold-light: #F5B800  /* Açık Altın */
--gs-gold-dark:  #B87800  /* Koyu Altın */
--gs-black:      #0A0A0A  /* Ana Arka Plan */
```

---

## 🏗 Bileşen Mimarisi

```
src/
├── app/
│   ├── globals.css         # Renk sistemi, animasyonlar, utility classes
│   ├── layout.tsx          # SEO metadata, Google Fonts
│   └── page.tsx            # Ana sayfa — tüm bileşenlerin bir araya getirildiği yer
├── components/
│   ├── TopUtilityBar.tsx   # Sosyal medya, dil seçici, hızlı linkler
│   ├── MainHeader.tsx      # Sticky header, mega menü, mobil menü
│   ├── HeroSlider.tsx      # Sinematik hero slayt + öne çıkan başlıklar
│   ├── QuickAccessBar.tsx  # Hızlı erişim çubuğu (7 link)
│   ├── MatchCenter.tsx     # Maç merkezi + canlı geri sayım + fikstür
│   ├── NewsSection.tsx     # Haberler + kategori filtresi
│   ├── CampaignSection.tsx # GSPara + Üyelik kampanya kartları
│   ├── BranchesSection.tsx # 9 branş kartı + mobil swipe
│   ├── GSTVSection.tsx     # Video bölümü + GSTV markası
│   ├── GSPlusSection.tsx   # Premium üyelik + animasyonlu görsel
│   ├── GSStoreSection.tsx  # Mağaza ürünleri + banner
│   ├── HeritageSection.tsx # Tarihçe istatistikleri + timeline
│   ├── SearchSection.tsx   # Haber arama formu
│   ├── SponsorsSection.tsx # Sponsor logo grid
│   ├── Footer.tsx          # Newsletter + linkler + sosyal medya
│   └── MobileBottomNav.tsx # Mobil alt navigasyon
└── lib/
    └── mockData.ts         # Tüm mock veriler (Türkçe)
```

---

## 🚀 Kurulum ve Çalıştırma

```bash
# Projeyi klonla
git clone https://github.com/<your-username>/galatasaray-redesign.git
cd galatasaray-redesign

# Bağımlılıkları yükle
npm install

# Geliştirme sunucusunu başlat
npm run dev
```

Tarayıcıda aç: **http://localhost:3000**

---

## ⚡ Teknik Stack

- **Framework**: Next.js 16 (App Router)
- **Styling**: Tailwind CSS v4 + Custom CSS Design System
- **Language**: TypeScript
- **Animations**: CSS animations (lightweight & premium)
- **Accessibility**: ARIA labels, focus states, semantic HTML
- **SEO**: Meta tags, Open Graph
- **Performance**: Skeleton loading, lazy patterns, no heavy dependencies

---

## 📱 Responsive Tasarım

- **Desktop (1400px+)**: Tam genişlik, çok sütunlu layoutlar
- **Tablet (768–1399px)**: 2 sütunlu kartlar, kompakt navigasyon
- **Mobile (<768px)**: Hamburger menü, tek sütun, swipe scroll, sticky alt nav

---

## 📄 Lisans / License

Bu proje **MIT Lisansı** ile lisanslanmıştır — ancak **Galatasaray markası ve logosu** Galatasaray Spor Kulübü A.Ş.'ye aittir ve bu lisansın kapsamı dışındadır.

This project is licensed under the **MIT License** — however, the **Galatasaray brand name and logo** belong to Galatasaray Spor Kulübü A.Ş. and are NOT covered by this license.

---

> 🔗 **Galatasaray'ın resmi web sitesi:** [galatasaray.org](https://galatasaray.org)
> 📌 *Bu proje yalnızca eğitim ve kişisel gelişim amacıyla oluşturulmuştur. Ticari bir amaç güdülmemektedir.*
