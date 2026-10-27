# 90 Günlük Doğrulama ve MVP Hazırlık Planı

**Başlangıç:** 26 Ekim 2026  
**Bitiş:** 24 Ocak 2027  
**Amaç:** Kod yazmaya başlamadan önce müşteri acısını, ödeme isteğini, kanal fizibilitesini ve teknik entegrasyonları doğrulamak; 5 tasarım ortağı ve 3 imzalı niyetle MVP'ye geçiş kararı almak.

---

## 1. Başarı kriterleri (90 gün sonunda)

| Kriter | Hedef | Ölçüm |
|---|---:|---|
| Müşteri görüşmesi | 30+ | Görüşme notları |
| Aynı acıyı doğrulayan | 20+ | Etiketleme |
| Tasarım ortağı | 5 | İmzalı niyet/ön ödeme |
| İmzalı niyet mektubu | 3+ | PDF |
| Waitlist | 100+ | Landing page |
| API erişimi | 3+ | Trendyol/Hepsiburada/entegratör |
| Prototip testi | 10 kullanıcı | "Kullanırım" diyen 6+ |
| Fiyat sinyali | 3 plan | Hangi plan daha çok seçildi? |
| Go/no-go | Karar | Toplantı notu |

---

## 2. Haftalık plan

### Hafta 1 (26 Ekim - 1 Kasım): Kurulum

**Hedef:** Ekip, kapsam ve görüşme pipeline'ı.

| Görev | Sorumlu | Çıktı |
|---|---|---|
| Ekip rolleri ve çalışma düzeni | CEO | RACI |
| 30 satıcı + 15 mali müşavir listesi | CEO/Satış | CRM/Sheet |
| Görüşme rehberi (satıcı/mali müşavir) | Ürün | Doküman |
| Landing page taslağı | Pazarlama | Wireframe |
| Finansal model v0 | CFO | Excel |
| Hukuk/KVKK danışmanı seçimi | CEO | Kısa liste |

**Karar:** Hangi segmentle başlıyoruz? (Öneri: pazaryeri satıcısı.)

---

### Hafta 2 (2-8 Kasım): İlk 10 satıcı görüşmesi

**Hedef:** Acıyı ve mevcut iş akışını anlamak.

| Görev | Sorumlu | Çıktı |
|---|---|---|
| 10 satıcı görüşmesi (30-45 dk) | CEO/Ürün | Notlar |
| Görüşmeleri etiketleme (mutabakat, belge, nakit) | Ürün | Acı haritası |
| 3 rakip kullanıcısıyla ek görüşme | Ürün | Churn/geçiş nedeni |
| Landing page metni | Pazarlama | Taslak |
| Trendyol/Hepsiburada API başvurusu | CTO | Başvuru |

**Çıktı:** İlk 10 görüşmenin özeti; en sık 3 acı.

---

### Hafta 3 (9-15 Kasım): İlk 10 mali müşavir görüşmesi

**Hedef:** Kanal fizibilitesi ve entegrasyon ihtiyacı.

| Görev | Sorumlu | Çıktı |
|---|---|---|
| 10 mali müşavir görüşmesi | CEO/Satış | Notlar |
| Mevcut yazılım/entegrasyon haritası | Ürün | Tablo |
| Ofis planı fiyat testi | CFO | 3 fiyat |
| E-Defter/e-belge partner görüşmesi | CTO | 3 teklif |
| KVKK/hukuk ilk görüşme | CEO | Kapsam notu |

**Çıktı:** Mali müşavirlerin "neden kullanır/ne engel" listesi; 3 entegratör kısa listesi.

---

### Hafta 4 (16-22 Kasım): Sentez ve prototip kapsamı

**Hedef:** 20 görüşmeden ortak acıyı çıkarmak; MVP kapsamını daraltmak.

| Görev | Sorumlu | Çıktı |
|---|---|---|
| Görüşme sentezi | Ürün | 1 sayfalık içgörü |
| MVP kapsamı v1 (3 modül) | Ürün/CTO | PRD taslağı |
| Prototip akışları (Figma) | Tasarım | 5 ekran |
| Fiyatlandırma v1 | CFO | Plan tablosu |
| Waitlist landing page canlı | Pazarlama | URL |

**Karar:** Hangi 3 özellik MVP'de? Hangi 3 özellik "sonra"?

---

### Hafta 5 (23-29 Kasım): Fiyat testi + prototip

**Hedef:** Ödeme isteğini ölçmek.

| Görev | Sorumlu | Çıktı |
|---|---|---|
| 10 kişiye 3 fiyat planı sunumu | Satış | Tercih dağılımı |
| Van Westendorp soruları | Ürün | Fiyat aralığı |
| Tıklanabilir prototip | Tasarım | Figma link |
| 5 kullanıcı testi | Ürün | Bulgular |
| Rakip fiyat tablosu güncelleme | Pazarlama | CSV |

**Çıktı:** Fiyat aralığı; prototipin anlaşılırlığı; "kullanırım" oranı.

---

### Hafta 6 (30 Kasım - 6 Aralık): Tasarım ortakları

**Hedef:** 5 tasarım ortağı ve 3 imzalı niyet.

