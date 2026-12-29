# AI Kullanım Kaydı

**Proje:** Kara Kartal 1903 – Beşiktaş Taraftar Portalı (BPR201 Final Projesi)  
**Öğrenci:** 25015221003 – Arda Akyüz  
**Kullanılan araçlar:** Claude / Gemini  
**Güncelleme tarihi:** 28/12/2026

---

## 1. Promptlar ve amaçları

### Prompt 1 – Taraftar Köşesi İlk 11 ve Yedek Oyuncu Fotoğrafları Hatası
**Araç:** Claude / Gemini  
**Prompt:** "Taraftarlar köşesine oyuncuların fotoğraflarını koydum ama oyunculardan sahada ilk 11 kurduğumuzda fotoğraflarıyla gözükmüyor aynı şekilde yedek oyuncularda gözükmüyor nasıl düzeltirim."

**Amacı:** `templates/taraftar.html` (ilk sürümde `taraftar.html`) sayfasındaki kadro kurma (ilk 11 ve yedekler) alanında oyuncu kartlarındaki görsellerin saha dizilişine ve yedek kulübesine aktarılmaması sorununu çözmek.

**Sonuç ve karar:** AI, oyuncuları sahaya ve yedeklere ekleyen JavaScript fonksiyonunda yalnızca oyuncu isimlerinin (`textContent`) kopyalandığını, görsel yolunun (`img.src` veya `data-img` özniteliği) yeni oluşturulan DOM elemanına aktarılmadığını gösterdi. Saha içi ve yedek slotlarına `<img>` etiketi ekleyen ve fotoğraf yolunu dinamik atayan çözüm uygulandı.

### Prompt 2 – Google Tarzı Önerili Arama Çubuğu ve Sonuç Sayacı
**Araç:** Claude / Gemini  
**Prompt:** "Arama çubuğuna aradığımız maç saati yada kulübün geçmişiyle ilgili aradığımız bilgileri mini fotoğraflı ve yazılı şekilde yada sadece yazılı aramada google arama moturu şeklinde sayaç yap."

**Amacı:** İçerikler sayfasında (`static/script.js`, ilk sürümde `arama.js`) hem projenin gerektirdiği başlığa göre kart filtreleme ve sayaç (`1 / 6` gibi) yapısını kurmak hem de arama kutusunun altında mini fotoğraflı ve yazılı canlı öneri kutusu (`google-oneri-kutu`) oluşturmak.

**Sonuç ve karar:** Arama kutusuna yazdıkça eşleşen içerikleri mini görsel ve başlıkla listeleyen açılır öneri kutusu (`google-oneri-kutu`) ile kartları eşzamanlı filtreleyip `X / 6` biçiminde gösteren sayaç oluşturuldu. Ana filtreleme yalnızca başlık metinlerine bakacak şekilde sınırlandırıldı.

### Prompt 3 – Beşiktaş Tarihi Mini Quiz ve Taraftar Sezon Kartı
**Araç:** Claude / Gemini  
**Prompt:** "Beşiktas tarihiyle alakalı mini quiz sorular hazırla ve taraftar sezon kartı yap."

**Amacı:** `templates/taraftar.html` sayfasında ziyaretçilerin etkileşim kurabileceği Beşiktaş tarihi konulu mini bilgi yarışması (quiz) ve kullanıcının adını girerek oluşturabileceği dijital "Taraftar Sezon Kartı" bileşenini eklemek.

**Sonuç ve karar:** Beşiktaş'ın kuruluş yılı, efsaneleri ve şampiyonluklarıyla ilgili çoktan seçmeli soru dizisi, skor hesaplama mantığı ve taraftarın adını/tribün bilgisini anlık gösteren HTML/CSS/JS kodu uyarlanarak eklendi.

### Prompt 4 – Flask + SQLite Mimarisine Geçiş ve Kalıcı İçerik Ekleme
**Araç:** Claude / Gemini  
**Prompt konusu (özet):** Statik HTML/CSS/JS yapısının Python (Flask) ve SQLite (`data/site.db`) mimarisine taşınması, ortak şablonların (`_navigation.html`, `_footer.html`) oluşturulması ve İçerikler sayfasına kalıcı kayıt ekleme ile API veri çekme özelliklerinin entegre edilmesi.

**Amacı:** Projeyi yalnızca tarayıcıda çalışan statik yapıdan çıkarıp sunucu taraflı şablonlama ve kalıcı veritabanına sahip dinamik bir web uygulamasına dönüştürmek.

**Sonuç ve karar:** `app.py`, `schema.sql`, `seed.py` ve `templates/` klasör yapısı kuruldu. `app.py` açılışta eksik tabloları mevcut verileri silmeden oluşturacak şekilde ayarlandı; `seed.py` yalnızca ilk kurulum/sıfırlama için ayrıldı. Boş başlık gibi geçersiz girişlere karşı doğrulama eklendi.

### Prompt 5 – İletişim Mesajı Tablo Ayrımı ve Arama/Hata Düzeltmeleri
**Araç:** Claude / Gemini  
**Prompt konusu (özet):** Hakkında sayfasındaki iletişim formunun içerik kayıtlarından ayrı bir `iletisim_mesaji` tablosunda tutulması; arama çubuğunda Temizle düğmesi, öneri kutusu davranışı ve görsel hizalama hatalarının giderilmesi.

