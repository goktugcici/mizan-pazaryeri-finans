# 05 — Teknik Mimari ve Uyum

**Tarih:** 26 Ekim 2026  
**Amaç:** MVP'yi 6 ayda çıkarabilecek, 3 yılda 10.000+ müşteriye ölçeklenebilecek, KVKK ve e-belge uyumlu bir teknik mimari tanımlamak.

---

## 1. Yönetici özeti

- **Mimari:** Modüler monolit + olay tabanlı entegrasyon katmanı. Mikroservislere erken geçmek hızı düşürür; ama sınırlar (billing, e-belge, mutabakat, AI) net olmalı.
- **Stack:** TypeScript/NestJS + PostgreSQL + Redis + S3 uyumlu depolama + Next.js/React + React Native/Expo. AI için Python/FastAPI servis veya yönetilen Vision LLM.
- **Entegrasyon:** Kendi entegratör lisansı yok; lisanslı bir Özel Entegratör API'si/white-label hizmeti. Banka için Kobaküs/Finberg; pazaryeri için Trendyol/Hepsiburada API'leri; muhasebe için CSV/Excel + ileride API.
- **Uyum:** KVKK, VERBIS, veri ikametgahı, 10 yıl e-belge saklama, audit log, rol bazlı erişim, yedekleme/felaket kurtarma. ISO 27001 yol haritası 2. yıl.
- **AI:** İnsan onaylı, audit log'lu, Türkçe vergi verisiyle değerlendirilen öneri katmanı. GİB'e otomatik gönderim yok.
- **Ölçek hedefi:** 10.000 tenant, 50 milyon sipariş/yıl, 5 milyon belge/yıl, %99,9 uptime.

---

## 2. Mimari ilkeler

1. **Önce çalıştır, sonra ayır.** MVP'de tek deploy edilebilir uygulama; trafik/ekip büyüdükçe modülleri ayır.
2. **API-first.** Her özellik bir iç API üzerinden; mobil, web ve entegrasyonlar aynı çekirdeği kullanır.
3. **Idempotency her yerde.** Pazaryeri/banka/e-belge entegrasyonlarında tekrar denemeler veri bozmasın.
4. **Olay tabanlı entegrasyon.** Sipariş, fatura, ödeme, belge olayları kuyruk üzerinden işlenir; senkron istekler kısa tutulur.
5. **Tenant izolasyonu.** Her sorgu tenant_id ile; kritik tablolarda row-level security; dosyalar tenant klasöründe.
6. **Audit log.** Kim, ne, ne zaman, hangi veriyle? AI kararları ve manuel düzeltmeler dahil.
7. **Geri alınabilirlik.** Fatura iptali/iadesi, mutabakat düzeltmesi, belge silme gibi işlemler iz bırakır.
8. **Gözlemlenebilirlik.** Her entegrasyon çağrısı için trace_id, latency, hata oranı; alarm.
9. **Güvenli varsayılan.** En az yetki, şifreleme, secret management, MFA, rate limit.
10. **Veri sahipliği.** Müşteri verisini istediğinde tam export; silme talebinde yasal saklama dışındakileri sil.

---

## 3. Yüksek seviye mimari

```mermaid
flowchart TB
    subgraph Clients
        W[Web - Next.js]
        M[Mobil - React Native]
        A[Mali Müşavir Portalı]
    end

    subgraph Edge
        CDN[CDN / WAF]
        API[API Gateway / NestJS]
    end

    subgraph Core
        AUTH[Auth & Tenant]
        ORD[Order & Invoice]
        REC[Reconciliation Engine]
        DOC[Document Inbox]
        LED[Ledger Export]
        BILL[Billing & Subscription]
        NOTIF[Notification]
    end

    subgraph Workers
        Q[Queue - BullMQ/Redis]
        SYNC[Marketplace Sync]
        BANK[Bank Sync]
        EBELGE[e-Document Worker]
        AI[AI Worker - Python]
    end

    subgraph Data
        PG[(PostgreSQL)]
        REDIS[(Redis)]
        S3[(Object Storage)]
        OS[(OpenSearch - optional)]
    end

    subgraph External
        TY[Trendyol API]
        HB[Hepsiburada API]
        AMZ[Amazon SP-API]
        KB[Kobaküs/Finberg]
        EI[Entegratör API]
        PAY[iyzico/PayTR]
        ACC[Luca/Zirve/Logo/Uyumsoft]
    end

    W --> CDN --> API
    M --> API
    A --> API
    API --> AUTH
    API --> ORD
    API --> REC
    API --> DOC
    API --> LED
    API --> BILL
    API --> NOTIF
    ORD --> Q
    REC --> Q
    DOC --> Q
    Q --> SYNC
    Q --> BANK
    Q --> EBELGE
    Q --> AI
    SYNC --> TY
    SYNC --> HB
    SYNC --> AMZ
    BANK --> KB
    EBELGE --> EI
    BILL --> PAY
    LED --> ACC
    API --> PG
    API --> REDIS
    DOC --> S3
    REC --> PG
    AI --> PG
    API --> OS
```

