
/* ========================================
   1. DATA UNDANGAN
   Ubah nama setiap bagian secara terpisah.
======================================== */

const CONFIG = {
  // NAMA PADA COVER
  namaCoverWanita: "Diah",
  namaCoverPria: "Rusmana",

  // NAMA PADA PEMBUKA ISI UNDANGAN
  namaPembukaWanita: "Diah Choiriah",
  namaPembukaPria: "Rusmana",

  // NAMA PADA BAGIAN KEDUA MEMPELAI
  namaWanita: "Diah Choiriah",
  namaPria: "Rusmana",

  // NAMA PADA BAGIAN PENUTUP
  namaPenutupWanita: "Diah",
  namaPenutupPria: "Rusmana",

  // Tanggal acara dalam format ISO 8601 (WIB).
  tanggalAcara: "2026-12-12T08:00:00+07:00",
  tanggalTampil: "Sabtu, 12 Desember 2026",

  namaOrangTuaWanita:
    "Putri dari Bapak Arifin dan Ibu Lina",

  namaOrangTuaPria:
    "Putra dari Bapak Endang Suharto dan Ibu Istiqomah",

  akad: {
    tanggal: "Sabtu, 12 Desember 2026",
    waktu: "10.00 WIB – 12.00 WIB",
    lokasi: "Kp. Pitara, Jl. Wadas Raya RT. 005 RW. 015 NO. 08",
    maps: "https://maps.app.goo.gl/N2EBoZL5k3Hk6qSK9"
  },

  resepsi: {
    tanggal: "Sabtu, 12 Desember 2026",
    waktu: "12.00 WIB–selesai",
    lokasi: "Kp. Pitara, Jl. Wadas Raya RT. 005 RW. 015 NO. 08",
    maps: "https://maps.app.goo.gl/N2EBoZL5k3Hk6qSK9"
  },

  bank: "Bank BTN",
  nomorRekening: "5501580004232",
  pemilikRekening: "RUSMANA"
};


/* ========================================
   2. FUNGSI PEMBANTU
======================================== */

function setText(id, value) {
  const element = document.getElementById(id);

  if (element && value !== undefined && value !== null) {
    element.textContent = value;
  }
}

function setLink(id, url) {
  const element = document.getElementById(id);

  if (element && url) {
    element.href = url;
  }
}


/* ========================================
   3. MENAMPILKAN DATA UNDANGAN
======================================== */

function tampilkanDataUndangan() {

  // NAMA PADA COVER
  setText(
    "coverNames",
    `${CONFIG.namaCoverWanita} & ${CONFIG.namaCoverPria}`
  );

  setText("coverDate", CONFIG.tanggalTampil);


  // NAMA PADA PEMBUKA ISI UNDANGAN
  const mainNames = document.getElementById("mainNames");

  if (mainNames) {
    mainNames.replaceChildren();

    mainNames.append(
      document.createTextNode(CONFIG.namaPembukaWanita + " ")
    );

    const ampersand = document.createElement("span");
    ampersand.textContent = "&";

    mainNames.append(
      ampersand,
      document.createTextNode(" " + CONFIG.namaPembukaPria)
    );
  }

  setText("mainDate", CONFIG.tanggalTampil);


  // NAMA PADA BAGIAN KEDUA MEMPELAI
  setText("brideName", CONFIG.namaWanita);
  setText("groomName", CONFIG.namaPria);

  setText("brideParents", CONFIG.namaOrangTuaWanita);
  setText("groomParents", CONFIG.namaOrangTuaPria);


  // INFORMASI AKAD NIKAH
  setText("akadDate", CONFIG.akad.tanggal);
  setText("akadTime", CONFIG.akad.waktu);
  setText("akadLocation", CONFIG.akad.lokasi);
  setLink("akadMap", CONFIG.akad.maps);


  // INFORMASI RESEPSI
  setText("receptionDate", CONFIG.resepsi.tanggal);
  setText("receptionTime", CONFIG.resepsi.waktu);
  setText("receptionLocation", CONFIG.resepsi.lokasi);
  setLink("receptionMap", CONFIG.resepsi.maps);


  // INFORMASI AMPLOP DIGITAL
  setText("bankName", CONFIG.bank);
  setText("accountNumber", CONFIG.nomorRekening);
  setText("accountOwner", CONFIG.pemilikRekening);


  // NAMA PADA BAGIAN PENUTUP
  setText(
    "footerNames",
    `${CONFIG.namaPenutupWanita} & ${CONFIG.namaPenutupPria}`
  );
}


