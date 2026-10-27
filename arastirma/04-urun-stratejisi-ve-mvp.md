# 04 — Ürün Stratejisi ve MVP

**Tarih:** 26 Ekim 2026  
**Amaç:** Hangi ürünü, kime, hangi kapsamla ve hangi fiyatla sunacağımızı netleştirmek; 6 ayda çıkabilecek MVP'nin sınırlarını çizmek.

---

## 1. Yönetici özeti

- **Ürün vizyonu:** Pazaryeri satıcısının finansal işletim sistemi; mali müşaviriyle aynı veri üzerinde çalışan, AI destekli bir platform.
- **İlk ICP:** Yıllık 1-50 milyon TL GMV, ayda 300-20.000 sipariş, Trendyol/Hepsiburada ağırlıklı, 1-10 çalışanlı satıcı.
- **MVP (6 ay):** e-Fatura/e-Arşiv (partner entegratör), pazaryeri mutabakatı (Trendyol + Hepsiburada), mali müşavir portalı, banka hareketi içe aktarma, temel raporlar.
- **Fiyat:** 990 / 2.490 / 4.990 TL/ay satıcı; 1.490 / 3.490 TL/ay mali müşavir ofisi.
- **Yapılmayacaklar:** Genel muhasebe, bordro, üretim, POS, kendi entegratör lisansı, e-Defter motoru.
- **Başarı kriteri:** 6. ayda 50 ödeyen müşteri, %70 aktivasyon, <2,5% aylık churn, ilk 10 müşteride net ROI kanıtı.

---

## 2. Vizyon ve konumlandırma

### Vizyon

> "Türkiye'deki her e-ticaret satıcısının, finansal verisini tek ekranda görmesini ve mali müşaviriyle aynı dili konuşmasını sağlamak."

### Konumlandırma cümlesi

> **Pazaryeri satıcıları için finansal işletim sistemi:** komisyon, iade, kargo, stopaj ve hakedişi otomatik mutabakatlaştırır; faturaları keser; KDV/nakit akışını önceden gösterir; mali müşavirinizle aynı ekranda çalışır.

### Kategori

- "Muhasebe programı" değil; **"pazaryeri finans ve mutabakat platformu"**.
- "ERP" değil; **"satıcının CFO'su"**.
- "Mali müşavir yazılımı" değil; **"mali müşavirle ortak çalışma alanı"**.

Bu kategori seçimi önemli: Paraşüt/Logo ile doğrudan "muhasebe programı" kategorisinde karşılaştırılmamak, fiyatı değil değeri konuşturur.

### Neden bu giriş stratejisi? (alternatifler)

| Strateji | Avantaj | Dezavantaj | Yeni girişim için uygunluk |
|---|---|---|---|
| **Genel ön muhasebe kopyası** | Büyük TAM, tanıdık kategori | Logo/Paraşüt/KolayBi fiyat ve dağıtım gücü; düşük farklılaşma | **Düşük** |
| **Mali müşavir-first platform** (Pennylane modeli) | Güçlü dağıtım, düşük churn, yüksek güven | Muhafazakâr alıcı, uzun satış, Luca/Zirve/Logo entegrasyonu şart | **Orta-yüksek** (2. aşama) |
| **E-ticaret satıcısı finans OS** | Acılı problem, yüksek ödeme isteği, API moat'ı, net ROI | Daha dar TAM, pazaryeri bağımlılığı, mevsimsel churn | **Yüksek** (1. aşama) |
| **Sadece e-fatura portalı** | Düşük geliştirme maliyeti | Commodity, fiyat savaşı, düşük marj | **Düşük** |
| **Tam ERP / bordro** | Yüksek ARPU | Uzun satış, ağır uyum, güçlü incumbents | **Çok düşük** |

**Karar:** E-ticaret satıcısı finans OS ile başla; mali müşavir portalını kanal olarak ekle; 18-24 ayda mali müşavir-first ve genel KOBİ katmanına genişle.

---

## 3. ICP ve persona

### 3.1. Birincil ICP: "Büyüyen pazaryeri satıcısı"

