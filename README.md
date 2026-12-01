# Proje Mizan — Paraşüt/Logo Benzeri Muhasebe Platformu için Araştırma ve Strateji Dosyası

**Tarih:** 26 Ekim 2026  
**Kapsam:** Türkiye KOBİ ve mali müşavir muhasebe yazılımı pazarı; Paraşüt, Logo ve diğer rakipler; ürün, teknik mimari, iş modeli, finans ve yol haritası.  
**Durum:** Araştırma dosyası + çalışan MVP prototipi. Pazaryeri satıcısı ve mali müşavir akışları kodlandı; gerçek GİB/pazaryeri/banka entegrasyonları henüz yok.

## 📸 Uygulama Tanıtımı & Çalışan MVP Ekranları

> **Teknoloji Yığını:** Next.js 16 (App Router) · TypeScript · Prisma 7 (SQLite / PostgreSQL) · Tailwind CSS · HttpOnly JWT · Vitest (8 Birim Testi) · Playwright E2E (25 Test) · GitHub Actions CI

![Mizan Pazaryeri Finans Demo](docs/screenshots/mizan_demo.gif)

| Satıcı Genel Bakış | Sipariş & Hakediş Mutabakatı | Mali Müşavir Müşteri Portalı |
| :---: | :---: | :---: |
| ![Dashboard](docs/screenshots/mizan_dashboard.png) | ![Orders](docs/screenshots/mizan_orders.png) | ![Accountant](docs/screenshots/mizan_accountant.png) |

---

## Tek cümlelik tez

**Paraşüt'ün veya Logo'nun kopyasını yapmak kazanmaz.** Kazanabilecek girişim, Türkiye'deki e-ticaret satıcılarının pazaryeri mutabakatı, KDV/stopaj, nakit akışı ve mali müşavirle belge trafiği sorununu çözen, AI-native bir **finansal işletim sistemi** kurmalı; ardından tüm KOBİ'lere ve mali müşavir ağlarına genişlemelidir.

Bu dosya, bu tezin pazar, rakip, müşteri, ürün, teknik, finansal ve risk kanıtlarını içerir.

---

## Çalışan MVP (kod)

`mizan-app/` klasöründe, bu tezi hayata geçiren **Next.js 16 + Prisma + SQLite** tabanlı çalışan bir prototip var.

- **Satıcı demo:** `owner@atlas.demo` / `demo1234`
- **Mali müşavir demo:** `merve@mizan.demo` / `demo1234`
- **Çalıştırma:** `cd mizan-app && npm install && npx prisma db push && npm run db:seed && npm run dev`
- **Detay:** [`mizan-app/README.md`](mizan-app/README.md)

MVP'de çalışan akışlar: pazaryeri siparişleri, komisyon/iade/kargo/stopaj mutabakatı, fatura kesme, eksik fatura kuyruğu, mali müşavir müşteri portalı, belge onayı, CSV dışa aktarma, rol bazlı giriş.

**CI:** GitHub Actions ile her push/PR'da typecheck, 8 birim testi, production build ve `/api/health` smoke testi çalışır — [`.github/workflows/ci.yml`](.github/workflows/ci.yml).

---

## Yönetici özeti (5 madde)

