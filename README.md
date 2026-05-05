# Hepsiburada Test Otomasyonu

Bu proje, Hepsiburada üzerinde web ve mobil platformlar için end-to-end test otomasyonu içermektedir.

## Amaç

Login olmadan ürün sepete ekleme akışını web (Playwright) ve mobil (Maestro) platformlarda otomatik olarak test etmek.

## Test Senaryosu

1. Ana sayfa açılır
2. İlk ürün detay sayfasına gidilir
3. "Sepete Ekle" butonuna tıklanır
4. Login olmadan devam edilir
5. Sepette ürün adı ve fiyatının görüntülendiği doğrulanır

## Proje Yapısı
hepsiburada-tests/
├── pages/
│   ├── HomePage.ts          # Ana sayfa aksiyonları
│   ├── ProductDetailPage.ts # Ürün detay sayfası aksiyonları
│   └── CartPage.ts          # Sepet sayfası aksiyonları
├── tests/
│   └── cart.spec.ts         # Web test senaryosu
├── maestro/
│   └── hepsiburada-cart.yaml # Mobil test senaryosu
└── playwright.config.ts
## Web Testi — Playwright

### Kurulum

```bash
npm install
npx playwright install
```

### Çalıştırma

```bash
npx playwright test --headed
```

## Mobil Testi — Maestro

### Gereksinimler

- Android Studio + Emulator (Pixel 4, API 30)
- Maestro CLI
- Hepsiburada APK yüklü

### Kurulum

```bash
# Maestro kur
curl -Ls "https://get.maestro.mobile.dev" | bash

# Android SDK path'ini ayarla
export ANDROID_HOME=~/AppData/Local/Android/Sdk
export PATH=$PATH:$ANDROID_HOME/platform-tools
```

### Çalıştırma

```bash
maestro test maestro/hepsiburada-cart.yaml
```

## Dinamik Elementlere Yaklaşım

**Web:** Hepsiburada ana sayfası dinamik ürünler listelediğinden `first()` ve `nth(0)` ile ilk elemana ulaşıldı. Fiyat doğrulamasında sabit değer yerine `toBeVisible()` kullanıldı.

**Mobil:** Ana sayfa her açılışta farklı ürünler gösterdiğinden koordinat bazlı (`point`) tıklama kullanıldı. Fiyat doğrulamasında sabit değer yerine `.*TL` regex'i kullanıldı.

## Web ve Mobil Otomasyon Farkları

| | Web (Playwright) | Mobil (Maestro) |
|---|---|---|
| Araç | Playwright | Maestro |
| Dil | TypeScript | YAML |
| Yapı | POM (Page Object Model) | Flow tabanlı |
| Selector | CSS, role, text | id, text, koordinat |
| Yeni sekme | `waitForEvent('popup')` | Desteklenmiyor |
| Scroll | Otomatik | Manuel (`scroll`, `scrollUntilVisible`) |
| Login bypass | `getByText` ile buton tıklama | `optional: true` ile esnek akış |