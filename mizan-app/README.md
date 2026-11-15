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
npx prisma db seed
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

- SQLite + Prisma 7 veri modeli (üretimde PostgreSQL’e geçilebilir).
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
├─ prisma.config.ts          # Prisma 7 yapılandırması (şema yolu, seed, DATABASE_URL)
├─ prisma/
│  ├─ schema.prisma          # Tenant, Company, Order, Settlement, Invoice, Document...
│  ├─ generated/             # `prisma generate` çıktısı (git'e girmez)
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
│  ├─ app-shell.tsx
│  │  └─ status-badge.tsx
│  ├─ lib/
│  │  ├─ actions/            # Server actions (fatura, mutabakat, belge, entegrasyon, auth)
│  │  ├─ domain/
│  │  │  ├─ reconciliation.ts # Mutabakat kuralları
│  │  │  ├─ metrics.ts        # Dashboard metrikleri
│  │  │  └─ reconciliation.test.ts
│  │  ├─ auth.ts
│  │  ├─ prisma-client.ts    # Prisma 7 istemci fabrikası (adapter)
│  │  ├─ db.ts               # Uygulama geneli singleton
│  │  ├─ queries.ts
│  │  ├─ money.ts
│  │  ├─ constants.ts
│  │  └─ csv.ts
│  └─ proxy.ts               # Route koruması
├─ scripts/
│  ├─ check.ts               # Seed sonrası hızlı veri kontrolü
│  ├─ make-token.ts          # Lokal test için JWT üretir
│  ├─ pg-schema.mjs          # PostgreSQL şeması üretir (CI parity)
│  ├─ test-login.mjs         # Login smoke test
│  └─ test-actions.ts        # Fatura/onay/senkron smoke test
├─ e2e/                      # Playwright testleri
│  ├─ helpers.ts             # login/menü yardımcıları
│  ├─ global-setup.ts        # e2e.db kurulumu + seed
│  ├─ auth.spec.ts           # Giriş, çıkış, korumalı rota
│  ├─ seller.spec.ts         # Satıcı paneli (salt okuma)
│  ├─ accountant.spec.ts     # Mali müşavir portalı (salt okuma)
│  └─ workflow.spec.ts       # Yazma akışları (fatura/onay/belge)
├─ playwright.config.ts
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
| `npm run db:seed` | Demo verisini yükle (`prisma db seed`) |
| `npm run db:reset` | Veritabanını sıfırla + seed |
| `npm run db:studio` | Prisma Studio (veriyi görsel incele) |

> Bellek kısıtlı bir makinede build “JavaScript heap out of memory” verirse:
> PowerShell: `$env:NODE_OPTIONS="--max-old-space-size=2048"; npm run build`

Smoke testleri (dev sunucusu açıkken):

```bash
npx tsx scripts/check.ts
node scripts/test-login.mjs http://localhost:3000 owner@atlas.demo demo1234
npx tsx scripts/test-actions.ts http://localhost:3000
```

> `test-actions.ts` demo verisini değiştirir (fatura/onay). Sonrasında `npm run db:seed` ile sıfırlayın.

---

## 7. CI (GitHub Actions)

[`.github/workflows/ci.yml`](../.github/workflows/ci.yml) her `push` ve `pull request` (main) ile manuel tetiklemede çalışır.

Üç iş var (`e2e` ve `build` paralel, ikisi de `quality` sonrası):

**1. `quality` — Typecheck & tests**
- `npm ci` (lockfile’dan temiz kurulum)
- `npx prisma generate`
- `npm run typecheck`
- `npm test` (Vitest birim testleri)

**2. `build` — Production build & smoke test**
- `npm ci`
- `npx prisma db push` + `npx prisma db seed` (CI’a özel `file:./ci.db`)
- `npm run build` (`NODE_OPTIONS=--max-old-space-size=2048`)
- `npm start -- -p 3123` ile sunucuyu ayağa kaldırıp `/api/health` 200 dönene kadar bekler (40 sn)
- Başarısız olursa `server.log` artefakt olarak yüklenir

**3. `e2e` — Playwright (25 test)**
- `npm ci` + `npx prisma generate`
- `npm run build`
- `npx playwright install --with-deps chromium`
- `npm run test:e2e` (global setup `e2e.db`’yi sıfırdan kurar ve seed eder)
- Başarısız olursa `playwright-report` + `test-results` (trace, screenshot, video) artefakt olarak yüklenir

