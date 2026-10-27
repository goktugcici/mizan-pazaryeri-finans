# 07 — Riskler ve Yol Haritası

**Tarih:** 26 Ekim 2026  
**Amaç:** Projenin ölümcül risklerini önceden tanımlamak, azaltma planı ve durma/pivot kriterleriyle birlikte 36 aylık yol haritasını netleştirmek.

---

## 1. Yönetici özeti

- En büyük risk **ürün değil, dağıtım ve elde tutma**: satıcıya ulaşmak, mali müşaviri kanal yapmak ve destek maliyetini kontrol etmek.
- İkinci büyük risk **bağımlılık**: pazaryeri API'leri, entegratör API'si ve banka agregatörü. Tek tedarikçiye bağlı kalmak, fiyat ve SLA baskısı yaratır.
- Üçüncü risk **regülasyon ve güven**: e-belge hatası, KVKK ihlali veya AI'nın yanlış beyanı itibarı bir gecede bitirebilir.
- Bu nedenle proje, **aşamalı kapılar (stage gates)** ile yönetilmeli: her aşamada ölçülebilir kriterler; karşılanmazsa pivot/dur.
- 36 aylık hedef: 5.700+ satıcı, 360+ ofis, 230 mn TL+ ARR, aylık FAVÖK başabaşı 24-25. ay. Bu, iddialı ama ulaşılabilir bir plan; anahtar kelime **disiplin**.

---

## 2. Risk kaydı

> Olasılık/Etki: Düşük-Orta-Yüksek. "Sahip" sütunu, riskin takibinden sorumlu rolü gösterir.

| # | Risk | Olasılık | Etki | Azaltma | Sahip |
|---|---|---|---|---|---|
| R1 | **Incumbent fiyat baskısı** (Logo İşbaşı 5.550 TL/yıl, KolayBi sınırsız kontör) | Yüksek | Yüksek | Fiyatla değil, mutabakat/AI/mali müşavir değeriyle yarış; alt segmentte agresif olma | CEO |
| R2 | **Pazaryeri API erişimi/kesintisi** (Trendyol/Hepsiburada) | Orta-Yüksek | Yüksek | Çoklu kanal, adaptör katmanı, sözleşme, yedek veri, manuel import | CTO |
| R3 | **Entegratör bağımlılığı** (kontör fiyatı, SLA, white-label) | Orta | Yüksek | 3 entegratörle görüş; fiyat garantisi/SLA; çıkış planı | CTO |
| R4 | **Mali müşavir direnci** ("bir program daha istemem") | Yüksek | Yüksek | Mevcut yazılımla entegrasyon; ofis planı; eğitim; referans | CPO/Satış |
| R5 | **Yüksek CAC / yavaş satış** | Orta-Yüksek | Yüksek | Mali müşavir kanalı, içerik/SEO, topluluk, partner; CAC'i aylık izle | CMO |
| R6 | **Yüksek churn** (mevsimsel satıcı, değer kanıtlanmaması) | Orta-Yüksek | Yüksek | Aktivasyon, ilk değer, haftalık özet, QBR, mali müşavir bağlantısı | CPO |
| R7 | **Destek maliyeti patlaması** | Yüksek | Orta-Yüksek | Self-servis, bilgi tabanı, WhatsApp otomasyonu, mali müşavir desteği, 150 müşteri/1 destek | COO |
| R8 | **AI hatası / yanlış vergi beyanı** | Orta | Çok yüksek | İnsan onayı, güven eşiği, audit log, sınırlı otomasyon, sorumluluk reddi | CTO/Hukuk |
| R9 | **KVKK/veri ihlali** | Düşük | Çok yüksek | VERBIS, şifreleme, RBAC, MFA, denetim, sigorta, olay müdahale planı | CTO/Hukuk |
| R10 | **Regülasyon değişimi** (e-Arşiv/e-Defter takvimi) | Orta | Orta | Mevzuat izleme, esnek ürün, çoklu senaryo, GİB/TÜRMOB takibi | Ürün/Hukuk |
| R11 | **Kur/enflasyon** | Yüksek | Orta | TL fiyat, yıllık zam, USD maliyetler için hedge/price indexation | CFO |
| R12 | **Yetenek rekabeti** | Orta | Orta | Hisse/opsiyon, uzaktan çalışma, eğitim, küçük ekip | CEO |
| R13 | **Fon bulamama** | Orta | Yüksek | Gelir odaklı büyüme, TÜBİTAK/KOSGEB, melek, köprü planı | CEO |
| R14 | **Kapsam kayması** (ERP/bordro/üretim) | Yüksek | Orta | Net "yapılmayacaklar" listesi; her özellik ROI testi | CPO |
| R15 | **Ödeme tahsilat sorunları** | Orta | Orta | iyzico/PayTR, dunning, kredi kartı, yıllık ön ödeme | CFO |
| R16 | **Marka/itibar** (şikayet, veri kaybı) | Orta | Yüksek | SLA, şeffaflık, olay iletişimi, iade politikası | CEO |

