# 06 — İş Modeli, Finans ve GTM

**Tarih:** 26 Ekim 2026  
**Amaç:** Gelir modelini, birim ekonomiyi, 3 yıllık senaryoları, fon ihtiyacını ve pazara giriş (GTM) planını netleştirmek.

---

## 1. Yönetici özeti

- **Gelir modeli:** Satıcı abonelikleri (990/2.490/4.990 TL/ay) + mali müşavir ofis planları (1.490/3.490 TL/ay) + e-belge kontör marjı + ek modüller.
- **Birim ekonomi:** 2.200 TL/ay blended ARPU, %78 brüt marj, ~12.000 TL CAC, %2,1 aylık churn → CAC geri dönüşü ~7 ay, LTV/CAC ~6,8x.
- **Baz senaryo:** 3. yılda ~5.700 satıcı + ~360 ofis, ~231 mn TL ARR, ~167 mn TL gelir, ~+26 mn TL FAVÖK; aylık FAVÖK başabaşı 24-25. ay.
- **Bear:** 3. yılda ~3.200 satıcı, ~117 mn TL ARR, ~85 mn TL gelir, ~-17 mn TL FAVÖK; 36. ayda zor başabaş. **Bull:** ~8.200 satıcı, ~361 mn TL ARR, ~260 mn TL gelir, ~+69 mn TL FAVÖK.
- **Fon ihtiyacı:** 50 mn TL (30 mn TL başlangıç + 20 mn TL 12. ay). Bear senaryoda 60 mn TL gerekebilir. TÜBİTAK BiGG/KOSGEB/melek + seed.
- **GTM:** Önce mali müşavir referansı ve satıcı toplulukları; sonra içerik/SEO, ücretli arama, pazaryeri iş ortakları. İlk 50 müşteri founder-led satış ve beyaz eldiven onboarding.

---

## 2. Gelir modeli

### 2.1. Gelir kalemleri

| Kalem | Açıklama | Brüt marj | Ne zaman? |
|---|---|---:|---|
| **Satıcı aboneliği** | Aylık/yıllık plan | %80-85 | MVP |
| **Mali müşavir ofis planı** | Müşteri sayısına göre | %85-90 | 6-9 ay |
| **e-Belge kontör marjı** | Entegratör maliyeti + %20-30 | %20-30 | MVP |
| **Ek modüller** | Ek pazaryeri, ek şirket, AI paketi | %80+ | 6-12 ay |
| **Kurumsal/özel entegrasyon** | Yüksek hacimli satıcı | %60-70 | 12+ ay |
| **Finansal hizmetler** | Faktoring/işletme sermayesi (lisanslı ortak) | Komisyon | 24+ ay |
| **Veri/benchmark** | Anonim sektör raporları | %90 | 24+ ay |

**İlk 18 ay odak:** Abonelik + kontör marjı. Finansal hizmetler, ürün-pazar uyumu ve ölçek olmadan başlamamalı.

### 2.2. Fiyatlandırma

| Plan | Aylık (KDV hariç) | Yıllık | Hedef | Tahmini mix |
|---|---:|---:|---|---:|
| Satıcı Başlangıç | 990 TL | 9.900 TL | Küçük satıcı | %50 |
| Satıcı Büyüme | 2.490 TL | 24.900 TL | Ana ICP | %35 |
| Satıcı Pro | 4.990 TL | 49.900 TL | Büyüyen satıcı | %15 |
| Ofis | 1.490 TL | 14.900 TL | Küçük ofis | %70 |
| Ofis Pro | 3.490 TL | 34.900 TL | Büyük ofis | %30 |

**Blended ARPU hesabı (satıcı):**

- 0,50 × 990 = 495 TL
- 0,35 × 2.490 = 871,5 TL
- 0,15 × 4.990 = 748,5 TL
- **Toplam = 2.115 TL/ay**; ek modüller/kontör ile ~2.200 TL/ay.

