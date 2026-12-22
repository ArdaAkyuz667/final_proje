# AI Kullanım Kaydı


**Kullanılan araç:** Claude / Gemini

---

## 1. Promptlar ve amaçları

### Prompt 1 – Taraftar Köşesi İlk 11 ve Yedek Oyuncu Fotoğrafları Hatası
**Prompt:** "Taraftarlar köşesine oyuncuların fotoğraflarını koydum ama oyunculardan sahada ilk 11 kurduğumuzda fotoğraflarıyla gözükmüyor aynı şekilde yedek oyuncularda gözükmüyor nasıl düzeltirim."

**Amacı:** `taraftar.html` sayfasındaki kadro kurma (ilk 11 ve yedekler) alanında oyuncu kartlarındaki görsellerin saha dizilişine ve yedek kulübesine aktarılmaması sorununu çözmek.

**Sonuç:** AI, oyuncuları sahaya ve yedeklere ekleyen JavaScript fonksiyonunda yalnızca oyuncu isimlerinin (`textContent`) kopyalandığını, görsel yolunun (`img.src` veya `data-img` özniteliği) yeni oluşturulan DOM elemanına aktarılmadığını gösterdi. Saha içi ve yedek slotlarına `<img>` etiketi ekleyen ve seçilen oyuncunun fotoğraf yolunu dinamik olarak atayan düzeltme kodunu önerdi.

### Prompt 2 – Google Tarzı Önerili Arama Çubuğu ve Sonuç Sayacı
**Prompt:** "Arama çubuğuna aradığımız maç saati yada kulübün geçmişiyle ilgili aradığımız bilgileri mini fotoğraflı ve yazılı şekilde yada sadece yazılı aramada google arama moturu şeklinde sayaç yap."

**Amacı:** `arama.js` içinde hem ödevin zorunlu kıldığı başlığa göre kart filtreleme ve sayaç (`1 / 6` gibi) yapısını kurmak hem de arama kutusunun altında Google arama motoru tarzında mini fotoğraflı ve yazılı canlı öneri kutusu (`google-oneri-kutu`) oluşturmak.

**Sonuç:** Arama kutusuna yazdıkça eşleşen içerikleri mini görsel ve başlıkla listeleyen açılır bir öneri kutusu (`google-oneri-kutu`) ile sayfadaki kartları eşzamanlı filtreleyip "X / 6" formatında gösteren dinamik bir sayaç yapısı elde ettim.

### Prompt 3 – Beşiktaş Tarihi Mini Quiz ve Taraftar Sezon Kartı
**Prompt:** "Beşiktas tarihiyle alakalı mini quiz sorular hazırla ve taraftar sezon kartı yap."

**Amacı:** `taraftar.html` sayfasında ziyaretçilerin etkileşim kurabileceği Beşiktaş tarihi konulu mini bir bilgi yarışması (quiz) ve kullanıcının adını girerek oluşturabileceği dijital bir "Taraftar Sezon Kartı" bileşeni eklemek.

**Sonuç:** Beşiktaş'ın kuruluş yılı, efsaneleri ve şampiyonluklarıyla ilgili çoktan seçmeli soru dizisi, skor hesaplama mantığı ve taraftarın adını/tribün bilgisini kart üzerinde anlık gösteren HTML/CSS/JS kodu oluşturuldu.

---

## 2. Önerileri değerlendirme

### Kabul ettiğim öneri
**Öneri:** Aramada `toLocaleLowerCase("tr-TR")` kullanmak.

**Neden kabul ettim:** Türkçede `I` harfinin küçüğü `ı`, `İ` harfinin küçüğü `i` olur. Normal `toLowerCase()` kullanıldığında "İnönü", "Şeref Bey" veya "Baba Hakkı" gibi Türkçe karakter içeren başlıklarda büyük/küçük harf dönüşümü hatalı çalışabiliyordu. Tam ve doğru eşleşme sağlamak için Türkçe yerel ayarlı dönüşümü kabul ettim.

### Değiştirdiğim / ekleme yaptığım öneri
**Öneri:** Arama çubuğunun altında açılan mini fotoğraflı Google tarzı öneri kutusunun (`google-oneri-kutu`) ödevin temel başlık filtreleme kuralıyla entegre edilmesi.

**Neden değiştirdim:** AI ilk etapta arama öneri kutusunu kartların tüm açıklama metinlerinde arama yapacak şekilde vermişti. Ancak ödev kurallarında aramanın **yalnızca kart başlıklarını (`h2`/`h3`)** filtrelemesi ve `1 / 6` şeklinde sayaç göstermesi zorunlu olduğu için filtreleme koşulunu sadeleştirdim. Google tarzı mini fotoğraflı öneri kutusunu görsel zenginlik ve kullanıcı deneyimi için korudum, ancak ana filtreleme ve sayaç mantığını yalnızca başlık metinlerine (`baslik.metin`) bakacak şekilde kendim yeniden düzenledim. Ayrıca ilk 11 kurma ekranında oyuncu fotoğraflarının mobil ekranda taşmaması için CSS boyutlarını (`object-fit: cover` ve sabit genişlik/yükseklik) kendi tasarımıma göre değiştirdim.

---

## 3. Kod açıklamaları

### Event listener açıklaması

```js
girdi.addEventListener("input", filtrele);
```

Bu satır, arama kutusuna (`girdi`) her harf yazıldığında, silindiğinde veya yapıştırıldığında `filtrele` fonksiyonunu çalıştırır. `input` olayını seçtim, çünkü kullanıcı ayrıca bir düğmeye basmadan sonuçların ve sayacın anlık güncellenmesini istedim.

### Filtreleme koşulu açıklaması

```js
var eslesti = sorgu === "" || normallestir(baslik.metin).indexOf(sorgu) !== -1;
kart.hidden = !eslesti;
```

- `sorgu === ""`: Arama kutusu boşsa (veya yalnızca boşluk varsa, çünkü sorgu önce kırpılıyor) koşul doğru olur ve tüm kartlar görünür kalır.
- `normallestir(baslik.metin).indexOf(sorgu) !== -1`: Kartın başlığı küçük harfe çevrilip `sorgu` içinde aranır. `indexOf` bulamazsa `-1` döndürür, `-1` değilse başlıkta o ifade geçiyor demektir.
- `kart.hidden = !eslesti`: Eşleşen kart gösterilir, eşleşmeyen kart `hidden` özelliğiyle gizlenir.