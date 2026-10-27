# 03 — Müşteri Sesi ve Fırsatlar

**Tarih:** 26 Ekim 2026  
**Amaç:** Hangi segmentin hangi acıyı ne sıklıkta ve ne kadar ödeme isteğiyle yaşadığını belirlemek; MVP'nin ilk üç özelliğini kanıta dayalı seçmek.

---

## 1. Yönetici özeti

- En acılı ve en çok ödeme isteği olan segment: **pazaryeri satıcısı** (özellikle Trendyol/Hepsiburada'da ayda 300-20.000 sipariş yapan, 1-50 milyon TL GMV'li işletme).
- En sık tekrarlanan acılar: **komisyon/iade/kargo/stopaj mutabakatı**, **belge toplama**, **KDV/stopaj ve nakit akışı görünürlüğü**, **destek kalitesi**, **fatura şablonu/entegrasyon**.
- Mali müşavirler, satıcıların belge trafiğini yönetmekte zorlanıyor; mevcut yazılımları derin ama pahalı ve işbirliğine kapalı. Bu, iki taraflı bir ürün için fırsat.
- Fırsat sıralaması: (1) pazaryeri mutabakatı, (2) mali müşavir belge/onay portalı, (3) AI belge yakalama, (4) nakit akışı/vergi tahmini, (5) e-Defter/e-berat otomasyonu (partner), (6) bordro (düşük öncelik).
- Bu bölümdeki şikayet verileri **istatistiksel olarak temsili değildir**; yön göstergesidir. 30+ görüşme ve 5 tasarım ortağıyla doğrulanmalıdır.

---

## 2. Yöntem ve sınırlar

### Kullanılan kaynaklar

| Kaynak türü | Örnek | Bu dosyada rolü |
|---|---|---|
| Birincil | GİB raporları, şirket fiyat sayfaları, API dokümanları, TÜİK/TÜRMOB | Pazar ve regülasyon gerçekleri |
| İkincil | Sektör raporları, basın, danışmanlık raporları | Pazar büyüklüğü, trend |
| Üçüncül | Şikayetvar, Ekşi Sözlük, mağaza yorumları, forumlar | **Sadece sinyal**; kanıt değil |

### Neden şikayet platformlarına dikkatli yaklaşmalı?

- Şikayet platformlarına genellikle **olumsuz deneyim yaşayan** kullanıcılar yazar; memnun kullanıcılar yazmaz. Bu, memnuniyet oranını olduğundan düşük gösterebilir.
- Bazı şikayetler tek taraflıdır; şirketin yanıtı aynı sayfada yer alır ama yine de taraflıdır.
- Bazı yorumlar rakip/çıkar çatışması içerebilir.
- Bu nedenle şikayetleri **acı teması** olarak kullanıyoruz; **pazar büyüklüğü** veya **memnuniyet oranı** olarak değil.

---

## 3. Segment acı haritası

| Segment | En acılı 3 problem | Sıklık | Ödeme isteği | Mevcut çözüm | Çözüm boşluğu |
|---|---|---|---|---|---|
| **Pazaryeri satıcısı** | 1) Komisyon/iade/kargo/stopaj mutabakatı 2) Sipariş→fatura→tahsilat kopukluğu 3) Ürün bazında gerçek kârı görememe | Her gün / her ay | **Yüksek** | Pazaryeri paneli + Excel + muhasebe programı + mali müşavir | **Yüksek** |
| **Küçük KOBİ** | 1) e-Arşiv/e-Fatura 2) Tahsilat takibi 3) KDV/vergi takvimi | Haftalık / aylık | Orta | Logo İşbaşı, Paraşüt, KolayBi, mali müşavir | Orta |
| **Mikro esnaf** | 1) Fatura kesme 2) Gider takibi 3) Ceza korkusu | Aylık | Düşük | Faturaport, Logo İşbaşı, GİB portalı | Düşük (fiyat) |
| **Mali müşavir** | 1) Müşteriden belge toplama 2) Tekrar eden veri girişi 3) e-Defter/berat ve beyanname yükü | Sürekli / aylık | **Orta-yüksek** | Luca, Zirve, Logo, Uyumsoft + WhatsApp/e-posta | **Yüksek** |
| **Orta ölçekli KOBİ** | 1) ERP karmaşıklığı 2) Entegrasyon 3) Raporlama/audit | Aylık | Yüksek | Logo Netsis, Mikro, Dia, SAP | Orta (rekabet yüksek) |

