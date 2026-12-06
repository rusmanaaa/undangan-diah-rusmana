
/* ========================================
   1. DATA UNDANGAN
   Ubah data di bagian ini sesuai kebutuhan.
======================================== */

const CONFIG = {
  namaWanita: "Diah",
  namaPria: "Rusmana",

  // Tanggal acara dalam format ISO 8601.
  // WIB menggunakan zona waktu +07:00.
  tanggalAcara: "2026-12-12T08:00:00+07:00",

  tanggalTampil: "Sabtu, 12 Desember 2026",

  namaOrangTuaWanita: "Putri dari Bapak Arifin dan Ibu Lina",
  namaOrangTuaPria: "Putra dari Bapak Endang Suharto dan Ibu Istiqomah",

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
  const namaPasangan =
    `${CONFIG.namaWanita} & ${CONFIG.namaPria}`;

  // Nama dan tanggal pada sampul.
  setText("coverNames", namaPasangan);
  setText("coverDate", CONFIG.tanggalTampil);

  // Nama dan tanggal pada bagian pembuka.
  const mainNames = document.getElementById("mainNames");

  if (mainNames) {
    mainNames.replaceChildren();

    mainNames.append(
      document.createTextNode(CONFIG.namaWanita + " ")
    );

    const ampersand = document.createElement("span");
    ampersand.textContent = "&";

    mainNames.append(
      ampersand,
      document.createTextNode(" " + CONFIG.namaPria)
    );
  }

  setText("mainDate", CONFIG.tanggalTampil);

  // Informasi kedua mempelai.
  setText("brideName", CONFIG.namaWanita);
  setText("groomName", CONFIG.namaPria);

  setText("brideParents", CONFIG.namaOrangTuaWanita);
  setText("groomParents", CONFIG.namaOrangTuaPria);

  // Informasi akad nikah.
  setText("akadDate", CONFIG.akad.tanggal);
  setText("akadTime", CONFIG.akad.waktu);
  setText("akadLocation", CONFIG.akad.lokasi);
  setLink("akadMap", CONFIG.akad.maps);

  // Informasi resepsi.
  setText("receptionDate", CONFIG.resepsi.tanggal);
  setText("receptionTime", CONFIG.resepsi.waktu);
  setText("receptionLocation", CONFIG.resepsi.lokasi);
  setLink("receptionMap", CONFIG.resepsi.maps);

  // Informasi amplop digital.
  setText("bankName", CONFIG.bank);
  setText("accountNumber", CONFIG.nomorRekening);
  setText("accountOwner", CONFIG.pemilikRekening);

  // Nama pada bagian penutup.
  setText("footerNames", namaPasangan);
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

  openButton.addEventListener("click", async function () {
    cover.classList.add("hidden");
    invitation.classList.remove("hidden");

    window.scrollTo({
      top: 0,
      behavior: "smooth"
    });

    // Mencoba memutar musik setelah tombol diklik.
    // Musik tetap bisa diputar melalui tombol musik jika
    // browser menolak pemutaran otomatis.
    putarMusik();
  });
}


/* ========================================
   6. MUSIK LATAR
======================================== */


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
   9. MENJALANKAN SEMUA FITUR
======================================== */

document.addEventListener("DOMContentLoaded", function () {
  tampilkanDataUndangan();
  tampilkanNamaTamu();
  aturTombolBukaUndangan();
  mulaiHitungMundur();
});