/* ========================================
   4. NAMA TAMU DARI TAUTAN
   Contoh:
   index.html?to=Bapak%20Budi
======================================== */

function tampilkanNamaTamu() {
  const params = new URLSearchParams(window.location.search);
  const namaTamu = params.get("to");

  const guestName = document.getElementById("guestName");

  if (guestName && namaTamu && namaTamu.trim() !== "") {
    guestName.textContent = namaTamu.trim();
  }
}


/* ========================================
   5. TOMBOL BUKA UNDANGAN
======================================== */


function aturTombolBukaUndangan() {
  const openButton = document.getElementById("openInvitation");
  const cover = document.getElementById("cover");
  const invitation = document.getElementById("invitation");

  if (!openButton || !cover || !invitation) {
    return;
  }

  openButton.addEventListener("click", function () {
    // Cegah tombol diproses berulang kali
    if (openButton.disabled) {
      return;
    }

    openButton.disabled = true;

    // Mulai animasi penutupan sampul
    cover.classList.remove("hidden");
    cover.classList.add("cover-closing");

    // Tampilkan halaman utama di balik sampul
    invitation.classList.remove("hidden");
    invitation.classList.add("invitation-opening");

    // Mulai musik setelah interaksi pengguna
    putarMusik();

    // Tunggu animasi sampul selesai
    setTimeout(() => {
      cover.classList.add("hidden");
      cover.classList.remove("cover-closing");

      // Bersihkan kelas animasi pembukaan
      invitation.classList.remove("invitation-opening");

      // Aktifkan animasi saat halaman digeser
      aktifkanScrollReveal();

      // Kembalikan posisi scroll ke atas
      window.scrollTo({
        top: 0,
        behavior: "auto"
      });

      openButton.disabled = false;
    }, 900);
  });
}


/* ========================================
   6. MUSIK LATAR
======================================== */

const bgMusic = document.getElementById("bg-music");
const musicButton = document.getElementById("musicButton");
const musicLabel = document.getElementById("musicLabel");

async function putarMusik() {
  if (!bgMusic) return;

  try {
    await bgMusic.play();
    perbaruiTampilanMusik(true);
  } catch (error) {
    perbaruiTampilanMusik(false);
    console.warn("Musik belum dapat diputar:", error);
  }
}

function jedaMusik() {
  if (!bgMusic) return;

  bgMusic.pause();
  perbaruiTampilanMusik(false);
}

function perbaruiTampilanMusik(sedangDiputar) {
  if (musicLabel) {
    musicLabel.textContent = sedangDiputar
      ? "Jeda Musik"
      : "Putar Musik";
  }

  if (musicButton) {
    musicButton.setAttribute(
      "aria-pressed",
      String(sedangDiputar)
    );

    musicButton.setAttribute(
      "aria-label",
      sedangDiputar ? "Jeda musik" : "Putar musik"
    );
  }
}

if (musicButton && bgMusic) {
  musicButton.addEventListener("click", function () {
    if (bgMusic.paused) {
      putarMusik();
    } else {
      jedaMusik();
    }
  });

  bgMusic.addEventListener("play", function () {
    perbaruiTampilanMusik(true);
  });

  bgMusic.addEventListener("pause", function () {
    perbaruiTampilanMusik(false);
  });
}


/* ========================================
   7. HITUNG MUNDUR PERNIKAHAN
======================================== */

let countdownInterval = null;

