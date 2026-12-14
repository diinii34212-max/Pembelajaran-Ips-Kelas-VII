/* JelajahIPS - script.js : data materi + logika semua wireframe */
/* ================= DATA ================= */
const MAPEL = {
  Geografi:{ic:"🌍",bg:"#d6efe9",g:"linear-gradient(135deg,#7bd8c3,#3a9bdc)"},
  Sejarah:{ic:"🏛️",bg:"#fbe4ea",g:"linear-gradient(135deg,#f5b7a0,#c27a5a)"},
  Ekonomi:{ic:"💰",bg:"#dff0f3",g:"linear-gradient(135deg,#ffd86b,#4fb286)"},
  Sosiologi:{ic:"👥",bg:"#ebe1f2",g:"linear-gradient(135deg,#c3a6e8,#6f86d6)"}
};
const MAPEL_DESC = {
  Geografi:"Mempelajari bumi, peta, iklim, dan hubungan manusia dengan lingkungannya.",
  Sejarah:"Mempelajari peristiwa masa lalu, peninggalan sejarah, dan perkembangan peradaban.",
  Ekonomi:"Mempelajari kegiatan produksi, distribusi, konsumsi, dan pemenuhan kebutuhan.",
  Sosiologi:"Mempelajari interaksi, kelompok, budaya, dan perubahan dalam masyarakat."
};
/* format kuis: [pertanyaan,[A,B,C,D],indeksJawabanBenar] */
const MATERI = [
{id:"indonesia",judul:"Letak dan Kondisi Geografis Indonesia",mapel:"Geografi",kelas:"VII",ic:"🗺️",
 sub:["Letak astronomis","Letak geografis","Batas wilayah"],
 isi:["Letak astronomis Indonesia berada di sekitar 6°LU – 11°LS dan 95°BT – 141°BT. Letak ini membuat Indonesia beriklim tropis.",
      "Letak geografis Indonesia berada di antara dua benua (Asia dan Australia) dan dua samudra (Hindia dan Pasifik).",
      "Batas wilayah: utara – Malaysia, Singapura, Filipina; selatan – Australia dan Timor Leste; barat – Samudra Hindia; timur – Papua Nugini."],
 ringkasan:["Berada di antara dua benua dan dua samudra.","Menjadi jalur perdagangan dan pelayaran internasional.","Mengalami dua musim, yaitu musim hujan dan kemarau.","Mendukung kegiatan pertanian, perikanan, perdagangan, dan pelayaran.","Adanya keberagaman suku, bahasa, adat istiadat, dan budaya."],
 quiz:[
 ["Indonesia terletak di antara dua benua, yaitu ...",["Asia dan Australia","Asia dan Eropa","Afrika dan Amerika","Eropa dan Australia"],0],
 ["Indonesia terletak di antara dua samudra, yaitu ...",["Atlantik dan Pasifik","Hindia dan Pasifik","Hindia dan Atlantik","Arktik dan Pasifik"],1],
 ["Letak astronomis Indonesia adalah ...",["6°LU – 11°LS","20°LU – 30°LS","0° – 90°LU","10°LU – 40°LS"],0],
 ["Indonesia memiliki iklim ...",["Kutub","Subtropis","Tropis","Gurun"],2],
 ["Dua musim di Indonesia adalah ...",["Semi dan gugur","Hujan dan kemarau","Panas dan dingin","Salju dan panas"],1],
 ["Negara yang berbatasan darat dengan Indonesia di Pulau Kalimantan adalah ...",["Filipina","Singapura","Malaysia","Brunei saja"],2],
 ["Negara di sebelah selatan Indonesia adalah ...",["Australia","India","Jepang","Thailand"],0],
 ["Letak strategis Indonesia menguntungkan di bidang ...",["Hanya pertanian","Perdagangan dan pelayaran","Hanya pariwisata","Tidak ada"],1],
 ["Garis bujur yang melewati Indonesia berkisar ...",["95°BT – 141°BT","10°BB – 50°BB","60°BT – 90°BT","0° – 30°BT"],0],
 ["Keberagaman suku dan budaya di Indonesia dipengaruhi oleh ...",["Letak dan kondisi kepulauan","Jumlah gunung","Warna bendera","Jumlah sungai"],0]]},
{id:"peta",judul:"Geografi dan Peta Dunia",mapel:"Geografi",kelas:"VII",ic:"🌐",
 sub:["Pengertian geografi","Bumi dan benua","Peta dan globe"],
 isi:["Geografi adalah ilmu yang mempelajari permukaan bumi, penduduk, dan hubungan keduanya.",
      "Bumi memiliki 7 benua: Asia, Afrika, Amerika Utara, Amerika Selatan, Antartika, Eropa, dan Australia, serta 5 samudra.",
      "Peta adalah gambaran permukaan bumi pada bidang datar dengan skala. Globe adalah model bumi berbentuk bola."],
 ringkasan:["Geografi mempelajari muka bumi dan manusia.","Terdapat 7 benua dan 5 samudra.","Peta memiliki judul, legenda, skala, dan arah mata angin."],
 quiz:[["Model bumi berbentuk bola disebut ...",["Peta","Atlas","Globe","Denah"],2],["Jumlah benua di dunia adalah ...",["5","6","7","8"],2],["Komponen peta yang menunjukkan perbandingan jarak adalah ...",["Legenda","Skala","Judul","Inset"],1]]},
{id:"tatasurya",judul:"Tata Surya dan Planet",mapel:"Geografi",kelas:"VII",ic:"🪐",
 sub:["Matahari sebagai pusat","Planet-planet","Rotasi dan revolusi"],
 isi:["Matahari adalah pusat tata surya dan sumber energi bagi seluruh planet.",
      "Urutan planet dari Matahari: Merkurius, Venus, Bumi, Mars, Jupiter, Saturnus, Uranus, Neptunus.",
      "Rotasi bumi (±24 jam) menyebabkan siang dan malam; revolusi bumi (±365 hari) menyebabkan pergantian musim dan perbedaan lama siang."],
 ringkasan:["Matahari adalah pusat tata surya.","Ada 8 planet.","Rotasi → siang-malam, revolusi → pergantian musim."],
 quiz:[["Planet terdekat dengan Matahari adalah ...",["Venus","Merkurius","Mars","Bumi"],1],["Rotasi bumi menyebabkan ...",["Pergantian musim","Siang dan malam","Gerhana","Pasang surut"],1],["Planet ketiga dari Matahari adalah ...",["Mars","Venus","Bumi","Jupiter"],2]]},
{id:"prosesalam",judul:"Proses Alam dan Bentang Alam Bumi",mapel:"Geografi",kelas:"VII",ic:"🌋",
 sub:["Tenaga endogen","Tenaga eksogen","Bentang alam"],
 isi:["Tenaga endogen berasal dari dalam bumi: tektonisme, vulkanisme, dan gempa bumi.",
      "Tenaga eksogen berasal dari luar bumi: pelapukan, erosi, sedimentasi oleh air, angin, dan es.",
      "Bentang alam hasil proses alam antara lain gunung, lembah, dataran, pantai, dan pegunungan."],
 ringkasan:["Endogen: dari dalam bumi.","Eksogen: dari luar bumi.","Hasilnya berupa beragam bentang alam."],
 quiz:[["Vulkanisme termasuk tenaga ...",["Eksogen","Endogen","Sosial","Buatan"],1],["Pengikisan tanah oleh air disebut ...",["Erosi","Sedimentasi","Tektonisme","Abrasi"],0],["Pelapukan termasuk tenaga ...",["Endogen","Eksogen","Kosmik","Magnetik"],1]]},
{id:"atmosfer",judul:"Lapisan Atmosfer Bumi",mapel:"Geografi",kelas:"VII",ic:"☁️",
 sub:["Troposfer","Stratosfer dan Mesosfer","Termosfer"],
 isi:["Troposfer (0–12 km) adalah tempat terjadinya cuaca dan awan.",
      "Stratosfer (12–50 km) berisi lapisan ozon. Mesosfer (50–85 km) tempat meteor terbakar.",
      "Termosfer (85–700 km) tempat terjadinya aurora dan orbit satelit."],
 ringkasan:["Urutan: Troposfer, Stratosfer, Mesosfer, Termosfer.","Ozon ada di stratosfer."],
 quiz:[["Lapisan tempat terjadinya cuaca adalah ...",["Troposfer","Stratosfer","Mesosfer","Termosfer"],0],["Lapisan ozon terdapat di ...",["Troposfer","Stratosfer","Termosfer","Mesosfer"],1],["Meteor terbakar di lapisan ...",["Mesosfer","Troposfer","Stratosfer","Eksosfer"],0]]},
{id:"siklusair",judul:"Siklus Air di Alam",mapel:"Geografi",kelas:"VII",ic:"💧",
 sub:["Evaporasi","Kondensasi","Presipitasi"],
 isi:["Evaporasi: air menguap akibat panas Matahari menjadi uap air.",
      "Kondensasi: uap air naik dan mendingin menjadi titik-titik air membentuk awan.",
      "Presipitasi: air jatuh sebagai hujan, lalu mengalir di permukaan atau meresap (infiltrasi) dan kembali ke laut."],
 ringkasan:["Evaporasi → Kondensasi → Presipitasi → Infiltrasi/aliran permukaan."],
 quiz:[["Penguapan air disebut ...",["Kondensasi","Evaporasi","Presipitasi","Infiltrasi"],1],["Pembentukan awan terjadi pada proses ...",["Kondensasi","Evaporasi","Infiltrasi","Erosi"],0],["Turunnya hujan disebut ...",["Presipitasi","Sublimasi","Evaporasi","Transpirasi"],0]]},
{id:"lingkungan",judul:"Lingkungan Alam dan Buatan",mapel:"Geografi",kelas:"VII",ic:"🏞️",
 sub:["Lingkungan alam","Lingkungan buatan","Menjaga lingkungan"],
 isi:["Lingkungan alam terbentuk tanpa campur tangan manusia, misalnya hutan, sungai, dan laut.",
      "Lingkungan buatan dibuat manusia, misalnya sawah, waduk, jalan, dan kota.",
      "Manusia wajib menjaga kelestarian lingkungan dengan tidak membuang sampah sembarangan dan menanam pohon."],
 ringkasan:["Alam: hutan, sungai, laut.","Buatan: sawah, waduk, kota."],
 quiz:[["Contoh lingkungan buatan adalah ...",["Hutan","Waduk","Laut","Gunung"],1],["Contoh lingkungan alam adalah ...",["Jalan tol","Sawah","Sungai","Pabrik"],2],["Cara menjaga lingkungan adalah ...",["Menebang liar","Membuang sampah ke sungai","Menanam pohon","Membakar hutan"],2]]},
 
{id:"manusiapurba",judul:"Sejarah dan Peradaban Awal Manusia",mapel:"Sejarah",kelas:"VII",ic:"🦴",
 sub:["Pengertian sejarah","Zaman praaksara","Peninggalan"],
 isi:["Sejarah adalah ilmu yang mempelajari peristiwa masa lalu manusia beserta dampaknya.",
      "Zaman praaksara adalah masa sebelum manusia mengenal tulisan, terbagi menjadi zaman batu dan zaman logam.",
      "Peninggalan praaksara berupa kapak genggam, menhir, dolmen, nekara, dan lukisan gua."],
 ringkasan:["Sejarah mempelajari masa lalu.","Praaksara = sebelum ada tulisan.","Peninggalan: kapak genggam, nekara, menhir."],
 quiz:[["Zaman sebelum manusia mengenal tulisan disebut ...",["Praaksara","Hindu-Buddha","Kolonial","Modern"],0],["Contoh peninggalan zaman batu adalah ...",["Kapak genggam","Candi","Prasasti","Koin emas"],0],["Nekara adalah peninggalan zaman ...",["Batu tua","Batu muda","Logam","Kolonial"],2]]},
{id:"hindubuddha",judul:"Kerajaan Hindu-Buddha di Indonesia",mapel:"Sejarah",kelas:"VII",ic:"🛕",
 sub:["Kutai dan Tarumanegara","Sriwijaya","Majapahit"],
 isi:["Kutai (Kalimantan Timur) adalah kerajaan Hindu tertua; bukti berupa 7 prasasti Yupa. Tarumanegara berada di Jawa Barat dengan raja Purnawarman.",
      "Sriwijaya di Sumatra Selatan adalah kerajaan maritim besar dan pusat agama Buddha.",
      "Majapahit di Jawa Timur mencapai puncak kejayaan pada masa Hayam Wuruk dan Mahapatih Gajah Mada dengan Sumpah Palapa."],
 ringkasan:["Kutai: kerajaan Hindu tertua.","Sriwijaya: kerajaan maritim.","Majapahit: Gajah Mada & Sumpah Palapa."],
 quiz:[["Kerajaan Hindu tertua di Indonesia adalah ...",["Kutai","Majapahit","Sriwijaya","Mataram"],0],["Sumpah Palapa diucapkan oleh ...",["Hayam Wuruk","Gajah Mada","Purnawarman","Mulawarman"],1],["Sriwijaya dikenal sebagai kerajaan ...",["Agraris","Maritim","Pertambangan","Industri"],1]]},
{id:"islam",judul:"Kerajaan Islam di Indonesia",mapel:"Sejarah",kelas:"VIII",ic:"🕌",
 sub:["Masuknya Islam","Samudra Pasai","Demak"],
 isi:["Islam masuk ke Indonesia melalui jalur perdagangan, perkawinan, dakwah, dan seni.",
      "Samudera Pasai di Aceh adalah kerajaan Islam pertama di Indonesia.",
      "Demak adalah kerajaan Islam pertama di Pulau Jawa dengan raja pertama Raden Patah."],
 ringkasan:["Islam masuk lewat perdagangan.","Pasai: kerajaan Islam pertama.","Demak: Islam pertama di Jawa."],
 quiz:[["Kerajaan Islam pertama di Indonesia adalah ...",["Demak","Samudera Pasai","Banten","Mataram"],1],["Raja pertama Demak adalah ...",["Raden Patah","Sultan Agung","Hasanuddin","Iskandar Muda"],0],["Salah satu jalur masuknya Islam adalah ...",["Perdagangan","Perang","Pajak","Penjajahan"],0]]},
{id:"kolonial",judul:"Masa Penjajahan dan Pergerakan Nasional",mapel:"Sejarah",kelas:"VIII",ic:"⚔️",
 sub:["VOC dan Hindia Belanda","Budi Utomo","Sumpah Pemuda"],
 isi:["VOC didirikan tahun 1602 untuk memonopoli perdagangan rempah-rempah di Nusantara.",
      "Budi Utomo (20 Mei 1908) menjadi tonggak awal pergerakan nasional, kini diperingati sebagai Hari Kebangkitan Nasional.",
      "Sumpah Pemuda (28 Oktober 1928) menegaskan satu tanah air, satu bangsa, dan satu bahasa: Indonesia."],
 ringkasan:["VOC 1602.","Budi Utomo 1908.","Sumpah Pemuda 1928."],
 quiz:[["Organisasi pergerakan nasional pertama adalah ...",["Budi Utomo","PNI","PKI","Masyumi"],0],["Sumpah Pemuda terjadi tahun ...",["1908","1928","1945","1602"],1],["VOC berdiri tahun ...",["1602","1700","1800","1900"],0]]},
 
{id:"kegiatanekonomi",judul:"Kegiatan Ekonomi dalam Kehidupan Masyarakat",mapel:"Ekonomi",kelas:"VII",ic:"🏪",
 sub:["Produksi","Distribusi","Konsumsi"],
 isi:["Produksi adalah kegiatan menciptakan atau menambah nilai guna barang dan jasa.",
      "Distribusi adalah kegiatan menyalurkan barang dari produsen ke konsumen.",
      "Konsumsi adalah kegiatan menggunakan barang dan jasa untuk memenuhi kebutuhan."],
 ringkasan:["Produksi → Distribusi → Konsumsi.","Pelaku: rumah tangga, perusahaan, pemerintah."],
 quiz:[["Menyalurkan barang dari produsen ke konsumen disebut ...",["Produksi","Distribusi","Konsumsi","Investasi"],1],["Orang yang menggunakan barang disebut ...",["Produsen","Distributor","Konsumen","Pedagang"],2],["Menambah nilai guna barang disebut ...",["Produksi","Konsumsi","Barter","Impor"],0]]},
{id:"kebutuhan",judul:"Kebutuhan, Kelangkaan, dan Skala Prioritas",mapel:"Ekonomi",kelas:"VII",ic:"🛒",
 sub:["Jenis kebutuhan","Kelangkaan","Skala prioritas"],
 isi:["Kebutuhan primer (pangan, sandang, papan), sekunder, dan tersier (mewah).",
      "Kelangkaan terjadi karena kebutuhan manusia tidak terbatas sedangkan alat pemuas terbatas.",
      "Skala prioritas adalah urutan kebutuhan dari yang paling penting hingga kurang penting."],
 ringkasan:["Primer, sekunder, tersier.","Kelangkaan: kebutuhan tak terbatas, sumber daya terbatas."],
 quiz:[["Contoh kebutuhan primer adalah ...",["Makanan","Mobil mewah","Perhiasan","Liburan luar negeri"],0],["Penyebab kelangkaan adalah ...",["Sumber daya terbatas","Barang melimpah","Harga turun","Pajak"],0],["Skala prioritas berguna untuk ...",["Menghabiskan uang","Memilih kebutuhan terpenting","Menimbun barang","Meminjam uang"],1]]},
{id:"pasar",judul:"Permintaan, Penawaran, dan Pasar",mapel:"Ekonomi",kelas:"VIII",ic:"📈",
 sub:["Permintaan","Penawaran","Harga keseimbangan"],
 isi:["Hukum permintaan: jika harga naik maka jumlah barang yang diminta turun.",
      "Hukum penawaran: jika harga naik maka jumlah barang yang ditawarkan naik.",
      "Harga keseimbangan terjadi saat jumlah permintaan sama dengan jumlah penawaran."],
 ringkasan:["Harga naik → permintaan turun.","Harga naik → penawaran naik.","Titik temu = harga keseimbangan."],
 quiz:[["Jika harga naik, jumlah barang yang diminta cenderung ...",["Naik","Turun","Tetap","Hilang"],1],["Harga keseimbangan terjadi saat ...",["Permintaan = penawaran","Harga nol","Barang habis","Pajak naik"],0],["Tempat bertemunya penjual dan pembeli disebut ...",["Pasar","Bank","Sekolah","Pabrik"],0]]},
{id:"uang",judul:"Uang dan Lembaga Keuangan",mapel:"Ekonomi",kelas:"VIII",ic:"🏦",
 sub:["Fungsi uang","Bank","Menabung"],
 isi:["Fungsi uang: alat tukar, satuan hitung, penyimpan nilai, dan alat pembayaran.",
      "Bank berfungsi menghimpun dana (tabungan) dan menyalurkannya (kredit).",
      "Menabung melatih disiplin dan menyiapkan dana untuk kebutuhan masa depan."],
 ringkasan:["Uang: alat tukar.","Bank: menghimpun & menyalurkan dana."],
 quiz:[["Fungsi uang sebagai alat tukar berarti ...",["Untuk jual beli","Untuk dipajang","Untuk dibakar","Untuk dilipat"],0],["Bank menghimpun dana dari masyarakat dalam bentuk ...",["Kredit","Tabungan","Pajak","Hibah"],1],["Manfaat menabung adalah ...",["Boros","Menyiapkan dana masa depan","Utang","Pamer"],1]]},
 
{id:"interaksi",judul:"Interaksi Sosial dalam Masyarakat",mapel:"Sosiologi",kelas:"VII",ic:"🤝",
 sub:["Syarat interaksi","Bentuk asosiatif","Bentuk disosiatif"],
 isi:["Interaksi sosial memerlukan kontak sosial dan komunikasi.",
      "Bentuk asosiatif: kerja sama, akomodasi, asimilasi, dan akulturasi.",
      "Bentuk disosiatif: persaingan, kontravensi, dan pertentangan (konflik)."],
 ringkasan:["Syarat: kontak & komunikasi.","Asosiatif = menyatukan.","Disosiatif = memisahkan."],
 quiz:[["Gotong royong termasuk interaksi ...",["Asosiatif","Disosiatif","Konflik","Persaingan"],0],["Syarat terjadinya interaksi sosial adalah ...",["Kontak dan komunikasi","Uang","Pakaian","Kendaraan"],0],["Persaingan termasuk bentuk interaksi ...",["Asosiatif","Disosiatif","Akulturasi","Asimilasi"],1]]},
{id:"keragaman",judul:"Keragaman Sosial Budaya Indonesia",mapel:"Sosiologi",kelas:"VII",ic:"🎭",
 sub:["Faktor keragaman","Contoh keragaman","Sikap toleransi"],
 isi:["Keragaman dipengaruhi letak geografis, perbedaan iklim, dan sejarah.",
      "Contoh: ±1.300 suku bangsa, ratusan bahasa daerah, beragam agama, rumah adat, dan tarian.",
      "Sikap yang perlu dikembangkan: toleransi, saling menghargai, dan semboyan Bhinneka Tunggal Ika."],
 ringkasan:["Indonesia majemuk.","Bhinneka Tunggal Ika = berbeda-beda tetapi tetap satu."],
 quiz:[["Semboyan bangsa Indonesia adalah ...",["Bhinneka Tunggal Ika","Tut Wuri Handayani","Merdeka","Garuda"],0],["Sikap menghargai perbedaan disebut ...",["Toleransi","Egois","Diskriminasi","Fanatik"],0],["Keragaman dipengaruhi oleh ...",["Letak geografis","Warna langit","Jumlah bulan","Harga BBM"],0]]},
{id:"lembaga",judul:"Lembaga Sosial dan Kelompok Sosial",mapel:"Sosiologi",kelas:"VIII",ic:"🏫",
 sub:["Keluarga","Sekolah","Kelompok primer & sekunder"],
 isi:["Keluarga adalah lembaga sosial pertama yang mendidik anak.",
      "Sekolah adalah lembaga pendidikan formal yang menanamkan ilmu dan nilai.",
      "Kelompok primer bersifat akrab dan personal (keluarga); kelompok sekunder bersifat formal (organisasi)."],
 ringkasan:["Keluarga = lembaga pertama.","Primer akrab, sekunder formal."],
 quiz:[["Lembaga sosial pertama bagi anak adalah ...",["Sekolah","Keluarga","Pemerintah","Media"],1],["Contoh kelompok sekunder adalah ...",["Keluarga","Sahabat karib","Organisasi sekolah","Tetangga dekat"],2],["Sekolah termasuk lembaga ...",["Formal","Informal","Ekonomi","Militer"],0]]},
{id:"perubahan",judul:"Perubahan Sosial dan Globalisasi",mapel:"Sosiologi",kelas:"IX",ic:"🔄",
 sub:["Faktor perubahan","Dampak globalisasi","Menyikapi perubahan"],
 isi:["Perubahan sosial dipengaruhi teknologi, pendidikan, pertambahan penduduk, dan kontak budaya.",
      "Globalisasi berdampak positif (kemudahan informasi) dan negatif (gaya hidup konsumtif, lunturnya budaya).",
      "Kita perlu menyaring budaya asing dan tetap melestarikan budaya sendiri."],
 ringkasan:["Perubahan dipengaruhi teknologi & pendidikan.","Saring budaya asing."],
 quiz:[["Faktor pendorong perubahan sosial adalah ...",["Teknologi","Tradisi kaku","Isolasi","Takhayul"],0],["Dampak positif globalisasi adalah ...",["Mudah akses informasi","Budaya luntur","Boros","Individualis"],0],["Sikap bijak menghadapi globalisasi adalah ...",["Menolak semua","Menyaring budaya asing","Meniru semua","Mengabaikan"],1]]}
];
const PER_PAGE = 6;
const byId = id => MATERI.find(m=>m.id===id);
const esc = s => String(s).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
 
 
/* ================= PENYIMPANAN (tetap ada saat pindah halaman) ================= */
const Q = new URLSearchParams(location.search);
const PAGE = document.body.dataset.page;
function sget(k,d){ try{ const v=localStorage.getItem("jips_"+k); return v?JSON.parse(v):d; }catch(e){ return d; } }
function sset(k,v){ try{ localStorage.setItem("jips_"+k,JSON.stringify(v)); }catch(e){} }
 