| Görev | Sorumlu | Çıktı |
|---|---|---|
| 10 aday satıcıya teklif | CEO | 5 imza |
| 3 mali müşavir ofisine pilot teklifi | Satış | 2 imza |
| Pilot sözleşmesi (basit) | Hukuk | Şablon |
| Onboarding akışı | Ürün | Adım listesi |
| Veri erişim/izin formu | Hukuk | KVKK uyumlu |

**Çıktı:** 5 tasarım ortağı; 3 imzalı niyet/ön ödeme.

---

### Hafta 7 (7-13 Aralık): Teknik fizibilite

**Hedef:** Entegrasyonların mümkün olduğunu kanıtlamak.

| Görev | Sorumlu | Çıktı |
|---|---|---|
| Trendyol API test: sipariş/ekstre | CTO | Çalışan script |
| Hepsiburada API test | CTO | Çalışan script |
| Entegratör test: e-Fatura | CTO | Test fatura |
| Kobaküs/Finberg API görüşmesi | CTO | Teklif/limitler |
| Mali müşavir export formatları | Ürün | Luca/Zirve/Logo örnekleri |

**Çıktı:** Teknik risk listesi; MVP takvimi.

---

### Hafta 8 (14-20 Aralık): Prototip testi + waitlist

**Hedef:** 10 kullanıcı testi; 100 waitlist.

| Görev | Sorumlu | Çıktı |
|---|---|---|
| 10 kullanıcı testi | Ürün | Kayıt/analiz |
| Landing page A/B testi | Pazarlama | 2 varyant |
| İçerik: "Trendyol komisyon" rehberi | Pazarlama | Yayın |
| Waitlist e-posta otomasyonu | Pazarlama | 3 e-posta |
| Fiyat sayfası | Pazarlama | Yayın |

**Çıktı:** 100+ waitlist; prototip "kullanırım" oranı; içerik trafiği.

---

### Hafta 9 (21-27 Aralık): İş modeli ve hukuk

**Hedef:** Şirketleşme, sözleşme, KVKK.

| Görev | Sorumlu | Çıktı |
|---|---|---|
| Şirket türü/ortaklık | CEO/Hukuk | Karar |
| Kullanıcı sözleşmesi/ gizlilik | Hukuk | Taslak |
| KVKK aydınlatma/açık rıza | Hukuk | Taslak |
| VERBIS kaydı planı | Hukuk | Checklist |
| Sigorta/veri işleyen sözleşmeleri | Hukuk | Taslak |

**Çıktı:** Hukuki kuruluş planı; sözleşme taslakları.

---

### Hafta 10 (28 Aralık - 3 Ocak): MVP backlog ve mimari

**Hedef:** 6 aylık MVP planı.

| Görev | Sorumlu | Çıktı |
|---|---|---|
| Mimari kararlar (ADR) | CTO | 5 ADR |
| Veri modeli v1 | CTO | ERD |
| Sprint 0 backlog | Ürün/CTO | 60 story |
| Test stratejisi | QA | Plan |
| İşe alım planı | CEO | 5 rol |

**Çıktı:** MVP backlog; mimari; ekip planı.

---

### Hafta 11 (4-10 Ocak): Finans ve yatırımcı hazırlığı

**Hedef:** 50 mn TL fon planı; yatırımcı deck.

| Görev | Sorumlu | Çıktı |
|---|---|---|
| Finansal model v1 | CFO | Excel |
| Birim ekonomi | CFO | Tablo |
| Yatırımcı deck (10 slayt) | CEO | PDF |
| TÜBİTAK BiGG başvuru planı | CEO | Takvim |
| KOSGEB/melek listesi | CEO | Pipeline |

**Çıktı:** Yatırımcı deck; başvuru planı.

---

### Hafta 12 (11-17 Ocak): Go/no-go

**Hedef:** Devam/pivot/dur kararı.

| Görev | Sorumlu | Çıktı |
|---|---|---|
| Tüm görüşmelerin sentezi | Ürün | Rapor |
| Kriter kontrolü | CEO | Scorecard |
| Risk/gözden geçirme | Tüm ekip | Risk listesi |
| 6 aylık plan revizyonu | CEO/CTO | Plan |
| Karar toplantısı | Tüm ekip | Karar notu |

**Çıktı:** Go/no-go kararı; 6 aylık MVP planı; kaynak ihtiyacı.

---

## 3. Görüşme lojistiği

### Satıcı bulma kanalları

- Trendyol/Hepsiburada satıcı Facebook/WhatsApp grupları.
- LinkedIn: "E-ticaret müdürü", "E-ticaret operasyon", "Kurucu" (1-50 çalışan).
- E-ticaret ajansları ve entegratörler (referans).
- Instagram'da aktif satıcılar.
- Muhasebe ofislerinin e-ticaret müşterileri.

### Mali müşavir bulma kanalları

- LinkedIn: SMMM, mali müşavir, muhasebe bürosu.
- Meslek odaları (İSMMMO, ASMMMO) etkinlikleri.
- Luca/Zirve/Logo kullanıcı grupları.
- Tanıdık mali müşavirler.