| Özellik | Aralık |
|---|---|
| Yıllık GMV | 1-50 milyon TL |
| Aylık sipariş | 300-20.000 |
| Pazaryerleri | Trendyol + Hepsiburada; %30 kendi sitesi |
| Çalışan | 1-10 |
| Muhasebe | Dışarıdan mali müşavir; içeride 0-1 muhasebe personeli |
| Ürün | Moda, ev, elektronik aksesuar, kozmetik, hobi |
| Acı | Kâr görünürlüğü, mutabakat, vergi, nakit akışı |
| Bütçe | 1.500-5.000 TL/ay yazılım |

**Nitelikli müşteri sinyalleri:**
- Ayda en az 300 sipariş.
- En az 2 pazaryeri veya kendi sitesi.
- Son 6 ayda ciro artışı.
- Mali müşaviriyle veri paylaşımında sorun yaşıyor.
- Excel'de kâr/mutabakat tablosu tutuyor.
- e-Fatura mükellefi veya 500 bin TL e-ticaret eşiğini aşmış.

### 3.2. İkincil ICP: "E-ticaret odaklı mali müşavir ofisi"

| Özellik | Aralık |
|---|---|
| Müşteri | 20-200 |
| E-ticaret müşterisi | 5-50 |
| Ekip | 1-10 |
| Mevcut yazılım | Luca, Zirve, Logo, Uyumsoft |
| Acı | Belge toplama, veri girişi, e-Defter/berat, müşteri iletişimi |
| Bütçe | 1.000-4.000 TL/ay ofis planı |

### 3.3. Persona: "Satıcı Serkan"

- 34 yaşında, İstanbul'da, 6 kişilik ekip.
- Trendyol'da moda aksesuar, Hepsiburada'da elektronik satıyor.
- Aylık 4.000 sipariş, yıllık ~18 milyon TL GMV.
- Excel'de komisyon/kargo tablosu var; ama iade ve stopajı tam hesaplayamıyor.
- Mali müşaviri ay sonunda ekstre istiyor; Serkan yetiştiremiyor.
- "Bu ay kâr ettim mi?" sorusuna net cevap veremiyor.
- Çözüm için ayda 2.500 TL'ye kadar ödeyebilir; ama "işe yaradığını görmek" istiyor.

### 3.4. Persona: "Mali müşavir Merve"

- 41 yaşında, Ankara'da, 4 kişilik ofis, 120 müşteri.
- Luca kullanıyor; memnun ama yavaş ve pahalı buluyor.
- Müşterilerden belge toplamak için WhatsApp grubu var; her ay kriz.
- 8 e-ticaret müşterisi var; ekstrelerini anlamakta zorlanıyor.
- Genç personeli modern bir arayüz istiyor.
- "Luca'dan vazgeçmem" diyor; ama "üstüne bir katman" istiyor.
- Ofis planı için ayda 1.500-3.000 TL ödeyebilir.

---

## 4. Değer önerisi ve mesaj mimarisi

### Ana mesaj

> **"Pazaryerinde ne kazandığını gör. Faturanı otomatik kes. Muhasebecinle aynı ekranda ol."**

### Mesaj katmanları

| Katman | Mesaj | Kanıt |
|---|---|---|
| **Fonksiyonel** | Komisyon, iade, kargo, stopaj ve hakedişi otomatik eşleştirir | Trendyol/Hepsiburada API, mutabakat motoru |
| **Ekonomik** | Kaçak kârı ve fazla vergiyi bulur; ceza riskini azaltır | Ürün bazında kâr, KDV/stopaj tahmini |
| **Duygusal** | "Bu ay ne kazandım?" sorusuna net cevap; kontrol hissi | Dashboard, haftalık özet |
| **Sosyal** | Mali müşavirinle çatışma değil, işbirliği | Ortak portal, onay akışı |
| **Güven** | Verin Türkiye'de, istediğinde indir/sil, şeffaf fiyat | KVKK, veri ikametgahı, sözleşme |

### Rakip karşılaştırmalı mesaj