---

## 3. En kritik üç risk ve senaryo

### 3.1. Incumbent fiyat kırarsa

**Senaryo:** Logo İşbaşı e-Dönüşüm paketini 4.000 TL/yıl'a indirir; KolayBi sınırsız kontörü 8.000 TL/yıl yapar. Satıcı "neden 2.490 TL/ay ödeyeyim?" der.

**Etki:** CAC artar, dönüşüm düşer, fiyat baskısı marjı eritir.

**Azaltma:**
- Fiyatı "muhasebe yazılımı" değil, "kaçak kârı bulan mutabakat" olarak konumlandır.
- Ücretsiz mutabakat raporu ile ROI kanıtla.
- Mali müşavir kanalıyla farklılaş; onların tavsiyesi fiyatın önüne geçer.
- Alt segmentte değil, 1-50 mn TL GMV'li satıcıda kal; bu segment fiyata daha az duyarlı.
- Gerekirse "sadece mutabakat" hafif plan (990 TL/ay) ile giriş yap; e-belgeyi ayrı paketle.

### 3.2. Pazaryeri API'si kapanırsa

**Senaryo:** Trendyol, üçüncü taraf erişimini kısıtlar veya yüksek ücret getirir; Hepsiburada API'si değişir.

**Etki:** Ürünün ana veri kaynağı kesilir; müşteri değeri düşer.

**Azaltma:**
- Çoklu kanal: Trendyol, Hepsiburada, Amazon, N11, Shopify, İkas, Ticimax.
- Manuel/CSV import her zaman yedek.
- Pazaryeriyle resmi iş ortaklığı/uygulama mağazası statüsü.
- Veri modelinde `raw_payload` sakla; API değişse de geçmiş veri korunur.
- Sözleşmede API erişim taahhüdü; alternatif tedarikçi.

### 3.3. Mali müşavir kanalı çalışmazsa

**Senaryo:** Ofisler "mevcut programım yeter" der; müşterilerini yönlendirmez.

**Etki:** CAC yükselir, satış döngüsü uzar, büyüme yavaşlar.

**Azaltma:**
- Ofise değer: belge toplama, onay, dışa aktarım, white-label portal.
- Mevcut yazılımla entegrasyon (Luca/Zirve/Logo/Uyumsoft).
- Ücretsiz ofis planı (10 müşteriye kadar) ile deneme.
- Eğitim/webinar; meslek odalarıyla işbirliği.
- Kanal çalışmazsa doğrudan satıcı + topluluk + içerik kanalına ağırlık ver.

---

## 4. Kill / pivot kriterleri

### 4.1. 90 gün sonunda

| Kriter | Devam | Pivot | Dur |
|---|---|---|---|
| Görüşme | 30+ | 15-29 | <15 |
| Aynı acıyı doğrulayan | 20+ | 10-19 | <10 |
| Tasarım ortağı | 5+ | 2-4 | <2 |
| İmzalı niyet/ön ödeme | 3+ | 1-2 | 0 |
| API erişimi | 3+ | 1-2 | 0 |

**Pivot seçenekleri:** Mali müşavir-first modele geç; farklı dikey (inşaat, nakliye, klinik); sadece mutabakat aracı; beyaz etiket altyapı.

### 4.2. 6 ay sonunda

| Kriter | Devam | Pivot | Dur |
|---|---|---|---|
| Ödeyen müşteri | 50+ | 20-49 | <20 |
| Aktivasyon | >60% | 40-60% | <40% |
| İlk mutabakat | >80% | 60-80% | <60% |
| Aylık churn | <3% | 3-5% | >5% |
| NPS | >30 | 10-30 | <10 |
| CAC payback | <18 ay | 18-24 ay | >24 ay |

### 4.3. 12 ay sonunda

| Kriter | Devam | Pivot | Dur |
|---|---|---|---|
| Ödeyen müşteri | 300+ | 150-299 | <150 |
| ARR | 20 mn TL+ | 10-20 mn TL | <10 mn TL |
| Churn | <2,5% | 2,5-4% | >4% |
| Brüt marj | >70% | 60-70% | <60% |
| Mali müşavir kanalı | >25% | 10-25% | <10% |

**Not:** Bu kriterler, "başarısızlık" değil, **kaynakları doğru yere yönlendirme** aracıdır. Erken pivot, inatçı devamdan daha iyidir.

---

## 5. 36 aylık yol haritası

### 5.1. Çeyrek bazında

