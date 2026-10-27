# Varsayımlar ve Güven Seviyeleri

**Tarih:** 26 Ekim 2026  
**Amaç:** Bu dosyadaki tahminlerin hangi varsayımlara dayandığını, hangilerinin yüksek/düşük güvenilirlikte olduğunu ve nasıl doğrulanacağını açıkça göstermek.

> **Kural:** Bir sayı resmi kaynaktan gelmiyorsa, bu dosyada "varsayım" olarak etiketlenir. Yatırımcı sunumunda bu ayrım korunmalıdır.

---

## 1. Pazar varsayımları

| # | Varsayım | Değer | Güven | Dayanak | Doğrulama |
|---|---|---|---:|---|---|
| P1 | KOBİ sayısı | 3.928.000 | **Yüksek** | TÜİK 2024 [S4] | Resmi veri |
| P2 | e-Fatura mükellefi | 1.937.308 | **Yüksek** | GİB 2025 [S1] | Resmi veri |
| P3 | e-Arşiv portal kullanıcısı | 2.313.965 | **Yüksek** | GİB 2025 [S1] | Resmi veri |
| P4 | e-Defter başvurusu | 2.192.798 | **Yüksek** | GİB 2025 [S1] | Resmi veri |
| P5 | E-ticaret işletmesi | 600.800 | **Orta** | Ticaret Bakanlığı/İkas [S5][S39] | Resmi rapor |
| P6 | Trendyol aktif satıcı | ~280.000 | **Düşük-Orta** | İkincil kaynak [S40] | Trendyol resmi verisi |
| P7 | Hepsiburada satıcı | ~200.000 | **Düşük-Orta** | İkincil kaynak [S41] | Hepsiburada resmi verisi |
| P8 | Aktif SMMM | ~59.958 | **Yüksek** | TÜRMOB [S33] | Resmi veri |
| P9 | Mali müşavir ofisi | ~20.000 | **Orta** | Mikrogrup/Arma 2023 [S38] | TÜRMOB/oda kayıtları |
| P10 | Bulut ön muhasebe penetrasyonu | %20-30 | **Düşük** | Bottom-up tahmin | 20+ görüşme, pazar payı |
| P11 | E-ticaret mutabakat ihtiyacı | %30-50 | **Düşük** | Bottom-up tahmin | Satıcı görüşmeleri |
| P12 | TAM | 10-25 mlr TL | **Düşük** | Bottom-up + Logo geliri çapraz kontrol | Aşağıdan yukarı model |
| P13 | SAM | 2-5 mlr TL | **Düşük** | TAM'ın alt kümesi | Ürün/segment netleştikçe |
| P14 | SOM (3 yıl) | ~231 mn TL ARR | **Düşük** | Baz senaryo | Gerçek satış verisi |

**Not:** P10-P14, bu dosyanın en zayıf sayılarıdır. Yatırımcıya "resmi pazar büyüklüğü" olarak sunulmamalı; "iş planı tahmini" olarak etiketlenmelidir.

---

## 2. Ürün ve fiyat varsayımları

| # | Varsayım | Değer | Güven | Dayanak | Doğrulama |
|---|---|---|---:|---|---|
| U1 | Satıcı plan fiyatları | 990/2.490/4.990 TL/ay | **Orta** | Rakip fiyatları + değer | 30 fiyat görüşmesi |
| U2 | Plan mix | %50/%35/%15 | **Düşük** | Tahmin | İlk 100 müşteri |
| U3 | Blended satıcı ARPU | 2.200 TL/ay | **Orta** | Plan mix + ek modül | 3 ay gerçek veri |
| U4 | Ofis planı | 1.490/3.490 TL/ay | **Orta** | Luca/Zirve/Logo fiyatları | 10 ofis görüşmesi |
| U5 | Ofis ARPU | 2.500 TL/ay | **Düşük** | Tahmin | Pilot |
| U6 | Yıllık fiyat artışı | %20 | **Orta** | Enflasyon | Yıllık plan |
| U7 | Kontör marjı | %20-30 | **Orta** | Entegratör fiyatları | 3 teklif |
| U8 | Ücretsiz deneme | 14 gün | **Yüksek** | Piyasa standardı | A/B test |
| U9 | Yıllık indirim | %17 | **Orta** | Piyasa standardı | Dönüşüm testi |
| U10 | Mali müşavir referans komisyonu | %15-20 | **Düşük** | Tahmin | Ofis görüşmeleri |

---

## 3. Finansal varsayımlar

| # | Varsayım | Değer | Güven | Dayanak | Doğrulama |
|---|---|---|---:|---|---|
| F1 | Aylık logo churn (satıcı) | %2,1 | **Düşük-Orta** | SMB SaaS benchmark | 6 aylık kohort |
| F2 | Aylık logo churn (ofis) | %1,0 | **Düşük** | Tahmin | Pilot |
| F3 | CAC (satıcı) | 12.000 TL | **Düşük-Orta** | Kanal tahmini | İlk 100 müşteri |
| F4 | CAC (ofis) | 7.000 TL | **Düşük** | Tahmin | İlk 20 ofis |
| F5 | Brüt marj | %78 | **Orta** | Rakip/SaaS benchmark | 3 ay P&L |
| F6 | Destek maliyeti | Brüt marj içinde | **Düşük** | Tahmin | Destek ticket verisi |
| F7 | Personel maliyeti | 100k/120k/144k TL/ay | **Orta** | İstanbul piyasası | İşe alım |
| F8 | Headcount | 14/24/36 | **Orta** | Plan | Aylık gözden geçirme |
| F9 | S&M / gelir | %35/%25/%18 | **Düşük** | Tahmin | CAC verisi |
| F10 | Diğer opex | 5/8/12 mn TL/yıl | **Orta** | Tahmin | Gerçek giderler |
| F11 | Fiyat/maaş artışı | %20/yıl | **Orta** | Enflasyon | Yıllık |
| F12 | Fon | 30+20 mn TL | **Orta** | Plan | Yatırımcı görüşmeleri |
| F13 | Aylık FAVÖK başabaşı | 24-25. ay | **Düşük** | Model | Gerçek veri |
| F14 | 3. yıl ARR | 231 mn TL | **Düşük** | Model | Gerçek veri |
| F15 | LTV/CAC | ~6,8x | **Düşük** | Formül | Kohort |

