# Proje Mizan — Pazaryeri Satıcıları ve Mali Müşavirler İçin Finansal İşletim Sistemi

Türkiye'deki e-ticaret pazaryeri satıcılarının **komisyon, iade, kargo, stopaj ve hakediş mutabakatı** süreçlerini otomatikleştiren; **e-Fatura / e-Arşiv** kesimini ve **mali müşavir belge iş akışını** tek panelde birleştiren full-stack **Next.js 16 + Prisma 7** web uygulamasıdır.

> **Teknoloji Yığını:** Next.js 16 (App Router) · TypeScript · Prisma 7 (SQLite / PostgreSQL) · Tailwind CSS · HttpOnly JWT (`jose`) · Vitest (9 Birim Testi) · Playwright E2E (25 Test) · GitHub Actions CI

---

## 📸 Uygulama Tanıtımı & Canlı MVP Ekranları

![Mizan Pazaryeri Finans Demo](docs/screenshots/mizan_demo.gif)

| Satıcı Genel Bakış | Sipariş & Hakediş Mutabakatı | Mali Müşavir Müşteri Portalı |
| :---: | :---: | :---: |
| ![Dashboard](docs/screenshots/mizan_dashboard.png) | ![Orders](docs/screenshots/mizan_orders.png) | ![Accountant](docs/screenshots/mizan_accountant.png) |

---

## ✨ Öne Çıkan Özellikler

- **Pazaryeri Hakediş & Kesinti Mutabakatı:** Sipariş bazında brüt tutar, komisyon, kargo, stopaj, iade kesintisi ve net hakediş karşılaştırması; fark (`VARIANCE`) tespiti ve onay mekanizması.
- **Fatura & Eksik Belge Yönetimi:** Siparişten tek tıkla e-Fatura/e-Arşiv kaydı oluşturma ve eksik fatura kuyruğuyla toplu fatura üretimi.
- **Çoklu Tenant & Rol Bazlı Mimari:** Satıcı sahibi (`SELLER_OWNER`), operasyon personeli (`STAFF`) ve mali müşavir (`ACCOUNTANT`) için `HttpOnly` JWT oturum doğrulaması ve tenant izolasyonu.
- **Mali Müşavir Portalı:** Müşteri firmalar arası geçiş, dönem KDV özeti, eksik/onay bekleyen belge takibi ve onay kuyruğu.
- **Güvenli CSV Dışa Aktarım & Denetim İzi (`AuditLog`):** Formül enjeksiyon korumalı sipariş/fatura CSV çıktıları ve kritik işlemler için kalıcı denetim kayıtları.

---

## 🚀 Kurulum ve Çalıştırma (`mizan-app`)

```bash
cd mizan-app
npm install
npx prisma generate
npx prisma db push
npm run db:seed
npm run dev
```

### Demo Hesapları
- **Satıcı Paneli:** `owner@atlas.demo` / `demo1234`
- **Mali Müşavir Portalı:** `merve@mizan.demo` / `demo1234`

Detaylı mimari, veritabanı şeması ve test komutları için: [`mizan-app/README.md`](mizan-app/README.md)

---

## 🧪 Test ve CI

GitHub Actions üzerinde her `push` ve `pull_request` ile otomatik olarak çalıştırılır ([`.github/workflows/ci.yml`](.github/workflows/ci.yml)):
- `npm run typecheck` — TypeScript tip denetimi
- `npm test` — Vitest birim testleri (`reconciliation` & `csv`)
- `npm run build` + `/api/health` — Üretim derlemesi ve sağlık kontrolü
- `npm run test:e2e` — 25 uçtan uca Playwright senaryosu
- **PostgreSQL parity** — Gerçek PostgreSQL üzerinde şema, seed ve test doğrulaması