**Ofis ARPU:** 0,70 × 1.490 + 0,30 × 3.490 = 1.043 + 1.047 = **2.090 TL/ay**; modelde 2.500 TL/ay (daha büyük ofisler ve ek müşteri ücretleri).

### 2.3. Fiyat artışı ve KDV

- Yıllık fiyat artışı: enflasyon + ürün değeri; modelde yıllık **%20** varsayıldı.
- KDV: yazılım hizmeti %20; fiyatlar KDV hariç gösterilir, faturada eklenir.
- Yıllık ödeme indirimi: ~%17 (2 ay bedava).
- Kurumsal: teklif; 10.000+ sipariş/ay.
- Kontör: entegratör maliyeti + %20-30; şeffaf gösterim.

---

## 3. Birim ekonomi

### 3.1. Varsayımlar

| Parametre | Değer | Not |
|---|---:|---|
| Blended ARPU (satıcı) | 2.200 TL/ay | Plan mix + ek modül |
| Brüt marj | %78 | Entegratör/kontör, bulut, ödeme, AI, destek |
| Aylık logo churn | %2,1 | SMB için iyimser-orta |
| CAC (satıcı) | 12.000 TL | Mali müşavir referansı + içerik + satış |
| CAC (ofis) | 7.000 TL | Referans/etkinlik |
| Müşteri yaşam süresi | 1 / 0,021 ≈ 47,6 ay | Churn sabit varsayımı |
| LTV (gelir) | 2.200 × 47,6 ≈ 104.720 TL | Brüt marj öncesi |
| LTV (brüt kâr) | 104.720 × 0,78 ≈ 81.682 TL | |
| LTV/CAC | 81.682 / 12.000 ≈ **6,8x** | Sağlıklı |
| CAC geri dönüş | 12.000 / (2.200 × 0,78) ≈ **7,0 ay** | Hedef <12 ay |
| Net revenue retention | %100-110 | Ek modül/şirket artışı |

**Yorum:** CAC 12.000 TL ve churn %2,1 varsayımıyla birim ekonomi sağlıklı. Ancak:
- Churn %3'e çıkarsa LTV/CAC ~4,8x'e, geri dönüş ~7 ay kalır (CAC aynı).
- CAC 20.000 TL'ye çıkarsa LTV/CAC ~4,1x, geri dönüş ~11,7 ay.
- ARPU 1.800 TL'ye düşerse LTV/CAC ~5,6x, geri dönüş ~8,5 ay.
- **Kritik:** Destek maliyeti brüt marja dahil; destek ekibi büyürse marj %70'e düşebilir. Bu, modelin en hassas noktası.

### 3.2. Mali müşavir kanalının ekonomisi

- Ofis başına CAC ~7.000 TL; ofis ARPU 2.500 TL/ay; brüt marj %85.
- Bir ofis, 20-50 satıcı müşterisi getirebilir; satıcı CAC'i %30-50 düşürür.
- Referans geliri: ilk yıl %15-20 komisyon veya ofis planında indirim.
- **Hedef:** 12. ayda yeni müşterilerin %30'u mali müşavir kanalından.

---

## 4. Üç yıllık senaryolar

> Aşağıdaki tablolar, `ekler/finansal-model.xlsx` içindeki varsayımlarla üretilmiştir. Nominal TL; yıllık %20 fiyat/maaş artışı; 36 ay. **Tahmin değil, planlama senaryosudur.**

### 4.1. Baz senaryo

| Metrik | 1. yıl | 2. yıl | 3. yıl |
|---|---:|---:|---:|
| Yeni satıcı | 675 | 2.100 | 4.260 |
| Yıl sonu satıcı | 628 | 2.387 | 5.679 |
| Yeni ofis | 24 | 126 | 246 |
| Yıl sonu ofis | 23 | 140 | 358 |
| Satıcı ARPU | 2.200 TL | 2.640 TL | 3.168 TL |
| Ofis ARPU | 2.500 TL | 3.000 TL | 3.600 TL |
| **Gelir** | **6,7 mn TL** | **50,4 mn TL** | **167,3 mn TL** |
| Brüt kâr | 5,2 mn TL | 39,3 mn TL | 130,5 mn TL |
| Personel | 16,8 mn TL | 34,6 mn TL | 62,2 mn TL |
| Satış-pazarlama | 2,3 mn TL | 12,6 mn TL | 30,1 mn TL |
| Diğer | 5,0 mn TL | 8,0 mn TL | 12,0 mn TL |
| **FAVÖK** | **-18,9 mn TL** | **-15,9 mn TL** | **+26,2 mn TL** |
| Nakit (50 mn TL fonla) | 10,9 mn TL | 14,1 mn TL | 36,9 mn TL |
| Aylık FAVÖK başabaşı | — | 24-25. ay | — |