**Kritik uyarı:** F1, F3, F5, F6, F9 ve F13-F15, modelin en hassas ve en az kanıtlanmış varsayımlarıdır. İlk 6 ayda gerçek veriyle güncellenmeden yatırımcıya "kesin" gibi sunulmamalıdır.

---

## 4. Teknik varsayımlar

| # | Varsayım | Değer | Güven | Dayanak | Doğrulama |
|---|---|---|---:|---|---|
| T1 | Trendyol API erişimi | Mevcut ve yeterli | **Orta** | Developer docs [S26] | Başvuru/test |
| T2 | Hepsiburada API erişimi | Mevcut ve yeterli | **Orta** | Developer portal [S27] | Başvuru/test |
| T3 | Entegratör white-label | Mevcut | **Orta** | Piyasada örnekler | 3 teklif |
| T4 | Banka agregatörü | Kobaküs/Finberg yeterli | **Orta** | Sağlayıcı iddiası [S28] | Teknik test |
| T5 | AI OCR doğruluğu | %90+ | **Düşük-Orta** | Genel LLM yetenekleri | 1.000 belge testi |
| T6 | AI maliyeti | <0,50 TL/belge | **Düşük** | Tahmin | Gerçek fatura |
| T7 | 10.000 tenant ölçek | Tek mimariyle | **Orta** | Mimari plan | Yük testi |
| T8 | %99,9 uptime | Ulaşılabilir | **Orta** | SaaS standardı | İzleme |
| T9 | KVKK veri ikametgahı | Türkiye'de mümkün | **Orta** | Bulut bölgeleri | Hukuk/teknik |
| T10 | 10 yıl arşiv | Entegratörle mümkün | **Yüksek** | Mevzuat/entegratör | Sözleşme |

---

## 5. Rekabet varsayımları

| # | Varsayım | Güven | Doğrulama |
|---|---|---|---|
| C1 | Logo ve TeamSystem fiyatı agresif tutmaya devam eder | **Orta** | Fiyat takibi |
| C2 | Paraşüt destek şikayetleri devam eder | **Düşük-Orta** | Şikayetvar/anket |
| C3 | Mali müşavirler mevcut yazılımı değiştirmez, entegrasyon ister | **Orta** | 15 ofis görüşmesi |
| C4 | E-ticaret satıcıları 2.490 TL/ay'a ödeyebilir | **Düşük** | Fiyat testi |
| C5 | KolayBi sınırsız kontör modelini sürdürür | **Düşük** | Fiyat takibi |
| C6 | Yeni girişim için 12-18 ay farklılaşma penceresi var | **Orta** | Rakip yol haritası |

---

## 6. Varsayım değiştiğinde ne olur?

| Varsayım | Değişim | Etki |
|---|---|---|
| Churn | %2,1 → %3,0 | LTV -%30; LTV/CAC ~4,8x; büyüme için daha fazla CAC |
| ARPU | 2.200 → 1.800 TL | 3. yıl ARR -%18; FAVÖK -%30 |
| CAC | 12.000 → 20.000 TL | CAC payback 7 → 11,7 ay; LTV/CAC ~4,1x |
| Brüt marj | %78 → %68 | 3. yıl FAVÖK -15-20 mn TL |
| Yeni müşteri | Baz → -%40 | 3. yıl ARR ~117 mn TL; FAVÖK negatif |
| Fiyat artışı | %20 → %10 | 3. yıl ARR -%15-20 |

---

## 7. Varsayımların güncellenme takvimi

| Zaman | Hangi varsayımlar? | Veri kaynağı |
|---|---|---|
| 30. gün | Fiyat, acı, kanal | 30 görüşme |
| 90. gün | CAC, aktivasyon, dönüşüm | 5 tasarım ortağı |
| 6. ay | Churn, ARPU, brüt marj | 50 ödeyen |
| 12. ay | LTV, CAC payback, NRR | 300+ ödeyen |
| 24. ay | Ölçek, destek maliyeti, marj | 2.000+ ödeyen |

---

## 8. Sonuç

Bu dosyadaki varsayımlar, "kesin gerçekler" değil, **yönetilebilir hipotezler**dir. Her hipotez, bir metrik ve bir doğrulama yöntemiyle eşleştirildi. Yeni veri geldiğinde:
1. Varsayımı güncelle.
2. Finansal modeli yeniden çalıştır.
3. Stratejiyi gözden geçir.
4. Karar notunu arşivle.

**En önemli üç varsayım:** Churn, CAC ve ARPU. Bu üçü, iş modelinin kaderini belirler. İlk 6 ayda bunları gerçek veriyle ölçmeden ölçekleme yapılmamalıdır.