### Bileşen sorumlulukları

| Bileşen | Sorumluluk | Kritik not |
|---|---|---|
| **Auth & Tenant** | Kullanıcı, şirket, rol, davet, MFA | Tenant izolasyonu; SSO ileride |
| **Order & Invoice** | Sipariş, fatura, iade, e-belge | Idempotent; GİB durumu |
| **Reconciliation** | Eşleştirme, fark, kural, düzeltme | Versiyonlu kurallar; audit |
| **Document Inbox** | Belge yükleme, OCR, sınıflandırma, onay | Virüs tarama; boyut limiti |
| **Ledger Export** | Luca/Zirve/Logo/Uyumsoft formatları | Şablon versiyonları |
| **Billing** | Plan, abonelik, fatura, iptal | iyzico/PayTR; proration |
| **Notification** | E-posta, SMS, WhatsApp, in-app | KVKK onayı; opt-out |
| **Workers** | Senkron, e-belge, AI, banka | Retry, DLQ, idempotency |
| **AI Service** | OCR, sınıflandırma, anomali, asistan | Python; model versiyonlama |

---

## 4. Teknoloji seçimi

### 4.1. Önerilen stack

| Katman | Teknoloji | Neden? |
|---|---|---|
| **Web** | Next.js 15 + React + TypeScript + Tailwind + shadcn/ui | Hızlı geliştirme, SEO, bileşen ekosistemi |
| **Mobil** | React Native + Expo | Tek kod tabanı; iOS/Android; hızlı iterasyon |
| **Backend** | NestJS + TypeScript (modüler monolit) | Tip güvenliği, modülerlik, ekosistem, hızlı işe alım |
| **Veritabanı** | PostgreSQL 16+ | İlişkisel veri, JSONB, RLS, güvenilirlik |
| **Cache/Kuyruk** | Redis + BullMQ | Basit kuyruk, retry, scheduled jobs |
| **Depolama** | S3 uyumlu (AWS S3 / Azure Blob / yerel) | PDF/XML, ölçeklenebilir |
| **Arama** | PostgreSQL FTS → OpenSearch (gerekirse) | MVP'de ek karmaşıklık yok |
| **AI** | Python/FastAPI + Vision LLM/OCR | Model esnekliği; Türkçe belge |
| **Infra** | Azure Turkey Central veya yerel bulut; Docker + Terraform | Veri ikametgahı; otomasyon |
| **CI/CD** | GitHub Actions + Sentry + OpenTelemetry | Hızlı geri bildirim |
| **Ödeme** | iyzico / PayTR | Türkiye'de yaygın, abonelik desteği |
| **E-posta** | Postmark/SES + yerel SMTP | Deliverability |
| **WhatsApp** | WhatsApp Business API (Meta/360dialog) | Türkiye'de Kritik kanal |

### 4.2. Neden NestJS/TypeScript?

| Kriter | NestJS/TS | .NET | Java/Spring |
|---|---|---|---|
| Hız | Yüksek | Orta | Orta |
| İşe alım (Türkiye) | Yüksek | Yüksek | Orta |
| Tip güvenliği | Yüksek | Yüksek | Yüksek |
| Ekosistem | Çok geniş | Geniş | Geniş |
| Kurumsal algı | Orta | Yüksek | Yüksek |
| MVP için uygunluk | **Yüksek** | Orta | Düşük |

**Karar:** MVP için NestJS/TypeScript. Kurumsal satışta .NET algısı gerekirse, API'ler ve SLA ile telafi edilir; 2. yılda kritik modüller ayrılabilir.

### 4.3. Neden mikroservis değil?