/* ================= TAUTAN ANTAR WIREFRAME ================= */
const URL_W1 = "wiframe1.html";
const URL_W2 = (p="") => "wiframe2.html" + p;
const URL_W3 = id => "wiframe3.html?id=" + id;
const URL_W4 = id => "wiframe4.html" + (id ? "?id=" + id : "");
 
/* ================= MODAL, LOGIN, PANEL (Peta, Video, Forum) ================= */
function showModal(h,wide){ const b=document.getElementById("modalBox"); b.className="box"+(wide?" wide":""); b.innerHTML=h; document.getElementById("modal").classList.add("show"); }
function closeModal(){ document.getElementById("modal").classList.remove("show"); }
function info(t,p){ showModal(`<h3>${t}</h3><p style="margin:10px 0">${p}</p><button class="btn" onclick="closeModal()">Tutup</button>`); }
function refreshLogin(){ const u=sget("user",null); document.getElementById("btnMasuk").textContent = u ? "Keluar ("+u+")" : "Masuk"; }
function openLogin(){
  if(sget("user",null)){ sset("user",null); refreshLogin(); return info("Keluar","Anda telah keluar."); }
  showModal(`<h3>Masuk ke JelajahIPS</h3><input class="t" id="lu" placeholder="Nama pengguna"><input class="t" id="lp" type="password" placeholder="Kata sandi">
  <button class="btn or" onclick="doLogin()">Masuk</button> <button class="btn gy" onclick="closeModal()">Batal</button>`);
}
function doLogin(){ const u=document.getElementById("lu").value.trim(); if(!u||!document.getElementById("lp").value) return alert("Isi nama pengguna dan kata sandi."); sset("user",u); refreshLogin(); closeModal(); }
 
