//Login
function showPopup(message){
  const popup = document.getElementById("popup");
  const messageText = document.getElementById("popup-message");

  if(!popup || !messageText) return;

  messageText.innerText = message;
  popup.style.display = "block";
}

function closePopup(){
  const popup = document.getElementById("popup");
  if(popup) popup.style.display = "none";
}

function login(){
  let email = document.getElementById("email").value;
  let password = document.getElementById("password").value;

  if(email == "" || password == ""){
    showPopup("Email dan Password tidak boleh kosong!");
    return;
  }

  let user = dataPengguna.find(u => u.email === email && u.password === password);

  if(user){
    showPopup("Login berhasil! Selamat datang, " + user.nama);

    localStorage.setItem("userLogin", JSON.stringify(user));

    setTimeout(() => {
      window.location.href = "dashboard.html";
    }, 2000);
  } else{
    showPopup("Login gagal! Email atau password salah.");
  }
}

//Lupa Password dan Register
function lupaPassword(){
  showPopup("Untuk Reset Password, Silahkan Hubungi Admin UT!");
}

function register(){
  showPopup("Silahkan Hubungi Admin UT!");
}


//Greeting
document.addEventListener("DOMContentLoaded", function(){

  const el = document.getElementById("greeting");
  if(!el) return;

  let user = localStorage.getItem("userLogin");
  user = user ? JSON.parse(user) : null;

  let jam = new Date().getHours();
  let text = "Selamat Datang";

  if(jam < 12) text = "Selamat Pagi";
  else if(jam < 18) text = "Selamat Siang";
  else text = "Selamat Malam";

  if(user && user.nama){
    text += ", " + user.nama;
  }

  el.textContent = text;
});


//Tracking
function goBack(){
  window.location.href = "dashboard.html";
}

function cariDO(){
  let input = document.getElementById("do");
  let hasil = document.getElementById("hasil");

  if(!input || !hasil) return;

  let no = input.value;
  let data = dataTracking[no];

  if(data){

  //Simpan Histori
    let histori = JSON.parse(localStorage.getItem("historiDO")) || [];

    let dataHistori = {
      nomor: data.nomorDO,
      nama: data.nama,
      waktu: new Date().toLocaleString()
    };

    histori.push(dataHistori);
    localStorage.setItem("historiDO", JSON.stringify(histori));

  //Timeline Tracking
    let timeline = data.perjalanan.map(item => `
      <div class="timeline-item">
        <div class="dot"></div>
        <div class="content">
          <p class="waktu">${item.waktu}</p>
          <p>${item.keterangan}</p>
        </div>
      </div>
    `).join("");

    hasil.innerHTML = `
      <div class="card-trck">
        <h3>${data.nama}</h3>
        <p>${data.nomorDO}</p>
      </div>
      <div class = "hasil-trck">
      <h4>Perjalanan Paket</h4>
      <div class="timeline">
        ${timeline}
      </div>
      </div>
    `;
  } else {
    hasil.innerHTML = "<p style='color:red;'>Data tidak ditemukan</p>";
  }
}


//Histori
function tampilHistori() {
  let histori = JSON.parse(localStorage.getItem("historiDO")) || [];
  let container = document.getElementById("listHistori");

  if(!container) return;

  container.innerHTML = "";

  if(histori.length === 0){
    container.innerHTML = `
      <div class="empty-state">
        <p>Belum ada histori pencarian</p>
      </div>
    `;
    return;
  }

  histori.forEach(item => {
    container.innerHTML += `
      <div class="card-histori">
        <p><b>Nama:</b> ${item.nama}</p>
        <p><b>DO:</b> ${item.nomor}</p>
        <p><b>Waktu:</b> ${item.waktu}</p>
      </div>
    `;
  });
}

tampilHistori();

function hapusHistori(){
  localStorage.removeItem("historiDO");
  tampilHistori();
}


//STOK
const container = document.getElementById("cardContainer");
const totalDataEl = document.getElementById("totalData");
const totalStokEl = document.getElementById("totalStok");

if(container && totalDataEl && totalStokEl){

  let totalStok = 0;

  totalDataEl.innerText = dataBahanAjar.length;

  dataBahanAjar.forEach(item => {
    totalStok += item.stok;

    container.innerHTML += `
      <div class="card">
        <img src="${item.cover}" class="cover">
        <h3>${item.namaBarang}</h3>
        <p><b>Kode:</b> ${item.kodeBarang}</p>
        <p><b>Lokasi:</b> ${item.kodeLokasi}</p>
        <p><b>Edisi:</b> ${item.edisi}</p>
        <p><b>Stok:</b> <span class="badge">${item.stok}</span></p>
      </div>
    `;
  });

  totalStokEl.innerText = totalStok;
}


// Tambah Data
function tambahData(){
  let nama = document.getElementById("namaBarang");
  let stok = document.getElementById("stokBarang");
  let tbody = document.querySelector("#tabel tbody");

  if(!nama || !stok || !tbody) return;

  tbody.innerHTML += `
    <tr>
      <td>-</td>
      <td>${nama.value}</td>
      <td>${stok.value}</td>
    </tr>
  `;
}