- 5-10 kişilik ekipte mikroservis, dağıtık sistem karmaşıklığını erken getirir.
- MVP'de tek veritabanı, tek deploy, tek log; hızlı hata ayıklama.
- Modül sınırları net tutulur; trafik/ekip büyüyünce `ai`, `e-belge`, `reconciliation` ayrılır.

---

## 5. Entegrasyon mimarisi

### 5.1. e-Belge / entegratör

**Karar:** Kendi Özel Entegratör lisansını almak yerine, lisanslı bir entegratörle çalış.

**Neden?**
- 2025 sonu itibarıyla 90 firma özel entegratör lisanslı; sertifikasyon, ITIL, mali mühür, felaket kurtarma, BİS raporu gibi ağır şartlar var [S1][S29].
- Kontör, arşivleme ve GİB bağlantısı operasyonel yük; MVP'de odak dağıtır.
- Lisanslı entegratörün API'si/white-label hizmeti ile aynı işlevsellik daha hızlı sunulur.

**Seçim kriterleri:**

| Kriter | Ağırlık | Not |
|---|---:|---|
| e-Fatura/e-Arşiv/e-İrsaliye/e-SMM kapsamı | 25% | Tam kapsam |
| White-label / marka desteği | 20% | Müşteri bizim markamızı görmeli |
| API dokümantasyonu/test ortamı | 15% | Hızlı entegrasyon |
| Kontör fiyatı/marj | 15% | Brüt marj |
| SLA/uptime | 10% | 99,9% |
| Arşiv saklama (10 yıl) | 10% | Yasal |
| KVKK/veri ikametgahı | 5% | Güven |

**Sözleşme maddeleri:** SLA, kesinti tazmini, kontör fiyat garantisi, veri sahipliği, alt işleyen listesi, denetim hakkı, çıkışta veri transferi.

### 5.2. Banka / açık bankacılık

**Aşamalar:**

1. **MVP:** CSV/Excel içe aktarma; manuel eşleştirme. En hızlı ve en az riskli.
2. **6-12 ay:** Kobaküs/Finberg gibi agregatörle API; hesap hareketleri, bakiye, ödeme [S28].
3. **12-18 ay:** Otomatik mutabakat, nakit akışı tahmini, ödeme tetikleme (lisanslı ortakla).

**Neden agregatör?** Her bankayla ayrı entegrasyon bakımı yüksek; agregatör tek API sunar. Ancak maliyet, kapsam ve SLA doğrulanmalı.

### 5.3. Pazaryeri

| Pazaryeri | API | Öncelik | Not |
|---|---|---|---|
| Trendyol | Sipariş, iade, cari hesap ekstresi, ürün | **1** | Cari hesap ekstresi API'si kritik [S26] |
| Hepsiburada | Sipariş, iade, finans | **1** | Developer portal mevcut [S27] |
| Amazon TR | SP-API | 2 | Satıcı sayısı görece küçük |
| N11 | API | 2 | Orta |
| Shopify | GraphQL/REST | 2 | Kendi sitesi |
| İkas | API | 2 | Türkiye'de yaygın |
| Ticimax | API | 2 | Türkiye'de yaygın |
| WooCommerce | REST | 3 | Küçük |

**Adaptör deseni:** Her pazaryeri için `MarketplaceAdapter` arayüzü:
- `fetchOrders(since)`
- `fetchReturns(since)`
- `fetchSettlements(since)`
- `fetchProducts()`
- `mapToCanonicalOrder()`
- `mapToCanonicalSettlement()`

**Ortak veri modeli:** Pazaryeri-spesifik alanlar `raw_payload` JSONB'de saklanır; iş mantığı kanonik modelle çalışır.

### 5.4. Muhasebe yazılımları

**İlk aşama:** CSV/Excel dışa aktarım. Luca, Zirve, Logo, Uyumsoft formatları.

**İkinci aşama:** API entegrasyonu (varsa). Luca'nın GİB web servis entegrasyonu var; ancak üçüncü taraf API erişimi ticari görüşmeye bağlı.

**Üçüncü aşama:** Muhasebe yazılımı içine gömülü "Mizan" sekmesi/eklentisi. Bu, mali müşavir kanalını güçlendirir.

### 5.5. Ödeme ve abonelik

- iyzico/PayTR ile kart saklama (PCI-DSS kapsamı dışında kal).
- Abonelik: plan, deneme, proration, iptal, iade.
- Fatura: e-Arşiv olarak kendi sisteminden kes.
- Başarısız ödeme: dunning (3 deneme, e-posta/SMS).
- KDV: hizmet ihracı/yerli ayrımı; mali müşavirle doğrula.