| Rakip | Onların mesajı | Bizim cevabımız |
|---|---|---|
| Paraşüt | "En kolay ön muhasebe" | "Ön muhasebe değil, pazaryeri kârlılığı; muhasebecinle aynı ekran." |
| Logo İşbaşı | "Ucuz ve kolay e-fatura" | "Fatura zaten olmalı; asıl sorun komisyon/iade/stopaj mutabakatı." |
| KolayBi | "Sınırsız kontör" | "Kontör maliyeti değil, kaçak kâr; sınırsız mutabakat." |
| Bizim Hesap | "En kapsamlı ön muhasebe" | "Kapsam değil, odak; e-ticaret satıcısının iş akışı." |
| Mükellef | "AI + mali müşavir" | "AI + mali müşavir + pazaryeri mutabakatı." |

---

## 5. Ürün ilkeleri

1. **Compliance-first:** e-Fatura/e-Arşiv/e-Defter kurallarına uyum, ürünün temeli. Hata affedilmez.
2. **Mali müşavir dostu:** Mevcut yazılımı değiştirmeyiz; veriyi ona temiz ve otomatik aktarırız.
3. **AI + insan onayı:** AI önerir, insan onaylar. GİB'e otomatik gönderim yalnızca açık onayla.
4. **Şeffaf fiyat:** Gizli kontör, otomatik yenileme sürprizi yok. Her kalem görünür.
5. **Veri sahipliği:** Müşteri verisini istediği zaman indirebilir, silebilir; lock-in yok.
6. **Mobil-first:** Satıcı sahada; fatura, tahsilat, belge fotoğrafı mobilde olmalı.
7. **Türkçe destek:** WhatsApp/telefon/canlı sohbet; ilk yanıt <2 saat.
8. **Ölçülebilir ROI:** Her müşteriye "bu ay ne kazandırdık?" raporu.

---

## 6. MVP kapsamı (MoSCoW)

### 6.1. Must-have (ilk 6 ay)

| # | Özellik | Neden? | Kabul kriteri |
|---|---|---|---|
| M1 | e-Fatura/e-Arşiv oluşturma (partner API) | Yasal zorunluluk; ürünün temeli | Fatura 10 sn içinde GİB'e gider; PDF/XML arşivlenir |
| M2 | Gelen e-Fatura/e-Arşiv kabul/ret | Satıcı gelen belgeleri yönetmeli | Liste, kabul/ret, muhasebe kodu önerisi |
| M3 | Trendyol sipariş/iade/komisyon/kargo/hakediş çekme | Ana acı | Son 90 gün veri; saatlik senkron |
| M4 | Hepsiburada sipariş/iade/komisyon/hakediş çekme | İkinci kanal | Son 90 gün veri; günlük senkron |
| M5 | Sipariş→fatura otomasyonu | Zaman kazandırır | Kural bazlı; toplu fatura; iade faturası |
| M6 | Mutabakat motoru | Ürünün kalbi | Sipariş-hakediş-komisyon-kargo eşleşmesi; fark açıklaması |
| M7 | Ürün/SKU kârlılık raporu | "Ne kazandım?" | COGS + komisyon + kargo + iade + stopaj sonrası net kâr |
| M8 | KDV/stopaj özeti | Vergi görünürlüğü | Aylık tahmini KDV/stopaj; mali müşavire export |
| M9 | Banka hareketi içe aktarma | Nakit akışı | CSV/Excel; ilk aşamada manuel; sonra API |
| M10 | Mali müşavir portalı | Kanal + retention | Müşteri listesi, eksik belge, onay, export |
| M11 | Dışa aktarım | Mevcut yazılımla uyum | Luca/Zirve/Logo/Uyumsoft formatında CSV/Excel |
| M12 | Abonelik/ödeme | Gelir | iyzico/PayTR; plan, fatura, iptal |
| M13 | Onboarding | Aktivasyon | 15 dakikada pazaryeri + banka + ilk fatura |
| M14 | Audit log/rol bazlı erişim | Güven | Kim ne yaptı? Geri alınamaz işlem izi |

### 6.2. Should-have (6-9 ay)

