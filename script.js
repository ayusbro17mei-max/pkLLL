
const form = document.getElementById("formNilai");
const hasil = document.getElementById("hasil");

form.addEventListener("submit", function(event) {
    event.preventDefault();

    const nama = document.getElementById("nama").value;
    const nilai = Number(document.getElementById("nilai").value);

    let grade;
    let status;

    if (nilai >= 90) {
        grade = "A";
    } else if (nilai >= 80) {
        grade = "B";
    } else if (nilai >= 75) {
        grade = "C";
    } else {
        grade = "D";
    }

    status = nilai >= 75 ? "Lulus" : "Tidak Lulus";

    hasil.style.display = "block";

    hasil.innerHTML = `
        <h2>Hasil Penilaian</h2>
        <p>Nama: ${nama}</p>
        <p>Nilai: ${nilai}</p>
        <p>Grade: ${grade}</p>
        <p>Status: <strong>${status}</strong></p>
    `;
});