### 5.6. Bildirim

- E-posta: transactional + digest.
- SMS: kritik uyarılar (kontör bitiyor, fatura reddedildi).
- WhatsApp Business API: belge talebi, onay, özet.
- In-app: bildirim merkezi.
- KVKK: pazarlama izni ayrı; opt-out.

---

## 6. Veri modeli

### 6.1. Çekirdek tablolar

| Tablo | Amaç | Kritik alanlar |
|---|---|---|
| `tenants` | Şirket/ofis | id, name, tax_no, plan, status |
| `users` | Kullanıcı | id, tenant_id, email, role, mfa |
| `companies` | Müşteri şirket | id, tenant_id, tax_no, e_invoice_status |
| `customers` | Alıcı | id, company_id, tax_no, email |
| `products` | SKU | id, company_id, sku, name, vat_rate, cost |
| `orders` | Pazaryeri siparişi | id, company_id, marketplace, order_no, date, gross, status |
| `order_lines` | Sipariş kalemi | id, order_id, product_id, qty, unit_price, discount |
| `returns` | İade | id, order_id, reason, amount, status |
| `invoices` | Fatura | id, company_id, order_id, type, number, date, total, vat, status |
| `invoice_lines` | Fatura kalemi | id, invoice_id, product_id, qty, unit_price, vat |
| `settlements` | Hakediş/ekstre | id, company_id, marketplace, period, gross, deductions, net |
| `settlement_lines` | Hakediş kalemi | id, settlement_id, type (commission/cargo/stopaj/iade), amount |
| `bank_transactions` | Banka hareketi | id, company_id, bank, date, amount, description, matched |
| `documents` | Belge | id, company_id, type, file_key, ocr_status, confidence |
| `reconciliations` | Mutabakat | id, company_id, period, status, variance |
| `reconciliation_matches` | Eşleşme | id, reconciliation_id, order_id, settlement_line_id, confidence, note |
| `tax_periods` | Vergi dönemi | id, company_id, period, vat_out, vat_in, withholding |
| `audit_logs` | Denetim | id, tenant_id, user_id, action, entity, before/after |
| `integrations` | Bağlantı | id, company_id, type, credentials_ref, status, last_sync |
| `subscriptions` | Abonelik | id, tenant_id, plan, status, period, amount |

### 6.2. İlişkiler

```mermaid
erDiagram
    TENANTS ||--o{ USERS : has
    TENANTS ||--o{ COMPANIES : has
    COMPANIES ||--o{ CUSTOMERS : has
    COMPANIES ||--o{ PRODUCTS : has
    COMPANIES ||--o{ ORDERS : has
    ORDERS ||--o{ ORDER_LINES : contains
    ORDERS ||--o{ RETURNS : has
    ORDERS ||--o{ INVOICES : billed_by
    INVOICES ||--o{ INVOICE_LINES : contains
    COMPANIES ||--o{ SETTLEMENTS : receives
    SETTLEMENTS ||--o{ SETTLEMENT_LINES : contains
    COMPANIES ||--o{ BANK_TRANSACTIONS : has
    COMPANIES ||--o{ DOCUMENTS : has
    COMPANIES ||--o{ RECONCILIATIONS : runs
    RECONCILIATIONS ||--o{ RECONCILIATION_MATCHES : contains
    ORDERS ||--o{ RECONCILIATION_MATCHES : matched
    SETTLEMENT_LINES ||--o{ RECONCILIATION_MATCHES : matched
    COMPANIES ||--o{ TAX_PERIODS : files
    TENANTS ||--o{ SUBSCRIPTIONS : pays
```

### 6.3. Veri saklama ve arşiv

- E-belge PDF/XML: en az 10 yıl (e-Defter için 10 yıl; e-Fatura için VUK 5 / TTK 10 yıl) [S34].
- S3 lifecycle: ilk 1 yıl sıcak, 1-10 yıl soğuk/arşiv.
- Immutable bucket (object lock) ile değiştirilemezlik.
- Yedekleme: günlük tam, saatlik incremental; farklı lokasyon.
- Silme: yasal saklama dışındaki veriler için 30 gün içinde kalıcı silme.

---

## 7. Mutabakat motoru

### 7.1. Akış

