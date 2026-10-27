# 00 — Yönetici Özeti

**Tarih:** 26 Ekim 2026  
**Karar sorusu:** Türkiye'de Paraşüt/Logo benzeri bir muhasebe platformu kurmak stratejik olarak mantıklı mı; mantıklıysa hangi müşteri, ürün ve iş modeliyle?

---

## 1. Cevap önce: Ne yapmalı, ne yapmamalı?

### Yapılmaması gereken

- **"Daha ucuz Paraşüt" veya "daha güzel Logo" kopyası çıkarmak.** İki rakip de ölçek, marka, mali müşavir ağı ve fiyat avantajına sahip. Logo İşbaşı yılda 5.550 TL'den, KolayBi 10.800 TL'ye sınırsız e-fatura kontörüyle başlıyor. Burada fiyatla kazanmak intihar.
- **İlk yılda genel muhasebe, bordro, tam ERP veya kendi Özel Entegratör lisansını yapmak.** Bunlar yüksek capex, sertifikasyon ve operasyon yükü getirir; ürün-pazar uyumundan önce yapılmamalı.
- **"Tüm KOBİ'ler" diye geniş bir hedef kitle seçmek.** Bu, satış mesajını ve ürünü bulanıklaştırır; destek maliyetini patlatır.

### Yapılması gereken

**E-ticaret satıcısına odaklanan, AI-native bir finansal işletim sistemi kurmak; mali müşaviri hem kullanıcı hem dağıtım kanalı yapmak.**

Ürünün ilk vaadi:

> "Pazaryerinde ne kazandığını, ne kadar vergi ödeyeceğini ve paranın ne zaman geleceğini tek ekranda gör. Faturaların otomatik kesilsin; muhasebecinle aynı veri üzerinde çalış."

Bu, Paraşüt/Logo'nun ana ürününe göre daha dar ama daha acılı bir problem. Satıcı için komisyon, iade, kargo, stopaj ve hakediş mutabakatı doğrudan kârı etkiliyor; yanlış yapıldığında ceza veya nakit sıkışması doğuruyor. Mali müşavir için ise belge toplama ve tekrar eden veri girişi, her ay tekrarlayan bir işkence.

---

## 2. Pazar: Büyük, zorunlu, ama kalabalık

### Talep tarafı

