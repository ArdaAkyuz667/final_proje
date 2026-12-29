# Kara Kartal 1903 – Beşiktaş Taraftar Portalı

**Öğrenci:** 25015221003 – Arda Akyüz  
**Ders:** BPR201 – İnternet Tabanlı Programlama (Final Projesi)  
**Öğretim Görevlisi:** Öğr. Gör. Serkan Aksu  
**GitHub Deposu:** https://github.com/ArdaAkyuz667/final_proje

## Proje amacı

Kara Kartal 1903, Beşiktaş JK taraftarlarına hitap eden **Python (Flask) ve SQLite** tabanlı dinamik bir web uygulamasıdır. Ziyaretçi kulübün efsane isimlerini, kurucularını ve simgelerini içerik kartlarında okuyabilir, 2026–2027 maç takvimine ve kupalara göz atabilir, Taraftar Köşesi'nde etkileşimli bileşenleri kullanabilir. **İçerikler** sayfasında veritabanındaki kartlar başlıklarına göre yazdıkça aranabilir ve yeni kayıt eklenebilir.

**Hedef kitle:** Kulübün tarihini, güncel fikstürünü ve şampiyonluklarını sade, mobil uyumlu ve erişilebilir bir arayüzde takip etmek isteyen Beşiktaşlı taraftarlar.

## Sayfalar

| Sayfa | Dosya | İçerik |
|---|---|---|
| Ana Sayfa | `templates/index.html` | Puan durumu, maç kartları, veritabanındaki içerik sayısı |
| Maç Takvimi | `templates/etkinlikler.html` | Turnuva, saha ve rakip/stadyum filtreleri |
| Kupalar | `templates/kupalar.html` | Kupa kartları ve şampiyonluk sezonları |
| İçerikler | `templates/icerikler.html` | SQLite kayıtları, başlığa göre arama ve kayıt ekleme |
| Hakkında | `templates/hakkinda.html` | Proje ve stadyum rehberi, iletişim formu |
| Taraftar Köşesi | `templates/taraftar.html` | Kadro kurucu, bilgi yarışması, hazırlık listesi ve dijital taraftar kartı |

Tüm Flask sayfaları ortak gezinme menüsünü (`templates/_navigation.html`), alt bilgiyi (`templates/_footer.html`) ve `static/style.css` dosyasını kullanır.

## Arama özelliği (İçerikler sayfası)

- Label ile etiketlenmiş arama kutusu (`<label for="arama">`)
- Yazdıkça yalnızca **başlıkları** filtreler
- Türkçe karakterlere duyarlı (`toLocaleLowerCase("tr-TR")`), büyük/küçük harf fark etmez ve baştaki/sondaki boşluklar silinir
- Anlık sonuç sayacı (örn. `1 / 6`)
- Eşleşme yoksa boş sonuç mesajı
- Temizle düğmesi aramayı sıfırlayıp tüm kartları geri getirir

Kod: `static/script.js`

## Veritabanı ve arka yüz yapısı

- Uygulama **Flask (`app.py`)** ve **SQLite (`data/site.db`)** kullanır.
- Şema tanımları `schema.sql` dosyasında yer alır.
- Hakkında sayfasındaki iletişim formu mesajları, portal içeriklerinden ayrı olan **`iletisim_mesaji`** tablosunda saklanır.
- `app.py`, başlangıçta eksik tabloları mevcut verileri silmeden oluşturur.
- `seed.py`, örnek kayıtları baştan yüklemek içindir; çalıştırıldığında **veritabanını sıfırlar ve iletişim mesajlarını da siler**.
- Depoda API anahtarı, şifre, `.env` dosyası veya gerçek kişisel kullanıcı verisi bulunmaz.

## Geliştirme ortamı ve sürüm kontrolü

Proje **Visual Studio Code** ortamında geliştirilmiş ve sürüm takibi **GitHub** (`main` dalı) üzerinde **23 Aralık 2026** ve **28 Aralık 2026** tarihlerini kapsayan toplam **12 commit** ile yürütülmüştür:

- **23 Aralık 2026:** Python/Flask ve SQLite altyapısı, API üzerinden veri çekme ve İçerikler arama filtresi, kalıcı kayıt ekleme, Hakkında iletişim formu için ayrı `iletisim_mesaji` tablosu, navigasyon güncellemeleri ve SQLite/site durum kontrolleri.
- **28 Aralık 2026:** Arama çubuğu ve teknik hata düzeltmeleri, maç takvimi güncellemesi ve küçük veritabanı düzenlemeleri.

Classroom teslimi için kaynak kod arşivi `25015221003_ARDA_AKYUZ.zip`, final raporu ise `25015221003_ARDA_AKYUZ.pdf` adıyla sunulmuştur.

## Çalıştırma adımları

1. Proje klasöründe sanal ortam oluşturup etkinleştirin:
   - Windows: `python -m venv .venv` ardından `.venv\Scripts\activate`
   - macOS/Linux: `python3 -m venv .venv` ardından `source .venv/bin/activate`
2. Bağımlılıkları kurun:
   - `python -m pip install -r requirements.txt`
3. İlk kurulumda örnek verileri ekleyin:
   - `python seed.py`
4. Sunucuyu başlatın:
   - `python app.py`
5. Tarayıcıda `http://127.0.0.1:5000` adresini açın.

## Klasör yapısı

```
final_proje/
├── app.py                  # Flask uygulaması, rotalar ve API/form işlemleri
├── schema.sql              # SQLite tablo şemaları (iletisim_mesaji dahil)
├── seed.py                 # Başlangıç verilerini yükleme/sıfırlama betiği
├── requirements.txt        # Python bağımlılıkları
├── README.md               # Proje dokümantasyonu
├── AI_NOTLARI.md           # Yapay zekâ kullanım ve prompt kayıtları
├── TEST_NOTLARI.md         # T1–T9 test senaryoları ve sonuçları
├── data/
│   └── site.db             # SQLite veritabanı
├── ekran-goruntuleri/      # Test ve arayüz kanıt görselleri
├── templates/
│   ├── _navigation.html
│   ├── _footer.html
│   ├── index.html
│   ├── etkinlikler.html
│   ├── kupalar.html
│   ├── icerikler.html
│   ├── hakkinda.html
│   └── taraftar.html
└── static/
    ├── style.css
    ├── script.js
    ├── fikstur.js
    └── img/                # Görseller
```

> **Not:** Kök dizinde yer alan eski tekil HTML/CSS/JS dosyaları (`index.html`, `hakkimizda.html`, `arama.js` vb.) Flask geçişi öncesindeki statik sürüme aittir. Çalışan güncel uygulama `app.py`, `templates/`, `static/` ve `data/site.db` yapısını kullanır.

## Test ve dokümantasyon

- **Yapay zekâ kullanım kayıtları:** `AI_NOTLARI.md` (5 prompt ve değerlendirme notları)
- **Test kayıtları:** `TEST_NOTLARI.md` (T1–T9 senaryolarının tamamı geçti)
- **Ekran görüntüleri:** `ekran-goruntuleri/`