function perbaruiHitungMundur() {
  const targetDate = new Date(CONFIG.tanggalAcara).getTime();
  const sekarang = Date.now();
  const selisih = targetDate - sekarang;

  if (selisih <= 0) {
    setText("days", "00");
    setText("hours", "00");
    setText("minutes", "00");
    setText("seconds", "00");

    if (countdownInterval !== null) {
      clearInterval(countdownInterval);
      countdownInterval = null;
    }

    return;
  }

  const hari = Math.floor(
    selisih / (1000 * 60 * 60 * 24)
  );

  const jam = Math.floor(
    (selisih / (1000 * 60 * 60)) % 24
  );

  const menit = Math.floor(
    (selisih / (1000 * 60)) % 60
  );

  const detik = Math.floor(
    (selisih / 1000) % 60
  );

  setText("days", String(hari).padStart(2, "0"));
  setText("hours", String(jam).padStart(2, "0"));
  setText("minutes", String(menit).padStart(2, "0"));
  setText("seconds", String(detik).padStart(2, "0"));
}

function mulaiHitungMundur() {
  perbaruiHitungMundur();

  if (countdownInterval === null) {
    countdownInterval = setInterval(
      perbaruiHitungMundur,
      1000
    );
  }
}


/* ========================================
   8. SALIN NOMOR REKENING
======================================== */

const copyButton = document.getElementById("copyAccount");
const copyMessage = document.getElementById("copyMessage");

async function salinNomorRekening() {
  const nomor = CONFIG.nomorRekening;

  if (!nomor || nomor.trim() === "") {
    if (copyMessage) {
      copyMessage.textContent = "Nomor rekening belum diisi.";
    }

    return;
  }

  try {
    await navigator.clipboard.writeText(nomor);

    if (copyMessage) {
      copyMessage.textContent = "Nomor rekening berhasil disalin.";
    }
  } catch (error) {
    // Cadangan untuk browser yang tidak mendukung Clipboard API.
    const textArea = document.createElement("textarea");

    textArea.value = nomor;
    textArea.setAttribute("readonly", "");
    textArea.style.position = "fixed";
    textArea.style.opacity = "0";

    document.body.appendChild(textArea);
    textArea.select();

    let berhasil = false;

    try {
      berhasil = document.execCommand("copy");
    } catch (copyError) {
      berhasil = false;
    }

    textArea.remove();

    if (copyMessage) {
      copyMessage.textContent = berhasil
        ? "Nomor rekening berhasil disalin."
        : "Gagal menyalin. Silakan salin nomor rekening secara manual.";
    }
  }
}

if (copyButton) {
  copyButton.addEventListener("click", salinNomorRekening);
}


/* ========================================
   9. ANIMASI SCROLL REVEAL BERULANG
======================================== */


function aktifkanScrollReveal() {
  const elemenAnimasi = document.querySelectorAll(
    "#invitation .section, " +
    "#invitation .hero, " +
    "#invitation .couple, " +
    "#invitation .countdown-section, " +
    "#invitation .events, " +
    "#invitation .gallery-section, " +
    "#invitation .gift-section, " +
    "#invitation .footer, " +
    "#invitation .couple-container .person, " +
    "#invitation .countdown > div, " +
    "#invitation .event-card, " +
    "#invitation .gallery img, " +
    "#invitation .gift-card"
  );

  if (!("IntersectionObserver" in window)) {
    elemenAnimasi.forEach((elemen) => {
      elemen.classList.add("is-visible");
    });
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
        } else {
          entry.target.classList.remove("is-visible");
        }
      });
    },
    {
      threshold: 0.05,
      rootMargin: "0px 0px -20px 0px"
    }
  );

  elemenAnimasi.forEach((elemen) => {
    elemen.classList.add("reveal-on-scroll");
    observer.observe(elemen);
  });
}


/* ========================================
   10
======================================== */

document.addEventListener("DOMContentLoaded", function () {
  tampilkanDataUndangan();
  tampilkanNamaTamu();
  aturTombolBukaUndangan();
  mulaiHitungMundur();
});