```mermaid
flowchart LR
    A[Pazaryeri siparişleri] --> B[Normalize]
    C[İadeler] --> B
    D[Komisyon/kargo/stopaj] --> B
    E[Hakediş/ekstre] --> B
    F[Banka hareketleri] --> B
    B --> G[Eşleştirme kuralları]
    G --> H{Eşleşti mi?}
    H -- Evet --> I[Kâr/vergi hesapla]
    H -- Hayır --> J[AI öneri / manuel kuyruk]
    J --> K[İnsan onayı]
    K --> I
    I --> L[Rapor + export]
```

### 7.2. Kural katmanı

| Kural | Örnek | Versiyon |
|---|---|---|
| Sipariş-fatura | Her sipariş için fatura var mı? | v1 |
| Fatura tutarı | Fatura toplamı = sipariş toplamı - iade | v1 |
| Komisyon | Komisyon = brüt × kategori oranı + KDV | v1 |
| Kargo | Kargo = desi × tarife + ek ücret | v1 |
| Stopaj | Stopaj = brüt × oran (pazaryeri/ürün) | v1 |
| Hakediş | Net = brüt - komisyon - kargo - stopaj - iade | v1 |
| Banka | Gelen tutar = hakediş net | v1 |
| İade komisyonu | İade sonrası komisyon geri alındı mı? | v2 |
| Kampanya | Kampanya indirimi kimin hesabına? | v2 |

**Kural motoru:** Her kural bir `rule_set` versiyonuna bağlı; yeni kural eski dönemi etkilemez. Değişiklik audit log'da.

### 7.3. Eşleştirme algoritması

1. **Deterministik eşleşme:** Sipariş no, fatura no, hakediş no, tutar+tarih.
2. **Fuzzy eşleşme:** Tutar toleransı, tarih penceresi, açıklama benzerliği.
3. **AI öneri:** Birden fazla aday varsa skorla; en yüksek skoru öner.
4. **Manuel kuyruk:** Eşleşmeyenler için "neden?" seçenekleri.
5. **Öğrenme:** Manuel düzeltmeler kural önerisine dönüşür (insan onayıyla).

### 7.4. Performans

- Günlük senkron: son 7 gün; tam senkron: ilk bağlantıda 90 gün.
- Batch: 10.000 sipariş/5 dakika hedefi.
- Idempotency: `marketplace + order_no + line_no` unique.
- Hata: DLQ + yeniden deneme + alarm.

---

## 8. AI mimarisi

### 8.1. Bileşenler

| Bileşen | Teknoloji | Görev |
|---|---|---|
| OCR | Vision LLM / Tesseract / bulut OCR | Belge metni/alan çıkarımı |
| Sınıflandırma | LLM + kural | Gider kategorisi, KDV, muhasebe kodu |
| Anomali | İstatistik + kural | Beklenmeyen komisyon/iade/kargo |
| Asistan | RAG + LLM | "Bu ay ne kadar KDV?" |
| Tahmin | Zaman serisi | Nakit akışı, hakediş |

### 8.2. Guardrail'ler

- **İnsan onayı:** GİB'e gönderim, muhasebe kaydı, büyük tutarlı düzeltme.
- **Güven eşiği:** %90 altı → manuel kuyruk.
- **Açıklanabilirlik:** "Neden bu kategori?" → belge alanı + kural.
- **Audit:** Model adı/versiyonu, prompt, çıktı, onaylayan.
- **Veri:** Müşteri verisiyle eğitim yok; anonim değerlendirme seti.
- **Maliyet:** Belge başına maliyet hedefi <0,50 TL; toplu işleme; cache.

### 8.3. Değerlendirme

- 1.000 gerçek belgeyle doğruluk testi.
- Alan bazında precision/recall (tutar, tarih, VKN, KDV).
- Kullanıcı düzeltme oranı; hedef <%10.
- Türkçe vergi mevzuatı sorularında doğruluk; hukuki tavsiye değil, bilgi.

---

## 9. Güvenlik, KVKK ve uyum

### 9.1. KVKK

| Gereksinim | Uygulama |
|---|---|
| VERBIS kaydı | Şirket kuruluşunda |
| Aydınlatma metni | Web, mobil, sözleşme |
| Açık rıza | Pazarlama, yurt dışı aktarım (gerekiyorsa) |
| Veri işleyen sözleşmesi | Entegratör, bulut, AI, destek alt işleyenleri |
| Saklama/yok etme | Politika + otomatik job |
| Veri sahibi talepleri | Portal + SLA (30 gün) |
| Veri ihlali bildirimi | 72 saat içinde KVKK'ya |
| Yurt dışı aktarım | Standart sözleşme/taahhüt; hukuk kontrolü |