- Ürün COGS/maliyet içe aktarma (Excel, CSV).
- Nakit akışı tahmini (30/60/90 gün).
- e-SMM (serbest meslek).
- Çoklu şirket.
- WhatsApp bildirimleri (fatura, eksik belge, ödeme).
- Mobil uygulama (React Native/Expo).
- AI fiş/fatura OCR (ön muhasebe gideri).
- Amazon TR, N11, Shopify, İkas, Ticimax, WooCommerce.
- Mali müşavir ofis planı ve referans programı.

### 6.3. Could-have (9-18 ay)

- e-İrsaliye.
- e-Defter/e-berat partner entegrasyonu.
- AI asistan ("bu ay ne kadar KDV ödeyeceğim?").
- Sektör benchmark'ları (anonim).
- API/webhook (kendi ekosistemi).
- Pazaryeri reklam maliyeti entegrasyonu.
- İşletme sermayesi/faktoring ön başvuru.

### 6.4. Won't-have (ilk 12 ay)

- Genel muhasebe/mizan/bilanço.
- Bordro/SGK.
- Üretim planlama/MRP.
- POS/yazarkasa.
- Kendi Özel Entegratör lisansı.
- e-Defter motoru.
- Tam ERP.
- Yurt dışı pazaryerleri (ilk 12 ay).

---

## 7. Modül detayları

### 7.1. e-Belge modülü

**Amaç:** Satıcının fatura kesme, gelen faturayı kabul etme ve arşivleme işini otomatikleştirmek.

**Özellikler:**
- e-Fatura, e-Arşiv, e-SMM (sonra), e-İrsaliye (sonra).
- Partner entegratör API'si; kendi lisansı yok.
- Fatura şablonları: sade, markalı, çoklu dil (ileride).
- Toplu fatura, iade faturası, tevkifat/istisna kodları.
- Gelen fatura kutusu; kabul/ret; muhasebe kodu önerisi.
- PDF/XML arşiv; 10 yıl saklama (partner + kendi arşiv).
- Kontör yönetimi: bakiye, uyarı, otomatik yükleme.
- GİB durum takibi; hata mesajları; yeniden gönderim.

**Teknik not:** Entegratör API'si seçilirken şu kriterler: e-Fatura/e-Arşiv/e-İrsaliye/e-SMM kapsamı, white-label desteği, SLA, kontör fiyatı, arşiv saklama, API dokümantasyonu, test ortamı, KVKK/veri ikametgahı.

### 7.2. Pazaryeri mutabakat modülü

**Amaç:** Satıcının pazaryeri ekstresi ile sipariş/fatura/ödeme arasındaki farkı otomatik bulmak ve kârı göstermek.

**Veri kaynakları:**
- Trendyol: siparişler, iadeler, komisyon, kargo, hizmet bedeli, stopaj, hakediş, cari hesap ekstresi [S26].
- Hepsiburada: sipariş, iade, komisyon, kargo, hakediş [S27].
- Banka: gelen hakediş, komisyon ödemesi, iade.
- Muhasebe: fatura, cari hesap, KDV.

**Eşleştirme mantığı:**
1. **Sipariş → fatura:** Her sipariş için fatura var mı? Tutar/KDV doğru mu?
2. **Sipariş → hakediş:** Hakediş tutarı = satış - komisyon - kargo - stopaj - iade - diğer kesintiler.
3. **Hakediş → banka:** Bankaya gelen tutar, beklenen hakedişle eşleşiyor mu?
4. **İade → komisyon iadesi:** İade edilen siparişin komisyonu geri alınmış mı?
5. **Kargo → desi/teslimat:** Kargo tutarı, desi ve teslimat tipiyle uyumlu mu?
6. **Stopaj → vergi:** Stopaj oranı ve tutarı doğru mu?
7. **Fark → açıklama:** Eşleşmeyen tutar için "neden?" etiketi (fiyat farkı, kargo, iade, komisyon, eksik fatura).

**Çıktılar:**
- Sipariş bazında kâr/zaran.
- SKU bazında kâr/zaran.
- Pazaryeri bazında kâr/zaran.
- Ay sonu mutabakat raporu.
- "Bu ay 37.500 TL eksik/fazla" uyarısı.
- Mali müşavire gönderilecek mutabakat paketi.

