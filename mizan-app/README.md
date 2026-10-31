# Mizan App — Pazaryeri Finans İşletim Sistemi (MVP)

Bu klasör, araştırma dosyasındaki stratejiyi hayata geçiren **çalışan bir full-stack MVP prototipidir**. Amaç; pazaryeri satıcısının komisyon, iade, kargo, stopaj ve hakediş mutabakatını, e-belge akışını ve mali müşavir işbirliğini tek ekranda göstermek.

> **Durum:** Demo/prototip. Gerçek GİB, Trendyol, Hepsiburada, banka veya ödeme sağlayıcı entegrasyonu içermez. Tüm dış servisler seed verisiyle simüle edilir.

---

## 1. Hızlı başlangıç

```bash
cd mizan-app
npm install

# .env dosyasını oluştur (örnekten kopyala)
# Windows PowerShell:
Copy-Item .env.example .env

npx prisma db push
npm run db:seed
npm run dev
```

Aç: **http://localhost:3000**

Port 3000 doluysa:

```bash
npm run dev -- -p 3005
```

### Demo hesapları

| Rol | E-posta | Şifre |
|---|---|---|
| Satıcı | `owner@atlas.demo` | `demo1234` |
| Mali müşavir | `merve@mizan.demo` | `demo1234` |

Giriş ekranındaki **“Satıcı demo”** ve **“Mali müşavir demo”** butonları da tek tıkla giriş yapar.

---

## 2. Neler çalışıyor?

### Satıcı paneli

- **Genel Bakış:** Net satış, tahmini kâr, KDV, eksik fatura, mutabakat farkı, nakit girişi; pazaryeri dağılımı, en kârlı ürünler, öncelikli işler, banka hareketleri.
- **Sipariş & Mutabakat:** Trendyol/Hepsiburada siparişleri; brüt, hakediş, fark ve durum; filtreleme; fatura kesme; fark onaylama; sipariş detayında satır bazında mutabakat.
- **Faturalar:** Fatura listesi, e-Fatura/e-Arşiv durumu, KDV, eksik fatura kuyruğu, toplu fatura oluşturma.
- **Entegrasyonlar:** Pazaryeri bağlantı durumu, son senkronizasyon, demo senkron butonu; banka/e-belge/muhasebe entegrasyonları için yol haritası.
- **Ayarlar:** Firma/kullanıcı bilgisi, demo plan, CSV dışa aktarma, üretim öncesi uyum notları.

### Mali müşavir paneli

- **Müşteri Portalı:** Müşteri listesi, eksik/onay bekleyen belgeler, KDV ve satış özeti.
- **Belge kuyruğu:** Onay bekleyen belgeleri tek tıkla onaylama.
- **Müşteri detayı:** Belge durumu, vergi dönemleri, faturalar, müşteri metrikleri, CSV dışa aktarma.

### Altyapı

- SQLite + Prisma veri modeli (üretimde PostgreSQL’e geçilebilir).
- JWT tabanlı oturum (HttpOnly cookie), rol bazlı erişim.
- Sunucu taraflı `proxy.ts` ile korumalı rotalar.
- Mutabakat motoru ve birim testleri (8 test).
- CSV dışa aktarma API’leri.
- Responsive Tailwind UI; mobilde yatay navigasyon.

---

## 3. Ekranlar

| Rota | Açıklama |
|---|---|
| `/` | Pazarlama/landing sayfası |
| `/login` | Demo giriş |
| `/dashboard` | Satıcı genel bakış (mali müşavir `/accountant`’a yönlenir) |
| `/orders` | Sipariş ve mutabakat listesi |
| `/orders/[id]` | Sipariş detayı, mutabakat kırılımı, fatura |
| `/invoices` | Fatura listesi ve eksik fatura kuyruğu |
| `/integrations` | Entegrasyon durumu |
| `/settings` | Ayarlar, veri dışa aktarma |
| `/accountant` | Mali müşavir müşteri portalı |
| `/accountant/clients/[id]` | Müşteri detayı |
| `/api/health` | Sağlık kontrolü |
| `/api/export/orders?companyId=...` | Sipariş CSV |
| `/api/export/invoices?companyId=...` | Fatura CSV |

---

## 4. Klasör yapısı