**Amacı:** İletişim formu gönderimlerinin İçerikler sayfasındaki arama/listeleme sonuçlarını etkilemesini önlemek ve test sırasında görülen arayüz/arama hatalarını düzeltmek.

**Sonuç ve karar:** Hakkında formu mesajları `iletisim_mesaji` tablosuna ayrıldı. Temizle düğmesine tıklandığında arama kutusunun, öneri kutusunun ve kartların tutarlı biçimde sıfırlanması sağlandı; mobil görünüm ve görsel hizalamalar düzenlendi.

---

## 2. Önerileri değerlendirme

### Kabul ettiğim öneriler
- **Aramada `toLocaleLowerCase("tr-TR")` kullanmak:** Türkçede `I` harfinin küçüğü `ı`, `İ` harfinin küçüğü `i` olur. Standart `toLowerCase()` ile "İnönü", "Şeref Bey" veya "Baba Hakkı" gibi başlıklarda büyük/küçük harf eşleşmesi hatalı çalışabildiği için Türkçe yerel ayarlı dönüşümü kabul ettim.
- **İletişim mesajlarını ayrı tabloda tutmak (`iletisim_mesaji`):** Form mesajlarının içerik kartlarıyla aynı tabloda birleşmemesi veri temizliği ve arama doğruluğu açısından daha güvenli olduğu için bu yapıyı uyguladım.
- **`app.py` ve `seed.py` sorumluluklarını ayırmak:** Sunucunun her başlatılışında verilerin silinmesini önlemek için `app.py` yalnızca eksik tabloları oluşturacak, `seed.py` ise sıfırlama amacıyla elle çalıştırılacak şekilde yapılandırıldı.

### Değiştirdiğim / ekleme yaptığım öneriler
- **Önerili arama kutusu (`google-oneri-kutu`) filtreleme kapsamı:** AI ilk etapta tüm açıklama metinlerinde arama yapacak şekilde kod vermişti. Ancak proje kuralında aramanın yalnızca kart başlıklarını filtrelemesi ve `1 / 6` biçiminde sayaç göstermesi gerektiği için ana filtreleme ve sayaç mantığını yalnızca başlık metinlerine (`baslik.metin`) bakacak şekilde kendim yeniden düzenledim.
- **Oyuncu fotoğraf boyutları (mobil uyum):** İlk 11 kurma ekranında görsellerin 390 px mobil ekranda taşmaması için CSS boyutlarını (`object-fit: cover` ve sabit genişlik/yükseklik) kendi tasarımıma göre değiştirdim.

---

## 3. Kod açıklamaları

### İstemci tarafı – Event listener (`static/script.js`)

```js
girdi.addEventListener("input", filtrele);
```

Bu satır, arama kutusuna (`girdi`) her harf yazıldığında, silindiğinde veya yapıştırıldığında `filtrele` fonksiyonunu çalıştırır. `input` olayı seçildi, çünkü kullanıcının ayrıca bir düğmeye basmadan sonuçları ve sayacı anlık görmesi amaçlandı.

### İstemci tarafı – Filtreleme koşulu (`static/script.js`)

```js
var eslesti = sorgu === "" || normallestir(baslik.metin).indexOf(sorgu) !== -1;
kart.hidden = !eslesti;
```

- `sorgu === ""`: Arama kutusu boşsa (veya baştaki/sondaki boşluklar kırpıldıktan sonra boş kalıyorsa) koşul doğru olur ve tüm kartlar görünür kalır.
- `normallestir(baslik.metin).indexOf(sorgu) !== -1`: Kartın başlığı `toLocaleLowerCase("tr-TR")` ile küçük harfe çevrilip `sorgu` içinde aranır. `indexOf` bulamazsa `-1` döndürür; `-1` değilse başlıkta eşleşme var demektir.
- `kart.hidden = !eslesti`: Eşleşen kart gösterilir, eşleşmeyen kart `hidden` özelliğiyle gizlenir.

### Arka yüz ve veritabanı (`app.py`, `schema.sql`, `seed.py`)

- **`app.py`:** Flask uygulamasını başlatır, `data/site.db` bağlantısını yönetir ve 6 sayfa şablonunu (`templates/`) ortak gezinme ve alt bilgi parçalarıyla döndürür. Başlangıçta eksik tabloları mevcut verileri silmeden oluşturur; içerik ekleme formunda boş başlık kontrolü yapar ve Hakkında sayfasındaki mesajları `iletisim_mesaji` tablosuna kaydeder.
- **`schema.sql`:** İçerik kayıtları ile iletişim mesajları (`iletisim_mesaji`) tablolarının yapısını birbirinden ayrı biçimde tanımlar.
- **`seed.py`:** Geliştirme ve test ortamında temiz başlangıç verileri yüklemek için kullanılır. Veritabanını sıfırladığından ve iletişim mesajlarını sildiğinden yalnızca ilk kurulum veya test sıfırlama amacıyla çalıştırılır.