**Zorluklar:**
- Pazaryeri veri modeli farklı; iade/komisyon kuralları değişken.
- Kargo desi hesaplaması ve kampanya indirimleri.
- Stopaj/KDV tevkifatı.
- Aynı siparişin birden fazla faturaya bölünmesi.
- İade sonrası komisyon iadesinin gecikmesi.

**Çözüm:** Kural motoru + manuel düzeltme + AI öneri. Her kural versiyonlanır; audit log tutulur.

### 7.3. Mali müşavir portalı

**Amaç:** Mali müşavirin müşteriden belge toplama, onaylama ve dışa aktarma işini tek ekrana toplamak.

**Özellikler:**
- Müşteri listesi; her müşteri için eksik belge, bekleyen onay, son işlem.
- Müşteri daveti; markalı portal (ofis adı/logo).
- Belge talebi: WhatsApp/e-posta/portal; otomatik hatırlatma.
- Belge yükleme: fotoğraf, PDF, e-fatura XML; AI OCR.
- Onay kuyruğu: mali müşavir onaylar; muhasebe kodu önerilir.
- Dışa aktarım: Luca/Zirve/Logo/Uyumsoft formatları; CSV/Excel; ileride API.
- e-Defter/e-berat: partner entegrasyonu; dosya hazırlama/ kontrol listesi.
- Beyanname takvimi; hatırlatma.
- Raporlar: müşteri bazında KDV, stopaj, kâr, nakit.
- Yetkilendirme: personel rolleri, müşteri erişimi, audit log.

**Neden önemli?**
- Mali müşavir, her ay onlarca müşteriden belge topluyor; bu iş **yüksek frekanslı, düşük katma değerli** bir iş.
- Mevcut yazılımlar (Luca, Zirve, Logo) derin muhasebe sunuyor; ama müşteriyle işbirliği katmanı zayıf.
- Portal, satıcı ürününün **retention** ve **dağıtım** motoru olur.

### 7.4. Banka ve nakit akışı

**Amaç:** Satıcının banka hareketlerini otomatik çekmek, hakediş/komisyon eşleştirmek, nakit akışını tahmin etmek.

**Yaklaşım:**
- İlk aşama: CSV/Excel içe aktarma; manuel eşleştirme.
- İkinci aşama: Kobaküs/Finberg gibi açık bankacılık agregatörüyle API [S28].
- Üçüncü aşama: Nakit akışı tahmini; "önümüzdeki 30 günde ne kadar nakit girecek/çıkacak?"
- Uyarılar: "Bu hafta 3 fatura vadesi geçiyor", "Hakediş 5 gün gecikti".

**Not:** Banka entegrasyonu teknik ve ticari olarak en zor parçalardan biri; ilk sürümde manuel/CSV ile başlamak, API'yi 2. faza bırakmak riski azaltır.

### 7.5. AI katmanı

**Kullanım alanları:**
1. **Belge yakalama:** Fiş/fatura fotoğrafından tutar, tarih, KDV, satıcı, kalem çıkarma.
2. **Sınıflandırma:** Gider kategorisi, muhasebe kodu, KDV oranı önerisi.
3. **Anomali tespiti:** Beklenmeyen komisyon, iade, kargo, stopaj; mükerrer fatura.
4. **Mutabakat önerisi:** Eşleşmeyen satır için en olası eşleşme ve açıklama.
5. **Sohbet asistanı:** "Bu ay ne kadar KDV ödeyeceğim?", "Hangi SKU zarar ediyor?", "Nakit ne zaman gelir?"
6. **Nakit akışı tahmini:** Geçmiş veri + hakediş takvimi + fatura vadeleri.

**Guardrail'ler:**
- AI çıktısı **öneri**; GİB'e gönderim/muhasebe kaydı için insan onayı.
- Güven skoru düşükse manuel inceleme.
- Her AI kararı audit log'da; geri alınabilir.
- Türkçe vergi mevzuatına özel değerlendirme seti.
- Müşteri verisiyle model eğitimi yok (sözleşmede açık).

### 7.6. Raporlama ve dashboard