```
mizan-app/
├─ prisma/
│  ├─ schema.prisma          # Tenant, Company, Order, Settlement, Invoice, Document...
│  └─ seed.ts                # Gerçekçi demo verisi (48 sipariş, 6 settlement, 11 belge)
├─ src/
│  ├─ app/
│  │  ├─ (app)/              # Korumalı uygulama rotaları
│  │  ├─ api/                # Health + CSV export
│  │  ├─ login/
│  │  ├─ layout.tsx
│  │  └─ page.tsx            # Landing
│  ├─ components/
│  │  ├─ dashboard/          # Satıcı ve mali müşavir dashboardları
│  │  ├─ ui.tsx              # Card, Badge, StatCard, PageHeader...
│  │  ├─ sidebar.tsx
│  │  ├─ app-shell.tsx
│  │  └─ status-badge.tsx
│  ├─ lib/
│  │  ├─ actions/            # Server actions (fatura, mutabakat, belge, entegrasyon, auth)
│  │  ├─ domain/
│  │  │  ├─ reconciliation.ts # Mutabakat kuralları
│  │  │  ├─ metrics.ts        # Dashboard metrikleri
│  │  │  └─ reconciliation.test.ts
│  │  ├─ auth.ts
│  │  ├─ db.ts
│  │  ├─ queries.ts
│  │  ├─ money.ts
│  │  ├─ constants.ts
│  │  └─ csv.ts
│  └─ proxy.ts               # Route koruması
├─ scripts/
│  ├─ check.ts               # Seed sonrası hızlı veri kontrolü
│  ├─ make-token.ts          # Lokal test için JWT üretir
│  ├─ test-login.mjs         # Login smoke test
│  └─ test-actions.mjs       # Fatura/onay/senkron smoke test
└─ vitest.config.mts
```

---

## 5. Mutabakat mantığı

`src/lib/domain/reconciliation.ts` içindeki motor, siparişin **beklenen hakedişini** pazaryeri kurallarından hesaplar:

```
Beklenen hakediş =
  brüt satış
  - iade
  - beklenen komisyon
  - beklenen kargo
  - beklenen stopaj
  + diğer düzeltmeler
```

Sonra pazaryeri ekstresindeki gerçek satırlarla karşılaştırır:

- **MATCHED:** Fark yok.
- **VARIANCE:** Komisyon, kargo, stopaj, iade veya diğer kesinti farkı var.
- **MISSING_INVOICE:** Sipariş var, fatura yok.
- **PENDING:** Hakediş satırı yok.
- **APPROVED:** Fark manuel onaylandı.

Seed verisinde bilinçli olarak 5 farklı senaryo vardır:

1. Komisyon 5 TL fazla.
2. Kargo 12 TL fazla.
3. İade hakedişe yansımamış.
4. Stopaj satırı eksik.
5. Komisyon 3 TL eksik.

Testler:

```bash
npm test
```

---

## 6. Komutlar

| Komut | Açıklama |
|---|---|
| `npm run dev` | Geliştirme sunucusu |
| `npm run build` | Prisma generate + production build |
| `npm start` | Production sunucu |
| `npm run typecheck` | TypeScript kontrolü |
| `npm test` | Vitest birim testleri |
| `npm run db:push` | Prisma şemasını SQLite’a uygula |
| `npm run db:seed` | Demo verisini yükle |
| `npm run db:reset` | Veritabanını sıfırla + seed |

> Bellek kısıtlı bir makinede build “JavaScript heap out of memory” verirse:
> PowerShell: `$env:NODE_OPTIONS="--max-old-space-size=2048"; npm run build`

Smoke testleri (dev sunucusu açıkken):

```bash
npx tsx scripts/check.ts
node scripts/test-login.mjs http://localhost:3000 owner@atlas.demo demo1234
node scripts/test-actions.mjs http://localhost:3000
```

> `test-actions.mjs` demo verisini değiştirir (fatura/onay). Sonrasında `npm run db:seed` ile sıfırlayın.

---

## 7. CI (GitHub Actions)

[`.github/workflows/ci.yml`](../.github/workflows/ci.yml) her `push` ve `pull request` (main) ile manuel tetiklemede çalışır.

İki iş var:

**1. `quality` — Typecheck & tests**
- `npm ci` (lockfile’dan temiz kurulum)
- `npx prisma generate`
- `npm run typecheck`
- `npm test`

**2. `build` — Production build & smoke test** (`quality` başarılı olursa)
- `npm ci`
- `npx prisma db push` + `npm run db:seed` (CI’a özel `file:./ci.db`)
- `npm run build` (`NODE_OPTIONS=--max-old-space-size=2048`)
- `npm start -- -p 3123` ile sunucuyu ayağa kaldırıp `/api/health` 200 dönene kadar bekler (40 sn)
- Başarısız olursa `server.log` artefakt olarak yüklenir

Ortam değişkenleri workflow içinde tanımlıdır; repoda `.env` yoktur ve gerekmez:

| Değişken | Değer |
|---|---|
| `DATABASE_URL` | `file:./ci.db` (yalnızca CI) |
| `AUTH_SECRET` | CI’a özel sahte değer |
| `NEXT_TELEMETRY_DISABLED` | `1` |

Aynı kontrolleri lokalde çalıştırmak için:

```bash
npm run typecheck
npm test
```

> Not: CI’daki `ci.db` ve `server.log` git’e girmez (`*.db`, `*.log` ignore listesinde).

### Dependabot

[`.github/dependabot.yml`](../.github/dependabot.yml) haftalık bağımlılık güncellemesi açar.

| Ayar | Değer |
|---|---|
| Zamanlama | Pazartesi 06:00 (Europe/Istanbul) |
| setup-node sürümü | Node 24 (LTS Krypton) |
| npm dizini | `/mizan-app` |
| GitHub Actions dizini | `/` |
| Açık PR limiti | npm 5, actions 3 |
| Cooldown | patch 2 gün, minor 5, major 14 (güvenlik yamaları hariç) |