**Yorum:** Baz senaryoda 3. yıl ARR ~231 mn TL. Bu, 5.700 satıcı ve 360 ofis ile ulaşılan bir ölçek. Yıllık gelir 167 mn TL; FAVÖK +26 mn TL. Nakit, 50 mn TL fonla 3. yıl sonunda ~37 mn TL. Bu, "kârlı ve bağımsız" bir SaaS için makul bir yörünge; ancak satış hızı ve churn varsayımları iddialı.

### 4.2. Bear senaryo

| Metrik | 1. yıl | 2. yıl | 3. yıl |
|---|---:|---:|---:|
| Yıl sonu satıcı | 368 | 1.366 | 3.189 |
| Yıl sonu ofis | 11 | 66 | 169 |
| **Gelir** | **3,6 mn TL** | **26,2 mn TL** | **85,2 mn TL** |
| **FAVÖK** | **-17,8 mn TL** | **-23,7 mn TL** | **-17,0 mn TL** |
| Nakit (60 mn TL fonla) | 12,1 mn TL | 8,5 mn TL | -0,8 mn TL* |
| Aylık FAVÖK başabaşı | — | — | 36. ay |

\* 60 mn TL fon varsayımıyla dahi 3. yıl sonunda ek sermaye ihtiyacı olabilir. Bear senaryoda maliyetleri kısmak veya fiyatı artırmak gerekir.

**Yorum:** Yavaş büyüme + yüksek sabit maliyet, nakit yakmaya devam ediyor. Bear'de 3. yıl sonunda 3.200 satıcı ve 117 mn TL ARR var; ama FAVÖK negatif. Bu senaryoda ya ek fon (20-30 mn TL) ya da ekip/kampanya küçültme gerekir.

### 4.3. Bull senaryo

| Metrik | 1. yıl | 2. yıl | 3. yıl |
|---|---:|---:|---:|
| Yıl sonu satıcı | 887 | 3.410 | 8.179 |
| Yıl sonu ofis | 23 | 173 | 459 |
| **Gelir** | **10,1 mn TL** | **77,5 mn TL** | **259,8 mn TL** |
| **FAVÖK** | **-20,1 mn TL** | **-9,0 mn TL** | **+69,3 mn TL** |
| Nakit (50 mn TL fonla) | 9,6 mn TL | 19,1 mn TL | 83,2 mn TL |
| Aylık FAVÖK başabaşı | — | 21. ay | — |

**Yorum:** Bull, güçlü mali müşavir kanalı + viral satıcı toplulukları + hızlı ürün iterasyonu gerektirir. 3. yıl ARR ~361 mn TL; bu, Türkiye'de ciddi bir SaaS liderliği adaylığı. Ancak destek ve entegrasyon maliyetleri de hızla artar; marj varsayımı %80'in altına düşebilir.

### 4.4. Senaryoların özeti

| Senaryo | 3. yıl satıcı | 3. yıl ARR | 3. yıl FAVÖK | Fon ihtiyacı | Başabaş |
|---|---:|---:|---:|---:|---|
| Bear | 3.189 | 117 mn TL | -17 mn TL | 60 mn TL | 36+ ay |
| Base | 5.679 | 231 mn TL | +26 mn TL | 50 mn TL | 24-25 ay (aylık) |
| Bull | 8.179 | 361 mn TL | +69 mn TL | 50 mn TL | 21 ay (aylık) |