| Gösterge | Değer | Kaynak / tarih |
|---|---:|---|
| KOBİ sayısı | 3.928.000 (tüm girişimlerin %99,6'sı) | TÜİK, 2024 [S4] |
| e-Fatura kullanan mükellef | 1.937.308 | GİB 2025 Faaliyet Raporu [S1] |
| e-Arşiv portalından fatura kesen mükellef | 2.313.965 | GİB 2025 [S1] |
| e-Defter başvurusu yapan mükellef | 2.192.798 | GİB 2025 [S1] |
| e-İrsaliye kullanan mükellef | 632.288 | GİB 2025 [S1] |
| e-SMM kullanan mükellef | ~365.700 | GİB 2025 [S1] |
| E-ticaret yapan işletme | ~600.800 | Ticaret Bakanlığı 2024 [S5] |
| Aktif mali müşavir (SMMM) | ~59.958 | TÜRMOB [S33] |
| Mali müşavir ofisi | ~20.000 | Mikrogrup/Arma Partners, 2023 [S38] |

### Neden şimdi?

1. **2026 e-Arşiv dalgası.** 1 Ocak 2026'dan itibaren bilanço esasına göre defter tutan mükellefler, tutara bakılmaksızın tüm faturalarını e-Arşiv olarak düzenlemek zorunda. Basit usul/işletme hesabı mükellefleri 31 Aralık 2026'ya kadar 3.000 TL'ye kadar kâğıt fatura kesebiliyor; 1 Ocak 2027'den itibaren onlar da tüm faturaları e-Arşiv yapmak zorunda [S2][S3].
2. **e-Fatura eşiği.** 2025 cirosu 3 milyon TL ve üzeri olanlar 1 Temmuz 2026'ya kadar e-Fatura'ya geçti; e-ticaret, gayrimenkul ve motorlu araç ticareti yapanlar için eşik 500 bin TL [S48]. 2026 cirosu 3 milyon TL'yi aşanlar 2027'de geçecek. Yani her yıl yeni bir zorunlu müşteri dalgası var.
3. **e-Defter yaygınlaşması.** 2,19 milyon mükellef e-Defter başvurusu yapmış durumda; 2026'da bilanço esası ve e-Fatura bağlantılı yeni zorunluluklar var [S1][S3].
4. **AI maliyeti düştü.** Fiş/fatura OCR, banka mutabakatı ve anomali tespiti artık küçük ekiplerle bile uygulanabilir. Paraşüt ve KolayBi AI özelliklerini duyurdu; ama AI henüz çoğunlukla "fiş okuma" seviyesinde. Asıl değer, **mutabakat ve karar desteğinde**.
5. **Açık bankacılık ve pazaryeri API'leri olgunlaştı.** Trendyol'un cari hesap ekstresi API'si, Hepsiburada developer portalı ve Kobaküs/Finberg gibi banka agregatörleri, 3-5 kişilik bir ekibin entegrasyon yapmasını mümkün kılıyor [S26][S27][S28].

### Pazar büyüklüğü: Dikkatli olun

Strategy&/PwC'nin 2020 raporu, Türkiye KOBİ iş operasyonları yazılım pazarını 2020'de ~1,2 milyar TL, 2026'da ~5 milyar TL olarak öngörüyordu. Bulut ön muhasebe alt pazarı 2020'de 34 milyon TL idi ve 2026'da 460 milyon TL'ye çıkacağı tahmin ediliyordu [S7]. **Bu rakamlar 2026 nominal değerleri olarak kullanılamaz**; Türkiye'deki enflasyon ve fiyat artışları nedeniyle gerçek pazar çok daha büyük.

Bunun yerine bu dosyada **aşağıdan yukarıya (bottom-up) bir tahmin** kullanıyoruz:

- 2,5-3,0 milyon e-belge yükümlüsü işletme
- %20-30'unun ücretli bulut ön muhasebe kullanması
- Yıllık 12.000-24.000 TL ARPU
- ≈ **6-22 milyar TL** yıllık yazılım pazarı (kaba tahmin)
- Buna 600 bin e-ticaret işletmesinin mutabakat/finans ihtiyacı ve 20 bin mali müşavir ofisinin yazılım harcaması eklenince **10-25 milyar TL** seviyesi konuşulabilir.

Bu bir resmi pazar büyüklüğü değil, **iş planı tahminidir**. Detay ve varsayımlar `01-pazar-ve-mevzuat.md` ve `ekler/varsayimlar.md` içinde.

### Pazarın gerçek yapısı

Pazar tek bir pazar değil, altı katmandan oluşuyor:

1. **Genel muhasebe / ERP:** Logo, Mikro, Netsis, Dia, Uyumsoft, ETA, Zirve. Mali müşavirlerin ve orta ölçekli şirketlerin derin muhasebe ihtiyacı.
2. **Bulut ön muhasebe:** Paraşüt, Logo İşbaşı, Bizim Hesap, KolayBi, Mükellef/Robom, BirFatura, Faturaport. KOBİ'nin günlük cari/stok/fatura işleri.
3. **e-Dönüşüm / entegratörlük:** Uyumsoft, EDM, Digital Planet, Turkcell e-Şirket, Mysoft, Ticari1, Fatura Entegratör. GİB'e e-belge gönderimi, saklama, kontör.
4. **Mali müşavir ofis yazılımı:** Luca (TÜRMOB/TESMER), Zirve Müşavir, Logo Mali Müşavir, Uyumsoft MüşavirPro+, Orka, ETA. Beyanname, e-Defter, berat, müşteri yönetimi.
5. **E-ticaret operasyon/entegrasyon:** Entegra, İDURUM, Ticari1, Sopyo, pazaryeri entegratörleri. Sipariş, stok, fatura, kargo.
6. **Finansal hizmetler:** Bankalar, ödeme kuruluşları, faktoring, işletme sermayesi. Henüz muhasebe yazılımıyla tam entegre değil.

**Paraşüt ve Logo çoğunlukla 2. ve 3. katmanda; mali müşavir derinliği 4. katmanda; e-ticaret mutabakatı ise 5. katmanda dağınık.** Asıl fırsat, 2 + 3 + 4 + 5'i tek bir iş akışında birleştirmek.

---

## 3. Rekabet: İki dev, birkaç hızlı challenger

| Oyuncu | Ölçek / sahiplik | Güçlü yön | Zayıf yön / boşluk |
|---|---|---|---|
| **Logo** | 230 bin+ müşteri; 2025 geliri 135 mn USD; 2026 ilk yarı 3,37 mlr TL ciro; 213 bin e-Servis müşterisi; 32,6 bin ERP abonesi | Marka, mali müşavir ağı, fiyat (5.550 TL/yıl), 1.000 kontör, 17 banka, geniş ürün | Legacy UX, modüler karmaşıklık, destek/performans şikayetleri, e-Arşiv hataları |
| **TeamSystem Türkiye / Mikrogrup** | 150 bin+ müşteri, ~20 bin mali müşavir ofisi; Paraşüt, Bizim Hesap, Dia, Nef | Paraşüt'ün UX'i, e-ticaret modülü, AI fiş okuma, TS CRM, güçlü sermaye | Paraşüt pahalı (11.280 TL/yıl + KDV); destek, iade, şablon ve portal kesintisi şikayetleri; yurt dışı veri aktarımı endişesi |
| **KolayBi** | 40 bin+ işletme; 10.800 TL/yıl (KDV dahil), sınırsız e-fatura kontörü | Agresif fiyat, sınırsız kontör, hızlı destek, pazaryeri entegrasyonu, Almanya/Romanya | Daha küçük marka ve mali müşavir ağı; ürün derinliği sınırlı |
| **Mükellef / Robom** | 2025'te 1,9 mn USD yatırım; 499 TL/ay | AI, düşük fiyat, pazaryeri entegrasyonu, mali müşavir kanalı | Erken aşama; stok yok; marka ve kapsam sınırlı |
| **Uyumsoft / EDM / Digital Planet / Turkcell** | Kurumsal e-dönüşüm ve mali müşavir yazılımı | Uyum, ölçek, kurumsal satış | KOBİ UX'i ve hızı; inovasyon yavaş |
| **Luca / Zirve / ETA / Orka** | Mali müşavirlerin derin muhasebe yazılımı | Beyanname/e-Defter derinliği, meslek örgütü ilişkisi | Pahalı, masaüstü ağırlıklı, UX eski, KOBİ ile işbirliği zayıf |
| **E-ticaret niş araçları** | Entegra, İDURUM, Ticari1, Sopyo | Pazaryeri entegrasyonu, hızlı kurulum | Muhasebe/vergi derinliği yok; parçalı çözüm |

**Sonuç:** Generic ön muhasebede fiyat rekabeti var; e-ticaret mutabakatı + mali müşavir işbirliği + AI'da ise **henüz kazanan tam çıkmamış**. Bu, giriş için en mantıklı boşluk.

---

## 4. Önerilen ürün: "Pazaryeri satıcısının finansal işletim sistemi"

### ICP (ilk 18 ay)

- **Birincil:** Yıllık 1-50 milyon TL GMV yapan, Trendyol/Hepsiburada/kendi sitesinde satan, 1-10 çalışanlı, bir mali müşavirle çalışan e-ticaret satıcısı.
- **İkincil:** 20-200 müşterisi olan, e-ticaret ve KOBİ ağırlıklı mali müşavir ofisi.
- **Değil:** 500 bin TL altı mikro esnaf (fiyat hassas, destek yükü yüksek) ve 250 milyon TL üstü kurumsal (ERP oyunu).

### İlk 6 ay MVP (üç modül)

1. **e-Belge otomasyonu:** e-Fatura/e-Arşiv oluşturma, gelen fatura kabul/ret, PDF/XML arşiv, kontör yönetimi. Kendi entegratör lisansı yok; lisanslı bir entegratörün API'si/white-label hizmeti kullanılır [S29].
2. **Pazaryeri mutabakatı:** Trendyol ve Hepsiburada sipariş, iade, komisyon, kargo, stopaj ve hakediş verilerini çekmek; sipariş → fatura → tahsilat eşleştirmesi; ürün bazında kâr ve KDV raporu [S26][S27].
3. **Mali müşavir portalı:** Müşteri listesi, eksik belge takibi, onay kuyruğu, Luca/Zirve/Logo/Uyumsoft'a aktarım (CSV/Excel/API), e-Defter ortağına gönderim.

### Sonraki 12 ay

- Banka entegrasyonu (Kobaküs/Finberg) ve otomatik mutabakat
- Amazon TR, N11, Shopify, İkas, Ticimax, WooCommerce
- Ürün maliyeti/COGS, nakit akışı tahmini, KDV/stopaj takvimi
- AI belge sınıflandırma, anomali tespiti, "bu ay ne kadar vergi ödeyeceğim?" asistanı
- Mali müşavir ofis planı ve referans programı

### İlk yıl yapılmayacaklar

Genel muhasebe, bordro, üretim planlama, POS, tam ERP, kendi entegratör lisansı, e-Defter motoru.

---

## 5. İş modeli ve fiyatlandırma

| Paket | Aylık fiyat (KDV hariç) | Kapsam | Hedef |
|---|---:|---|---|
| **Satıcı Başlangıç** | 990 TL | 500 sipariş/ay, 1 pazaryeri, e-Fatura/e-Arşiv, temel rapor | Küçük satıcı |
| **Satıcı Büyüme** | 2.490 TL | 3.000 sipariş/ay, 3 pazaryeri, mutabakat, banka, mali müşavir portalı | Ana ICP |
| **Satıcı Pro** | 4.990 TL | 10.000 sipariş/ay, sınırsız pazaryeri, COGS/kârlılık, AI, öncelikli destek | Büyüyen satıcı |
| **Mali Müşavir Ofis** | 1.490 TL | 25 müşteri, belge toplama, onay, dışa aktarım | Küçük ofis |
| **Mali Müşavir Ofis Pro** | 3.490 TL | 100 müşteri, white-label müşteri portalı, API | Büyük ofis |
| **Kurumsal** | Teklif | 10.000+ sipariş, özel entegrasyon, SLA | Yüksek hacim |

Ek gelir: e-belge kontörü (geçiş + %20-30 marj), ek şirket, ek pazaryeri, AI belge paketi, danışmanlık. Uzun vadede: işletme sermayesi/faktoring, ödeme, sigorta ve vergi danışmanlığı pazar yeri (lisanslı ortaklarla).

**Neden bu fiyat?** Satıcı için değer, bir aylık muhasebe/entegrasyon maliyetinden veya bir cezadan düşük olmalı. 2.490 TL/ay, orta ölçekli bir satıcının bir kez kaçırdığı KDV/stopaj veya yanlış mutabakatın maliyetinden daha düşük. Mali müşavir için 1.490 TL/ay, bir personelin yarı zamanlı maliyetinin altında.

---

## 6. Finansal özet (baz senaryo)

| Metrik | 1. yıl | 2. yıl | 3. yıl |
|---|---:|---:|---:|
| Ödeyen satıcı (yıl sonu) | ~630 | ~2.390 | ~5.680 |
| Mali müşavir ofisi | ~23 | ~140 | ~360 |
| Ortalama satıcı ARPU | 2.200 TL/ay | 2.640 TL/ay | 3.170 TL/ay |
| Gelir | ~6,7 mn TL | ~50,4 mn TL | ~167,3 mn TL |
| Brüt kâr (%78) | ~5,2 mn TL | ~39,3 mn TL | ~130,5 mn TL |
| Personel | ~16,8 mn TL | ~34,6 mn TL | ~62,2 mn TL |
| Satış-pazarlama | ~2,3 mn TL | ~12,6 mn TL | ~30,1 mn TL |
| Diğer işletme giderleri | ~5,0 mn TL | ~8,0 mn TL | ~12,0 mn TL |
| **FAVÖK** | **~-18,9 mn TL** | **~-15,9 mn TL** | **~+26,2 mn TL** |
| Aylık FAVÖK başabaşı | — | 24-25. ay | — |
| Yıllık kârlılık | — | — | 3. yıl |

**Yatırım ihtiyacı:** 24 ay için 50 milyon TL (yaklaşık 1 milyon USD): 30 milyon TL başlangıç + 20 milyon TL 12. ayda. Bear senaryoda 60 milyon TL gerekebilir. İlk aşamada TÜBİTAK BiGG (900 bin TL hibe veya 1,35 milyon TL yatırım), KOSGEB ve melek yatırımcı; 12-18. ayda 500+ müşteri ve 20 mn TL ARR sonrası seed.

**Önemli uyarı:** Bu tablo bir bütçe değil, senaryodur. Gerçek sonuç; müşteri kazanım hızı, churn, destek maliyeti ve entegratör komisyonlarına göre ciddi sapabilir. `ekler/finansal-model.xlsx` içindeki varsayımları değiştirerek kendi senaryonuzu üretin.

---

## 7. Neden kazanabiliriz? (ve neden kazanamayabiliriz?)

### Kazanma koşulları

1. **Dar ICP ve acılı problem:** Tüm KOBİ'lere değil, pazaryeri satıcısına odaklanmak.
2. **Mutabakat derinliği:** Komisyon + iade + kargo + stopaj + hakediş + COGS'u tek doğru şekilde eşleştirmek. Bu, kopyalanması zor bir operasyonel bilgi birikimi.
3. **Mali müşavir ağı:** Her ofis 50-200 müşteri getirir; satış maliyetini düşürür ve churn'ü azaltır. Pennylane örneği: gelirin %40'ı mali müşavir lisanslarından; 800 bin KOBİ, 6 bin mali müşavir [S30].
4. **Destek ve güven:** Rakiplerin en zayıf noktası destek. WhatsApp/telefon desteği, net SLA, şeffaf yenileme, veri ikametgahı ve kolay çıkış vaadi.
5. **Entegrasyon moat'ı:** Her pazaryeri/banka/entegratör adaptörü, kümülatif bir avantaj. 12-18 ayda 10+ entegrasyon, rakip için kopyalama maliyetini artırır.

### Kazanmama riskleri

1. **Logo/TeamSystem fiyat kırar veya paketler.** Logo İşbaşı zaten 5.550 TL/yıl; TeamSystem Paraşüt'ü çapraz satabilir. Buna karşı fiyat değil, **iş akışı derinliği** ile yarışılmalı.
2. **Pazaryeri API'leri kısıtlar veya değişir.** Trendyol/Hepsiburada erişimi tek taraflı; sözleşme ve yedek veri stratejisi gerekir.
3. **Mali müşavirler direnir.** "Bir program daha" istemezler; mevcut Luca/Zirve/Logo ile entegre olmak, onları değiştirmeye çalışmaktan daha akıllıca.
4. **Churn ve destek maliyeti.** Küçük satıcılar mevsimseldir; desteğe boğulursanız brüt marj erir. Self-servis + topluluk + mali müşavir desteği şart.
5. **Regülasyon değişir.** e-Arşiv/e-Defter takvimi kayarsa talep zamanlaması değişir; çoklu senaryo ve esnek ürün gerekir.

---

## 8. 90 günde go/no-go

### Go (devam) kriterleri

- 30 görüşmenin en az 20'sinde aynı üç acı doğrulandı: mutabakat, belge toplama, nakit/vergi görünürlüğü.
- 5 satıcı ve 2 mali müşavir ofisi "ödeyen tasarım ortağı" olmayı kabul etti (niyet mektubu veya ön ödeme).
- Trendyol/Hepsiburada API erişimi ve bir entegratörle ticari çerçeve netleşti.
- 3 aylık prototip testinde 10 kişiden en az 6'sı "bunu kullanırım" dedi.
- CAC'in 18 ay içinde geri dönme olasılığı, 2.490 TL/ay ARPU ve %2 churn varsayımıyla makul.

### No-go / pivot (dur) kriterleri

- Satıcılar 1.500 TL/ay üstü fiyata "hayır" diyorsa ve değer kanıtı zayıfsa.
- Mali müşavirler "mevcut programımı değiştirmem" diyor ve entegrasyon kabul etmiyorsa.
- Pazaryeri API erişimi 3 ay içinde çözülemiyorsa.
- Destek maliyeti gelirin %30'unu aşıyorsa.
- 6. ayda 30 ödeyen müşteriye ulaşılamıyorsa.

---

## 9. Sonuç

Türkiye'de muhasebe yazılımı pazarı büyük, zorunlu ve büyümeye devam ediyor; ancak kopya ürünle kazanılamayacak kadar rekabetçi. Kazanma ihtimali en yüksek strateji, **e-ticaret satıcısının finansal operasyonlarını otomatikleştiren, mali müşavirle köprü kuran ve AI'ı mutabakat/karar katmanında kullanan** bir ürünle girmek. Bu, hem yüksek ödeme isteği olan bir müşteriye hitap eder hem de Paraşüt/Logo'nun genelci yapısının derinleşemediği bir boşluğu hedefler.

**İlk adım:** 30 müşteri görüşmesi + 5 tasarım ortağı + entegratör/pazaryeri/banka API görüşmeleri. Kod, bu doğrulamadan sonra.
