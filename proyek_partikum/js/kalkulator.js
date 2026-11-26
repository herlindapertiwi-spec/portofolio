function hitungRataRata(tugas, uts, uas) {
  return (tugas + uts + uas) / 3;
}

function predikat(rataRata) {
  if (rataRata >= 85) {
    return "A";
  } else if (rataRata >= 75) {
    return "B";
  } else if (rataRata >= 65) {
    return "C";
  } else if (rataRata >= 50) {
    return "D";
  } else {
    return "E";
  }
}

const inputTugas = document.querySelector("#tugas");
const inputUts = document.querySelector("#uts");
const inputUas = document.querySelector("#uas");
const tombolHitung = document.querySelector("#tombol-hitung");
const hasil = document.querySelector("#hasil");

tombolHitung.addEventListener("click", () => {
  const tugas = Number(inputTugas.value);
  const uts = Number(inputUts.value);
  const uas = Number(inputUas.value);

  if (
    inputTugas.value === "" ||
    inputUts.value === "" ||
    inputUas.value === "" ||
    Number.isNaN(tugas) ||
    Number.isNaN(uts) ||
    Number.isNaN(uas)
  ) {
    hasil.textContent = "Harap isi ketiga nilai terlebih dahulu.";
    return;
  }

  const rata = hitungRataRata(tugas, uts, uas);
  const huruf = predikat(rata);
  const rataTampil = Number.isInteger(rata) ? rata : Number(rata.toFixed(1));

  hasil.textContent = `Rata-rata ${rataTampil}, predikat ${huruf}`;
});