### 9.2. Teknik güvenlik

- TLS 1.3, HSTS; veri tabanı ve S3 encryption at rest.
- Secret management (Azure Key Vault/AWS Secrets Manager).
- MFA (TOTP/SMS), SSO (ileride).
- RBAC + tenant isolation + RLS.
- Rate limit, WAF, bot koruması.
- Dosya tarama (ClamAV/Cloudmersive); boyut/type limiti.
- Audit log (değiştirilemez).
- Yedekleme: günlük tam, saatlik incremental; restore testi aylık.
- Felaket kurtarma: RPO 1 saat, RTO 4 saat (MVP hedefi).
- Penetrasyon testi: yılda 1; kritik sürüm öncesi.
- ISO 27001: 2. yıl hedefi; SOC 2: 3. yıl (yurt dışı satış için).

### 9.3. E-belge uyumu

- Entegratör API'si ile GİB'e gönderim; kendi lisansın yok.
- Mali mühür/e-imza: müşteri adına, entegratör süreci.
- Fatura numarası, tarih, KDV, tevkifat, istisna kodları.
- Gelen fatura kabul/ret süresi; itiraz.
- 10 yıl arşiv; XML/PDF bütünlüğü (hash).
- GİB hata kodları ve yeniden gönderim.

---

## 10. Ölçeklenebilirlik ve SLA

| Metrik | MVP hedefi | 3. yıl hedefi |
|---|---:|---:|
| Uptime | %99,5 | %99,9 |
| Fatura oluşturma p95 | <2 sn | <1 sn |
| Mutabakat batch | <5 dk / 10k sipariş | <2 dk |
| API p95 | <300 ms | <200 ms |
| Eşzamanlı kullanıcı | 500 | 10.000 |
| Tenant | 1.000 | 10.000 |
| Sipariş/yıl | 5 mn | 50 mn |
| Belge/yıl | 500k | 5 mn |
| Destek ilk yanıt | <4 saat | <2 saat |

**Ölçekleme planı:**
- MVP: tek bölge, 2 app instance, managed PostgreSQL.
- 1.000 tenant: read replica, Redis cluster, queue partitioning.
- 10.000 tenant: modüler ayırma, sharding (tenant bazlı), CDN, ayrı AI worker havuzu.

---

## 11. Build vs buy vs partner

| Yetenek | Karar | Neden? |
|---|---|---|
| e-Fatura/e-Arşiv | **Partner** | Lisans/sertifikasyon/operasyon yükü |
| e-Defter/e-berat | **Partner** | 10 yıl saklama, mali mühür, berat |
| Banka açık bankacılık | **Partner (Kobaküs/Finberg)** | Her bankayla ayrı entegrasyon maliyeti |
| Pazaryeri entegrasyonu | **Build** | Ürünün çekirdeği; farklılaşma |
| Mutabakat motoru | **Build** | Ürünün kalbi; kopyalanması zor |
| AI OCR/sınıflandırma | **Build + hazır model** | Türkçe vergi verisiyle farklılaşma |
| Muhasebe dışa aktarım | **Build (CSV/Excel)**; API partner | Mevcut yazılımlarla uyum |
| Ödeme/abonelik | **Partner (iyzico/PayTR)** | PCI-DSS yükü |
| E-posta/SMS/WhatsApp | **Partner** | Deliverability/uyum |
| Kimlik doğrulama | **Build + hazır** | MFA, SSO |
| Gözlemlenebilirlik | **Partner (Sentry/Grafana)** | Odak |

---

## 12. 6 aylık teknik plan

### Ay 1: Temel

- Repo, CI/CD, ortamlar (dev/staging/prod).
- Auth, tenant, kullanıcı, rol.
- Şirket/müşteri/ürün modelleri.
- Entegratör API test hesabı; e-fatura prototipi.
- Trendyol API test; sipariş çekme.

### Ay 2: e-Belge + sipariş

- e-Fatura/e-Arşiv oluşturma, PDF/XML, durum takibi.
- Gelen fatura kabul/ret.
- Trendyol sipariş/iade senkronu.
- Fatura oluşturma akışı.

### Ay 3: Mutabakat v1

