# Kara Kartal 1903 – Beşiktaş Taraftar Portalı

**Öğrenci:** 25015221003 – Arda Akyüz
**Ders:** BPR201 – İnternet Tabanlı Programlama (Haftalık Proje Ödevi - 2)

## Proje amacı

Kara Kartal 1903, Beşiktaş JK taraftarlarına hitap eden bir web sitesidir. Ziyaretçi kulübün efsane isimlerini, kurucularını ve simgelerini içerik kartlarında okuyabilir, maç takvimine ve kupalara göz atabilir. **İçerikler** sayfasında kartlar başlıklarına göre yazdıkça aranabilir.

**Hedef kitle:** Kulübün tarihini öğrenmek isteyen Beşiktaşlı taraftarlar.

## Sayfalar

| Sayfa | Dosya | İçerik |
|---|---|---|
| Ana Sayfa | `index.html` | Site adı, hedef kitle, kısa tanıtım, içerik listesine bağlantı |
| İçerikler | `icerikler.html` | 6 içerik kartı + başlığa göre arama |
| Hakkında | `hakkimizda.html` | Konu seçme gerekçesi, sitenin ziyaretçiye faydası |
| Maç Takvimi | `etkinlikler.html` | Karşılaşma kartları |
| Kupalar | `kupalar.html` | Kupa listesi |
| Taraftar Köşesi | `taraftar.html` | İlk 11 kurucu, mini quiz ve taraftar sezon kartı |

Tüm sayfalar aynı gezinme menüsünü (navigation) ve `style.css` dosyasını kullanır.

## Arama özelliği (İçerikler sayfası)

- Label ile etiketlenmiş arama kutusu (`<label for="arama">`)
- Yazdıkça yalnızca **başlıkları** filtreler
- Büyük/küçük harf fark etmez, baştaki/sondaki boşluklar silinir
- Sonuç sayacı (örn. `1 / 6`)
- Sonuç yoksa boş sonuç mesajı
- Temizle düğmesi tüm kartları geri getirir

Kod: `arama.js`

## Geliştirme ortamı

GitHub Student Developer Pack üzerinden kullanılan GitHub Codespaces'te yaşanan teknik sorunlar nedeniyle (ortam açılmıyor, commit işlemleri yapılamıyor),  proje **Visual Studio Code** ile yerel bilgisayarda geliştirilmiştir. Bu nedenle proje, sürüm kayıtları yerine **ZIP dosyası** olarak teslim edilmiştir.

## Çalıştırma adımları

1. ZIP dosyasını bir klasöre çıkarın.
2. Klasörü Visual Studio Code ile açın.
3. `index.html` dosyasını tarayıcıda açın.
   - VS Code'da **Live Server** eklentisi varsa: `index.html` → sağ tık → **Open with Live Server**
   - Alternatif: `index.html` dosyasına çift tıklayıp tarayıcıda açın veya terminalde proje klasöründe `python3 -m http.server 8000` yazıp `http://localhost:8000` adresine gidin.

Backend, veritabanı veya giriş (login) gerekmez; her şey tarayıcıda çalışır.

## Klasör yapısı

```
25015221003_Arda_Akyuz/
├── index.html
├── icerikler.html
├── hakkimizda.html
├── etkinlikler.html
├── kupalar.html
├── taraftar.html
├── style.css
├── script.js
├── arama.js
├── fikstur.js
├── img/                  (görseller)
├── ekran-goruntuleri/    (normal arama, boş sonuç, mobil)
├── README.md
├── AI_NOTLARI.md
└── TEST_NOTLARI.md
```