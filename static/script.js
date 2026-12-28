const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const tarihOku = (metin) => {
  if (!metin) return new Date(NaN);
  const tzVar = /(?:Z|[+-]\d{2}:\d{2})$/i.test(metin);
  return new Date(tzVar ? metin : `${metin}+03:00`);
};

const MAC_SURESI_MS = 115 * 60 * 1000;

const depoOku = (anahtar, varsayilan) => {
  try {
    const ham = localStorage.getItem(anahtar);
    return ham ? JSON.parse(ham) : varsayilan;
  } catch (e) {
    return varsayilan;
  }
};

const depoYaz = (anahtar, deger) => {
  try {
    localStorage.setItem(anahtar, JSON.stringify(deger));
    return true;
  } catch (e) {
    return false;
  }
};

const klavyeAktif = (el, fn) => {
  if (!el) return;
  el.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fn(e);
    }
  });
};

let sonOdaklanan = null;
const odaklanabilirSecici = 'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';

const modalAc = (modal, tetikleyici) => {
  sonOdaklanan = tetikleyici || document.activeElement;
  modal.classList.add('acik');
  document.body.style.overflow = 'hidden';
  const ilk = modal.querySelector(odaklanabilirSecici);
  if (ilk) ilk.focus();
};

const modalKapat = (modal) => {
  if (!modal.classList.contains('acik')) return;
  modal.classList.remove('acik');
  document.body.style.overflow = '';
  if (sonOdaklanan && typeof sonOdaklanan.focus === 'function') {
    sonOdaklanan.focus();
  }
  sonOdaklanan = null;
};

const odakTuzagiKur = (modal) => {
  modal.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      e.preventDefault();
      modalKapat(modal);
      return;
    }
    if (e.key !== 'Tab' || !modal.classList.contains('acik')) return;
    const ogeler = $$(odaklanabilirSecici, modal).filter(el => el.offsetParent !== null);
    if (!ogeler.length) return;
    const ilk = ogeler[0];
    const son = ogeler[ogeler.length - 1];
    if (e.shiftKey && document.activeElement === ilk) {
      e.preventDefault();
      son.focus();
    } else if (!e.shiftKey && document.activeElement === son) {
      e.preventDefault();
      ilk.focus();
    }
  });
};