---

## 5. Maliyet yapısı

### 5.1. Personel (aylık brüt + yük)

| Rol | 2026/2027 aralığı (TL/ay) | Not |
|---|---:|---|
| CTO/Backend lead | 220.000-300.000 | İstanbul piyasası |
| Senior full-stack | 150.000-220.000 | |
| Mid full-stack | 100.000-150.000 | |
| Entegrasyon mühendisi | 120.000-180.000 | |
| AI/Data | 150.000-250.000 | |
| DevOps | 140.000-200.000 | |
| Ürün tasarımcısı | 100.000-160.000 | |
| Ürün yöneticisi | 120.000-180.000 | |
| Satış | 80.000-120.000 + prim | |
| Destek | 55.000-80.000 | |
| Muhasebe/operasyon | 60.000-90.000 | |

**Model varsayımı:** Ortalama tam yüklü maliyet 100.000 TL/ay (1. yıl), 120.000 TL (2. yıl), 144.000 TL (3. yıl); headcount 14 → 24 → 36.

### 5.2. Diğer maliyetler

| Kalem | 1. yıl | 2. yıl | 3. yıl | Not |
|---|---:|---:|---:|---|
| Bulut/altyapı | Gelirin %3-5'i | %3-5 | %2-4 | Ölçekle azalır |
| Entegratör/kontör | Gelirin %8-12'si | %8-12 | %8-10 | Geçiş maliyeti |
| AI/OCR | Belge başına 0,20-0,50 TL | | | Hacimle düşer |
| Ödeme komisyonu | Gelirin %2-3'ü | | | iyzico/PayTR |
| Ofis/kira | 1,5-2,5 mn TL/yıl | | | Hibrit çalışma |
| Hukuk/muhasebe/denetim | 1,0-2,0 mn TL/yıl | | | KVKK, sözleşme |
| Pazarlama | Gelirin %18-35'i | | | CAC'a göre |
| Yazılım lisansları | 0,5-1,0 mn TL/yıl | | | |

### 5.3. Brüt marj hassasiyeti

| Senaryo | Brüt marj | Neden? |
|---|---:|---|
| İyi | %80-85 | Düşük destek, otomasyon, kontör marjı |
| Baz | %78 | Model varsayımı |
| Kötü | %65-70 | Yüksek destek, düşük kontör marjı, AI maliyeti |

**Kritik:** Destek, brüt marjın en büyük riski. İlk 6 ayda her 50 müşteriye 1 destek personeli; 12. ayda 100 müşteriye 1; otomasyonla 150'ye 1 hedeflenmeli.

---

## 6. Fon ihtiyacı ve kullanımı

### 6.1. Fon planı

| Aşama | Zaman | Tutar | Kaynak | Kilometre taşı |
|---|---|---:|---|---|
| Kuruluş + pre-seed | 0-6 ay | 30 mn TL | Kurucu, melek, TÜBİTAK BiGG | Şirket, MVP, 10-50 müşteri |
| Seed | 12-18 ay | 20 mn TL | VC/stratejik | 500+ müşteri, 20 mn TL ARR |
| **Toplam (base)** | 24 ay | **50 mn TL** | | |
| Bear ek | 24-30 ay | 10-20 mn TL | Köprü | Nakit akışı |

**TÜBİTAK BiGG:** 2026'da 1512 programı 900.000 TL hibe; 1812 programı 1,35 mn TL yatırım (hisse karşılığı) [S31]. KOSGEB Ar-Ge/İnovasyon ve Tekno-Initiative programları ek kaynak.

### 6.2. Kullanım dağılımı (50 mn TL)

| Kalem | Pay | Tutar |
|---|---:|---:|
| Ürün/mühendislik | %45 | 22,5 mn TL |
| Satış/pazarlama | %25 | 12,5 mn TL |
| Destek/operasyon | %15 | 7,5 mn TL |
| Uyum/hukuk/güvenlik | %10 | 5,0 mn TL |
| Yedek | %5 | 2,5 mn TL |