const PULAU = {
 Sumatra:"Pulau terbesar ke-2 di Indonesia. Penghasil kelapa sawit, karet, dan batu bara.",
 Jawa:"Pulau terpadat penduduknya. Terdapat Jakarta, pusat industri, serta candi Borobudur dan Prambanan.",
 Kalimantan:"Pulau terbesar di Indonesia. Hutan hujan tropis, tambang batu bara, dan Ibu Kota Nusantara.",
 Sulawesi:"Berbentuk huruf K. Terdapat Makassar, Manado, Palu; dikenal dengan kakao, nikel, dan Tana Toraja.",
 "Bali & Nusa Tenggara":"Pusat pariwisata dan budaya; terdapat Komodo dan Gunung Rinjani.",
 Maluku:"Kepulauan Rempah (pala dan cengkih) yang menarik bangsa Eropa ke Nusantara.",
 Papua:"Pulau paling timur. Terdapat Puncak Jaya, tambang emas dan tembaga, serta keanekaragaman hayati tinggi."
};
function openPeta(){
  showModal(`<h3>🗺️ Peta Indonesia Interaktif</h3><p>Pilih pulau untuk melihat informasinya.</p><br>
  ${Object.keys(PULAU).map(k=>`<span class="pulau" onclick="showPulau(this,'${k}')">📍 ${k}</span>`).join("")}
  <div id="pinfo" class="card" style="background:#f2f7ff"><i>Belum ada pulau yang dipilih.</i></div>
  <a class="btn" href="${URL_W3('indonesia')}">Pelajari Letak Indonesia</a> <button class="btn gy" onclick="closeModal()">Tutup</button>`,true);
}
function showPulau(el,k){ document.querySelectorAll(".pulau").forEach(x=>x.classList.remove("on")); el.classList.add("on"); document.getElementById("pinfo").innerHTML=`<h3>${k}</h3><p>${PULAU[k]}</p>`; }
function openVideo(){
  showModal(`<h3>▶ Video Pembelajaran</h3><div style="max-height:60vh;overflow:auto">${MATERI.map(m=>`<div class="row sect"><span>${m.ic} ${m.judul}<br><small>${m.mapel} - Kelas ${m.kelas}</small></span>
  <span><a class="btn" target="_blank" href="https://www.youtube.com/results?search_query=${encodeURIComponent(m.judul+" SMP")}">Tonton</a> <a class="btn gy" href="${URL_W3(m.id)}">Materi</a></span></div>`).join("")}</div>
  <br><button class="btn gy" onclick="closeModal()">Tutup</button>`,true);
}
function forumData(){ return sget("forum",[
  {n:"Rina",t:"Apa beda letak astronomis dan geografis?",r:["Astronomis berdasarkan garis lintang & bujur, geografis berdasarkan posisi terhadap benua dan samudra."]},
  {n:"Budi",t:"Ada tips menghafal urutan planet?",r:[]}]); }