document.addEventListener('DOMContentLoaded', () => {
  const mb = $('.mb');
  const mn = $('#mn');
  if (mb && mn) {
    mb.onclick = () => {
      const acik = mn.classList.toggle('acik');
      mb.setAttribute('aria-expanded', String(acik));
    };
  }

  const temaBtn = $('#temaBtn');
  const temaGuncelle = () => {
    const koyu = document.documentElement.dataset.tema === 'koyu';
    if (temaBtn) temaBtn.textContent = koyu ? '☀️ Açık Tema' : '🌙 Koyu Tema';
    if (typeof window.kartCiz === 'function') window.kartCiz();
  };
  temaGuncelle();

  if (temaBtn) {
    temaBtn.onclick = () => {
      const suAnKoyu = document.documentElement.dataset.tema === 'koyu';
      if (suAnKoyu) {
        delete document.documentElement.dataset.tema;
        try { localStorage.setItem('tema', 'acik'); } catch (e) {}
      } else {
        document.documentElement.dataset.tema = 'koyu';
        try { localStorage.setItem('tema', 'koyu'); } catch (e) {}
      }
      temaGuncelle();
    };
  }

  const FIKSTUR_26_27 = [
    {
      tarih: '2026-11-05T23:00:00+03:00',
      gun: '05', ay: 'Kasım', saat: '23:00',
      tur: 'UEFA Avrupa Ligi • 4. Hafta',
      turKodu: 'avrupa', saha: 'dep', sahaEtiket: 'Deplasman',
      ev: 'Celtic FC', dep: 'Beşiktaş', mac: 'Celtic FC – Beşiktaş',
      yer: '📍 Celtic Park, Glasgow (İskoçya) • 📺 TRT 1',
      detay: '📍 Celtic Park, Glasgow • 5 Kasım 2026, 23:00',
      sonuc: 'm',
      sonucMetni: 'Sonuç: Celtic FC 3 – 2 Beşiktaş.',
      aciklama: 'Avrupa Ligi lig aşamasında İskoçya deplasmanı.',
      anaSayfada: false,
      adaylar: ['D. Vlahović', 'Orkun Kökçü', 'L. Trossard', 'V. Černý']
    },
    {
      tarih: '2026-11-08T21:00:00+03:00',
      gun: '08', ay: 'Kasım', saat: '21:00',
      tur: 'Süper Lig • 11. Hafta',
      turKodu: 'lig', saha: 'ic', sahaEtiket: 'İç Saha',
      ev: 'Beşiktaş', dep: 'Gençlerbirliği', mac: 'Beşiktaş – Gençlerbirliği',
      yer: '📍 Tüpraş Stadyumu, İstanbul • 📺 beIN Sports 1',
      detay: '📍 Tüpraş Stadyumu, İstanbul • 8 Kasım 2026, 21:00',
      sonuc: 'g',
      sonucMetni: 'Sonuç: Beşiktaş 3 – 0 Gençlerbirliği.',
      aciklama: "Goller: Vlahović (2), Poku. Dolmabahçe'de taraftarımız önünde 3 puan.",
      anaSayfada: false,
      adaylar: ['D. Vlahović', 'Ernest Poku', 'Orkun Kökçü', 'Emirhan Topçu']
    },
    {
      tarih: '2026-11-22T16:00:00+03:00',
      gun: '22', ay: 'Kasım', saat: '16:00',
      tur: 'Süper Lig • 12. Hafta',
      turKodu: 'lig', saha: 'dep', sahaEtiket: 'Deplasman',
      ev: 'Konyaspor', dep: 'Beşiktaş', mac: 'Konyaspor – Beşiktaş',
      yer: '📍 Konya Büyükşehir Belediye Stadyumu • 📺 beIN Sports 1',
      detay: '📍 Konya Büyükşehir Belediye Stadyumu • 22 Kasım 2026, 16:00',
      sonuc: 'g',
      sonucMetni: 'Sonuç: Konyaspor 2 – 4 Beşiktaş.',
      aciklama: 'Goller: Vlahović (2), Trossard, Černý; Konyaspor: Dompé, Destan. Konya deplasmanında 3 puan.',
      anaSayfada: false,
      adaylar: ['D. Vlahović', 'L. Trossard', 'V. Černý', 'Orkun Kökçü']
    },
    {
      tarih: '2026-11-26T20:45:00+03:00',
      gun: '26', ay: 'Kasım', saat: '20:45',
      tur: 'UEFA Avrupa Ligi • 5. Hafta',
      turKodu: 'avrupa', saha: 'ic', sahaEtiket: 'İç Saha',
      ev: 'Beşiktaş', dep: "Hapoel Be'er Şeva", mac: "Beşiktaş – Hapoel Be'er Şeva",
      yer: '📍 Tüpraş Stadyumu, İstanbul • 📺 TRT 1',
      detay: '📍 Tüpraş Stadyumu, İstanbul • 26 Kasım 2026, 20:45',
      sonuc: 'g',
      sonucMetni: "Sonuç: Beşiktaş 2 – 1 Hapoel Be'er Şeva.",
      aciklama: 'Avrupa Ligi lig aşamasında iç sahada 3 puan.',
      anaSayfada: false,
      adaylar: ['D. Vlahović', 'Orkun Kökçü', 'W. Ndidi', 'A. Nübel']
    },
    {
      tarih: '2026-11-30T21:00:00+03:00',
      gun: '30', ay: 'Kasım', saat: '21:00',
      tur: 'Süper Lig • 13. Hafta (Derbi)',
      turKodu: 'lig', saha: 'ic', sahaEtiket: 'İç Saha',
      ev: 'Beşiktaş', dep: 'Galatasaray', mac: 'Beşiktaş – Galatasaray',
      yer: '📍 Tüpraş Stadyumu, İstanbul • 📺 beIN Sports 1',
      detay: '📍 Tüpraş Stadyumu, İstanbul • 30 Kasım 2026, 21:00',
      sonuc: 'b',
      sonucMetni: 'Sonuç: Beşiktaş 1 – 1 Galatasaray.',
      aciklama: "Dolmabahçe'deki dev derbide puanlar paylaşıldı.",
      anaSayfada: false,
      adaylar: ['Orkun Kökçü', 'W. Ndidi', 'A. Nübel', 'E. Agbadou']
    },
    {
      tarih: '2026-12-06T16:00:00+03:00',
      gun: '06', ay: 'Aralık', saat: '16:00',
      tur: 'Süper Lig • 14. Hafta',
      turKodu: 'lig', saha: 'ic', sahaEtiket: 'İç Saha',
      ev: 'Beşiktaş', dep: 'Samsunspor', mac: 'Beşiktaş – Samsunspor',
      yer: '📍 Tüpraş Stadyumu, İstanbul • 📺 beIN Sports 1',
      detay: '📍 Tüpraş Stadyumu, İstanbul • 6 Aralık 2026, 16:00',
      sonuc: 'g',
      sonucMetni: 'Sonuç: Beşiktaş 6 – 2 Samsunspor.',
      aciklama: "Dolmabahçe'de gol yağmuruyla 3 puan.",
      anaSayfada: false,
      adaylar: ['D. Vlahović', 'L. Trossard', 'Orkun Kökçü', 'V. Černý']
    },
    {
      tarih: '2026-12-10T23:00:00+03:00',
      gun: '10', ay: 'Aralık', saat: '23:00',
      tur: 'UEFA Avrupa Ligi • 6. Hafta',
      turKodu: 'avrupa', saha: 'dep', sahaEtiket: 'Deplasman',
      ev: 'Bayer 04 Leverkusen', dep: 'Beşiktaş', mac: 'Bayer 04 Leverkusen – Beşiktaş',
      yer: '📍 BayArena, Leverkusen (Almanya) • 📺 TRT 1',
      detay: '📍 BayArena, Leverkusen (Almanya) • 10 Aralık 2026, 23:00',
      sonuc: 'm',
      sonucMetni: 'Sonuç: Bayer 04 Leverkusen 4 – 0 Beşiktaş.',
      aciklama: "Almanya'da ilk yarıda Trossard'ı da kaybettik.",
      anaSayfada: false,
      adaylar: ['A. Nübel', 'W. Ndidi', 'E. Agbadou', 'Emirhan Topçu']
    },
    {
      tarih: '2026-12-14T20:00:00+03:00',
      gun: '14', ay: 'Aralık', saat: '20:00',
      tur: 'Süper Lig • 15. Hafta',
      turKodu: 'lig', saha: 'dep', sahaEtiket: 'Deplasman',
      ev: 'Gaziantep FK', dep: 'Beşiktaş', mac: 'Gaziantep FK – Beşiktaş',
      yer: '📍 Gaziantep Büyükşehir Stadyumu • 📺 beIN Sports 1',
      detay: '📍 Gaziantep Büyükşehir Stadyumu • 14 Aralık 2026, 20:00',
      sonuc: 'g',
      sonucMetni: 'Sonuç: Gaziantep FK 1 – 3 Beşiktaş.',
      aciklama: 'Goller: Oh Hyeon-gyu (2), Vlahović; Gaziantep FK: Hansen.',
      anaSayfada: false,
      adaylar: ['Oh Hyeon-gyu', 'D. Vlahović', 'Orkun Kökçü', 'A. Nübel']
    },
    {
      tarih: '2026-12-20T19:00:00+03:00',
      gun: '20', ay: 'Aralık', saat: '19:00',
      tur: 'Süper Lig • 16. Hafta',
      turKodu: 'lig', saha: 'ic', sahaEtiket: 'İç Saha',
      ev: 'Beşiktaş', dep: 'Çaykur Rizespor', mac: 'Beşiktaş – Çaykur Rizespor',
      yer: '📍 Tüpraş Stadyumu, İstanbul • 📺 beIN Sports 1',
      detay: '📍 Tüpraş Stadyumu, İstanbul • 20 Aralık 2026, 19:00',
      sonuc: 'g',
      sonucMetni: 'Sonuç: Beşiktaş 3 – 0 Çaykur Rizespor.',
      aciklama: 'Goller: Černý, Olaitan, Vlahović.',
      anaSayfada: true,
      adaylar: ['V. Černý', 'J. Olaitan', 'D. Vlahović', 'Orkun Kökçü']
    },
    {
      tarih: '2026-12-24T20:30:00+03:00',
      gun: '24', ay: 'Aralık', saat: '20:30',
      tur: 'Ziraat Türkiye Kupası • 5. Eleme Turu',
      turKodu: 'kupa', saha: 'ic', sahaEtiket: 'İç Saha',
      ev: 'Beşiktaş', dep: 'Eskişehirspor', mac: 'Beşiktaş – Eskişehirspor',
      yer: '📍 Tüpraş Stadyumu, İstanbul • 📺 ATV',
      detay: '📍 Tüpraş Stadyumu, İstanbul • 24 Aralık 2026, 20:30',
      sonuc: 'g',
      sonucMetni: 'Sonuç: Beşiktaş 5 – 0 Eskişehirspor.',
      aciklama: 'Goller: Rashica (3), Kartal Kayra, Oh. Son 16 turuna yükseldik.',
      anaSayfada: true,
      adaylar: ['M. Rashica', 'Oh Hyeon-gyu', 'Kartal Kayra Yılmaz', 'Taylan Bulut']
    },
    {
      tarih: '2027-01-14T23:59:00+03:00',
      sayac: '2027-01-12T00:00:00+03:00',
      gun: '12-14', ay: 'Ocak', saat: '--:--',
      tur: 'Ziraat Türkiye Kupası • Son 16 Turu',
      turKodu: 'kupa', saha: 'dep', sahaEtiket: 'Deplasman',
      ev: 'Kasımpaşa', dep: 'Beşiktaş', mac: 'Kasımpaşa – Beşiktaş',
      yer: '📍 Recep Tayyip Erdoğan Stadyumu, İstanbul',
      detay: '📍 Recep Tayyip Erdoğan Stadyumu • 12-14 Ocak 2027',
      sonuc: '',
      sonucMetni: '',
      aciklama: 'Tek maç eleme.',
      anaSayfada: true
    },
    {
      tarih: '2027-01-17T19:00:00+03:00',
      gun: '17', ay: 'Ocak', saat: '19:00',
      tur: 'Süper Lig • 17. Hafta',
      turKodu: 'lig', saha: 'dep', sahaEtiket: 'Deplasman',
      ev: 'Göztepe', dep: 'Beşiktaş', mac: 'Göztepe – Beşiktaş',
      yer: '📍 Gürsel Aksel Stadyumu, İzmir',
      detay: '📍 Gürsel Aksel Stadyumu, İzmir • 17 Ocak 2027, 19:00',
      sonuc: '',
      sonucMetni: '',
      aciklama: "İlk yarının son maçı İzmir'de oynanacak.",
      anaSayfada: true
    },
    {
      tarih: '2027-01-21T20:45:00+03:00',
      gun: '21', ay: 'Ocak', saat: '20:45',
      tur: 'UEFA Avrupa Ligi • 7. Hafta',
      turKodu: 'avrupa', saha: 'ic', sahaEtiket: 'İç Saha',
      ev: 'Beşiktaş', dep: 'Union Saint-Gilloise', mac: 'Beşiktaş – Union Saint-Gilloise',
      yer: '📍 Tüpraş Stadyumu, İstanbul',
      detay: '📍 Tüpraş Stadyumu, İstanbul • 21 Ocak 2027, 20:45',
      sonuc: '',
      sonucMetni: '',
      aciklama: "Belçika temsilcisi Union Saint-Gilloise'ı konuk ediyoruz.",
      anaSayfada: true
    },
    {
      tarih: '2027-01-28T23:00:00+03:00',
      gun: '28', ay: 'Ocak', saat: '23:00',
      tur: 'UEFA Avrupa Ligi • 8. Hafta',
      turKodu: 'avrupa', saha: 'dep', sahaEtiket: 'Deplasman',
      ev: 'Omonia', dep: 'Beşiktaş', mac: 'Omonia – Beşiktaş',
      yer: '📍 Lefkoşa (Kıbrıs)',
      detay: '📍 Lefkoşa (Kıbrıs) • 28 Ocak 2027, 23:00',
      sonuc: '',
      sonucMetni: '',
      aciklama: 'Lig aşamasının son maçı.',
      anaSayfada: true
    }
  ];

  const macKartiOlustur = (m, aksiyonMetni) => {
    const kart = document.createElement('div');
    kart.className = 'kart mac';
    kart.dataset.tarih = m.tarih;
    if (m.sonuc) kart.dataset.sonuc = m.sonuc;
    kart.dataset.tur = m.turKodu;
    kart.dataset.saha = m.saha;
    kart.setAttribute('role', 'button');
    kart.setAttribute('tabindex', '0');

    const ust = document.createElement('div');
    ust.className = 'mac-ust';

    const gunDiv = document.createElement('div');
    gunDiv.className = 'gun';
    const gunB = document.createElement('b');
    gunB.textContent = m.gun;
    const aySpan = document.createElement('span');
    aySpan.textContent = m.ay;
    gunDiv.append(gunB, aySpan);

    const saatDiv = document.createElement('div');
    saatDiv.className = 'saat';
    const saatB = document.createElement('b');
    saatB.textContent = m.saat;
    const sahaSpan = document.createElement('span');
    sahaSpan.textContent = m.sahaEtiket;
    saatDiv.append(saatB, sahaSpan);
    ust.append(gunDiv, saatDiv);

    const govde = document.createElement('div');
    const etiket = document.createElement('span');
    etiket.className = `etiket ${m.turKodu}`;
    etiket.textContent = m.tur;

    const baslik = document.createElement('h3');
    baslik.textContent = m.mac;

    const yer = document.createElement('p');
    yer.className = 'yer';
    yer.textContent = m.yer;

    const aciklama = document.createElement('p');
    aciklama.className = 'aciklama';
    aciklama.style.fontSize = '0.88rem';
    aciklama.style.marginTop = '0.35rem';
    if (m.sonucMetni) {
      const strong = document.createElement('strong');
      strong.textContent = m.sonucMetni;
      aciklama.append(strong, document.createTextNode(` ${m.aciklama}`));
    } else {
      aciklama.textContent = m.aciklama;
    }
    govde.append(etiket, baslik, yer, aciklama);

    const alt = document.createElement('div');
    alt.className = 'mac-alt-aksiyon';
    const altSol = document.createElement('span');
    altSol.textContent = aksiyonMetni;
    const altSag = document.createElement('span');
    altSag.textContent = '→';
    alt.append(altSol, altSag);

    kart.append(ust, govde, alt);
    return kart;
  };

  const anaMacListe = $('#anaMacListe');
  if (anaMacListe) {
    anaMacListe.textContent = '';
    FIKSTUR_26_27.filter(m => m.anaSayfada).forEach(m => {
      anaMacListe.appendChild(macKartiOlustur(m, 'Maç Kartı Detayı'));
    });
  }

  const tumMacListe = $('#liste[data-mac-liste="tum"]');
  if (tumMacListe) {
    tumMacListe.textContent = '';
    FIKSTUR_26_27.forEach(m => {
      tumMacListe.appendChild(macKartiOlustur(m, 'Maç Kartını Aç'));
    });
  }

  if (typeof window.fiksturRozetle === 'function') {
    window.fiksturRozetle();
  }

  if ($('#c-g')) {
    const simdi = new Date();
    const siradaki = FIKSTUR_26_27.find(m => tarihOku(m.tarih) > simdi) || FIKSTUR_26_27[FIKSTUR_26_27.length - 1];
    const hedefTarih = tarihOku(siradaki.sayac || siradaki.tarih);

    if ($('#sonraki-tur')) $('#sonraki-tur').textContent = `SIRADAKİ KARŞILAŞMA • ${siradaki.tur.toLocaleUpperCase('tr-TR')}`;
    if ($('#sonraki-mac')) $('#sonraki-mac').textContent = siradaki.mac;
    if ($('#sonraki-detay')) $('#sonraki-detay').textContent = siradaki.detay;
    if ($('#tahminEv')) $('#tahminEv').textContent = siradaki.ev;
    if ($('#tahminDep')) $('#tahminDep').textContent = siradaki.dep;

    const sayacGuncelle = () => {
      let fark = Math.max(0, hedefTarih - new Date());
      const gun = Math.floor(fark / 86400000); fark %= 86400000;
      const saat = Math.floor(fark / 3600000); fark %= 3600000;
      const dk = Math.floor(fark / 60000); fark %= 60000;
      const sn = Math.floor(fark / 1000);
      $('#c-g').textContent = String(gun).padStart(2, '0');
      $('#c-s').textContent = String(saat).padStart(2, '0');
      $('#c-d').textContent = String(dk).padStart(2, '0');
      $('#c-sn').textContent = String(sn).padStart(2, '0');
    };
    sayacGuncelle();
    setInterval(sayacGuncelle, 1000);

    const tform = $('#tform');
    if (tform) {
      const kayitKey = 'bjk_tahmin_' + siradaki.tarih;
      const eski = depoOku(kayitKey, null);
      if (Array.isArray(eski) && eski.length === 2) {
        $('#t1').value = eski[0];
        $('#t2').value = eski[1];
        $('#tdurum').textContent = `✅ Kayıtlı tahminin: ${siradaki.ev} ${eski[0]} - ${eski[1]} ${siradaki.dep}`;
      }

      tform.onsubmit = (e) => {
        e.preventDefault();
        const s1 = Number($('#t1').value);
        const s2 = Number($('#t2').value);
        if (!Number.isInteger(s1) || !Number.isInteger(s2) || s1 < 0 || s1 > 15 || s2 < 0 || s2 > 15) {
          $('#tdurum').textContent = 'Lütfen 0 ile 15 arasında tam sayı girin.';
          return;
        }
        depoYaz(kayitKey, [s1, s2]);
        $('#tdurum').textContent = `✅ Tahminin kaydedildi: ${siradaki.ev} ${s1} - ${s2} ${siradaki.dep}`;
      };
    }

    $$('.rozet-kutu[data-skor]').forEach(kutu => {
      const goster = () => {
        if ($('#formDetay')) {
          $('#formDetay').textContent = `📌 ${kutu.dataset.skor}`;
          $('#formDetay').style.color = 'var(--text)';
        }
      };
      kutu.onclick = goster;
      klavyeAktif(kutu, goster);
    });
  }

  const aranan = $('#aranan');
  const macKartlari = $$('#liste[data-mac-liste="tum"] .mac');
  if (macKartlari.length && aranan) {
    let aktifTur = 'hepsi';
    let aktifSaha = 'hepsi';

    const macBilgi = macKartlari.map(kart => {
      const h = $('h3', kart);
      return {
        kart,
        h,
        baslik: h ? h.textContent : '',
        gun: $('.gun b', kart)?.textContent || '',
        ay: $('.gun span', kart)?.textContent || '',
        etiket: $('.etiket', kart)?.textContent || '',
        yer: $('.yer', kart)?.textContent || '',
        aciklama: $('.aciklama', kart)?.textContent || ''
      };
    });

    const aramaSatir = aranan.parentElement;
    aramaSatir.style.position = 'relative';
    const oneriKutu = document.createElement('div');
    oneriKutu.className = 'google-oneri-kutu';
    oneriKutu.setAttribute('role', 'listbox');
    oneriKutu.hidden = true;
    aramaSatir.appendChild(oneriKutu);

    const kucult = (m) => m.toLocaleLowerCase('tr-TR');

    const vurgula = (oge, orijinal, sorgu) => {
      const kucuk = kucult(orijinal);
      const yer = sorgu ? kucuk.indexOf(sorgu) : -1;
      oge.textContent = '';
      if (yer === -1 || kucuk.length !== orijinal.length) {
        oge.textContent = orijinal;
        return;
      }
      const isaret = document.createElement('mark');
      isaret.textContent = orijinal.slice(yer, yer + sorgu.length);
      oge.append(
        document.createTextNode(orijinal.slice(0, yer)),
        isaret,
        document.createTextNode(orijinal.slice(yer + sorgu.length))
      );
    };

    const sayimYaz = (gorunen, toplam) => {
      const sayimEl = $('#sayim');
      if (!sayimEl) return;
      sayimEl.textContent = '';
      const strong = document.createElement('strong');
      strong.textContent = `${gorunen} / ${toplam}`;
      sayimEl.append('📊 Sonuç Sayacı: ', strong, ' karşılaşma gösteriliyor');
    };

    const oneriGuncelle = (sorgu, eslesenler) => {
      oneriKutu.textContent = '';
      if (!sorgu) { oneriKutu.hidden = true; return; }

      const ust = document.createElement('div');
      ust.className = 'oneri-ust-sayac';
      const sol = document.createElement('span');
      sol.append('🔎 Aranan: ');
      const sorguB = document.createElement('b');
      sorguB.textContent = `"${aranan.value.trim()}"`;
      sol.appendChild(sorguB);
      const sag = document.createElement('span');
      const sagB = document.createElement('b');
      sagB.textContent = `${eslesenler.length} / ${macBilgi.length}`;
      sag.append(sagB, ' eşleşme');
      ust.append(sol, sag);
      oneriKutu.appendChild(ust);

      if (!eslesenler.length) {
        const bos = document.createElement('div');
        bos.className = 'oneri-bos';
        bos.textContent = 'Eşleşen karşılaşma bulunamadı.';
        oneriKutu.appendChild(bos);
      } else {
        eslesenler.forEach(m => {
          const satir = document.createElement('button');
          satir.type = 'button';
          satir.className = 'oneri-satir';
          satir.setAttribute('role', 'option');

          const rozet = document.createElement('div');
          rozet.className = 'oneri-tarih-rozet';
          const gunB = document.createElement('b');
          gunB.textContent = m.gun;
          const ayS = document.createElement('span');
          ayS.textContent = m.ay.slice(0, 3);
          rozet.append(gunB, ayS);

          const metin = document.createElement('div');
          metin.className = 'oneri-metin';
          const baslik = document.createElement('strong');
           vurgula(baslik, m.baslik, sorgu);
          const alt = document.createElement('small');
          vurgula(alt, `${m.etiket} • ${m.yer.replace('📍', '').trim()}`, sorgu);
          metin.append(baslik, alt);

          satir.append(rozet, metin);
          satir.onclick = () => {
            aranan.value = m.baslik;
            filtreUygula();
            oneriKutu.hidden = true;
            m.kart.scrollIntoView({ behavior: 'smooth', block: 'center' });
          };
          oneriKutu.appendChild(satir);
        });
      }
      oneriKutu.hidden = false;
    };

    const filtreUygula = () => {
      const kelime = kucult(aranan.value).trim();
      const eslesenler = [];

      macBilgi.forEach(m => {
        const turUygun = aktifTur === 'hepsi' || m.kart.dataset.tur === aktifTur;
        const sahaUygun = aktifSaha === 'hepsi' || m.kart.dataset.saha === aktifSaha;
        const metinUygun = kucult([m.baslik, m.etiket, m.yer, m.aciklama, m.gun, m.ay].join(' ')).includes(kelime);
        const goster = turUygun && sahaUygun && metinUygun;
        m.kart.hidden = !goster;
        if (goster) {
          eslesenler.push(m);
          if (m.h) vurgula(m.h, m.baslik, kelime);
        }
      });

      sayimYaz(eslesenler.length, macBilgi.length);
      const bosEl = $('#bos');
      if (bosEl) bosEl.hidden = eslesenler.length !== 0;
      oneriGuncelle(kelime, eslesenler);
    };

    aranan.oninput = filtreUygula;
    aranan.onfocus = () => { if (aranan.value.trim()) filtreUygula(); };
    aranan.onkeydown = (e) => {
      if (e.key !== 'Escape') return;
      e.preventDefault();
      if (aranan.value) {
        aranan.value = '';
        filtreUygula();
      }
      oneriKutu.hidden = true;
    };

    document.addEventListener('click', (e) => {
      if (!aramaSatir.contains(e.target)) oneriKutu.hidden = true;
    });

    $$('[data-tur-filtre]').forEach(btn => {
      btn.onclick = () => {
        aktifTur = btn.dataset.turFiltre;
        $$('[data-tur-filtre]').forEach(b => b.classList.toggle('secili', b === btn));
        filtreUygula();
        oneriKutu.hidden = true;
      };
    });

    $$('[data-saha-filtre]').forEach(btn => {
      btn.onclick = () => {
        aktifSaha = btn.dataset.sahaFiltre;
        $$('[data-saha-filtre]').forEach(b => b.classList.toggle('secili', b === btn));
        filtreUygula();
        oneriKutu.hidden = true;
      };
    });

    const temizleBtn = $('#temizle');
    if (temizleBtn) {
      temizleBtn.onclick = () => {
        aranan.value = '';
        aktifTur = 'hepsi';
        aktifSaha = 'hepsi';
        $$('[data-tur-filtre]').forEach(b => b.classList.toggle('secili', b.dataset.turFiltre === 'hepsi'));
        $$('[data-saha-filtre]').forEach(b => b.classList.toggle('secili', b.dataset.sahaFiltre === 'hepsi'));
        filtreUygula();
        oneriKutu.hidden = true;
        aranan.focus();
      };
    }

    filtreUygula();
    oneriKutu.hidden = true;
  }

  const tumMacKartlari = $$('.kart.mac');
  if (tumMacKartlari.length) {
    const VARSAYILAN_ADAYLAR = ['D. Vlahović', 'Oh Hyeon-gyu', 'Orkun Kökçü', 'L. Trossard', 'V. Černý'];
    const modal = document.createElement('div');
    modal.className = 'modal-arka';
    modal.innerHTML = `
      <div class="kart modal-kart" role="dialog" aria-modal="true" aria-labelledby="m-baslik">
        <span class="etiket avrupa" id="m-etiket">Turnuva</span>
        <h3 id="m-baslik" style="font-size:1.35rem;margin-top:0.2rem">Maç Başlığı</h3>
        <p id="m-yer"></p>
        <p id="m-aciklama" style="color:var(--text)"></p>
        <p id="m-saat" style="font-weight:800;color:var(--red)"></p>

        <div class="modal-ekstra">
          <h4 style="font-size:0.95rem">⭐ Maçın Adamı Oylaması</h4>
          <div id="m-oy-alan" style="display:grid;gap:0.5rem"></div>
        </div>

        <div class="modal-ekstra">
          <h4 style="font-size:0.95rem">💬 Taraftar Yorumları (<span id="m-yorum-sayi">0</span>)</h4>
          <div class="yorum-liste" id="m-yorum-liste"></div>
          <form class="yorum-form" id="m-yorum-form">
            <input type="text" id="m-y-ad" placeholder="Adın veya tribün nickin" maxlength="30" required>
            <input type="text" id="m-y-mesaj" placeholder="Maç hakkında yorumunu yaz..." maxlength="180" required>
            <button type="submit" class="btn" style="padding:0.45rem;font-size:0.84rem">Yorumu Gönder</button>
          </form>
        </div>

        <button type="button" class="btn kirmizi" id="m-kapat" style="width:100%;margin-top:0.4rem">Kartı Kapat</button>
      </div>
    `;
    document.body.appendChild(modal);
    odakTuzagiKur(modal);

    let aktifMacKey = '';
    let aktifMacObj = null;

    const macBittiMi = (macVeri, tarihStr, sonucKodu) => {
      if (sonucKodu) return true;
      const t = tarihOku(tarihStr);
      return !isNaN(t.getTime()) && (t.getTime() + MAC_SURESI_MS <= Date.now());
    };

    const oyCiz = () => {
      const alan = $('#m-oy-alan', modal);
      alan.textContent = '';

      const bitti = macBittiMi(aktifMacObj, aktifMacKey, aktifMacObj?.sonuc || '');
      if (!bitti) {
        const not = document.createElement('small');
        not.style.color = 'var(--muted)';
        not.textContent = 'Maç oynandıktan sonra oylama açılacaktır.';
        alan.appendChild(not);
        return;
      }

      const adaylar = (aktifMacObj && Array.isArray(aktifMacObj.adaylar) && aktifMacObj.adaylar.length)
        ? aktifMacObj.adaylar
        : VARSAYILAN_ADAYLAR;

      const key = 'bjk_oy_' + aktifMacKey;
      const hamOylar = depoOku(key, {});
      const oylar = (hamOylar && typeof hamOylar === 'object' && !Array.isArray(hamOylar)) ? hamOylar : {};
      let benimOy = null;
      try { benimOy = localStorage.getItem(key + '_ben'); } catch (e) {}

      const toplam = adaylar.reduce((t, a) => t + (Number(oylar[a]) || 0), 0);

      adaylar.forEach(ad => {
        const sayi = Number(oylar[ad]) || 0;
        const yuzde = toplam ? Math.round((sayi / toplam) * 100) : 0;
        const satir = document.createElement('div');
        satir.className = 'oy-satir';

        const etiket = document.createElement('span');
        etiket.textContent = `${ad} (${yuzde}%)`;

        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'oy-btn' + (benimOy === ad ? ' secili' : '');
        btn.textContent = benimOy === ad ? 'Geri Al' : 'Oy Ver';
        btn.onclick = () => {
          if (benimOy === ad) {
            if (oylar[ad] > 0) oylar[ad]--;
            depoYaz(key, oylar);
            try { localStorage.removeItem(key + '_ben'); } catch (e) {}
          } else {
            if (benimOy && oylar[benimOy] > 0) oylar[benimOy]--;
            oylar[ad] = (Number(oylar[ad]) || 0) + 1;
            depoYaz(key, oylar);
            try { localStorage.setItem(key + '_ben', ad); } catch (e) {}
          }
          oyCiz();
        };

        const bar = document.createElement('div');
        bar.className = 'oy-bar';
        const ic = document.createElement('i');
        ic.style.width = `${yuzde}%`;
        bar.appendChild(ic);

        satir.append(etiket, btn, bar);
        alan.appendChild(satir);
      });
    };

    const yorumCiz = () => {
      const key = 'bjk_yorum_' + aktifMacKey;
      const ham = depoOku(key, []);
      const yorumlar = Array.isArray(ham) ? ham : [];
      const liste = $('#m-yorum-liste', modal);
      const sayiEl = $('#m-yorum-sayi', modal);
      if (sayiEl) sayiEl.textContent = String(yorumlar.length);
      liste.textContent = '';

      if (!yorumlar.length) {
        const bos = document.createElement('small');
        bos.style.color = 'var(--muted)';
        bos.textContent = 'Henüz yorum yok. İlk yorumu sen yaz!';
        liste.appendChild(bos);
        return;
      }

      yorumlar.forEach(y => {
        if (!y || typeof y !== 'object') return;
        const div = document.createElement('div');
        div.className = 'yorum-oge';
        const b = document.createElement('strong');
        b.textContent = String(y.ad || '');
        const s = document.createElement('span');
        s.textContent = String(y.mesaj || '');
        div.append(b, s);
        liste.appendChild(div);
      });
    };

    $('#m-yorum-form', modal).onsubmit = (e) => {
      e.preventDefault();
      const ad = $('#m-y-ad', modal).value.trim();
      const mesaj = $('#m-y-mesaj', modal).value.trim();
      if (!ad || !mesaj) return;
      const key = 'bjk_yorum_' + aktifMacKey;
      const ham = depoOku(key, []);
      const yorumlar = Array.isArray(ham) ? ham : [];
      yorumlar.unshift({ ad, mesaj });
      depoYaz(key, yorumlar);
      e.target.reset();
      yorumCiz();
    };

    tumMacKartlari.forEach(mac => {
      const ac = () => {
        const etiketEl = $('.etiket', mac);
        const mEtiket = $('#m-etiket', modal);
        mEtiket.textContent = etiketEl?.textContent || 'Karşılaşma';
        mEtiket.className = etiketEl?.className || 'etiket lig';

        const baslik = $('h3', mac)?.textContent || '';
        aktifMacKey = mac.dataset.tarih || baslik;
        aktifMacObj = FIKSTUR_26_27.find(m => m.tarih === aktifMacKey) || { sonuc: mac.dataset.sonuc || '' };

        $('#m-baslik', modal).textContent = baslik;
        $('#m-yer', modal).textContent = $('.yer', mac)?.textContent || '';
        $('#m-aciklama', modal).textContent = $('.aciklama', mac)?.textContent || 'Kara Kartal sahaya mutlak galibiyet parolasıyla çıkıyor.';
        const gun = `${$('.gun b', mac)?.textContent || ''} ${$('.gun span', mac)?.textContent || ''}`.trim();
        const saat = $('.saat b', mac)?.textContent || '';
        const saha = $('.saat span', mac)?.textContent || '';
        const yil = tarihOku(mac.dataset.tarih).getFullYear() || 2026;
        $('#m-saat', modal).textContent = `🗓️ ${gun} ${yil} • ⏰ ${saat} (${saha})`;

        oyCiz();
        yorumCiz();
        modalAc(modal, mac);
      };
      mac.onclick = ac;
      klavyeAktif(mac, ac);
    });

    modal.onclick = (e) => {
      if (e.target === modal || e.target.id === 'm-kapat') modalKapat(modal);
    };
  }

  const detayKartlari = $$('[data-detay], #liste:not([data-mac-liste="tum"]) .icerik-kart');
  if (detayKartlari.length) {
    const detayModal = document.createElement('div');
    detayModal.className = 'modal-arka';
    detayModal.innerHTML = `
      <div class="kart modal-kart" role="dialog" aria-modal="true" aria-labelledby="d-baslik">
        <img id="d-img" class="detay-modal-gorsel" alt="" hidden>
        <span class="etiket lig" id="d-etiket" hidden></span>
        <h3 id="d-baslik" style="font-size:1.3rem"></h3>
        <p id="d-ozet" style="color:var(--text)"></p>
        <p id="d-bilgi" class="bilgi" hidden></p>
        <button type="button" class="btn kirmizi" id="d-kapat" style="width:100%;margin-top:0.3rem">Kapat</button>
      </div>
    `;
    document.body.appendChild(detayModal);
    odakTuzagiKur(detayModal);

    detayKartlari.forEach(kart => {
      if (!kart.hasAttribute('tabindex')) kart.setAttribute('tabindex', '0');
      if (!kart.hasAttribute('role')) kart.setAttribute('role', 'button');

      const ac = () => {
        const imgEl = $('img', kart);
        const dImg = $('#d-img', detayModal);
        if (imgEl && imgEl.getAttribute('src')) {
          dImg.src = imgEl.getAttribute('src');
          dImg.alt = imgEl.alt || '';
          dImg.classList.toggle('kupa', imgEl.classList.contains('kupa-gorsel'));
          dImg.hidden = false;
        } else {
          dImg.hidden = true;
        }

        const etiketEl = $('.etiket', kart);
        const dEtiket = $('#d-etiket', detayModal);
        if (etiketEl) {
          dEtiket.textContent = etiketEl.textContent;
          dEtiket.className = etiketEl.className;
          dEtiket.hidden = false;
        } else if (kart.dataset.detayEtiket) {
          dEtiket.textContent = kart.dataset.detayEtiket;
          dEtiket.className = 'etiket lig';
          dEtiket.hidden = false;
        } else {
          dEtiket.hidden = true;
        }

        const baslikEl = $('h2, h3, strong', kart);
        const baslik = kart.dataset.detayBaslik || (baslikEl ? baslikEl.textContent : 'Detay');
        $('#d-baslik', detayModal).textContent = baslik;

        const paragraflar = $$('p:not(.bilgi)', kart).map(p => p.textContent.trim()).filter(Boolean);
        $('#d-ozet', detayModal).textContent = kart.dataset.detayMetin || paragraflar.join(' ');

        const bilgiEl = $('.bilgi', kart);
        const dBilgi = $('#d-bilgi', detayModal);
        const extra = kart.dataset.detayBilgi || (bilgiEl ? bilgiEl.textContent : '');
        if (extra) {
          dBilgi.textContent = extra;
          dBilgi.hidden = false;
        } else {
          dBilgi.hidden = true;
        }

        modalAc(detayModal, kart);
      };

      kart.onclick = ac;
      klavyeAktif(kart, ac);
    });

    detayModal.onclick = (e) => {
      if (e.target === detayModal || e.target.id === 'd-kapat') modalKapat(detayModal);
    };
  }

  $$('[data-gmail-k][data-gmail-d]').forEach(a => {
    const adres = `${a.dataset.gmailK}@${a.dataset.gmailD}`;
    const konu = encodeURIComponent(a.dataset.konu || 'Kara Kartal 1903');
    a.href = `https://mail.google.com/mail/?view=cm&to=${encodeURIComponent(adres)}&su=${konu}`;
    a.textContent = `📧 ${adres}`;
  });

  $$('[data-mailto-k][data-mailto-d]').forEach(a => {
    const adres = `${a.dataset.mailtoK}@${a.dataset.mailtoD}`;
    const konu = encodeURIComponent(a.dataset.konu || 'Kara Kartal 1903');
    a.href = `mailto:${adres}?subject=${konu}`;
  });

  const iletisimForm = $('#iletisimForm');
  if (iletisimForm) {
    iletisimForm.addEventListener('submit', async (e) => {
      e.preventDefault();
      const durum = $('#durum');
      const adEl = $('#i-ad');
      const epostaEl = $('#i-eposta');
      const mesajEl = $('#i-mesaj');
      const kaydetBtn = iletisimForm.querySelector('button[type="submit"]');
      if (!durum || !adEl || !epostaEl || !mesajEl || !kaydetBtn) {
        console.error('İletişim formu için gerekli alanlar bulunamadı.');
        return;
      }

      const goster = (metin, renk) => {
        durum.style.color = renk;
        durum.textContent = metin;
      };
      const veri = {
        ad_soyad: adEl.value.trim(),
        eposta: epostaEl.value.trim(),
        mesaj: mesajEl.value.trim()
      };
      if (!veri.ad_soyad || !veri.eposta || !veri.mesaj) {
        goster('Ad soyad, e-posta ve mesaj alanlarının tümünü doldurun.', 'var(--red)');
        return;
      }
      if (!epostaEl.checkValidity()) {
        goster('Geçerli bir e-posta adresi girin.', 'var(--red)');
        epostaEl.focus();
        return;
      }

      kaydetBtn.disabled = true;
      try {
        const response = await fetch('/api/iletisim', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify(veri)
        });
        const sonuc = await response.json();
        if (!response.ok) {
          goster(sonuc.hata || 'Mesaj kaydedilemedi. Lütfen tekrar deneyin.', 'var(--red)');
          return;
        }
        goster('✅ Mesajınız başarıyla kaydedildi! Teşekkür ederiz.', 'var(--green)');
        iletisimForm.reset();
      } catch (hata) {
        console.error('İletişim mesajı gönderilemedi:', hata);
        goster('Sunucuya ulaşılamadı. Lütfen bağlantınızı kontrol edip tekrar deneyin.', 'var(--red)');
      } finally {
        kaydetBtn.disabled = false;
      }
    });
  }

  const sahaEl = $('#futbolSahasi');
  if (sahaEl) {
    const OYUNCU_FOTO = {
      'A. Nübel': '/static/img/nubel.jpeg',
      'Doğan Alemdar': '/static/img/dogan.jpeg',
      'M. Murillo': '/static/img/murillo.jpeg',
      'E. Agbadou': '/static/img/agbadou.jpeg',
      'Emirhan Topçu': '/static/img/emirhan.jpeg',
      'Tiago Djaló': '/static/img/djalo.jpeg',
      'Rıdvan Yılmaz': '/static/img/ridvan.jpeg',
      'Taylan Bulut': '/static/img/taylan.jpeg',
      'Yasin Özcan': '/static/img/yasin.jpeg',
      'K. Ouattara': '/static/img/ouattara.jpeg',
      'W. Ndidi': '/static/img/ndidi.jpeg',
      'Salih Özcan': '/static/img/salih.jpeg',
      'Orkun Kökçü': '/static/img/orkun.jpeg',
      'J. Olaitan': '/static/img/olaitan.jpeg',
      'F. Miretti': '/static/img/miretti.jpeg',
      'Kartal Kayra': '/static/img/kartal.jpeg',
      'İlhan Fakılı': '/static/img/ilhan.jpeg',
      'V. Černý': '/static/img/cerny.jpeg',
      'L. Trossard': '/static/img/trossard.jpeg',
      'M. Rashica': '/static/img/rashica.jpeg',
      'Ernest Poku': '/static/img/poku.jpeg',
      'D. Vlahović': '/static/img/vlahovic.jpeg',
      'Oh Hyeon-gyu': '/static/img/oh.jpeg',
      'Semih Kılıçsoy': '/static/img/semih.jpeg',
      'M. Hekimoğlu': '/static/img/mustafa.jpeg'
    };

    const varsayilanAvatar = (no) => {
      const temizNo = String(no).replace(/[^\d]/g, '').slice(0, 2) || '10';
      const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
        <rect width="64" height="64" rx="32" fill="#09090b"/>
        <path d="M18 0h10v64H18zm18 0h10v64H36z" fill="#ffffff" opacity="0.22"/>
        <circle cx="32" cy="32" r="29" fill="none" stroke="#dc2626" stroke-width="4"/>
        <text x="32" y="39" font-family="Archivo, sans-serif" font-size="22" font-weight="900" fill="#ffffff" text-anchor="middle">${temizNo}</text>
      </svg>`;
      return 'data:image/svg+xml;utf8,' + encodeURIComponent(svg);
    };

    const fotoBul = (ad, no) => OYUNCU_FOTO[ad] || varsayilanAvatar(no);

    const DIZILISLER = {
      '4-2-3-1': [
        [{ no: 28, ad: 'D. Vlahović' }],
        [{ no: 19, ad: 'L. Trossard' }, { no: 10, ad: 'Orkun Kökçü' }, { no: 18, ad: 'V. Černý' }],
        [{ no: 4, ad: 'W. Ndidi' }, { no: 6, ad: 'Salih Özcan' }],
        [{ no: 33, ad: 'Rıdvan Yılmaz' }, { no: 53, ad: 'Emirhan Topçu' }, { no: 12, ad: 'E. Agbadou' }, { no: 62, ad: 'M. Murillo' }],
        [{ no: 1, ad: 'A. Nübel' }]
      ],
      '4-1-4-1': [
        [{ no: 28, ad: 'D. Vlahović' }],
        [{ no: 19, ad: 'L. Trossard' }, { no: 15, ad: 'J. Olaitan' }, { no: 6, ad: 'Salih Özcan' }, { no: 18, ad: 'V. Černý' }],
        [{ no: 4, ad: 'W. Ndidi' }],
        [{ no: 33, ad: 'Rıdvan Yılmaz' }, { no: 53, ad: 'Emirhan Topçu' }, { no: 12, ad: 'E. Agbadou' }, { no: 62, ad: 'M. Murillo' }],
        [{ no: 1, ad: 'A. Nübel' }]
      ],
      '4-3-3': [
        [{ no: 19, ad: 'L. Trossard' }, { no: 28, ad: 'D. Vlahović' }, { no: 18, ad: 'V. Černý' }],
        [{ no: 10, ad: 'Orkun Kökçü' }, { no: 4, ad: 'W. Ndidi' }, { no: 6, ad: 'Salih Özcan' }],
        [{ no: 33, ad: 'Rıdvan Yılmaz' }, { no: 53, ad: 'Emirhan Topçu' }, { no: 12, ad: 'E. Agbadou' }, { no: 62, ad: 'M. Murillo' }],
        [{ no: 1, ad: 'A. Nübel' }]
      ],
      '4-4-2': [
        [{ no: 28, ad: 'D. Vlahović' }, { no: 90, ad: 'Semih Kılıçsoy' }],
        [{ no: 19, ad: 'L. Trossard' }, { no: 10, ad: 'Orkun Kökçü' }, { no: 4, ad: 'W. Ndidi' }, { no: 7, ad: 'M. Rashica' }],
        [{ no: 33, ad: 'Rıdvan Yılmaz' }, { no: 35, ad: 'Tiago Djaló' }, { no: 12, ad: 'E. Agbadou' }, { no: 62, ad: 'M. Murillo' }],
        [{ no: 1, ad: 'A. Nübel' }]
      ]
    };

    const kadroGecerliMi = (k) => {
      if (!Array.isArray(k) || !k.length) return false;
      let toplam = 0;
      for (const hat of k) {
        if (!Array.isArray(hat) || !hat.length) return false;
        for (const oy of hat) {
          if (!oy || typeof oy !== 'object') return false;
          if (typeof oy.ad !== 'string' || !oy.ad.trim() || oy.ad.length > 16) return false;
          if (!Number.isInteger(oy.no) || oy.no < 1 || oy.no > 99) return false;
          toplam++;
        }
      }
      return toplam === 11;
    };

    const dizilisBul = (k) => {
      const imza = k.map(hat => hat.length).join('-');
      return Object.keys(DIZILISLER).find(ad => DIZILISLER[ad].map(hat => hat.length).join('-') === imza) || '4-2-3-1';
    };

    let kadro = JSON.parse(JSON.stringify(DIZILISLER['4-2-3-1']));
    const kayitli = depoOku('bjk_kadro_26_27', null);
    if (kadroGecerliMi(kayitli)) kadro = kayitli;

    let secili = kadro[1]?.[1] ? [1, 1] : [0, 0];
    const uyariEl = $('#kadroUyari');
    const uyariGoster = (metin) => { if (uyariEl) uyariEl.textContent = metin; };

    const dizilisKartlariniGuncelle = () => {
      const aktif = dizilisBul(kadro);
      $$('#dizilisKartlari [data-dizilis]').forEach(k => {
        k.classList.toggle('aktif-kart', k.dataset.dizilis === aktif);
      });
    };

    const HAVUZ = $$('#hazirOyuncuKartlari [data-oyuncu]').map(k => {
      const [no, ad] = k.dataset.oyuncu.split('|');
      return { no: +no, ad, kart: k };
    });

    HAVUZ.forEach(({ no, ad, kart }) => {
      if (!$('img', kart)) {
        const img = document.createElement('img');
        img.className = 'havuz-foto';
        img.width = 38;
        img.height = 38;
        img.src = fotoBul(ad, no);
        img.alt = ad;
        img.onerror = () => { img.onerror = null; img.src = varsayilanAvatar(no); };
        kart.prepend(img);
      }
    });

    const yedekEl = $('#yedekListesi');
    const yedekSayi = $('#yedekSayi');
    const adNormalize = (ad) => ad.toLocaleLowerCase('tr-TR').trim();
    const sahadaMi = (ad) => kadro.some(hat => hat.some(oy => adNormalize(oy.ad) === adNormalize(ad)));

    const oyuncuDugumuOlustur = (oy, ekstraSinif, seciliMi, title) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = `oyuncu-btn${ekstraSinif ? ' ' + ekstraSinif : ''}${seciliMi ? ' secili' : ''}`;
      if (title) btn.title = title;

      const kutu = document.createElement('div');
      kutu.className = 'oyuncu-avatar-kutu';

      const img = document.createElement('img');
      img.className = 'oyuncu-foto';
      img.width = 44;
      img.height = 44;
      img.src = fotoBul(oy.ad, oy.no);
      img.alt = oy.ad;
      img.onerror = () => { img.onerror = null; img.src = varsayilanAvatar(oy.no); };

      const noB = document.createElement('b');
      noB.textContent = `#${oy.no}`;

      const adSpan = document.createElement('span');
      adSpan.textContent = oy.ad;

      kutu.append(img, noB);
      btn.append(kutu, adSpan);
      return btn;
    };

    const sahaCiz = () => {
      sahaEl.textContent = '';
      kadro.forEach((hat, h) => {
        const hatDiv = document.createElement('div');
        hatDiv.className = 'saha-hat';
        hat.forEach((oy, o) => {
          const btn = oyuncuDugumuOlustur(oy, '', secili[0] === h && secili[1] === o, '');
          btn.dataset.h = String(h);
          btn.dataset.o = String(o);
          hatDiv.appendChild(btn);
        });
        sahaEl.appendChild(hatDiv);
      });

      const yedekler = HAVUZ.filter(p => !sahadaMi(p.ad));
      if (yedekEl) {
        yedekEl.textContent = '';
        if (!yedekler.length) {
          const bos = document.createElement('p');
          bos.className = 'oneri-bos';
          bos.textContent = 'Tüm kadro sahada.';
          yedekEl.appendChild(bos);
        } else {
          yedekler.forEach(p => {
            const btn = oyuncuDugumuOlustur(p, 'yedek-btn', false, 'Seçili oyuncuyla yer değiştir');
            btn.dataset.yedek = `${p.no}|${p.ad}`;
            yedekEl.appendChild(btn);
          });
        }
      }
      if (yedekSayi) yedekSayi.textContent = String(yedekler.length);

      const aktifAd = kadro[secili[0]][secili[1]].ad;
      HAVUZ.forEach(p => {
        p.kart.classList.toggle('aktif-kart', adNormalize(p.ad) === adNormalize(aktifAd));
        p.kart.classList.toggle('sahada-kart', sahadaMi(p.ad));
      });

      dizilisKartlariniGuncelle();
      depoYaz('bjk_kadro_26_27', kadro);
    };

    const formuDoldur = () => {
      const oy = kadro[secili[0]][secili[1]];
      $('#oyuncuAdInput').value = oy.ad;
      $('#oyuncuNoInput').value = oy.no;
    };

    const oyuncuYerlestir = (yeni) => {
      uyariGoster('');
      const eski = kadro[secili[0]][secili[1]];
      for (let h = 0; h < kadro.length; h++) {
        for (let o = 0; o < kadro[h].length; o++) {
          if (adNormalize(kadro[h][o].ad) === adNormalize(yeni.ad)) {
            kadro[h][o] = eski;
          }
        }
      }
      kadro[secili[0]][secili[1]] = yeni;
      formuDoldur();
      sahaCiz();
    };

    sahaCiz();
    formuDoldur();

    sahaEl.onclick = (e) => {
      const b = e.target.closest('.oyuncu-btn');
      if (!b) return;
      uyariGoster('');
      secili = [+b.dataset.h, +b.dataset.o];
      formuDoldur();
      sahaCiz();
    };

    if (yedekEl) {
      yedekEl.onclick = (e) => {
        const b = e.target.closest('[data-yedek]');
        if (!b) return;
        const [no, ad] = b.dataset.yedek.split('|');
        oyuncuYerlestir({ no: +no, ad });
      };
    }

    $$('#dizilisKartlari [data-dizilis]').forEach(kart => {
      const sec = () => {
        uyariGoster('');
        kadro = JSON.parse(JSON.stringify(DIZILISLER[kart.dataset.dizilis]));
        secili = [0, 0];
        formuDoldur();
        sahaCiz();
      };
      kart.onclick = sec;
      klavyeAktif(kart, sec);
    });

    HAVUZ.forEach(({ no, ad, kart }) => {
      const sec = () => oyuncuYerlestir({ no, ad });
      kart.onclick = sec;
      klavyeAktif(kart, sec);
    });

    $('#oyuncuGuncelleForm').onsubmit = (e) => {
      e.preventDefault();
      const yeniAd = $('#oyuncuAdInput').value.trim().slice(0, 16);
      const yeniNo = Number($('#oyuncuNoInput').value);

      if (!yeniAd) {
        uyariGoster('Oyuncu adı boş bırakılamaz.');
        return;
      }
      if (!Number.isInteger(yeniNo) || yeniNo < 1 || yeniNo > 99) {
        uyariGoster('Forma numarası 1 ile 99 arasında tam sayı olmalıdır.');
        return;
      }

      const cakisma = kadro.some((hat, h) =>
        hat.some((oy, o) => !(h === secili[0] && o === secili[1]) && adNormalize(oy.ad) === adNormalize(yeniAd))
      );
      if (cakisma) {
        uyariGoster(`"${yeniAd}" zaten sahada! Yer değiştirmek için yedeklerden veya kartlardan seçin.`);
        return;
      }

      uyariGoster('');
      kadro[secili[0]][secili[1]] = { ad: yeniAd, no: yeniNo };
      sahaCiz();
    };

    if ($('#kadroSifirla')) {
      $('#kadroSifirla').onclick = () => {
        uyariGoster('');
        kadro = JSON.parse(JSON.stringify(DIZILISLER['4-2-3-1']));
        secili = [1, 1];
        try { localStorage.removeItem('bjk_kadro_26_27'); } catch (e) {}
        formuDoldur();
        sahaCiz();
      };
    }
  }

  const hazirlikKartlari = $$('#hazirlikListesi .kontrol-kart');
  if (hazirlikKartlari.length) {
    hazirlikKartlari.forEach((kart, i) => {
      const cb = $('input', kart);
      try {
        const kayit = localStorage.getItem('bjk_hazirlik_' + i);
        if (kayit !== null) cb.checked = kayit === '1';
      } catch (e) {}
      kart.classList.toggle('tamam', cb.checked);

      cb.onchange = () => {
        kart.classList.toggle('tamam', cb.checked);
        try { localStorage.setItem('bjk_hazirlik_' + i, cb.checked ? '1' : '0'); } catch (e) {}
      };
    });
  }

  const quizKutu = $('#quiz');
  if (quizKutu) {
    const SORULAR = [
      ['Beşiktaş JK hangi yıl kurulmuştur?', ['1903', '1905', '1907'], 0],
      ['Beşiktaş hangi sezonu "Namağlup Şampiyon" tamamlamıştır?', ['1989–90', '1991–92', '2002–03'], 1],
      ['Kulübün efsanevi Onursal Başkanı kimdir?', ['Hakkı Yeten', 'Süleyman Seba', 'Şeref Bey'], 1],
      ['2026/27 sezonunda 10 numaralı formamızı giyen milli yıldızımız kimdir?', ['Orkun Kökçü', 'Salih Özcan', 'Rıdvan Yılmaz'], 0],
      ['2026/27 sezonunda 28 numaralı formayı giyen golcümüz kimdir?', ['Dušan Vlahović', 'Leandro Trossard', 'Václav Černý'], 0]
    ];
    let idx = 0;
    let puan = 0;

    const soruGoster = () => {
      quizKutu.textContent = '';
      const kart = document.createElement('div');
      kart.className = 'kart';

      if (idx >= SORULAR.length) {
        const etiket = document.createElement('span');
        etiket.className = 'etiket lig';
        etiket.textContent = 'Sonuç Kartı';

        const h3 = document.createElement('h3');
        h3.textContent = `Yarışma Bitti: ${SORULAR.length} soruda ${puan} doğru!`;

        const p = document.createElement('p');
        p.textContent = puan === SORULAR.length
          ? 'Muazzam! Gerçek bir Kara Kartalsın.'
          : 'Güzel deneme, tekrar oynayarak tam puan alabilirsin.';

        const tekrarBtn = document.createElement('button');
        tekrarBtn.className = 'btn kirmizi';
        tekrarBtn.type = 'button';
        tekrarBtn.textContent = 'Tekrar Oyna';
        tekrarBtn.onclick = () => { idx = 0; puan = 0; soruGoster(); };

        kart.append(etiket, h3, p, tekrarBtn);
        quizKutu.appendChild(kart);
        return;
      }

      const [soru, siklar, dogru] = SORULAR[idx];
      const etiket = document.createElement('span');
      etiket.className = 'etiket';
      etiket.textContent = `Soru ${idx + 1} / ${SORULAR.length}`;

      const h3 = document.createElement('h3');
      h3.textContent = soru;

      const secGrid = document.createElement('div');
      secGrid.className = 'sec-grid';

      const butonlar = siklar.map((s, j) => {
        const btn = document.createElement('button');
        btn.type = 'button';
        btn.className = 'kart sec';
        const sol = document.createElement('span');
        sol.textContent = s;
        const sag = document.createElement('span');
        sag.textContent = '→';
        btn.append(sol, sag);
        btn.onclick = () => {
          butonlar.forEach(b => { b.disabled = true; });
          butonlar[dogru].classList.add('d');
          if (j === dogru) puan++;
          else btn.classList.add('y');
          setTimeout(() => { idx++; soruGoster(); }, 950);
        };
        secGrid.appendChild(btn);
        return btn;
      });

      kart.append(etiket, h3, secGrid);
      quizKutu.appendChild(kart);
    };
    soruGoster();
  }

  const cv = $('#kcanvas');
  if (cv) {
    const ctx = cv.getContext('2d');
    window.kartCiz = () => {
      const ad = ($('#kad').value.trim() || 'ARDA AKYÜZ').toLocaleUpperCase('tr-TR').slice(0, 18);
      const hamNo = parseInt($('#kno').value, 10);
      const no = String(Number.isNaN(hamNo) ? 10 : Math.min(99, Math.max(1, hamNo)));
      const unvan = $('#kunvan').value || 'Kapalı Tribün Üyesi';

      ctx.fillStyle = '#09090b';
      ctx.fillRect(0, 0, 560, 320);

      ctx.fillStyle = '#dc2626';
      ctx.fillRect(0, 0, 14, 320);

      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 3;
      ctx.strokeRect(20, 16, 524, 288);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 20px Archivo, sans-serif';
      ctx.fillText('BEŞİKTAŞ TARAFTAR KARTI (2026/27)', 40, 55, 480);

      ctx.fillStyle = '#f59e0b';
      ctx.font = '22px sans-serif';
      ctx.fillText('★ ★ ★', 40, 88);

      ctx.fillStyle = '#ffffff';
      ctx.font = '900 32px Archivo, sans-serif';
      ctx.fillText(ad, 40, 195, 330);

      ctx.fillStyle = '#a1a1aa';
      ctx.font = '600 15px Inter, sans-serif';
      ctx.fillText(unvan, 40, 225, 330);

      ctx.fillStyle = '#dc2626';
      ctx.font = '900 110px Archivo, sans-serif';
      ctx.textAlign = 'right';
      ctx.fillText(no, 520, 220);
      ctx.textAlign = 'left';
    };

    ['#kad', '#kno'].forEach(id => {
      if ($(id)) $(id).oninput = window.kartCiz;
    });

    $$('#unvanKartlari [data-unvan]').forEach(kart => {
      const sec = () => {
        $('#kunvan').value = kart.dataset.unvan;
        $$('#unvanKartlari [data-unvan]').forEach(k => k.classList.toggle('aktif-kart', k === kart));
        window.kartCiz();
      };
      kart.onclick = sec;
      klavyeAktif(kart, sec);
    });

    window.kartCiz();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => window.kartCiz());
    }

    if ($('#kindir')) {
      $('#kindir').onclick = () => {
        const a = document.createElement('a');
        a.download = 'besiktas-taraftar-karti.png';
        a.href = cv.toDataURL('image/png');
        a.click();
      };
    }
  }
});