### Görüşme kuralları

- 30-45 dakika; kayıt izni iste.
- Açık uçlu sorular; çözüm önermeden dinle.
- "Daha önce ne yaptınız?" ve "Ne kadar ödediniz?" sor.
- Fiyat sorusunu sona bırak; önce değer.
- Görüşme sonunda 2 referans iste.

---

## 4. Prototip kapsamı (Figma)

### Ekran 1: Dashboard

- Bu ay ciro, net kâr, KDV/stopaj.
- Beklenen hakediş.
- Eksik fatura/belge uyarısı.
- "3 fark bulduk" kartı.

### Ekran 2: Mutabakat

- Sipariş listesi; eşleşen/eşleşmeyen.
- Fark açıklaması (komisyon/iade/kargo/stopaj).
- Manuel düzeltme.

### Ekran 3: Fatura

- Siparişten fatura oluşturma.
- Toplu fatura.
- GİB durumu.

### Ekran 4: Mali müşavir portalı

- Müşteri listesi.
- Eksik belge.
- Onay kuyruğu.
- Dışa aktarım.

### Ekran 5: Fiyat/onboarding

- Plan seçimi.
- 3 adımda kurulum.
- ROI hesabı.

---

## 5. Bütçe (90 gün)

| Kalem | Tahmini tutar (TL) | Not |
|---|---:|---|
| Ekip (3-5 kişi, 3 ay) | 1.500.000-2.500.000 | Kurucu maaşları dahil/ hariç |
| Hukuk/KVKK | 100.000-200.000 | Sözleşme/aydınlatma |
| Tasarım/prototip | 50.000-100.000 | Figma/danışman |
| Landing page/içerik | 30.000-60.000 | Freelance |
| API/test maliyetleri | 20.000-50.000 | Entegratör test |
| Seyahat/etkinlik | 50.000-100.000 | Oda/etkinlik |
| Yazılım lisansları | 20.000-40.000 | |
| **Toplam** | **~1,8-3,0 mn TL** | |

**Not:** Kurucular maaş almıyorsa alt sınır; alıyorsa üst sınır. Bu bütçe, MVP geliştirme bütçesi değil, **doğrulama** bütçesidir.

---

## 6. Riskler ve önlemler (90 gün)

| Risk | Önlem |
|---|---|
| Görüşme bulamamak | 3 kanal paralel; referans; küçük teşvik |
| Satıcıların fiyat itirazı | ROI hesabı; ücretsiz mutabakat raporu |
| Mali müşavirlerin ilgisizliği | Ofis planı; ücretsiz pilot; eğitim |
| API erişim gecikmesi | Manuel/CSV fallback; alternatif entegratör |
| Hukuk/KVKK gecikmesi | Erken danışman; şablon sözleşme |
| Ekip uyumsuzluğu | Haftalık retrospektif; net roller |
| Kapsam kayması | "Yapılmayacaklar" listesi; stage gate |

---

## 7. Haftalık ritim

- **Pazartesi:** Haftalık plan (30 dk).
- **Salı-Perşembe:** Görüşmeler/geliştirme.
- **Cuma:** Demo/retrospektif (45 dk); metrik güncelleme.
- **Cuma:** Yatırımcı/müşteri özeti (1 sayfa).

---

## 8. Go/no-go scorecard

| Kriter | Ağırlık | Puan (0-10) | Ağırlıklı |
|---|---:|---:|---:|
| Acı doğrulaması | 25% | | |
| Ödeme isteği | 20% | | |
| Tasarım ortağı taahhüdü | 15% | | |
| API/teknik fizibilite | 15% | | |
| Mali müşavir kanalı | 10% | | |
| Rekabet/farklılaşma | 10% | | |
| Ekip/uyum | 5% | | |
| **Toplam** | **100%** | | **/10** |

**Karar:**
- **8-10:** Go; MVP'ye tam hız.
- **6-7,9:** Şartlı go; eksikleri 30 günde kapat.
- **4-5,9:** Pivot; farklı ICP/kanal dene.
- **<4:** Dur; kaynakları koru.

---

## 9. İlk 90 günün çıktıları (teslim listesi)

1. 30+ görüşme notu ve sentez raporu.
2. 5 tasarım ortağı + 3 imzalı niyet.
3. Landing page + 100+ waitlist.
4. Tıklanabilir prototip + 10 kullanıcı testi.
5. Fiyatlandırma raporu (3 plan, tercih dağılımı).
6. Teknik fizibilite raporu (Trendyol/Hepsiburada/entegratör/banka).
7. Hukuk/KVKK temel dokümanları.
8. Finansal model v1 + yatırımcı deck.
9. MVP backlog + mimari kararlar.
10. Go/no-go karar notu.

---

## 10. Son söz

Bu 90 günün amacı **haklı çıkmak değil, gerçeği öğrenmek**. Eğer satıcılar ödeme yapmıyorsa, mali müşavirler kanal olmuyorsa veya API erişimi yoksa, bunu 6 ay kod yazdıktan sonra öğrenmek çok pahalı olur. Bu plan, en pahalı hataları en erken aşamada yakalamak için var.