function openForum(){
  const F=forumData(), u=sget("user","");
  showModal(`<h3>💬 Forum Diskusi</h3>
  <input class="t" id="fn" placeholder="Nama" value="${esc(u||"")}"><textarea id="ft" rows="3" placeholder="Tulis pertanyaan atau diskusi..."></textarea>
  <button class="btn" onclick="kirim()">Kirim</button> <button class="btn gy" onclick="closeModal()">Tutup</button>
  ${F.map((p,i)=>`<div class="card"><b>${esc(p.n)}</b><div>${esc(p.t)}</div>${p.r.map(r=>`<div class="post">${esc(r)}</div>`).join("")}
  <input class="t" id="r${i}" placeholder="Balas..."><button class="btn gy" onclick="balas(${i})">Balas</button></div>`).join("")}`,true);
}
function kirim(){ const t=document.getElementById("ft").value.trim(); if(!t) return alert("Isi diskusi tidak boleh kosong."); const F=forumData(); F.unshift({n:document.getElementById("fn").value.trim()||"Anonim",t,r:[]}); sset("forum",F); openForum(); }
function balas(i){ const v=document.getElementById("r"+i).value.trim(); if(!v) return; const F=forumData(); F[i].r.push((sget("user","")||"Anonim")+": "+v); sset("forum",F); openForum(); }
 
