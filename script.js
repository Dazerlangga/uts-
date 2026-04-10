// VALIDASI FORM
document.getElementById("formDaftar").addEventListener("submit", function(e) {
    e.preventDefault();

    let valid = true;

    let nama = document.getElementById("nama").value;
    let email = document.getElementById("email").value;
    let telepon = document.getElementById("telepon").value;
    let event = document.getElementById("event").value;
    let jk = document.querySelector('input[name="jk"]:checked');

    // RESET ERROR
    document.querySelectorAll(".error").forEach(el => el.innerText = "");

    if (nama === "") {
        document.getElementById("errNama").innerText = "Nama wajib diisi";
        valid = false;
    }

    if (!email.includes("@")) {
        document.getElementById("errEmail").innerText = "Email tidak valid";
        valid = false;
    }

    if (telepon <= 0) {
        document.getElementById("errTelepon").innerText = "Nomor harus positif";
        valid = false;
    }

    if (event === "") {
        document.getElementById("errEvent").innerText = "Pilih event";
        valid = false;
    }

    if (!jk) {
        document.getElementById("errJK").innerText = "Pilih jenis kelamin";
        valid = false;
    }

    if (valid) {
        alert("Pendaftaran berhasil!");
    }
});

// DATA ARRAY
let items = [
    { nama: "Wedding Package" },
    { nama: "Music Festival" },
    { nama: "Business Seminar" },
    { nama: "Birthday Party" }
];

function renderList() {
    let list = document.getElementById("list");
    list.innerHTML = "";

    items.forEach((item, index) => {
        let div = document.createElement("div");
        div.className = "list-item";
        div.innerHTML = `
            ${item.nama}
            <button onclick="hapusItem(${index})">Hapus</button>
        `;
        list.appendChild(div);
    });
}

function tambahItem() {
    let input = document.getElementById("newItem").value;
    if (input !== "") {
        items.push({ nama: input });
        renderList();
        document.getElementById("newItem").value = "";
    }
}

function hapusItem(index) {
    items.splice(index, 1);
    renderList();
}

// LOAD AWAL
renderList();function pesan(layanan) {
    alert("Anda memilih layanan: " + layanan);
}