| Çeyrek | Odak | Ürün | Ticari | Ekip |
|---|---|---|---|---|
| **2027 Q1** | Doğrulama | Prototip, 5 tasarım ortağı | 30 görüşme, waitlist | 5-7 |
| **2027 Q2** | MVP | e-belge + Trendyol + mali müşavir portalı | 10-50 ödeyen | 8-10 |
| **2027 Q3** | İlk 100 | Hepsiburada, banka CSV, AI OCR | 50-100 ödeyen | 10-12 |
| **2027 Q4** | Ürün-pazar uyumu | SKU kârlılık, KDV/stopaj, mobil | 150-250 ödeyen; seed | 14-18 |
| **2028 Q1** | Ölçek | Amazon/N11/Shopify, banka API | 300-500 ödeyen | 18-22 |
| **2028 Q2** | Kanal | Ofis planı, white-label | 500-800 ödeyen | 22-26 |
| **2028 Q3** | Derinlik | e-SMM, e-İrsaliye, AI asistan | 1.000+ ödeyen | 26-30 |
| **2028 Q4** | Büyüme | Çoklu şirket, API | 1.500-2.000 ödeyen | 30-34 |
| **2029 Q1** | Verimlilik | Otomasyon, benchmark | 2.500+ ödeyen | 32-36 |
| **2029 Q2** | Genişleme | KOBİ dikeyleri | 3.500+ ödeyen | 34-38 |
| **2029 Q3** | Kârlılık | Finansal hizmet hazırlığı | 4.500+ ödeyen | 36-40 |
| **2029 Q4** | Liderlik | Yurt dışı pilot | 5.500+ ödeyen | 38-42 |

> Not: Takvim, 2026 Ekim'de başlanacağı varsayımıyla 2027-2029 olarak yazılmıştır. Gerçek başlangıç tarihine göre kaydırın.

### 5.2. Kilometre taşları ve kanıtlar

| Kilometre taşı | Ne zaman? | Kanıt |
|---|---|---|
| 5 tasarım ortağı | 3. ay | İmzalı niyet/ön ödeme |
| İlk 10 ödeyen | 5. ay | Fatura/ tahsilat |
| İlk 50 ödeyen | 6. ay | MRR 100k TL |
| İlk 100 ödeyen | 9. ay | MRR 250k TL |
| 500 ödeyen | 12-15. ay | ARR 10-20 mn TL |
| 1.000 ödeyen | 18-21. ay | ARR 40 mn TL |
| 2.500 ödeyen | 24-27. ay | ARR 100 mn TL |
| 5.000 ödeyen | 30-33. ay | ARR 180 mn TL |
| Aylık FAVÖK + | 24-25. ay | Finansal tablo |
| 230 mn TL ARR | 36. ay | ARR |

---

## 6. Karar kapıları (stage gates)

### Kapı 0: Kuruluş (0-3 ay)

- Şirket, ortaklık sözleşmesi, IP.
- KVKK/hukuk temeli.
- 30 görüşme, 5 tasarım ortağı.
- Entegratör/pazaryeri/banka API fizibilitesi.
- **Karar:** Devam / pivot / dur.

### Kapı 1: MVP (3-6 ay)

- 50 ödeyen, %60 aktivasyon, <3% churn.
- İlk mutabakat değeri kanıtı (en az 10 müşteride "fark bulduk").
- Destek maliyeti <gelirin %30'u.
- **Karar:** Ürün-pazar uyumu var mı? Seed'a çık mı?

### Kapı 2: Ölçek (6-12 ay)

- 300+ ödeyen, 20 mn TL ARR.
- CAC payback <18 ay, brüt marj >70%.
- Mali müşavir kanalı >25%.
- **Karar:** Seed/Series A; ekip büyüt; ikinci dikey.

### Kapı 3: Kârlılık (12-24 ay)

- 2.000+ ödeyen, 60 mn TL ARR.
- Aylık FAVÖK başabaşına yakın.
- Churn <2,5%.
- **Karar:** Kârlılık mı, büyüme mi? Yurt dışı mı, Türkiye derinliği mi?

### Kapı 4: Liderlik (24-36 ay)

- 5.000+ ödeyen, 180 mn TL+ ARR.
- FAVÖK pozitif.
- Mali müşavir ağı 300+ ofis.
- **Karar:** Bağımsız kârlılık, stratejik satış veya Series A.

---

## 7. Senaryo planlaması

| Tetikleyici | Erken sinyal | Tepki |
|---|---|---|
| **Incumbent fiyat kırdı** | Logo/KolayBi kampanyası; satışlarda fiyat itirazı | Değer bazlı satış; hafif plan; mali müşavir kanalı |
| **Pazaryeri API kısıtı** | API hata oranı artışı; yeni sözleşme talebi | Çoklu kanal; manuel import; partnerlik |
| **Churn yükseldi** | 30 gün giriş yok; destek talebi artışı | Aktivasyon/QBR; ürün sadeleştirme; fiyat kontrolü |
| **CAC yükseldi** | Kanal maliyeti artışı; dönüşüm düşüşü | Kanal mix; referans; içerik/SEO |
| **Fon bulunamadı** | Yatırımcı ilgisi az; pipeline zayıf | Gelir odaklı büyüme; KOSGEB/TÜBİTAK; ekip küçültme |
| **Regülasyon gecikti** | GİB tebliği ertelendi | e-ticaret mutabakatına ağırlık; e-belgeyi yavaşlat |
| **Veri ihlali** | Anormal erişim; alarm | Olay müdahale; KVKK bildirimi; müşteri iletişimi |

