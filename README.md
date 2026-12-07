# wingwire-web

> **WingWire'ın canlı sitesi: https://hamaratlabs.com/wingwire** (ürün kaydı: https://hamaratlabs.com/uretiyorum/wingwire).
> Bu tanıtım sayfası 2026-10-20'de hamaratlabs.com içine taşındı (`hamaratlabs-web/src/wingwire-site/`).
> Bu repo ilk bağımsız sürümün kaynağı olarak duruyor; eski ayrı alan adı artık kullanılmıyor.

WingWire, kendi yapay zekâ ajanına Android'den bağlanmanı sağlayan uygulama: sohbet et, onay ver, gerekince ajan seni arasın. Bu repo yalnız tek sayfalık landing page'i içerir (uygulama henüz yayında değil; sayfadaki "Yakında" düğmeleri bilinçli olarak tıklanmaz).

## Yığın

- Vite 6 + React 19 (`@vitejs/plugin-react`), ESLint 9 (flat config). Router yok, tek sayfa.
- Fontlar kendi sunucumuzdan, `@fontsource` ile (Google Fonts çağrısı yok): Sora 700 (wordmark), Plus Jakarta Sans 400–800 (gövde/başlık), JetBrains Mono 400/500 (sistem etiketleri). latin + latin-ext (Türkçe harfler) dahil.
- Renkler Android uygulamasının temasından (`ui/theme/Theme.kt`); değişkenler `src/index.css` başında.

## Yapı

- `src/App.jsx`: navbar, hero, akış şeridi (`#nasil-calisir`), canlı oturum + yetenekler (`#neler-yapar`), footer
- `src/data.js`: ürün metni (hamaratlabs.com'daki WingWire kaydıyla aynı)
- `src/WingWireIcon.jsx`: uygulama ikonu (SVG, Apple squircle)
- `src/components/CrystalizedBall/`: hero'daki küre (hamaratlabs-web'den birebir)
- `public/favicon.svg`: `WingWireIcon.jsx`'ten üretilir, elle düzenleme
- `public/wingwire_app_icon.png`: apple-touch-icon ve og görseli
- `public/CNAME`: özel alan adı

## Komutlar

```sh
npm install
npm run dev      # yerel geliştirme sunucusu
npm run lint     # ESLint
npm run build    # dist/ üretir
npm run preview  # dist/'i yerelde sunar
npm run icons    # public/favicon.svg'yi WingWireIcon.jsx'ten yeniden üretir
```

## Yayın (GitHub Actions → Pages)

`main` dalına her push, `.github/workflows/deploy.yml` iş akışını çalıştırır: `npm ci` → `npm run build` (`BASE_PATH=/`) → `dist/index.html`'i `404.html` olarak kopyalar → `actions/upload-pages-artifact@v3` → `actions/deploy-pages@v4`.

Repo ayarlarında **Settings → Pages → Source: GitHub Actions** seçili olmalı.

## Alan adı

`public/CNAME` içeriği `wingwire.hamaratlabs.com`. DNS'te `wingwire` için `hamarat52.github.io`'ya işaret eden bir CNAME kaydı gerekir. Kayıt doğrulandıktan sonra Pages ayarlarında "Enforce HTTPS" açılmalı.

QA ekran görüntüleri: `docs/qa/wingwire-bagimsiz-site/`.