**Satıcı dashboard:**
- Bu ay ciro, net kâr, KDV/stopaj tahmini.
- Pazaryeri bazında kâr.
- En kârlı/en zararlı 10 SKU.
- Beklenen hakedişler ve nakit girişi.
- Eksik fatura/belge uyarıları.
- "Bu ay kaç TL kaçak kâr/eksik hakediş bulduk?"

**Mali müşavir dashboard:**
- Müşteri bazında eksik belge, bekleyen onay, KDV/stopaj.
- Ay sonu kapanış durumu.
- En çok zaman harcanan müşteriler.
- Otomasyon oranı.

---

## 8. Kullanıcı yolculukları

### 8.1. Satıcı onboarding (hedef: 15 dakika)

1. Kayıt: e-posta/telefon, şirket bilgileri, vergi no.
2. Pazaryeri bağlantısı: Trendyol/Hepsiburada API anahtarı veya OAuth.
3. Ürün kataloğu: pazaryerinden çek; eksik SKU'ları tamamla.
4. Maliyet/COGS: Excel yükle veya manuel gir.
5. Banka: CSV yükle veya API bağla.
6. Fatura ayarları: e-Fatura mükellefiyeti, kontör, şablon.
7. İlk mutabakat: son 30 günü tara; "3 fark bulduk" ekranı.
8. İlk fatura: toplu veya tekli kes.
9. Dashboard: "Bu ay net kârın X TL; 2 eksik fatura var."
10. Mali müşavir daveti: e-posta/WhatsApp.

**Aktivasyon metriği:** İlk 48 saatte pazaryeri + banka + ilk fatura + ilk mutabakat.

### 8.2. Aylık kapanış (satıcı + mali müşavir)

1. Ay sonu: sistem eksik belgeleri listeler.
2. Satıcı: WhatsApp/portal üzerinden belge yükler.
3. AI: belgeyi okur, sınıflandırır, öneri sunar.
4. Mali müşavir: onaylar/düzeltir.
5. Sistem: KDV/stopaj özeti ve mutabakat paketi oluşturur.
6. Mali müşavir: Luca/Zirve/Logo/Uyumsoft'a aktarır; e-Defter/berat partnerine gönderir.
7. Satıcı: "Bu ay ne kazandım?" raporunu görür.
8. Sistem: gelecek ay için nakit/vergi uyarıları.

### 8.3. Mali müşavir onboarding (hedef: 30 dakika)

1. Ofis kaydı; logo, renk, iletişim.
2. Mevcut yazılım seçimi (Luca/Zirve/Logo/Uyumsoft).
3. Müşteri listesi: CSV içe aktar veya tek tek davet.
4. Belge talepleri: otomatik şablonlar.
5. Onay kuyruğu ve dışa aktarım testi.
6. İlk müşteriyle pilot; 1 hafta içinde canlı.

---

## 9. Fiyatlandırma ve paketleme

### 9.1. Satıcı planları

| | Başlangıç | Büyüme (ana) | Pro |
|---|---:|---:|---:|
| Aylık fiyat (KDV hariç) | 990 TL | 2.490 TL | 4.990 TL |
| Yıllık ödeme | 9.900 TL (%17 indirim) | 24.900 TL (%17) | 49.900 TL (%17) |
| Sipariş/ay | 500 | 3.000 | 10.000 |
| Pazaryeri | 1 | 3 | Sınırsız |
| e-Fatura/e-Arşiv | ✅ | ✅ | ✅ |
| Mutabakat | Temel | Gelişmiş | Gelişmiş + AI |
| SKU kârlılık | ❌ | ✅ | ✅ |
| Banka | CSV | CSV + API | CSV + API |
| Mali müşavir portalı | 1 kullanıcı | 3 kullanıcı | 10 kullanıcı |
| AI belge | 50/ay | 500/ay | 2.000/ay |
| Destek | E-posta | WhatsApp + e-posta | Öncelikli + telefon |
| SLA | 1 iş günü | 4 saat | 2 saat |

**Ek ücretler:**
- Ek 1.000 sipariş: 250 TL/ay.
- Ek pazaryeri: 250 TL/ay.
- Ek şirket: 500 TL/ay.
- Ek AI belge: 100 belge 150 TL.
- e-Belge kontörü: geçiş + %20-30 marj.