**Sonuç:** Ürünün ilk iki segmenti **pazaryeri satıcısı** ve **mali müşavir** olmalı. Mikro esnaf ve orta ölçekli KOBİ, ilk 18 ayda odak dışı.

---

## 4. Şikayet temaları: Rakiplerin zayıf noktaları

### 4.1. Paraşüt

Şikayetvar'da son 1 yıl için özet (Ekim 2026 itibarıyla):

- **Memnuniyet:** 53/100.
- **Şikayet sayısı:** 134; marka 103'üne yanıt vermiş (%77); 36'sı çözülmüş.
- **En sık konular:**
  - Destek ve iletişim aksaklıkları: 34 şikayette şablon/geçiştirici yanıt; 26 şikayette yanıtsız talep.
  - Vaat edilen özellik eksikliği: 26 şikayette e-ticaret entegrasyonu ve varyant desteği.
  - Portal kesintileri: 25 şikayette e-fatura portalında işlem yapılamaması/entegrasyon hatası.
  - Hata/çökme: 19 şikayette hatalı bakiye, zaman aşımı.
  - İade/abonelik: 8 şikayette iade reddi; 6 şikayette hesaba erişim; 5 şikayette iptal edilemeyen abonelik.
- **Alıntı (parafraz):** "Satışta her gün arıyorlar; satın aldıktan sonra destek 3 saatte dönüyor ve üst pakete yönlendiriyor."
- **Alıntı (parafraz):** "Fatura şablonunu düzenleyemiyorum; XSLT'yi bize gönderin, biz yükleyelim diyorlar."
- **Alıntı (parafraz):** "Yıllık abonelik haberim olmadan yenilendi; iade 4 ay sürdü."

**Çıkarım:** Paraşüt'ün UX ve marka gücü yüksek; ama **destek, şeffaflık, özelleştirme ve e-ticaret derinliği** zayıf. Yeni girişim bu dört noktada net taahhüt verebilir.

### 4.2. Logo İşbaşı

- Şikayetvar'da son 1 yıl memnuniyet: 75/100 (Paraşüt'ten daha iyi).
- Şikayetler: e-Arşiv hataları, sistem yavaşlaması, veri kaybı, destek, e-imza iadesi.
- **Alıntı (parafraz):** "Ayda 20 gün sistem arızası yaşanıyor."
- **Alıntı (parafraz):** "Kontör bitince bir hafta yetkiliye ulaşamadım."

**Çıkarım:** Logo fiyat ve dağıtımda güçlü; ama **güvenilirlik ve destek** açık. Bu, "daha ucuz" değil, "daha güvenilir" konumlandırması için alan.

### 4.3. Genel tema: e-belge portalı ve kontör

- GİB portalı ücretsiz ama sınırlı: aylık 500 e-fatura yükleme, bazı fatura türlerini desteklememe, manuel süreç [S29].
- Kontör maliyeti ve 12 ay geçerlilik, kullanıcılar için gizli maliyet.
- Yıllık otomatik yenileme ve iade süreçleri güven kaybı yaratıyor.

**Çıkarım:** Şeffaf fiyat, kontörde sürpriz olmaması, kolay iptal/iade ve veri indirme **satış argümanı** olabilir. Ancak bunu operasyonel olarak gerçekten uygulamak gerekir; aksi halde şikayet konusu olur.

---

## 5. E-ticaret satıcısı: Derin dalış

### 5.1. Tipik satıcı profili

- 1-10 çalışan; çoğu mikro/küçük işletme.
- Trendyol + Hepsiburada + belki kendi sitesi (İkas/Ticimax/Shopify).
- Aylık 300-20.000 sipariş; yıllık 1-50 milyon TL GMV.
- Mali müşavirle çalışıyor; ama muhasebe verisi genellikle ay sonunda toplanıyor.
- Fiyatlandırma, stok, reklam ve kargo kararlarını içgüdüyle veriyor; ürün bazında gerçek kârı bilmiyor.

### 5.2. Para nerede kayboluyor?