/* ================= WIREFRAME 1: BERANDA ================= */
function greet(){ const h=new Date().getHours(); return h<11?"Selamat pagi":h<15?"Selamat siang":h<18?"Selamat sore":"Selamat malam"; }
function initHome(){
  document.getElementById("sapa").textContent = greet()+", selamat belajar!";
  const img = document.getElementById("heroImg");
  img.onerror = () => { const box = img.parentElement; box.classList.add("fallback"); box.textContent = "🧑🎓🛕👩🎓"; };
  document.getElementById("terbaru").innerHTML = ["peta","islam","kegiatanekonomi"].map(byId).map(m=>`
    <a class="mat" href="${URL_W3(m.id)}"><div class="im" style="background:${MAPEL[m.mapel].g}">${m.ic}</div>
    <h3>${m.judul}</h3><p>${m.isi[0].slice(0,90)}...</p></a>`).join("");
}
 
/* ================= WIREFRAME 2: DAFTAR MATERI ================= */
const S = {q:Q.get("q")||"", mapel:Q.get("mapel")||"", kelas:Q.get("kelas")||"", page:1};
function filtered(){
  return MATERI.filter(m=>(!S.mapel||m.mapel===S.mapel)&&(!S.kelas||m.kelas===S.kelas)&&(!S.q||(m.judul+m.isi.join(" ")).toLowerCase().includes(S.q.toLowerCase())));
}
function initMateri(){
  document.getElementById("fq").value=S.q; document.getElementById("fm").value=S.mapel; document.getElementById("fk").value=S.kelas;
  document.getElementById("fq").oninput=e=>{S.q=e.target.value;S.page=1;drawList();};
  document.getElementById("fm").onchange=e=>{S.mapel=e.target.value;S.page=1;drawList();};
  document.getElementById("fk").onchange=e=>{S.kelas=e.target.value;S.page=1;drawList();};
  drawList();
}
function drawList(){
  const L=filtered(), pages=Math.max(1,Math.ceil(L.length/PER_PAGE));
  if(S.page>pages) S.page=pages;
  document.getElementById("judul").textContent = "Daftar Materi IPS" + (S.mapel?" — "+S.mapel:"");
  const sl=L.slice((S.page-1)*PER_PAGE,S.page*PER_PAGE);
  document.getElementById("list").innerHTML =
   (sl.length?`<div class="grid" style="margin-top:16px">${sl.map(m=>`
    <div class="mat"><div class="im" style="background:${MAPEL[m.mapel].g}">${m.ic}</div><h3>${m.judul}</h3><p>${m.mapel} - Kelas ${m.kelas}</p>
    <a class="btn" href="${URL_W3(m.id)}">Buka</a></div>`).join("")}</div>`:`<div class="card">Materi tidak ditemukan.</div>`)+
   `<div class="pag"><button onclick="setPage(S.page-1)">‹</button>${Array.from({length:pages},(_,i)=>`<button class="${S.page===i+1?"on":""}" onclick="setPage(${i+1})">${i+1}</button>`).join("")}<button onclick="setPage(S.page+1)">›</button></div>`;
}
function setPage(p){ const n=Math.max(1,Math.ceil(filtered().length/PER_PAGE)); S.page=Math.min(Math.max(1,p),n); drawList(); }
 
