(function () {
  "use strict";

  var SONUCLAR = { g: "Galibiyet", b: "Beraberlik", m: "Mağlubiyet" };
  var MAC_SURESI_MS = 115 * 60 * 1000;

  function tarihOku(metin) {
    if (!metin) return new Date(NaN);
    var tzVar = /(?:Z|[+-]\d{2}:\d{2})$/i.test(metin);
    return new Date(tzVar ? metin : metin + "+03:00");
  }

  function rozetEkle(kart, sinif, metin) {
    var etiket = kart.querySelector(".etiket");
    if (!etiket) return;
    var eski = kart.querySelector(".durum");
    if (eski) eski.remove();
    var rozet = document.createElement("span");
    rozet.className = "durum " + sinif;
    rozet.textContent = metin;
    etiket.insertAdjacentElement("afterend", rozet);
  }

  function rozetle() {
    var kartlar = Array.prototype.slice.call(document.querySelectorAll(".kart.mac[data-tarih]"));
    if (!kartlar.length) return;

    kartlar.sort(function (a, b) {
      return tarihOku(a.dataset.tarih) - tarihOku(b.dataset.tarih);
    });

    var simdi = new Date();
    var siradakiVar = false;

    kartlar.forEach(function (kart) {
      var tarih = tarihOku(kart.dataset.tarih);
      if (isNaN(tarih.getTime())) return;

      kart.classList.remove("oynandi", "siradaki", "canli");
      var sonucKodu = kart.dataset.sonuc || "";
      var sonuc = SONUCLAR[sonucKodu];
      var bitis = new Date(tarih.getTime() + MAC_SURESI_MS);

      if (sonuc || bitis <= simdi) {
        kart.classList.add("oynandi");
        rozetEkle(kart, "oynandi" + (sonuc ? " " + sonucKodu : ""), sonuc || "Oynandı");
      } else if (tarih <= simdi) {
        kart.classList.add("canli");
        rozetEkle(kart, "canli", "Canlı");
      } else if (!siradakiVar) {
        siradakiVar = true;
        kart.classList.add("siradaki");
        rozetEkle(kart, "siradaki", "Sıradaki");
      } else {
        var eski = kart.querySelector(".durum");
        if (eski) eski.remove();
      }
    });
  }

  window.fiksturRozetle = rozetle;
  rozetle();
})();
