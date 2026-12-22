(function () {
  "use strict";

  var girdi = document.getElementById("arama");
  var form = document.getElementById("aramaForm");
  var temizleBtn = document.getElementById("temizle");
  var sayac = document.getElementById("sayac");
  var bosMesaj = document.getElementById("bosMesaj");
  var kartlar = Array.prototype.slice.call(document.querySelectorAll("#liste .icerik-kart"));

  if (!girdi || !form || !temizleBtn || !sayac || !bosMesaj || !kartlar.length) return;

  var basliklar = kartlar.map(function (kart) {
    var el = kart.querySelector("h2, h3");
    var etiketEl = kart.querySelector(".etiket");
    var imgEl = kart.querySelector("img");
    return {
      kart: kart,
      el: el,
      metin: el ? el.textContent : "",
      etiket: etiketEl ? etiketEl.textContent : "",
      resim: imgEl ? imgEl.getAttribute("src") : ""
    };
  });

  var aramaSatir = girdi.parentElement;
  aramaSatir.style.position = "relative";
  var oneriKutu = document.createElement("div");
  oneriKutu.className = "google-oneri-kutu";
  oneriKutu.id = "aramaOneri";
  oneriKutu.setAttribute("role", "listbox");
  oneriKutu.hidden = true;
  aramaSatir.appendChild(oneriKutu);

  function normallestir(metin) {
    return metin.toLocaleLowerCase("tr-TR").trim();
  }

  function vurgula(oge, orijinal, sorgu) {
    if (!oge) return;
    var kucuk = orijinal.toLocaleLowerCase("tr-TR");
    var yer = sorgu ? kucuk.indexOf(sorgu) : -1;
    if (yer === -1 || kucuk.length !== orijinal.length) {
      oge.textContent = orijinal;
      return;
    }
    var onu = document.createTextNode(orijinal.slice(0, yer));
    var isaret = document.createElement("mark");
    isaret.textContent = orijinal.slice(yer, yer + sorgu.length);
    var sonu = document.createTextNode(orijinal.slice(yer + sorgu.length));
    oge.textContent = "";
    oge.appendChild(onu);
    oge.appendChild(isaret);
    oge.appendChild(sonu);
  }

  function sayacGuncelle(gorunen, toplam) {
    sayac.textContent = "";
    var strong = document.createElement("strong");
    strong.textContent = gorunen + " / " + toplam;
    sayac.appendChild(document.createTextNode("📊 Sonuç Sayacı: "));
    sayac.appendChild(strong);
    sayac.appendChild(document.createTextNode(" içerik gösteriliyor"));
  }

  function oneriGuncelle(hamSorgu, sorgu, eslesenler) {
    oneriKutu.textContent = "";
    if (!sorgu) {
      oneriKutu.hidden = true;
      return;
    }

    var ustBilgi = document.createElement("div");
    ustBilgi.className = "oneri-ust-sayac";

    var sol = document.createElement("span");
    sol.appendChild(document.createTextNode("🔎 Aranan: "));
    var sorguB = document.createElement("b");
    sorguB.textContent = "\"" + hamSorgu + "\"";
    sol.appendChild(sorguB);

    var sag = document.createElement("span");
    var sagB = document.createElement("b");
    sagB.textContent = eslesenler.length + " / " + kartlar.length;
    sag.appendChild(sagB);
    sag.appendChild(document.createTextNode(" eşleşme"));

    ustBilgi.appendChild(sol);
    ustBilgi.appendChild(sag);
    oneriKutu.appendChild(ustBilgi);

    if (eslesenler.length === 0) {
      var bosOneri = document.createElement("div");
      bosOneri.className = "oneri-bos";
      bosOneri.textContent = "Eşleşen başlık bulunamadı.";
      oneriKutu.appendChild(bosOneri);
    } else {
      eslesenler.forEach(function (item) {
        var satir = document.createElement("button");
        satir.type = "button";
        satir.className = "oneri-satir";
        satir.setAttribute("role", "option");

        if (item.resim) {
          var img = document.createElement("img");
          img.src = item.resim;
          img.alt = "";
          satir.appendChild(img);
        }

        var metinAlan = document.createElement("div");
        metinAlan.className = "oneri-metin";

        var baslikSpan = document.createElement("strong");
        vurgula(baslikSpan, item.metin, sorgu);

        var etiketSpan = document.createElement("small");
        etiketSpan.textContent = item.etiket;

        metinAlan.appendChild(baslikSpan);
        metinAlan.appendChild(etiketSpan);
        satir.appendChild(metinAlan);

        satir.addEventListener("click", function () {
          girdi.value = item.metin;
          filtrele();
          oneriKutu.hidden = true;
          item.kart.scrollIntoView({ behavior: "smooth", block: "nearest" });
        });

        oneriKutu.appendChild(satir);
      });
    }

    oneriKutu.hidden = false;
  }

  function filtrele() {
    var hamSorgu = girdi.value.trim();
    var sorgu = normallestir(hamSorgu);
    var gorunen = 0;
    var eslesenler = [];

    kartlar.forEach(function (kart, i) {
      var baslik = basliklar[i];
      var eslesti = sorgu === "" || normallestir(baslik.metin).indexOf(sorgu) !== -1;
      kart.hidden = !eslesti;
      if (eslesti) {
        gorunen++;
        eslesenler.push(baslik);
        vurgula(baslik.el, baslik.metin, sorgu);
      }
    });

    sayacGuncelle(gorunen, kartlar.length);
    bosMesaj.hidden = gorunen !== 0;
    oneriGuncelle(hamSorgu, sorgu, eslesenler);
  }

  function temizle() {
    girdi.value = "";
    filtrele();
    oneriKutu.hidden = true;
    girdi.focus();
  }

  girdi.addEventListener("input", filtrele);
  girdi.addEventListener("focus", function () {
    if (normallestir(girdi.value) !== "") filtrele();
  });
  temizleBtn.addEventListener("click", temizle);

  document.addEventListener("click", function (olay) {
    if (!form.contains(olay.target)) {
      oneriKutu.hidden = true;
    }
  });

  girdi.addEventListener("keydown", function (olay) {
    if (olay.key === "Escape") {
      olay.preventDefault();
      if (girdi.value !== "") temizle();
      else oneriKutu.hidden = true;
    }
  });

  form.addEventListener("submit", function (olay) {
    olay.preventDefault();
    oneriKutu.hidden = true;
  });

  try {
    var parametre = new URLSearchParams(window.location.search).get("ara");
    if (parametre) girdi.value = parametre;
  } catch (e) {}

  filtrele();
  oneriKutu.hidden = true;
})();