Ortam değişkenleri workflow içinde tanımlıdır; repoda `.env` yoktur ve gerekmez:

| Değişken | Değer |
|---|---|
| `DATABASE_URL` | `file:./ci.db` (build), `file:./e2e.db` (e2e) |
| `AUTH_SECRET` | CI’a özel sahte değer |
| `NEXT_TELEMETRY_DISABLED` | `1` |
| `CI` | `1` (e2e job’unda; retry ve rapor formatını belirler) |

Aynı kontrolleri lokalde çalıştırmak için:

```bash
npm run typecheck
npm test
npm run test:e2e          # Playwright; build gerektirir
```

> Not: `ci.db`, `e2e.db`, `server.log`, `test-results/` ve `playwright-report/` git’e girmez (ignore listesinde).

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

**Bilinçli olarak kapatılan major’lar:** `tailwindcss`, `typescript`, `@types/node`. Bunlar elle migration gerektiriyor — Tailwind 4 PostCSS plugin’i ayrı pakete taşıdı, TypeScript 7 native derleyiciye geçti. İlk Dependabot turunda bu PR’lar açıldı ve CI build’i gerçekten kırdı; sonra `ignore` kuralı eklendi.

> Prisma 7’ye geçiş elle yapıldı (bkz. bölüm 12 “Prisma 7 geçiş notu”); `prisma` ve `@prisma/client` artık ignore listesinde değil, normal akışta güncelleniyor.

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
8. **Migrate geçişi:** `db push` yerine `prisma migrate dev/deploy` + sürümlü migration dosyaları.

---

## 11. Veritabanı: SQLite ve PostgreSQL

Kod tabanı **iki veritabanını da** destekler; hangisinin kullanılacağı `DATABASE_URL`
şemasından otomatik seçilir:

| `DATABASE_URL` | Adapter | Kullanım |
|---|---|---|
| `file:./dev.db` | `@prisma/adapter-better-sqlite3` | Yerel geliştirme, E2E, hızlı demo |
| `postgresql://…` | `@prisma/adapter-pg` (`pg`) | Üretim hedefi, CI parity işi |

Seçim `src/lib/prisma-client.ts` içinde yapılır; uygulama kodu tek `prisma` nesnesi görür.

### PostgreSQL ile çalıştırma

Prisma şemasındaki `provider` derleme zamanında sabittir, bu yüzden PostgreSQL için
ayrı bir şema üretilir:

```bash
node scripts/pg-schema.mjs                       # prisma/schema.postgres.prisma üretir
export DATABASE_URL="postgresql://user:pass@host:5432/mizan?schema=public"
export PRISMA_SCHEMA_PATH="prisma/schema.postgres.prisma"

npx prisma db push
npx prisma generate
npx prisma db seed
npm run dev
```

PowerShell karşılığı:

```powershell
node scripts\pg-schema.mjs
$env:DATABASE_URL="postgresql://user:pass@host:5432/mizan?schema=public"
$env:PRISMA_SCHEMA_PATH="prisma/schema.postgres.prisma"
npx prisma db push; npx prisma generate; npx prisma db seed
```

> **SSL notu:** Prisma 7 `node-pg` kullandığı için sertifika doğrulaması artık katı.
> Yönetilen sağlayıcılarda doğru CA sertifikası kullanın. `PGSSLMODE=no-verify`
> yalnızca geçici teşhis içindir, üretimde kullanılmamalıdır.

> **Model uyumu:** Şema bilinçli olarak taşınabilir tiplerle yazıldı (`Int`, `String`,
> `DateTime`, ilişkiler). PostgreSQL'e özgü `Decimal`, `Json`, `enum` veya dizi
> eklenirse `scripts/pg-schema.mjs` tür eşlemesi de güncellenmelidir.

### Doğrulama durumu

PostgreSQL yolu **gerçek bir PostgreSQL 17 veritabanına** karşı uçtan uca çalıştırıldı:
`db push` → `db seed` (48 sipariş, 38 fatura, 11 belge) → `scripts/check.ts` ile veri
okuma doğrulandı. Aynı akış CI'da `postgres` işi olarak tekrarlanır.

---

## 12. E2E testleri (Playwright)

`e2e/` altında 25 test var; production build'e karşı gerçek tarayıcıda çalışır.