### 6.3. Yatırımcı hikayesi

- **Pazar:** 3,93 mn KOBİ; 1,94 mn e-Fatura; 600 bin e-ticaret; 20 bin mali müşavir ofisi.
- **Zamanlama:** 2026-2027 e-Arşiv dalgası; AI maliyeti; API olgunluğu.
- **Ürün:** Pazaryeri mutabakatı + mali müşavir işbirliği; kopyalanması zor operasyonel veri.
- **Metrikler:** 12. ayda 500+ müşteri, 20 mn TL ARR, <2,5% churn, CAC geri dönüşü <12 ay.
- **Benchmark:** Pennylane 200 mn EUR ARR, 4,25 mlr USD değerleme; Türkiye'de benzer modelin boşluğu [S30].
- **Riskler:** Açıkça anlatılmalı; incumbent fiyat baskısı, pazaryeri API bağımlılığı, churn.

**Değerleme beklentisi:** Türkiye'de seed aşamasında 5-10x ARR; Series A'da 8-15x ARR (piyasa koşullarına bağlı). 20 mn TL ARR'de 150-250 mn TL pre-money makul bir aralık olabilir; ancak bu, ekip, büyüme ve churn'e göre değişir. **Garanti değil.**

---

## 7. GTM (Go-to-Market) planı

### 7.1. Aşamalar

| Aşama | Zaman | Hedef | Ana kanal | Satış modeli |
|---|---|---|---|---|
| 0. Doğrulama | 0-3 ay | 30 görüşme, 5 tasarım ortağı | Kurucu ağı, LinkedIn, satıcı grupları | Founder-led |
| 1. İlk 50 | 3-6 ay | 50 ödeyen | Mali müşavir referansı, WhatsApp toplulukları | Founder + 1 satış |
| 2. İlk 500 | 6-12 ay | 500 ödeyen | İçerik/SEO, referans, ücretli arama | Inside sales |
| 3. Ölçek | 12-24 ay | 2.400 satıcı | Kanal programı, etkinlik, partner | Satış ekibi + partner |
| 4. Liderlik | 24-36 ay | 5.700 satıcı | Marka, pazaryeri iş ortaklığı, yurt dışı | Çok kanallı |

### 7.2. Kanal stratejisi

| Kanal | Pay (12. ay) | CAC | Neden? |
|---|---:|---:|---|
| **Mali müşavir referansı** | %35 | Düşük (7k) | Güven, ölçek, düşük churn |
| **Satıcı toplulukları/WhatsApp** | %25 | Düşük-orta (8k) | Hızlı geri bildirim, referans |
| **İçerik/SEO** | %20 | Orta (10k) | "Trendyol komisyon", "e-Arşiv 2026" aramaları |
| **Ücretli arama/sosyal** | %10 | Yüksek (18k) | Hızlı test, ölçek |
| **Pazaryeri/entegratör partnerliği** | %10 | Orta | Hazır taban |

**Not:** CAC rakamları hedef; kanal bazında 3 ay sonra gerçek veriyle güncellenmeli.

### 7.3. İçerik ve SEO stratejisi

Yüksek niyetli aramalar:

- "Trendyol komisyon hesaplama"
- "Trendyol mutabakat"
- "Pazaryeri muhasebesi"
- "e-Arşiv fatura 2026"
- "e-Fatura zorunluluğu 500 bin TL"
- "Mali müşavir belge toplama"
- "e-Defter berat"
- "Pazaryeri stopaj"
- "E-ticaret KDV"

