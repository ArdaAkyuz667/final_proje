# Test Notları

**Test tarihi:** 15/11/2026
**Tarayıcı:** Chrome
**Geliştirme ortamı:** GitHub ve Visual Studio Code
**Test edilen sayfa:** `icerikler.html` (toplam 6 kart)

## Test tablosu

| # | Test | Girdi | Beklenen sonuç | Gerçekleşen sonuç | Sonuç |
|---|---|---|---|---|---|
| 1 | Başlığın ayırt edici bölümünü yaz | `Seba` | Yalnızca "Süleyman Seba" kartı görünür; sayaç `1 / 6` | Yalnızca "Süleyman Seba" kartı göründü, sayaç `1 / 6` oldu. | ✅ Geçti |
| 2 | Harf büyüklüğünü değiştir, kenarlara boşluk ekle | `  SERGEN  ` | "Sergen Yalçın" kartı eşleşir (Test 1 ile aynı mantık: büyük/küçük harf ve boşluk fark etmez); sayaç `1 / 6` | Büyük harf ve kenar boşluklarına rağmen "Sergen Yalçın" kartı eşleşti, sayaç `1 / 6` oldu. | ✅ Geçti |
| 3 | Hiçbir başlıkta olmayan ifade yaz | `Quaresma` | Sayaç `0 / 6` olur, boş sonuç mesajı görünür, hiç kart görünmez | Sayaç `0 / 6` oldu, boş sonuç mesajı göründü, hiç kart görünmedi. | ✅ Geçti |
| 4a | Temizle düğmesine bas | Önce `Gordon` yaz, sonra **Temizle**'ye bas | Kutu boşalır, 6 kartın tamamı görünür; sayaç `6 / 6` | Temizle'ye basınca kutu boşaldı, 6 kartın tamamı göründü, sayaç `6 / 6` oldu. | ✅ Geçti |
| 4b | Yalnızca boşluk yaz | `   ` (3 boşluk) | 6 kartın tamamı görünür; sayaç `6 / 6` | Yalnızca boşluk yazılınca 6 kartın tamamı göründü, sayaç `6 / 6` oldu. | ✅ Geçti |
| 5 | Her sayfadaki menü bağlantılarını aç | Menüdeki 6 bağlantı × 6 sayfa | Her bağlantı doğru sayfaya gider (aşağıdaki kontrol listesine bak) | Tüm menü bağlantıları her sayfada doğru sayfaya gitti. | ✅ Geçti |
| 6 | Ekranı 390 px yap, Tab ile gez | DevTools → Responsive → 390 px, Tab tuşu | Yatay kaydırma çubuğu çıkmaz; Tab ile arama kutusuna ve Temizle düğmesine ulaşılır, odak çerçevesi görünür | 390 px genişlikte yatay taşma olmadı; Tab ile arama kutusuna ve Temizle düğmesine ulaşıldı. | ✅ Geçti |

## Test 5 – Menü bağlantı kontrol listesi

Her sayfada menüdeki bağlantıya tıkla ve doğru sayfanın açıldığını işaretle (✅ / ❌).

| Bağlantı | index | etkinlikler | kupalar | icerikler | hakkimizda | taraftar |
|---|---|---|---|---|---|---|
| Ana Sayfa → `index.html` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Maç Takvimi → `etkinlikler.html` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Kupalar → `kupalar.html` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| İçerikler → `icerikler.html` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Hakkında → `hakkimizda.html` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Taraftar Köşesi → `taraftar.html` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |



## Test 6 – Tab sırası notları

Tab ile geçtiğim sıra:  "Ana içeriğe geç" → menü bağlantıları → tema düğmesi → arama kutusu → Temizle → kartlar

## Ekran görüntüleri

| # | Görüntü | Dosya adı |
|---|---|---|
| 1 | Normal arama (`Seba` yazılmış, 1 kart) | `ekran-goruntuleri/arama.jpeg` |
| 2 | Boş sonuç (`Quaresma`, mesaj görünür) | `ekran-goruntuleri/bos.jpeg` |
| 3 | Mobil görünüm (mobil cihazda açıldı) | `ekran-goruntuleri/mobil.jpeg` |

### Görüntü 1 – Normal arama (`Seba`, 1 kart)

<img src="ekran-goruntuleri/arama.jpeg" alt="Normal arama: Seba yazıldığında tek kart görünür" width="450">

### Görüntü 2 – Boş sonuç (`Quaresma`, mesaj görünür)

<img src="ekran-goruntuleri/bos.jpeg" alt="Boş sonuç: Quaresma yazıldığında kart çıkmaz, mesaj görünür" width="450">

### Görüntü 3 – Mobil görünüm 

<img src="ekran-goruntuleri/mobil.jpeg" alt="Mobil görünüm: tek sütun düzen ve hamburger menü" width="250">

## Bulunan sorunlar ve düzeltmeler

Testlerde sorun bulunmadı. Altı testin tamamı geçti.