1. **Pazar büyük ve zorunlu.** Türkiye'de 3,93 milyon KOBİ var; 1,94 milyon mükellef e-Fatura, 2,31 milyon mükellef e-Arşiv portalı kullanıyor. 2026'da bilanço esasına göre defter tutanlar için tüm faturalar e-Arşiv; 2027'de tüm faturalar e-Arşiv oluyor. Bu, her yıl yeni müşteri kazandıran bir regülasyon dalgası yaratıyor.
2. **Rekabet konsolide ve güçlü.** Logo 230 bin+ müşteri, 2025'te 135 milyon USD gelir, 2026 ilk yarıda 3,37 milyar TL ciro ve 213 bin e-Servis müşterisi. TeamSystem, 2023'te Mikrogrup'un %53'ünü aldı; Paraşüt, Bizim Hesap, Dia ve Nef aynı çatı altında. Generic bir "ön muhasebe" ürünü bu iki devin fiyat ve dağıtım gücüyle rekabet edemez.
3. **Kazanılacak boşluk ürünün derinliğinde.** Kullanıcı şikayetleri destek, kesinti, fatura şablonu, e-ticaret entegrasyonu ve şeffaf olmayan yenileme ücretlerinde yoğunlaşıyor. E-ticaret satıcıları ise komisyon, iade, kargo, stopaj ve hakediş mutabakatında ciddi bir çözüm boşluğu yaşıyor. Mali müşavirler belge toplama ve tekrar eden veri girişinden bunalmış durumda.
4. **Önerilen giriş kapısı:** Pazaryeri satıcısı (yıllık 1-50 milyon TL GMV, ayda 300-20.000 sipariş) için **otomatik mutabakat + e-belge + nakit akışı**; mali müşavir için **ortak çalışma alanı**. MVP 6 ayda üç modülle çıkabilir: e-Fatura/e-Arşiv (entegratör API'si üzerinden), pazaryeri mutabakatı ve mali müşavir portalı. Genel muhasebe, bordro ve kendi entegratör lisansı ilk yıl kapsam dışı.
5. **İyi bir iş, ama kolay değil.** Baz senaryoda 3. yılda ~5.700 satıcı + ~360 mali müşavir ofisi, ~231 milyon TL ARR ve 24-25. ayda aylık FAVÖK başabaşı öngörülüyor. Bu, 50 milyon TL başlangıç/seed sermayesi, güçlü entegrasyon yönetimi ve disiplinli satış gerektirir. Aksi halde 3.000 müşteride sıkışmış, destek maliyeti yüksek bir niş ürün olma riski var.

---

## Dosya yapısı

| Dosya | İçerik | Kim okumalı? |
|---|---|---|
| [`arastirma/00-yonetici-ozeti.md`](arastirma/00-yonetici-ozeti.md) | 2 sayfalık karar özeti, tez, öneri, go/no-go kriterleri | Kurucu, yatırımcı |
| [`arastirma/01-pazar-ve-mevzuat.md`](arastirma/01-pazar-ve-mevzuat.md) | Pazar büyüklüğü, segmentler, e-Fatura/e-Arşiv/e-Defter takvimi, TAM/SAM/SOM | Kurucu, ürün, hukuk |
| [`arastirma/02-rakip-analizi.md`](arastirma/02-rakip-analizi.md) | Logo, Paraşüt, TeamSystem, KolayBi, Mükellef, Uyumsoft, Luca, Zirve ve niş oyuncular | Kurucu, ürün, satış |
| [`arastirma/03-musteri-sesi-ve-firsatlar.md`](arastirma/03-musteri-sesi-ve-firsatlar.md) | Segment acıları, şikayet temaları, JTBD, fırsat skorlaması, mülakat rehberi | Ürün, müşteri araştırması |
| [`arastirma/04-urun-stratejisi-ve-mvp.md`](arastirma/04-urun-stratejisi-ve-mvp.md) | ICP, konumlandırma, MVP kapsamı, fiyatlandırma, yol haritası | Ürün, kurucu |
| [`arastirma/05-teknik-mimari-ve-uyum.md`](arastirma/05-teknik-mimari-ve-uyum.md) | Mimari, entegrasyonlar, veri modeli, AI, KVKK, güvenlik | CTO, mühendislik |
| [`arastirma/06-is-modeli-finans-ve-gtm.md`](arastirma/06-is-modeli-finans-ve-gtm.md) | Gelir modeli, birim ekonomi, 3 senaryo, fon ihtiyacı, GTM | Kurucu, finans, yatırımcı |
| [`arastirma/07-riskler-ve-yol-haritasi.md`](arastirma/07-riskler-ve-yol-haritasi.md) | Risk kaydı, kill kriterleri, 36 aylık plan | Kurucu, yatırımcı |
| [`plan/90-gunluk-plan.md`](plan/90-gunluk-plan.md) | Haftalık doğrulama ve MVP hazırlık planı | Tüm ekip |
| [`ekler/kaynakca.md`](ekler/kaynakca.md) | Kaynaklar, kaynak seviyeleri, erişim tarihleri | Herkes |
| [`ekler/varsayimlar.md`](ekler/varsayimlar.md) | Finansal ve pazar varsayımları, güven seviyeleri | Finans, yatırımcı |
| [`ekler/hukuk-ve-uyum-kontrol-listesi.md`](ekler/hukuk-ve-uyum-kontrol-listesi.md) | KVKK, e-belge, sözleşme, vergi ve sigorta checklist'i | Kurucu, hukuk |
| [`ekler/fiyat-karsilastirma.csv`](ekler/fiyat-karsilastirma.csv) | Ekim 2026 fiyat karşılaştırma tablosu | Satış, ürün |
| [`ekler/finansal-model.xlsx`](ekler/finansal-model.xlsx) | 36 aylık baz/bear/bull modeli, değiştirilebilir varsayımlar | Finans, yatırımcı |

---

## Nasıl okunmalı?

1. **Önce `00-yonetici-ozeti.md`.** Karar ve sayılar burada.
2. **Sonra `01` ve `02`.** Pazarın neden büyük ama zor olduğunu görün.
3. **`03` ve `04`.** Hangi müşteriye, hangi acıyla, hangi ürünle gireceğimizi netleştirin.
4. **`05` ve `06`.** Nasıl kuracağımızı ve ne kadar paraya ihtiyaç olduğunu görün.
5. **`07` ve `90-gunluk-plan.md`.** Neyi ne zaman yapacağımızı ve hangi durumda duracağımızı görün.

---

## Önemli uyarılar

- **Bu dosyadaki pazar büyüklüğü ve finansal projeksiyonlar resmi tahmin değildir.** Özellikle TAM/SAM/SOM ve birim ekonomi rakamları, açıkça belirtilen varsayımlara dayanır. Yatırımcıya sunmadan önce 30+ müşteri görüşmesi ve 3-5 tasarım ortağıyla doğrulanmalıdır.
- **Mevzuat hızlı değişiyor.** e-Fatura/e-Arşiv/e-Defter eşikleri, cezalar ve geçiş tarihleri her yıl güncelleniyor. Ürün ve sözleşmeler yayına girmeden önce GİB tebliğleri ve TÜRMOB sirküleriyle son kontrol yapılmalıdır.
- **Şikayet platformları istatistiksel olarak temsili değildir.** Şikayetvar/Ekşi Sözlük/mağaza yorumları yön gösterir; pazar araştırması yerine geçmez. Bu dosyada bu kaynaklar "müşteri sinyali" olarak etiketlenmiştir.
- **Rakip fiyatları Ekim 2026 itibarıyladır.** KDV ve kampanya koşulları değişebilir; satış görüşmesinde güncel teklif alınmalıdır.
- **Hukuki konular avukat görüşü gerektirir.** KVKK, veri ikametgahı, e-belge saklama, tüketici/işletme sözleşmeleri ve Özel Entegratör lisansı konularında uzman hukuk desteği alınmalıdır.

---

## En kısa yol haritası

| Zaman | Hedef | Başarı kanıtı |
|---|---|---|
| 0-30 gün | 30 görüşme, entegratör/banka/pazaryeri API görüşmeleri | Görüşme notları, 3 API erişimi |
| 30-90 gün | Tıklanabilir prototip, landing page, fiyat testi, 5 tasarım ortağı, hukuk/KVKK temeli | 5 imzalı niyet, 100+ waitlist |
| 90-180 gün | MVP: e-belge + pazaryeri mutabakatı + mali müşavir portalı | 50 ödeyen müşteri, %70 aktivasyon |
| 6-12 ay | AI mutabakat, banka, çoklu pazaryeri, mali müşavir ofis planı | 300-500 müşteri, <2,5% aylık churn |
| 12-24 ay | Ölçek, seed, ikinci dikey, finansal hizmetler hazırlığı | 2.000+ müşteri, 60M+ TL ARR |
| 24-36 ay | Kârlılık veya Series A, Türkiye liderliği, MENA pilotu | 6.000+ müşteri, 230M+ TL ARR |

---

*Bu dosya bir yatırım tavsiyesi veya hukuki görüş değildir. Sayılar ve varsayımlar, dosyanın sonundaki kaynakça ve varsayım ekleriyle birlikte okunmalıdır.*