**İçerik türleri:**
- Ücretsiz hesaplayıcılar (komisyon, kâr, KDV).
- Şablonlar (mutabakat Excel'i, belge listesi).
- Rehberler (e-Arşiv, e-Defter, pazaryeri vergi).
- Vaka çalışmaları ("3.200 siparişte 47.000 TL eksik hakediş bulduk").
- Webinarlar (mali müşavirler için).

**SEO rekabeti:** Paraşüt, Logo, KolayBi ve muhasebe blogları bu alanı domine ediyor. Yeni girişim, **hesaplayıcı + şablon + vaka** ile uzun kuyrukta kazanabilir; anahtar kelime başına 6-12 ay sabır gerekir.

### 7.4. Satış playbook'u

1. **Lead:** Pazaryeri satıcısı veya mali müşavir referansı.
2. **Nitelik:** Aylık sipariş, pazaryeri sayısı, mevcut yazılım, acı.
3. **Demo (20 dk):** Kendi verileriyle mutabakat; "3 fark" göster.
4. **Pilot (14 gün):** Ücretsiz; ilk mutabakat + 1 fatura.
5. **Teklif:** Büyüme planı; ROI hesabı.
6. **Onboarding (48 saat):** Pazaryeri + banka + fatura.
7. **QBR (90 gün):** "Ne kazandırdık?" raporu; ek modül.
8. **Referans:** Mali müşavir/ofis daveti; indirim.

### 7.5. Ortaklıklar

| Ortak | Ne sağlar? | Ticari model |
|---|---|---|
| **Mali müşavir ofisleri** | Müşteri, güven, onboarding | Referans komisyonu/indirim |
| **Pazaryeri entegratörleri** (Entegra, İDURUM) | Hazır satıcı tabanı | Gelir paylaşımı/API |
| **E-ticaret ajansları** | Kurulum, eğitim | Referans |
| **Bankalar** | Hesap hareketi, ödeme | API/komisyon |
| **Entegratörler** | e-belge altyapısı | Kontör marjı |
| **Muhasebe odaları** | Eğitim, etkinlik | Sponsorluk |
| **Kargo/ödeme şirketleri** | Entegrasyon, kampanya | Karşılıklı fayda |

---

## 8. Retention (elde tutma)

### 8.1. Aktivasyon

- İlk 48 saatte: pazaryeri + banka + ilk fatura + ilk mutabakat.
- İlk hafta: "3 fark" raporu; mali müşavir daveti.
- İlk ay: aylık kapanış; KDV/stopaj özeti.

### 8.2. Alışkanlık

- Haftalık WhatsApp/e-posta özeti: "Bu hafta 12.500 TL hakediş, 2 eksik fatura."
- Aylık kapanış kontrol listesi.
- Vergi takvimi hatırlatmaları.
- Yeni pazaryeri/ürün önerileri.

### 8.3. Churn sinyalleri

| Sinyal | Aksiyon |
|---|---|
| 14 gün giriş yok | E-posta/WhatsApp; başarı görüşmesi |
| 30 gün fatura yok | Onboarding kontrolü |
| 3+ destek talebi | Öncelikli inceleme; eğitim |
| Ödeme başarısız | Dunning; alternatif ödeme |
| Pazaryeri bağlantısı kopmuş | Otomatik uyarı + yeniden bağlama |
| Mali müşavir ayrılmış | Yeni mali müşavir daveti |

### 8.4. Genişleme

- Ek pazaryeri, ek şirket, ek kullanıcı.
- AI belge paketi, nakit akışı pro.
- Mali müşavir ofis planı.
- Finansal hizmetler (ileride).

---

## 9. KPI'lar ve yönetim dashboard'u

| KPI | Tanım | Hedef (12. ay) |
|---|---|---:|
| MRR | Aylık yinelenen gelir | 1,7 mn TL |
| ARR | MRR × 12 | 20 mn TL |
| Yeni müşteri/ay | Satıcı + ofis | 80-100 |
| Logo churn | Aylık kayıp | <2,5% |
| Net revenue retention | Genişleme dahil | >100% |
| CAC | Tam yüklü | <12.000 TL |
| CAC payback | Ay | <10 |
| Brüt marj | | >75% |
| Aktivasyon | 48 saat | >70% |
| İlk değer | İlk mutabakat | >80% |
| NPS | | >40 |
| Destek ilk yanıt | | <2 saat |
| Mali müşavir kanalı payı | Yeni müşteri | >30% |

---

## 10. Hassasiyet analizi

| Değişken | Baz | Kötü | İyi | 3. yıl FAVÖK etkisi |
|---|---:|---:|---:|---:|
| Aylık churn | 2,1% | 3,0% | 1,5% | ±8-12 mn TL |
| ARPU | 2.200 TL | 1.800 TL | 2.600 TL | ±20-30 mn TL |
| CAC | 12.000 TL | 20.000 TL | 8.000 TL | ±10-15 mn TL |
| Brüt marj | 78% | 68% | 82% | ±15-20 mn TL |
| Yeni müşteri | Baz | -40% | +40% | ±30-40 mn TL |
| Fiyat artışı | %20/yıl | %10 | %30 | ±15-25 mn TL |

**En hassas değişken:** Yeni müşteri sayısı ve ARPU. Churn ikinci sırada. Bu nedenle GTM ve fiyatlandırma, ürün kadar kritik.

---

## 11. Çıkış / stratejik seçenekler

| Seçenek | Zaman | Koşul | Getiri |
|---|---|---|---|
| **Bağımsız kârlı SaaS** | 3-5 yıl | 5.000+ müşteri, %20+ FAVÖK | Temettü/büyüme |
| **Stratejik satın alma** | 3-5 yıl | Logo/TeamSystem/Uyumsoft/banka/fintech | 4-8x ARR |
| **Private equity** | 5+ yıl | 20 mn USD+ ARR | 3-6x ARR |
| **Series A/B** | 2-4 yıl | Hızlı büyüme | Değerleme artışı |
| **Yurt dışı genişleme** | 3+ yıl | Ürün-kanal uyumu | Daha büyük TAM |

**Gerçekçi beklenti:** Türkiye'de 5.000-10.000 müşteriye ulaşan bir dikey SaaS, 300-600 mn TL ARR ile stratejik alıcı için cazip olabilir. Ancak bu, 3-5 yıllık disiplinli execution gerektirir; "hızlı zengin olma" senaryosu değil.

---

## 12. 90 günlük operasyon planı (özet)

| Hafta | Odak | Çıktı |
|---|---|---|
| 1-2 | 10 satıcı görüşmesi; fiyat testi | Acı haritası, 3 fiyat sinyali |
| 3-4 | 10 mali müşavir görüşmesi | Kanal fizibilitesi |
| 5 | 5 mevcut kullanıcı görüşmesi | Churn/geçiş nedenleri |
| 6 | Landing page + waitlist | 100+ lead |
| 7 | Tıklanabilir prototip | 10 kullanıcı testi |
| 8 | 5 tasarım ortağı | 5 imza/ön ödeme |
| 9-10 | Entegratör/pazaryeri/banka API | 3 teknik çerçeve |
| 11 | MVP backlog + mimari | Sprint planı |
| 12 | Go/no-go | Devam/pivot |

Detaylı plan: `plan/90-gunluk-plan.md`.

---

## Bu bölümün kaynakları

- [S7] Strategy&/PwC pazar raporu: https://www.strategyand.pwc.com/tr/tr/pdf/kobi-is-operasyonlari-yazilimi-pazar-ve-rekabet-ortami-analizi.pdf
- [S8] Logo IR sunumu: https://cdn.logo.com.tr/files/logocomtr/Uploads/Documents/Logo-IR-presentation_April2026.pdf
- [S9] Logo 2026 ilk yarı sonuçları: https://fintechtime.com/2026/08/logo-yazilim-2026-ilk-yari-finansal-sonuclarini-acikladi/
- [S30] Pennylane: https://multiples.vc/private-comps/pennylane
- [S31] TÜBİTAK BiGG: https://tubitak.gov.tr/tr/destekler/sanayi/ulusal-destek-programlari/1812-yatirim-tabanli-girisimcilik-destek-programi-bigg-yatirim
- [S32] Mükellef yatırımı: https://webrazzi.com/2024/06/03/mukellef-20-milyon-dolar-degerleme-uzerinden-yatirim-aldi/
- [S39] E-ticaret istatistikleri: https://braverytechnology.com/tr/e-ticaret-istatistikleri
