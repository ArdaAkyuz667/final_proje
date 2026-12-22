# Kara Kartal 1903 – Beşiktaş Taraftar Portalı

**Öğrenci:** 25015221003 – Arda Akyüz
**Ders:** BPR201 – İnternet Tabanlı Programlama (Haftalık Proje Ödevi - 2)

## Proje amacı

Kara Kartal 1903, Beşiktaş JK taraftarlarına hitap eden bir web sitesidir. Ziyaretçi kulübün efsane isimlerini, kurucularını ve simgelerini içerik kartlarında okuyabilir, maç takvimine ve kupalara göz atabilir. **İçerikler** sayfasında kartlar başlıklarına göre yazdıkça aranabilir.

**Hedef kitle:** Kulübün tarihini öğrenmek isteyen Beşiktaşlı taraftarlar.

## Sayfalar

| Sayfa | Dosya | İçerik |
|---|---|---|
| Ana Sayfa | `templates/index.html` | Puan durumu, maç kartları, veritabanındaki içerik sayısı |
| Maç Takvimi | `templates/etkinlikler.html` | Turnuva, saha ve rakip/stadyum filtreleri |
| Kupalar | `templates/kupalar.html` | Kupa kartları ve şampiyonluk sezonları |
| İçerikler | `templates/icerikler.html` | SQLite kayıtları ve başlığa göre arama |
| Hakkında | `templates/hakkinda.html` | Proje ve stadyum rehberi, iletişim formu |
| Taraftar Köşesi | `templates/taraftar.html` | Kadro kurucu, bilgi yarışması, hazırlık listesi ve dijital taraftar kartı |

Flask sayfaları ortak gezinme menüsünü ve `static/style.css` dosyasını kullanır. Hakkında sayfasındaki iletişim formu mesajları, içeriklerden ayrı olan `iletisim_mesaji` tablosunda saklar.

## Arama özelliği (İçerikler sayfası)

- Label ile etiketlenmiş arama kutusu (`<label for="arama">`)
- Yazdıkça yalnızca **başlıkları** filtreler
- Büyük/küçük harf fark etmez, baştaki/sondaki boşluklar silinir
- Sonuç sayacı (örn. `1 / 6`)
- Sonuç yoksa boş sonuç mesajı
- Temizle düğmesi tüm kartları geri getirir

Kod: `static/script.js`

## Geliştirme ortamı

GitHub Student Developer Pack üzerinden kullanılan GitHub Codespaces'te yaşanan teknik sorunlar nedeniyle (ortam açılmıyor, commit işlemleri yapılamıyor),  proje **Visual Studio Code** ile yerel bilgisayarda geliştirilmiştir. Bu nedenle proje, sürüm kayıtları yerine **ZIP dosyası** olarak teslim edilmiştir.

## Çalıştırma adımları

1. Proje klasöründe sanal ortam oluşturup etkinleştirin:
   - Windows: `python -m venv .venv` ardından `.venv\Scripts\activate`
   - macOS/Linux: `python3 -m venv .venv` ardından `source .venv/bin/activate`
2. Bağımlılıkları kurun: `python -m pip install -r requirements.txt`
3. İlk kurulumda örnek verileri ekleyin: `python seed.py`
4. Sunucuyu başlatın: `python app.py`
5. `http://127.0.0.1:5000` adresini açın.

Flask ve SQLite kullanılır. Veritabanı `data/site.db` konumunda tutulur. `app.py`, başlangıçta eksik tabloları mevcut verileri silmeden oluşturur. Örnek kayıtları baştan yüklemek için `python seed.py` komutunu çalıştırın; bu komut veritabanını sıfırlar ve iletişim mesajlarını da siler.

## Klasör yapısı

```
final_proje/
├── app.py
├── schema.sql
├── seed.py
├── requirements.txt
├── data/
│   └── site.db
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
    └── img/              (görseller)
```