---

## 8. İlk 14 günde yapılacaklar

| Gün | Aksiyon | Sorumlu | Çıktı |
|---|---|---|---|
| 1 | Ekip/rol netleştir; proje iskeleti | CEO | Görev listesi |
| 2 | 20 satıcı/10 mali müşavir listesi | CEO/Satış | Görüşme pipeline |
| 3-4 | 5 satıcı görüşmesi | CEO/Ürün | Notlar, acı haritası |
| 5-6 | 5 mali müşavir görüşmesi | CEO/Satış | Kanal fizibilitesi |
| 7 | Trendyol/Hepsiburada API başvurusu | CTO | Başvuru/erişim |
| 8 | 3 entegratörle görüşme | CTO | Teklif/çerçeve |
| 9 | Kobaküs/Finberg görüşmesi | CTO | API/fiyat |
| 10 | Landing page + waitlist | Pazarlama | Yayın |
| 11 | Fiyat testi tasarımı | Ürün | 3 fiyat senaryosu |
| 12 | Hukuk/KVKK danışmanı | CEO | Kapsam/sözleşme |
| 13 | Finansal model v1 | CFO | Excel |
| 14 | Go/no-go ön değerlendirme | Tüm ekip | Karar notu |

---

## 9. Açık sorular

1. Satıcılar 2.490 TL/ay'a gerçekten ödeyecek mi? Hangi özellik olmadan "hayır" diyorlar?
2. Mali müşavirler hangi koşulda müşteri yönlendirir? Komisyon mu, ücretsiz ofis planı mı?
3. Trendyol/Hepsiburada API erişimi için resmi partner statüsü gerekiyor mu? Şartlar neler?
4. Hangi entegratör white-label + API + 10 yıl arşiv + uygun fiyat sunuyor?
5. KVKK/veri ikametgahı için hangi bulut sağlayıcı ve mimari? Hukuk görüşü ne?
6. AI belge doğruluğu Türkçe fiş/faturalarda yeterli mi? Maliyet/doğruluk?
7. İlk 50 müşteriye ulaşmak için en verimli kanal hangisi? Mali müşavir mi, topluluk mu, içerik mi?
8. Fiyat artışı churn'ü nasıl etkiliyor? Yıllık ön ödeme oranı ne?
9. Hangi dikey ikinci sırada? (inşaat, nakliye, klinik, emlak)
10. Yurt dışı fırsatı gerçek mi? Hangi pazar, hangi regülasyon?

---

## 10. Sonuç

Bu proje, "büyük pazar + zorunlu regülasyon + zayıf incumbent destek + olgun API'ler" kombinasyonu nedeniyle **gerçek bir fırsat**. Ancak:
- Generic ürünle değil, **dar ICP + derin iş akışı** ile kazanılır.
- Fiyatla değil, **değer ve güven** ile kazanılır.
- Tek başına ürünle değil, **mali müşavir kanalı + destek + entegrasyon** ile kazanılır.
- Disiplinli stage-gate yönetimi olmadan, 3. yılda "iyi bir ürün ama yavaş büyüyen" bir şirkete dönüşme riski var.

**İlk karar:** 90 günlük doğrulama planını başlat. Kod, 5 tasarım ortağı ve 3 imzalı niyetten sonra.

---

## Bu bölümün kaynakları

- [S1] GİB 2025 Faaliyet Raporu: https://www.bdturkey.com/gelir-idaresi-baskanligi-2025-yili-faaliyet-raporu-analizi
- [S8] Logo IR sunumu: https://cdn.logo.com.tr/files/logocomtr/Uploads/Documents/Logo-IR-presentation_April2026.pdf
- [S24] Şikayetvar Paraşüt: https://www.sikayetvar.com/parasut
- [S25] Şikayetvar Logo İşbaşı: https://www.sikayetvar.com/logo-isbasi
- [S26] Trendyol API: https://developers.trendyol.com/docs/cari-hesap-ekstresi-entegrasyonu
- [S30] Pennylane: https://multiples.vc/private-comps/pennylane
- [S31] TÜBİTAK BiGG: https://tubitak.gov.tr/tr/destekler/sanayi/ulusal-destek-programlari/1812-yatirim-tabanli-girisimcilik-destek-programi-bigg-yatirim