| Dosya | Kapsam | Veri |
|---|---|---|
| `auth.spec.ts` | Landing, hatalı giriş, satıcı/müşavir girişi, korumalı rota, çıkış | Okuma |
| `seller.spec.ts` | 5 satıcı sayfası, metrik kartları, filtreler, sipariş detayı, CSV | Okuma |
| `accountant.spec.ts` | Müşteri listesi, müşteri detayı, belgeler, CSV, yetki sınırı | Okuma |
| `workflow.spec.ts` | Fatura kesme, fark onaylama, toplu fatura, belge onaylama | **Yazma** |

Çalıştırma:

```bash
npm run build        # Playwright `next start` kullanır
npm run test:e2e     # tümü
npm run test:e2e:ui  # interaktif
```

Tasarım kararları:

- **Ayrı veritabanı:** `global-setup.ts` her çalıştırmada `e2e.db`'yi silip yeniden kurar ve seed eder. `dev.db` kirlenmez.
- **Seri çalışma:** Tek worker; yazma testleri paylaşılan SQLite dosyasını bozmasın.
- **Alfabetik sıra:** `workflow.spec.ts` en sonda çalışır, okuma testlerini etkilemez.
- **Hata artefaktları:** Trace, screenshot ve video yalnızca başarısız testte saklanır.

---

## 13. Prisma 7 geçiş notu

Prisma 6 → 7 geçişi elle yapıldı (`6.19.3` → `7.10.1`). Getirdiği 3 high advisory (`deepmerge-ts` üzerinden) bu geçişle kapandı: `npm audit` artık **0 açık** raporluyor.

Yapısal değişiklikler:

| Konu | Prisma 6 | Prisma 7 |
|---|---|---|
| Üretici | `prisma-client-js` | `prisma-client` (Rust'suz) |
| `output` alanı | isteğe bağlı | **zorunlu** (`prisma/generated`) |
| İstemci importu | `@prisma/client` | `prisma/generated/client` |
| Bağlantı | Şemadaki `url` | `prisma.config.ts` + driver adapter |
| SQLite adapter | yok | `@prisma/adapter-better-sqlite3` |
| `.env` yükleme | otomatik | açık `dotenv/config` |
| Seed | `package.json#prisma` | `prisma.config.ts` → `migrations.seed` |
| `db push --skip-generate` | var | **kaldırıldı** |
| `db push` sonrası generate | otomatik | **elle** |

Bu repodaki karşılıkları:

- `prisma.config.ts` — şema yolu, seed komutu ve `DATABASE_URL` (`PRISMA_SCHEMA_PATH` ile PostgreSQL şemasına yönlendirilebilir).
- `prisma/schema.prisma` — `generator client { provider = "prisma-client" output = "./generated" }`, datasource'ta `url` yok.
- `src/lib/prisma-client.ts` — `DATABASE_URL` şemasına göre SQLite veya PostgreSQL adapter'ı seçen istemci fabrikası.
- `src/lib/db.ts` — uygulama genelinde tek istemci (hot-reload koruması).
- `prisma/generated/` — üretilen istemci, **git'e girmez** (`.gitignore`).
- `scripts/pg-schema.mjs` — CI/PostgreSQL için ayrı şema üretir.
- `npm run db:seed` → `prisma db seed` (Prisma 7 seed akışı).

> Dikkat: `prisma db push` artık istemciyi üretmiyor. Şema değiştirdikten sonra `npx prisma generate` çalıştırın; `npm run build` bunu zaten yapıyor.

> Dikkat: PostgreSQL şeması SQLite şemasıyla aynı model tanımlarını kullanır. Ayrı bir `prisma/schema.postgres.prisma` dosyasını elle düzenlemeyin; `node scripts/pg-schema.mjs` her seferinde yeniden üretir.

> Dikkat: `prisma db push --force-reset` veritabanını geri dönüşsüz siler. Prisma CLI bunu ajanlar için onay kapısına bağlıyor; üretimde asla çalıştırılmamalı.

---

## 14. Not

Bu uygulama, `../README.md` ve `../arastirma/` altındaki araştırma dosyalarındaki **“e-ticaret satıcısı + mali müşavir”** tezini hayata geçiren ilk dikey dilimdir. Amaç, 6 ayda tam ürün değil; **kullanıcı akışını, veri modelini ve mutabakat değerini** doğrulamaktır.

**Demo giriş:** `owner@atlas.demo` / `demo1234`  
**Mali müşavir giriş:** `merve@mizan.demo` / `demo1234`