| Kalem | Tipik sorun | Etki |
|---|---|---|
| **Komisyon** | Kategori, kampanya, KDV dahil/hariç karışıklığı | Kâr yanlış hesaplanır |
| **İade** | Komisyon iadesi, kargo maliyeti, hasarlı ürün | İade oranı yüksekse kâr erir |
| **Kargo** | Desi/teslimat tipi, iade kargosu | Küçük ürünlerde marjı yer |
| **Stopaj** | Pazaryeri stopajı, KDV tevkifatı | Nakit akışı ve vergi planlaması bozulur |
| **Hakediş** | Ödeme vadesi, mahsuplaşma, iade kesintisi | Nakit sıkışması |
| **COGS** | Ürün maliyeti, ambalaj, reklam | Gerçek kâr görünmez |
| **Fatura** | Sipariş bazında fatura, iade faturası, e-Arşiv | Ceza riski, muhasebe gecikmesi |

**Somut örnek (basitleştirilmiş):**

| Kalem | Tutar |
|---|---:|
| Satış fiyatı (KDV dahil) | 600 TL |
| KDV hariç satış | 500 TL |
| Trendyol komisyonu (%20 + KDV) | 120 TL |
| Kargo | 77,54 TL |
| Ürün maliyeti | 300 TL |
| **Satıcıya kalan** | **~102 TL** |

Bu örnekte satıcı, 600 TL'lik satıştan yalnızca ~102 TL kazanıyor; iade oranı %20 ise bu kâr daha da eriyor. Çoğu satıcı bu hesabı Excel'de yapıyor ve güncel değil. **Ürünün vaadi: her siparişte, her SKU'da, her pazaryerinde gerçek kârı ve vergiyi göstermek.**

### 5.3. Satıcının mevcut iş akışı

1. Pazaryeri panelinden siparişleri görür.
2. Siparişleri Excel'e aktarır veya entegratörle fatura keser.
3. Kargo takibini pazaryeri panelinden yapar.
4. Ay sonunda pazaryeri ekstresini mali müşavire gönderir.
5. Mali müşavir komisyon/kargo/stopajı kaydeder; satıcıya KDV çıkarır.
6. Satıcı, "bu ay ne kazandım?" sorusuna net cevap alamaz.

**Fırsat:** Bu 6 adımı tek bir otomatik akışa indirmek. Satıcı için değer, "zaman" değil, **kaçak kârı ve vergi riskini görmek**.

### 5.4. Satıcının satın alma tetikleyicileri

- Yeni e-Fatura/e-Arşiv zorunluluğu (500 bin TL e-ticaret eşiği).
- Mali müşavirin "artık bu şekilde devam edemeyiz" demesi.
- Bir ceza veya vergi cezası yeme korkusu.
- İade/kargo maliyetlerinin marjı eritmesi.
- Yeni pazaryerine geçiş veya ciro artışı.
- Mevcut programın zamlanması veya destek vermemesi.

### 5.5. Satıcının itirazları

| İtiraz | Gerçek neden | Yanıt |
|---|---|---|
| "Excel'de hallediyorum." | Ürünün değerini görmemiş | Ücretsiz mutabakat raporu: "Bu ay 37.500 TL eksik hakediş/komisyon bulduk." |
| "Muhasebecim var." | Mali müşavirle çalışıyor | "Muhasebecinin işini kolaylaştırıyoruz; aynı veriyi ona temiz gönderiyoruz." |
| "Paraşüt/Logo var." | Mevcut yazılım | "Onlar genel muhasebe; biz pazaryeri mutabakatı ve kârlılık içiniz." |
| "Çok pahalı." | Değer kanıtı yok | ROI: bir aylık kâr kaçağı veya ceza, aboneliğin 10 katı. |
| "Verimi kimseye vermem." | Güven | Veri ikametgahı, indirme, silme, KVKK, rol bazlı erişim. |

---

## 6. Mali müşavir: Derin dalış

### 6.1. Tipik ofis profili