/* ================= WIREFRAME 3: DETAIL MATERI ================= */
function initDetail(){
  const m=byId(Q.get("id"))||byId("indonesia");
  const prog=sget("prog",{}); prog[m.id]=prog[m.id]||[];
  document.title="JelajahIPS - Wireframe 3 Detail Materi: "+m.judul;
  const toc=[...m.sub,"Rangkuman"];
  const rel=MATERI.filter(x=>x.mapel===m.mapel&&x.id!==m.id).slice(0,3);
  const pct=()=>Math.round(prog[m.id].length/toc.length*100);
  document.getElementById("crumb").innerHTML=`<a href="${URL_W1}">Beranda</a> &gt; <a href="${URL_W2()}">Materi</a> &gt; <a href="${URL_W2('?mapel='+m.mapel)}">${m.mapel}</a> &gt; ${m.judul}`;
  document.getElementById("judul").textContent=m.judul;
  document.getElementById("konten").innerHTML=`
   <div class="video"><button class="play" onclick="window.open('https://www.youtube.com/results?search_query='+encodeURIComponent('${m.judul} SMP'),'_blank')">▶</button>
    <div>Video Pembelajaran: <a href="https://www.youtube.com/results?search_query=${encodeURIComponent(m.judul+" SMP")}" target="_blank">Tonton di YouTube</a></div></div>
   ${m.sub.map((s,i)=>`<div class="card sect" id="s${i}"><h3>${i+1}. ${s}</h3><p>${m.isi[i]}</p></div>`).join("")}
   <div class="card sect" id="s${m.sub.length}"><h3>${toc.length}. Rangkuman</h3><ol style="margin-left:20px">${m.ringkasan.map(r=>`<li>${r}</li>`).join("")}</ol></div>
   <div class="card"><button class="btn" id="unduh">Unduh Modul</button> <a class="btn gr" href="${URL_W4(m.id)}">Mulai Kuis</a></div>`;
  document.getElementById("toc").innerHTML="<b>Daftar Isi</b>"+toc.map((t,i)=>`<a id="t${i}" class="${prog[m.id].includes(i)?"done":""}">${i+1}. ${t}</a>`).join("");
  document.getElementById("rel").innerHTML="<b>Materi Terkait</b>"+rel.map(r=>`<a style="display:block;padding:4px 0;color:#1e3fae" href="${URL_W3(r.id)}">- ${r.judul}</a>`).join("");
  document.getElementById("pb").style.width=pct()+"%"; document.getElementById("pt").textContent=pct()+"% selesai";
  toc.forEach((_,i)=>document.getElementById("t"+i).onclick=()=>{
    if(!prog[m.id].includes(i)){prog[m.id].push(i);sset("prog",prog);}
    document.getElementById("t"+i).classList.add("done");
    document.getElementById("s"+i).scrollIntoView({behavior:"smooth",block:"center"});
    document.getElementById("pb").style.width=pct()+"%"; document.getElementById("pt").textContent=pct()+"% selesai";
  });
  document.getElementById("unduh").onclick=()=>{
    const t=`MODUL: ${m.judul}\n${m.mapel} - Kelas ${m.kelas}\n\n`+m.sub.map((s,i)=>`${i+1}. ${s}\n${m.isi[i]}\n`).join("\n")+`\nRANGKUMAN\n`+m.ringkasan.map((r,i)=>`${i+1}. ${r}`).join("\n");
    const a=document.createElement("a"); a.href=URL.createObjectURL(new Blob([t],{type:"text/plain"})); a.download="Modul-"+m.id+".txt"; a.click();
  };
}
 
