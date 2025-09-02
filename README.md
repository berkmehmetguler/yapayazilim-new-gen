# YAPAYAZILIM - Yapay Zeka Çözümleri Landing Page

Bu proje, YAPAYAZILIM adında yapay zeka çözümleri sunan bir teknoloji şirketinin landing page'idir. Modern web teknolojileri kullanılarak geliştirilmiştir.

## 🚀 Özellikler

- **Modern Tasarım**: Tailwind CSS ve Framer Motion ile oluşturulmuş responsive tasarım
- **Yapay Zeka Odaklı**: AI çözümleri ve servisleri için optimize edilmiş içerik
- **Türkçe Dil Desteği**: Tamamen Türkçe içerik ve arayüz
- **SEO Optimizasyonu**: Meta tags, Open Graph ve Twitter Cards desteği
- **Performans**: Next.js 15 ile optimize edilmiş performans
- **Erişilebilirlik**: WCAG standartlarına uygun tasarım

## 🛠️ Teknolojiler

- **Frontend Framework**: Next.js 15
- **Styling**: Tailwind CSS
- **Animations**: Framer Motion
- **UI Components**: Radix UI
- **Type Safety**: TypeScript
- **Icons**: Lucide React
- **Forms**: React Hook Form + Zod

## 📱 Sayfa Bölümleri

1. **Hero Section**: Ana başlık ve CTA butonu
2. **Social Proof**: Güvenilir şirketler
3. **Features**: AI çözümleri ve özellikler
4. **Testimonials**: Müşteri referansları
5. **Pricing**: Fiyatlandırma planları
6. **About**: Şirket hakkında bilgiler
7. **FAQ**: Sıkça sorulan sorular
8. **Contact**: İletişim formu ve bilgileri
9. **Footer**: Alt bilgiler ve linkler

## 🚀 Kurulum

1. Projeyi klonlayın:
```bash
git clone https://github.com/your-username/yapayazilim-landing.git
cd yapayazilim-landing
```

2. Bağımlılıkları yükleyin:
```bash
npm install
# veya
yarn install
# veya
pnpm install
```

3. Geliştirme sunucusunu başlatın:
```bash
npm run dev
# veya
yarn dev
# veya
pnpm dev
```

4. Tarayıcınızda [http://localhost:3000](http://localhost:3000) adresini açın.

## 🏗️ Build

Production build için:

```bash
npm run build
npm start
```

## 📁 Proje Yapısı

```
yapayazilim-landing/
├── app/                    # Next.js app router
│   ├── globals.css        # Global stiller
│   ├── layout.tsx         # Root layout
│   └── page.tsx           # Ana sayfa
├── components/             # React bileşenleri
│   ├── ui/                # UI bileşenleri
│   ├── hero-section.tsx   # Hero bölümü
│   ├── about-section.tsx  # Hakkımızda bölümü
│   ├── contact-section.tsx # İletişim bölümü
│   └── ...                # Diğer bileşenler
├── public/                 # Statik dosyalar
│   ├── images/            # Görseller
│   └── logos/             # Logo dosyaları
└── styles/                 # Ek stiller
```

## 🎨 Özelleştirme

### Renkler
Tailwind CSS config dosyasında primary, secondary ve diğer renkleri özelleştirebilirsiniz:

```typescript
// tailwind.config.ts
colors: {
  primary: {
    DEFAULT: "hsl(var(--primary))",
    foreground: "hsl(var(--primary-foreground))",
    // ...
  }
}
```

### İçerik
Tüm metin içerikleri ilgili component dosyalarında bulunur. Türkçe metinleri değiştirerek içeriği güncelleyebilirsiniz.

## 📊 SEO ve Meta Tags

Proje, arama motoru optimizasyonu için gerekli tüm meta tag'leri içerir:

- Title ve Description
- Open Graph tags
- Twitter Cards
- Keywords
- Robots meta tag

## 🌐 Çoklu Dil Desteği

Şu anda sadece Türkçe dil desteği bulunmaktadır. Çoklu dil desteği eklemek için:

1. `locales` klasörü oluşturun
2. Her dil için translation dosyaları ekleyin
3. `next-intl` gibi bir internationalization kütüphanesi kullanın

## 📱 Responsive Tasarım

Tüm bileşenler mobil, tablet ve desktop cihazlar için optimize edilmiştir:

- Mobile-first approach
- Tailwind CSS responsive utilities
- Flexible grid layouts
- Touch-friendly interactions

## 🔧 Geliştirme

### Yeni Bölüm Ekleme

1. `components/` klasöründe yeni component oluşturun
2. `app/page.tsx` dosyasına import edin
3. `AnimatedSection` ile sarmalayın
4. Gerekli CSS stillerini ekleyin

### Yeni Özellik Ekleme

1. İlgili component dosyasını bulun
2. Yeni özelliği ekleyin
3. TypeScript tiplerini güncelleyin
4. Test edin

## 🚀 Deployment

### Vercel (Önerilen)

1. Vercel hesabınıza giriş yapın
2. GitHub repository'nizi bağlayın
3. Otomatik deployment için ayarlayın

### Diğer Platformlar

- **Netlify**: `netlify.toml` dosyası ekleyin
- **AWS Amplify**: Amplify Console kullanın
- **Docker**: `Dockerfile` oluşturun

## 📈 Analytics

Proje Vercel Analytics ile entegre edilmiştir. Ek analytics servisleri eklemek için:

1. Google Analytics
2. Hotjar
3. Mixpanel
4. Custom analytics

## 🔒 Güvenlik

- HTTPS zorunlu
- CSP headers
- XSS koruması
- CSRF koruması

## 📝 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 🤝 Katkıda Bulunma

1. Fork yapın
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit yapın (`git commit -m 'Add amazing feature'`)
4. Push yapın (`git push origin feature/amazing-feature`)
5. Pull Request oluşturun

## 📞 İletişim

- **Website**: [yapayazilim.com](https://yapayazilim.com)
- **Email**: info@yapayazilim.com
- **Telefon**: +90 (212) 555 0123

## 🙏 Teşekkürler

Bu proje aşağıdaki açık kaynak projelerden ilham almıştır:

- [Next.js](https://nextjs.org/)
- [Tailwind CSS](https://tailwindcss.com/)
- [Radix UI](https://www.radix-ui.com/)
- [Framer Motion](https://www.framer.com/motion/)

---

**YAPAYAZILIM** - Yapay Zeka ile Geleceği Şekillendirin 🚀