- 1-10 kişi; 50-200 mükellef.
- Luca, Zirve, Logo Mali Müşavir veya Uyumsoft MüşavirPro+ kullanıyor.
- Ayın 1-10'u yoğun: belge toplama, fiş girişi, KDV, e-Defter/berat.
- Müşterilerden belge toplamak için WhatsApp, e-posta, elden teslim.
- Personel sirkülasyonu ve eğitim yükü yüksek.
- Yeni mevzuat (enflasyon muhasebesi, e-Arşiv, e-Defter) sürekli takip gerektiriyor.

### 6.2. Mali müşavirin acıları

| Acı | Neden? | Etki |
|---|---|---|
| **Belge toplama** | Müşteri belgeyi zamanında/eksiksiz göndermiyor | Ay sonu gecikmesi, hata, ceza |
| **Tekrar eden veri girişi** | Farklı pazaryeri/banka/fatura formatları | Zaman kaybı, motivasyon |
| **e-Defter/berat** | Süreç karmaşık, hata düzeltmesi zor | Stres, sorumluluk |
| **Beyanname** | Mevzuat değişimi, hesaplama hataları | Ceza riski |
| **Müşteri iletişimi** | Sürekli "ne oldu?" telefonu | Operasyon kesintisi |
| **Yazılım maliyeti** | Luca/Zirve/Logo pahalı; ek modüller | Marj baskısı |
| **Personel bulma/eğitme** | Nitelikli muhasebe personeli kıt | Büyüme sınırı |

### 6.3. Mali müşavirin satın alma tetikleyicileri

- Müşteri sayısı artışı ve personel yetmemesi.
- Bir müşteriden büyük hacimli e-ticaret işi gelmesi.
- Mevcut yazılımın zamlanması veya destek vermemesi.
- e-Defter/berat hatası veya ceza korkusu.
- Genç personelin modern UX talep etmesi.
- Meslek odası/eğitimlerde yeni bir aracın önerilmesi.

### 6.4. Mali müşavirin itirazları

| İtiraz | Gerçek neden | Yanıt |
|---|---|---|
| "Luca/Zirve/Logo'dan vazgeçmem." | Derin muhasebe ve alışkanlık | "Vazgeçmenize gerek yok; veriyi onlara aktarıyoruz." |
| "Bir program daha istemem." | Entegrasyon yorgunluğu | "Tek ekran; mevcut programınıza köprü." |
| "Müşterim bana geliyor, ben ona program satmam." | Satış rolü istemiyor | "Siz sadece davet edin; kurulum ve desteği biz yapıyoruz." |
| "Veri güvenliği?" | Sorumluluk | KVKK, rol bazlı erişim, denetim izi, veri ikametgahı, sözleşme. |
| "Ne kadar kazanacağım?" | Değer | Müşteri başına 1-3 saat/ay tasarruf; ofis planında ücretsiz müşteri hesapları. |

---

## 7. Jobs-to-be-Done (JTBD)

### Satıcı için

1. **"Pazaryerinde gerçekte ne kazandığımı bilmek istiyorum."** → Ürün bazında kâr, komisyon/iade/kargo/stopaj sonrası net.
2. **"Bu ay ne kadar KDV/stopaj ödeyeceğimi önceden bilmek istiyorum."** → Vergi tahmini, nakit planı.
3. **"Faturalarımı otomatik kesmek ve ceza yememek istiyorum."** → Sipariş→fatura, e-Arşiv/e-Fatura.
4. **"Muhasebecime temiz veri göndermek istiyorum."** → Dışa aktarım, belge paketi.
5. **"Param ne zaman gelecek, hangi ürün zarar ediyor?"** → Nakit akışı, hakediş takibi, SKU kârlılığı.

### Mali müşavir için

1. **"Müşteriden belgeyi zamanında ve eksiksiz almak istiyorum."** → Otomatik hatırlatma, WhatsApp/portal, eksik belge listesi.
2. **"Veriyi bir kez girip her yerde kullanmak istiyorum."** → Entegrasyon, dışa aktarım, otomatik eşleştirme.
3. **"e-Defter/berat ve beyannameyi hatasız, zamanında yapmak istiyorum."** → Kontrol listesi, otomatik kontrol, partner e-Defter.
4. **"Müşterime değer göstermek istiyorum."** → Markalı portal, rapor, danışmanlık.
5. **"Daha az personelle daha çok müşteri yönetmek istiyorum."** → Otomasyon, iş akışı, önceliklendirme.

