# Test Notları

**Proje:** Kara Kartal 1903 – Beşiktaş Taraftar Portalı (BPR201 Final Projesi)  
**Test tarihi:** 28/12/2026  
**Tarayıcı:** Chrome  
**Geliştirme ortamı:** Visual Studio Code ve GitHub (`main` dalı, 12 commit)  
**Çalışma ortamı:** Python / Flask + SQLite (`http://127.0.0.1:5000`)  
**Test edilen ana sayfa ve formlar:** `templates/icerikler.html` (6 başlangıç kartı), kayıt ekleme formu, `templates/hakkinda.html` iletişim formu ve tüm menü sayfaları

## Test tablosu (T1–T9)

| # | Test | Girdi / İşlem | Beklenen sonuç | Gerçekleşen sonuç | Sonuç |
|---|---|---|---|---|---|
| T1 | Başlığın ayırt edici bölümünü yaz | `Seba` | Yalnızca "Süleyman Seba" kartı görünür; sayaç `1 / 6` | Yalnızca "Süleyman Seba" kartı göründü, sayaç `1 / 6` oldu. | ✅ Geçti |
| T2 | Harf büyüklüğünü değiştir, kenarlara boşluk ekle | `  SERGEN  ` | "Sergen Yalçın" kartı eşleşir (büyük/küçük harf ve boşluk fark etmez); sayaç `1 / 6` | Büyük harf ve kenar boşluklarına rağmen "Sergen Yalçın" kartı eşleşti, sayaç `1 / 6` oldu. | ✅ Geçti |
| T3 | Hiçbir başlıkta olmayan ifade yaz | `Quaresma` | Sayaç `0 / 6` olur, boş sonuç mesajı görünür, hiç kart görünmez | Sayaç `0 / 6` oldu, boş sonuç mesajı göründü, hiç kart görünmedi. | ✅ Geçti |
| T4a | Temizle düğmesine bas | Önce `Gordon` yaz, sonra **Temizle**'ye bas | Kutu ve öneri durumu sıfırlanır, 6 kartın tamamı görünür; sayaç `6 / 6` | Temizle'ye basınca kutu boşaldı, öneri kutusu düzeltildi ve 6 kartın tamamı göründü (`6 / 6`). | ✅ Geçti |
| T4b | Yalnızca boşluk yaz | `   ` (3 boşluk) | 6 kartın tamamı görünür; sayaç `6 / 6` | Yalnızca boşluk yazılınca 6 kartın tamamı göründü, sayaç `6 / 6` oldu. | ✅ Geçti |
| T5 | Her sayfadaki menü bağlantılarını aç | Menüdeki 6 bağlantı × 6 sayfa | Her bağlantı doğru Flask şablonuna gider (aşağıdaki kontrol listesine bak) | Tüm menü bağlantıları her sayfada doğru sayfaya gitti. | ✅ Geçti |
| T6 | Ekranı 390 px yap, Tab ile gez | DevTools → Responsive → 390 px, Tab tuşu | Yatay kaydırma çubuğu çıkmaz; Tab ile arama kutusuna ve Temizle düğmesine ulaşılır, odak çerçevesi görünür | 390 px genişlikte yatay taşma olmadı; Tab ile arama kutusuna ve Temizle düğmesine ulaşıldı. | ✅ Geçti |
| T7 | Yeni içerik ekleme formu | Geçerli başlık ve bilgilerle form gönderimi | Yeni kayıt başarıyla eklenir ve İçerikler listesinde görünür | Yeni kayıt eklendi ve listede görüntülendi. | ✅ Geçti |
| T8 | SQLite kalıcılığı | T7 sonrası sayfayı/sunucuyu yenile | Eklenen kayıt `data/site.db` üzerinden korunur, kaybolmaz | Sayfa ve sunucu yenilemesinden sonra kayıt listede korundu. | ✅ Geçti |
| T9 | Boş başlık doğrulaması | Ekle formunda başlık alanını boş bırakıp gönder | Kayıt oluşturulmaz ve doğrulama uyarısı gösterilir | Boş kayıt engellendi ve doğrulama uyarısı görüntülendi. | ✅ Geçti |

## Test 5 – Menü bağlantı kontrol listesi

| Bağlantı | `index` | `etkinlikler` | `kupalar` | `icerikler` | `hakkinda` | `taraftar` |
|---|---|---|---|---|---|---|
| Ana Sayfa → `templates/index.html` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Maç Takvimi → `templates/etkinlikler.html` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Kupalar → `templates/kupalar.html` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| İçerikler → `templates/icerikler.html` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Hakkında → `templates/hakkinda.html` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Taraftar Köşesi → `templates/taraftar.html` | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |

## Test 6 – Tab sırası notları

Tab ile geçilen sıra: `"Ana içeriğe geç"` → menü bağlantıları → tema düğmesi → arama kutusu → Temizle → kartlar

## Bulunan sorunlar ve düzeltmeler

1. **Temizle düğmesi ve arama öneri kutusu sorunu:** Arama sonrasında **Temizle** düğmesine basıldığında öneri kutusu davranışının ve sonuç sıfırlamanın tutarlı kalması için `static/script.js` üzerinde düzeltme yapıldı (T4a ve T4b yeniden doğrulandı).
2. **Görsel hizalama ve mobil oyuncu fotoğraf boyutları:** Taraftar Köşesi ilk 11 kurucuda ve bazı kart görünümlerinde hizalama ve taşma sorunları CSS (`object-fit: cover`, sabit boyutlar) ile giderildi.
3. **İletişim mesajlarının veritabanı ayrımı:** Hakkında sayfasındaki iletişim formu gönderimleri içeriklerden ayrı tutulan `iletisim_mesaji` tablosuna yönlendirildi.
4. **Form doğrulama kontrolü:** Boş başlıkla kayıt eklenmesini önleyen doğrulama eklendi (T9 ile doğrulandı).
5. **Teknik ve maç takvimi güncellemeleri:** 28/12/2026 tarihli commitlerle arama çubuğu hatası, küçük veritabanı sorunları ve fikstür bilgileri güncellendi.

Tüm testlerin (**T1–T9**) tamamı güncel sürümde başarıyla geçilmiştir.