/* ================= WIREFRAME 4: KUIS ================= */
let quiz=null, timerId=null;
const fmt=s=>String(Math.floor(s/60)).padStart(2,"0")+":"+String(s%60).padStart(2,"0");
function initKuis(){
  const id=Q.get("id"); const box=document.getElementById("kuisBox");
  if(!byId(id)){
    box.innerHTML=`<div class="card"><h2>Pilih Kuis</h2><p>Pilih materi untuk mulai mengerjakan kuis.</p></div>
    <div class="grid" style="margin-top:16px">${MATERI.map(m=>`<div class="mat"><div class="im" style="background:${MAPEL[m.mapel].g};height:90px">${m.ic}</div><h3>Kuis: ${m.judul}</h3><p>${m.quiz.length} soal - ${m.mapel}</p><a class="btn gr" href="${URL_W4(m.id)}">Mulai</a></div>`).join("")}</div>`;
    return;
  }
  const m=byId(id);
  quiz={m,i:0,a:Array(m.quiz.length).fill(null),sisa:m.quiz.length*60};
  drawQuiz(); clearInterval(timerId);
  timerId=setInterval(()=>{quiz.sisa--; const e=document.getElementById("tm"); if(e)e.textContent="Sisa waktu "+fmt(quiz.sisa); if(quiz.sisa<=0)selesai(true);},1000);
}
function drawQuiz(){
  const {m,i,a}=quiz,q=m.quiz[i];
  document.getElementById("kuisBox").innerHTML=`
  <div class="card row"><b>Kuis: ${m.judul}</b><span class="timer" id="tm">Sisa waktu ${fmt(quiz.sisa)}</span></div>
  <div class="card">Soal ${i+1} dari ${m.quiz.length} <div class="prog" style="width:300px;display:inline-block;vertical-align:middle"><div style="width:${(i+1)/m.quiz.length*100}%"></div></div></div>
  <div class="two"><div>
   <div class="card"><b>${q[0]}</b><br><small>(Pilih satu jawaban yang paling tepat)</small>
    ${q[1].map((o,k)=>`<label class="opt ${a[i]===k?"sel":""}" onclick="pilih(${k})"><input type="radio" ${a[i]===k?"checked":""}> ${"ABCD"[k]}. ${o}</label>`).join("")}</div>
   <div style="margin-top:14px"><button class="btn" onclick="nav(-1)">&lt; Sebelumnya</button> <button class="btn" onclick="nav(1)">Selanjutnya &gt;</button></div>
  </div><div class="card"><b>Navigasi Soal</b><br>
   ${m.quiz.map((_,k)=>`<span class="nv ${k===i?"cur":a[k]!==null?"ans":""}" onclick="lompat(${k})">${k+1}</span>`).join("")}
   <p style="margin:12px 0;font-size:14px"><span style="color:#3ea55b">■</span> Terjawab <span style="color:#f6c244">■</span> Sekarang <span style="color:#b9c2d6">■</span> Belum</p>
   <button class="btn gr" onclick="selesai()">Selesai &amp; Kumpulkan</button></div></div>`;
}
function pilih(k){quiz.a[quiz.i]=k;drawQuiz();}
function nav(d){quiz.i=Math.min(Math.max(0,quiz.i+d),quiz.m.quiz.length-1);drawQuiz();}
function lompat(k){quiz.i=k;drawQuiz();}
function selesai(auto){
  const kosong=quiz.a.filter(x=>x===null).length;
  if(!auto&&kosong&&!confirm(kosong+" soal belum dijawab. Kumpulkan sekarang?")) return;
  clearInterval(timerId);
  const {m,a}=quiz, benar=a.filter((x,k)=>x===m.quiz[k][2]).length, n=Math.round(benar/m.quiz.length*100);
  const skor=sget("skor",{}); skor[m.id]=n; sset("skor",skor);
  document.getElementById("kuisBox").innerHTML=`
  <div class="card" style="text-align:center"><h2>Hasil Kuis: ${m.judul}</h2>
   <div style="font-size:64px;font-weight:700;color:${n>=70?"#3ea55b":"#e05555"}">${n}</div>
   <p>Benar ${benar} dari ${m.quiz.length} soal — ${n>=70?"Bagus sekali! 🎉":"Ayo belajar lagi 💪"}</p><br>
   <a class="btn" href="${URL_W3(m.id)}">← Wireframe 3 (Baca Materi)</a>
   <a class="btn" href="${URL_W2('?mapel='+m.mapel)}">← Wireframe 2 (Daftar Materi)</a>
   <a class="btn" href="${URL_W1}">← Wireframe 1 (Beranda)</a>
   <a class="btn gr" href="${URL_W4(m.id)}">Ulangi Kuis</a></div>
  <h2 class="sec">Pembahasan</h2>`+m.quiz.map((q,k)=>`<div class="card"><b>${k+1}. ${q[0]}</b>${q[1].map((o,j)=>`<div class="opt ${j===q[2]?"ok":j===a[k]?"no":""}">${"ABCD"[j]}. ${o} ${j===q[2]?"✔":j===a[k]?"✘ (jawabanmu)":""}</div>`).join("")}</div>`).join("");
  window.scrollTo(0,0);
}
 
/* ================= JALANKAN ================= */
document.getElementById("modal").addEventListener("click",e=>{ if(e.target.id==="modal") closeModal(); });
refreshLogin();
({home:initHome,materi:initMateri,detail:initDetail,kuis:initKuis})[PAGE]();
 