### 9.2. Mali müşavir planları

| | Ofis | Ofis Pro |
|---|---:|---:|
| Aylık fiyat (KDV hariç) | 1.490 TL | 3.490 TL |
| Müşteri | 25 | 100 |
| Kullanıcı | 3 | 10 |
| White-label portal | ❌ | ✅ |
| API | ❌ | ✅ |
| e-Defter partner | ✅ | ✅ |
| Destek | WhatsApp | Öncelikli |
| Ek müşteri | 40 TL/ay | 25 TL/ay |

### 9.3. Fiyat psikolojisi

- **Çapa:** Pro plan 4.990 TL; Büyüme 2.490 TL "makul" görünür.
- **Değer:** "Ayda 2.490 TL, bir kez kaçırdığınız 30.000 TL'lik hakedişten ucuz."
- **Şeffaflık:** Kontör ve ek ücretler baştan gösterilir; otomatik yenileme öncesi 30 gün uyarı.
- **İndirim:** Yıllık %17; mali müşavir referansında ilk 3 ay %20.
- **Deneme:** 14 gün ücretsiz; kredi kartı gerekmez; ilk mutabakat raporu ücretsiz.

---

## 10. Rekabet avantajı ve moat

| Avantaj | Nasıl kurulur? | Ne kadar sürer? |
|---|---|---|
| **Mutabakat doğruluğu** | 10+ pazaryeri, 50+ kural, manuel düzeltme, audit log | 12-24 ay (veri + operasyon) |
| **Mali müşavir ağı** | 300+ ofis, eğitim, referans, ortak marka | 18-36 ay (güven) |
| **Entegrasyon kapsamı** | Trendyol, Hepsiburada, Amazon, N11, Shopify, İkas, Ticimax, banka, entegratör | 12-18 ay |
| **Veri ağı etkisi** | Anonim sektör benchmark'ları, kârlılık endeksi | 24+ ay |
| **Marka/güven** | Şeffaf fiyat, SLA, veri ikametgahı, kolay çıkış | 12-24 ay |
| **AI** | Türkçe belge/vergi verisi, değerlendirme seti | 6-12 ay (commodity'ye kayar) |

**En savunulabilir:** Mutabakat kuralları + mali müşavir ağı. İkisi birleşince, satıcı için "vazgeçilmez", mali müşavir için "zaman kazandıran" bir ağ etkisi oluşur.

---

## 11. 36 aylık ürün yol haritası

### 0-3 ay: Keşif ve prototip

- 30 görüşme, 5 tasarım ortağı.
- Figma prototip; 10 kullanıcı testi.
- Trendyol/Hepsiburada API erişimi; entegratör/banka görüşmeleri.
- Landing page + waitlist + fiyat testi.
- Hukuk/KVKK temeli; şirketleşme.

### 3-6 ay: MVP

- e-Fatura/e-Arşiv (partner).
- Trendyol + Hepsiburada sipariş/mutabakat.
- Mali müşavir portalı (temel).
- CSV banka + dışa aktarım.
- 10-50 ödeyen müşteri.

### 6-12 ay: Ürün-pazar uyumu

- AI belge/OCR; SKU kârlılık; nakit akışı.
- Amazon/N11/Shopify/İkas/Ticimax.
- Banka API (Kobaküs/Finberg).
- Mali müşavir ofis planı + referans.
- 300-500 müşteri; <2,5% churn.

### 12-24 ay: Ölçek

- e-SMM, e-İrsaliye, e-Defter partner.
- Çoklu şirket, API/webhook.
- Sektör benchmark'ları; AI asistan.
- 2.000+ müşteri; 60M+ TL ARR.
- Seed/Series A; 30-40 kişilik ekip.

### 24-36 ay: Genişleme

- Genel KOBİ segmentine genişleme (e-ticaret dışı).
- Finansal hizmetler (faktoring/işletme sermayesi) için lisanslı ortak.
- Yurt dışı pilot (MENA/DACH Türk diasporası).
- 6.000+ müşteri; 230M+ TL ARR; kârlılık veya Series A.

---

## 12. Yapılmayacaklar (ve neden)

| Yapılmayacak | Neden? |
|---|---|
| Genel muhasebe/ERP | Logo/Mikro/Netsis/Uyumsoft ile rekabet; yüksek switching cost, uzun satış |
| Bordro/SGK | Mevzuat yoğun, destek ağır, düşük marj |
| Kendi entegratör lisansı | 90 lisanslı firma; sertifikasyon/operasyon/capex yükü |
| e-Defter motoru | Partner al; 10 yıl saklama ve berat operasyonu ağır |
| Mikro esnaf fiyat savaşı | Logo İşbaşı 5.550 TL/yıl; marj yok |
| Tam ERP / üretim | Odak dağıtır; ilk 18 ayda gereksiz |
| Yurt dışı pazaryerleri | İlk 12 ay odak dışı; önce Türkiye'de kanıtla |

---

## 13. İsim ve marka (çalışma adı)

**Çalışma adı:** **Mizan** — muhasebede "denge/tutarlılık" anlamına gelir; güven verir, mali müşavirlerin aşina olduğu bir kavram. Ancak:
- Marka/domain/tescil araştırması yapılmalı.
- "Mizan" çok kullanılan bir kelime; ayırt edici bir ek/logo gerekebilir.
- Alternatifler: **Kâr Pusulası**, **NetKâr**, **SatıcıOS**, **Hesapça**, **Defterim**, **Rakam**.
- Marka seçimi, ICP ve fiyat testinden sonra yapılmalı; erken marka yatırımı riskli.

**Marka ilkeleri:**
- Güven, şeffaflık, sadelik.
- "Muhasebe" değil "finansal kontrol" vurgusu.
- Türkçe, telaffuzu kolay, domain bulunabilir.
- Mali müşavir ve satıcıya aynı anda hitap edebilmeli.

---

## 14. Ürün KPI'ları

| KPI | Hedef (6. ay) | Hedef (12. ay) |
|---|---:|---:|
| Ödeyen müşteri | 50 | 300-500 |
| Aktivasyon (48 saat) | %60 | %70 |
| İlk mutabakat tamamlama | %80 | %85 |
| Aylık logo churn | <3% | <2,5% |
| NPS | >30 | >40 |
| Destek ilk yanıt | <4 saat | <2 saat |
| Otomasyon oranı (fatura+mutabakat) | %50 | %70 |
| Mali müşavir referans payı | %10 | %30 |
| Brüt marj | >70% | >75% |
| CAC geri dönüş | <18 ay | <12 ay |

---

## 15. Sonuç

Ürünün kazanma şansı, "daha çok özellik"te değil, **pazaryeri satıcısının parasını ve zamanını net biçimde iyileştirmekte**. MVP'nin üç modülü (e-belge, mutabakat, mali müşavir portalı) bu değeri kanıtlamak için yeterli. Genel muhasebe/ERP/bordro gibi alanlara girmek, odağı ve marjı dağıtır.

**İlk prensip:** Her özellik, "satıcının kârını veya zamanını ölçülebilir şekilde iyileştiriyor mu?" sorusuna cevap vermeli. Cevap "hayır" ise MVP'ye girmemeli.

---

## Bu bölümün kaynakları

- [S26] Trendyol cari hesap ekstresi API: https://developers.trendyol.com/docs/cari-hesap-ekstresi-entegrasyonu
- [S27] Hepsiburada API portal: https://developers.hepsiburada.com/
- [S28] Kobaküs açık bankacılık: https://kobakus.com/acik-bankacilik
- [S29] Fatura Entegratör: https://faturaentegrator.com
- [S30] Pennylane modeli: https://multiples.vc/private-comps/pennylane
- [S39] E-ticaret istatistikleri: https://braverytechnology.com/tr/e-ticaret-istatistikleri
- [S43] Mükellef/Robom kapsamı: https://eticaretradari.com/muhasebe-programi-fiyatlari/
- [S44] Faturaport/BirFatura fiyatları: https://eticaretradari.com/muhasebe-programi-fiyatlari/