---

## 8. Fırsat skorlaması

| Fırsat | Acı (1-10) | Sıklık (1-10) | Ödeme isteği (1-10) | Rakip zayıflığı (1-10) | Uygulanabilirlik (1-10) | Toplam (50) | Sıra |
|---|---:|---:|---:|---:|---:|---:|---:|
| Pazaryeri mutabakatı ve kârlılık | 10 | 10 | 9 | 9 | 8 | **46** | 1 |
| Mali müşavir belge/onay portalı | 9 | 10 | 7 | 8 | 9 | **43** | 2 |
| AI belge yakalama/sınıflandırma | 8 | 9 | 7 | 6 | 10 | **40** | 3 |
| Nakit akışı/vergi tahmini | 9 | 7 | 8 | 7 | 8 | **39** | 4 |
| e-Defter/e-berat otomasyonu | 8 | 8 | 7 | 6 | 6 | **35** | 5 |
| Bordro | 8 | 8 | 7 | 4 | 4 | **31** | 6 |
| Genel muhasebe/ERP | 9 | 9 | 9 | 2 | 3 | **32** | 7 |

**Yorum:** İlk üç fırsat, MVP'nin çekirdeğini oluşturmalı. e-Defter ve bordro, partner/2. yıl. Genel muhasebe, kesinlikle odak dışı.

---

## 9. Mülakat rehberi

### 9.1. Satıcı görüşmesi (30-45 dk)

1. İşinizi ve pazaryerlerinizi anlatır mısınız? Aylık sipariş/GMV?
2. Faturaları nasıl kesiyorsunuz? Hangi program/entegratör?
3. Komisyon, iade, kargo, stopajı nasıl takip ediyorsunuz?
4. Bu ay hangi ürünün gerçekten kâr ettiğini biliyor musunuz? Nasıl hesaplıyorsunuz?
5. Pazaryeri ekstresi ile muhasebe kayıtlarınız ne sıklıkla tutuyor? Fark çıkıyor mu?
6. Mali müşavirinizle hangi kanaldan, hangi sıklıkla veri paylaşıyorsunuz?
7. Son 12 ayda yaşadığınız en büyük muhasebe/vergi sorunu neydi?
8. Hangi aracı kullanıyorsunuz, neden? En büyük memnuniyetsizliğiniz?
9. Yeni bir araca geçmek için ne olması gerekir?
10. Ayda 1.000/2.500/5.000 TL ödeyebileceğiniz bir çözüm hangi sorunu çözmeli?
11. Bu sorunu çözmek için bugün ne kadar zaman/para harcıyorsunuz?
12. Karar verirken kim etkili? (Mali müşavir, eş, ortak, personel)
13. Veri güvenliği/veri ikametgahı sizin için ne kadar önemli?
14. Hangi entegrasyon olmazsa olmaz?
15. Pilot/test için bize ne verirsiniz?

### 9.2. Mali müşavir görüşmesi (30-45 dk)

1. Kaç müşteriyle çalışıyorsunuz? Kaç kişilik ekibiniz var?
2. Hangi muhasebe programını kullanıyorsunuz? Neden?
3. Müşterilerden belge toplama süreciniz nasıl işliyor?
4. Ayın en yoğun dönemi hangisi? Hangi işler sizi en çok yoruyor?
5. e-Defter/berat ve beyanname sürecinde en sık hata nerede çıkıyor?
6. Müşterilerinizden kaçı e-ticaret yapıyor? Onlarla veri akışı nasıl?
7. Son 12 ayda bir müşteri yüzünden ceza/gecikme yaşadınız mı?
8. Mevcut yazılımınızın en büyük eksiği ne?
9. Yeni bir araç için ayda ne kadar ödeyebilirsiniz? Müşteri başına mı, ofis başına mı?
10. Müşterilerinize bir aracı önerir misiniz? Hangi koşulda?
11. Veri güvenliği, KVKK, sorumluluk sizin için nasıl bir kriter?
12. Hangi entegrasyon olmazsa olmaz? (Luca/Zirve/Logo/Uyumsoft)
13. Bir pilotta bize ne verirsiniz? Hangi müşterilerle başlarız?
14. "Bu işi biz yaparız" dediğiniz bir rakip var mı?
15. Bize ne kadar süre/veri ayırırsınız?