**Gruplama:** minor+patch güncellemeleri tek PR’da toplanır (`npm-production-minor-patch`, `npm-development-minor-patch`, `github-actions-all`). Güvenlik güncellemeleri ayrı grupta.

**Bilinçli olarak kapatılan major’lar:** `prisma`, `@prisma/client`, `tailwindcss`, `typescript`, `@types/node`. Bunlar elle migration gerektiriyor — Tailwind 4 PostCSS plugin’i ayrı pakete taşıdı, Prisma 7 client/config yapısını değiştirdi, TypeScript 7 native derleyiciye geçti. İlk Dependabot turunda bu PR’lar açıldı ve CI build’i gerçekten kırdı; sonra `ignore` kuralı eklendi.

`@types/node` ayrı bir gerekçeyle kapalı: tip tanımları **desteklenen en eski** Node sürümünü yansıtmalı. `@types/node` 26’ya çıkmak, Node 26’da var olup Node 24’te olmayan API’lerin derlemeden geçmesine ve production’da patlamasına yol açar. Proje `engines.node >= 24.0.0` ile sabitlendi, CI da Node 24 kullanıyor.

> DİKKAT: `ignore` kuralı güvenlik güncellemelerini de kapsar. Bu paketlerde major gerektiren bir CVE çıkarsa Dependabot PR açmaz; `npm audit` ile manuel takip edilmeli.

---

## 8. Demo vs üretim

| Alan | Demo | Üretim için sonraki adım |
|---|---|---|
| GİB e-Fatura/e-Arşiv | Seed + “SENT” durumu | Lisanslı Özel Entegratör API’si (white-label) |
| Trendyol/Hepsiburada | Seed verisi | Resmi API başvurusu + adaptörler |
| Banka | CSV/demo hareketler | Kobaküs/Finberg açık bankacılık |
| Muhasebe yazılımı | CSV dışa aktarma | Luca/Zirve/Logo/Uyumsoft API/CSV şablonları |
| Auth | Demo JWT + e-posta/şifre | Auth.js/NextAuth + MFA + SSO |
| Ödeme | Yok | iyzico/PayTR abonelik + dunning |
| AI/OCR | Yok | Fiş/fatura OCR + sınıflandırma + insan onayı |
| KVKK | Temel | VERBIS, veri ikametgahı, DPIA, alt işleyen sözleşmeleri |
| Test | 8 birim testi | Entegrasyon/E2E + yük testi |
| Veritabanı | SQLite | PostgreSQL + yedekleme/DR |

---

## 9. Bilinen sınırlar

- Seed verisi **36 Atlas siparişi + 12 mali müşavir müşterisi siparişi** içerir; gerçek pazaryeri API’si yoktur.
- Fatura numarası üretimi demo amaçlıdır; GİB’e gönderim yapılmaz.
- Mali müşavir portalı, müşteri belgelerini gösterir; gerçek dosya yükleme/OCR yoktur.
- CSV dışa aktarma çalışır; muhasebe yazılımlarına doğrudan API aktarımı yoktur.
- JWT secret `.env` içindedir; üretimde güçlü bir secret ve HttpOnly/Secure çerez yapılandırması gerekir.
- `middleware` yerine Next 16’nın `proxy.ts` konvansiyonu kullanılır.

---

## 10. Sonraki sprint önerisi

1. **Auth sertleştirme:** Auth.js/NextAuth, MFA, e-posta doğrulama, şifre sıfırlama.
2. **Gerçek e-belge entegrasyonu:** 3 entegratörle görüşme; white-label API sözleşmesi; e-Fatura/e-Arşiv testleri.
3. **Trendyol/Hepsiburada API:** Resmi başvuru; sipariş/iade/cari hesap ekstresi adaptörleri; idempotent senkron.
4. **Banka:** Kobaküs/Finberg sandbox; hesap hareketi + hakediş eşleştirmesi.
5. **AI:** Fiş/fatura OCR; güven eşiği ve insan onayı; Türkçe değerlendirme seti.
6. **Billing:** iyzico/PayTR abonelik; 14 gün deneme; dunning.
7. **KVKK/hukuk:** VERBIS, aydınlatma, veri işleyen sözleşmeleri, saklama politikası.
8. **E2E test:** Playwright ile login → fatura → mutabakat → CSV akışı.

---

## 11. Not

Bu uygulama, `../README.md` ve `../arastirma/` altındaki araştırma dosyalarındaki **“e-ticaret satıcısı + mali müşavir”** tezini hayata geçiren ilk dikey dilimdir. Amaç, 6 ayda tam ürün değil; **kullanıcı akışını, veri modelini ve mutabakat değerini** doğrulamaktır.

**Demo giriş:** `owner@atlas.demo` / `demo1234`  
**Mali müşavir giriş:** `merve@mizan.demo` / `demo1234`