document.addEventListener('DOMContentLoaded', () => {
  const liste = document.getElementById('liste');
  const arama = document.getElementById('arama');
  const temizle = document.getElementById('temizle');
  const sayac = document.getElementById('sayac');
  const bosMesaj = document.getElementById('bosMesaj');
  const aramaForm = document.getElementById('aramaForm');

  if (liste && arama && temizle && sayac && bosMesaj && aramaForm) {
    const gorseller = {
      'Süleyman Seba': ['SüleymanSeba.jpeg', 'Onursal Başkan'],
      'Baba Hakkı': ['Hakkı.jpeg', 'Kaptan & Başkan'],
      'Şeref Bey': ['SerefBey.jpeg', 'Futbolun Kurucusu'],
      'Sergen Yalçın': ['Sergen.jpeg', 'Efsane 10 Numara'],
      'Gordon Milne': ['GordanMilne.jpeg', 'Namağlup Şampiyon TD'],
      'Tüpraş Stadyumu': ['tupraş.jpeg', 'Mekân & Mabed']
    };
    let kayitlar = [];
    let yuklendi = false;

    const normalize = (metin) => metin.trim().toLocaleLowerCase('tr-TR');

    const aramaSatir = arama.parentElement;
    aramaSatir.style.position = 'relative';
    const oneriKutu = document.createElement('div');
    oneriKutu.className = 'google-oneri-kutu';
    oneriKutu.id = 'aramaOneri';
    oneriKutu.setAttribute('role', 'listbox');
    oneriKutu.hidden = true;
    aramaSatir.appendChild(oneriKutu);

    const sayaciGuncelle = (gorunen) => {
      const deger = sayac.querySelector('strong');
      if (deger) deger.textContent = `${gorunen} / ${kayitlar.length}`;
    };

    const vurgula = (oge, orijinal, sorgu) => {
      if (!oge) return;
      const kucuk = orijinal.toLocaleLowerCase('tr-TR');
      const yer = sorgu ? kucuk.indexOf(sorgu) : -1;
      if (yer === -1 || kucuk.length !== orijinal.length) {
        oge.textContent = orijinal;
        return;
      }

      const onu = document.createTextNode(orijinal.slice(0, yer));
      const isaret = document.createElement('mark');
      isaret.textContent = orijinal.slice(yer, yer + sorgu.length);
      const sonu = document.createTextNode(orijinal.slice(yer + sorgu.length));
      oge.replaceChildren(onu, isaret, sonu);
    };

    const oneriGuncelle = (hamSorgu, sorgu, eslesenler) => {
      oneriKutu.textContent = '';
      if (!sorgu) {
        oneriKutu.hidden = true;
        return;
      }

      const ustBilgi = document.createElement('div');
      ustBilgi.className = 'oneri-ust-sayac';
      const sol = document.createElement('span');
      sol.append('🔎 Aranan: ');
      const sorguB = document.createElement('b');
      sorguB.textContent = `"${hamSorgu}"`;
      sol.appendChild(sorguB);

      const sag = document.createElement('span');
      const sagB = document.createElement('b');
      sagB.textContent = `${eslesenler.length} / ${kayitlar.length}`;
      sag.append(sagB, ' eşleşme');
      ustBilgi.append(sol, sag);
      oneriKutu.appendChild(ustBilgi);

      if (!eslesenler.length) {
        const bosOneri = document.createElement('div');
        bosOneri.className = 'oneri-bos';
        bosOneri.textContent = 'Eşleşen başlık bulunamadı.';
        oneriKutu.appendChild(bosOneri);
      } else {
        eslesenler.forEach((item) => {
          const satir = document.createElement('button');
          satir.type = 'button';
          satir.className = 'oneri-satir';
          satir.setAttribute('role', 'option');

          if (item.resim) {
            const img = document.createElement('img');
            img.src = item.resim;
            img.alt = '';
            img.width = 42;
            img.height = 42;
            satir.appendChild(img);
          }

          const metinAlan = document.createElement('div');
          metinAlan.className = 'oneri-metin';
          const baslik = document.createElement('strong');
          vurgula(baslik, item.metin, sorgu);
          const etiket = document.createElement('small');
          etiket.textContent = item.etiket;
          metinAlan.append(baslik, etiket);
          satir.appendChild(metinAlan);

          satir.addEventListener('click', () => {
            arama.value = item.metin;
            filtrele();
            oneriKutu.hidden = true;
            item.kart.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
          });
          oneriKutu.appendChild(satir);
        });
      }
      oneriKutu.hidden = false;
    };

    const filtrele = () => {
      const hamSorgu = arama.value.trim();
      const sorgu = normalize(hamSorgu);
      let gorunen = 0;
      const eslesenler = [];

      liste.querySelectorAll('.icerik-kart').forEach((kart) => {
        const baslik = kart.dataset.baslik || '';
        const eslesme = !sorgu || normalize(baslik).includes(sorgu);
        kart.hidden = !eslesme;
        if (eslesme) {
          gorunen++;
          const baslikEl = kart.querySelector('h2, h3');
          const etiketEl = kart.querySelector('.etiket');
          const imgEl = kart.querySelector('img');
          const item = {
            kart,
            baslikEl,
            metin: baslikEl ? baslikEl.textContent : baslik,
            etiket: etiketEl ? etiketEl.textContent : '',
            resim: imgEl ? imgEl.getAttribute('src') : ''
          };
          eslesenler.push(item);
          vurgula(item.baslikEl, item.metin, sorgu);
        }
      });

      sayaciGuncelle(gorunen);
      bosMesaj.hidden = gorunen !== 0 || !yuklendi;
      oneriGuncelle(hamSorgu, sorgu, eslesenler);
    };

    const kartMetniOlustur = (kayit) => {
      const metin = document.createDocumentFragment();
      const baslik = document.createElement('h2');
      baslik.textContent = kayit.baslik;

      const aciklama = document.createElement('p');
      aciklama.textContent = kayit.aciklama;

      const bilgi = document.createElement('p');
      bilgi.className = 'bilgi';
      const bilgiBasligi = document.createElement('strong');
      bilgiBasligi.textContent = 'Bilgi: ';
      bilgi.append(bilgiBasligi, kayit.bilgi || 'Ek bilgi bulunmuyor.');

      metin.append(baslik, aciklama, bilgi);
      return metin;
    };

    const kartOlustur = (kayit) => {
      const kart = document.createElement('article');
      kart.className = 'kart icerik-kart';
      kart.dataset.baslik = kayit.baslik;

      const gorselBilgisi = gorseller[kayit.baslik];
      const govde = document.createElement('div');
      govde.className = 'icerik-govde';

      if (gorselBilgisi) {
        const img = document.createElement('img');
        img.src = `/static/img/${gorselBilgisi[0]}`;
        img.width = 800;
        img.height = 600;
        img.loading = 'lazy';
        img.alt = gorselBilgisi[1];
        kart.appendChild(img);

        const etiket = document.createElement('span');
        etiket.className = 'etiket lig';
        etiket.textContent = gorselBilgisi[1];
        govde.appendChild(etiket);
      }

      govde.appendChild(kartMetniOlustur(kayit));
      kart.appendChild(govde);
      return kart;
    };

    const yukle = async () => {
      liste.setAttribute('aria-busy', 'true');
      try {
        const yanit = await fetch('/api/icerikler');
        if (!yanit.ok) {
          throw new Error(`İçerikler alınamadı (HTTP ${yanit.status}).`);
        }

        const veri = await yanit.json();
        if (!Array.isArray(veri) || veri.some((kayit) =>
          !kayit || typeof kayit.baslik !== 'string' ||
          typeof kayit.aciklama !== 'string'
        )) {
          throw new Error('İçerik yanıtı beklenen biçimde değil.');
        }

        kayitlar = veri;
        yuklendi = true;
        const kartlar = document.createDocumentFragment();
        kayitlar.forEach((kayit) => kartlar.appendChild(kartOlustur(kayit)));
        liste.replaceChildren(kartlar);
        filtrele();
      } catch (hata) {
        bosMesaj.textContent = 'İçerikler yüklenemedi. Lütfen daha sonra tekrar deneyin.';
        bosMesaj.hidden = false;
        sayaciGuncelle(0);
        console.error(hata);
      } finally {
        liste.setAttribute('aria-busy', 'false');
      }
    };

    arama.addEventListener('input', filtrele);
    arama.addEventListener('focus', () => {
      if (normalize(arama.value)) filtrele();
    });
    temizle.addEventListener('click', () => {
      arama.value = '';
      filtrele();
      oneriKutu.hidden = true;
      arama.focus();
    });
    arama.addEventListener('keydown', (olay) => {
      if (olay.key === 'Escape') {
        olay.preventDefault();
        if (arama.value) {
          arama.value = '';
          filtrele();
        } else {
          oneriKutu.hidden = true;
        }
      }
    });
    document.addEventListener('click', (olay) => {
      if (!aramaForm.contains(olay.target)) oneriKutu.hidden = true;
    });
    aramaForm.addEventListener('submit', (olay) => olay.preventDefault());

    const parametre = new URLSearchParams(window.location.search).get('ara');
    if (parametre) arama.value = parametre;
    yukle();
  }

  const ekleForm = document.getElementById('icerikEkleForm');
  if (ekleForm) {
    const baslik = document.getElementById('baslik');
    const aciklama = document.getElementById('aciklama');
    const bilgi = document.getElementById('bilgi');
    const mesaj = document.getElementById('ekleMesaj');
    const kaydetBtn = ekleForm.querySelector('button[type="submit"]');

    if (!baslik || !aciklama || !bilgi || !mesaj || !kaydetBtn) return;

    const mesajGoster = (metin, renk) => {
      mesaj.textContent = metin;
      mesaj.style.color = renk;
    };

    ekleForm.addEventListener('submit', async (olay) => {
      olay.preventDefault();
      const temizBaslik = baslik.value.trim();

      if (!temizBaslik) {
        baslik.setAttribute('aria-invalid', 'true');
        mesajGoster('Başlık alanı boş bırakılamaz.', 'var(--red)');
        baslik.focus();
        return;
      }

      baslik.removeAttribute('aria-invalid');
      kaydetBtn.disabled = true;
      mesajGoster('İçerik kaydediliyor…', 'var(--muted)');

      try {
        const yanit = await fetch('/api/icerikler', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({
            baslik: temizBaslik,
            aciklama: aciklama.value,
            bilgi: bilgi.value.trim() || null
          })
        });

        let sonuc;
        try {
          sonuc = await yanit.json();
        } catch {
          throw new Error('Sunucudan geçerli bir yanıt alınamadı.');
        }
        if (!yanit.ok) {
          throw new Error(sonuc.hata || 'İçerik kaydedilemedi.');
        }

        ekleForm.reset();
        mesajGoster('İçerik başarıyla kaydedildi.', 'var(--green)');
      } catch (hata) {
        console.error(hata);
        mesajGoster(`İçerik kaydedilemedi: ${hata.message}`, 'var(--red)');
      } finally {
        kaydetBtn.disabled = false;
      }
    });
  }
});