### 9.3. Fiyat testi

- **Van Westendorp:** Çok ucuz / ucuz / pahalı / çok pahalı aralığı.
- **Kano:** Hangi özellikler "olmazsa olmaz", hangileri "performans", hangileri "heyecan verici".
- **Conjoint:** Mutabakat, AI, mali müşavir portalı, banka, fiyat arasında trade-off.
- **Gerçek pilots:** 10 tasarım ortağına 3 farklı fiyat (990/2.490/4.990) sun; hangisi dönüşüyor?

---

## 10. Doğrulama planı (90 gün)

| Hafta | Aktivite | Çıktı |
|---|---|---|
| 1-2 | 10 satıcı görüşmesi (Trendyol/Hepsiburada satıcı grupları) | Acı haritası, 3 ortak tema |
| 3-4 | 10 mali müşavir görüşmesi | Kanal fizibilitesi, entegrasyon listesi |
| 5 | 5 mevcut Paraşüt/Logo kullanıcısı görüşmesi | Churn/geçiş nedenleri |
| 6 | Fiyat testi + landing page | 100+ waitlist, 3 fiyat sinyali |
| 7 | Tıklanabilir prototip (Figma) | 10 kullanıcı testi |
| 8 | 5 tasarım ortağıyla pilot sözleşmesi | 5 imza/ön ödeme |
| 9-10 | Entegratör/pazaryeri/banka API görüşmeleri | 3 teknik çerçeve |
| 11 | MVP backlog ve mimari kararlar | Sprint planı |
| 12 | Go/no-go toplantısı | Devam/pivot kararı |

---

## 11. En önemli 10 içgörü

1. Satıcı "muhasebe" değil, **"kâr ve nakit"** satın alıyor.
2. Mali müşavir "yazılım" değil, **"belge ve zaman"** satın alıyor.
3. Fiyat, ilk üç görüşmede değil, **ROI kanıtından sonra** konuşulmalı.
4. Destek, ürünün bir parçası; Türkiye'de WhatsApp/telefon olmadan olmuyor.
5. Pazaryeri mutabakatı, tek başına bir özellik değil; **veri modeli** ve **operasyon**.
6. Mali müşavir, satış kanalı olarak değerlendirilmeli; ama ona "satış" değil, **"zaman kazandırma"** anlatılmalı.
7. Veri ikametgahı ve şeffaf fiyat, farklılaştırıcı ama abartılmamalı; önce ürün çalışmalı.
8. Mikro esnaf, hacim için cazip ama marj için değil; ilk 18 ayda odak dışı.
9. En büyük rakip, Excel + WhatsApp + mali müşavirin alışkanlığı; yazılım değil.
10. İlk 50 müşteri, ürünü değil **referansı** satar; onlara beyaz eldiven hizmeti verilmeli.

---

## Bu bölümün kaynakları

- [S24] Şikayetvar Paraşüt: https://www.sikayetvar.com/parasut
- [S25] Şikayetvar Logo İşbaşı: https://www.sikayetvar.com/logo-isbasi
- [S26] Trendyol cari hesap ekstresi API: https://developers.trendyol.com/docs/cari-hesap-ekstresi-entegrasyonu
- [S27] Hepsiburada API portal: https://developers.hepsiburada.com/
- [S29] Fatura Entegratör / GİB portal kısıtları: https://faturaentegrator.com ; https://www.edmbilisim.com.tr/blog/e-faturada-gib-portal-ve-ozel-entegrator-farki.html
- [S33] TÜRMOB istatistikleri: https://www.turmob.org.tr/istatistikler/c8172e63-2bef-4919-a863-86e403bfdf0a/meslek-mensubu-dagilim-tablosu--sm-smmm-
- [S39] E-ticaret istatistikleri: https://braverytechnology.com/tr/e-ticaret-istatistikleri
- [S43] Mükellef/Robom kapsamı (ikincil): https://eticaretradari.com/muhasebe-programi-fiyatlari/
- [S45] Paraşüt memnuniyet özeti: https://www.sikayetvar.com/parasut
- [S46] Logo İşbaşı memnuniyet özeti: https://www.sikayetvar.com/logo-isbasi