- Hepsiburada entegrasyonu.
- Hakediş/komisyon/kargo/stopaj normalizasyonu.
- Eşleştirme kuralları v1.
- Fark raporu.

### Ay 4: Mali müşavir portalı + banka CSV

- Müşteri listesi, eksik belge, onay.
- CSV banka içe aktarma.
- Luca/Zirve/Logo/Uyumsoft export.
- Audit log.

### Ay 5: AI + raporlar

- Fiş/fatura OCR.
- SKU kârlılık, KDV/stopaj özeti.
- Dashboard.
- Abonelik/ödeme.

### Ay 6: Sertleştirme + pilot

- Yük testi, güvenlik testi, yedekleme/restore.
- 10 tasarım ortağıyla canlı pilot.
- Hata düzeltme, onboarding iyileştirme.
- Ölçüm: aktivasyon, ilk değer, NPS.

---

## 13. Ekip planı

| Rol | MVP (6 ay) | 12 ay | 24 ay |
|---|---:|---:|---:|
| CTO / Backend lead | 1 | 1 | 1 |
| Full-stack | 2 | 4 | 6 |
| Entegrasyon mühendisi | 1 | 2 | 3 |
| AI/Data | 1 | 2 | 3 |
| DevOps | 0,5 | 1 | 2 |
| QA | 0,5 | 1 | 2 |
| Ürün tasarımcısı | 1 | 1 | 2 |
| Ürün yöneticisi | 1 | 1 | 2 |
| Destek | 1 | 3 | 6 |
| Satış/GTM | 1 | 3 | 6 |
| **Toplam** | **~10** | **~19** | **~33** |

**Not:** İlk 6 ayda dışarıdan destek (hukuk, muhasebe, güvenlik) alınmalı; tam zamanlı işe alım yerine uzman danışman.

---

## 14. Teknik riskler

| Risk | Olasılık | Etki | Azaltma |
|---|---|---|---|
| Entegratör API'si yetersiz | Orta | Yüksek | 3 entegratörle görüş; sözleşmede SLA |
| Pazaryeri API değişimi | Yüksek | Yüksek | Adaptör katmanı; sürüm takibi; yedek veri |
| Banka API kapsamı | Orta | Orta | CSV fallback; agregatör |
| KVKK ihlali | Düşük | Çok yüksek | Hukuk, denetim, şifreleme, eğitim |
| AI hataları | Orta | Yüksek | İnsan onayı, güven eşiği, audit |
| Ölçekleme sorunu | Düşük | Orta | Yük testi, queue, read replica |
| Tedarikçi fiyat artışı | Orta | Orta | Çoklu tedarikçi, fiyat garantisi |
| Veri kaybı | Düşük | Çok yüksek | Yedekleme, restore testi, object lock |

---

## 15. Sonuç

Teknik mimarinin amacı "en modern" olmak değil, **6 ayda güvenilir bir MVP çıkarmak ve 3 yılda ölçeklenmek**. Bu nedenle:
- Modüler monolit ve tek veritabanı ile başla.
- E-belge/e-Defter/banka gibi yüksek uyum gerektiren alanları partnerden al.
- Pazaryeri mutabakatı, AI ve mali müşavir portalını kendin yap.
- KVKK, audit log ve veri ikametgahını ilk günden tasarla; sonradan eklemek zor.

**İlk teknik karar:** Entegratör + pazaryeri API erişimini 30 gün içinde netleştir; bu, MVP takviminin kritik yolunu belirler.

---

## Bu bölümün kaynakları

- [S1] GİB 2025 Faaliyet Raporu (90 özel entegratör): https://www.bdturkey.com/gelir-idaresi-baskanligi-2025-yili-faaliyet-raporu-analizi
- [S26] Trendyol cari hesap ekstresi API: https://developers.trendyol.com/docs/cari-hesap-ekstresi-entegrasyonu
- [S27] Hepsiburada API portal: https://developers.hepsiburada.com/
- [S28] Kobaküs açık bankacılık: https://kobakus.com/acik-bankacilik
- [S29] Fatura Entegratör / Özel Entegratör şartları: https://faturaentegrator.com ; https://www.turmob.org.tr/dokumanlar/download/57c05417-ba85-4a0d-afd2-abad7593a12e
- [S34] e-Defter saklama: https://gib.gov.tr/mevzuat/kanun/434/teblig/8161
- [S50] e-Defter PRO: https://edefter.pro/karsilastirma/uyumsoft
