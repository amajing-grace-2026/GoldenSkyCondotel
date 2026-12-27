(function(){let e=document.createElement(`link`).relList;if(e&&e.supports&&e.supports(`modulepreload`))return;for(let e of document.querySelectorAll(`link[rel="modulepreload"]`))n(e);new MutationObserver(e=>{for(let t of e)if(t.type===`childList`)for(let e of t.addedNodes)e.tagName===`LINK`&&e.rel===`modulepreload`&&n(e)}).observe(document,{childList:!0,subtree:!0});function t(e){let t={};return e.integrity&&(t.integrity=e.integrity),e.referrerPolicy&&(t.referrerPolicy=e.referrerPolicy),t.credentials=e.crossOrigin===`use-credentials`?`include`:e.crossOrigin===`anonymous`?`omit`:`same-origin`,t}function n(e){if(e.ep)return;e.ep=!0;let n=t(e);fetch(e.href,n)}})();var e=[null,{nama:`Bintang 1`,lantai:2,kali:1},{nama:`Bintang 2`,lantai:4,kali:1.6,kunci:5,buka:`Lantai 3 & 4, Kolam Renang, Restoran, tema Tropis & Batik`},{nama:`Bintang 3`,lantai:6,kali:2.7,kunci:8,buka:`Lantai 5 & 6, Spa, Gym, tema Zen & Laut`},{nama:`Bintang 4`,lantai:8,kali:4.6,kunci:12,buka:`Lantai 7 & 8, Bioskop, Klub Anak, tema Kebun Bunga`},{nama:`Bintang 5`,lantai:10,kali:8,kunci:18,buka:`Lantai 9 & 10, Ballroom, tema Kerajaan, dan cabang baru`},{nama:`Langit Emas`,lantai:12,kali:14,kunci:30,buka:`Lantai 11 & 12, Lounge Langit, tema Angkasa`}],t={2:[[`Punya 3 kamar`,e=>[e.jmlKamar(),3]],[`Buka Kafe`,e=>[e.punyaFas(`kafe`),1]],[`Keindahan 8`,e=>[e.indah(),8]],[`10 tamu puas`,e=>[e.s.stat.puas,10]]],3:[[`Punya 5 kamar`,e=>[e.jmlKamar(),5]],[`Buka Kolam Renang`,e=>[e.punyaFas(`kolam`),1]],[`1 kamar level 10`,e=>[e.kamarLv(10),1]],[`Keindahan 25`,e=>[e.indah(),25]],[`Rating 4,2`,e=>[e.rating(),4.2]]],4:[[`Punya 8 kamar`,e=>[e.jmlKamar(),8]],[`4 fasilitas`,e=>[e.jmlFas(),4]],[`3 kamar level 16`,e=>[e.kamarLv(16),3]],[`Keindahan 60`,e=>[e.indah(),60]],[`10 tamu di Buku Tamu`,e=>[e.jmlAlbum(),10]]],5:[[`Punya 10 kamar`,e=>[e.jmlKamar(),10]],[`6 fasilitas`,e=>[e.jmlFas(),6]],[`5 kamar level 21`,e=>[e.kamarLv(21),5]],[`Keindahan 110`,e=>[e.indah(),110]],[`16 tamu di Buku Tamu`,e=>[e.jmlAlbum(),16]]],6:[[`Bangun lantai 10`,e=>[e.s.lantai,10]],[`8 fasilitas`,e=>[e.jmlFas(),8]],[`8 kamar level 25`,e=>[e.kamarLv(25),8]],[`Keindahan 170`,e=>[e.indah(),170]],[`24 tamu di Buku Tamu`,e=>[e.jmlAlbum(),24]]]},n=[[`Kasur busa`,`Ranjang kayu jati`,`Ranjang queen`,`Ranjang kanopi`,`Ranjang raja berlapis emas`],[`Lampu meja`,`Sepasang lampu tidur`,`Lampu lantai`,`Lampu gantung kaca`,`Lampu kristal`],[`Karpet kecil`,`Lukisan kuda`,`Tirai tebal`,`Karpet bulu`,`Panel dinding emas`],[`Kursi kayu`,`Meja kerja`,`Sofa kulit`,`Sofa sudut`,`Bar mini`],[`TV tabung`,`Tanaman hias`,`TV layar lebar`,`Bathtub`,`Jacuzzi`]],r=[`Ekonomi`,`Standar`,`Deluxe`,`Suite`,`Presiden`],i={klasik:{nama:`Klasik`,harga:0,bintang:1,p:{dinding:`#f3e4cc`,dinding2:`#e2c9a3`,lantai:`#b98a5a`,kayu:`#5d3527`,kain:`#fffaf2`,aksen:`#b5462f`,lampu:`#ffcf87`}},condo:{nama:`Condotel Lama`,harga:45e4,bintang:1,p:{dinding:`#f2e8d3`,dinding2:`#8f4c35`,lantai:`#e9e7e1`,kayu:`#6a2c20`,kain:`#ffffff`,aksen:`#8c2f3c`,lampu:`#ffe0a2`}},tropis:{nama:`Tropis Bali`,harga:9e5,bintang:2,p:{dinding:`#dcebd0`,dinding2:`#8fbf8a`,lantai:`#c99a5f`,kayu:`#8a5a2b`,kain:`#fff8e8`,aksen:`#ef7f45`,lampu:`#ffd58a`}},batik:{nama:`Batik Jawa`,harga:14e5,bintang:2,p:{dinding:`#ead6b0`,dinding2:`#7a4a22`,lantai:`#8f5b33`,kayu:`#3f2415`,kain:`#f6e7c8`,aksen:`#c98a2b`,lampu:`#ffbe6a`}},zen:{nama:`Zen Jepang`,harga:6e6,bintang:3,p:{dinding:`#f6f1e4`,dinding2:`#cfc3a5`,lantai:`#c9c48f`,kayu:`#6b4a32`,kain:`#ffffff`,aksen:`#d9536b`,lampu:`#ffe3b0`}},laut:{nama:`Laut Biru`,harga:9e6,bintang:3,p:{dinding:`#d8eef4`,dinding2:`#4a9ab8`,lantai:`#d9c7a3`,kayu:`#f4f7f6`,kain:`#ffffff`,aksen:`#1f6f9c`,lampu:`#fff0c4`}},bunga:{nama:`Kebun Bunga`,harga:45e6,bintang:4,p:{dinding:`#fbe3e6`,dinding2:`#e79aae`,lantai:`#d8b28a`,kayu:`#faf3ea`,kain:`#fff6f8`,aksen:`#d4527a`,lampu:`#ffdcb8`}},raja:{nama:`Kerajaan Emas`,harga:26e7,bintang:5,p:{dinding:`#5b1f2e`,dinding2:`#7c2a3c`,lantai:`#e9d9b8`,kayu:`#c9962f`,kain:`#fff3d6`,aksen:`#e0b040`,lampu:`#ffcf70`}},angkasa:{nama:`Angkasa`,kunci:25,bintang:1,p:{dinding:`#2a2452`,dinding2:`#4b3c8f`,lantai:`#3a3f63`,kayu:`#c8cfe8`,kain:`#e8ecff`,aksen:`#5fd6e8`,lampu:`#b9a6ff`}}},a={kafe:{nama:`Kafe`,harga:35e4,bintang:1,dapat:26e3,ket:`Kopi dan roti hangat untuk tamu.`},kolam:{nama:`Kolam Renang`,harga:6e6,bintang:2,dapat:9e4,luar:!0,ket:`Kolam biru di halaman samping, dengan kolam bundar untuk anak.`},resto:{nama:`Restoran`,harga:85e5,bintang:2,dapat:12e4,ket:`Dapur terbuka dan sarapan lengkap.`},spa:{nama:`Spa`,harga:6e7,bintang:3,dapat:32e4,ket:`Pijat, uap hangat, dan lilin wangi.`},gym:{nama:`Gym`,harga:11e7,bintang:3,dapat:42e4,ket:`Lantai kayu, cermin lebar, alat lengkap.`},bioskop:{nama:`Bioskop Mini`,harga:9e8,bintang:4,dapat:14e5,ket:`Layar lebar dan popcorn.`},anak:{nama:`Klub Anak`,harga:15e8,bintang:4,dapat:18e5,ket:`Perosotan, balok, dan kolam bola.`},ballroom:{nama:`Ballroom`,harga:22e9,bintang:5,dapat:9e6,ket:`Pesta pernikahan dan acara besar.`},lounge:{nama:`Lounge Langit`,harga:4e11,bintang:6,dapat:6e7,ket:`Minum teh di atas awan.`}},o={resep:{nama:`Resepsionis`,orang:`Sinta`,dasar:45e4,naik:2.35,ket:e=>`Menerima tamu otomatis tiap ${s(6.5*.84**(e-1))} detik`},bersih:{nama:`Housekeeping`,orang:`Bu Yati`,dasar:6e5,naik:2.4,ket:e=>`Membersihkan ${1+Math.floor((e-1)/3)} kamar sekaligus, ${s(7*.86**(e-1))} detik per kamar`},layan:{nama:`Pelayan Kamar`,orang:`Jaka`,dasar:11e5,naik:2.45,ket:e=>`Mengantar pesanan tamu dalam ${s(6*.84**(e-1))} detik`},pasar:{nama:`Pemasaran`,orang:`Mira`,dasar:25e5,naik:2.6,ket:e=>`Tamu datang ${e*8}% lebih cepat, tamu istimewa lebih sering`},manajer:{nama:`Manajer Malam`,orang:`Pak Darmo`,dasar:4e6,naik:2.7,ket:e=>`Saat kamu pergi, hotel tetap menghasilkan ${10+e*2}% selama ${4+e} jam`}};function s(e){return e.toFixed(1).replace(`.`,`,`)}var c={fasad:{nama:`Warna Gedung`,isi:{abu:{nama:`Abu Condotel`,n:0,warna:[`#dcd8d0`,`#f4f1ea`,`#74493a`,`#aca498`,`#8b857d`]},krem:{nama:`Krem Tempo Dulu`,n:0,warna:[`#eadbc0`,`#fbf4e4`,`#933524`,`#efe3cb`,`#9a3327`]},putih:{nama:`Putih Gading`,harga:25e4,n:3,warna:[`#f7f5ef`,`#ffffff`,`#8e3b2f`]},mawar:{nama:`Merah Muda Senja`,harga:28e5,n:6,warna:[`#f3c9bd`,`#fff1ea`,`#8a3350`]},hijau:{nama:`Hijau Daun`,harga:12e6,n:8,bintang:3,warna:[`#c5d9c3`,`#f7f9ee`,`#7a4a2a`]},malam:{nama:`Biru Malam`,harga:9e7,n:11,bintang:4,warna:[`#4a5f8c`,`#e8d9a8`,`#2b2f55`]},emas:{nama:`Emas Matahari`,kunci:20,n:16,warna:[`#eebf5a`,`#fff3cf`,`#8c2f22`]}}},papan:{nama:`Papan Nama`,isi:{batu:{nama:`Dinding Batu`,n:0},lampu:{nama:`Bingkai Lampu`,harga:18e4,n:3},neon:{nama:`Neon Malam`,harga:24e5,n:6,bintang:2},mahkota:{nama:`Mahkota Emas`,harga:6e7,n:10,bintang:4}}},taman:{nama:`Taman Depan`,isi:{rumput:{nama:`Rumput Rapi`,n:0},bunga:{nama:`Petak Bunga`,harga:15e4,n:3},palem:{nama:`Barisan Palem`,harga:19e5,n:5,bintang:2},airmancur:{nama:`Air Mancur`,harga:14e6,n:9,bintang:3},sakura:{nama:`Taman Sakura`,kunci:12,n:12},lentera:{nama:`Seribu Lentera`,harga:5e8,n:14,bintang:5}}},lantai:{nama:`Lantai Lobi`,isi:{ubin:{nama:`Ubin Krem`,n:0,warna:[`#e6d8bf`,`#dccbad`]},marmer:{nama:`Marmer Cokelat`,harga:35e4,n:3,warna:[`#c9a988`,`#b08c69`]},catur:{nama:`Papan Catur`,harga:32e5,n:5,bintang:2,warna:[`#f7f2e8`,`#3a3437`]},permadani:{nama:`Permadani Merah`,harga:2e7,n:8,bintang:3,warna:[`#8f2736`,`#a83846`]},emas:{nama:`Marmer Urat Emas`,harga:7e8,n:13,bintang:5,warna:[`#fffaf0`,`#f0d9a0`]}}},gantung:{nama:`Lampu Lobi`,isi:{bulat:{nama:`Lampu Bulat`,n:0},rotan:{nama:`Anyaman Rotan`,harga:22e4,n:3},kristal:{nama:`Kristal Bertingkat`,harga:9e6,n:8,bintang:3},planet:{nama:`Tata Surya`,kunci:10,n:10},air:{nama:`Hujan Emas`,harga:32e7,n:13,bintang:5}}},pusat:{nama:`Pusat Lobi`,isi:{kosong:{nama:`Vas Sakura`,n:0},piano:{nama:`Piano Besar`,harga:13e5,n:5,bintang:2},akuarium:{nama:`Akuarium`,harga:16e6,n:9,bintang:3},pohon:{nama:`Pohon Sakura`,kunci:8,n:9},naga:{nama:`Patung Garuda Emas`,harga:11e7,n:12,bintang:4}}},atap:{nama:`Atap`,isi:{genteng:{nama:`Genteng Merah`,n:0},taman:{nama:`Kebun Atap`,harga:2e6,n:5,bintang:2},sorot:{nama:`Lampu Sorot`,harga:3e7,n:9,bintang:4},balon:{nama:`Balon Udara`,kunci:15,n:13},heli:{nama:`Helipad`,harga:9e8,n:15,bintang:5},matahari:{nama:`Matahari Emas`,harga:9e9,n:20,bintang:6}}}},l={handuk:`Minta handuk bersih`,kopi:`Mau kopi panas`,makan:`Pesan nasi goreng`,bantal:`Butuh bantal tambahan`,ac:`AC kurang dingin`,musik:`Minta musik lembut`,koper:`Bantu angkat koper`,bunga:`Kejutan bunga untuk pasangan`},u={tinggi:{nama:`lantai tinggi`,ikon:`naik`},rendah:{nama:`lantai rendah`,ikon:`turun`},tenang:{nama:`lantai tenang`,ikon:`tenang`},kafe:{nama:`dekat kafe`,ikon:`kopi`},mewah:{nama:`kamar mewah`,ikon:`mahkota`},hemat:{nama:`kamar hemat`,ikon:`dompet`}},d=`Ayu,Bagas,Citra,Dimas,Eka,Farhan,Gita,Hendra,Intan,Joko,Kirana,Lukman,Maya,Nanda,Oki,Putri,Raka,Sari,Tono,Umar,Vina,Wawan,Yuni,Zahra,Agus,Bella,Cahyo,Dewi,Fajar,Hana,Ilham,Laras,Melati,Rizky,Tiara,Yusuf`.split(`,`),f=(e,t,n,r,i,a)=>({kulit:e,rambut:t,gaya:n,baju:r,celana:i,aks:a}),p=[{id:`arman`,set:`kerja`,nama:`Pak Arman`,job:`Sopir truk antarkota`,r:1,b:1,w:[`rendah`],l:f(`#c68a5e`,`#2a2220`,0,`#4a7a9c`,`#3b3f4a`,`topi`),c:`Tidur nyenyak pertama dalam empat hari. Ia meninggalkan jeruk di meja resepsionis.`},{id:`nia`,set:`kerja`,nama:`Nia`,job:`Mahasiswa skripsi`,r:1,b:1,w:[`tenang`],l:f(`#e8b88f`,`#3a2a22`,1,`#f0b83d`,`#4f6d8f`,`kacamata`),c:`Bab empat selesai di kamar ini. Nama hotelmu masuk halaman terima kasih.`},{id:`seno`,set:`kerja`,nama:`Mas Seno`,job:`Sales keliling`,r:1,b:1,w:[`hemat`],l:f(`#d9a274`,`#1f1a1a`,0,`#ffffff`,`#2f3550`,`dasi`),c:`Ia menawari semua orang di lobi sebuah panci. Dua laku.`},{id:`rahma`,set:`kerja`,nama:`Bidan Rahma`,job:`Bidan jaga malam`,r:1,b:1,w:[`tenang`],l:f(`#e2ad82`,`#6fb3a8`,2,`#9ed3c8`,`#ffffff`),c:`Pulang jaga pukul enam pagi, ia menulis: tirainya gelap, terima kasih.`},{id:`gatot`,set:`kerja`,nama:`Chef Gatot`,job:`Juru masak kapal`,r:2,b:2,w:[`kafe`],l:f(`#b87a4f`,`#2a2220`,0,`#ffffff`,`#3a3a3a`,`koki`),c:`Ia mencicipi nasi gorengmu, diam lama, lalu meminta resepnya.`},{id:`wulan`,set:`kerja`,nama:`Kapten Wulan`,job:`Pilot`,r:2,b:2,w:[`tinggi`],l:f(`#e0a880`,`#2a2020`,3,`#26365e`,`#26365e`,`pilot`),c:`Katanya, lampu hotelmu kelihatan dari jendela kokpit saat turun mendarat.`},{id:`hasan`,set:`kerja`,nama:`Dokter Hasan`,job:`Dokter bedah`,r:3,b:3,w:[`tenang`,`mewah`],l:f(`#d39a6c`,`#8a8a8a`,0,`#e8f2f5`,`#44506b`,`kacamata`),c:`Dua belas jam operasi, sembuh oleh delapan jam tidur.`},{id:`aruna`,set:`kerja`,nama:`Aruna`,job:`Pendiri perusahaan roket`,r:4,b:5,w:[`tinggi`,`mewah`],l:f(`#e8b48c`,`#4b3cbf`,1,`#1e1e2e`,`#1e1e2e`,`kacamata`),c:`Sketsa mesin roketnya tertinggal di serbet kafe. Ia bilang simpan saja.`},{id:`budi`,set:`jalan`,nama:`Budi & Ransel`,job:`Pejalan hemat`,r:1,b:1,w:[`hemat`],l:f(`#cf9566`,`#4a3020`,0,`#d9733a`,`#6b5a3e`,`ransel`),c:`Sudah 31 kota. Hotelmu satu-satunya yang ia beri dua bintang tambahan dengan spidol.`},{id:`opa`,set:`jalan`,nama:`Opa Willem`,job:`Pensiunan tukang pos`,r:1,b:1,w:[`rendah`],l:f(`#f0c8a8`,`#e8e8e8`,0,`#8a6a4a`,`#5a4a3a`,`kacamata`),c:`Ia mengirim kartu pos ke alamat rumahnya sendiri, supaya pulang ada yang menunggu.`},{id:`lili`,set:`jalan`,nama:`Lili`,job:`Penyelam`,r:1,b:2,w:[`rendah`],l:f(`#c98d62`,`#2a5f7a`,1,`#2aa0b8`,`#e8d9b8`),c:`Kolammu dinilainya: tidak ada pari manta, tapi airnya jernih.`},{id:`kembar`,set:`jalan`,nama:`Dara`,job:`Pemburu matahari terbit`,r:2,b:2,w:[`tinggi`],l:f(`#e6b088`,`#b5552f`,3,`#f7c548`,`#7a4f8f`),c:`Bangun pukul 04.50 setiap hari. Pagi itu ia mengajak satu lantai ikut menonton.`},{id:`joni`,set:`jalan`,nama:`Joni Vlog`,job:`Pembuat video perjalanan`,r:2,b:2,w:[`mewah`],l:f(`#dca070`,`#e0c050`,0,`#e0405a`,`#2f2f3a`,`ransel`),c:`"Guys, kalian harus lihat kasurnya." Video itu ditonton 2 juta kali.`},{id:`yuki`,set:`jalan`,nama:`Bu Yuki`,job:`Guru merangkai bunga`,r:2,b:3,w:[`tema:zen`],l:f(`#f2cda8`,`#26222a`,3,`#d98aa0`,`#7a5a6a`),c:`Ia merapikan vas di lobi tanpa diminta. Sejak itu tidak ada yang berani memindahkannya.`},{id:`made`,set:`jalan`,nama:`Bli Made`,job:`Pemandu surfing`,r:1,b:2,w:[`tema:tropis`],l:f(`#a86c42`,`#3a2a1a`,1,`#ffffff`,`#ef7f45`),c:`Papan selancarnya tidak muat di lift. Naiknya lewat tangga, delapan orang membantu.`},{id:`magelan`,set:`jalan`,nama:`Nyonya Magellan`,job:`Keliling dunia tiga kali`,r:4,b:5,w:[`tema:laut`,`tinggi`],l:f(`#f0c4a0`,`#f4f0ea`,3,`#1f6f9c`,`#f4efe0`,`topi`),c:`Di peta dunianya, hotelmu ditandai dengan bintang, bukan titik.`},{id:`tika`,set:`seni`,nama:`Tika`,job:`Pelukis mural`,r:1,b:1,w:[`hemat`],l:f(`#dba47a`,`#c2456a`,1,`#5f8f6a`,`#4a4a5a`),c:`Ada setetes cat biru di lantai kamarnya. Ia menandatanganinya.`},{id:`bram`,set:`seni`,nama:`Bram`,job:`Pemain saksofon`,r:1,b:2,w:[`kafe`],l:f(`#8a5a3a`,`#1a1a1a`,0,`#3a2f4a`,`#2a2a2a`,`topi`),c:`Ia berlatih pelan pukul sepuluh malam. Tidak ada yang mengeluh, malah pintu-pintu dibuka.`},{id:`sekar`,set:`seni`,nama:`Sekar`,job:`Penari Jawa`,r:2,b:2,w:[`tema:batik`],l:f(`#d9a070`,`#1f1a1a`,3,`#a8662a`,`#4a2a1a`),c:`Ia berlatih di lobi saat subuh. Pak Darmo lupa membuka pintu karena menonton.`},{id:`pena`,set:`seni`,nama:`Pena`,job:`Penulis novel misteri`,r:2,b:3,w:[`tenang`],l:f(`#edc09a`,`#5a3a2a`,1,`#6a4a7a`,`#2a2a3a`,`kacamata`),c:`Di novel barunya ada pembunuhan di kamar 302. "Jangan khawatir, itu pujian," katanya.`},{id:`rio`,set:`seni`,nama:`Rio Kartika`,job:`Sutradara film`,r:3,b:4,w:[`mewah`,`tinggi`],l:f(`#d8a078`,`#2a2a2a`,0,`#2a2a2a`,`#5a5a5a`,`kacamata`),c:`Ia berdiri di balkon saat langit emas, membuat bingkai dengan jari, lalu berbisik: potong.`},{id:`melodi`,set:`seni`,nama:`Melodi`,job:`Penyanyi yang sedang sembunyi`,r:3,b:3,w:[`tema:bunga`,`tenang`],l:f(`#f0c49c`,`#e88fb0`,1,`#fff0f4`,`#d4527a`,`kacamata`),c:`Ia menulis lagu tentang jendela kamarmu. Judulnya "Check-out Nanti Saja".`},{id:`dalang`,set:`seni`,nama:`Ki Suryo`,job:`Dalang wayang`,r:3,b:4,w:[`tema:batik`,`rendah`],l:f(`#b98254`,`#dcdcdc`,0,`#4a2a1a`,`#2a1a10`,`blangkon`),c:`Bayangan wayangnya di dinding lobi membuat anak-anak lupa pada tablet.`},{id:`koki`,set:`seni`,nama:`Madame Colette`,job:`Kritikus hotel`,r:4,b:4,w:[`mewah`,`kafe`],l:f(`#f4d0b0`,`#b0483a`,3,`#2f4f4a`,`#2f4f4a`,`topi`),c:`Buku catatannya kosong kecuali satu kalimat: "Akhirnya."`},{id:`oyen`,set:`langit`,nama:`Oyen`,job:`Kucing, tidak pernah reservasi`,r:2,b:1,w:[`rendah`],l:f(`#f2a24a`,`#d97f2a`,9,`#f2a24a`,`#f2a24a`,`kucing`),c:`Ia memilih kamar sendiri, tidur di tengah kasur, dan membayar dengan tatapan.`},{id:`raden`,set:`langit`,nama:`Raden Aji`,job:`Pangeran yang bosan`,r:3,b:3,w:[`tema:batik`,`mewah`],l:f(`#d6a077`,`#1f1a1a`,0,`#6a1f2e`,`#2a1a10`,`blangkon`),c:`Ia minta diajari melipat handuk bentuk angsa. Katanya, hari terbaiknya tahun ini.`},{id:`putri`,set:`langit`,nama:`Putri Intan`,job:`Ahli permata`,r:3,b:4,w:[`mewah`,`tinggi`],l:f(`#efc6a4`,`#2a2030`,3,`#8a4fbf`,`#8a4fbf`,`mahkota`),c:`Ia menawar lampu lobimu tiga kali. Tiga kali Pak Darmo menggeleng.`},{id:`astro`,set:`langit`,nama:`Bima`,job:`Astronaut cuti`,r:3,b:4,w:[`tema:angkasa`],l:f(`#c98f64`,`#2a2a2a`,0,`#f2f4f8`,`#f2f4f8`,`helm`),c:`"Di atas sana sunyi sekali," katanya, lalu meminta kamar dekat lift supaya ada suara.`},{id:`peri`,set:`langit`,nama:`Nona Fajar`,job:`Tidak menjawab saat ditanya`,r:4,b:5,w:[`tinggi`,`tema:bunga`],l:f(`#ffe2c0`,`#ffd36a`,1,`#ffb27a`,`#ffdca8`,`mahkota`),c:`Kamarnya kosong saat dicek, tapi jendelanya terbuka dan langit sedang emas.`},{id:`oma`,set:`langit`,nama:`Oma Ratna`,job:`Pendiri hotel ini`,r:4,b:6,w:[`tinggi`,`mewah`],l:f(`#e6b690`,`#f2f2f2`,3,`#a63a2b`,`#5a2a22`,`kacamata`),c:`"Dulu aku cuma punya dua kamar dan satu mimpi. Kamu yang menyelesaikannya, Nak."`}],m={kerja:{nama:`Pekerja Keras`,efek:`Bayaran kamar +15%`},jalan:{nama:`Pelancong`,efek:`Tamu datang 15% lebih cepat`},seni:{nama:`Seniman`,efek:`Tip +40%`},langit:{nama:`Penjaga Langit`,efek:`Jam Emas 30% lebih lama`}},h=[{t:`Terima tamu pertamamu`,d:`Ketuk tamu di meja resepsionis untuk memberinya kamar.`,c:e=>[e.s.stat.masuk,1],r:6e4,ke:`antre`},{t:`Penuhi permintaan tamu`,d:`Ketuk gelembung di kamar sebelum tamunya bosan.`,c:e=>[e.s.stat.layan,1],r:8e4,ke:`minta`},{t:`Bersihkan kamar`,d:`Setelah tamu pulang, ketuk kamar untuk membersihkan dan mengambil tip.`,c:e=>[e.s.stat.bersih,1],r:1e5,ke:`kotor`},{t:`Naikkan kamar ke level 2`,d:`Ketuk kamar, lalu Upgrade. Tiap level menambah satu barang.`,c:e=>[e.lvTinggi(),2],r:12e4,ke:`kamar`},{t:`Bangun kamar kedua`,d:`Ketuk ruang kosong di lantai 1.`,c:e=>[e.jmlKamar(),2],r:15e4,ke:`kosong`},{t:`Kumpulkan 5 lentera emas`,d:`Saat Jam Emas, lentera melayang di sekitar hotel. Ketuk!`,c:e=>[e.s.stat.lentera,5],r:2e5,k:1,ke:`lentera`},{t:`Pekerjakan resepsionis`,d:`Sinta menerima tamu saat kamu sibuk.`,c:e=>[e.s.staf.resep,1],r:2e5,ke:`staf`},{t:`Bangun lantai 2`,d:`Ketuk crane di atap hotel.`,c:e=>[e.s.lantai,2],r:25e4,ke:`lantai`},{t:`Buka Kafe`,d:`Tamu jajan di kafe, dan ada yang mau kamar di dekatnya.`,c:e=>[e.punyaFas(`kafe`),1],r:3e5,ke:`kosong`},{t:`Percantik hotel sampai keindahan 8`,d:`Buka menu Dekor. Warna gedung, papan, taman, dan lobi.`,c:e=>[e.indah(),8],r:4e5,k:1,ke:`dekor`},{t:`Punya 3 kamar`,d:`Makin banyak kamar, makin ramai.`,c:e=>[e.jmlKamar(),3],r:4e5,ke:`kosong`},{t:`Raih Bintang 2`,d:`Lengkapi syarat, lalu undang juri.`,c:e=>[e.s.bintang,2],r:8e5,k:2,ke:`bintang`},{t:`Pekerjakan housekeeping`,d:`Bu Yati membersihkan kamar sendiri.`,c:e=>[e.s.staf.bersih,1],r:7e5,ke:`staf`},{t:`Buka Kolam Renang`,d:`Ada lahan kosong di samping gedung.`,c:e=>[e.punyaFas(`kolam`),1],r:12e5,ke:`kolam`},{t:`Pasang tema di satu kamar`,d:`Ketuk kamar, buka tab Tema, lalu pilih satu. Ada tamu yang mencarinya.`,c:e=>[e.kamarTema(),1],r:12e5,k:1,ke:`kamar`,tab:`tema`},{t:`Naikkan kamar ke level 6`,d:`Level 6 mengganti kamar ke kelas Standar.`,c:e=>[e.lvTinggi(),6],r:15e5,ke:`kamar`},{t:`Kenalan dengan 4 tamu istimewa`,d:`Mereka punya bintang di atas kepala. Lihat di Buku Tamu.`,c:e=>[e.jmlAlbum(),4],r:15e5,k:2,ke:`album`},{t:`Bangun lantai 3`,d:`Hotelmu mulai kelihatan dari jauh.`,c:e=>[e.s.lantai,3],r:25e5,ke:`lantai`},{t:`Pekerjakan pelayan kamar`,d:`Jaka mengantar semua pesanan.`,c:e=>[e.s.staf.layan,1],r:25e5,ke:`staf`},{t:`Buka Restoran`,d:`Sarapan membuat rating naik.`,c:e=>[e.punyaFas(`resto`),1],r:4e6,ke:`kosong`},{t:`Punya 5 kamar`,d:`Butuh ruang kosong? Tambah lantai dari atap.`,c:e=>[e.jmlKamar(),5],r:5e6,ke:`kosong`},{t:`Naikkan satu kamar ke level 10`,d:`Salah satu syarat Bintang 3.`,c:e=>[e.lvTinggi(),10],r:7e6,ke:`kamar`},{t:`Raih Bintang 3`,d:`Syaratnya ada di tombol bintang.`,c:e=>[e.s.bintang,3],r:14e6,k:3,ke:`bintang`},{t:`Pekerjakan tim pemasaran`,d:`Mira membuat hotelmu dikenal.`,c:e=>[e.s.staf.pasar,1],r:12e6,ke:`staf`},{t:`Buka Spa`,d:`Tamu lelah pulang dengan senyum.`,c:e=>[e.punyaFas(`spa`),1],r:2e7,ke:`kosong`},{t:`Pekerjakan manajer malam`,d:`Hotel tetap menghasilkan saat kamu tidur.`,c:e=>[e.s.staf.manajer,1],r:2e7,k:2,ke:`staf`},{t:`Punya 8 kamar`,d:`Lobi mulai ramai sejak pagi.`,c:e=>[e.jmlKamar(),8],r:45e6,ke:`kosong`},{t:`10 tamu di Buku Tamu`,d:`Kirim undangan kalau tidak sabar.`,c:e=>[e.jmlAlbum(),10],r:45e6,k:3,ke:`album`},{t:`Raih Bintang 4`,d:`Syaratnya ada di tombol bintang.`,c:e=>[e.s.bintang,4],r:12e7,k:4,ke:`bintang`},{t:`Buka Bioskop Mini`,d:`Layar lebar, popcorn, lampu redup.`,c:e=>[e.punyaFas(`bioskop`),1],r:15e7,ke:`kosong`},{t:`Bangun lantai 8`,d:`Awan pertama sudah dekat.`,c:e=>[e.s.lantai,8],r:3e8,ke:`lantai`},{t:`Keindahan 100`,d:`Dari dekor, tema, dan level kamar.`,c:e=>[e.indah(),100],r:5e8,k:4,ke:`dekor`},{t:`Raih Bintang 5`,d:`Setelah ini kamu bisa membuka cabang.`,c:e=>[e.s.bintang,5],r:12e8,k:6,ke:`bintang`},{t:`Buka Ballroom`,d:`Pesta pertama sudah menunggu.`,c:e=>[e.punyaFas(`ballroom`),1],r:2e9,ke:`kosong`},{t:`Bangun lantai 10`,d:`Di atas sini, langitnya emas.`,c:e=>[e.s.lantai,10],r:4e9,ke:`lantai`},{t:`Raih Langit Emas`,d:`Mimpi Oma Ratna.`,c:e=>[e.s.bintang,6],r:2e10,k:15,ke:`bintang`},{t:`Bangun lantai 12`,d:`Lantai tertinggi. Awannya di bawahmu.`,c:e=>[e.s.lantai,12],r:5e10,k:10,ke:`lantai`},{t:`Lengkapi Buku Tamu`,d:`Tiga puluh tamu, tiga puluh cerita.`,c:e=>[e.jmlAlbum(),30],r:1e11,k:30,ke:`album`}],g=[{id:`puas`,t:e=>`Puaskan ${e} tamu`,s:`puas`,n:[12,18,25]},{id:`layan`,t:e=>`Penuhi ${e} permintaan`,s:`layan`,n:[10,15,20]},{id:`lentera`,t:e=>`Tangkap ${e} lentera emas`,s:`lentera`,n:[10,15,20]},{id:`naik`,t:e=>`Upgrade ${e} kali`,s:`naik`,n:[5,8,12]},{id:`cocok`,t:e=>`Beri ${e} tamu kamar yang cocok`,s:`cocok`,n:[6,9,12]},{id:`istimewa`,t:e=>`Sambut ${e} tamu istimewa`,s:`istimewa`,n:[2,3,3]},{id:`combo`,t:e=>`Capai kombo ${e}`,s:`comboMaks`,n:[6,8,10],maks:!0}],_=[{m:180},{k:2},{m:420},{k:3},{m:900},{k:4},{k:8,m:1200}],v=[[30,2],[70,3],[120,4],[180,6],[250,10]],y=[{id:`kucing`,b:1,sekali:!0,t:`Kucing di lobi`,d:`Seekor kucing oranye duduk di meja resepsionis dan menolak pindah.`,o:[{t:`Biarkan tinggal`,h:`Ia sekarang punya bantal sendiri di lobi.`,e:{tanda:`kucing`,rt:.15}},{t:`Antar ke pemiliknya`,h:`Pemiliknya menangis lega dan memberi hadiah.`,e:{m:60}}]},{id:`vlog`,b:1,t:`Pembuat konten minta gratis`,d:`"Follower saya 300 ribu, Kak. Kamar gratis, saya buatkan video."`,o:[{t:`Beri kamar gratis`,h:`Videonya ramai. Tamu berdatangan.`,e:{m:-25,datang:[2,60]}},{t:`Tolak dengan sopan`,h:`Ia tetap menginap, dan membayar.`,e:{m:20}}]},{id:`listrik`,b:1,t:`Listrik padam`,d:`Satu jalan gelap. Tamu mulai keluar kamar.`,o:[{t:`Nyalakan genset`,h:`Hotelmu satu-satunya yang terang di jalan ini.`,e:{m:-20,rt:.12,datang:[1.6,45]}},{t:`Bagikan lilin`,h:`Lobi jadi romantis. Dua orang bertunangan.`,e:{tip:[1.6,60]}}]},{id:`dompet`,b:1,t:`Dompet tertinggal`,d:`Tebal, ada kartu nama di dalamnya.`,o:[{t:`Telepon pemiliknya`,h:`Ulasannya: "Hotel paling jujur."`,e:{rt:.2,k:1}},{t:`Simpan di laci`,h:`Pemiliknya datang sendiri besok, agak kesal.`,e:{rt:-.1}}]},{id:`ultah`,b:1,t:`Anak kamar sebelah ulang tahun`,d:`Orang tuanya lupa memesan kue.`,o:[{t:`Buatkan kue`,h:`Lilin ditiup di lobi, semua tamu ikut bernyanyi.`,e:{m:-15,rt:.15,tip:[1.5,60]}},{t:`Pinjami topi pesta`,h:`Sederhana, tapi fotonya lucu.`,e:{rt:.05}}]},{id:`hujan`,b:1,t:`Rombongan kehujanan`,d:`Sebuah bus mogok tepat di depan hotel.`,o:[{t:`Undang masuk, teh gratis`,h:`Separuhnya memutuskan menginap.`,e:{m:-10,datang:[2.4,45]}},{t:`Pinjami payung`,h:`Payungnya kembali. Kering dan terlipat.`,e:{rt:.08}}]},{id:`dekorator`,b:2,t:`Desainer salah alamat`,d:`Ia membawa contoh kain dan sudah telanjur kagum pada lobimu.`,o:[{t:`Minta saran`,h:`Ia menggeser satu vas. Semuanya jadi lebih bagus.`,e:{m:-30,k:2}},{t:`Tunjukkan jalan`,h:`Ia berjanji akan kembali sebagai tamu.`,e:{datang:[1.5,40]}}]},{id:`nikah`,b:2,t:`Pernikahan mendadak`,d:`Gedung pesta mereka kebanjiran. Acaranya tiga jam lagi.`,o:[{t:`Pakai lobi kita`,h:`Pengantinnya menari di dekat meja resepsionis.`,e:{m:120,rt:.1}},{t:`Bantu carikan tempat`,h:`Kamu menelepon sebelas tempat. Yang kesebelas kosong.`,e:{rt:.15,k:1}}]},{id:`bola`,b:2,t:`Tim sepak bola daerah`,d:`Sebelas pemain, satu pelatih, dan semuanya lapar.`,o:[{t:`Masak besar`,h:`Mereka menang besoknya. Katanya karena sarapanmu.`,e:{m:70,tip:[1.4,60]}},{t:`Tawarkan menu biasa`,h:`Nasinya habis juga.`,e:{m:45}}]},{id:`kunci`,b:2,t:`Kunci tua di dinding`,d:`Tukang menemukan kunci kuningan di balik panel lama.`,o:[{t:`Coba di semua pintu`,h:`Terbuka: lemari berisi tabungan Oma Ratna.`,e:{k:3}},{t:`Pajang di lobi`,h:`Tamu suka mendengar ceritanya.`,e:{rt:.12}}]},{id:`juri`,b:3,t:`Tamu yang mencatat semuanya`,d:`Ia mengukur tinggi bantal dan menghitung sendok.`,o:[{t:`Layani seperti biasa`,h:`Ia menulis: "Konsisten." Itu nilai tertinggi.`,e:{rt:.2}},{t:`Beri kamar terbaik`,h:`Ia tersenyum tipis dan memberi tip besar.`,e:{m:90}}]},{id:`balon`,b:3,t:`Balon udara mendarat`,d:`Pilotnya salah angin dan kini tersangkut di atapmu.`,o:[{t:`Jadikan atraksi`,h:`Antrean sampai ke jalan.`,e:{datang:[2.2,60],m:30}},{t:`Bantu terbang lagi`,h:`Dari atas ia menjatuhkan satu kunci emas.`,e:{k:2}}]}],b=[{id:`kota`,nama:`Jalan Rindang`,ket:`Jalan kota yang teduh, tempat semuanya dimulai.`},{id:`pantai`,nama:`Teluk Senja`,ket:`Pasir putih dan matahari yang turun ke laut.`},{id:`gunung`,nama:`Bukit Kabut`,ket:`Kebun teh, udara dingin, dan awan setinggi mata.`}],x=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),S=[`L`,`R`],C=e=>65e3*1.52**(e-1)*1.1**Math.max(0,e-9),w=(e,t)=>a[e].harga*.55*1.9**(t-1),T=e=>e===`P`?0:parseInt(e,10);function E(e){let t=e>>>0;return()=>{t|=0,t=t+0x6d2b79f5|0;let e=Math.imul(t^t>>>15,1|t);return e=e+Math.imul(e^e>>>7,61|e)^e,((e^e>>>14)>>>0)/4294967296}}var D=e=>{let t=0x811c9dc5;for(let n of e)t=Math.imul(t^n.charCodeAt(0),16777619);return t>>>0},O=(e=new Date)=>`${e.getFullYear()}-${String(e.getMonth()+1).padStart(2,`0`)}-${String(e.getDate()).padStart(2,`0`)}`;function k(e=new Date){let t=new Date(e.getFullYear(),e.getMonth(),e.getDate());return t.setDate(t.getDate()-(t.getDay()+6)%7),O(t)}function A(){return{v:1,uang:12e4,kunci:0,total:0,bintang:1,puncak:1,lantai:1,cabang:0,t:28,umur:0,rata:700,nilai:4,bay:{"1L":{t:`kamar`,l:1,th:`klasik`}},staf:{resep:0,bersih:0,layan:0,pasar:0,manajer:0},punya:{tema:[`klasik`],dekor:{}},pakai:{fasad:`abu`,papan:`batu`,taman:`rumput`,lantai:`ubin`,gantung:`bulat`,pusat:`kosong`,atap:`genteng`},album:{},misi:0,tanda:{},kejadianLalu:[],kejadianT:230,stat:{masuk:0,puas:0,layan:0,bersih:0,lentera:0,naik:0,cocok:0,istimewa:0,comboMaks:0,emas:0},harian:null,mingguan:null,hadiah:{ke:0,tgl:``},intro:!1,akhir:0,buat:Date.now()}}var j=class{constructor(e,t={}){this.s=e||A(),this.r=t.r||Math.random,this.kini=t.kini||(()=>Date.now()),this.tamu=[],this.idTamu=1,this.ev=[],this.tDatang=0,this.tResep=2,this.combo=0,this.comboT=0,this.lentera=[],this.tLentera=0,this.idL=1,this.kejadian=null,this.boost={datang:[1,0],tip:[1,0]},this.masukT=0,this.masukU=0,this.emasExtra=0,this.wasEmas=!1,this.tundaIstimewa=45,this.maksTamu=99;for(let e of Object.values(this.s.bay))e.g=null,e.bt=0;this.s.puncak=Math.max(this.s.puncak||1,this.s.bintang),this.tamuHarianLagi(this.s.harian?.tamu),this.cekHari()}kabar(e,t={}){this.ev.push({j:e,...t})}tamuHarianLagi(e){let t=this.s.harian;t&&e&&e===t.tamu&&!t.tamuOk&&(t.tamuDatang=0)}kamar(){return Object.entries(this.s.bay).filter(([,e])=>e.t===`kamar`)}jmlKamar(){return this.kamar().length}fas(){return Object.entries(this.s.bay).filter(([,e])=>e.t!==`kamar`)}jmlFas(){return this.fas().length}punyaFas(e){return+!!this.fas().some(([,t])=>t.t===e)}kamarLv(e){return this.kamar().filter(([,t])=>t.l>=e).length}lvTinggi(){return Math.max(0,...this.kamar().map(([,e])=>e.l))}kamarTema(){return this.kamar().filter(([,e])=>e.th!==`klasik`).length}jmlAlbum(){return Object.keys(this.s.album).length}setPenuh(e){let t=Object.keys(this.s.album).length;return(this._sn!==t||this._ss!==this.s)&&(this._sn=t,this._ss=this.s,this._set={}),this._set[e]??=p.filter(t=>t.set===e).every(e=>this.s.album[e.id])}indah(){let e=0;for(let[t,n]of Object.entries(this.s.punya.dekor))for(let r of n)e+=c[t]?.isi[r]?.n||0;for(let[,t]of this.kamar())e+=Math.floor((t.l-1)/5)+(t.th===`klasik`?0:1);return e}rating(){return Math.round(this.s.nilai*10)/10}kaliCabang(){return 1+this.s.cabang*.75}kali(){return e[this.s.bintang].kali*(1+this.indah()*.01)*(.6+this.s.nilai*.1)*this.kaliCabang()*(this.setPenuh(`kerja`)?1.15:1)}bayar(e){let t=this.s.bay[e];return Math.round(42e3*1.165**(t.l-1)*(1+.05*T(e))*(t.th===`klasik`?1:1.12)*this.kali())}hasilFas(t,n){return Math.round(a[t].dapat*1.26**(n-1)*(.6+this.s.nilai*.1)*(1+this.indah()*.005)*e[this.s.bintang].kali*this.kaliCabang())}hargaNaik(e){let t=this.s.bay[e];return t.t===`kamar`?M(C(t.l)):M(w(t.t,t.l))}maksLv(e){return this.s.bay[e].t===`kamar`?25:10}hargaKamar(){return M(16e4*2.6**Math.max(0,this.jmlKamar()-1))}hargaLantai(e=this.s.lantai+1){return M(2e5*4.9**(e-2))}hargaStaf(e){return M(o[e].dasar*o[e].naik**this.s.staf[e])}bayKosong(){let e=[];for(let t=1;t<=this.s.lantai;t++)for(let n of S)this.s.bay[t+n]||e.push(t+n);return e}jamEmas(){return this.emasExtra>0||this.s.t>=95&&this.s.t<95+this.lamaEmas()}lamaEmas(){return 34*(this.setPenuh(`langit`)?1.3:1)}siapBintang(){let e=t[this.s.bintang+1];return!!e&&e.every(([,e])=>{let[t,n]=e(this);return t>=n})}jalan(e){return 3.2+.32*e}pakaiUang(e){return this.s.uang<e?!1:(this.s.uang-=e,!0)}pakaiKunci(e){return this.s.kunci<e?!1:(this.s.kunci-=e,!0)}terima(e,t){return e=Math.round(e),this.s.uang+=e,this.s.total+=e,t||(this.masukU+=e),e}catat(e,t=1){this.s.stat[e]=(this.s.stat[e]||0)+t;let n=this.s.harian;n&&(n.n[e]=(n.n[e]||0)+t)}acakLook(){let e=this.r,t=t=>t[Math.floor(e()*t.length)];return{kulit:t([`#f0c49c`,`#dca274`,`#c68a5e`,`#a86c42`,`#e8b48c`]),rambut:t([`#2a2220`,`#3a2a22`,`#5a3a2a`,`#1f1a1a`,`#7a4a2a`,`#8a8a8a`]),gaya:Math.floor(e()*5),baju:t([`#e0605a`,`#3f8f8a`,`#f0b83d`,`#5a78c0`,`#d98aa0`,`#7aa35a`,`#f4efe4`,`#8a5fa8`,`#e8834a`]),celana:t([`#3b3f4a`,`#5a4a3a`,`#2f3550`,`#8a7a5f`,`#4f6d8f`]),aks:e()<.16?t([`kacamata`,`topi`,`ransel`]):null}}pilihIstimewa(){let e=this.s,t=e.harian;if(t&&!t.tamuDatang)return p.find(e=>e.id===t.tamu);let n=p.filter(t=>t.b<=e.bintang),r=n.filter(t=>!e.album[t.id]),i=r.length&&this.r()<.72?r:n,a=i.map(e=>[0,10,6,3,1.4][e.r]),o=this.r()*a.reduce((e,t)=>e+t,0);for(let e=0;e<i.length;e++)if((o-=a[e])<=0)return i[e];return i[0]}datang(e){let t=this.s,n=this.r,r=null,i=[];if(e?r=e:t.stat.masuk>=4&&this.tundaIstimewa<=0&&(r=this.pilihIstimewa(),this.tundaIstimewa=(50+this.jmlAlbum()*15)/(1+t.staf.pasar*.07)+n()*30),r&&this.tamu.some(e=>e.al===r.id)&&(r=null),r)i=r.w.slice(),t.harian&&r.id===t.harian.tamu&&(t.harian.tamuDatang=1);else if(t.stat.masuk>=3&&n()<.75){let e=[`rendah`,`hemat`,`tenang`];t.lantai>=2&&e.push(`tinggi`,`tinggi`),this.punyaFas(`kafe`)&&e.push(`kafe`),this.lvTinggi()>=6&&e.push(`mewah`);let r=t.punya.tema.filter(e=>e!==`klasik`);r.length&&e.push(`tema:`+r[Math.floor(n()*r.length)]),i=[e[Math.floor(n()*e.length)]]}let a={id:this.idTamu++,nama:r?r.nama:d[Math.floor(n()*d.length)],al:r?.id||null,w:i,l:r?r.l:this.acakLook(),f:`datang`,t:0,d:t.stat.masuk?3.4:1.2,sat:72,sabar:r?90:48,tunggu:0,bay:null,req:null};return this.tamu.push(a),this.kabar(`datang`,{id:a.id,al:a.al}),a}antrean(){return this.tamu.filter(e=>e.f===`antre`||e.f===`datang`)}kamarSiap(){return this.kamar().filter(([,e])=>!e.g&&!e.kotor).map(([e])=>e)}cocokSatu(e,t){let n=this.s.bay[t],r=T(t),i=this.s;return e===`tinggi`?r>1&&r>=Math.ceil((i.lantai+1)*.6):e===`rendah`?r<=Math.max(1,Math.floor((i.lantai+1)*.4)):e===`tenang`?!S.some(e=>i.bay[r+e]&&i.bay[r+e].t!==`kamar`):e===`kafe`?this.fas().some(([e,t])=>t.t===`kafe`&&Math.abs(T(e)-r)<=1):e===`mewah`?n.l>=Math.max(6,this.lvTinggi()*.8):e===`hemat`?n.l<=Math.max(3,this.lvTinggi()*.6):!e.startsWith(`tema:`)||n.th===e.slice(5)}cocok(e,t){return e.w.length?e.w.filter(e=>this.cocokSatu(e,t)).length/e.w.length:1}terbaik(e){let t=null,n=-1;for(let r of this.kamarSiap()){let i=this.cocok(e,r)*1e3+this.s.bay[r].l*(e.w.includes(`hemat`)?-1:1);(t===null||i>n)&&(n=i,t=r)}return t}masuk(e,t,n){let r=this.tamu.find(t=>t.id===e),i=this.s.bay[t];if(!r||r.f!==`antre`||!i||i.t!==`kamar`||i.g||i.kotor)return!1;let a=this.cocok(r,t);return r.w.length&&(r.sat+=a===1?24:a>0?8:-14,a===1&&this.catat(`cocok`)),r.sat-=Math.min(20,r.tunggu/3),n||(r.sat+=4),r.bay=t,i.g=r.id,r.f=`keKamar`,r.t=0,r.d=this.jalan(T(t)),r.cocok=a,this.catat(`masuk`),r.al&&this.catat(`istimewa`),this.kabar(`masuk`,{id:e,k:t,c:a,oto:n}),n||this.naikCombo(),!0}mulaiInap(e){let t=this.s.stat.masuk<=1;e.f=`inap`,e.t=0,e.d=t?15:24+this.r()*12,e.reqDi=t?2.5:3+this.r()*6,e.reqSisa=t?1:this.r()<.35?2:1;let n=this.fas();e.fasDi=!t&&n.length&&this.r()<.4+n.length*.07?10+this.r()*6:1e9}naikCombo(){this.combo=this.comboT>0?this.combo+1:1,this.comboT=7,this.combo>this.s.stat.comboMaks&&(this.s.stat.comboMaks=this.combo);let e=this.s.harian;e&&this.combo>(e.n.comboMaks||0)&&(e.n.comboMaks=this.combo),this.combo>1&&this.kabar(`combo`,{n:this.combo})}kaliCombo(){return 1+Math.min(10,Math.max(0,this.combo-1))*.1}kaliTip(){return(this.jamEmas()?2:1)*this.boost.tip[0]*(this.setPenuh(`seni`)?1.4:1)}layani(e,t){let n=this.s.bay[e],r=n&&this.tamu.find(e=>e.id===n.g);if(!r||!r.req)return!1;r.sat=Math.min(100,r.sat+(t?7:12)),r.req=null,this.catat(`layan`),t||this.naikCombo();let i=this.terima(this.bayar(e)*.22*this.kaliTip()*(t?.7:this.kaliCombo()));return this.kabar(`layan`,{k:e,u:i,oto:t}),!0}bersih(e,t){let n=this.s.bay[e];if(!n||!n.kotor)return!1;let r=this.terima((n.tip||0)*(t?.8:this.kaliCombo()));return n.kotor=0,n.tip=0,n.bt=0,this.catat(`bersih`),t||this.naikCombo(),this.kabar(`bersih`,{k:e,u:r,oto:t}),!0}keluar(e){let t=e.bay,n=this.s.bay[t],r=x(e.sat,5,100),i=this.terima(this.bayar(t)*(e.al?1.6:1));if(n.g=null,n.kotor=1,n.bt=0,n.tip=Math.round(i*.4*(r/100)**2*this.kaliTip()),this.s.nilai=x(this.s.nilai+(1+r/25-this.s.nilai)*.035,1,5),r>=80&&this.catat(`puas`),e.f=`pulang`,e.t=0,e.d=this.jalan(T(t))+2.4,e.hati=Math.ceil(r/20),this.kabar(`bayar`,{k:t,u:i,hati:e.hati,id:e.id}),e.al){let t=this.s.album[e.al],n=p.find(t=>t.id===e.al),r=this.s.album[e.al]||{n:0,h:0};r.n++,r.h=Math.max(r.h,e.hati),this.s.album[e.al]=r;let i=this.s.harian&&e.al===this.s.harian.tamu&&!this.s.harian.tamuOk,a=t?0:n.r;i&&(this.s.harian.tamuOk=1,a+=2,this.poinMinggu(20)),this.s.kunci+=a,(!t||i)&&this.kabar(`album`,{al:e.al,baru:!t,spesial:i,ku:a})}}ambilLentera(e){let t=this.lentera.findIndex(t=>t.id===e);if(t<0)return!1;let n=this.lentera[t];return this.lentera.splice(t,1),this.catat(`lentera`),this.naikCombo(),this.poinMinggu(1),n.kunci?(this.s.kunci++,this.kabar(`lentera`,{id:e,ku:1})):this.kabar(`lentera`,{id:e,u:this.terima((this.s.rata*1.6+5e3)*this.kaliCombo(),!0)}),!0}bangun(e,t){let n=this.s;if(n.bay[e])return!1;if(t===`kamar`){if(!this.pakaiUang(this.hargaKamar()))return!1;n.bay[e]={t:`kamar`,l:1,th:`klasik`,g:null}}else{let r=a[t];if(!r||n.bintang<r.bintang||this.punyaFas(t)||!!r.luar!=(e===`P`)||!this.pakaiUang(r.harga))return!1;n.bay[e]={t,l:1,g:null}}return this.kabar(`bangun`,{k:e,tipe:t}),!0}naik(e){let t=this.s.bay[e];return!t||t.l>=this.maksLv(e)||!this.pakaiUang(this.hargaNaik(e))?!1:(t.l++,this.catat(`naik`),this.kabar(`naik`,{k:e,l:t.l}),!0)}pindah(e,t){let n=this.s;if(e===`P`||t===`P`||e===t||T(t)>n.lantai)return!1;let r=n.bay[e],i=n.bay[t];if(!r||r.g||i?.g)return!1;n.bay[t]=r,i?n.bay[e]=i:delete n.bay[e];for(let n of this.tamu)n.fas===e?n.fas=t:n.fas===t&&(n.fas=e);return this.kabar(`pindah`,{a:e,b:t}),!0}nilaiBongkar(e){let t=this.s.bay[e],n=t.t===`kamar`,r=n?8e4:a[t.t].harga*.5;for(let e=1;e<t.l;e++)r+=.5*(n?C(e):w(t.t,e));return M(r)}bisaBongkar(e){let t=this.s.bay[e];return!!t&&e!==`P`&&!t.g&&!(t.t===`kamar`&&this.jmlKamar()<2)&&!this.tamu.some(t=>t.fas===e&&[`keFas`,`diFas`].includes(t.f))}bongkar(e){if(!this.bisaBongkar(e))return!1;let t=this.nilaiBongkar(e);return delete this.s.bay[e],this.s.uang+=t,this.kabar(`bongkar`,{k:e,u:t}),!0}beliTema(e){let t=i[e],n=this.s.punya.tema;return n.includes(e)?!0:this.s.bintang<t.bintang||!(t.kunci?this.pakaiKunci(t.kunci):this.pakaiUang(t.harga))?!1:(n.push(e),this.kabar(`beli`,{nama:t.nama}),!0)}pasangTema(e,t){let n=this.s.bay[e];return!n||n.t!==`kamar`||!this.s.punya.tema.includes(t)?!1:(n.th=t,this.kabar(`tema`,{k:e,id:t}),!0)}punyaDekor(e,t){return c[e].isi[t].n===0||(this.s.punya.dekor[e]||[]).includes(t)}beliDekor(e,t){let n=c[e].isi[t],r=this.s;if(!n)return!1;if(!this.punyaDekor(e,t)){if(r.bintang<(n.bintang||1)||!(n.kunci?this.pakaiKunci(n.kunci):this.pakaiUang(n.harga)))return!1;(r.punya.dekor[e]||=[]).push(t),this.kabar(`dekorBaru`,{kat:e,id:t})}return r.pakai[e]=t,this.kabar(`dekor`,{kat:e,id:t}),!0}tambahLantai(){let t=this.s;return t.lantai>=e[t.bintang].lantai||!this.pakaiUang(this.hargaLantai())?!1:(t.lantai++,this.kabar(`lantai`,{n:t.lantai}),!0)}rekrut(e){let t=this.s;return t.staf[e]>=10||!this.pakaiUang(this.hargaStaf(e))?!1:(t.staf[e]++,this.kabar(`staf`,{id:e,l:t.staf[e]}),!0)}naikBintang(){if(!this.siapBintang())return!1;let t=this.s;return t.bintang++,t.puncak=Math.max(t.puncak||1,t.bintang),t.kunci+=e[t.bintang].kunci,this.kabar(`bintang`,{n:t.bintang}),!0}undang(){let e=this.s;if(this.antrean().length>5)return null;let t=p.filter(t=>t.b<=e.bintang&&!this.tamu.some(e=>e.al===t.id)),n=t.filter(t=>!e.album[t.id]),r=n.length?n:t;return!r.length||!this.pakaiKunci(5)?null:this.datang(r[Math.floor(this.r()*r.length)])}panggilEmas(){return this.jamEmas()||!this.pakaiKunci(2)?!1:(this.emasExtra=this.lamaEmas(),!0)}bisaCabang(){return this.s.bintang>=5}bukaCabang(){if(!this.bisaCabang())return!1;let e=this.s,t=A();for(let n of[`kunci`,`album`,`punya`,`stat`,`harian`,`mingguan`,`hadiah`,`tanda`,`umur`,`buat`,`kejadianLalu`,`total`,`puncak`])t[n]=e[n];return t.pakai=e.pakai,t.cabang=e.cabang+1,t.kunci+=10,t.misi=3,t.intro=!0,t.uang=6e5,t.nilai=e.nilai,t.skorLama=Math.max(e.skorLama||0,this.nilaiHotel()),this.s=t,this.tamu=[],this.lentera=[],this.combo=0,this.kejadian=null,this.emasExtra=0,this.boost={datang:[1,0],tip:[1,0]},this.tamuHarianLagi(t.harian?.tamu),this.kabar(`cabang`,{n:t.cabang}),!0}tempat(){return b[this.s.cabang%b.length]}nilaiHotel(){return Math.round(this.s.total)}misi(){return h[this.s.misi]||null}misiSiap(){let e=this.misi();if(!e)return!1;let[t,n]=e.c(this);return t>=n}klaimMisi(){if(!this.misiSiap())return!1;let e=this.misi();return this.terima(e.r*this.kaliCabang(),!0),this.s.kunci+=e.k||0,this.s.misi++,this.kabar(`misi`,{u:e.r*this.kaliCabang(),ku:e.k||0}),!0}cekHari(e=new Date(this.kini())){let t=this.s,n=O(e),r=k(e);if(t.mingguan&&t.mingguan.id===r||(t.mingguan={id:r,p:0,a:0}),t.harian&&t.harian.tgl===n)return!1;let i=E(D(n)),a=g.slice(),o=[];for(;o.length<3;){let e=a.splice(Math.floor(i()*a.length),1)[0];o.push({id:e.id,n:e.n[t.bintang>=4?2:+(t.bintang>=2)],ok:0})}let s=p.filter(e=>e.b<=t.bintang);return t.harian={tgl:n,m:o,n:{},peti:0,tamu:s[Math.floor(i()*s.length)].id,tamuDatang:0,tamuOk:0},!0}misiHarian(){return this.s.harian.m.map(e=>{let t=g.find(t=>t.id===e.id);return{...e,teks:t.t(e.n),a:Math.min(e.n,this.s.harian.n[t.s]||0)}})}klaimHarian(e){let t=this.s.harian.m[e],n=this.misiHarian()[e];if(t.ok||n.a<n.n)return!1;t.ok=1,this.s.kunci++;let r=this.terima(this.s.rata*60+3e4,!0);return this.poinMinggu(15),this.kabar(`hadiah`,{u:r,ku:1}),!0}klaimPeti(){let e=this.s.harian;if(e.peti||!e.m.every(e=>e.ok))return!1;e.peti=1,this.s.kunci+=3;let t=this.terima(this.s.rata*180+8e4,!0);return this.poinMinggu(15),this.kabar(`hadiah`,{u:t,ku:3}),!0}poinMinggu(e){this.s.mingguan.p+=e}klaimMinggu(){let e=this.s.mingguan,t=v[e.a];return!t||e.p<t[0]?!1:(e.a++,this.s.kunci+=t[1],this.kabar(`hadiah`,{ku:t[1]}),!0)}bisaHadiah(){return this.s.hadiah.tgl!==O(new Date(this.kini()))}ambilHadiah(){if(!this.bisaHadiah())return null;let e=this.s.hadiah,t=_[e.ke%7];e.tgl=O(new Date(this.kini())),e.ke++,this.s.kunci+=t.k||0;let n=t.m?this.terima(this.s.rata*t.m+1e5,!0):0;return this.kabar(`hadiah`,{u:n,ku:t.k||0}),{u:n,k:t.k||0}}ajukan(){let e=this.s,t=y.filter(t=>t.b<=e.bintang&&!e.kejadianLalu.slice(-5).includes(t.id)&&!(t.sekali&&e.tanda[t.id+`_ok`]));t.length&&(this.kejadian=t[Math.floor(this.r()*t.length)],this.kabar(`kejadian`,{id:this.kejadian.id}))}efekUang(e){let t=Math.round((this.s.rata*Math.abs(e)+Math.abs(e)*900)*Math.sign(e));return t<0?-Math.min(this.s.uang,-t):t}jawab(e){let t=this.kejadian;if(!t)return null;let n=t.o[e],r=n.e,i=this.s,a=0;return this.kejadian=null,i.kejadianLalu.push(t.id),i.kejadianLalu.length>12&&i.kejadianLalu.shift(),i.tanda[t.id+`_ok`]=1,r.m&&(a=this.efekUang(r.m),a>0?this.terima(a,!0):i.uang+=a),r.k&&(i.kunci+=r.k),r.rt&&(i.nilai=x(i.nilai+r.rt,1,5)),r.datang&&(this.boost.datang=r.datang.slice()),r.tip&&(this.boost.tip=r.tip.slice()),r.tanda&&(i.tanda[r.tanda]=1),this.kabar(`jawab`,{tanda:r.tanda}),{teks:n.h,u:a,e:r}}pulang(e){let t=this.s.staf.manajer,n=Math.min(e,(t?4+t:2)*3600);return e<90?null:{u:Math.round(this.s.rata*n*(t?.1+t*.02:.08)),d:n,penuh:e>n}}tick(e){let t=this.s;t.umur+=e,t.t=(t.t+e)%190,this.emasExtra>0&&(this.emasExtra-=e),this.comboT>0&&(this.comboT-=e)<=0&&(this.combo=0);for(let t of Object.values(this.boost))t[1]>0&&(t[1]-=e)<=0&&(t[0]=1);let n=this.jamEmas();if(n!==this.wasEmas&&(this.wasEmas=n,n&&(this.catat(`emas`),this.tLentera=1),this.kabar(n?`emasMulai`:`emasUsai`)),n&&(this.tLentera-=e)<=0&&this.lentera.length<7){this.tLentera=1.5+this.r()*1.3;let e={id:this.idL++,x:this.r(),y:this.r(),t:0,d:9+this.r()*3,kunci:t.stat.lentera>6&&this.r()<.035};this.lentera.push(e),this.kabar(`lenteraBaru`,{id:e.id})}for(let t=this.lentera.length;t--;){let n=this.lentera[t];n.t+=e,n.t>n.d&&(this.lentera.splice(t,1),this.kabar(`lenteraHilang`,{id:n.id}))}if(this.masukT+=e,this.masukT>=20){let e=this.masukU/this.masukT;t.rata=Math.max(400,t.rata+(e-t.rata)*.18),this.masukT=this.masukU=0}!this.kejadian&&t.stat.masuk>6&&(t.kejadianT-=e)<=0&&(t.kejadianT=170+this.r()*110,this.ajukan()),this.tundaIstimewa-=e,this.tDatang-=e;let r=this.jmlKamar();if(this.tDatang<=0){this.antrean().length<Math.min(6,2+Math.ceil(r/3))&&!(t.stat.masuk===0&&this.tamu.length)&&this.datang();let e=(1+t.staf.pasar*.08)*this.boost.datang[0]*(this.setPenuh(`jalan`)?1.15:1);this.tDatang=x(38/(r+.6)/e,1.1,13)*(.75+this.r()*.5),t.stat.masuk<2&&(this.tDatang=7)}if(t.staf.resep&&(this.tResep-=e)<=0){this.tResep=.4;let e=this.tamu.find(e=>e.f===`antre`&&e.tunggu>1.2&&!e.dipilih),n=e&&this.terbaik(e);n&&(this.masuk(e.id,n,!0),this.tResep=6.5*.84**(t.staf.resep-1))}if(t.staf.bersih){let n=1+Math.floor((t.staf.bersih-1)/3),r=7*.86**(t.staf.bersih-1),i=this.kamar().filter(([,e])=>e.kotor).sort((e,t)=>(t[1].bt||0)-(e[1].bt||0));for(let[t,a]of i){if(n--<=0)break;a.bt=(a.bt||0)+e/r,a.bt>=1&&this.bersih(t,!0)}}for(let t=this.tamu.length;t--;)this.tickTamu(this.tamu[t],e,t)}tickTamu(e,t,n){let r=this.s;if(e.t+=t,e.f===`datang`)e.t>=e.d&&(e.f=`antre`,e.t=0,this.kabar(`antre`,{id:e.id}));else if(e.f===`antre`)e.tunggu+=t,e.tunggu>e.sabar&&r.stat.masuk>0&&!e.dipilih&&(e.f=`pergi`,e.t=0,e.d=3,r.nilai=x(r.nilai-.03,1,5),this.tamuHarianLagi(e.al),this.kabar(`kabur`,{id:e.id}));else if(e.f===`keKamar`)e.t>=e.d&&(this.mulaiInap(e),this.kabar(`sampai`,{k:e.bay,id:e.id,c:e.cocok}));else if(e.f===`inap`){if(e.req){e.req.t+=t;let n=r.staf.layan;n&&e.req.t>6*.84**(n-1)?this.layani(e.bay,!0):e.req.t>e.req.d&&(e.req=null,e.sat-=14,this.kabar(`bosan`,{k:e.bay}))}else if(e.reqSisa>0&&e.t>e.reqDi&&e.t<e.d-6){e.reqSisa--,e.reqDi=e.t+8+this.r()*6;let t=Object.keys(l);e.req={j:t[Math.floor(this.r()*t.length)],t:0,d:r.stat.layan<2?60:15},this.kabar(`minta`,{k:e.bay})}if(e.t>e.fasDi&&!e.req){let t=this.fas();if(t.length){let[n,r]=t[Math.floor(this.r()*t.length)];e.fas=n,e.sisa=e.d-e.t,e.fasDi=1e9,e.f=`keFas`,e.t=0,e.d=2.4+.3*Math.abs(T(n)-T(e.bay))+(n===`P`?1.6:0);return}}e.t>=e.d&&!(e.req&&r.stat.layan===0)&&(e.req=null,this.keluar(e))}else if(e.f===`keFas`)e.t>=e.d&&(e.lama=e.d,e.f=`diFas`,e.t=0,e.d=5.5);else if(e.f===`diFas`){if(e.t>=e.d){let t=r.bay[e.fas];if(t&&t.t!==`kamar`){let n=this.terima(this.hasilFas(t.t,t.l)*(this.jamEmas()?1.5:1));e.sat=Math.min(100,e.sat+6),this.kabar(`fas`,{k:e.fas,u:n})}e.f=`balik`,e.t=0,e.d=e.lama}}else e.f===`balik`?e.t>=e.d&&(e.f=`inap`,e.t=0,e.d=Math.max(3,e.sisa),e.reqSisa=0):e.t>=e.d&&(this.tamu.splice(n,1),this.kabar(`hilang`,{id:e.id}))}simpan(){return this.s.akhir=this.kini(),JSON.stringify(this.s,(e,t)=>e===`g`||e===`bt`?void 0:t)}};function ee(t){try{let n=JSON.parse(t);if(!n||n.v!==1||!n.bay)return null;let r=A(),o={...r,...n,stat:{...r.stat,...n.stat},staf:{...r.staf,...n.staf},pakai:{...r.pakai,...n.pakai},punya:{...r.punya,...n.punya},album:{...n.album},tanda:{...n.tanda}};for(let e of[`uang`,`kunci`,`total`,`nilai`,`rata`,`t`,`umur`,`misi`,`cabang`])(!Number.isFinite(o[e])||o[e]<0)&&(o[e]=r[e]);o.nilai=x(o.nilai,1,5),o.bintang=x(Math.floor(o.bintang)||1,1,6),o.lantai=x(Math.floor(o.lantai)||1,1,e[o.bintang].lantai);let s={};for(let[e,t]of Object.entries(n.bay)){if(!t||!(e===`P`?t.t===`kolam`:/^\d+[LR]$/.test(e)&&T(e)>=1&&T(e)<=o.lantai&&(t.t===`kamar`||a[t.t]&&!a[t.t].luar)))continue;let n=t.t===`kamar`;s[e]={...t,l:x(Math.floor(t.l)||1,1,n?25:10)},n&&!i[t.th]&&(s[e].th=`klasik`)}o.bay=Object.values(s).some(e=>e.t===`kamar`)?s:{...s,"1L":r.bay[`1L`]};for(let e of Object.keys(o.pakai))c[e]?.isi[o.pakai[e]]||(o.pakai[e]=r.pakai[e]);for(let e of Object.keys(o.pakai))c[e]||delete o.pakai[e];for(let e of Object.keys(o.album))p.some(t=>t.id===e)||delete o.album[e];return o.punya.tema=[...new Set([`klasik`,...o.punya.tema||[]])].filter(e=>i[e]),!o.harian||p.some(e=>e.id===o.harian.tamu)&&o.harian.m?.every(e=>g.some(t=>t.id===e.id))||(o.harian=null),o}catch{return null}}function M(e){let t=10**Math.max(0,Math.floor(Math.log10(e))-1);return Math.round(e/t)*t}var te=[[1e15,`kuad`],[1e12,`T`],[1e9,`M`],[1e6,`jt`],[1e3,`rb`]];function N(e,t){e=Math.round(e);let n=Math.abs(e),r=String(n);for(let[e,t]of te)if(n>=e){let i=n/e;r=(i>=100?Math.floor(i):Math.floor(i*10)/10).toString().replace(`.`,`,`)+` `+t;break}return(e<0?`-`:``)+(t?``:`Rp `)+r}var P=1e3,ne=1001,re=1002,ie=1003,ae=1004,oe=1005,se=1006,ce=1007,le=1008,F=1009,ue=1010,de=1011,fe=1012,pe=1013,me=1014,he=1015,ge=1016,_e=1017,ve=1018,ye=1020,be=35902,xe=35899,Se=1021,Ce=1022,we=1023,Te=1026,Ee=1027,De=1028,Oe=1029,ke=1030,Ae=1031,je=1033,Me=33776,Ne=33777,I=33778,Pe=33779,Fe=35840,Ie=35841,L=35842,Le=35843,R=36196,z=37492,Re=37496,ze=37488,Be=37489,Ve=37490,He=37491,Ue=37808,We=37809,Ge=37810,Ke=37811,qe=37812,Je=37813,Ye=37814,Xe=37815,Ze=37816,Qe=37817,$e=37818,et=37819,tt=37820,nt=37821,rt=36492,it=36494,at=36495,ot=36283,st=36284,ct=36285,lt=36286,ut=2300,dt=2301,ft=2302,pt=2303,mt=2400,ht=2401,gt=2402,_t=3200,vt=`srgb`,yt=`srgb-linear`,bt=`linear`,xt=`srgb`,St=7680,Ct=35044,wt=35048,Tt=2e3;function Et(e){for(let t=e.length-1;t>=0;--t)if(e[t]>=65535)return!0;return!1}function Dt(e){return ArrayBuffer.isView(e)&&!(e instanceof DataView)}function Ot(e){return document.createElementNS(`http://www.w3.org/1999/xhtml`,e)}function kt(){let e=Ot(`canvas`);return e.style.display=`block`,e}var At={};function jt(...e){let t=`THREE.`+e.shift();console.log(t,...e)}function Mt(e){let t=e[0];if(typeof t==`string`&&t.startsWith(`TSL:`)){let t=e[1];t&&t.isStackTrace?e[0]+=` `+t.getLocation():e[1]=`Stack trace not available. Enable "THREE.Node.captureStackTrace" to capture stack traces.`}return e}function B(...e){e=Mt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.warn(n.getError(t)):console.warn(t,...e)}}function V(...e){e=Mt(e);let t=`THREE.`+e.shift();{let n=e[0];n&&n.isStackTrace?console.error(n.getError(t)):console.error(t,...e)}}function Nt(...e){let t=e.join(` `);t in At||(At[t]=!0,B(...e))}function Pt(e,t,n){return new Promise(function(r,i){function a(){switch(e.clientWaitSync(t,e.SYNC_FLUSH_COMMANDS_BIT,0)){case e.WAIT_FAILED:i();break;case e.TIMEOUT_EXPIRED:setTimeout(a,n);break;default:r()}}setTimeout(a,n)})}var Ft={0:0,2:6,4:4,3:5,1:1,6:2,7:7,5:3},It=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n!==void 0&&n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let e=r.indexOf(t);e!==-1&&r.splice(e,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let t=n.slice(0);for(let n=0,r=t.length;n<r;n++)t[n].call(this,e);e.target=null}}},Lt=`00.01.02.03.04.05.06.07.08.09.0a.0b.0c.0d.0e.0f.10.11.12.13.14.15.16.17.18.19.1a.1b.1c.1d.1e.1f.20.21.22.23.24.25.26.27.28.29.2a.2b.2c.2d.2e.2f.30.31.32.33.34.35.36.37.38.39.3a.3b.3c.3d.3e.3f.40.41.42.43.44.45.46.47.48.49.4a.4b.4c.4d.4e.4f.50.51.52.53.54.55.56.57.58.59.5a.5b.5c.5d.5e.5f.60.61.62.63.64.65.66.67.68.69.6a.6b.6c.6d.6e.6f.70.71.72.73.74.75.76.77.78.79.7a.7b.7c.7d.7e.7f.80.81.82.83.84.85.86.87.88.89.8a.8b.8c.8d.8e.8f.90.91.92.93.94.95.96.97.98.99.9a.9b.9c.9d.9e.9f.a0.a1.a2.a3.a4.a5.a6.a7.a8.a9.aa.ab.ac.ad.ae.af.b0.b1.b2.b3.b4.b5.b6.b7.b8.b9.ba.bb.bc.bd.be.bf.c0.c1.c2.c3.c4.c5.c6.c7.c8.c9.ca.cb.cc.cd.ce.cf.d0.d1.d2.d3.d4.d5.d6.d7.d8.d9.da.db.dc.dd.de.df.e0.e1.e2.e3.e4.e5.e6.e7.e8.e9.ea.eb.ec.ed.ee.ef.f0.f1.f2.f3.f4.f5.f6.f7.f8.f9.fa.fb.fc.fd.fe.ff`.split(`.`),Rt=Math.PI/180,zt=180/Math.PI;function Bt(){let e=Math.random()*0xffffffff|0,t=Math.random()*0xffffffff|0,n=Math.random()*0xffffffff|0,r=Math.random()*0xffffffff|0;return(Lt[e&255]+Lt[e>>8&255]+Lt[e>>16&255]+Lt[e>>24&255]+`-`+Lt[t&255]+Lt[t>>8&255]+`-`+Lt[t>>16&15|64]+Lt[t>>24&255]+`-`+Lt[n&63|128]+Lt[n>>8&255]+`-`+Lt[n>>16&255]+Lt[n>>24&255]+Lt[r&255]+Lt[r>>8&255]+Lt[r>>16&255]+Lt[r>>24&255]).toLowerCase()}function H(e,t,n){return Math.max(t,Math.min(n,e))}function Vt(e,t){return(e%t+t)%t}function Ht(e,t,n){return(1-n)*e+n*t}function Ut(e){return 2**Math.floor(Math.log2(e))}function Wt(e){switch(e.constructor){case Uint32Array:return 0xffffffff;case Uint16Array:return 65535;case Uint8Array:case Uint8ClampedArray:return 255;case Int32Array:return 0x7fffffff;case Int16Array:return 32767;case Int8Array:return 127;default:return}}function Gt(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.max(e/n,-1)}function Kt(e,t){if(t.constructor===Float32Array||typeof Float16Array<`u`&&t.constructor===Float16Array)return e;let n=Wt(t);if(n===void 0)throw Error(`THREE.MathUtils: Invalid component type.`);return Math.round(e*n)}var U=class{static{this.prototype.isVector2=!0}constructor(e=0,t=0){this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw Error(`THREE.Vector2: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw Error(`THREE.Vector2: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),i=this.x-e.x,a=this.y-e.y;return this.x=i*n-a*r+e.x,this.y=i*r+a*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,i,a,o){let s=n[r+0],c=n[r+1],l=n[r+2],u=n[r+3],d=i[a+0],f=i[a+1],p=i[a+2],m=i[a+3];if(u!==m||s!==d||c!==f||l!==p){let e=s*d+c*f+l*p+u*m;e<0&&(d=-d,f=-f,p=-p,m=-m,e=-e);let t=1-o;if(e<.9995){let n=Math.acos(e),r=Math.sin(n);t=Math.sin(t*n)/r,o=Math.sin(o*n)/r,s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o}else{s=s*t+d*o,c=c*t+f*o,l=l*t+p*o,u=u*t+m*o;let e=1/Math.sqrt(s*s+c*c+l*l+u*u);s*=e,c*=e,l*=e,u*=e}}e[t]=s,e[t+1]=c,e[t+2]=l,e[t+3]=u}static multiplyQuaternionsFlat(e,t,n,r,i,a){let o=n[r],s=n[r+1],c=n[r+2],l=n[r+3],u=i[a],d=i[a+1],f=i[a+2],p=i[a+3];return e[t]=o*p+l*u+s*f-c*d,e[t+1]=s*p+l*d+c*u-o*f,e[t+2]=c*p+l*f+o*d-s*u,e[t+3]=l*p-o*u-s*d-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,i=e._z,a=e._order,o=Math.cos,s=Math.sin,c=o(n/2),l=o(r/2),u=o(i/2),d=s(n/2),f=s(r/2),p=s(i/2);switch(a){case`XYZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`YXZ`:this._x=d*l*u+c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`ZXY`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u-d*f*p;break;case`ZYX`:this._x=d*l*u-c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u+d*f*p;break;case`YZX`:this._x=d*l*u+c*f*p,this._y=c*f*u+d*l*p,this._z=c*l*p-d*f*u,this._w=c*l*u-d*f*p;break;case`XZY`:this._x=d*l*u-c*f*p,this._y=c*f*u-d*l*p,this._z=c*l*p+d*f*u,this._w=c*l*u+d*f*p;break;default:B(`Quaternion: .setFromEuler() encountered an unknown order: `+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],i=t[8],a=t[1],o=t[5],s=t[9],c=t[2],l=t[6],u=t[10],d=n+o+u;if(d>0){let e=.5/Math.sqrt(d+1);this._w=.25/e,this._x=(l-s)*e,this._y=(i-c)*e,this._z=(a-r)*e}else if(n>o&&n>u){let e=2*Math.sqrt(1+n-o-u);this._w=(l-s)/e,this._x=.25*e,this._y=(r+a)/e,this._z=(i+c)/e}else if(o>u){let e=2*Math.sqrt(1+o-n-u);this._w=(i-c)/e,this._x=(r+a)/e,this._y=.25*e,this._z=(s+l)/e}else{let e=2*Math.sqrt(1+u-n-o);this._w=(a-r)/e,this._x=(i+c)/e,this._y=(s+l)/e,this._z=.25*e}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(H(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x*=e,this._y*=e,this._z*=e,this._w*=e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=t._x,s=t._y,c=t._z,l=t._w;return this._x=n*l+a*o+r*c-i*s,this._y=r*l+a*s+i*o-n*c,this._z=i*l+a*c+n*s-r*o,this._w=a*l-n*o-r*s-i*c,this._onChangeCallback(),this}slerp(e,t){let n=e._x,r=e._y,i=e._z,a=e._w,o=this.dot(e);o<0&&(n=-n,r=-r,i=-i,a=-a,o=-o);let s=1-t;if(o<.9995){let e=Math.acos(o),c=Math.sin(e);s=Math.sin(s*e)/c,t=Math.sin(t*e)/c,this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this._onChangeCallback()}else this._x=this._x*s+n*t,this._y=this._y*s+r*t,this._z=this._z*s+i*t,this._w=this._w*s+a*t,this.normalize();return this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),i=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),i*Math.sin(t),i*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class{static{this.prototype.isVector3=!0}constructor(e=0,t=0,n=0){this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw Error(`THREE.Vector3: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw Error(`THREE.Vector3: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Yt.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Yt.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[3]*n+i[6]*r,this.y=i[1]*t+i[4]*n+i[7]*r,this.z=i[2]*t+i[5]*n+i[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=e.elements,a=1/(i[3]*t+i[7]*n+i[11]*r+i[15]);return this.x=(i[0]*t+i[4]*n+i[8]*r+i[12])*a,this.y=(i[1]*t+i[5]*n+i[9]*r+i[13])*a,this.z=(i[2]*t+i[6]*n+i[10]*r+i[14])*a,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,i=e.x,a=e.y,o=e.z,s=e.w,c=2*(a*r-o*n),l=2*(o*t-i*r),u=2*(i*n-a*t);return this.x=t+s*c+a*u-o*l,this.y=n+s*l+o*c-i*u,this.z=r+s*u+i*l-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,i=e.elements;return this.x=i[0]*t+i[4]*n+i[8]*r,this.y=i[1]*t+i[5]*n+i[9]*r,this.z=i[2]*t+i[6]*n+i[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,i=e.z,a=t.x,o=t.y,s=t.z;return this.x=r*s-i*o,this.y=i*a-n*s,this.z=n*o-r*a,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return Jt.copy(this).projectOnVector(e),this.sub(Jt)}reflect(e){return this.sub(Jt.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(H(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Jt=new W,Yt=new qt,G=class{static{this.prototype.isMatrix3=!0}constructor(e,t,n,r,i,a,o,s,c){this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c)}set(e,t,n,r,i,a,o,s,c){let l=this.elements;return l[0]=e,l[1]=r,l[2]=o,l[3]=t,l[4]=i,l[5]=s,l[6]=n,l[7]=a,l[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[3],s=n[6],c=n[1],l=n[4],u=n[7],d=n[2],f=n[5],p=n[8],m=r[0],h=r[3],g=r[6],_=r[1],v=r[4],y=r[7],b=r[2],x=r[5],S=r[8];return i[0]=a*m+o*_+s*b,i[3]=a*h+o*v+s*x,i[6]=a*g+o*y+s*S,i[1]=c*m+l*_+u*b,i[4]=c*h+l*v+u*x,i[7]=c*g+l*y+u*S,i[2]=d*m+f*_+p*b,i[5]=d*h+f*v+p*x,i[8]=d*g+f*y+p*S,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8];return t*a*l-t*o*c-n*i*l+n*o*s+r*i*c-r*a*s}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=l*a-o*c,d=o*s-l*i,f=c*i-a*s,p=t*u+n*d+r*f;if(p===0)return this.set(0,0,0,0,0,0,0,0,0);let m=1/p;return e[0]=u*m,e[1]=(r*c-l*n)*m,e[2]=(o*n-r*a)*m,e[3]=d*m,e[4]=(l*t-r*s)*m,e[5]=(r*i-o*t)*m,e[6]=f*m,e[7]=(n*s-c*t)*m,e[8]=(a*t-n*i)*m,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,i,a,o){let s=Math.cos(i),c=Math.sin(i);return this.set(n*s,n*c,-n*(s*a+c*o)+a+e,-r*c,r*s,-r*(-c*a+s*o)+o+t,0,0,1),this}scale(e,t){return Nt(`Matrix3: .scale() is deprecated. Use .makeScale() instead.`),this.premultiply(Xt.makeScale(e,t)),this}rotate(e){return Nt(`Matrix3: .rotate() is deprecated. Use .makeRotation() instead.`),this.premultiply(Xt.makeRotation(-e)),this}translate(e,t){return Nt(`Matrix3: .translate() is deprecated. Use .makeTranslation() instead.`),this.premultiply(Xt.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<9;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Xt=new G,Zt=new G().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Qt=new G().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function $t(){let e={enabled:!0,workingColorSpace:yt,spaces:{},convert:function(e,t,n){return this.enabled===!1||t===n||!t||!n||(this.spaces[t].transfer===`srgb`&&(e.r=en(e.r),e.g=en(e.g),e.b=en(e.b)),this.spaces[t].primaries!==this.spaces[n].primaries&&(e.applyMatrix3(this.spaces[t].toXYZ),e.applyMatrix3(this.spaces[n].fromXYZ)),this.spaces[n].transfer===`srgb`&&(e.r=tn(e.r),e.g=tn(e.g),e.b=tn(e.b))),e},workingToColorSpace:function(e,t){return this.convert(e,this.workingColorSpace,t)},colorSpaceToWorking:function(e,t){return this.convert(e,t,this.workingColorSpace)},getPrimaries:function(e){return this.spaces[e].primaries},getTransfer:function(e){return e===``?bt:this.spaces[e].transfer},getToneMappingMode:function(e){return this.spaces[e].outputColorSpaceConfig.toneMappingMode||`standard`},getLuminanceCoefficients:function(e,t=this.workingColorSpace){return e.fromArray(this.spaces[t].luminanceCoefficients)},define:function(e){Object.assign(this.spaces,e)},_getMatrix:function(e,t,n){return e.copy(this.spaces[n].fromXYZ).multiply(this.spaces[t].toXYZ)},_getDrawingBufferColorSpace:function(e){return this.spaces[e].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(e=this.workingColorSpace){return this.spaces[e].workingColorSpaceConfig.unpackColorSpace}},t=[.64,.33,.3,.6,.15,.06],n=[.2126,.7152,.0722],r=[.3127,.329];return e.define({[yt]:{primaries:t,whitePoint:r,transfer:bt,toXYZ:Zt,fromXYZ:Qt,luminanceCoefficients:n,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:t,whitePoint:r,transfer:xt,toXYZ:Zt,fromXYZ:Qt,luminanceCoefficients:n,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),e}var K=$t();function en(e){return e<.04045?e*.0773993808:(e*.9478672986+.0521327014)**2.4}function tn(e){return e<.0031308?e*12.92:1.055*e**.41666-.055}var nn,rn=class{static getDataURL(e,t=`image/png`){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>`u`)return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{nn===void 0&&(nn=Ot(`canvas`)),nn.width=e.width,nn.height=e.height;let t=nn.getContext(`2d`);e instanceof ImageData?t.putImageData(e,0,0):t.drawImage(e,0,0,e.width,e.height),n=nn}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap){let t=Ot(`canvas`);t.width=e.width,t.height=e.height;let n=t.getContext(`2d`);n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),i=r.data;for(let e=0;e<i.length;e++)i[e]=en(i[e]/255)*255;return n.putImageData(r,0,0),t}if(e.data){let t=e.data.slice(0);for(let e=0;e<t.length;e++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[e]=Math.floor(en(t[e]/255)*255):t[e]=en(t[e]);return{data:t,width:e.width,height:e.height}}return B(`ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied.`),e}},an=0,on=class{constructor(e=null){this.isTextureSource=!0,Object.defineProperty(this,"id",{value:an++}),this.uuid=Bt(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<`u`&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):typeof VideoFrame<`u`&&t instanceof VideoFrame?e.set(t.displayWidth,t.displayHeight,0):t===null?e.set(0,0,0):e.set(t.width||0,t.height||0,t.depth||0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:``},r=this.data;if(r!==null){let e;if(Array.isArray(r)){e=[];for(let t=0,n=r.length;t<n;t++)r[t].isDataTexture?e.push(sn(r[t].image)):e.push(sn(r[t]))}else e=sn(r);n.url=e}return t||(e.images[this.uuid]=n),n}};function sn(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap?rn.getDataURL(e):e.data?{data:Array.from(e.data),width:e.width,height:e.height,type:e.data.constructor.name}:(B(`Texture: Unable to serialize Texture.`),{})}var cn=0,ln=new W,un=class e extends It{constructor(t=e.DEFAULT_IMAGE,n=e.DEFAULT_MAPPING,r=ne,i=ne,a=se,o=le,s=we,c=F,l=e.DEFAULT_ANISOTROPY,u=``){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:cn++}),this.uuid=Bt(),this.name=``,this.source=new on(t),this.mipmaps=[],this.mapping=n,this.channel=0,this.wrapS=r,this.wrapT=i,this.magFilter=a,this.minFilter=o,this.anisotropy=l,this.format=s,this.internalFormat=null,this.type=c,this.offset=new U(0,0),this.repeat=new U(1,1),this.center=new U(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new G,this.generateMipmaps=!0,this.mipmapsAutoUpdate=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0,this.isPMREMTexture=!1,this.normalized=!1}get width(){return this.source.getSize(ln).x}get height(){return this.source.getSize(ln).y}get depth(){return this.source.getSize(ln).z}get image(){return this.source.data}set image(e){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.normalized=e.normalized,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.mipmapsAutoUpdate=e.mipmapsAutoUpdate,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isPMREMTexture=e.isPMREMTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){B(`Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Texture.setValues(): property '${t}' does not exist.`):r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:`Texture`,generator:`Texture.toJSON`},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,normalized:this.normalized,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,mipmapsAutoUpdate:this.mipmapsAutoUpdate,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:`dispose`})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case P:e.x-=Math.floor(e.x);break;case ne:e.x=e.x<0?0:1;break;case re:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x-=Math.floor(e.x)}if(e.y<0||e.y>1)switch(this.wrapT){case P:e.y-=Math.floor(e.y);break;case ne:e.y=e.y<0?0:1;break;case re:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y-=Math.floor(e.y)}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};un.DEFAULT_IMAGE=null,un.DEFAULT_MAPPING=300,un.DEFAULT_ANISOTROPY=1;var dn=class{static{this.prototype.isVector4=!0}constructor(e=0,t=0,n=0,r=1){this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw Error(`THREE.Vector4: index is out of range: `+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw Error(`THREE.Vector4: index is out of range: `+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w===void 0?1:e.w,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,i=this.w,a=e.elements;return this.x=a[0]*t+a[4]*n+a[8]*r+a[12]*i,this.y=a[1]*t+a[5]*n+a[9]*r+a[13]*i,this.z=a[2]*t+a[6]*n+a[10]*r+a[14]*i,this.w=a[3]*t+a[7]*n+a[11]*r+a[15]*i,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){let t=H(e.w,-1,1);this.w=2*Math.acos(t);let n=Math.sqrt(1-t*t);return n<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/n,this.y=e.y/n,this.z=e.z/n),this}setAxisAngleFromRotationMatrix(e){let t,n,r,i,a=.01,o=.1,s=e.elements,c=s[0],l=s[4],u=s[8],d=s[1],f=s[5],p=s[9],m=s[2],h=s[6],g=s[10];if(Math.abs(l-d)<a&&Math.abs(u-m)<a&&Math.abs(p-h)<a){if(Math.abs(l+d)<o&&Math.abs(u+m)<o&&Math.abs(p+h)<o&&Math.abs(c+f+g-3)<o)return this.set(1,0,0,0),this;t=Math.PI;let e=(c+1)/2,s=(f+1)/2,_=(g+1)/2,v=(l+d)/4,y=(u+m)/4,b=(p+h)/4;return e>s&&e>_?e<a?(n=0,r=.707106781,i=.707106781):(n=Math.sqrt(e),r=v/n,i=y/n):s>_?s<a?(n=.707106781,r=0,i=.707106781):(r=Math.sqrt(s),n=v/r,i=b/r):_<a?(n=.707106781,r=.707106781,i=0):(i=Math.sqrt(_),n=y/i,r=b/i),this.set(n,r,i,t),this}let _=Math.sqrt((h-p)*(h-p)+(u-m)*(u-m)+(d-l)*(d-l));return Math.abs(_)<.001&&(_=1),this.x=(h-p)/_,this.y=(u-m)/_,this.z=(d-l)/_,this.w=Math.acos((c+f+g-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=H(this.x,e.x,t.x),this.y=H(this.y,e.y,t.y),this.z=H(this.z,e.z,t.z),this.w=H(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=H(this.x,e,t),this.y=H(this.y,e,t),this.z=H(this.z,e,t),this.w=H(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(H(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fn=class extends It{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:se,depthBuffer:!0,stencilBuffer:!1,resolveColorBuffer:!0,resolveDepthBuffer:!0,resolveStencilBuffer:!0,storeMultisampledColorBuffer:!0,storeMultisampledDepthBuffer:!0,storeMultisampledStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1,useArrayDepthTexture:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new dn(0,0,e,t),this.scissorTest=!1,this.viewport=new dn(0,0,e,t),this.textures=[];let r=n.count;for(let i=0;i<r;i++)this.textures[i]=new un({width:e,height:t,depth:n.depth}),this.textures[i].isRenderTargetTexture=!0,this.textures[i].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveColorBuffer=n.resolveColorBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.storeMultisampledColorBuffer=n.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=n.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=n.storeMultisampledStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview,this.useArrayDepthTexture=n.useArrayDepthTexture}_setTextureOptions(e={}){let t={minFilter:se,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.mipmapsAutoUpdate!==void 0&&(t.mipmapsAutoUpdate=e.mipmapsAutoUpdate),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let e=0;e<this.textures.length;e++)this.textures[e].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&this._depthTexture.renderTarget===this&&(this._depthTexture.renderTarget=null),e!==null&&e.renderTarget===null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,i=this.textures.length;r<i;r++){let i=this.textures[r],a=i.images?i.images[0]:i.image;a.width=e,a.height=t,a.depth=n,i.isData3DTexture!==!0&&(i.isArrayTexture=a.depth>1)}let r=this._depthTexture;this.textures.length===0&&r!==null&&r.renderTarget===this&&(r.image.width=e,r.image.height=t,r.image.depth=n),this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let n=Object.assign({},e.textures[t].image);this.textures[t].source=new on(n)}if(this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveColorBuffer=e.resolveColorBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,this.storeMultisampledColorBuffer=e.storeMultisampledColorBuffer,this.storeMultisampledDepthBuffer=e.storeMultisampledDepthBuffer,this.storeMultisampledStencilBuffer=e.storeMultisampledStencilBuffer,e.depthTexture!==null){if(e.depthTexture.renderTarget===e){let t=e.depthTexture.clone();t.renderTarget=null,this.depthTexture=t}else this.depthTexture=e.depthTexture}else this.depthTexture=null;return this.samples=e.samples,this.multiview=e.multiview,this.useArrayDepthTexture=e.useArrayDepthTexture,this}dispose(){this.dispatchEvent({type:`dispose`})}},pn=class extends fn{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},mn=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ie,this.minFilter=ie,this.wrapR=ne,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}},hn=class extends un{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=ie,this.minFilter=ie,this.wrapR=ne,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}copy(e){return super.copy(e),this.wrapR=e.wrapR,this}},gn=class e{static{this.prototype.isMatrix4=!0}constructor(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h)}set(e,t,n,r,i,a,o,s,c,l,u,d,f,p,m,h){let g=this.elements;return g[0]=e,g[4]=t,g[8]=n,g[12]=r,g[1]=i,g[5]=a,g[9]=o,g[13]=s,g[2]=c,g[6]=l,g[10]=u,g[14]=d,g[3]=f,g[7]=p,g[11]=m,g[15]=h,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new e().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return this.determinantAffine()===0?(e.set(1,0,0),t.set(0,1,0),n.set(0,0,1),this):(e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this)}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){if(e.determinantAffine()===0)return this.identity();let t=this.elements,n=e.elements,r=1/_n.setFromMatrixColumn(e,0).length(),i=1/_n.setFromMatrixColumn(e,1).length(),a=1/_n.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*i,t[5]=n[5]*i,t[6]=n[6]*i,t[7]=0,t[8]=n[8]*a,t[9]=n[9]*a,t[10]=n[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,i=e.z,a=Math.cos(n),o=Math.sin(n),s=Math.cos(r),c=Math.sin(r),l=Math.cos(i),u=Math.sin(i);if(e.order===`XYZ`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=-s*u,t[8]=c,t[1]=n+r*c,t[5]=e-i*c,t[9]=-o*s,t[2]=i-e*c,t[6]=r+n*c,t[10]=a*s}else if(e.order===`YXZ`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e+i*o,t[4]=r*o-n,t[8]=a*c,t[1]=a*u,t[5]=a*l,t[9]=-o,t[2]=n*o-r,t[6]=i+e*o,t[10]=a*s}else if(e.order===`ZXY`){let e=s*l,n=s*u,r=c*l,i=c*u;t[0]=e-i*o,t[4]=-a*u,t[8]=r+n*o,t[1]=n+r*o,t[5]=a*l,t[9]=i-e*o,t[2]=-a*c,t[6]=o,t[10]=a*s}else if(e.order===`ZYX`){let e=a*l,n=a*u,r=o*l,i=o*u;t[0]=s*l,t[4]=r*c-n,t[8]=e*c+i,t[1]=s*u,t[5]=i*c+e,t[9]=n*c-r,t[2]=-c,t[6]=o*s,t[10]=a*s}else if(e.order===`YZX`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=i-e*u,t[8]=r*u+n,t[1]=u,t[5]=a*l,t[9]=-o*l,t[2]=-c*l,t[6]=n*u+r,t[10]=e-i*u}else if(e.order===`XZY`){let e=a*s,n=a*c,r=o*s,i=o*c;t[0]=s*l,t[4]=-u,t[8]=c*l,t[1]=e*u+i,t[5]=a*l,t[9]=n*u-r,t[2]=r*u-n,t[6]=o*l,t[10]=i*u+e}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(yn,e,bn)}lookAt(e,t,n){let r=this.elements;return Cn.subVectors(e,t),Cn.lengthSq()===0&&(Cn.z=1),Cn.normalize(),xn.crossVectors(n,Cn),xn.lengthSq()===0&&(Math.abs(n.z)===1?Cn.x+=1e-4:Cn.z+=1e-4,Cn.normalize(),xn.crossVectors(n,Cn)),xn.normalize(),Sn.crossVectors(Cn,xn),r[0]=xn.x,r[4]=Sn.x,r[8]=Cn.x,r[1]=xn.y,r[5]=Sn.y,r[9]=Cn.y,r[2]=xn.z,r[6]=Sn.z,r[10]=Cn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,i=this.elements,a=n[0],o=n[4],s=n[8],c=n[12],l=n[1],u=n[5],d=n[9],f=n[13],p=n[2],m=n[6],h=n[10],g=n[14],_=n[3],v=n[7],y=n[11],b=n[15],x=r[0],S=r[4],C=r[8],w=r[12],T=r[1],E=r[5],D=r[9],O=r[13],k=r[2],A=r[6],j=r[10],ee=r[14],M=r[3],te=r[7],N=r[11],P=r[15];return i[0]=a*x+o*T+s*k+c*M,i[4]=a*S+o*E+s*A+c*te,i[8]=a*C+o*D+s*j+c*N,i[12]=a*w+o*O+s*ee+c*P,i[1]=l*x+u*T+d*k+f*M,i[5]=l*S+u*E+d*A+f*te,i[9]=l*C+u*D+d*j+f*N,i[13]=l*w+u*O+d*ee+f*P,i[2]=p*x+m*T+h*k+g*M,i[6]=p*S+m*E+h*A+g*te,i[10]=p*C+m*D+h*j+g*N,i[14]=p*w+m*O+h*ee+g*P,i[3]=_*x+v*T+y*k+b*M,i[7]=_*S+v*E+y*A+b*te,i[11]=_*C+v*D+y*j+b*N,i[15]=_*w+v*O+y*ee+b*P,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[12],a=e[1],o=e[5],s=e[9],c=e[13],l=e[2],u=e[6],d=e[10],f=e[14],p=e[3],m=e[7],h=e[11],g=e[15],_=s*f-c*d,v=o*f-c*u,y=o*d-s*u,b=a*f-c*l,x=a*d-s*l,S=a*u-o*l;return t*(m*_-h*v+g*y)-n*(p*_-h*b+g*x)+r*(p*v-m*b+g*S)-i*(p*y-m*x+h*S)}determinantAffine(){let e=this.elements,t=e[0],n=e[4],r=e[8],i=e[1],a=e[5],o=e[9],s=e[2],c=e[6],l=e[10];return t*(a*l-o*c)-n*(i*l-o*s)+r*(i*c-a*s)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],i=e[3],a=e[4],o=e[5],s=e[6],c=e[7],l=e[8],u=e[9],d=e[10],f=e[11],p=e[12],m=e[13],h=e[14],g=e[15],_=t*o-n*a,v=t*s-r*a,y=t*c-i*a,b=n*s-r*o,x=n*c-i*o,S=r*c-i*s,C=l*m-u*p,w=l*h-d*p,T=l*g-f*p,E=u*h-d*m,D=u*g-f*m,O=d*g-f*h,k=_*O-v*D+y*E+b*T-x*w+S*C;if(k===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/k;return e[0]=(o*O-s*D+c*E)*A,e[1]=(r*D-n*O-i*E)*A,e[2]=(m*S-h*x+g*b)*A,e[3]=(d*x-u*S-f*b)*A,e[4]=(s*T-a*O-c*w)*A,e[5]=(t*O-r*T+i*w)*A,e[6]=(h*y-p*S-g*v)*A,e[7]=(l*S-d*y+f*v)*A,e[8]=(a*D-o*T+c*C)*A,e[9]=(n*T-t*D-i*C)*A,e[10]=(p*x-m*y+g*_)*A,e[11]=(u*y-l*x-f*_)*A,e[12]=(o*w-a*E-s*C)*A,e[13]=(t*E-n*w+r*C)*A,e[14]=(m*v-p*b-h*_)*A,e[15]=(l*b-u*v+d*_)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,i=e.z;return t[0]*=n,t[4]*=r,t[8]*=i,t[1]*=n,t[5]*=r,t[9]*=i,t[2]*=n,t[6]*=r,t[10]*=i,t[3]*=n,t[7]*=r,t[11]*=i,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),i=1-n,a=e.x,o=e.y,s=e.z,c=i*a,l=i*o;return this.set(c*a+n,c*o-r*s,c*s+r*o,0,c*o+r*s,l*o+n,l*s-r*a,0,c*s-r*o,l*s+r*a,i*s*s+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,i,a){return this.set(1,n,i,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,i=t._x,a=t._y,o=t._z,s=t._w,c=i+i,l=a+a,u=o+o,d=i*c,f=i*l,p=i*u,m=a*l,h=a*u,g=o*u,_=s*c,v=s*l,y=s*u,b=n.x,x=n.y,S=n.z;return r[0]=(1-(m+g))*b,r[1]=(f+y)*b,r[2]=(p-v)*b,r[3]=0,r[4]=(f-y)*x,r[5]=(1-(d+g))*x,r[6]=(h+_)*x,r[7]=0,r[8]=(p+v)*S,r[9]=(h-_)*S,r[10]=(1-(d+m))*S,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements;e.x=r[12],e.y=r[13],e.z=r[14];let i=this.determinantAffine();if(i===0)return n.set(1,1,1),t.identity(),this;let a=_n.set(r[0],r[1],r[2]).length(),o=_n.set(r[4],r[5],r[6]).length(),s=_n.set(r[8],r[9],r[10]).length();i<0&&(a=-a),vn.copy(this);let c=1/a,l=1/o,u=1/s;return vn.elements[0]*=c,vn.elements[1]*=c,vn.elements[2]*=c,vn.elements[4]*=l,vn.elements[5]*=l,vn.elements[6]*=l,vn.elements[8]*=u,vn.elements[9]*=u,vn.elements[10]*=u,t.setFromRotationMatrix(vn),n.x=a,n.y=o,n.z=s,this}makePerspective(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2*i/(t-e),u=2*i/(n-r),d=(t+e)/(t-e),f=(n+r)/(n-r),p,m;if(s)p=i/(a-i),m=a*i/(a-i);else if(o===2e3)p=-(a+i)/(a-i),m=-2*a*i/(a-i);else if(o===2001)p=-a/(a-i),m=-a*i/(a-i);else throw Error(`THREE.Matrix4.makePerspective(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=u,c[9]=f,c[13]=0,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,i,a,o=Tt,s=!1){let c=this.elements,l=2/(t-e),u=2/(n-r),d=-(t+e)/(t-e),f=-(n+r)/(n-r),p,m;if(s)p=1/(a-i),m=a/(a-i);else if(o===2e3)p=-2/(a-i),m=-(a+i)/(a-i);else if(o===2001)p=-1/(a-i),m=-i/(a-i);else throw Error(`THREE.Matrix4.makeOrthographic(): Invalid coordinate system: `+o);return c[0]=l,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=u,c[9]=0,c[13]=f,c[2]=0,c[6]=0,c[10]=p,c[14]=m,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let e=0;e<16;e++)if(t[e]!==n[e])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},_n=new W,vn=new gn,yn=new W(0,0,0),bn=new W(1,1,1),xn=new W,Sn=new W,Cn=new W,wn=new gn,Tn=new qt,En=class e{constructor(t=0,n=0,r=0,i=e.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=n,this._z=r,this._order=i}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,i=r[0],a=r[4],o=r[8],s=r[1],c=r[5],l=r[9],u=r[2],d=r[6],f=r[10];switch(t){case`XYZ`:this._y=Math.asin(H(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-l,f),this._z=Math.atan2(-a,i)):(this._x=Math.atan2(d,c),this._z=0);break;case`YXZ`:this._x=Math.asin(-H(l,-1,1)),Math.abs(l)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(s,c)):(this._y=Math.atan2(-u,i),this._z=0);break;case`ZXY`:this._x=Math.asin(H(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(s,i));break;case`ZYX`:this._y=Math.asin(-H(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(s,i)):(this._x=0,this._z=Math.atan2(-a,c));break;case`YZX`:this._z=Math.asin(H(s,-1,1)),Math.abs(s)<.9999999?(this._x=Math.atan2(-l,c),this._y=Math.atan2(-u,i)):(this._x=0,this._y=Math.atan2(o,f));break;case`XZY`:this._z=Math.asin(-H(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(o,i)):(this._x=Math.atan2(-l,f),this._y=0);break;default:B(`Euler: .setFromRotationMatrix() encountered an unknown order: `+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wn.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wn,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Tn.setFromEuler(this),this.setFromQuaternion(Tn,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};En.DEFAULT_ORDER=`XYZ`;var Dn=class{constructor(){this.mask=1}set(e){this.mask=1<<e>>>0}enable(e){this.mask|=1<<e}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e}disable(e){this.mask&=~(1<<e)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return!!(this.mask&1<<e)}},On=0,kn=new W,An=new qt,jn=new gn,Mn=new W,Nn=new W,Pn=new W,Fn=new qt,In=new W(1,0,0),Ln=new W(0,1,0),Rn=new W(0,0,1),zn={type:`added`},Bn={type:`removed`},Vn={type:`childadded`,child:null},Hn={type:`childremoved`,child:null},Un=!0,Wn=!0,Gn=class e extends It{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:On++}),this.uuid=Bt(),this.name=``,this.type=`Object3D`,this.parent=null,this.children=[],this.up=e.DEFAULT_UP.clone();let t=new W,n=new En,r=new qt,i=new W(1,1,1);function a(){r.setFromEuler(n,!1)}function o(){n.setFromQuaternion(r,void 0,!1)}n._onChange(a),r._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:n},quaternion:{configurable:!0,enumerable:!0,value:r},scale:{configurable:!0,enumerable:!0,value:i},modelViewMatrix:{value:new gn},normalMatrix:{value:new G}}),this.matrix=new gn,this.matrixWorld=new gn,this.matrixAutoUpdate=Un,this.matrixWorldAutoUpdate=Wn,this.matrixWorldNeedsUpdate=!1,this.layers=new Dn,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.static=!1,this.userData={},this.pivot=null}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale),this.pivot!==null&&this.position.copy(this.pivot).applyMatrix4(this.matrix).sub(this.pivot)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return An.setFromAxisAngle(e,t),this.quaternion.multiply(An),this}rotateOnWorldAxis(e,t){return An.setFromAxisAngle(e,t),this.quaternion.premultiply(An),this}rotateX(e){return this.rotateOnAxis(In,e)}rotateY(e){return this.rotateOnAxis(Ln,e)}rotateZ(e){return this.rotateOnAxis(Rn,e)}translateOnAxis(e,t){return kn.copy(e).applyQuaternion(this.quaternion),this.position.add(kn.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(In,e)}translateY(e){return this.translateOnAxis(Ln,e)}translateZ(e){return this.translateOnAxis(Rn,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(jn.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Mn.copy(e):Mn.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Nn.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?jn.lookAt(Nn,Mn,this.up):jn.lookAt(Mn,Nn,this.up),this.quaternion.setFromRotationMatrix(jn),r&&(jn.extractRotation(r.matrixWorld),An.setFromRotationMatrix(jn),this.quaternion.premultiply(An.invert()))}add(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return e===this?(V(`Object3D.add: object can't be added as a child of itself.`,e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(zn),Vn.child=e,this.dispatchEvent(Vn),Vn.child=null):V(`Object3D.add: object not an instance of THREE.Object3D.`,e),this)}remove(e){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.remove(arguments[e]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(Bn),Hn.child=e,this.dispatchEvent(Hn),Hn.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),jn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),jn.multiply(e.parent.matrixWorld)),e.applyMatrix4(jn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(zn),Vn.child=e,this.dispatchEvent(Vn),Vn.child=null,this}getObjectById(e){return this.getObjectByProperty(`id`,e)}getObjectByName(e){return this.getObjectByProperty(`name`,e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let r=this.children[n].getObjectByProperty(e,t);if(r!==void 0)return r}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let i=0,a=r.length;i<a;i++)r[i].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nn,e,Pn),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Nn,Fn,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}intersectsFrustum(){return!0}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale);let e=this.pivot;if(e!==null){let t=e.x,n=e.y,r=e.z,i=this.matrix.elements;i[12]+=t-i[0]*t-i[4]*n-i[8]*r,i[13]+=n-i[1]*t-i[5]*n-i[9]*r,i[14]+=r-i[2]*t-i[6]*n-i[10]*r}this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t,n=!1){let r=this.parent;if(e===!0&&r!==null&&r.updateWorldMatrix(!0,!1)===!0&&(n=!0),this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||n)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,n=!0),t===!0){let e=this.children;for(let t=0,r=e.length;t<r;t++)e[t].updateWorldMatrix(!1,!0,n)}return n}toJSON(e){let t=e===void 0||typeof e==`string`,n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:`Object`,generator:`Object3D.toJSON`});let r={};r.uuid=this.uuid,r.type=this.type,r.name=this.name,r.castShadow=this.castShadow,r.receiveShadow=this.receiveShadow,r.visible=this.visible,r.frustumCulled=this.frustumCulled,r.renderOrder=this.renderOrder,r.static=this.static,r.matrixAutoUpdate=this.matrixAutoUpdate,r.matrixWorldAutoUpdate=this.matrixWorldAutoUpdate,Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.pivot!==null&&(r.pivot=this.pivot.toArray()),this.morphTargetDictionary!==void 0&&(r.morphTargetDictionary=Object.assign({},this.morphTargetDictionary)),this.morphTargetInfluences!==void 0&&(r.morphTargetInfluences=this.morphTargetInfluences.slice()),this.isMesh&&(r.count=this.count),this.isInstancedMesh&&(r.type=`InstancedMesh`,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON()),this.morphTexture!==null&&(r.morphTexture=this.morphTexture.toJSON(e))),this.isBatchedMesh&&(r.type=`BatchedMesh`,r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(e=>({...e,boundingBox:e.boundingBox?e.boundingBox.toJSON():void 0,boundingSphere:e.boundingSphere?e.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(e=>({...e})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function i(t,n){return t[n.uuid]===void 0&&(t[n.uuid]=n.toJSON(e)),n.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=i(e.geometries,this.geometry);let t=this.geometry.parameters;if(t!==void 0&&t.shapes!==void 0){let n=t.shapes;if(Array.isArray(n))for(let t=0,r=n.length;t<r;t++){let r=n[t];i(e.shapes,r)}else i(e.shapes,n)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(i(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0){if(Array.isArray(this.material)){let t=[];for(let n=0,r=this.material.length;n<r;n++)t.push(i(e.materials,this.material[n]));r.material=t}else r.material=i(e.materials,this.material)}if(this.children.length>0){r.children=[];for(let t=0;t<this.children.length;t++)r.children.push(this.children[t].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let t=0;t<this.animations.length;t++){let n=this.animations[t];r.animations.push(i(e.animations,n))}}if(t){let t=a(e.geometries),r=a(e.materials),i=a(e.textures),o=a(e.images),s=a(e.shapes),c=a(e.skeletons),l=a(e.animations),u=a(e.nodes);t.length>0&&(n.geometries=t),r.length>0&&(n.materials=r),i.length>0&&(n.textures=i),o.length>0&&(n.images=o),s.length>0&&(n.shapes=s),c.length>0&&(n.skeletons=c),l.length>0&&(n.animations=l),u.length>0&&(n.nodes=u)}return n.object=r,n;function a(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.pivot=e.pivot===null?null:e.pivot.clone(),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.static=e.static,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let t=0;t<e.children.length;t++){let n=e.children[t];this.add(n.clone())}return this}dispose(){this.dispatchEvent({type:`dispose`})}static get DEFAULT_MATRIX_AUTO_UPDATE(){return Nt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Un}static set DEFAULT_MATRIX_AUTO_UPDATE(e){Nt(`Object3D: "DEFAULT_MATRIX_AUTO_UPDATE" has been deprecated. Set "matrixAutoUpdate" per object instead.`),Un=e}static get DEFAULT_MATRIX_WORLD_AUTO_UPDATE(){return Nt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Wn}static set DEFAULT_MATRIX_WORLD_AUTO_UPDATE(e){Nt(`Object3D: "DEFAULT_MATRIX_WORLD_AUTO_UPDATE" has been deprecated. Set "matrixWorldAutoUpdate" per object instead.`),Wn=e}};Gn.DEFAULT_UP=new W(0,1,0);var Kn=class extends Gn{constructor(){super(),this.isGroup=!0,this.type=`Group`}},qn={type:`move`},Jn=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Kn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Kn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Kn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W,this._grip.eventsEnabled=!1),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:`connected`,data:e}),this}disconnect(e){return this.dispatchEvent({type:`disconnected`,data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,i=null,a=null,o=this._targetRay,s=this._grip,c=this._hand;if(e&&t.session.visibilityState!==`visible-blurred`){if(c&&e.hand){a=!0;for(let r of e.hand.values()){let e=t.getJointPose(r,n),i=this._getHandJoint(c,r);e!==null&&(i.matrix.fromArray(e.transform.matrix),i.matrix.decompose(i.position,i.quaternion,i.scale),i.matrixWorldNeedsUpdate=!0,i.jointRadius=e.radius),i.visible=e!==null}let r=c.joints[`index-finger-tip`],i=c.joints[`thumb-tip`],o=r.position.distanceTo(i.position);c.inputState.pinching&&o>.025?(c.inputState.pinching=!1,this.dispatchEvent({type:`pinchend`,handedness:e.handedness,target:this})):!c.inputState.pinching&&o<=.015&&(c.inputState.pinching=!0,this.dispatchEvent({type:`pinchstart`,handedness:e.handedness,target:this}))}else s!==null&&e.gripSpace&&(i=t.getPose(e.gripSpace,n),i!==null&&(s.matrix.fromArray(i.transform.matrix),s.matrix.decompose(s.position,s.quaternion,s.scale),s.matrixWorldNeedsUpdate=!0,i.linearVelocity?(s.hasLinearVelocity=!0,s.linearVelocity.copy(i.linearVelocity)):s.hasLinearVelocity=!1,i.angularVelocity?(s.hasAngularVelocity=!0,s.angularVelocity.copy(i.angularVelocity)):s.hasAngularVelocity=!1,s.eventsEnabled&&s.dispatchEvent({type:`gripUpdated`,data:e,target:this})));o!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&i!==null&&(r=i),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(qn)))}return o!==null&&(o.visible=r!==null),s!==null&&(s.visible=i!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Kn;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Yn={aliceblue:0xf0f8ff,antiquewhite:0xfaebd7,aqua:65535,aquamarine:8388564,azure:0xf0ffff,beige:0xf5f5dc,bisque:0xffe4c4,black:0,blanchedalmond:0xffebcd,blue:255,blueviolet:9055202,brown:0xa52a2a,burlywood:0xdeb887,cadetblue:6266528,chartreuse:8388352,chocolate:0xd2691e,coral:0xff7f50,cornflowerblue:6591981,cornsilk:0xfff8dc,crimson:0xdc143c,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:0xb8860b,darkgray:0xa9a9a9,darkgreen:25600,darkgrey:0xa9a9a9,darkkhaki:0xbdb76b,darkmagenta:9109643,darkolivegreen:5597999,darkorange:0xff8c00,darkorchid:0x9932cc,darkred:9109504,darksalmon:0xe9967a,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:0xff1493,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:0xb22222,floralwhite:0xfffaf0,forestgreen:2263842,fuchsia:0xff00ff,gainsboro:0xdcdcdc,ghostwhite:0xf8f8ff,gold:0xffd700,goldenrod:0xdaa520,gray:8421504,green:32768,greenyellow:0xadff2f,grey:8421504,honeydew:0xf0fff0,hotpink:0xff69b4,indianred:0xcd5c5c,indigo:4915330,ivory:0xfffff0,khaki:0xf0e68c,lavender:0xe6e6fa,lavenderblush:0xfff0f5,lawngreen:8190976,lemonchiffon:0xfffacd,lightblue:0xadd8e6,lightcoral:0xf08080,lightcyan:0xe0ffff,lightgoldenrodyellow:0xfafad2,lightgray:0xd3d3d3,lightgreen:9498256,lightgrey:0xd3d3d3,lightpink:0xffb6c1,lightsalmon:0xffa07a,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:0xb0c4de,lightyellow:0xffffe0,lime:65280,limegreen:3329330,linen:0xfaf0e6,magenta:0xff00ff,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:0xba55d3,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:0xc71585,midnightblue:1644912,mintcream:0xf5fffa,mistyrose:0xffe4e1,moccasin:0xffe4b5,navajowhite:0xffdead,navy:128,oldlace:0xfdf5e6,olive:8421376,olivedrab:7048739,orange:0xffa500,orangered:0xff4500,orchid:0xda70d6,palegoldenrod:0xeee8aa,palegreen:0x98fb98,paleturquoise:0xafeeee,palevioletred:0xdb7093,papayawhip:0xffefd5,peachpuff:0xffdab9,peru:0xcd853f,pink:0xffc0cb,plum:0xdda0dd,powderblue:0xb0e0e6,purple:8388736,rebeccapurple:6697881,red:0xff0000,rosybrown:0xbc8f8f,royalblue:4286945,saddlebrown:9127187,salmon:0xfa8072,sandybrown:0xf4a460,seagreen:3050327,seashell:0xfff5ee,sienna:0xa0522d,silver:0xc0c0c0,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:0xfffafa,springgreen:65407,steelblue:4620980,tan:0xd2b48c,teal:32896,thistle:0xd8bfd8,tomato:0xff6347,turquoise:4251856,violet:0xee82ee,wheat:0xf5deb3,white:0xffffff,whitesmoke:0xf5f5f5,yellow:0xffff00,yellowgreen:0x9acd32},Xn={h:0,s:0,l:0},Zn={h:0,s:0,l:0};function Qn(e,t,n){return n<0&&(n+=1),n>1&&--n,n<1/6?e+(t-e)*6*n:n<.5?t:n<2/3?e+(t-e)*6*(2/3-n):e}var q=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let t=e;t&&t.isColor?this.copy(t):typeof t==`number`?this.setHex(t):typeof t==`string`&&this.setStyle(t)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,K.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=K.workingColorSpace){return this.r=e,this.g=t,this.b=n,K.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=K.workingColorSpace){if(e=Vt(e,1),t=H(t,0,1),n=H(n,0,1),t===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+t):n+t-n*t,i=2*n-r;this.r=Qn(i,r,e+1/3),this.g=Qn(i,r,e),this.b=Qn(i,r,e-1/3)}return K.colorSpaceToWorking(this,r),this}setStyle(e,t=vt){function n(t){t!==void 0&&parseFloat(t)<1&&B(`Color: Alpha component of `+e+` will be ignored.`)}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let i,a=r[1],o=r[2];switch(a){case`rgb`:case`rgba`:if(i=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(255,parseInt(i[1],10))/255,Math.min(255,parseInt(i[2],10))/255,Math.min(255,parseInt(i[3],10))/255,t);if(i=/^\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setRGB(Math.min(100,parseFloat(i[1]))/100,Math.min(100,parseFloat(i[2]))/100,Math.min(100,parseFloat(i[3]))/100,t);break;case`hsl`:case`hsla`:if(i=/^\s*([+-]?(?:\d+(?:\.\d+)?|\.\d+))\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*,\s*(\d+(?:\.\d+)?|\.\d+)\%\s*(?:,\s*(\d+(?:\.\d+)?|\.\d+)\s*)?$/.exec(o))return n(i[4]),this.setHSL(parseFloat(i[1])/360,parseFloat(i[2])/100,parseFloat(i[3])/100,t);break;default:B(`Color: Unknown color model `+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let n=r[1],i=n.length;if(i===3)return this.setRGB(parseInt(n.charAt(0),16)/15,parseInt(n.charAt(1),16)/15,parseInt(n.charAt(2),16)/15,t);if(i===6)return this.setHex(parseInt(n,16),t);B(`Color: Invalid hex color `+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=Yn[e.toLowerCase()];return n===void 0?B(`Color: Unknown color `+e):this.setHex(n,t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=en(e.r),this.g=en(e.g),this.b=en(e.b),this}copyLinearToSRGB(e){return this.r=tn(e.r),this.g=tn(e.g),this.b=tn(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return K.workingToColorSpace($n.copy(this),e),Math.round(H($n.r*255,0,255))*65536+Math.round(H($n.g*255,0,255))*256+Math.round(H($n.b*255,0,255))}getHexString(e=vt){return(`000000`+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=K.workingColorSpace){K.workingToColorSpace($n.copy(this),t);let n=$n.r,r=$n.g,i=$n.b,a=Math.max(n,r,i),o=Math.min(n,r,i),s,c,l=(o+a)/2;if(o===a)s=0,c=0;else{let e=a-o;switch(c=l<=.5?e/(a+o):e/(2-a-o),a){case n:s=(r-i)/e+(r<i?6:0);break;case r:s=(i-n)/e+2;break;case i:s=(n-r)/e+4}s/=6}return e.h=s,e.s=c,e.l=l,e}getRGB(e,t=K.workingColorSpace){return K.workingToColorSpace($n.copy(this),t),e.r=$n.r,e.g=$n.g,e.b=$n.b,e}getStyle(e=vt){K.workingToColorSpace($n.copy(this),e);let t=$n.r,n=$n.g,r=$n.b;return e===`srgb`?`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`:`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`}offsetHSL(e,t,n){return this.getHSL(Xn),this.setHSL(Xn.h+e,Xn.s+t,Xn.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Xn),e.getHSL(Zn),Xn.s===0&&(Xn.h=Zn.h),Zn.s===0&&(Zn.h=Xn.h);let n=Ht(Xn.h,Zn.h,t),r=Ht(Xn.s,Zn.s,t),i=Ht(Xn.l,Zn.l,t);return this.setHSL(n,r,i),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,i=e.elements;return this.r=i[0]*t+i[3]*n+i[6]*r,this.g=i[1]*t+i[4]*n+i[7]*r,this.b=i[2]*t+i[5]*n+i[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},$n=new q;q.NAMES=Yn;var er=class e{constructor(e,t=1,n=1e3){this.isFog=!0,this.name=``,this.color=new q(e),this.near=t,this.far=n}clone(){return new e(this.color,this.near,this.far)}toJSON(){return{type:`Fog`,name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}},tr=class extends Gn{constructor(){super(),this.isScene=!0,this.type=`Scene`,this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new En,this.environmentIntensity=1,this.environmentRotation=new En,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}copy(e,t){return super.copy(e,t),this.background=e.background===null?null:e.background.clone(),this.environment=e.environment===null?null:e.environment.clone(),this.fog=e.fog===null?null:e.fog.clone(),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),this.overrideMaterial=e.overrideMaterial===null?null:e.overrideMaterial.clone(),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),t.object.backgroundBlurriness=this.backgroundBlurriness,t.object.backgroundIntensity=this.backgroundIntensity,t.object.backgroundRotation=this.backgroundRotation.toArray(),t.object.environmentIntensity=this.environmentIntensity,t.object.environmentRotation=this.environmentRotation.toArray(),t}},nr=new W,rr=new W,ir=new W,ar=new W,or=new W,sr=new W,cr=new W,lr=new W,ur=new W,dr=new W,fr=new dn,pr=new dn,mr=new dn,hr=class e{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),nr.subVectors(e,t),r.cross(nr);let i=r.lengthSq();return i>0?r.multiplyScalar(1/Math.sqrt(i)):r.set(0,0,0)}static getBarycoord(e,t,n,r,i){nr.subVectors(r,t),rr.subVectors(n,t),ir.subVectors(e,t);let a=nr.dot(nr),o=nr.dot(rr),s=nr.dot(ir),c=rr.dot(rr),l=rr.dot(ir),u=a*c-o*o;if(u===0)return i.set(0,0,0),null;let d=1/u,f=(c*s-o*l)*d,p=(a*l-o*s)*d;return i.set(1-f-p,p,f)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ar)!==null&&ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(e,t,n,r,i,a,o,s){return this.getBarycoord(e,t,n,r,ar)===null?(s.x=0,s.y=0,`z`in s&&(s.z=0),`w`in s&&(s.w=0),null):(s.setScalar(0),s.addScaledVector(i,ar.x),s.addScaledVector(a,ar.y),s.addScaledVector(o,ar.z),s)}static getInterpolatedAttribute(e,t,n,r,i,a){return fr.setScalar(0),pr.setScalar(0),mr.setScalar(0),fr.fromBufferAttribute(e,t),pr.fromBufferAttribute(e,n),mr.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(fr,i.x),a.addScaledVector(pr,i.y),a.addScaledVector(mr,i.z),a}static isFrontFacing(e,t,n,r){return nr.subVectors(n,t),rr.subVectors(e,t),nr.cross(rr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return nr.subVectors(this.c,this.b),rr.subVectors(this.a,this.b),nr.cross(rr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return e.getNormal(this.a,this.b,this.c,t)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,n){return e.getBarycoord(t,this.a,this.b,this.c,n)}getInterpolation(t,n,r,i,a){return e.getInterpolation(t,this.a,this.b,this.c,n,r,i,a)}containsPoint(t){return e.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return e.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,i=this.c,a,o;or.subVectors(r,n),sr.subVectors(i,n),lr.subVectors(e,n);let s=or.dot(lr),c=sr.dot(lr);if(s<=0&&c<=0)return t.copy(n);ur.subVectors(e,r);let l=or.dot(ur),u=sr.dot(ur);if(l>=0&&u<=l)return t.copy(r);let d=s*u-l*c;if(d<=0&&s>=0&&l<=0&&s-l>0)return a=s/(s-l),t.copy(n).addScaledVector(or,a);dr.subVectors(e,i);let f=or.dot(dr),p=sr.dot(dr);if(p>=0&&f<=p)return t.copy(i);let m=f*c-s*p;if(m<=0&&c>=0&&p<=0)return o=c/(c-p),t.copy(n).addScaledVector(sr,o);let h=l*p-f*u;if(h<=0&&u-l>=0&&f-p>=0)return cr.subVectors(i,r),o=(u-l)/(u-l+(f-p)),t.copy(r).addScaledVector(cr,o);let g=1/(h+m+d);return a=m*g,o=d*g,t.copy(n).addScaledVector(or,a).addScaledVector(sr,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},gr=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(vr.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(vr.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=vr.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let r=n.getAttribute(`position`);if(t===!0&&r!==void 0&&e.isInstancedMesh!==!0&&e.isBatchedMesh!==!0)for(let t=0,n=r.count;t<n;t++)e.isMesh===!0?e.getVertexPosition(t,vr):vr.fromBufferAttribute(r,t),vr.applyMatrix4(e.matrixWorld),this.expandByPoint(vr);else e.boundingBox===void 0?(n.boundingBox===null&&n.computeBoundingBox(),yr.copy(n.boundingBox)):(e.boundingBox===null&&e.computeBoundingBox(),yr.copy(e.boundingBox)),yr.applyMatrix4(e.matrixWorld),this.union(yr)}let r=e.children;for(let e=0,n=r.length;e<n;e++)this.expandByObject(r[e],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return!e.isEmpty()&&(this.clampPoint(e.center,vr),vr.distanceToSquared(e.center)<=e.radius*e.radius)}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty()||(this.getCenter(Er),Dr.subVectors(this.max,Er),br.subVectors(e.a,Er),xr.subVectors(e.b,Er),Sr.subVectors(e.c,Er),!jr(Ar,br,xr,Sr,Dr)))return!1;Cr.subVectors(xr,br),wr.subVectors(Sr,xr),Tr.subVectors(br,Sr);let t=[0,-Cr.z,Cr.y,0,-wr.z,wr.y,0,-Tr.z,Tr.y,Cr.z,0,-Cr.x,wr.z,0,-wr.x,Tr.z,0,-Tr.x,-Cr.y,Cr.x,0,-wr.y,wr.x,0,-Tr.y,Tr.x,0];return jr(t,br,xr,Sr,Dr)?(Or.crossVectors(Cr,wr),t=[Or.x,Or.y,Or.z],jr(t,br,xr,Sr,Dr)):!1}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,vr).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(vr).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()||(_r[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),_r[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),_r[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),_r[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),_r[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),_r[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),_r[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),_r[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(_r)),this}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},_r=[new W,new W,new W,new W,new W,new W,new W,new W],vr=new W,yr=new gr,br=new W,xr=new W,Sr=new W,Cr=new W,wr=new W,Tr=new W,Er=new W,Dr=new W,Or=new W,kr=new W,Ar=[1,0,0,0,1,0,0,0,1];function jr(e,t,n,r,i){for(let a=0,o=e.length-3;a<=o;a+=3){kr.fromArray(e,a);let o=i.x*Math.abs(kr.x)+i.y*Math.abs(kr.y)+i.z*Math.abs(kr.z),s=t.dot(kr),c=n.dot(kr),l=r.dot(kr);if(Math.max(-Math.max(s,c,l),Math.min(s,c,l))>o)return!1}return!0}var Mr=new W,Nr=new U,Pr=0,Fr=class extends It{constructor(e,t,n=!1){if(super(),Array.isArray(e))throw TypeError(`THREE.BufferAttribute: array should be a Typed Array.`);this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Pr++}),this.name=``,this.array=e,this.itemSize=t,this.count=e===void 0?0:e.length/t,this.normalized=n,this.usage=Ct,this.updateRanges=[],this.gpuType=he,this.version=0,this._normalizationScale=e===void 0?void 0:Wt(e)}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this._normalizationScale=e._normalizationScale,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,i=this.itemSize;r<i;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Nr.fromBufferAttribute(this,t),Nr.applyMatrix3(e),this.setXY(t,Nr.x,Nr.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix3(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyMatrix4(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.applyNormalMatrix(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Mr.fromBufferAttribute(this,t),Mr.transformDirection(e),this.setXYZ(t,Mr.x,Mr.y,Mr.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=this._denormalize(t)),t}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=this._denormalize(t)),t}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=this._denormalize(t)),t}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=this._denormalize(t)),t}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e*=this.itemSize,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=i,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return e.name=this.name,e.usage=this.usage,e.gpuType=this.gpuType,e}dispose(){this.dispatchEvent({type:`dispose`})}_denormalize(e){let t=this._normalizationScale;return t===void 0?Gt(e,this.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Kt(e,this.array):Math.round(e*t)}},Ir=class extends Fr{constructor(e,t,n){super(new Uint16Array(e),t,n)}},Lr=class extends Fr{constructor(e,t,n){super(new Uint32Array(e),t,n)}},J=class extends Fr{constructor(e,t,n){super(new Float32Array(e),t,n)}},Rr=new gr,zr=new W,Br=new W,Vr=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t===void 0?Rr.setFromPoints(e).getCenter(n):n.copy(t);let r=0;for(let t=0,i=e.length;t<i;t++)r=Math.max(r,n.distanceToSquared(e[t]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return this.radius>=0&&e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){if(this.isEmpty()||e.isEmpty())return!1;let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius*=e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);let t=zr.lengthSq();if(t>this.radius*this.radius){let e=Math.sqrt(t),n=(e-this.radius)*.5;this.center.addScaledVector(zr,n/e),this.radius+=n}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Br.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(Br)),this.expandByPoint(zr.copy(e.center).sub(Br))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},Hr=0,Ur=new gn,Wr=new Gn,Gr=new W,Kr=new gr,qr=new gr,Jr=new W,Yr=new W,Xr=new W,Zr=class e extends It{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Hr++}),this.uuid=Bt(),this.name=``,this.type=`BufferGeometry`,this.index=null,this.indirect=null,this.indirectOffset=0,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={},this._transformed=!1}getIndex(){return this.index}setIndex(e){return this.index=Array.isArray(e)?new(Et(e)?Lr:Ir)(e,1):e,this}setIndirect(e,t=0){return this.indirect=e,this.indirectOffset=t,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let t=new G().getNormalMatrix(e);n.applyNormalMatrix(t),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this._transformed=!0,this}applyQuaternion(e){return Ur.makeRotationFromQuaternion(e),this.applyMatrix4(Ur),this}rotateX(e){return Ur.makeRotationX(e),this.applyMatrix4(Ur),this}rotateY(e){return Ur.makeRotationY(e),this.applyMatrix4(Ur),this}rotateZ(e){return Ur.makeRotationZ(e),this.applyMatrix4(Ur),this}translate(e,t,n){return Ur.makeTranslation(e,t,n),this.applyMatrix4(Ur),this}scale(e,t,n){return Ur.makeScale(e,t,n),this.applyMatrix4(Ur),this}lookAt(e){return Wr.lookAt(e),Wr.updateMatrix(),this.applyMatrix4(Wr.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Gr).negate(),this.translate(Gr.x,Gr.y,Gr.z),this}setFromPoints(e){let t=this.getAttribute(`position`);if(t===void 0){let t=[];for(let n=0,r=e.length;n<r;n++){let r=e[n];t.push(r.x,r.y,r.z||0)}this.setAttribute(`position`,new J(t,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let n=e[r];t.setXYZ(r,n.x,n.y,n.z||0)}e.length>t.count&&B(`BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry.`),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new gr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.`,this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));else{if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];Kr.setFromBufferAttribute(n),this.morphTargetsRelative?(Yr.addVectors(this.boundingBox.min,Kr.min),Xr.addVectors(this.boundingBox.max,Kr.max),this.boundingBox.expandByPoint(Yr),this.boundingBox.expandByPoint(Xr)):(this.boundingBox.expandByPoint(Kr.min),this.boundingBox.expandByPoint(Kr.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&V(`BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.`,this)}}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Vr);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute)V(`BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.`,this),this.boundingSphere.set(new W,1/0);else if(e){let n=this.boundingSphere.center;if(Kr.setFromBufferAttribute(e),t)for(let e=0,n=t.length;e<n;e++){let n=t[e];qr.setFromBufferAttribute(n),this.morphTargetsRelative?(Yr.addVectors(Kr.min,qr.min),Xr.addVectors(Kr.max,qr.max),Kr.expandByPoint(Yr),Kr.expandByPoint(Xr)):(Kr.expandByPoint(qr.min),Kr.expandByPoint(qr.max))}Kr.getCenter(n);let r=0;for(let t=0,i=e.count;t<i;t++)Jr.fromBufferAttribute(e,t),r=Math.max(r,n.distanceToSquared(Jr));if(t)for(let i=0,a=t.length;i<a;i++){let a=t[i],o=this.morphTargetsRelative;for(let t=0,i=a.count;t<i;t++)Jr.fromBufferAttribute(a,t),o&&(Gr.fromBufferAttribute(e,t),Jr.add(Gr)),r=Math.max(r,n.distanceToSquared(Jr))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&V(`BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.`,this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){V(`BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)`);return}let n=t.position,r=t.normal,i=t.uv,a=this.getAttribute(`tangent`);(a===void 0||a.count!==n.count)&&(a=new Fr(new Float32Array(4*n.count),4),this.setAttribute(`tangent`,a));let o=[],s=[],c=new Uint8Array(n.count);for(let e=0;e<n.count;e++)o[e]=new W,s[e]=new W;let l=new W,u=new W,d=new W,f=new U,p=new U,m=new U,h=new W,g=new W;function _(e,t,r){c[e]=c[t]=c[r]=1,l.fromBufferAttribute(n,e),u.fromBufferAttribute(n,t),d.fromBufferAttribute(n,r),f.fromBufferAttribute(i,e),p.fromBufferAttribute(i,t),m.fromBufferAttribute(i,r),u.sub(l),d.sub(l),p.sub(f),m.sub(f);let a=1/(p.x*m.y-m.x*p.y);isFinite(a)&&(h.copy(u).multiplyScalar(m.y).addScaledVector(d,-p.y).multiplyScalar(a),g.copy(d).multiplyScalar(p.x).addScaledVector(u,-m.x).multiplyScalar(a),o[e].add(h),o[t].add(h),o[r].add(h),s[e].add(g),s[t].add(g),s[r].add(g))}let v=this.groups;v.length===0&&(v=[{start:0,count:e.count}]);for(let t=0,n=v.length;t<n;++t){let n=v[t],r=n.start,i=n.count;for(let t=r,n=Math.min(e.count,r+i);t<n;t+=3)_(e.getX(t+0),e.getX(t+1),e.getX(t+2))}let y=new W,b=new W,x=new W,S=new W;function C(e){x.fromBufferAttribute(r,e),S.copy(x);let t=o[e];y.copy(t),y.sub(x.multiplyScalar(x.dot(t))).normalize(),y.lengthSq()===0&&(Math.abs(S.x)<.9?y.set(1,0,0):y.set(0,1,0),y.crossVectors(S,y).normalize()),b.crossVectors(S,t);let n=b.dot(s[e])<0?-1:1;a.setXYZW(e,y.x,y.y,y.z,n)}for(let e=0,t=n.count;e<t;++e)c[e]&&C(e);this._transformed=!0}computeVertexNormals(){let e=this.index,t=this.getAttribute(`position`);if(t!==void 0){let n=this.getAttribute(`normal`);if(n===void 0||n.count!==t.count)n=new Fr(new Float32Array(t.count*3),3),this.setAttribute(`normal`,n);else for(let e=0,t=n.count;e<t;e++)n.setXYZ(e,0,0,0);let r=new W,i=new W,a=new W,o=new W,s=new W,c=new W,l=new W,u=new W;if(e)for(let d=0,f=e.count;d<f;d+=3){let f=e.getX(d+0),p=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,f),i.fromBufferAttribute(t,p),a.fromBufferAttribute(t,m),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),o.fromBufferAttribute(n,f),s.fromBufferAttribute(n,p),c.fromBufferAttribute(n,m),o.add(l),s.add(l),c.add(l),n.setXYZ(f,o.x,o.y,o.z),n.setXYZ(p,s.x,s.y,s.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let e=0,o=t.count;e<o;e+=3)r.fromBufferAttribute(t,e+0),i.fromBufferAttribute(t,e+1),a.fromBufferAttribute(t,e+2),l.subVectors(a,i),u.subVectors(r,i),l.cross(u),n.setXYZ(e+0,l.x,l.y,l.z),n.setXYZ(e+1,l.x,l.y,l.z),n.setXYZ(e+2,l.x,l.y,l.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)Jr.fromBufferAttribute(e,t),Jr.normalize(),e.setXYZ(t,Jr.x,Jr.y,Jr.z)}toNonIndexed(){function t(e,t){let n=e.array,r=e.itemSize,i=e.normalized,a=new n.constructor(t.length*r),o=0,s=0;for(let i=0,c=t.length;i<c;i++){o=e.isInterleavedBufferAttribute?t[i]*e.data.stride+e.offset:t[i]*r;for(let e=0;e<r;e++)a[s++]=n[o++]}return new Fr(a,r,i)}if(this.index===null)return B(`BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed.`),this;let n=new e,r=this.index.array,i=this.attributes;for(let e in i){let a=t(i[e],r);n.setAttribute(e,a)}let a=this.morphAttributes;for(let e in a){let i=[],o=a[e];for(let e=0,n=o.length;e<n;e++){let n=t(o[e],r);i.push(n)}n.morphAttributes[e]=i}n.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let e=0,t=o.length;e<t;e++){let t=o[e];n.addGroup(t.start,t.count,t.materialIndex)}return n}toJSON(){let e={metadata:{version:4.7,type:`BufferGeometry`,generator:`BufferGeometry.toJSON`}};if(e.uuid=this.uuid,e.type=this.parameters!==void 0&&this._transformed===!0?`BufferGeometry`:this.type,e.name=this.name,Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0&&this._transformed!==!0){let t=this.parameters;for(let n in t)t[n]!==void 0&&(e[n]=t[n]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let t in n){let r=n[t];e.data.attributes[t]=r.toJSON(e.data)}let r={},i=!1;for(let t in this.morphAttributes){let n=this.morphAttributes[t],a=[];for(let t=0,r=n.length;t<r;t++){let r=n[t];a.push(r.toJSON(e.data))}a.length>0&&(r[t]=a,i=!0)}i&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(e.data.boundingSphere=o.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let e in r){let n=r[e];this.setAttribute(e,n.clone(t))}let i=e.morphAttributes;for(let e in i){let n=[],r=i[e];for(let e=0,i=r.length;e<i;e++)n.push(r[e].clone(t));this.morphAttributes[e]=n}this.morphTargetsRelative=e.morphTargetsRelative;let a=e.groups;for(let e=0,t=a.length;e<t;e++){let t=a[e];this.addGroup(t.start,t.count,t.materialIndex)}let o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());let s=e.boundingSphere;return s!==null&&(this.boundingSphere=s.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this._transformed=e._transformed,this}dispose(){this.dispatchEvent({type:`dispose`})}},Qr=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e===void 0?0:e.length/t,this.usage=Ct,this.updateRanges=[],this.version=0,this.uuid=Bt()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,i=this.stride;r<i;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$r(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=this.array.slice(0).buffer);let n=new this.array.constructor(e.arrayBuffers[t]),r=new this.constructor(n,this.stride);return r.setUsage(this.usage),r}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){e.arrayBuffers===void 0&&(e.arrayBuffers={});let t=$r(this.array);e.arrayBuffers[t]===void 0&&(e.arrayBuffers[t]=Array.from(new Uint32Array(this.array.slice(0).buffer)));let n={uuid:this.uuid,buffer:t,type:this.array.constructor.name,stride:this.stride};return n.usage=this.usage,n}};function $r(e){return e.buffer._uuid===void 0&&(e.buffer._uuid=Bt()),e.byteOffset===0&&e.byteLength===e.buffer.byteLength?e.buffer._uuid:e.buffer._uuid+`:`+e.byteOffset+`:`+e.byteLength}var ei=new W,ti=class e{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name=``,this.data=e,this.itemSize=t,this.offset=n,this.normalized=r,this._normalizationScale=e===void 0?void 0:Wt(e.array)}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyMatrix4(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.applyNormalMatrix(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)ei.fromBufferAttribute(this,t),ei.transformDirection(e),this.setXYZ(t,ei.x,ei.y,ei.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=this._denormalize(n)),n}setComponent(e,t,n){return this.normalized&&(n=this._normalize(n)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=this._normalize(t)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=this._denormalize(t)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=this._denormalize(t)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=this._denormalize(t)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=this._denormalize(t)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,i){return e=e*this.data.stride+this.offset,this.normalized&&(t=this._normalize(t),n=this._normalize(n),r=this._normalize(r),i=this._normalize(i)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=i,this}clone(t){if(t===void 0){jt(`InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return new Fr(new this.array.constructor(e),this.itemSize,this.normalized)}return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new e(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){jt(`InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.`);let e=[];for(let t=0;t<this.count;t++){let n=t*this.data.stride+this.offset;for(let t=0;t<this.itemSize;t++)e.push(this.data.array[n+t])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}_denormalize(e){let t=this._normalizationScale;return t===void 0?Gt(e,this.data.array):Math.max(e/t,-1)}_normalize(e){let t=this._normalizationScale;return t===void 0?Kt(e,this.data.array):Math.round(e*t)}},ni=new W,ri=new W,ii=new G,ai=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=ni.subVectors(n,t).cross(ri.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t,n=!0){let r=e.delta(ni),i=this.normal.dot(r);if(i===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let a=-(e.start.dot(this.normal)+this.constant)/i;return n===!0&&(a<0||a>1)?null:t.copy(e.start).addScaledVector(r,a)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||ii.getNormalMatrix(e),r=this.coplanarPoint(ni).applyMatrix4(e),i=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(i),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}toJSON(){return{normal:this.normal.toArray(),constant:this.constant}}fromJSON(e){return this.normal.fromArray(e.normal),this.constant=e.constant,this}},oi=0,si=class extends It{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:oi++}),this.uuid=Bt(),this.name=``,this.type=`Material`,this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new q(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=St,this.stencilZFail=St,this.stencilZPass=St,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){B(`Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];r===void 0?B(`Material: '${t}' is not a property of THREE.${this.type}.`):r&&r.isColor?r.set(n):r&&r.isVector2&&n&&n.isVector2||r&&r.isEuler&&n&&n.isEuler||r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e==`string`;t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:`Material`,generator:`Material.toJSON`}};n.uuid=this.uuid,n.type=this.type,n.blending=this.blending,n.side=this.side,n.shadowSide=this.shadowSide,n.vertexColors=this.vertexColors,n.opacity=this.opacity,n.transparent=this.transparent,n.blendSrc=this.blendSrc,n.blendDst=this.blendDst,n.blendEquation=this.blendEquation,n.blendSrcAlpha=this.blendSrcAlpha,n.blendDstAlpha=this.blendDstAlpha,n.blendEquationAlpha=this.blendEquationAlpha,n.blendColor=this.blendColor.getHex(),n.blendAlpha=this.blendAlpha,n.depthFunc=this.depthFunc,n.depthTest=this.depthTest,n.depthWrite=this.depthWrite,n.colorWrite=this.colorWrite,n.clipIntersection=this.clipIntersection,n.clipShadows=this.clipShadows,n.stencilWriteMask=this.stencilWriteMask,n.stencilFunc=this.stencilFunc,n.stencilRef=this.stencilRef,n.stencilFuncMask=this.stencilFuncMask,n.stencilFail=this.stencilFail,n.stencilZFail=this.stencilZFail,n.stencilZPass=this.stencilZPass,n.stencilWrite=this.stencilWrite,n.polygonOffset=this.polygonOffset,n.polygonOffsetFactor=this.polygonOffsetFactor,n.polygonOffsetUnits=this.polygonOffsetUnits,n.dithering=this.dithering,n.alphaTest=this.alphaTest,n.alphaHash=this.alphaHash,n.alphaToCoverage=this.alphaToCoverage,n.premultipliedAlpha=this.premultipliedAlpha,n.forceSinglePass=this.forceSinglePass,n.allowOverride=this.allowOverride,n.visible=this.visible,n.toneMapped=this.toneMapped,n.name=this.name,this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.diffuseRoughness!==void 0&&(n.diffuseRoughness=this.diffuseRoughness),this.diffuseRoughnessMap&&this.diffuseRoughnessMap.isTexture&&(n.diffuseRoughnessMap=this.diffuseRoughnessMap.toJSON(e).uuid),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.retroreflectivity!==void 0&&(n.retroreflectivity=this.retroreflectivity),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessMinimum!==void 0&&(n.iridescenceThicknessMinimum=this.iridescenceThicknessMinimum),this.iridescenceThicknessMaximum!==void 0&&(n.iridescenceThicknessMaximum=this.iridescenceThicknessMaximum),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),Array.isArray(this.clippingPlanes)&&this.clippingPlanes.length>0&&(n.clippingPlanes=this.clippingPlanes.map(e=>e.toJSON())),this.rotation!==void 0&&(n.rotation=this.rotation),this.depthPacking!==void 0&&(n.depthPacking=this.depthPacking),this.linewidth!==void 0&&(n.linewidth=this.linewidth),this.linecap!==void 0&&(n.linecap=this.linecap),this.linejoin!==void 0&&(n.linejoin=this.linejoin),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.wireframe!==void 0&&(n.wireframe=this.wireframe),this.wireframeLinewidth!==void 0&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!==void 0&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!==void 0&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading!==void 0&&(n.flatShading=this.flatShading),this.fog!==void 0&&(n.fog=this.fog),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(e){let t=[];for(let n in e){let r=e[n];delete r.metadata,t.push(r)}return t}if(t){let t=r(e.textures),i=r(e.images);t.length>0&&(n.textures=t),i.length>0&&(n.images=i)}return n}fromJSON(e,t){if(e.uuid!==void 0&&(this.uuid=e.uuid),e.name!==void 0&&(this.name=e.name),e.color!==void 0&&this.color!==void 0&&this.color.setHex(e.color),e.roughness!==void 0&&(this.roughness=e.roughness),e.metalness!==void 0&&(this.metalness=e.metalness),e.sheen!==void 0&&(this.sheen=e.sheen),e.sheenColor!==void 0&&(this.sheenColor=new q().setHex(e.sheenColor)),e.sheenRoughness!==void 0&&(this.sheenRoughness=e.sheenRoughness),e.emissive!==void 0&&this.emissive!==void 0&&this.emissive.setHex(e.emissive),e.specular!==void 0&&this.specular!==void 0&&this.specular.setHex(e.specular),e.specularIntensity!==void 0&&(this.specularIntensity=e.specularIntensity),e.specularColor!==void 0&&this.specularColor!==void 0&&this.specularColor.setHex(e.specularColor),e.shininess!==void 0&&(this.shininess=e.shininess),e.clearcoat!==void 0&&(this.clearcoat=e.clearcoat),e.clearcoatRoughness!==void 0&&(this.clearcoatRoughness=e.clearcoatRoughness),e.diffuseRoughness!==void 0&&(this.diffuseRoughness=e.diffuseRoughness),e.dispersion!==void 0&&(this.dispersion=e.dispersion),e.retroreflectivity!==void 0&&(this.retroreflectivity=e.retroreflectivity),e.iridescence!==void 0&&(this.iridescence=e.iridescence),e.iridescenceIOR!==void 0&&(this.iridescenceIOR=e.iridescenceIOR),e.iridescenceThicknessMinimum!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessMinimum),e.iridescenceThicknessMaximum!==void 0&&(this.iridescenceThicknessMaximum=e.iridescenceThicknessMaximum),e.iridescenceThicknessRange!==void 0&&(this.iridescenceThicknessMinimum=e.iridescenceThicknessRange[0],this.iridescenceThicknessMaximum=e.iridescenceThicknessRange[1]),e.transmission!==void 0&&(this.transmission=e.transmission),e.thickness!==void 0&&(this.thickness=e.thickness),e.attenuationDistance!==void 0&&(this.attenuationDistance=e.attenuationDistance===null?1/0:e.attenuationDistance),e.attenuationColor!==void 0&&this.attenuationColor!==void 0&&this.attenuationColor.setHex(e.attenuationColor),e.anisotropy!==void 0&&(this.anisotropy=e.anisotropy),e.anisotropyRotation!==void 0&&(this.anisotropyRotation=e.anisotropyRotation),e.fog!==void 0&&(this.fog=e.fog),e.flatShading!==void 0&&(this.flatShading=e.flatShading),e.blending!==void 0&&(this.blending=e.blending),e.combine!==void 0&&(this.combine=e.combine),e.side!==void 0&&(this.side=e.side),e.shadowSide!==void 0&&(this.shadowSide=e.shadowSide),e.opacity!==void 0&&(this.opacity=e.opacity),e.transparent!==void 0&&(this.transparent=e.transparent),e.alphaTest!==void 0&&(this.alphaTest=e.alphaTest),e.alphaHash!==void 0&&(this.alphaHash=e.alphaHash),e.depthFunc!==void 0&&(this.depthFunc=e.depthFunc),e.depthTest!==void 0&&(this.depthTest=e.depthTest),e.depthWrite!==void 0&&(this.depthWrite=e.depthWrite),e.colorWrite!==void 0&&(this.colorWrite=e.colorWrite),e.clippingPlanes!==void 0&&(this.clippingPlanes=e.clippingPlanes.map(e=>new ai().fromJSON(e))),e.clipIntersection!==void 0&&(this.clipIntersection=e.clipIntersection),e.clipShadows!==void 0&&(this.clipShadows=e.clipShadows),e.depthPacking!==void 0&&(this.depthPacking=e.depthPacking),e.blendSrc!==void 0&&(this.blendSrc=e.blendSrc),e.blendDst!==void 0&&(this.blendDst=e.blendDst),e.blendEquation!==void 0&&(this.blendEquation=e.blendEquation),e.blendSrcAlpha!==void 0&&(this.blendSrcAlpha=e.blendSrcAlpha),e.blendDstAlpha!==void 0&&(this.blendDstAlpha=e.blendDstAlpha),e.blendEquationAlpha!==void 0&&(this.blendEquationAlpha=e.blendEquationAlpha),e.blendColor!==void 0&&this.blendColor!==void 0&&this.blendColor.setHex(e.blendColor),e.blendAlpha!==void 0&&(this.blendAlpha=e.blendAlpha),e.stencilWriteMask!==void 0&&(this.stencilWriteMask=e.stencilWriteMask),e.stencilFunc!==void 0&&(this.stencilFunc=e.stencilFunc),e.stencilRef!==void 0&&(this.stencilRef=e.stencilRef),e.stencilFuncMask!==void 0&&(this.stencilFuncMask=e.stencilFuncMask),e.stencilFail!==void 0&&(this.stencilFail=e.stencilFail),e.stencilZFail!==void 0&&(this.stencilZFail=e.stencilZFail),e.stencilZPass!==void 0&&(this.stencilZPass=e.stencilZPass),e.stencilWrite!==void 0&&(this.stencilWrite=e.stencilWrite),e.wireframe!==void 0&&(this.wireframe=e.wireframe),e.wireframeLinewidth!==void 0&&(this.wireframeLinewidth=e.wireframeLinewidth),e.wireframeLinecap!==void 0&&(this.wireframeLinecap=e.wireframeLinecap),e.wireframeLinejoin!==void 0&&(this.wireframeLinejoin=e.wireframeLinejoin),e.rotation!==void 0&&(this.rotation=e.rotation),e.linewidth!==void 0&&(this.linewidth=e.linewidth),e.linecap!==void 0&&(this.linecap=e.linecap),e.linejoin!==void 0&&(this.linejoin=e.linejoin),e.dashSize!==void 0&&(this.dashSize=e.dashSize),e.gapSize!==void 0&&(this.gapSize=e.gapSize),e.scale!==void 0&&(this.scale=e.scale),e.polygonOffset!==void 0&&(this.polygonOffset=e.polygonOffset),e.polygonOffsetFactor!==void 0&&(this.polygonOffsetFactor=e.polygonOffsetFactor),e.polygonOffsetUnits!==void 0&&(this.polygonOffsetUnits=e.polygonOffsetUnits),e.dithering!==void 0&&(this.dithering=e.dithering),e.alphaToCoverage!==void 0&&(this.alphaToCoverage=e.alphaToCoverage),e.premultipliedAlpha!==void 0&&(this.premultipliedAlpha=e.premultipliedAlpha),e.forceSinglePass!==void 0&&(this.forceSinglePass=e.forceSinglePass),e.allowOverride!==void 0&&(this.allowOverride=e.allowOverride),e.visible!==void 0&&(this.visible=e.visible),e.toneMapped!==void 0&&(this.toneMapped=e.toneMapped),e.userData!==void 0&&(this.userData=e.userData),e.vertexColors!==void 0&&(this.vertexColors=typeof e.vertexColors==`number`?e.vertexColors>0:e.vertexColors),e.size!==void 0&&(this.size=e.size),e.sizeAttenuation!==void 0&&(this.sizeAttenuation=e.sizeAttenuation),e.map!==void 0&&(this.map=t[e.map]||null),e.matcap!==void 0&&(this.matcap=t[e.matcap]||null),e.alphaMap!==void 0&&(this.alphaMap=t[e.alphaMap]||null),e.bumpMap!==void 0&&(this.bumpMap=t[e.bumpMap]||null),e.bumpScale!==void 0&&(this.bumpScale=e.bumpScale),e.normalMap!==void 0&&(this.normalMap=t[e.normalMap]||null),e.normalMapType!==void 0&&(this.normalMapType=e.normalMapType),e.normalScale!==void 0){let t=e.normalScale;Array.isArray(t)===!1&&(t=[t,t]),this.normalScale=new U().fromArray(t)}return e.displacementMap!==void 0&&(this.displacementMap=t[e.displacementMap]||null),e.displacementScale!==void 0&&(this.displacementScale=e.displacementScale),e.displacementBias!==void 0&&(this.displacementBias=e.displacementBias),e.roughnessMap!==void 0&&(this.roughnessMap=t[e.roughnessMap]||null),e.metalnessMap!==void 0&&(this.metalnessMap=t[e.metalnessMap]||null),e.emissiveMap!==void 0&&(this.emissiveMap=t[e.emissiveMap]||null),e.emissiveIntensity!==void 0&&(this.emissiveIntensity=e.emissiveIntensity),e.specularMap!==void 0&&(this.specularMap=t[e.specularMap]||null),e.specularIntensityMap!==void 0&&(this.specularIntensityMap=t[e.specularIntensityMap]||null),e.specularColorMap!==void 0&&(this.specularColorMap=t[e.specularColorMap]||null),e.envMap!==void 0&&(this.envMap=t[e.envMap]||null),e.envMapRotation!==void 0&&this.envMapRotation.fromArray(e.envMapRotation),e.envMapIntensity!==void 0&&(this.envMapIntensity=e.envMapIntensity),e.reflectivity!==void 0&&(this.reflectivity=e.reflectivity),e.refractionRatio!==void 0&&(this.refractionRatio=e.refractionRatio),e.lightMap!==void 0&&(this.lightMap=t[e.lightMap]||null),e.lightMapIntensity!==void 0&&(this.lightMapIntensity=e.lightMapIntensity),e.aoMap!==void 0&&(this.aoMap=t[e.aoMap]||null),e.aoMapIntensity!==void 0&&(this.aoMapIntensity=e.aoMapIntensity),e.gradientMap!==void 0&&(this.gradientMap=t[e.gradientMap]||null),e.clearcoatMap!==void 0&&(this.clearcoatMap=t[e.clearcoatMap]||null),e.clearcoatRoughnessMap!==void 0&&(this.clearcoatRoughnessMap=t[e.clearcoatRoughnessMap]||null),e.clearcoatNormalMap!==void 0&&(this.clearcoatNormalMap=t[e.clearcoatNormalMap]||null),e.clearcoatNormalScale!==void 0&&(this.clearcoatNormalScale=new U().fromArray(e.clearcoatNormalScale)),e.diffuseRoughnessMap!==void 0&&(this.diffuseRoughnessMap=t[e.diffuseRoughnessMap]||null),e.iridescenceMap!==void 0&&(this.iridescenceMap=t[e.iridescenceMap]||null),e.iridescenceThicknessMap!==void 0&&(this.iridescenceThicknessMap=t[e.iridescenceThicknessMap]||null),e.transmissionMap!==void 0&&(this.transmissionMap=t[e.transmissionMap]||null),e.thicknessMap!==void 0&&(this.thicknessMap=t[e.thicknessMap]||null),e.anisotropyMap!==void 0&&(this.anisotropyMap=t[e.anisotropyMap]||null),e.sheenColorMap!==void 0&&(this.sheenColorMap=t[e.sheenColorMap]||null),e.sheenRoughnessMap!==void 0&&(this.sheenRoughnessMap=t[e.sheenRoughnessMap]||null),this}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let e=t.length;n=Array(e);for(let r=0;r!==e;++r)n[r]=t[r].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.allowOverride=e.allowOverride,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:`dispose`})}set needsUpdate(e){e===!0&&this.version++}},ci=class extends si{constructor(e){super(),this.isSpriteMaterial=!0,this.type=`SpriteMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},li,ui=new W,di=new W,fi=new W,pi=new U,mi=new U,hi=new gn,gi=new W,_i=new W,vi=new W,yi=new U,bi=new U,xi=new U,Si=class extends Gn{constructor(e=new ci){if(super(),this.isSprite=!0,this.type=`Sprite`,li===void 0){li=new Zr;let e=new Qr(new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),5);li.setIndex([0,1,2,0,2,3]),li.setAttribute(`position`,new ti(e,3,0,!1)),li.setAttribute(`uv`,new ti(e,2,3,!1))}this.geometry=li,this.material=e,this.center=new U(.5,.5),this.count=1}intersectsFrustum(e){return e.intersectsSprite(this)}raycast(e,t){e.camera===null&&V(`Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.`),di.setFromMatrixScale(this.matrixWorld),hi.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),fi.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&di.multiplyScalar(-fi.z);let n=this.material.rotation,r,i;n!==0&&(i=Math.cos(n),r=Math.sin(n));let a=this.center;Ci(gi.set(-.5,-.5,0),fi,a,di,r,i),Ci(_i.set(.5,-.5,0),fi,a,di,r,i),Ci(vi.set(.5,.5,0),fi,a,di,r,i),yi.set(0,0),bi.set(1,0),xi.set(1,1);let o=e.ray.intersectTriangle(gi,_i,vi,!1,ui);if(o===null&&(Ci(_i.set(-.5,.5,0),fi,a,di,r,i),bi.set(0,1),o=e.ray.intersectTriangle(gi,vi,_i,!1,ui),o===null))return;let s=e.ray.origin.distanceTo(ui);s<e.near||s>e.far||t.push({distance:s,point:ui.clone(),uv:hr.getInterpolation(ui,gi,_i,vi,yi,bi,xi,new U),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this.count=e.count,this}toJSON(e){let t=super.toJSON(e);return t.object.center=this.center.toArray(),t.object.count=this.count,t}};function Ci(e,t,n,r,i,a){pi.subVectors(e,n).addScalar(.5).multiply(r),i===void 0?mi.copy(pi):(mi.x=a*pi.x-i*pi.y,mi.y=i*pi.x+a*pi.y),e.copy(t),e.x+=mi.x,e.y+=mi.y,e.applyMatrix4(hi)}var wi=new W,Ti=new W,Ei=new W,Di=new W,Oi=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,wi)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=wi.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(wi.copy(this.origin).addScaledVector(this.direction,t),wi.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ti.copy(e).add(t).multiplyScalar(.5),Ei.copy(t).sub(e).normalize(),Di.copy(this.origin).sub(Ti);let i=e.distanceTo(t)*.5,a=-this.direction.dot(Ei),o=Di.dot(this.direction),s=-Di.dot(Ei),c=Di.lengthSq(),l=Math.abs(1-a*a),u,d,f,p;if(l>0){if(u=a*s-o,d=a*o-s,p=i*l,u>=0){if(d>=-p){if(d<=p){let e=1/l;u*=e,d*=e,f=u*(u+a*d+2*o)+d*(a*u+d+2*s)+c}else d=i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d=-i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c}else d<=-p?(u=Math.max(0,-(-a*i+o)),d=u>0?-i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c):d<=p?(u=0,d=Math.min(Math.max(-i,-s),i),f=d*(d+2*s)+c):(u=Math.max(0,-(a*i+o)),d=u>0?i:Math.min(Math.max(-i,-s),i),f=-u*u+d*(d+2*s)+c)}else d=a>0?-i:i,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*s)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),r&&r.copy(Ti).addScaledVector(Ei,d),f}intersectSphere(e,t){if(e.radius<0)return null;wi.subVectors(e.center,this.origin);let n=wi.dot(this.direction),r=wi.dot(wi)-n*n,i=e.radius*e.radius;if(r>i)return null;let a=Math.sqrt(i-r),o=n-a,s=n+a;return s<0?null:o<0?this.at(s,t):this.at(o,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,i,a,o,s,c=1/this.direction.x,l=1/this.direction.y,u=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),l>=0?(i=(e.min.y-d.y)*l,a=(e.max.y-d.y)*l):(i=(e.max.y-d.y)*l,a=(e.min.y-d.y)*l),n>a||i>r||((i>n||isNaN(n))&&(n=i),(a<r||isNaN(r))&&(r=a),u>=0?(o=(e.min.z-d.z)*u,s=(e.max.z-d.z)*u):(o=(e.max.z-d.z)*u,s=(e.min.z-d.z)*u),n>s||o>r)||((o>n||n!==n)&&(n=o),(s<r||r!==r)&&(r=s),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,wi)!==null}intersectTriangle(e,t,n,r,i){let a=this.origin,o=this.direction,s=o.x,c=o.y,l=o.z,u=e.x-a.x,d=e.y-a.y,f=e.z-a.z,p=t.x-a.x,m=t.y-a.y,h=t.z-a.z,g=n.x-a.x,_=n.y-a.y,v=n.z-a.z,y=Math.abs(s),b=Math.abs(c),x=Math.abs(l),S,C,w,T,E,D,O,k,A,j,ee,M;if(y>=b&&y>=x?(w=s,D=u,A=p,M=g,s>=0?(S=c,C=l,T=d,E=f,O=m,k=h,j=_,ee=v):(S=l,C=c,T=f,E=d,O=h,k=m,j=v,ee=_)):b>=x?(w=c,D=d,A=m,M=_,c>=0?(S=l,C=s,T=f,E=u,O=h,k=p,j=v,ee=g):(S=s,C=l,T=u,E=f,O=p,k=h,j=g,ee=v)):(w=l,D=f,A=h,M=v,l>=0?(S=s,C=c,T=u,E=d,O=p,k=m,j=g,ee=_):(S=c,C=s,T=d,E=u,O=m,k=p,j=_,ee=g)),w===0)return null;let te=S/w,N=C/w,P=1/w,ne=T-te*D,re=E-N*D,ie=O-te*A,ae=k-N*A,oe=j-te*M,se=ee-N*M,ce=oe*ae-se*ie,le=ne*se-re*oe,F=ie*re-ae*ne;if(r){if(ce<0||le<0||F<0)return null}else if((ce<0||le<0||F<0)&&(ce>0||le>0||F>0))return null;let ue=ce+le+F;if(ue===0)return null;let de=P*(ce*D+le*A+F*M);return(ue>0?de<0:de>0)?null:this.at(de/ue,i)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ki=class extends si{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type=`MeshBasicMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}},Ai=new gn,ji=new Oi,Mi=new Vr,Ni=new W,Pi=new W,Fi=new W,Ii=new W,Li=new W,Ri=new W,zi=new W,Bi=new U,Vi=new U,Hi=new U,Ui=new dn,Wi=new dn,Gi=new W,Ki=new W,qi=class extends Gn{constructor(e=new Zr,t=new ki){super(),this.isMesh=!0,this.type=`Mesh`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this.count=e.count,this}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}getVertexPosition(e,t){return this.getVertexAttribute(`position`,e,t)}getVertexAttribute(e,t,n){let r=this.geometry,i=r.attributes[e],a=r.morphAttributes[e],o=r.morphTargetsRelative;n.fromBufferAttribute(i,t);let s=this.morphTargetInfluences;if(a&&s){Wi.setScalar(0);for(let e=0,r=a.length;e<r;e++){let r=s[e];r!==0&&(Ui.fromBufferAttribute(a[e],t),o?Wi.addScaledVector(Ui,r):Wi.addScaledVector(Ui.sub(n),r))}n.add(Wi)}return n}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.material,i=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mi.copy(n.boundingSphere),Mi.applyMatrix4(i),ji.copy(e.ray).recast(e.near),Mi.containsPoint(ji.origin)===!1&&(ji.intersectSphere(Mi,Ni)===null||ji.origin.distanceToSquared(Ni)>(e.far-e.near)**2)||(Ai.copy(i).invert(),ji.copy(e.ray).applyMatrix4(Ai),(n.boundingBox===null||ji.intersectsBox(n.boundingBox)!==!1)&&this._computeIntersections(e,t,ji)))}_computeIntersections(e,t,n){let r,i=this.geometry,a=this.material,o=i.index,s=i.attributes.position,c=i.attributes.uv,l=i.attributes.uv1,u=i.attributes.normal,d=i.groups,f=i.drawRange;if(o!==null){if(Array.isArray(a))for(let i=0,s=d.length;i<s;i++){let s=d[i],p=a[s.materialIndex],m=Math.max(s.start,f.start),h=Math.min(o.count,Math.min(s.start+s.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=o.getX(i),d=o.getX(i+1),f=o.getX(i+2);r=Yi(this,p,e,n,c,l,u,a,d,f),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=s.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),s=Math.min(o.count,f.start+f.count);for(let d=i,f=s;d<f;d+=3){let i=o.getX(d),s=o.getX(d+1),f=o.getX(d+2);r=Yi(this,a,e,n,c,l,u,i,s,f),r&&(r.faceIndex=Math.floor(d/3),t.push(r))}}}else if(s!==void 0){if(Array.isArray(a))for(let i=0,o=d.length;i<o;i++){let o=d[i],p=a[o.materialIndex],m=Math.max(o.start,f.start),h=Math.min(s.count,Math.min(o.start+o.count,f.start+f.count));for(let i=m,a=h;i<a;i+=3){let a=i,s=i+1,d=i+2;r=Yi(this,p,e,n,c,l,u,a,s,d),r&&(r.faceIndex=Math.floor(i/3),r.face.materialIndex=o.materialIndex,t.push(r))}}else{let i=Math.max(0,f.start),o=Math.min(s.count,f.start+f.count);for(let s=i,d=o;s<d;s+=3){let i=s,o=s+1,d=s+2;r=Yi(this,a,e,n,c,l,u,i,o,d),r&&(r.faceIndex=Math.floor(s/3),t.push(r))}}}}};function Ji(e,t,n,r,i,a,o,s){let c;if(c=t.side===1?r.intersectTriangle(o,a,i,!0,s):r.intersectTriangle(i,a,o,t.side===0,s),c===null)return null;Ki.copy(s),Ki.applyMatrix4(e.matrixWorld);let l=n.ray.origin.distanceTo(Ki);return l<n.near||l>n.far?null:{distance:l,point:Ki.clone(),object:e}}function Yi(e,t,n,r,i,a,o,s,c,l){e.getVertexAttribute(`position`,s,Pi),e.getVertexAttribute(`position`,c,Fi),e.getVertexAttribute(`position`,l,Ii);let u=Ji(e,t,n,r,Pi,Fi,Ii,Gi);if(u){let t=new W;hr.getBarycoord(Gi,Pi,Fi,Ii,t),i&&(e.getVertexAttribute(`uv`,s,Bi),e.getVertexAttribute(`uv`,c,Vi),e.getVertexAttribute(`uv`,l,Hi),u.uv=new U().addScaledVector(Bi,t.x).addScaledVector(Vi,t.y).addScaledVector(Hi,t.z)),a&&(e.getVertexAttribute(`uv1`,s,Bi),e.getVertexAttribute(`uv1`,c,Vi),e.getVertexAttribute(`uv1`,l,Hi),u.uv1=new U().addScaledVector(Bi,t.x).addScaledVector(Vi,t.y).addScaledVector(Hi,t.z)),o&&(e.getVertexAttribute(`normal`,s,Li),e.getVertexAttribute(`normal`,c,Ri),e.getVertexAttribute(`normal`,l,zi),u.normal=new W().addScaledVector(Li,t.x).addScaledVector(Ri,t.y).addScaledVector(zi,t.z),u.normal.dot(r.direction)>0&&u.normal.multiplyScalar(-1));let n={a:s,b:c,c:l,normal:new W,materialIndex:0};hr.getNormal(Pi,Fi,Ii,n.normal),u.face=n,u.barycoord=t}return u}var Xi=class extends un{constructor(e=null,t=1,n=1,r,i,a,o,s,c=ie,l=ie,u,d){super(null,a,o,s,c,l,r,i,u,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}},Zi=class extends Fr{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qi=new gn,$i=new gn,ea=[],ta=new gr,na=new gn,ra=new qi,ia=new Vr,aa=class extends qi{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Zi(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.previousMorphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let e=0;e<n;e++)this.setMatrixAt(e,na)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new gr),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),ta.copy(e.boundingBox).applyMatrix4(Qi),this.boundingBox.union(ta)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Vr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qi),ia.copy(e.boundingSphere).applyMatrix4(Qi),this.boundingSphere.union(ia)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),this.morphTexture=e.morphTexture===null?null:e.morphTexture.clone(),this.instanceColor=e.instanceColor===null?null:e.instanceColor.clone(),this.count=e.count,this.boundingBox=e.boundingBox===null?null:e.boundingBox.clone(),this.boundingSphere=e.boundingSphere===null?null:e.boundingSphere.clone(),this}getColorAt(e,t){return this.instanceColor===null?t.setRGB(1,1,1):t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){return t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,i=e*(n.length+1)+1;for(let e=0;e<n.length;e++)n[e]=r[i+e]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ra.geometry=this.geometry,ra.material=this.material,ra.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ia.copy(this.boundingSphere),ia.applyMatrix4(n),e.ray.intersectsSphere(ia)!==!1))for(let i=0;i<r;i++){this.getMatrixAt(i,Qi),$i.multiplyMatrices(n,Qi),ra.matrixWorld=$i,ra.raycast(e,ea);for(let e=0,n=ea.length;e<n;e++){let n=ea[e];n.instanceId=i,n.object=this,t.push(n)}ea.length=0}}setColorAt(e,t){return this.instanceColor===null&&(this.instanceColor=new Zi(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3),this}setMatrixAt(e,t){return t.toArray(this.instanceMatrix.array,e*16),this}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Xi(new Float32Array(r*this.count),r,this.count,De,he));let i=this.morphTexture.source.data.data,a=0;for(let e=0;e<n.length;e++)a+=n[e];let o=this.geometry.morphTargetsRelative?1:1-a,s=r*e;return i[s]=o,i.set(n,s+1),this}updateMorphTargets(){}dispose(){super.dispose(),this.instanceMatrix.dispose(),this.instanceColor!==null&&this.instanceColor.dispose(),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this.previousMorphTexture!==null&&(this.previousMorphTexture.dispose(),this.previousMorphTexture=null)}},oa=new Vr,sa=new U(.5,.5),ca=new W,la=class{constructor(e=new ai,t=new ai,n=new ai,r=new ai,i=new ai,a=new ai){this.planes=[e,t,n,r,i,a]}set(e,t,n,r,i,a){let o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(n),o[3].copy(r),o[4].copy(i),o[5].copy(a),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Tt,n=!1){let r=this.planes,i=e.elements,a=i[0],o=i[1],s=i[2],c=i[3],l=i[4],u=i[5],d=i[6],f=i[7],p=i[8],m=i[9],h=i[10],g=i[11],_=i[12],v=i[13],y=i[14],b=i[15];if(r[0].setComponents(c-a,f-l,g-p,b-_).normalize(),r[1].setComponents(c+a,f+l,g+p,b+_).normalize(),r[2].setComponents(c+o,f+u,g+m,b+v).normalize(),r[3].setComponents(c-o,f-u,g-m,b-v).normalize(),n)r[4].setComponents(s,d,h,y).normalize(),r[5].setComponents(c-s,f-d,g-h,b-y).normalize();else if(r[4].setComponents(c-s,f-d,g-h,b-y).normalize(),t===2e3)r[5].setComponents(c+s,f+d,g+h,b+y).normalize();else if(t===2001)r[5].setComponents(s,d,h,y).normalize();else throw Error(`THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: `+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),oa.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),oa.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(oa)}intersectsSprite(e){return oa.center.set(0,0,0),oa.radius=.7071067811865476+sa.distanceTo(e.center),oa.applyMatrix4(e.matrixWorld),this.intersectsSphere(oa)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let e=0;e<6;e++)if(t[e].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ca.x=r.normal.x>0?e.max.x:e.min.x,ca.y=r.normal.y>0?e.max.y:e.min.y,ca.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ca)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}},ua=new gn,da=class e{constructor(){this.coordinateSystem=Tt,this._frustums=[],this._count=0}setFromArrayCamera(e){let t=e.cameras,n=this._frustums;for(let e=0;e<t.length;e++){let r=t[e];ua.multiplyMatrices(r.projectionMatrix,r.matrixWorldInverse),n[e]===void 0&&(n[e]=new la),n[e].setFromProjectionMatrix(ua,r.coordinateSystem,r.reversedDepth)}return this._count=t.length,this}getFrustum(e){return this._frustums[e]}intersectsObject(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsObject(e))return!0;return!1}intersectsSprite(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSprite(e))return!0;return!1}intersectsSphere(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsSphere(e))return!0;return!1}intersectsBox(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].intersectsBox(e))return!0;return!1}containsPoint(e){let t=this._frustums;for(let n=0;n<this._count;n++)if(t[n].containsPoint(e))return!0;return!1}copy(e){this.coordinateSystem=e.coordinateSystem;let t=this._frustums,n=e._frustums;for(let r=0;r<e._count;r++)t[r]===void 0&&(t[r]=new la),t[r].copy(n[r]);return this._count=e._count,this}clone(){return new e().copy(this)}},fa=class extends si{constructor(e){super(),this.isPointsMaterial=!0,this.type=`PointsMaterial`,this.color=new q(0xffffff),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},pa=new gn,ma=new Oi,ha=new Vr,ga=new W,_a=class extends Gn{constructor(e=new Zr,t=new fa){super(),this.isPoints=!0,this.type=`Points`,this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.morphTargetInfluences=e.morphTargetInfluences===void 0?void 0:e.morphTargetInfluences.slice(),this.morphTargetDictionary=e.morphTargetDictionary===void 0?void 0:Object.assign({},e.morphTargetDictionary),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}intersectsFrustum(e){return e.intersectsObject(this)}raycast(e,t){let n=this.geometry,r=this.matrixWorld,i=e.params.Points.threshold,a=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),ha.copy(n.boundingSphere),ha.applyMatrix4(r),ha.radius+=i,e.ray.intersectsSphere(ha)===!1)return;pa.copy(r).invert(),ma.copy(e.ray).applyMatrix4(pa);let o=i/r.getMaxScaleOnAxis(),s=o*o,c=n.index,l=n.attributes.position;if(c!==null){let n=Math.max(0,a.start),i=Math.min(c.count,a.start+a.count);for(let a=n,o=i;a<o;a++){let n=c.getX(a);ga.fromBufferAttribute(l,n),va(ga,n,s,r,e,t,this)}}else{let n=Math.max(0,a.start),i=Math.min(l.count,a.start+a.count);for(let a=n,o=i;a<o;a++)ga.fromBufferAttribute(l,a),va(ga,a,s,r,e,t,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,t=Object.keys(e);if(t.length>0){let n=e[t[0]];if(n!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let e=0,t=n.length;e<t;e++){let t=n[e].name||String(e);this.morphTargetInfluences.push(0),this.morphTargetDictionary[t]=e}}}}};function va(e,t,n,r,i,a,o){let s=ma.distanceSqToPoint(e);if(s<n){let n=new W;ma.closestPointToPoint(e,n),n.applyMatrix4(r);let c=i.ray.origin.distanceTo(n);if(c<i.near||c>i.far)return;a.push({distance:c,distanceToRay:Math.sqrt(s),point:n,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var ya=class extends un{constructor(e=[],t=301,n,r,i,a,o,s,c,l){super(e,t,n,r,i,a,o,s,c,l),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ba=class extends un{constructor(e,t,n,r,i,a,o,s,c){super(e,t,n,r,i,a,o,s,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},xa=class extends un{constructor(e,t,n=me,r,i,a,o=ie,s=ie,c,l=Te,u=1){if(l!==1026&&l!==1027)throw Error(`THREE.DepthTexture: format must be either THREE.DepthFormat or THREE.DepthStencilFormat`);super({width:e,height:t,depth:u},r,i,a,o,s,l,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new on(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return t.compareFunction=this.compareFunction,t}},Sa=class extends xa{constructor(e,t=me,n=301,r,i,a=ie,o=ie,s,c=Te){let l={width:e,height:e,depth:1},u=[l,l,l,l,l,l];super(e,e,t,n,r,i,a,o,s,c),this.image=u,this.isCubeDepthTexture=!0,this.isCubeTexture=!0}get images(){return this.image}set images(e){this.image=e}},Ca=class extends un{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}},wa=class e extends Zr{constructor(e=1,t=1,n=1,r=1,i=1,a=1){super(),this.type=`BoxGeometry`,this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:i,depthSegments:a};let o=this;r=Math.floor(r),i=Math.floor(i),a=Math.floor(a);let s=[],c=[],l=[],u=[],d=0,f=0;p(`z`,`y`,`x`,-1,-1,n,t,e,a,i,0),p(`z`,`y`,`x`,1,-1,n,t,-e,a,i,1),p(`x`,`z`,`y`,1,1,e,n,t,r,a,2),p(`x`,`z`,`y`,1,-1,e,n,-t,r,a,3),p(`x`,`y`,`z`,1,-1,e,t,n,r,i,4),p(`x`,`y`,`z`,-1,-1,e,t,-n,r,i,5),this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2));function p(e,t,n,r,i,a,p,m,h,g,_){let v=a/h,y=p/g,b=a/2,x=p/2,S=m/2,C=h+1,w=g+1,T=0,E=0,D=new W;for(let a=0;a<w;a++){let o=a*y-x;for(let s=0;s<C;s++)D[e]=(s*v-b)*r,D[t]=o*i,D[n]=S,c.push(D.x,D.y,D.z),D[e]=0,D[t]=0,D[n]=m>0?1:-1,l.push(D.x,D.y,D.z),u.push(s/h),u.push(1-a/g),T+=1}for(let e=0;e<g;e++)for(let t=0;t<h;t++){let n=d+t+C*e,r=d+t+C*(e+1),i=d+(t+1)+C*(e+1),a=d+(t+1)+C*e;s.push(n,r,a),s.push(r,i,a),E+=6}o.addGroup(f,E,_),f+=E,d+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}},Ta=class e extends Zr{constructor(e=1,t=1,n=4,r=8,i=1){super(),this.type=`CapsuleGeometry`,this.parameters={radius:e,height:t,capSegments:n,radialSegments:r,heightSegments:i},t=Math.max(0,t),n=Math.max(1,Math.floor(n)),r=Math.max(3,Math.floor(r)),i=Math.max(1,Math.floor(i));let a=[],o=[],s=[],c=[],l=t/2,u=Math.PI/2*e,d=t,f=2*u+d,p=n*2+i,m=r+1,h=new W,g=new W;for(let _=0;_<=p;_++){let v=0,y=0,b=0,x=0;if(_<=n){let t=_/n,r=t*Math.PI/2;y=-l-e*Math.cos(r),b=e*Math.sin(r),x=-e*Math.cos(r),v=t*u}else if(_<=n+i){let r=(_-n)/i;y=-l+r*t,b=e,x=0,v=u+r*d}else{let t=(_-n-i)/n,r=t*Math.PI/2;y=l+e*Math.sin(r),b=e*Math.cos(r),x=e*Math.sin(r),v=u+d+t*u}let S=Math.max(0,Math.min(1,v/f)),C=0;_===0?C=-.5/r:_===p&&(C=.5/r);for(let e=0;e<=r;e++){let t=e/r,n=t*Math.PI*2,i=Math.sin(n),a=Math.cos(n);g.x=-b*a,g.y=y,g.z=b*i,o.push(g.x,g.y,g.z),h.set(-b*a,x,b*i),h.normalize(),s.push(h.x,h.y,h.z),c.push(t+C,S)}if(_>0){let e=(_-1)*m;for(let t=0;t<r;t++){let n=e+t,r=e+t+1,i=_*m+t,o=_*m+t+1;a.push(n,r,i),a.push(r,o,i)}}}this.setIndex(a),this.setAttribute(`position`,new J(o,3)),this.setAttribute(`normal`,new J(s,3)),this.setAttribute(`uv`,new J(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.height,t.capSegments,t.radialSegments,t.heightSegments)}},Ea=class e extends Zr{constructor(e=1,t=32,n=0,r=Math.PI*2){super(),this.type=`CircleGeometry`,this.parameters={radius:e,segments:t,thetaStart:n,thetaLength:r},t=Math.max(3,t);let i=[],a=[],o=[],s=[],c=new W,l=new U;a.push(0,0,0),o.push(0,0,1),s.push(.5,.5);for(let i=0,u=3;i<=t;i++,u+=3){let d=n+i/t*r;c.x=e*Math.cos(d),c.y=e*Math.sin(d),a.push(c.x,c.y,c.z),o.push(0,0,1),l.x=(a[u]/e+1)/2,l.y=(a[u+1]/e+1)/2,s.push(l.x,l.y)}for(let e=1;e<=t;e++)i.push(e,e+1,0);this.setIndex(i),this.setAttribute(`position`,new J(a,3)),this.setAttribute(`normal`,new J(o,3)),this.setAttribute(`uv`,new J(s,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.segments,t.thetaStart,t.thetaLength)}},Da=class e extends Zr{constructor(e=1,t=1,n=1,r=32,i=1,a=!1,o=0,s=Math.PI*2){super(),this.type=`CylinderGeometry`,this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:i,openEnded:a,thetaStart:o,thetaLength:s};let c=this;r=Math.floor(r),i=Math.floor(i);let l=[],u=[],d=[],f=[],p=0,m=[],h=n/2,g=0;_(),a===!1&&(e>0&&v(!0),t>0&&v(!1)),this.setIndex(l),this.setAttribute(`position`,new J(u,3)),this.setAttribute(`normal`,new J(d,3)),this.setAttribute(`uv`,new J(f,2));function _(){let a=new W,_=new W,v=0,y=(t-e)/n;for(let c=0;c<=i;c++){let l=[],g=c/i,v=g*(t-e)+e;for(let e=0;e<=r;e++){let t=e/r,i=t*s+o,c=Math.sin(i),m=Math.cos(i);_.x=v*c,_.y=-g*n+h,_.z=v*m,u.push(_.x,_.y,_.z),a.set(c,y,m).normalize(),d.push(a.x,a.y,a.z),f.push(t,1-g),l.push(p++)}m.push(l)}for(let n=0;n<r;n++)for(let r=0;r<i;r++){let a=m[r][n],o=m[r+1][n],s=m[r+1][n+1],c=m[r][n+1];(e>0||r!==0)&&(l.push(a,o,c),v+=3),(t>0||r!==i-1)&&(l.push(o,s,c),v+=3)}c.addGroup(g,v,0),g+=v}function v(n){let i=p,a=new U,m=new W,_=0,v=n===!0?e:t,y=n===!0?1:-1;for(let e=1;e<=r;e++)u.push(0,h*y,0),d.push(0,y,0),f.push(.5,.5),p++;let b=p;for(let e=0;e<=r;e++){let t=e/r*s+o,n=Math.cos(t),i=Math.sin(t);m.x=v*i,m.y=h*y,m.z=v*n,u.push(m.x,m.y,m.z),d.push(0,y,0),a.x=n*.5+.5,a.y=i*.5*y+.5,f.push(a.x,a.y),p++}for(let e=0;e<r;e++){let t=i+e,r=b+e;n===!0?l.push(r,r+1,t):l.push(r+1,r,t),_+=3}c.addGroup(g,_,n===!0?1:2),g+=_}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},Oa=class e extends Da{constructor(e=1,t=1,n=32,r=1,i=!1,a=0,o=Math.PI*2){super(0,e,t,n,r,i,a,o),this.type=`ConeGeometry`,this.parameters={radius:e,height:t,radialSegments:n,heightSegments:r,openEnded:i,thetaStart:a,thetaLength:o}}static fromJSON(t){return new e(t.radius,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}},ka=class e extends Zr{constructor(e=[],t=[],n=1,r=0){super(),this.type=`PolyhedronGeometry`,this.parameters={vertices:e,indices:t,radius:n,detail:r};let i=[],a=[];o(r),c(n),l(),this.setAttribute(`position`,new J(i,3)),this.setAttribute(`normal`,new J(i.slice(),3)),this.setAttribute(`uv`,new J(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(e){let n=new W,r=new W,i=new W;for(let a=0;a<t.length;a+=3)f(t[a+0],n),f(t[a+1],r),f(t[a+2],i),s(n,r,i,e)}function s(e,t,n,r){let i=r+1,a=[];for(let r=0;r<=i;r++){a[r]=[];let o=e.clone().lerp(n,r/i),s=t.clone().lerp(n,r/i),c=i-r;for(let e=0;e<=c;e++)e===0&&r===i?a[r][e]=o:a[r][e]=o.clone().lerp(s,e/c)}for(let e=0;e<i;e++)for(let t=0;t<2*(i-e)-1;t++){let n=Math.floor(t/2);t%2==0?(d(a[e][n+1]),d(a[e+1][n]),d(a[e][n])):(d(a[e][n+1]),d(a[e+1][n+1]),d(a[e+1][n]))}}function c(e){let t=new W;for(let n=0;n<i.length;n+=3)t.x=i[n+0],t.y=i[n+1],t.z=i[n+2],t.normalize().multiplyScalar(e),i[n+0]=t.x,i[n+1]=t.y,i[n+2]=t.z}function l(){let e=new W;for(let t=0;t<i.length;t+=3){e.x=i[t+0],e.y=i[t+1],e.z=i[t+2];let n=h(e)/2/Math.PI+.5,r=g(e)/Math.PI+.5;a.push(n,1-r)}p(),u()}function u(){for(let e=0;e<a.length;e+=6){let t=a[e+0],n=a[e+2],r=a[e+4];Math.max(t,n,r)>.9&&Math.min(t,n,r)<.1&&(t<.2&&(a[e+0]+=1),n<.2&&(a[e+2]+=1),r<.2&&(a[e+4]+=1))}}function d(e){i.push(e.x,e.y,e.z)}function f(t,n){let r=t*3;n.x=e[r+0],n.y=e[r+1],n.z=e[r+2]}function p(){let e=new W,t=new W,n=new W,r=new W,o=new U,s=new U,c=new U;for(let l=0,u=0;l<i.length;l+=9,u+=6){e.set(i[l+0],i[l+1],i[l+2]),t.set(i[l+3],i[l+4],i[l+5]),n.set(i[l+6],i[l+7],i[l+8]),o.set(a[u+0],a[u+1]),s.set(a[u+2],a[u+3]),c.set(a[u+4],a[u+5]),r.copy(e).add(t).add(n).divideScalar(3);let d=h(r);m(o,u+0,e,d),m(s,u+2,t,d),m(c,u+4,n,d)}}function m(e,t,n,r){r<0&&e.x===1&&(a[t]=e.x-1),n.x===0&&n.z===0&&(a[t]=r/2/Math.PI+.5)}function h(e){return Math.atan2(e.z,-e.x)}function g(e){return Math.atan2(-e.y,Math.sqrt(e.x*e.x+e.z*e.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.vertices,t.indices,t.radius,t.detail)}},Aa=class{constructor(){this.type=`Curve`,this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){B(`Curve: .getPoint() not implemented.`)}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),i=0;t.push(0);for(let a=1;a<=e;a++)n=this.getPoint(a/e),i+=n.distanceTo(r),t.push(i),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,i=n.length,a;a=t||e*n[i-1];let o=0,s=i-1,c;for(;o<=s;)if(r=Math.floor(o+(s-o)/2),c=n[r]-a,c<0)o=r+1;else if(c>0)s=r-1;else{s=r;break}if(r=s,n[r]===a)return r/(i-1);let l=n[r],u=n[r+1]-l,d=(a-l)/u;return(r+d)/(i-1)}getTangent(e,t){let n=1e-4,r=e-n,i=e+n;r<0&&(r=0),i>1&&(i=1);let a=this.getPoint(r),o=this.getPoint(i),s=t||(a.isVector2?new U:new W);return s.copy(o).sub(a).normalize(),s}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],i=[],a=[],o=new W,s=new gn;for(let t=0;t<=e;t++){let n=t/e;r[t]=this.getTangentAt(n,new W)}i[0]=new W,a[0]=new W;let c=Number.MAX_VALUE,l=Math.abs(r[0].x),u=Math.abs(r[0].y),d=Math.abs(r[0].z);l<=c&&(c=l,n.set(1,0,0)),u<=c&&(c=u,n.set(0,1,0)),d<=c&&n.set(0,0,1),o.crossVectors(r[0],n).normalize(),i[0].crossVectors(r[0],o),a[0].crossVectors(r[0],i[0]);for(let t=1;t<=e;t++){if(i[t]=i[t-1].clone(),a[t]=a[t-1].clone(),o.crossVectors(r[t-1],r[t]),o.length()>2**-52){o.normalize();let e=Math.acos(H(r[t-1].dot(r[t]),-1,1));i[t].applyMatrix4(s.makeRotationAxis(o,e))}a[t].crossVectors(r[t],i[t])}if(t===!0){let t=Math.acos(H(i[0].dot(i[e]),-1,1));t/=e,r[0].dot(o.crossVectors(i[0],i[e]))>0&&(t=-t);for(let n=1;n<=e;n++)i[n].applyMatrix4(s.makeRotationAxis(r[n],t*n)),a[n].crossVectors(r[n],i[n])}return{tangents:r,normals:i,binormals:a}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}toJSON(){let e={metadata:{version:4.7,type:`Curve`,generator:`Curve.toJSON`}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this.cacheArcLengths=null,this}},ja=class extends Aa{constructor(e=0,t=0,n=1,r=1,i=0,a=Math.PI*2,o=!1,s=0){super(),this.isEllipseCurve=!0,this.type=`EllipseCurve`,this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=i,this.aEndAngle=a,this.aClockwise=o,this.aRotation=s}getPoint(e,t=new U){let n=t,r=Math.PI*2,i=this.aEndAngle-this.aStartAngle,a=Math.abs(i)<2**-52;for(;i<0;)i+=r;for(;i>r;)i-=r;i<2**-52&&(i=a?0:r),this.aClockwise===!0&&!a&&(i===r?i=-r:i-=r);let o=this.aStartAngle+e*i,s=this.aX+this.xRadius*Math.cos(o),c=this.aY+this.yRadius*Math.sin(o);if(this.aRotation!==0){let e=Math.cos(this.aRotation),t=Math.sin(this.aRotation),n=s-this.aX,r=c-this.aY;s=n*e-r*t+this.aX,c=n*t+r*e+this.aY}return n.set(s,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},Ma=class extends ja{constructor(e,t,n,r,i,a){super(e,t,n,n,r,i,a),this.isArcCurve=!0,this.type=`ArcCurve`}};function Na(){let e=0,t=0,n=0,r=0;function i(i,a,o,s){e=i,t=o,n=-3*i+3*a-2*o-s,r=2*i-2*a+o+s}return{initCatmullRom:function(e,t,n,r,a){i(t,n,a*(n-e),a*(r-t))},initNonuniformCatmullRom:function(e,t,n,r,a,o,s){let c=(t-e)/a-(n-e)/(a+o)+(n-t)/o,l=(n-t)/o-(r-t)/(o+s)+(r-n)/s;c*=o,l*=o,i(t,n,c,l)},calc:function(i){let a=i*i,o=a*i;return e+t*i+n*a+r*o}}}var Pa=new W,Fa=new W,Ia=new Na,La=new Na,Ra=new Na,za=class extends Aa{constructor(e=[],t=!1,n=`centripetal`,r=.5){super(),this.isCatmullRomCurve3=!0,this.type=`CatmullRomCurve3`,this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,i=r.length,a=(i-+!this.closed)*e,o=Math.floor(a),s=a-o;this.closed?o+=o>0?0:(Math.floor(Math.abs(o)/i)+1)*i:s===0&&o===i-1&&(o=i-2,s=1);let c,l;this.closed||o>0?c=r[(o-1)%i]:(Fa.subVectors(r[0],r[1]).add(r[0]),c=Fa);let u=r[o%i],d=r[(o+1)%i];if(this.closed||o+2<i?l=r[(o+2)%i]:(Pa.subVectors(r[i-1],r[i-2]).add(r[i-1]),l=Pa),this.curveType===`centripetal`||this.curveType===`chordal`){let e=this.curveType===`chordal`?.5:.25,t=c.distanceToSquared(u)**+e,n=u.distanceToSquared(d)**+e,r=d.distanceToSquared(l)**+e;n<1e-4&&(n=1),t<1e-4&&(t=n),r<1e-4&&(r=n),Ia.initNonuniformCatmullRom(c.x,u.x,d.x,l.x,t,n,r),La.initNonuniformCatmullRom(c.y,u.y,d.y,l.y,t,n,r),Ra.initNonuniformCatmullRom(c.z,u.z,d.z,l.z,t,n,r)}else this.curveType===`catmullrom`&&(Ia.initCatmullRom(c.x,u.x,d.x,l.x,this.tension),La.initCatmullRom(c.y,u.y,d.y,l.y,this.tension),Ra.initCatmullRom(c.z,u.z,d.z,l.z,this.tension));return n.set(Ia.calc(s),La.calc(s),Ra.calc(s)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new W().fromArray(n))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Ba(e,t,n,r,i){let a=(r-t)*.5,o=(i-n)*.5,s=e*e,c=e*s;return(2*n-2*r+a+o)*c+(-3*n+3*r-2*a-o)*s+a*e+n}function Va(e,t){let n=1-e;return n*n*t}function Ha(e,t){return 2*(1-e)*e*t}function Ua(e,t){return e*e*t}function Wa(e,t,n,r){return Va(e,t)+Ha(e,n)+Ua(e,r)}function Ga(e,t){let n=1-e;return n*n*n*t}function Ka(e,t){let n=1-e;return 3*n*n*e*t}function qa(e,t){return 3*(1-e)*e*e*t}function Ja(e,t){return e*e*e*t}function Ya(e,t,n,r,i){return Ga(e,t)+Ka(e,n)+qa(e,r)+Ja(e,i)}var Xa=class extends Aa{constructor(e=new U,t=new U,n=new U,r=new U){super(),this.isCubicBezierCurve=!0,this.type=`CubicBezierCurve`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ya(e,r.x,i.x,a.x,o.x),Ya(e,r.y,i.y,a.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Za=class extends Aa{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type=`CubicBezierCurve3`,this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2,o=this.v3;return n.set(Ya(e,r.x,i.x,a.x,o.x),Ya(e,r.y,i.y,a.y,o.y),Ya(e,r.z,i.z,a.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},Qa=class extends Aa{constructor(e=new U,t=new U){super(),this.isLineCurve=!0,this.type=`LineCurve`,this.v1=e,this.v2=t}getPoint(e,t=new U){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new U){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},$a=class extends Aa{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type=`LineCurve3`,this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},eo=class extends Aa{constructor(e=new U,t=new U,n=new U){super(),this.isQuadraticBezierCurve=!0,this.type=`QuadraticBezierCurve`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new U){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Wa(e,r.x,i.x,a.x),Wa(e,r.y,i.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},to=class extends Aa{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type=`QuadraticBezierCurve3`,this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,i=this.v1,a=this.v2;return n.set(Wa(e,r.x,i.x,a.x),Wa(e,r.y,i.y,a.y),Wa(e,r.z,i.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},no=class extends Aa{constructor(e=[]){super(),this.isSplineCurve=!0,this.type=`SplineCurve`,this.points=e}getPoint(e,t=new U){let n=t,r=this.points,i=(r.length-1)*e,a=Math.floor(i),o=i-a,s=r[a===0?a:a-1],c=r[a],l=r[a>r.length-2?r.length-1:a+1],u=r[a>r.length-3?r.length-1:a+2];return n.set(Ba(o,s.x,c.x,l.x,u.x),Ba(o,s.y,c.y,l.y,u.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let n=this.points[t];e.points.push(n.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let n=e.points[t];this.points.push(new U().fromArray(n))}return this}},ro=Object.freeze({__proto__:null,ArcCurve:Ma,CatmullRomCurve3:za,CubicBezierCurve:Xa,CubicBezierCurve3:Za,EllipseCurve:ja,LineCurve:Qa,LineCurve3:$a,QuadraticBezierCurve:eo,QuadraticBezierCurve3:to,SplineCurve:no}),io=class extends Aa{constructor(){super(),this.type=`CurvePath`,this.curves=[],this.autoClose=!1,this.cacheLengths=null}add(e){this.curves.push(e)}closePath(){let e=this.curves[0].getPoint(0),t=this.curves[this.curves.length-1].getPoint(1);if(!e.equals(t)){let n=e.isVector2===!0?`LineCurve`:`LineCurve3`;this.curves.push(new ro[n](t,e))}return this}getPoint(e,t){let n=e*this.getLength(),r=this.getCurveLengths(),i=0;for(;i<r.length;){if(r[i]>=n){let e=r[i]-n,a=this.curves[i],o=a.getLength(),s=o===0?0:1-e/o;return a.getPointAt(s,t)}i++}return null}getLength(){let e=this.getCurveLengths();return e[e.length-1]}updateArcLengths(){this.needsUpdate=!0,this.cacheLengths=null,this.getCurveLengths()}getCurveLengths(){if(this.cacheLengths&&this.cacheLengths.length===this.curves.length)return this.cacheLengths;let e=[],t=0;for(let n=0,r=this.curves.length;n<r;n++)t+=this.curves[n].getLength(),e.push(t);return this.cacheLengths=e,e}getSpacedPoints(e=40){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return this.autoClose&&t.push(t[0]),t}getPoints(e=12){let t=[],n;for(let r=0,i=this.curves;r<i.length;r++){let a=i[r],o=a.isEllipseCurve?e*2:a.isLineCurve||a.isLineCurve3?1:a.isSplineCurve?e*a.points.length:e,s=a.getPoints(o);for(let e=0;e<s.length;e++){let r=s[e];n&&n.equals(r)||(t.push(r),n=r)}}return this.autoClose&&t.length>1&&!t[t.length-1].equals(t[0])&&t.push(t[0]),t}copy(e){super.copy(e),this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(n.clone())}return this.autoClose=e.autoClose,this.cacheLengths=null,this}toJSON(){let e=super.toJSON();e.autoClose=this.autoClose,e.curves=[];for(let t=0,n=this.curves.length;t<n;t++){let n=this.curves[t];e.curves.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.autoClose=e.autoClose,this.curves=[];for(let t=0,n=e.curves.length;t<n;t++){let n=e.curves[t];this.curves.push(new ro[n.type]().fromJSON(n))}return this.cacheLengths=null,this}},ao=class extends io{constructor(e){super(),this.type=`Path`,this.currentPoint=new U,e&&this.setFromPoints(e)}setFromPoints(e){this.moveTo(e[0].x,e[0].y);for(let t=1,n=e.length;t<n;t++)this.lineTo(e[t].x,e[t].y);return this}moveTo(e,t){return this.currentPoint.set(e,t),this}lineTo(e,t){let n=new Qa(this.currentPoint.clone(),new U(e,t));return this.curves.push(n),this.currentPoint.set(e,t),this}quadraticCurveTo(e,t,n,r){let i=new eo(this.currentPoint.clone(),new U(e,t),new U(n,r));return this.curves.push(i),this.currentPoint.set(n,r),this}bezierCurveTo(e,t,n,r,i,a){let o=new Xa(this.currentPoint.clone(),new U(e,t),new U(n,r),new U(i,a));return this.curves.push(o),this.currentPoint.set(i,a),this}splineThru(e){let t=new no([this.currentPoint.clone()].concat(e));return this.curves.push(t),this.currentPoint.copy(e[e.length-1]),this}arc(e,t,n,r,i,a){let o=this.currentPoint.x,s=this.currentPoint.y;return this.absarc(e+o,t+s,n,r,i,a),this}absarc(e,t,n,r,i,a){return this.absellipse(e,t,n,n,r,i,a),this}ellipse(e,t,n,r,i,a,o,s){let c=this.currentPoint.x,l=this.currentPoint.y;return this.absellipse(e+c,t+l,n,r,i,a,o,s),this}absellipse(e,t,n,r,i,a,o,s){let c=new ja(e,t,n,r,i,a,o,s);if(this.curves.length>0){let e=c.getPoint(0);e.equals(this.currentPoint)||this.lineTo(e.x,e.y)}this.curves.push(c);let l=c.getPoint(1);return this.currentPoint.copy(l),this}copy(e){return super.copy(e),this.currentPoint.copy(e.currentPoint),this}toJSON(){let e=super.toJSON();return e.currentPoint=this.currentPoint.toArray(),e}fromJSON(e){return super.fromJSON(e),this.currentPoint.fromArray(e.currentPoint),this}},oo=class extends ao{constructor(e){super(e),this.uuid=Bt(),this.type=`Shape`,this.holes=[]}getPointsHoles(e){let t=[];for(let n=0,r=this.holes.length;n<r;n++)t[n]=this.holes[n].getPoints(e);return t}extractPoints(e){return{shape:this.getPoints(e),holes:this.getPointsHoles(e)}}copy(e){super.copy(e),this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(n.clone())}return this}toJSON(){let e=super.toJSON();e.uuid=this.uuid,e.holes=[];for(let t=0,n=this.holes.length;t<n;t++){let n=this.holes[t];e.holes.push(n.toJSON())}return e}fromJSON(e){super.fromJSON(e),this.uuid=e.uuid,this.holes=[];for(let t=0,n=e.holes.length;t<n;t++){let n=e.holes[t];this.holes.push(new ao().fromJSON(n))}return this}};function so(e,t,n=2){let r=t&&t.length,i=r?t[0]*n:e.length,a=co(e,0,i,n,!0),o=[];if(!a||a.next===a.prev)return o;let s,c,l;if(r&&(a=go(e,t,a,n)),e.length>80*n){s=e[0],c=e[1];let t=s,r=c;for(let a=n;a<i;a+=n){let n=e[a],i=e[a+1];n<s&&(s=n),i<c&&(c=i),n>t&&(t=n),i>r&&(r=i)}l=Math.max(t-s,r-c),l=l===0?0:32767/l}return uo(a,o,n,s,c,l,0),o}function co(e,t,n,r,i){let a;if(i===Bo(e,t,n,r)>0)for(let i=t;i<n;i+=r)a=Lo(i/r|0,e[i],e[i+1],a);else for(let i=n-r;i>=t;i-=r)a=Lo(i/r|0,e[i],e[i+1],a);return a&&ko(a,a.next)&&(Ro(a),a=a.next),a}function lo(e,t){if(!e)return e;t||=e;let n=e,r;do if(r=!1,!n.steiner&&(ko(n,n.next)||Oo(n.prev,n,n.next)===0)){if(Ro(n),n=t=n.prev,n===n.next)break;r=!0}else n=n.next;while(r||n!==t);return t}function uo(e,t,n,r,i,a,o){if(!e)return;!o&&a&&xo(e,r,i,a);let s=e;for(;e.prev!==e.next;){let c=e.prev,l=e.next;if(a?po(e,r,i,a):fo(e))t.push(c.i,e.i,l.i),Ro(e),e=l.next,s=l.next;else if(e=l,e===s){o?o===1?(e=mo(lo(e),t),uo(e,t,n,r,i,a,2)):o===2&&ho(e,t,n,r,i,a):uo(lo(e),t,n,r,i,a,1);break}}}function fo(e){let t=e.prev,n=e,r=e.next;if(Oo(t,n,r)>=0)return!1;let i=t.x,a=n.x,o=r.x,s=t.y,c=n.y,l=r.y,u=Math.min(i,a,o),d=Math.min(s,c,l),f=Math.max(i,a,o),p=Math.max(s,c,l),m=r.next;for(;m!==t;){if(m.x>=u&&m.x<=f&&m.y>=d&&m.y<=p&&Eo(i,s,a,c,o,l,m.x,m.y)&&Oo(m.prev,m,m.next)>=0)return!1;m=m.next}return!0}function po(e,t,n,r){let i=e.prev,a=e,o=e.next;if(Oo(i,a,o)>=0)return!1;let s=i.x,c=a.x,l=o.x,u=i.y,d=a.y,f=o.y,p=Math.min(s,c,l),m=Math.min(u,d,f),h=Math.max(s,c,l),g=Math.max(u,d,f),_=Co(p,m,t,n,r),v=Co(h,g,t,n,r),y=e.prevZ,b=e.nextZ;for(;y&&y.z>=_&&b&&b.z<=v;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Eo(s,u,c,d,l,f,y.x,y.y)&&Oo(y.prev,y,y.next)>=0||(y=y.prevZ,b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Eo(s,u,c,d,l,f,b.x,b.y)&&Oo(b.prev,b,b.next)>=0))return!1;b=b.nextZ}for(;y&&y.z>=_;){if(y.x>=p&&y.x<=h&&y.y>=m&&y.y<=g&&y!==i&&y!==o&&Eo(s,u,c,d,l,f,y.x,y.y)&&Oo(y.prev,y,y.next)>=0)return!1;y=y.prevZ}for(;b&&b.z<=v;){if(b.x>=p&&b.x<=h&&b.y>=m&&b.y<=g&&b!==i&&b!==o&&Eo(s,u,c,d,l,f,b.x,b.y)&&Oo(b.prev,b,b.next)>=0)return!1;b=b.nextZ}return!0}function mo(e,t){let n=e;do{let r=n.prev,i=n.next.next;!ko(r,i)&&Ao(r,n,n.next,i)&&Po(r,i)&&Po(i,r)&&(t.push(r.i,n.i,i.i),Ro(n),Ro(n.next),n=e=i),n=n.next}while(n!==e);return lo(n)}function ho(e,t,n,r,i,a){let o=e;do{let e=o.next.next;for(;e!==o.prev;){if(o.i!==e.i&&Do(o,e)){let s=Io(o,e);o=lo(o,o.next),s=lo(s,s.next),uo(o,t,n,r,i,a,0),uo(s,t,n,r,i,a,0);return}e=e.next}o=o.next}while(o!==e)}function go(e,t,n,r){let i=[];for(let n=0,a=t.length;n<a;n++){let o=co(e,t[n]*r,n<a-1?t[n+1]*r:e.length,r,!1);o===o.next&&(o.steiner=!0),i.push(wo(o))}i.sort(_o);for(let e=0;e<i.length;e++)n=vo(i[e],n);return n}function _o(e,t){let n=e.x-t.x;return n===0&&(n=e.y-t.y,n===0&&(n=(e.next.y-e.y)/(e.next.x-e.x)-(t.next.y-t.y)/(t.next.x-t.x))),n}function vo(e,t){let n=yo(e,t);if(!n)return t;let r=Io(n,e);return lo(r,r.next),lo(n,n.next)}function yo(e,t){let n=t,r=e.x,i=e.y,a=-1/0,o;if(ko(e,n))return n;do{if(ko(e,n.next))return n.next;if(i<=n.y&&i>=n.next.y&&n.next.y!==n.y){let e=n.x+(i-n.y)*(n.next.x-n.x)/(n.next.y-n.y);if(e<=r&&e>a&&(a=e,o=n.x<n.next.x?n:n.next,e===r))return o}n=n.next}while(n!==t);if(!o)return null;let s=o,c=o.x,l=o.y,u=1/0;n=o;do{if(r>=n.x&&n.x>=c&&r!==n.x&&To(i<l?r:a,i,c,l,i<l?a:r,i,n.x,n.y)){let t=Math.abs(i-n.y)/(r-n.x);Po(n,e)&&(t<u||t===u&&(n.x>o.x||n.x===o.x&&bo(o,n)))&&(o=n,u=t)}n=n.next}while(n!==s);return o}function bo(e,t){return Oo(e.prev,e,t.prev)<0&&Oo(t.next,e,e.next)<0}function xo(e,t,n,r){let i=e;do i.z===0&&(i.z=Co(i.x,i.y,t,n,r)),i.prevZ=i.prev,i.nextZ=i.next,i=i.next;while(i!==e);i.prevZ.nextZ=null,i.prevZ=null,So(i)}function So(e){let t,n=1;do{let r=e,i;e=null;let a=null;for(t=0;r;){t++;let o=r,s=0;for(let e=0;e<n&&(s++,o=o.nextZ,o);e++);let c=n;for(;s>0||c>0&&o;)s!==0&&(c===0||!o||r.z<=o.z)?(i=r,r=r.nextZ,s--):(i=o,o=o.nextZ,c--),a?a.nextZ=i:e=i,i.prevZ=a,a=i;r=o}a.nextZ=null,n*=2}while(t>1);return e}function Co(e,t,n,r,i){return e=(e-n)*i|0,t=(t-r)*i|0,e=(e|e<<8)&0xff00ff,e=(e|e<<4)&0xf0f0f0f,e=(e|e<<2)&858993459,e=(e|e<<1)&0x55555555,t=(t|t<<8)&0xff00ff,t=(t|t<<4)&0xf0f0f0f,t=(t|t<<2)&858993459,t=(t|t<<1)&0x55555555,e|t<<1}function wo(e){let t=e,n=e;do(t.x<n.x||t.x===n.x&&t.y<n.y)&&(n=t),t=t.next;while(t!==e);return n}function To(e,t,n,r,i,a,o,s){return(i-o)*(t-s)>=(e-o)*(a-s)&&(e-o)*(r-s)>=(n-o)*(t-s)&&(n-o)*(a-s)>=(i-o)*(r-s)}function Eo(e,t,n,r,i,a,o,s){return(e!==o||t!==s)&&To(e,t,n,r,i,a,o,s)}function Do(e,t){return e.next.i!==t.i&&e.prev.i!==t.i&&!No(e,t)&&(Po(e,t)&&Po(t,e)&&Fo(e,t)&&(Oo(e.prev,e,t.prev)||Oo(e,t.prev,t))||ko(e,t)&&Oo(e.prev,e,e.next)>0&&Oo(t.prev,t,t.next)>0)}function Oo(e,t,n){return(t.y-e.y)*(n.x-t.x)-(t.x-e.x)*(n.y-t.y)}function ko(e,t){return e.x===t.x&&e.y===t.y}function Ao(e,t,n,r){let i=Mo(Oo(e,t,n)),a=Mo(Oo(e,t,r)),o=Mo(Oo(n,r,e)),s=Mo(Oo(n,r,t));return!!(i!==a&&o!==s||i===0&&jo(e,n,t)||a===0&&jo(e,r,t)||o===0&&jo(n,e,r)||s===0&&jo(n,t,r))}function jo(e,t,n){return t.x<=Math.max(e.x,n.x)&&t.x>=Math.min(e.x,n.x)&&t.y<=Math.max(e.y,n.y)&&t.y>=Math.min(e.y,n.y)}function Mo(e){return e>0?1:e<0?-1:0}function No(e,t){let n=e;do{if(n.i!==e.i&&n.next.i!==e.i&&n.i!==t.i&&n.next.i!==t.i&&Ao(n,n.next,e,t))return!0;n=n.next}while(n!==e);return!1}function Po(e,t){return Oo(e.prev,e,e.next)<0?Oo(e,t,e.next)>=0&&Oo(e,e.prev,t)>=0:Oo(e,t,e.prev)<0||Oo(e,e.next,t)<0}function Fo(e,t){let n=e,r=!1,i=(e.x+t.x)/2,a=(e.y+t.y)/2;do n.y>a!=n.next.y>a&&n.next.y!==n.y&&i<(n.next.x-n.x)*(a-n.y)/(n.next.y-n.y)+n.x&&(r=!r),n=n.next;while(n!==e);return r}function Io(e,t){let n=zo(e.i,e.x,e.y),r=zo(t.i,t.x,t.y),i=e.next,a=t.prev;return e.next=t,t.prev=e,n.next=i,i.prev=n,r.next=n,n.prev=r,a.next=r,r.prev=a,r}function Lo(e,t,n,r){let i=zo(e,t,n);return r?(i.next=r.next,i.prev=r,r.next.prev=i,r.next=i):(i.prev=i,i.next=i),i}function Ro(e){e.next.prev=e.prev,e.prev.next=e.next,e.prevZ&&(e.prevZ.nextZ=e.nextZ),e.nextZ&&(e.nextZ.prevZ=e.prevZ)}function zo(e,t,n){return{i:e,x:t,y:n,prev:null,next:null,z:0,prevZ:null,nextZ:null,steiner:!1}}function Bo(e,t,n,r){let i=0;for(let a=t,o=n-r;a<n;a+=r)i+=(e[o]-e[a])*(e[a+1]+e[o+1]),o=a;return i}var Vo=class{static triangulate(e,t,n=2){return so(e,t,n)}},Ho=class e{static area(e){let t=e.length,n=0;for(let r=t-1,i=0;i<t;r=i++)n+=e[r].x*e[i].y-e[i].x*e[r].y;return n*.5}static isClockWise(t){return e.area(t)<0}static triangulateShape(e,t){let n=[],r=[],i=[];Uo(e),Wo(n,e);let a=e.length;t.forEach(Uo);for(let e=0;e<t.length;e++)r.push(a),a+=t[e].length,Wo(n,t[e]);let o=Vo.triangulate(n,r);for(let e=0;e<o.length;e+=3)i.push(o.slice(e,e+3));return i}};function Uo(e){let t=e.length;t>2&&e[t-1].equals(e[0])&&e.pop()}function Wo(e,t){for(let n=0;n<t.length;n++)e.push(t[n].x),e.push(t[n].y)}var Go=class e extends Zr{constructor(e=new oo([new U(.5,.5),new U(-.5,.5),new U(-.5,-.5),new U(.5,-.5)]),t={}){super(),this.type=`ExtrudeGeometry`,this.parameters={shapes:e,options:t},e=Array.isArray(e)?e:[e];let n=this,r=[],i=[];for(let t=0,n=e.length;t<n;t++)a(e[t]);this.setAttribute(`position`,new J(r,3)),this.setAttribute(`uv`,new J(i,2)),this.computeVertexNormals();function a(e){let a=[],o=t.curveSegments===void 0?12:t.curveSegments,s=t.steps===void 0?1:t.steps,c=t.depth===void 0?1:t.depth,l=t.bevelEnabled===void 0||t.bevelEnabled,u=t.bevelThickness===void 0?.2:t.bevelThickness,d=t.bevelSize===void 0?u-.1:t.bevelSize,f=t.bevelOffset===void 0?0:t.bevelOffset,p=t.bevelSegments===void 0?3:t.bevelSegments,m=t.extrudePath,h=t.UVGenerator===void 0?Ko:t.UVGenerator,g,_=!1,v,y,b,x;if(m){g=m.getSpacedPoints(s),_=!0,l=!1;let e=m.isCatmullRomCurve3?m.closed:!1;v=m.computeFrenetFrames(s,e),y=new W,b=new W,x=new W}l||(p=0,u=0,d=0,f=0);let S=e.extractPoints(o),C=S.shape,w=S.holes;Ho.isClockWise(C)||(C=C.reverse());for(let e=0,t=w.length;e<t;e++){let t=w[e];Ho.isClockWise(t)&&(w[e]=t.reverse())}function T(e){let t=e[0];for(let n=1;n<=e.length;n++){let r=n%e.length,i=e[r],a=i.x-t.x,o=i.y-t.y,s=a*a+o*o,c=Math.max(Math.abs(i.x),Math.abs(i.y),Math.abs(t.x),Math.abs(t.y));s<=10000000000000001e-36*c*c?(e.splice(r,1),n--):t=i}}T(C),w.forEach(T);let E=w.length,D=C;for(let e=0;e<E;e++){let t=w[e];C=C.concat(t)}function O(e,t,n){return t||V(`ExtrudeGeometry: vec does not exist`),e.clone().addScaledVector(t,n)}let k=C.length;function A(e,t,n){let r,i,a,o=e.x-t.x,s=e.y-t.y,c=n.x-e.x,l=n.y-e.y,u=o*o+s*s,d=o*l-s*c;if(Math.abs(d)>2**-52){let d=Math.sqrt(u),f=Math.sqrt(c*c+l*l),p=t.x-s/d,m=t.y+o/d,h=n.x-l/f,g=n.y+c/f,_=((h-p)*l-(g-m)*c)/(o*l-s*c);r=p+o*_-e.x,i=m+s*_-e.y;let v=r*r+i*i;if(v<=2)return new U(r,i);a=Math.sqrt(v/2)}else{let e=!1;o>2**-52?c>2**-52&&(e=!0):o<-(2**-52)?c<-(2**-52)&&(e=!0):Math.sign(s)===Math.sign(l)&&(e=!0),e?(r=-s,i=o,a=Math.sqrt(u)):(r=o,i=s,a=Math.sqrt(u/2))}return new U(r/a,i/a)}let j=[];for(let e=0,t=D.length,n=t-1,r=e+1;e<t;e++,n++,r++)n===t&&(n=0),r===t&&(r=0),j[e]=A(D[e],D[n],D[r]);let ee=[],M,te=j.concat();for(let e=0,t=E;e<t;e++){let t=w[e];M=[];for(let e=0,n=t.length,r=n-1,i=e+1;e<n;e++,r++,i++)r===n&&(r=0),i===n&&(i=0),M[e]=A(t[e],t[r],t[i]);ee.push(M),te=te.concat(M)}let N;if(p===0)N=Ho.triangulateShape(D,w);else{let e=[],t=[];for(let n=0;n<p;n++){let r=n/p,i=u*Math.cos(r*Math.PI/2),a=d*Math.sin(r*Math.PI/2)+f;for(let t=0,n=D.length;t<n;t++){let n=O(D[t],j[t],a);oe(n.x,n.y,-i),r===0&&e.push(n)}for(let e=0,n=E;e<n;e++){let n=w[e];M=ee[e];let o=[];for(let e=0,t=n.length;e<t;e++){let t=O(n[e],M[e],a);oe(t.x,t.y,-i),r===0&&o.push(t)}r===0&&t.push(o)}}N=Ho.triangulateShape(e,t)}let P=N.length,ne=d+f;for(let e=0;e<k;e++){let t=l?O(C[e],te[e],ne):C[e];_?(b.copy(v.normals[0]).multiplyScalar(t.x),y.copy(v.binormals[0]).multiplyScalar(t.y),x.copy(g[0]).add(b).add(y),oe(x.x,x.y,x.z)):oe(t.x,t.y,0)}for(let e=1;e<=s;e++)for(let t=0;t<k;t++){let n=l?O(C[t],te[t],ne):C[t];_?(b.copy(v.normals[e]).multiplyScalar(n.x),y.copy(v.binormals[e]).multiplyScalar(n.y),x.copy(g[e]).add(b).add(y),oe(x.x,x.y,x.z)):oe(n.x,n.y,c/s*e)}for(let e=p-1;e>=0;e--){let t=e/p,n=u*Math.cos(t*Math.PI/2),r=d*Math.sin(t*Math.PI/2)+f;for(let e=0,t=D.length;e<t;e++){let t=O(D[e],j[e],r);oe(t.x,t.y,c+n)}for(let e=0,t=w.length;e<t;e++){let t=w[e];M=ee[e];for(let e=0,i=t.length;e<i;e++){let i=O(t[e],M[e],r);_?oe(i.x,i.y+g[s-1].y,g[s-1].x+n):oe(i.x,i.y,c+n)}}}re(),ie();function re(){let e=r.length/3;if(l){let e=0,t=k*e;for(let e=0;e<P;e++){let n=N[e];se(n[2]+t,n[1]+t,n[0]+t)}e=s+p*2,t=k*e;for(let e=0;e<P;e++){let n=N[e];se(n[0]+t,n[1]+t,n[2]+t)}}else{for(let e=0;e<P;e++){let t=N[e];se(t[2],t[1],t[0])}for(let e=0;e<P;e++){let t=N[e];se(t[0]+k*s,t[1]+k*s,t[2]+k*s)}}n.addGroup(e,r.length/3-e,0)}function ie(){let e=r.length/3,t=0;ae(D,t),t+=D.length;for(let e=0,n=w.length;e<n;e++){let n=w[e];ae(n,t),t+=n.length}n.addGroup(e,r.length/3-e,1)}function ae(e,t){let n=e.length;for(;--n>=0;){let r=n,i=n-1;i<0&&(i=e.length-1);for(let e=0,n=s+p*2;e<n;e++){let n=k*e,a=k*(e+1);ce(t+r+n,t+i+n,t+i+a,t+r+a)}}}function oe(e,t,n){a.push(e),a.push(t),a.push(n)}function se(e,t,i){le(e),le(t),le(i);let a=r.length/3,o=h.generateTopUV(n,r,a-3,a-2,a-1);F(o[0]),F(o[1]),F(o[2])}function ce(e,t,i,a){le(e),le(t),le(a),le(t),le(i),le(a);let o=r.length/3,s=h.generateSideWallUV(n,r,o-6,o-3,o-2,o-1);F(s[0]),F(s[1]),F(s[3]),F(s[1]),F(s[2]),F(s[3])}function le(e){r.push(a[e*3+0]),r.push(a[e*3+1]),r.push(a[e*3+2])}function F(e){i.push(e.x),i.push(e.y)}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return qo(this.parameters.shapes,this.parameters.options,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}let i=t.options.extrudePath;return i!==void 0&&(t.options.extrudePath=new ro[i.type]().fromJSON(i)),new e(r,t.options)}},Ko={generateTopUV:function(e,t,n,r,i){let a=t[n*3],o=t[n*3+1],s=t[r*3],c=t[r*3+1],l=t[i*3],u=t[i*3+1];return[new U(a,o),new U(s,c),new U(l,u)]},generateSideWallUV:function(e,t,n,r,i,a){let o=t[n*3],s=t[n*3+1],c=t[n*3+2],l=t[r*3],u=t[r*3+1],d=t[r*3+2],f=t[i*3],p=t[i*3+1],m=t[i*3+2],h=t[a*3],g=t[a*3+1],_=t[a*3+2];return Math.abs(s-u)<Math.abs(o-l)?[new U(o,1-c),new U(l,1-d),new U(f,1-m),new U(h,1-_)]:[new U(s,1-c),new U(u,1-d),new U(p,1-m),new U(g,1-_)]}};function qo(e,t,n){if(n.shapes=[],Array.isArray(e))for(let t=0,r=e.length;t<r;t++){let r=e[t];n.shapes.push(r.uuid)}else n.shapes.push(e.uuid);return n.options=Object.assign({},t),t.extrudePath!==void 0&&(n.options.extrudePath=t.extrudePath.toJSON()),n}var Jo=class e extends ka{constructor(e=1,t=0){let n=(1+Math.sqrt(5))/2,r=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1];super(r,[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1],e,t),this.type=`IcosahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Yo=class e extends ka{constructor(e=1,t=0){super([1,0,0,-1,0,0,0,1,0,0,-1,0,0,0,1,0,0,-1],[0,2,4,0,4,3,0,3,5,0,5,2,1,2,5,1,5,3,1,3,4,1,4,2],e,t),this.type=`OctahedronGeometry`,this.parameters={radius:e,detail:t}}static fromJSON(t){return new e(t.radius,t.detail)}},Xo=class e extends Zr{constructor(e=1,t=1,n=1,r=1){super(),this.type=`PlaneGeometry`,this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let i=e/2,a=t/2,o=Math.floor(n),s=Math.floor(r),c=o+1,l=s+1,u=e/o,d=t/s,f=[],p=[],m=[],h=[];for(let e=0;e<l;e++){let t=e*d-a;for(let n=0;n<c;n++){let r=n*u-i;p.push(r,-t,0),m.push(0,0,1),h.push(n/o),h.push(1-e/s)}}for(let e=0;e<s;e++)for(let t=0;t<o;t++){let n=t+c*e,r=t+c*(e+1),i=t+1+c*(e+1),a=t+1+c*e;f.push(n,r,a),f.push(r,i,a)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.width,t.height,t.widthSegments,t.heightSegments)}},Zo=class e extends Zr{constructor(e=new oo([new U(0,.5),new U(-.5,-.5),new U(.5,-.5)]),t=12){super(),this.type=`ShapeGeometry`,this.parameters={shapes:e,curveSegments:t};let n=[],r=[],i=[],a=[],o=0,s=0;if(Array.isArray(e)===!1)c(e);else for(let t=0;t<e.length;t++)c(e[t]),this.addGroup(o,s,t),o+=s,s=0;this.setIndex(n),this.setAttribute(`position`,new J(r,3)),this.setAttribute(`normal`,new J(i,3)),this.setAttribute(`uv`,new J(a,2));function c(e){let o=r.length/3,c=e.extractPoints(t),l=c.shape,u=c.holes;Ho.isClockWise(l)===!1&&(l=l.reverse());for(let e=0,t=u.length;e<t;e++){let t=u[e];Ho.isClockWise(t)===!0&&(u[e]=t.reverse())}let d=Ho.triangulateShape(l,u);for(let e=0,t=u.length;e<t;e++){let t=u[e];l=l.concat(t)}for(let e=0,t=l.length;e<t;e++){let t=l[e];r.push(t.x,t.y,0),i.push(0,0,1),a.push(t.x,t.y)}for(let e=0,t=d.length;e<t;e++){let t=d[e],r=t[0]+o,i=t[1]+o,a=t[2]+o;n.push(r,i,a),s+=3}}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return Qo(this.parameters.shapes,e)}static fromJSON(t,n){let r=[];for(let e=0,i=t.shapes.length;e<i;e++){let i=n[t.shapes[e]];r.push(i)}return new e(r,t.curveSegments)}};function Qo(e,t){if(t.shapes=[],Array.isArray(e))for(let n=0,r=e.length;n<r;n++){let r=e[n];t.shapes.push(r.uuid)}else t.shapes.push(e.uuid);return t}var $o=class e extends Zr{constructor(e=1,t=32,n=16,r=0,i=Math.PI*2,a=0,o=Math.PI){super(),this.type=`SphereGeometry`,this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:i,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let s=Math.min(a+o,Math.PI),c=0,l=[],u=new W,d=new W,f=[],p=[],m=[],h=[];for(let f=0;f<=n;f++){let g=[],_=f/n,v=a+_*o,y=e*Math.cos(v),b=Math.sqrt(e*e-y*y),x=0;f===0&&a===0?x=.5/t:f===n&&s===Math.PI&&(x=-.5/t);for(let e=0;e<=t;e++){let n=e/t,a=r+n*i;u.x=-b*Math.cos(a),u.y=y,u.z=b*Math.sin(a),p.push(u.x,u.y,u.z),d.copy(u).normalize(),m.push(d.x,d.y,d.z),h.push(n+x,1-_),g.push(c++)}l.push(g)}for(let e=0;e<n;e++)for(let r=0;r<t;r++){let t=l[e][r+1],i=l[e][r],o=l[e+1][r],c=l[e+1][r+1];(e!==0||a>0)&&f.push(t,i,c),(e!==n-1||s<Math.PI)&&f.push(i,o,c)}this.setIndex(f),this.setAttribute(`position`,new J(p,3)),this.setAttribute(`normal`,new J(m,3)),this.setAttribute(`uv`,new J(h,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}},es=class e extends Zr{constructor(e=1,t=.4,n=12,r=48,i=Math.PI*2,a=0,o=Math.PI*2){super(),this.type=`TorusGeometry`,this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:i,thetaStart:a,thetaLength:o},n=Math.floor(n),r=Math.floor(r);let s=[],c=[],l=[],u=[],d=new W,f=new W,p=new W;for(let s=0;s<=n;s++){let m=a+s/n*o;for(let a=0;a<=r;a++){let o=a/r*i;f.x=(e+t*Math.cos(m))*Math.cos(o),f.y=(e+t*Math.cos(m))*Math.sin(o),f.z=t*Math.sin(m),c.push(f.x,f.y,f.z),d.x=e*Math.cos(o),d.y=e*Math.sin(o),p.subVectors(f,d).normalize(),l.push(p.x,p.y,p.z),u.push(a/r),u.push(s/n)}}for(let e=1;e<=n;e++)for(let t=1;t<=r;t++){let n=(r+1)*e+t-1,i=(r+1)*(e-1)+t-1,a=(r+1)*(e-1)+t,o=(r+1)*e+t;s.push(n,i,o),s.push(i,a,o)}this.setIndex(s),this.setAttribute(`position`,new J(c,3)),this.setAttribute(`normal`,new J(l,3)),this.setAttribute(`uv`,new J(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(t){return new e(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc,t.thetaStart,t.thetaLength)}};function ts(e){let t={};for(let n in e){t[n]={};for(let r in e[n]){let i=e[n][r];if(rs(i))i.isRenderTargetTexture?(B(`UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms().`),t[n][r]=null):t[n][r]=i.clone();else if(Array.isArray(i)){if(rs(i[0])){let e=[];for(let t=0,n=i.length;t<n;t++)e[t]=i[t].clone();t[n][r]=e}else t[n][r]=i.slice()}else t[n][r]=i}}return t}function ns(e){let t={};for(let n=0;n<e.length;n++){let r=ts(e[n]);for(let e in r)t[e]=r[e]}return t}function rs(e){return e&&(e.isColor||e.isMatrix3||e.isMatrix4||e.isVector2||e.isVector3||e.isVector4||e.isTexture||e.isQuaternion)}function is(e){let t=[];for(let n=0;n<e.length;n++)t.push(e[n].clone());return t}function as(e){let t=e.getRenderTarget();return t===null?e.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:K.workingColorSpace}var os={clone:ts,merge:ns},ss=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cs=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ls=class extends si{constructor(e){super(),this.isShaderMaterial=!0,this.type=`ShaderMaterial`,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ss,this.fragmentShader=cs,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ts(e.uniforms),this.uniformsGroups=is(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.linewidth=e.linewidth,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this.defaultAttributeValues=Object.assign({},e.defaultAttributeValues),this.index0AttributeName=e.index0AttributeName,this.uniformsNeedUpdate=e.uniformsNeedUpdate,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let n in this.uniforms){let r=this.uniforms[n].value;r&&r.isTexture?t.uniforms[n]={type:`t`,value:r.toJSON(e).uuid}:r&&r.isColor?t.uniforms[n]={type:`c`,value:r.getHex()}:r&&r.isVector2?t.uniforms[n]={type:`v2`,value:r.toArray()}:r&&r.isVector3?t.uniforms[n]={type:`v3`,value:r.toArray()}:r&&r.isVector4?t.uniforms[n]={type:`v4`,value:r.toArray()}:r&&r.isMatrix3?t.uniforms[n]={type:`m3`,value:r.toArray()}:r&&r.isMatrix4?t.uniforms[n]={type:`m4`,value:r.toArray()}:t.uniforms[n]={value:r}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let e in this.extensions)this.extensions[e]===!0&&(n[e]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}fromJSON(e,t){if(super.fromJSON(e,t),e.uniforms!==void 0)for(let n in e.uniforms){let r=e.uniforms[n];switch(this.uniforms[n]={},r.type){case`t`:this.uniforms[n].value=t[r.value]||null;break;case`c`:this.uniforms[n].value=new q().setHex(r.value);break;case`v2`:this.uniforms[n].value=new U().fromArray(r.value);break;case`v3`:this.uniforms[n].value=new W().fromArray(r.value);break;case`v4`:this.uniforms[n].value=new dn().fromArray(r.value);break;case`m3`:this.uniforms[n].value=new G().fromArray(r.value);break;case`m4`:this.uniforms[n].value=new gn().fromArray(r.value);break;default:this.uniforms[n].value=r.value}}if(e.defines!==void 0&&(this.defines=e.defines),e.vertexShader!==void 0&&(this.vertexShader=e.vertexShader),e.fragmentShader!==void 0&&(this.fragmentShader=e.fragmentShader),e.glslVersion!==void 0&&(this.glslVersion=e.glslVersion),e.extensions!==void 0)for(let t in e.extensions)this.extensions[t]=e.extensions[t];return e.lights!==void 0&&(this.lights=e.lights),e.clipping!==void 0&&(this.clipping=e.clipping),this}},us=class extends ls{constructor(e){super(e),this.isRawShaderMaterial=!0,this.type=`RawShaderMaterial`}},ds=class extends si{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type=`MeshStandardMaterial`,this.defines={STANDARD:``},this.color=new q(0xffffff),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:``},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fs=class extends si{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type=`MeshLambertMaterial`,this.color=new q(0xffffff),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new q(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new U(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new En,this.combine=0,this.reflectivity=1,this.envMapIntensity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap=`round`,this.wireframeLinejoin=`round`,this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.envMapIntensity=e.envMapIntensity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},ps=class extends si{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type=`MeshDepthMaterial`,this.depthPacking=_t,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},ms=class extends si{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type=`MeshDistanceMaterial`,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function hs(e,t){return!e||e.constructor===t?e:typeof t.BYTES_PER_ELEMENT==`number`?new t(e):Array.prototype.slice.call(e)}function gs(e){return e!==void 0&&e.inTangents!==void 0&&e.outTangents!==void 0}var _s=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r===void 0?new t.constructor(n):r,this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],i=t[n-1];e:{t:{let a;n:{r:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<i)break r;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(i=r,r=t[++n],e<r)break t}a=t.length;break n}if(!(e>=i)){let o=t[1];e<o&&(n=2,i=o);for(let a=n-2;;){if(i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===a)break;if(r=i,i=t[--n-1],e>=i)break t}a=n,n=0;break n}break e}for(;n<a;){let r=n+a>>>1;e<t[r]?a=r:n=r+1}if(r=t[n],i=t[n-1],i===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,i,r)}return this.interpolate_(n,i,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,i=e*r;for(let e=0;e!==r;++e)t[e]=n[i+e];return t}interpolate_(){throw Error(`THREE.Interpolant: Call to abstract method.`)}intervalChanged_(){}},vs=class extends _s{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:mt,endingEnd:mt}}intervalChanged_(e,t,n){let r=this.parameterPositions,i=e-2,a=e+1,o=r[i],s=r[a];if(o===void 0)switch(this.getSettings_().endingStart){case ht:i=e,o=2*t-n;break;case gt:i=r.length-2,o=t+r[i]-r[i+1];break;default:i=e,o=n}if(s===void 0)switch(this.getSettings_().endingEnd){case ht:a=e,s=2*n-t;break;case gt:a=1,s=n+r[1]-r[0];break;default:a=e-1,s=t}let c=(n-t)*.5,l=this.valueSize;this._weightPrev=c/(t-o),this._weightNext=c/(s-n),this._offsetPrev=i*l,this._offsetNext=a*l}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,p=(n-t)/(r-t),m=p*p,h=m*p,g=-d*h+2*d*m-d*p,_=(1+d)*h+(-1.5-2*d)*m+(-.5+d)*p+1,v=(-1-f)*h+(1.5+f)*m+.5*p,y=f*h-f*m;for(let e=0;e!==o;++e)i[e]=g*a[l+e]+_*a[c+e]+v*a[s+e]+y*a[u+e];return i}},ys=class extends _s{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=(n-t)/(r-t),u=1-l;for(let e=0;e!==o;++e)i[e]=a[c+e]*u+a[s+e]*l;return i}},bs=class extends _s{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},xs=class extends _s{interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=e*o,c=s-o,l=this.inTangents,u=this.outTangents;if(!l||!u){let e=(n-t)/(r-t),l=1-e;for(let t=0;t!==o;++t)i[t]=a[c+t]*l+a[s+t]*e;return i}let d=o*2,f=e-1;for(let p=0;p!==o;++p){let o=a[c+p],m=a[s+p],h=f*d+p*2,g=u[h],_=u[h+1],v=e*d+p*2,y=l[v],b=l[v+1],x=ws(n,t,g,y,r);i[p]=Ss(x,o,_,b,m)}return i}};function Ss(e,t,n,r,i){let a=1-e;return a*a*a*t+3*a*a*e*n+3*a*e*e*r+e*e*e*i}function Cs(e,t,n,r,i){let a=1-e;return 3*a*a*(n-t)+6*a*e*(r-n)+3*e*e*(i-r)}function ws(e,t,n,r,i){let a=(e-t)/(i-t);for(let o=0;o<8;o++){let o=Ss(a,t,n,r,i)-e;if(Math.abs(o)<1e-10)break;let s=Cs(a,t,n,r,i);if(Math.abs(s)<1e-10)break;a=Math.max(0,Math.min(1,a-o/s))}return a}var Ts=class{constructor(e,t,n,r){if(e===void 0)throw Error(`THREE.KeyframeTrack: track name is undefined`);if(t===void 0||t.length===0)throw Error(`THREE.KeyframeTrack: no keyframes in track named `+e);this.name=e,this.times=hs(t,this.TimeBufferType),this.values=hs(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:hs(e.times,Array),values:hs(e.values,Array)};let t=e.getInterpolation();t!==e.DefaultInterpolation&&(n.interpolation=t),gs(e.settings)&&(n.settings={inTangents:hs(e.settings.inTangents,Array),outTangents:hs(e.settings.outTangents,Array)})}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new bs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new ys(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new vs(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodBezier(e){let t=new xs(this.times,this.values,this.getValueSize(),e);return this.settings&&(t.inTangents=this.settings.inTangents,t.outTangents=this.settings.outTangents),t}setInterpolation(e){let t;switch(e){case ut:t=this.InterpolantFactoryMethodDiscrete;break;case dt:t=this.InterpolantFactoryMethodLinear;break;case ft:t=this.InterpolantFactoryMethodSmooth;break;case pt:t=this.InterpolantFactoryMethodBezier}if(t===void 0){let t=`unsupported interpolation for `+this.ValueTypeName+` keyframe track named `+this.name;if(this.createInterpolant===void 0){if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw Error(t)}return B(`KeyframeTrack:`,t),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ut;case this.InterpolantFactoryMethodLinear:return dt;case this.InterpolantFactoryMethodSmooth:return ft;case this.InterpolantFactoryMethodBezier:return pt}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e;gs(this.settings)&&(Es(this.settings.inTangents,e),Es(this.settings.outTangents,e))}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e;gs(this.settings)&&(Ds(this.settings.inTangents,e),Ds(this.settings.outTangents,e))}return this}trim(e,t){let n=this.times,r=n.length,i=0,a=r-1;for(;i!==r&&n[i]<e;)++i;for(;a!==-1&&n[a]>t;)--a;if(++a,i!==0||a!==r){i>=a&&(a=Math.max(a,1),i=a-1);let e=this.getValueSize();this.times=n.slice(i,a),this.values=this.values.slice(i*e,a*e)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(V(`KeyframeTrack: Invalid value size in track.`,this),e=!1);let n=this.times,r=this.values,i=n.length;i===0&&(V(`KeyframeTrack: Track is empty.`,this),e=!1);let a=null;for(let t=0;t!==i;t++){let r=n[t];if(typeof r==`number`&&isNaN(r)){V(`KeyframeTrack: Time is not a valid number.`,this,t,r),e=!1;break}if(a!==null&&a>r){V(`KeyframeTrack: Out of order keys.`,this,t,r,a),e=!1;break}a=r}if(r!==void 0&&Dt(r))for(let t=0,n=r.length;t!==n;++t){let n=r[t];if(isNaN(n)){V(`KeyframeTrack: Value is not a valid number.`,this,t,n),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ft,i=e.length-1,a=1;for(let o=1;o<i;++o){let i=!1,s=e[o];if(s!==e[o+1]&&(o!==1||s!==e[0])){if(r)i=!0;else{let e=o*n,r=e-n,a=e+n;for(let o=0;o!==n;++o){let n=t[e+o];if(n!==t[r+o]||n!==t[a+o]){i=!0;break}}}}if(i){if(o!==a){e[a]=e[o];let r=o*n,i=a*n;for(let e=0;e!==n;++e)t[i+e]=t[r+e]}++a}}if(i>0){e[a]=e[i];for(let e=i*n,r=a*n,o=0;o!==n;++o)t[r+o]=t[e+o];++a}return a===e.length?(this.times=e,this.values=t):(this.times=e.slice(0,a),this.values=t.slice(0,a*n)),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=new this.constructor(this.name,e,t);return n.createInterpolant=this.createInterpolant,gs(this.settings)&&(n.settings={inTangents:this.settings.inTangents.slice(),outTangents:this.settings.outTangents.slice()}),n}};function Es(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]+=t}function Ds(e,t){for(let n=0,r=e.length;n!==r;n+=2)e[n]*=t}Ts.prototype.ValueTypeName=``,Ts.prototype.TimeBufferType=Float32Array,Ts.prototype.ValueBufferType=Float32Array,Ts.prototype.DefaultInterpolation=dt;var Os=class extends Ts{constructor(e,t,n){super(e,t,n)}};Os.prototype.ValueTypeName=`bool`,Os.prototype.ValueBufferType=Array,Os.prototype.DefaultInterpolation=ut,Os.prototype.InterpolantFactoryMethodLinear=void 0,Os.prototype.InterpolantFactoryMethodSmooth=void 0;var ks=class extends Ts{constructor(e,t,n,r){super(e,t,n,r)}};ks.prototype.ValueTypeName=`color`;var As=class extends Ts{constructor(e,t,n,r){super(e,t,n,r)}};As.prototype.ValueTypeName=`number`;var js=class extends _s{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let i=this.resultBuffer,a=this.sampleValues,o=this.valueSize,s=(n-t)/(r-t),c=e*o;for(let e=c+o;c!==e;c+=4)qt.slerpFlat(i,0,a,c-o,a,c,s);return i}},Ms=class extends Ts{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new js(this.times,this.values,this.getValueSize(),e)}};Ms.prototype.ValueTypeName=`quaternion`,Ms.prototype.InterpolantFactoryMethodSmooth=void 0;var Ns=class extends Ts{constructor(e,t,n){super(e,t,n)}};Ns.prototype.ValueTypeName=`string`,Ns.prototype.ValueBufferType=Array,Ns.prototype.DefaultInterpolation=ut,Ns.prototype.InterpolantFactoryMethodLinear=void 0,Ns.prototype.InterpolantFactoryMethodSmooth=void 0;var Ps=class extends Ts{constructor(e,t,n,r){super(e,t,n,r)}};Ps.prototype.ValueTypeName=`vector`;var Fs=class extends Gn{static registerNode(e){this.prototype._lightNode=e}constructor(e,t=1){super(),this.isLight=!0,this.type=`Light`,this.color=new q(e),this.intensity=t}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,t}},Is=class extends Fs{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type=`HemisphereLight`,this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.groundColor=new q(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}toJSON(e){let t=super.toJSON(e);return t.object.groundColor=this.groundColor.getHex(),t}},Ls=new gn,Rs=new W,zs=new W,Bs=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.biasNode=null,this.filterNode=null,this.shadowNode=null,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new U(512,512),this.mapType=F,this.map=null,this.mapPass=null,this.matrix=new gn,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new la,this._frameExtents=new U(1,1),this._viewportCount=1,this._viewports=[new dn(0,0,1,1)]}getViewportCount(){return this._viewportCount}getCamera(){return this.camera}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera;Rs.setFromMatrixPosition(e.matrixWorld),t.position.copy(Rs),zs.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(zs),t.updateMatrixWorld(),this._updateMatrix(t,this.matrix,this._frustum)}_updateMatrix(e,t,n,r){Ls.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),n.setFromProjectionMatrix(Ls,e.coordinateSystem,e.reversedDepth);let i=this._frameExtents,a=r?r.z/i.x:1,o=r?r.w/i.y:1,s=r?r.x/i.x:0,c=r?r.y/i.y:0;e.coordinateSystem===2001||e.reversedDepth?t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,1,0,0,0,0,1):t.set(.5*a,0,0,.5*a+s,0,.5*o,0,.5*o+c,0,0,.5,.5,0,0,0,1),t.multiply(Ls)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this.mapType=e.mapType,this.biasNode=e.biasNode,this.filterNode=e.filterNode,this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return e.intensity=this.intensity,e.bias=this.bias,e.normalBias=this.normalBias,e.radius=this.radius,e.autoUpdate=this.autoUpdate,e.blurSamples=this.blurSamples,e.mapSize=this.mapSize.toArray(),e.mapType=this.mapType,e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}},Vs=new W,Hs=new qt,Us=new W,Ws=class extends Gn{constructor(){super(),this.isCamera=!0,this.type=`Camera`,this.matrixWorldInverse=new gn,this.projectionMatrix=new gn,this.projectionMatrixInverse=new gn,this.coordinateSystem=Tt,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorld.decompose(Vs,Hs,Us),Us.x===1&&Us.y===1&&Us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vs,Hs,Us.set(1,1,1)).invert()}updateWorldMatrix(e,t,n=!1){let r=super.updateWorldMatrix(e,t,n);return this.matrixWorld.decompose(Vs,Hs,Us),Us.x===1&&Us.y===1&&Us.z===1?this.matrixWorldInverse.copy(this.matrixWorld).invert():this.matrixWorldInverse.compose(Vs,Hs,Us.set(1,1,1)).invert(),r}clone(){return new this.constructor().copy(this)}},Gs=new W,Ks=new U,qs=new U,Js=class extends Ws{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type=`PerspectiveCamera`,this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=zt*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(Rt*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return zt*2*Math.atan(Math.tan(Rt*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Gs.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z),Gs.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gs.x,Gs.y).multiplyScalar(-e/Gs.z)}getViewSize(e,t){return this.getViewBounds(e,Ks,qs),t.subVectors(qs,Ks)}setViewOffset(e,t,n,r,i,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(Rt*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,i=-.5*r,a=this.view;if(this.view!==null&&this.view.enabled){let e=a.fullWidth,o=a.fullHeight;i+=a.offsetX*r/e,t-=a.offsetY*n/o,r*=a.width/e,n*=a.height/o}let o=this.filmOffset;o!==0&&(i+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(i,i+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=class extends Bs{constructor(){super(new Js(90,1,.5,500)),this.isPointLightShadow=!0}},Xs=class extends Fs{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type=`PointLight`,this.distance=n,this.decay=r,this.shadow=new Ys}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.distance=this.distance,t.object.decay=this.decay,t.object.shadow=this.shadow.toJSON(),t}},Zs=class extends Ws{constructor(e=-1,t=1,n=1,r=-1,i=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type=`OrthographicCamera`,this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=i,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,i,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=i,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,i=n-e,a=n+e,o=r+t,s=r-t;if(this.view!==null&&this.view.enabled){let e=(this.right-this.left)/this.view.fullWidth/this.zoom,t=(this.top-this.bottom)/this.view.fullHeight/this.zoom;i+=e*this.view.offsetX,a=i+e*this.view.width,o-=t*this.view.offsetY,s=o-t*this.view.height}this.projectionMatrix.makeOrthographic(i,a,o,s,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Qs=class extends Bs{constructor(){super(new Zs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},$s=class extends Fs{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type=`DirectionalLight`,this.position.copy(Gn.DEFAULT_UP),this.updateMatrix(),this.target=new Gn,this.shadow=new Qs}dispose(){super.dispose(),this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}toJSON(e){let t=super.toJSON(e);return t.object.shadow=this.shadow.toJSON(),t.object.target=this.target.uuid,t}},ec=-90,tc=1,nc=class extends Gn{constructor(e,t,n){super(),this.type=`CubeCamera`,this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Js(ec,tc,e,t);r.layers=this.layers,this.add(r);let i=new Js(ec,tc,e,t);i.layers=this.layers,this.add(i);let a=new Js(ec,tc,e,t);a.layers=this.layers,this.add(a);let o=new Js(ec,tc,e,t);o.layers=this.layers,this.add(o);let s=new Js(ec,tc,e,t);s.layers=this.layers,this.add(s);let c=new Js(ec,tc,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,i,a,o,s]=t;for(let e of t)this.remove(e);if(e===2e3)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),i.up.set(0,0,-1),i.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),s.up.set(0,1,0),s.lookAt(0,0,-1);else if(e===2001)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),i.up.set(0,0,1),i.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),s.up.set(0,-1,0),s.lookAt(0,0,-1);else throw Error(`THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: `+e);for(let e of t)this.add(e),e.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[i,a,o,s,c,l]=this.children,u=e.getRenderTarget(),d=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),p=e.xr.enabled;e.xr.enabled=!1;let m=n.texture.mipmapsAutoUpdate;n.texture.mipmapsAutoUpdate=!1;let h=!1;h=e.isWebGLRenderer===!0?e.state.buffers.depth.getReversed():e.reversedDepthBuffer,e.setRenderTarget(n,0,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,i),e.setRenderTarget(n,1,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,a),e.setRenderTarget(n,2,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,o),e.setRenderTarget(n,3,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,s),e.setRenderTarget(n,4,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,c),n.texture.mipmapsAutoUpdate=m,e.setRenderTarget(n,5,r),h&&e.autoClear===!1&&e.clearDepth(),e.render(t,l),e.setRenderTarget(u,d,f),e.xr.enabled=p,n.texture.needsPMREMUpdate=!0}},rc=class extends Js{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e,this.perCameraFrustumCulled=!1}},ic=`\\[\\]\\.:\\/`,ac=RegExp(`[\\[\\]\\.:\\/]`,`g`),oc=`[^\\[\\]\\.:\\/]`,sc=`[^`+ic.replace(`\\.`,``)+`]`,cc=`((?:WC+[\\/:])*)`.replace(`WC`,oc),lc=`(WCOD+)?`.replace(`WCOD`,sc),uc=`(?:\\.(WC+)(?:\\[(.+)\\])?)?`.replace(`WC`,oc),dc=`\\.(WC+)(?:\\[(.+)\\])?`.replace(`WC`,oc),fc=RegExp(`^`+cc+lc+uc+dc+`$`),pc=[`material`,`materials`,`bones`,`map`],mc=[`__proto__`,`constructor`,`prototype`],hc=class{constructor(e,t,n){let r=n||gc.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,i=n.length;r!==i;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},gc=class e{constructor(t,n,r){this.path=n,this.parsedPath=r||e.parseTrackName(n),this.node=e.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,n,r){return t&&t.isAnimationObjectGroup?new e.Composite(t,n,r):new e(t,n,r)}static sanitizeNodeName(e){return e.replace(/\s/g,`_`).replace(ac,``)}static parseTrackName(e){let t=fc.exec(e);if(t===null)throw Error(`THREE.PropertyBinding: Cannot parse trackName: `+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(`.`);if(r!==void 0&&r!==-1){let e=n.nodeName.substring(r+1);pc.indexOf(e)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=e)}if(n.propertyName===null||n.propertyName.length===0)throw Error(`THREE.PropertyBinding: can not parse propertyName from trackName: `+e);return n}static findNode(e,t){if(t===void 0||t===``||t===`.`||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(e){for(let r=0;r<e.length;r++){let i=e[r];if(i.name===t||i.uuid===t)return i;let a=n(i.children);if(a)return a}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,i=n.length;r!==i;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let t=this.node,n=this.parsedPath,r=n.objectName,i=n.propertyName,a=n.propertyIndex;if(t||(t=e.findNode(this.rootNode,n.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){B(`PropertyBinding: No target node found for track: `+this.path+`.`);return}if(mc.includes(r)||mc.includes(n.objectIndex)||mc.includes(i)||mc.includes(a)){V(`PropertyBinding: Can not bind to unsafe property for track: `+this.path+`.`);return}if(r){let e=n.objectIndex;switch(r){case`materials`:if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.materials){V(`PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.`,this);return}t=t.material.materials;break;case`bones`:if(!t.skeleton){V(`PropertyBinding: Can not bind to bones as node does not have a skeleton.`,this);return}t=t.skeleton.bones;for(let n=0;n<t.length;n++)if(t[n].name===e){e=n;break}break;case`map`:if(`map`in t){t=t.map;break}if(!t.material){V(`PropertyBinding: Can not bind to material as node does not have a material.`,this);return}if(!t.material.map){V(`PropertyBinding: Can not bind to material.map as node.material does not have a map.`,this);return}t=t.material.map;break;default:if(t[r]===void 0){V(`PropertyBinding: Can not bind to objectName of node undefined.`,this);return}t=t[r]}if(e!==void 0){if(t[e]===void 0){V(`PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.`,this,t);return}t=t[e]}}let o=t[i];if(o===void 0){V(`PropertyBinding: Trying to update property for track: `+n.nodeName+`.`+i+` but it wasn't found.`,t);return}let s=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?s=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(s=this.Versioning.MatrixWorldNeedsUpdate);let c=this.BindingType.Direct;if(a!==void 0){if(i===`morphTargetInfluences`){if(!t.geometry){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.`,this);return}if(!t.geometry.morphAttributes){V(`PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.`,this);return}t.morphTargetDictionary[a]!==void 0&&(a=t.morphTargetDictionary[a])}if(o[a]===void 0){V(`PropertyBinding: Trying to update property index for track: `+this.path+` but it wasn't found.`,t);return}c=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=a}else o.fromArray!==void 0&&o.toArray!==void 0?(c=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(c=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=i;this.getValue=this.GetterByBindingType[c],this.setValue=this.SetterByBindingTypeAndVersioning[c][s]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};gc.Composite=hc,gc.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3},gc.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2},gc.prototype.GetterByBindingType=[gc.prototype._getValue_direct,gc.prototype._getValue_array,gc.prototype._getValue_arrayElement,gc.prototype._getValue_toArray],gc.prototype.SetterByBindingTypeAndVersioning=[[gc.prototype._setValue_direct,gc.prototype._setValue_direct_setNeedsUpdate,gc.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[gc.prototype._setValue_array,gc.prototype._setValue_array_setNeedsUpdate,gc.prototype._setValue_array_setMatrixWorldNeedsUpdate],[gc.prototype._setValue_arrayElement,gc.prototype._setValue_arrayElement_setNeedsUpdate,gc.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[gc.prototype._setValue_fromArray,gc.prototype._setValue_fromArray_setNeedsUpdate,gc.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var _c=new gn,vc=class{constructor(e,t,n=0,r=1/0){this.ray=new Oi(e,t),this.near=n,this.far=r,this.camera=null,this.layers=new Dn,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,t.projectionMatrix.elements[14]).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):V(`Raycaster: Unsupported camera type: `+t.type)}setFromXRController(e){return _c.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(_c),this}intersectObject(e,t=!0,n=[]){return bc(e,this,n,t),n.sort(yc),n}intersectObjects(e,t=!0,n=[]){for(let r=0,i=e.length;r<i;r++)bc(e[r],this,n,t);return n.sort(yc),n}};function yc(e,t){return e.distance-t.distance}function bc(e,t,n,r){let i=!0;if(e.layers.test(t.layers)&&e.raycast(t,n)===!1&&(i=!1),i===!0&&r===!0){let r=e.children;for(let e=0,i=r.length;e<i;e++)bc(r[e],t,n,!0)}}(class{static{this.prototype.isMatrix2=!0}constructor(e,t,n,r){this.elements=[1,0,0,1],e!==void 0&&this.set(e,t,n,r)}identity(){return this.set(1,0,0,1),this}fromArray(e,t=0){for(let n=0;n<4;n++)this.elements[n]=e[n+t];return this}set(e,t,n,r){let i=this.elements;return i[0]=e,i[2]=t,i[1]=n,i[3]=r,this}});var xc=new W,Sc=new W,Cc=new W,wc=new W,Tc=new W,Ec=new W,Dc=new W,Oc=class{constructor(e=new W,t=new W){this.start=e,this.end=t}set(e,t){return this.start.copy(e),this.end.copy(t),this}copy(e){return this.start.copy(e.start),this.end.copy(e.end),this}getCenter(e){return e.addVectors(this.start,this.end).multiplyScalar(.5)}delta(e){return e.subVectors(this.end,this.start)}distanceSq(){return this.start.distanceToSquared(this.end)}distance(){return this.start.distanceTo(this.end)}at(e,t){return this.delta(t).multiplyScalar(e).add(this.start)}closestPointToPointParameter(e,t){xc.subVectors(e,this.start),Sc.subVectors(this.end,this.start);let n=Sc.dot(Sc);if(n===0)return 0;let r=Sc.dot(xc)/n;return t&&(r=H(r,0,1)),r}closestPointToPoint(e,t,n){let r=this.closestPointToPointParameter(e,t);return this.delta(n).multiplyScalar(r).add(this.start)}distanceSqToLine3(e,t=Ec,n=Dc){let r=1e-8*1e-8,i,a,o=this.start,s=e.start,c=this.end,l=e.end;Cc.subVectors(c,o),wc.subVectors(l,s),Tc.subVectors(o,s);let u=Cc.dot(Cc),d=wc.dot(wc),f=wc.dot(Tc);if(u<=r&&d<=r)return t.copy(o),n.copy(s),t.distanceToSquared(n);if(u<=r)i=0,a=f/d,a=H(a,0,1);else{let e=Cc.dot(Tc);if(d<=r)a=0,i=H(-e/u,0,1);else{let t=Cc.dot(wc),n=u*d-t*t;i=n===0?0:H((t*f-e*d)/n,0,1),a=(t*i+f)/d,a<0?(a=0,i=H(-e/u,0,1)):a>1&&(a=1,i=H((t-e)/u,0,1))}}return t.copy(o).addScaledVector(Cc,i),n.copy(s).addScaledVector(wc,a),t.distanceToSquared(n)}applyMatrix4(e){return this.start.applyMatrix4(e),this.end.applyMatrix4(e),this}equals(e){return e.start.equals(this.start)&&e.end.equals(this.end)}clone(){return new this.constructor().copy(this)}};function kc(e,t,n,r){let i=Ac(r);switch(n){case Se:return e*t;case De:case Oe:return e*t/i.components*i.byteLength;case ke:case Ae:return e*t*2/i.components*i.byteLength;case Ce:return e*t*3/i.components*i.byteLength;case we:case je:return e*t*4/i.components*i.byteLength;case Me:case Ne:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case I:case Pe:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case Ie:case Le:return Math.max(e,16)*Math.max(t,8)/4;case Fe:case L:return Math.max(e,8)*Math.max(t,8)/2;case R:case z:case ze:case Be:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*8;case Re:case Ve:case He:case Ue:return Math.floor((e+3)/4)*Math.floor((t+3)/4)*16;case We:return Math.floor((e+4)/5)*Math.floor((t+3)/4)*16;case Ge:return Math.floor((e+4)/5)*Math.floor((t+4)/5)*16;case Ke:return Math.floor((e+5)/6)*Math.floor((t+4)/5)*16;case qe:return Math.floor((e+5)/6)*Math.floor((t+5)/6)*16;case Je:return Math.floor((e+7)/8)*Math.floor((t+4)/5)*16;case Ye:return Math.floor((e+7)/8)*Math.floor((t+5)/6)*16;case Xe:return Math.floor((e+7)/8)*Math.floor((t+7)/8)*16;case Ze:return Math.floor((e+9)/10)*Math.floor((t+4)/5)*16;case Qe:return Math.floor((e+9)/10)*Math.floor((t+5)/6)*16;case $e:return Math.floor((e+9)/10)*Math.floor((t+7)/8)*16;case et:return Math.floor((e+9)/10)*Math.floor((t+9)/10)*16;case tt:return Math.floor((e+11)/12)*Math.floor((t+9)/10)*16;case nt:return Math.floor((e+11)/12)*Math.floor((t+11)/12)*16;case rt:case it:case at:return Math.ceil(e/4)*Math.ceil(t/4)*16;case ot:case st:return Math.ceil(e/4)*Math.ceil(t/4)*8;case ct:case lt:return Math.ceil(e/4)*Math.ceil(t/4)*16}throw Error(`Unable to determine texture byte length for ${n} format.`)}function Ac(e){switch(e){case F:case ue:return{byteLength:1,components:1};case fe:case de:case ge:return{byteLength:2,components:1};case _e:case ve:return{byteLength:2,components:4};case me:case pe:case he:return{byteLength:4,components:1};case be:case xe:return{byteLength:4,components:3}}throw Error(`THREE.TextureUtils: Unknown texture type ${e}.`)}typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`register`,{detail:{revision:`188`}})),typeof window<`u`&&(window.__THREE__?B(`WARNING: Multiple instances of Three.js being imported.`):window.__THREE__=`188`);function jc(){let e=null,t=!1,n=null,r=null;function i(t,a){r=e.requestAnimationFrame(i),n(t,a)}return{start:function(){t!==!0&&n!==null&&e!==null&&(r=e.requestAnimationFrame(i),t=!0)},stop:function(){e!==null&&e.cancelAnimationFrame(r),t=!1},setAnimationLoop:function(e){n=e},setContext:function(t){e=t}}}function Mc(e){let t=new WeakMap;function n(t,n){let r=t.array,i=t.usage,a=r.byteLength,o=e.createBuffer();e.bindBuffer(n,o),e.bufferData(n,r,i),t.onUploadCallback();let s;if(r instanceof Float32Array)s=e.FLOAT;else if(typeof Float16Array<`u`&&r instanceof Float16Array)s=e.HALF_FLOAT;else if(r instanceof Uint16Array)s=e.UNSIGNED_SHORT;else if(r instanceof Int16Array)s=e.SHORT;else if(r instanceof Uint32Array)s=e.UNSIGNED_INT;else if(r instanceof Int32Array)s=e.INT;else if(r instanceof Int8Array)s=e.BYTE;else if(r instanceof Uint8Array)s=e.UNSIGNED_BYTE;else if(r instanceof Uint8ClampedArray)s=e.UNSIGNED_BYTE;else throw Error(`THREE.WebGLAttributes: Unsupported buffer data format: `+r);return{buffer:o,type:s,bytesPerElement:r.BYTES_PER_ELEMENT,version:t.version,size:a}}function r(t,n,r){let a=n.array,o=n.updateRanges;if(e.bindBuffer(r,t),o.length===0)e.bufferSubData(r,0,a);else{o.sort(i);let t=0;for(let e=1;e<o.length;e++){let n=o[t],r=o[e];r.start<=n.start+n.count+1?n.count=Math.max(n.count,r.start+r.count-n.start):(++t,o[t]=r)}o.length=t+1;for(let t=0,n=o.length;t<n;t++){let n=o[t];e.bufferSubData(r,n.start*a.BYTES_PER_ELEMENT,a,n.start,n.count)}n.clearUpdateRanges()}n.onUploadCallback()}function i(e,t){return e.start-t.start}function a(e){return e.isInterleavedBufferAttribute&&(e=e.data),t.get(e)}function o(n){n.isInterleavedBufferAttribute&&(n=n.data);let r=t.get(n);r&&(e.deleteBuffer(r.buffer),t.delete(n))}function s(e,i){if(e.isInterleavedBufferAttribute&&(e=e.data),e.isGLBufferAttribute){let n=t.get(e);(!n||n.version<e.version)&&t.set(e,{buffer:e.buffer,type:e.type,bytesPerElement:e.elementSize,version:e.version});return}let a=t.get(e);if(a===void 0)t.set(e,n(e,i));else if(a.version<e.version){if(a.size!==e.array.byteLength)throw Error(`THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.`);r(a.buffer,e,i),a.version=e.version}}return{get:a,remove:o,update:s}}var Y={alphahash_fragment:`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,alphahash_pars_fragment:`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,alphamap_fragment:`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,alphamap_pars_fragment:`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,alphatest_fragment:`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,alphatest_pars_fragment:`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,aomap_fragment:`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	#if defined( STANDARD )
		reflectedLight.indirectDiffuse *= computeMultiBounceOcclusion( ambientOcclusion, material.diffuseContribution );
	#else
		reflectedLight.indirectDiffuse *= ambientOcclusion;
	#endif
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= computeSpecularOcclusion( saturate( dot( geometryClearcoatNormal, geometryViewDir ) ), ambientOcclusion, material.clearcoatRoughness );
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		float specularOcclusion = computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
		reflectedLight.indirectSpecular *= computeMultiBounceOcclusion( specularOcclusion, material.specularColorBlended );
	#endif
#endif`,aomap_pars_fragment:`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,batching_pars_vertex:`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec4 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 );
	}
#endif`,batching_vertex:`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,begin_vertex:`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,beginnormal_vertex:`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,bsdfs:`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,iridescence_fragment:`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,bumpmap_pars_fragment:`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,clipping_planes_fragment:`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,clipping_planes_pars_fragment:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,clipping_planes_pars_vertex:`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,clipping_planes_vertex:`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,color_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#endif`,color_pars_fragment:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#endif`,color_pars_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec4 vColor;
#endif`,color_vertex:`#if defined( USE_COLOR ) || defined( USE_COLOR_ALPHA ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec4( 1.0 );
#endif
#ifdef USE_COLOR_ALPHA
	vColor *= color;
#elif defined( USE_COLOR )
	vColor.rgb *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.rgb *= instanceColor.rgb;
#endif
#ifdef USE_BATCHING_COLOR
	vColor *= getBatchingColor( getIndirectIndex( gl_DrawID ) );
#endif`,common:`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
#define inverseTransformDirection transformDirectionByInverseViewMatrix
vec3 transformNormalByInverseViewMatrix( in vec3 normal, in mat4 viewMatrix ) {
	return normalize( ( vec4( normal, 0.0 ) * viewMatrix ).xyz );
}
vec3 transformDirectionByInverseViewMatrix( in vec3 dir, in mat4 viewMatrix ) {
	return normalize( ( vec4( dir, 0.0 ) * viewMatrix ).xyz );
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,defaultnormal_vertex:`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
#endif`,displacementmap_pars_vertex:`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,displacementmap_vertex:`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,emissivemap_fragment:`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,emissivemap_pars_fragment:`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,colorspace_fragment:`gl_FragColor = linearToOutputTexel( gl_FragColor );`,colorspace_pars_fragment:`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,envmap_fragment:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * reflectVec );
		#ifdef ENVMAP_BLENDING_MULTIPLY
			outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_MIX )
			outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
		#elif defined( ENVMAP_BLENDING_ADD )
			outgoingLight += envColor.xyz * specularStrength * reflectivity;
		#endif
	#endif
#endif`,envmap_common_pars_fragment:`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform mat3 envMapRotation;
	uniform samplerCube envMap;
	#ifdef ENVMAP_TYPE_PMREM
		float roughnessToMip( const in float roughness ) {
			float r = clamp( roughness, 0.0, 1.0 );
			return ENVMAP_MAX_LOD * r * ( 2.0 - r );
		}
	#endif
#endif`,envmap_pars_fragment:`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,envmap_pars_vertex:`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,envmap_physical_pars_fragment:`#ifdef USE_ANISOTROPY
	vec3 getAnisotropyBentNormal( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
		vec3 bentNormal = cross( bitangent, viewDir );
		bentNormal = normalize( cross( bentNormal, bitangent ) );
		return normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
	}
#endif
#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 worldNormal = transformNormalByInverseViewMatrix( normal, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * worldNormal, ENVMAP_MAX_LOD );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_PMREM
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, pow4( roughness ) ) );
			reflectVec = transformDirectionByInverseViewMatrix( reflectVec, viewMatrix );
			vec4 envMapColor = textureLod( envMap, envMapRotation * reflectVec, roughnessToMip( roughness ) );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_RETROREFLECTION
		vec3 getIBLRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
			#ifdef ENVMAP_TYPE_PMREM
				vec3 retroVec = normalize( mix( viewDir, normal, pow4( roughness ) ) );
				retroVec = transformDirectionByInverseViewMatrix( retroVec, viewMatrix );
				vec4 envMapColor = textureLod( envMap, envMapRotation * retroVec, roughnessToMip( roughness ) );
				return envMapColor.rgb * envMapIntensity;
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_PMREM
				return getIBLRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
		#ifdef USE_RETROREFLECTION
			vec3 getIBLAnisotropyRetroRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
				#ifdef ENVMAP_TYPE_PMREM
					return getIBLRetroRadiance( viewDir, getAnisotropyBentNormal( viewDir, normal, roughness, bitangent, anisotropy ), roughness );
				#else
					return vec3( 0.0 );
				#endif
			}
		#endif
	#endif
#endif`,envmap_vertex:`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,fog_vertex:`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,fog_pars_vertex:`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,fog_fragment:`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,fog_pars_fragment:`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,gradientmap_pars_fragment:`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( textureLod( gradientMap, coord, 0.0 ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,lightmap_pars_fragment:`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,lights_lambert_fragment:`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,lights_lambert_pars_fragment:`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,lights_pars_begin:`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_SUN_LIGHTS > 0
	struct SunLight {
		vec3 direction;
		vec3 color;
	};
	uniform SunLight sunLights[ NUM_SUN_LIGHTS ];
	void getSunLightInfo( const in SunLight sunLight, out IncidentLight light ) {
		light.color = sunLight.color;
		light.direction = sunLight.direction;
		light.visible = true;
	}
#endif
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
	vec3 getHemisphereLightRadiance( const in HemisphereLight hemiLight, const in vec3 radianceVec, const in float roughness ) {
		float alpha = pow2( roughness );
		float t = 2.0 * alpha / ( 1.0 + alpha );
		float dotRL = dot( radianceVec, hemiLight.direction );
		float pixelHalfWidth = 0.5 * length( vec2( dFdx( dotRL ), dFdy( dotRL ) ) );
		float lobeWidth2 = pow2( t ) * ( 1.0 - pow2( dotRL ) );
		float upper = sqrt( pow2( dotRL + pixelHalfWidth ) + lobeWidth2 );
		float lower = sqrt( pow2( dotRL - pixelHalfWidth ) + lobeWidth2 );
		float hemiSpecularWeight = saturate( dotRL / max( upper + lower, 2e-4 ) + 0.5 );
		return mix( hemiLight.groundColor, hemiLight.skyColor, hemiSpecularWeight ) * RECIPROCAL_PI;
	}
#endif
vec3 getIndirectLightRadiance( const in vec3 lookupVec, const in vec3 lookupNormal, const in float roughness ) {
	vec3 radiance = getAmbientLightIrradiance( ambientLightColor ) * RECIPROCAL_PI;
	#if ( NUM_HEMI_LIGHTS > 0 )
		vec3 radianceVec = normalize( mix( lookupVec, lookupNormal, pow4( roughness ) ) );
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			radiance += getHemisphereLightRadiance( hemisphereLights[ i ], radianceVec, roughness );
		}
		#pragma unroll_loop_end
	#endif
	return radiance;
}
#include <lightprobes_pars_fragment>`,lights_toon_fragment:`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,lights_toon_pars_fragment:`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lights_phong_fragment:`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,lights_phong_pars_fragment:`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,lights_physical_fragment:`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.diffuseContribution = diffuseColor.rgb * ( 1.0 - metalnessFactor );
material.metalness = metalnessFactor;
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.045 );
material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef USE_DIFFUSE_ROUGHNESS
	float diffuseRoughnessFactor = diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		diffuseRoughnessFactor *= texture2D( diffuseRoughnessMap, vDiffuseRoughnessMapUv ).r;
	#endif
	material.diffuseRoughness = saturate( diffuseRoughnessFactor );
#endif
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor;
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = vec3( 0.04 );
	material.specularColorBlended = mix( material.specularColor, diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.045 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_RETROREFLECTION
	material.retroreflectivity = retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.0001, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,lights_physical_pars_fragment:`uniform sampler2D dfgLUT;
struct PhysicalMaterial {
	vec3 diffuseColor;
	vec3 diffuseContribution;
	vec3 specularColor;
	vec3 specularColorBlended;
	float roughness;
	float metalness;
	float specularF90;
	float dispersion;
	vec2 dfg;
	vec3 multiScatteringCompensation;
	#ifdef USE_DIFFUSE_ROUGHNESS
		float diffuseRoughness;
	#endif
	#ifdef USE_RETROREFLECTION
		float retroreflectivity;
	#endif
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0Dielectric;
		vec3 iridescenceF0Metallic;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
#ifdef USE_DIFFUSE_ROUGHNESS
	const float EON_EPSILON = 1e-7;
	float FON_DirectionalAlbedo( const in float mu, const in float roughness, const in float A ) {
		float muComp = 1.0 - mu;
		float gOverPi = muComp * ( 0.0571085289 + muComp * ( 0.491881867 + muComp * ( - 0.332181442 + muComp * 0.0714429953 ) ) );
		return A * ( 1.0 + roughness * gOverPi );
	}
	vec3 BRDF_EON( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 diffuseColor, const in float roughness ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return BRDF_Lambert( rho );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float s = dot( lightDir, viewDir ) - dotNL * dotNV;
		float sOverT = ( s > 0.0 ) ? s / max( max( dotNL, dotNV ), EON_EPSILON ) : s;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		vec3 singleScatter = rho * RECIPROCAL_PI * A * ( 1.0 + roughness * sOverT );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		float albedoV = FON_DirectionalAlbedo( dotNV, roughness, A );
		float albedoL = FON_DirectionalAlbedo( dotNL, roughness, A );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		vec3 multiScatter = rhoMultiScatter * RECIPROCAL_PI
			* max( EON_EPSILON, 1.0 - albedoV )
			* max( EON_EPSILON, 1.0 - albedoL )
			/ max( EON_EPSILON, 1.0 - averageAlbedo );
		return singleScatter + multiScatter;
	}
	vec3 EON_DirectionalAlbedo( const in vec3 diffuseColor, const in float roughness, const in float dotNV ) {
		vec3 rho = saturate( diffuseColor );
		if ( roughness <= EON_EPSILON ) return rho;
		float A = 1.0 / ( 1.0 + ( 0.5 - 2.0 / ( 3.0 * PI ) ) * roughness );
		float directionalAlbedo = FON_DirectionalAlbedo( dotNV, roughness, A );
		float averageAlbedo = A * ( 1.0 + ( 2.0 / 3.0 - 28.0 / ( 15.0 * PI ) ) * roughness );
		vec3 rhoMultiScatter = rho * rho * averageAlbedo / max( vec3( EON_EPSILON ), vec3( 1.0 ) - rho * ( 1.0 - averageAlbedo ) );
		return rho * directionalAlbedo + rhoMultiScatter * ( 1.0 - directionalAlbedo );
	}
#endif
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		return 0.5 / max( gv + gl, EPSILON );
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = max( material.clearcoatRoughness, 0.045 );
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColorBlended;
	float f90 = material.specularF90;
	float roughness = max( material.roughness, 0.045 );
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float alphaT = max( material.alphaT, alpha );
		float V = V_GGX_SmithCorrelated_Anisotropic( alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transpose( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float rInv = 1.0 / ( roughness + 0.1 );
	float a = -1.9362 + 1.0678 * roughness + 0.4573 * r2 - 0.8469 * rInv;
	float b = -0.6014 + 0.5538 * roughness - 0.4670 * r2 - 0.1255 * rInv;
	float DG = exp( a * dotNV + b );
	return saturate( DG );
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	vec2 fab = textureLod( dfgLUT, vec2( roughness, dotNV ), 0.0 ).rg;
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec2 fab, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec2 fab, const in vec3 specularColor, const in float specularF90, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = textureLod( ltc_1, uv, 0.0 );
		vec4 t2 = textureLod( ltc_2, uv, 0.0 );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColorBlended * t2.x + ( material.specularF90 - material.specularColorBlended ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseContribution * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
		#ifdef USE_CLEARCOAT
			vec3 Ncc = geometryClearcoatNormal;
			vec2 uvClearcoat = LTC_Uv( Ncc, viewDir, material.clearcoatRoughness );
			vec4 t1Clearcoat = textureLod( ltc_1, uvClearcoat, 0.0 );
			vec4 t2Clearcoat = textureLod( ltc_2, uvClearcoat, 0.0 );
			mat3 mInvClearcoat = mat3(
				vec3( t1Clearcoat.x, 0, t1Clearcoat.y ),
				vec3(             0, 1,             0 ),
				vec3( t1Clearcoat.z, 0, t1Clearcoat.w )
			);
			vec3 fresnelClearcoat = material.clearcoatF0 * t2Clearcoat.x + ( material.clearcoatF90 - material.clearcoatF0 ) * t2Clearcoat.y;
			clearcoatSpecularDirect += lightColor * fresnelClearcoat * LTC_Evaluate( Ncc, viewDir, position, mInvClearcoat, rectCoords );
		#endif
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
 
 		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
 
 		float sheenAlbedoV = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
 		float sheenAlbedoL = IBLSheenBRDF( geometryNormal, directLight.direction, material.sheenRoughness );
 
 		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * max( sheenAlbedoV, sheenAlbedoL );
 
 		irradiance *= sheenEnergyComp;
 
 	#endif
	vec3 specularBRDF = BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	#ifdef USE_RETROREFLECTION
		vec3 retroViewDir = reflect( - geometryViewDir, geometryNormal );
		vec3 retroSpecularBRDF = BRDF_GGX( directLight.direction, retroViewDir, geometryNormal, material );
		specularBRDF = mix( specularBRDF, retroSpecularBRDF, saturate( material.retroreflectivity ) );
	#endif
	reflectedLight.directSpecular += irradiance * specularBRDF * material.multiScatteringCompensation;
	vec3 halfDir = normalize( directLight.direction + geometryViewDir );
	float dotVH = saturate( dot( geometryViewDir, halfDir ) );
	vec3 F = F_Schlick( material.specularColor, material.specularF90, dotVH );
	#ifdef USE_RETROREFLECTION
		vec3 retroHalfDir = normalize( directLight.direction + retroViewDir );
		float dotRetroVH = saturate( dot( retroViewDir, retroHalfDir ) );
		vec3 retroF = F_Schlick( material.specularColor, material.specularF90, dotRetroVH );
		F = mix( F, retroF, saturate( material.retroreflectivity ) );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		vec3 diffuseBRDF = BRDF_EON( directLight.direction, geometryViewDir, geometryNormal, material.diffuseColor, material.diffuseRoughness ) * ( 1.0 - material.metalness );
	#else
		vec3 diffuseBRDF = BRDF_Lambert( material.diffuseContribution );
	#endif
	reflectedLight.directDiffuse += irradiance * diffuseBRDF * ( 1.0 - F );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScattering, multiScattering );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScattering, multiScattering );
	#endif
	#ifdef USE_DIFFUSE_ROUGHNESS
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		vec3 diffuseAlbedo = EON_DirectionalAlbedo( material.diffuseColor, material.diffuseRoughness, dotNV ) * ( 1.0 - material.metalness );
		vec3 diffuse = irradiance * RECIPROCAL_PI * diffuseAlbedo * ( 1.0 - singleScattering - multiScattering );
	#else
		vec3 diffuse = irradiance * BRDF_Lambert( material.diffuseContribution ) * ( 1.0 - singleScattering - multiScattering );
	#endif
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		sheenSpecularIndirect += irradiance * material.sheenColor * sheenAlbedo * RECIPROCAL_PI;
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		diffuse *= sheenEnergyComp;
	#endif
	reflectedLight.indirectDiffuse += diffuse;
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	vec3 singleScatteringDielectric = vec3( 0.0 );
	vec3 multiScatteringDielectric = vec3( 0.0 );
	vec3 singleScatteringMetallic = vec3( 0.0 );
	vec3 multiScatteringMetallic = vec3( 0.0 );
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( material.dfg, material.specularColor, material.specularF90, material.iridescence, material.iridescenceF0Dielectric, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscatteringIridescence( material.dfg, material.diffuseColor, material.specularF90, material.iridescence, material.iridescenceF0Metallic, singleScatteringMetallic, multiScatteringMetallic );
	#else
		computeMultiscattering( material.dfg, material.specularColor, material.specularF90, singleScatteringDielectric, multiScatteringDielectric );
		computeMultiscattering( material.dfg, material.diffuseColor, material.specularF90, singleScatteringMetallic, multiScatteringMetallic );
	#endif
	vec3 singleScattering = mix( singleScatteringDielectric, singleScatteringMetallic, material.metalness );
	vec3 multiScattering = mix( multiScatteringDielectric, multiScatteringMetallic, material.metalness );
	vec3 indirectSpecular = radiance * ( singleScattering + multiScattering );
	#ifdef USE_SHEEN
		float sheenAlbedo = IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
		float sheenEnergyComp = 1.0 - max3( material.sheenColor ) * sheenAlbedo;
		indirectSpecular *= sheenEnergyComp;
	#endif
	reflectedLight.indirectSpecular += indirectSpecular;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}
vec3 computeMultiBounceOcclusion( const in float visibility, const in vec3 albedo ) {
	vec3 a = 2.0404 * albedo - 0.3324;
	vec3 b = - 4.7951 * albedo + 0.6417;
	vec3 c = 2.7552 * albedo + 0.6903;
	return max( vec3( visibility ), ( ( visibility * a + b ) * visibility + c ) * visibility );
}`,lights_fragment_begin:`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		vec3 iridescenceFresnelDielectric = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		vec3 iridescenceFresnelMetallic = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.diffuseColor );
		material.iridescenceFresnel = mix( iridescenceFresnelDielectric, iridescenceFresnelMetallic, material.metalness );
		material.iridescenceF0Dielectric = Schlick_to_F0( iridescenceFresnelDielectric, 1.0, dotNVi );
		material.iridescenceF0Metallic = Schlick_to_F0( iridescenceFresnelMetallic, 1.0, dotNVi );
	}
#endif
#ifdef STANDARD
	float dotNVms = saturate( dot( geometryNormal, geometryViewDir ) );
	material.dfg = textureLod( dfgLUT, vec2( material.roughness, dotNVms ), 0.0 ).rg;
	#if ( NUM_SUN_LIGHTS > 0 || NUM_DIR_LIGHTS > 0 || NUM_POINT_LIGHTS > 0 || NUM_SPOT_LIGHTS > 0 )
		float EssMs = material.dfg.x + material.dfg.y;
		material.multiScatteringCompensation = 1.0 + material.specularColorBlended * ( 1.0 / EssMs - 1.0 );
	#endif
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS ) && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SUN_LIGHTS > 0 ) && defined( RE_Direct )
	SunLight sunLight;
	#if defined( USE_SHADOWMAP ) && NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHTS; i ++ ) {
		sunLight = sunLights[ i ];
		getSunLightInfo( sunLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SUN_LIGHT_SHADOWS )
		sunLightShadow = sunLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getSunShadow( sunShadowMap[ i ], sunLightShadow, UNROLLED_LOOP_INDEX ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_LIGHT_PROBE_GRIDS > 0
		vec3 probeWorldPos = ( ( vec4( geometryPosition, 1.0 ) - viewMatrix[ 3 ] ) * viewMatrix ).xyz;
		vec3 probeWorldNormal = transformNormalByInverseViewMatrix( geometryNormal, viewMatrix );
		int probeGrid = - 1;
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( isInsideLightProbeGrid( probeWorldPos, probeWorldNormal, probesMin[ i ], probesMax[ i ], probesResolution[ i ] ) ) probeGrid = UNROLLED_LOOP_INDEX;
		}
		#pragma unroll_loop_end
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_LIGHT_PROBE_GRIDS; i ++ ) {
			if ( probeGrid == UNROLLED_LOOP_INDEX ) irradiance += getLightProbeGridIrradiance( probesSH[ i ], probesMin[ i ], probesMax[ i ], probesResolution[ i ], probeWorldPos, probeWorldNormal ) * probesIntensity[ i ];
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 radianceNormal = getAnisotropyBentNormal( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 radianceNormal = geometryNormal;
	#endif
	vec3 radiance = getIndirectLightRadiance( reflect( - geometryViewDir, radianceNormal ), radianceNormal, material.roughness );
	#ifdef USE_RETROREFLECTION
		radiance = mix( radiance, getIndirectLightRadiance( geometryViewDir, radianceNormal, material.roughness ), saturate( material.retroreflectivity ) );
	#endif
	vec3 clearcoatRadiance = vec3( 0.0 );
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIndirectLightRadiance( reflect( - geometryViewDir, geometryClearcoatNormal ), geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_maps:`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( ENVMAP_TYPE_PMREM )
		#if defined( STANDARD ) || defined( LAMBERT ) || defined( PHONG )
			irradiance += getIBLIrradiance( geometryNormal );
		#endif
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		vec3 iblRadiance = getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		vec3 iblRadiance = getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_RETROREFLECTION
		#ifdef USE_ANISOTROPY
			vec3 retroIBLRadiance = getIBLAnisotropyRetroRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
		#else
			vec3 retroIBLRadiance = getIBLRetroRadiance( geometryViewDir, geometryNormal, material.roughness );
		#endif
		iblRadiance = mix( iblRadiance, retroIBLRadiance, saturate( material.retroreflectivity ) );
	#endif
	radiance += iblRadiance;
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,lights_fragment_end:`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,lightprobes_pars_fragment:`#if NUM_LIGHT_PROBE_GRIDS > 0
uniform highp sampler3D probesSH[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMin[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesMax[ NUM_LIGHT_PROBE_GRIDS ];
uniform vec3 probesResolution[ NUM_LIGHT_PROBE_GRIDS ];
uniform float probesIntensity[ NUM_LIGHT_PROBE_GRIDS ];
bool isInsideLightProbeGrid( vec3 worldPos, vec3 worldNormal, vec3 probesMin, vec3 probesMax, vec3 probesResolution ) {
	vec3 spacing = ( probesMax - probesMin ) / probesResolution;
	vec3 samplePos = worldPos + worldNormal * spacing * 0.5 * step( 1.5, probesResolution );
	vec3 margin = spacing * 0.01;
	return all( greaterThanEqual( samplePos, probesMin - margin ) ) && all( lessThanEqual( samplePos, probesMax + margin ) );
}
vec3 getLightProbeGridIrradiance( highp sampler3D probesSH, vec3 probesMin, vec3 probesMax, vec3 probesResolution, vec3 worldPos, vec3 worldNormal ) {
	vec3 res = probesResolution;
	vec3 gridRange = probesMax - probesMin;
	vec3 probeSpacing = gridRange / res;
	vec3 samplePos = worldPos + worldNormal * probeSpacing * 0.5;
	vec3 uvw = clamp( ( samplePos - probesMin ) / gridRange, 0.5 / res, 1.0 - 0.5 / res );
	float nz          = res.z;
	float paddedSlices = nz + 2.0;
	float atlasDepth  = 7.0 * paddedSlices;
	float uvZBase     = uvw.z * nz + 1.0;
	vec4 s0 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase                       ) / atlasDepth ), 0.0 );
	vec4 s1 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase +       paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s2 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 2.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s3 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 3.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s4 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 4.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s5 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 5.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec4 s6 = textureLod( probesSH, vec3( uvw.xy, ( uvZBase + 6.0 * paddedSlices   ) / atlasDepth ), 0.0 );
	vec3 c0 = s0.xyz;
	vec3 c1 = vec3( s0.w, s1.xy );
	vec3 c2 = vec3( s1.zw, s2.x );
	vec3 c3 = s2.yzw;
	vec3 c4 = s3.xyz;
	vec3 c5 = vec3( s3.w, s4.xy );
	vec3 c6 = vec3( s4.zw, s5.x );
	vec3 c7 = s5.yzw;
	vec3 c8 = s6.xyz;
	float x = worldNormal.x, y = worldNormal.y, z = worldNormal.z;
	vec3 result = c0 * 0.886227;
	result += c1 * 2.0 * 0.511664 * y;
	result += c2 * 2.0 * 0.511664 * z;
	result += c3 * 2.0 * 0.511664 * x;
	result += c4 * 2.0 * 0.429043 * x * y;
	result += c5 * 2.0 * 0.429043 * y * z;
	result += c6 * ( 0.743125 * z * z - 0.247708 );
	result += c7 * 2.0 * 0.429043 * x * z;
	result += c8 * 0.429043 * ( x * x - y * y );
	return max( result, vec3( 0.0 ) );
}
#endif`,logdepthbuf_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,logdepthbuf_pars_fragment:`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_pars_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,logdepthbuf_vertex:`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,map_fragment:`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,map_pars_fragment:`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,map_particle_fragment:`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,map_particle_pars_fragment:`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,metalnessmap_fragment:`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,metalnessmap_pars_fragment:`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,morphinstance_vertex:`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,morphcolor_vertex:`#if defined( USE_MORPHCOLORS )
	#if defined( USE_COLOR_ALPHA )
		vColor *= morphTargetBaseInfluence;
	#elif defined( USE_COLOR )
		vColor.rgb *= morphTargetBaseInfluence;
	#endif
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor.rgb += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,morphnormal_vertex:`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,morphtarget_pars_vertex:`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,morphtarget_vertex:`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,normal_fragment_begin:`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#ifdef DOUBLE_SIDED
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#ifdef DOUBLE_SIDED
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,normal_fragment_maps:`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#if defined( USE_PACKED_NORMALMAP )
		mapN = vec3( mapN.xy, sqrt( saturate( 1.0 - dot( mapN.xy, mapN.xy ) ) ) );
	#endif
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,normal_pars_fragment:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_pars_vertex:`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,normal_vertex:`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
		#ifdef FLIP_SIDED
			vBitangent = - vBitangent;
		#endif
	#endif
#endif`,normalmap_pars_fragment:`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,clearcoat_normal_fragment_begin:`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,clearcoat_normal_fragment_maps:`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,clearcoat_pars_fragment:`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,iridescence_pars_fragment:`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,opaque_fragment:`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,packing:`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	#ifdef USE_REVERSED_DEPTH_BUFFER
	
		return depth * ( far - near ) - far;
	#else
		return depth * ( near - far ) - near;
	#endif
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	
	#ifdef USE_REVERSED_DEPTH_BUFFER
		return ( near * far ) / ( ( near - far ) * depth - near );
	#else
		return ( near * far ) / ( ( far - near ) * depth - far );
	#endif
}`,premultiplied_alpha_fragment:`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,project_vertex:`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,dithering_fragment:`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,dithering_pars_fragment:`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,roughnessmap_fragment:`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,roughnessmap_pars_fragment:`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,shadowmap_pars_fragment:`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		#define SUN_LIGHT_CASCADES 2
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#else
			uniform sampler2D sunShadowMap[ NUM_SUN_LIGHT_SHADOWS ];
		#endif
		uniform mat4 sunShadowMatrix[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		uniform vec4 sunShadowCascade[ NUM_SUN_LIGHT_SHADOWS * SUN_LIGHT_CASCADES ];
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
		struct SunLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SunLightShadow sunLightShadows[ NUM_SUN_LIGHT_SHADOWS ];
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#else
			uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		#endif
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform sampler2DShadow spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#else
			uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		#endif
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#if defined( SHADOWMAP_TYPE_PCF )
			uniform samplerCubeShadow pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#elif defined( SHADOWMAP_TYPE_BASIC )
			uniform samplerCube pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		#endif
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float interleavedGradientNoise( vec2 position ) {
			return fract( 52.9829189 * fract( dot( position, vec2( 0.06711056, 0.00583715 ) ) ) );
		}
		vec2 vogelDiskSample( int sampleIndex, int samplesCount, float phi ) {
			const float goldenAngle = 2.399963229728653;
			float r = sqrt( ( float( sampleIndex ) + 0.5 ) / float( samplesCount ) );
			float theta = float( sampleIndex ) * goldenAngle + phi;
			return vec2( cos( theta ), sin( theta ) ) * r;
		}
	#endif
	#if defined( SHADOWMAP_TYPE_PCF )
		float getShadow( sampler2DShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
				vec2 radius = shadowRadius * texelSize;
				float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
				shadow = (
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 0, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 1, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 2, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 3, 5, phi ) * radius, shadowCoord.z ) ) +
					texture( shadowMap, vec3( shadowCoord.xy + vogelDiskSample( 4, 5, phi ) * radius, shadowCoord.z ) )
				) * 0.2;
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#elif defined( SHADOWMAP_TYPE_VSM )
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				vec2 distribution = textureLod( shadowMap, shadowCoord.xy, 0.0 ).rg;
				float mean = distribution.x;
				float variance = distribution.y * distribution.y;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					float hard_shadow = step( mean, shadowCoord.z );
				#else
					float hard_shadow = step( shadowCoord.z, mean );
				#endif
				
				if ( hard_shadow == 1.0 ) {
					shadow = 1.0;
				} else {
					variance = max( variance, 0.0000001 );
					float d = shadowCoord.z - mean;
					float p_max = variance / ( variance + d * d );
					p_max = clamp( ( p_max - 0.3 ) / 0.65, 0.0, 1.0 );
					shadow = max( hard_shadow, p_max );
				}
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#else
		float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
			float shadow = 1.0;
			shadowCoord.xyz /= shadowCoord.w;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				shadowCoord.z -= shadowBias;
			#else
				shadowCoord.z += shadowBias;
			#endif
			bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
			bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
			if ( frustumTest ) {
				float depth = textureLod( shadowMap, shadowCoord.xy, 0.0 ).r;
				#ifdef USE_REVERSED_DEPTH_BUFFER
					shadow = step( depth, shadowCoord.z );
				#else
					shadow = step( shadowCoord.z, depth );
				#endif
			}
			return mix( 1.0, shadow, shadowIntensity );
		}
	#endif
	#if NUM_SUN_LIGHT_SHADOWS > 0
		float getSunShadow(
			#if defined( SHADOWMAP_TYPE_PCF )
				sampler2DShadow shadowMap,
			#else
				sampler2D shadowMap,
			#endif
			SunLightShadow sunLightShadow,
			int shadowIndex
		) {
			vec4 shadowWorldPosition = vec4( vSunShadowWorldPosition.xyz + vSunShadowWorldNormal * sunLightShadow.shadowNormalBias, 1.0 );
			float viewDepth = vSunShadowWorldPosition.w;
			int cascadeOffset = shadowIndex * SUN_LIGHT_CASCADES;
			float shadow = 1.0;
			for ( int i = SUN_LIGHT_CASCADES - 1; i >= 0; i -- ) {
				vec4 cascade = sunShadowCascade[ cascadeOffset + i ];
				if ( viewDepth >= cascade.x && viewDepth < cascade.y ) {
					float cascadeShadow = getShadow(
						shadowMap,
						sunLightShadow.shadowMapSize,
						sunLightShadow.shadowIntensity,
						sunLightShadow.shadowBias,
						sunLightShadow.shadowRadius,
						sunShadowMatrix[ cascadeOffset + i ] * shadowWorldPosition
					);
					shadow = mix( cascadeShadow, shadow, smoothstep( cascade.z, cascade.y, viewDepth ) );
				}
			}
			return shadow;
		}
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	#if defined( SHADOWMAP_TYPE_PCF )
	float getPointShadow( samplerCubeShadow shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 bd3D = normalize( lightToPosition );
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float lightDistance = length( lightToPosition );
			float depthRange = shadowCameraFar - shadowCameraNear;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				float depthA = - shadowCameraNear / depthRange - shadowBias;
				float depthB = shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#else
				float depthA = shadowCameraFar / depthRange + shadowBias;
				float depthB = - shadowCameraNear * shadowCameraFar / ( depthRange * lightDistance );
			#endif
			float texelSize = shadowRadius / shadowMapSize.x;
			vec3 absDir = abs( bd3D );
			vec3 tangent = absDir.x > absDir.z ? vec3( 0.0, 1.0, 0.0 ) : vec3( 1.0, 0.0, 0.0 );
			tangent = normalize( cross( bd3D, tangent ) );
			vec3 bitangent = cross( bd3D, tangent );
			float phi = interleavedGradientNoise( gl_FragCoord.xy ) * PI2;
			shadow = 0.0;
			for ( int i = 0; i < 5; i ++ ) {
				vec2 offset = vogelDiskSample( i, 5, phi );
				vec3 direction = bd3D + ( tangent * offset.x + bitangent * offset.y ) * texelSize;
				vec3 absDirection = abs( direction );
				float dp = depthA + depthB / max( max( absDirection.x, absDirection.y ), absDirection.z );
				shadow += texture( shadowMap, vec4( direction, dp ) );
			}
			shadow *= 0.2;
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#elif defined( SHADOWMAP_TYPE_BASIC )
	float getPointShadow( samplerCube shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		vec3 absVec = abs( lightToPosition );
		float viewSpaceZ = max( max( absVec.x, absVec.y ), absVec.z );
		if ( viewSpaceZ - shadowCameraFar <= 0.0 && viewSpaceZ - shadowCameraNear >= 0.0 ) {
			float dp = ( shadowCameraFar * ( viewSpaceZ - shadowCameraNear ) ) / ( viewSpaceZ * ( shadowCameraFar - shadowCameraNear ) );
			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			float depth = textureLod( shadowMap, bd3D, 0.0 ).r;
			#ifdef USE_REVERSED_DEPTH_BUFFER
				depth = 1.0 - depth;
			#endif
			shadow = step( dp, depth );
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	#endif
	#endif
#endif`,shadowmap_pars_vertex:`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
		varying vec4 vSunShadowWorldPosition;
		varying vec3 vSunShadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,shadowmap_vertex:`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_SUN_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	#ifdef HAS_NORMAL
		vec3 shadowWorldNormal = transformNormalByInverseViewMatrix( transformedNormal, viewMatrix );
	#else
		vec3 shadowWorldNormal = vec3( 0.0 );
	#endif
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_SUN_LIGHT_SHADOWS > 0
		vSunShadowWorldPosition = vec4( worldPosition.xyz, - mvPosition.z );
		vSunShadowWorldNormal = shadowWorldNormal;
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,shadowmask_pars_fragment:`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_SUN_LIGHT_SHADOWS > 0
	SunLightShadow sunLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SUN_LIGHT_SHADOWS; i ++ ) {
		sunLight = sunLightShadows[ i ];
		shadow *= receiveShadow ? getSunShadow( sunShadowMap[ i ], sunLight, UNROLLED_LOOP_INDEX ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0 && ( defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_BASIC ) )
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,skinbase_vertex:`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,skinning_pars_vertex:`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,skinning_vertex:`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,skinnormal_vertex:`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,specularmap_fragment:`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,specularmap_pars_fragment:`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,tonemapping_fragment:`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,tonemapping_pars_fragment:`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,transmission_fragment:`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = transformNormalByInverseViewMatrix( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseContribution, material.specularColorBlended, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,transmission_pars_fragment:`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		#else
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,uv_pars_fragment:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_pars_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	uniform mat3 diffuseRoughnessMapTransform;
	varying vec2 vDiffuseRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,uv_vertex:`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DIFFUSE_ROUGHNESSMAP
	vDiffuseRoughnessMapUv = ( diffuseRoughnessMapTransform * vec3( DIFFUSE_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,worldpos_vertex:`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,background_vert:`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,background_frag:`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,backgroundCube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,backgroundCube_frag:`uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <envmap_common_pars_fragment>
#ifndef ENVMAP_TYPE_PMREM
vec3 cubeDirection( int axis, float side, vec2 uv ) {
	vec3 d = vec3( 2.0 * uv - 1.0, side );
	return axis == 0 ? d.zxy : axis == 1 ? d.yzx : d;
}
vec4 sampleBlurred( vec3 direction ) {
	vec3 a = abs( direction );
	int axis = a.x > a.z && a.x > a.y ? 0 : a.z > a.y ? 2 : 1;
	vec3 d = direction / max( max( a.x, a.y ), a.z );
	float side = d[ axis ];
	vec2 uv = 0.5 * ( axis == 0 ? d.yz : axis == 1 ? d.zx : d.xy ) + 0.5;
	float size = float( textureSize( envMap, 0 ).x );
	vec2 p = uv * size - 0.5;
	vec2 i = floor( p );
	vec2 f = p - i;
	vec2 s1 = ( 1.0 + f * ( 3.0 + f * ( 3.0 - 2.0 * f ) ) ) / 6.0;
	vec2 s0 = 1.0 - s1;
	vec2 q = 1.0 - f;
	vec2 t0 = ( i + 0.5 - q * q * q / ( 6.0 * s0 ) ) / size;
	vec2 t1 = ( i + 1.5 + f * f * f / ( 6.0 * s1 ) ) / size;
	return mix(
		mix( textureCube( envMap, cubeDirection( axis, side, t0 ) ), textureCube( envMap, cubeDirection( axis, side, vec2( t1.x, t0.y ) ) ), s1.x ),
		mix( textureCube( envMap, cubeDirection( axis, side, vec2( t0.x, t1.y ) ) ), textureCube( envMap, cubeDirection( axis, side, t1 ) ), s1.x ),
		s1.y
	);
}
#endif
void main() {
	#ifdef ENVMAP_TYPE_PMREM
		vec4 texColor = textureLod( envMap, backgroundRotation * vWorldDirection, roughnessToMip( backgroundBlurriness ) );
	#else
		vec3 direction = backgroundRotation * vWorldDirection;
		vec4 texColor;
		if ( backgroundBlurriness > 0.0 ) {
			texColor = sampleBlurred( direction );
		} else {
			texColor = textureCube( envMap, direction );
		}
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cube_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,cube_frag:`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,depth_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,depth_frag:`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	#ifdef USE_REVERSED_DEPTH_BUFFER
		float fragCoordZ = vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ];
	#else
		float fragCoordZ = 0.5 * vHighPrecisionZW[ 0 ] / vHighPrecisionZW[ 1 ] + 0.5;
	#endif
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,distance_vert:`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,distance_frag:`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = vec4( dist, 0.0, 0.0, 1.0 );
}`,equirect_vert:`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,equirect_frag:`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,linedashed_vert:`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,linedashed_frag:`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,meshbasic_vert:`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,meshbasic_frag:`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshlambert_vert:`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshlambert_frag:`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshmatcap_vert:`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,meshmatcap_frag:`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshnormal_vert:`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,meshnormal_frag:`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( normalize( normal ) * 0.5 + 0.5, diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,meshphong_vert:`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshphong_frag:`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshphysical_vert:`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,meshphysical_frag:`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DIFFUSE_ROUGHNESS
	uniform float diffuseRoughness;
	#ifdef USE_DIFFUSE_ROUGHNESSMAP
		uniform sampler2D diffuseRoughnessMap;
	#endif
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_RETROREFLECTION
	uniform float retroreflectivity;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
 
		outgoingLight = outgoingLight + sheenSpecularDirect + sheenSpecularIndirect;
 
 	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,meshtoon_vert:`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,meshtoon_frag:`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,points_vert:`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,points_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,shadow_vert:`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,shadow_frag:`uniform vec3 color;
uniform float opacity;
#include <common>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,sprite_vert:`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,sprite_frag:`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`},Nc=class extends pn{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ya(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new wa(5,5,5),i=new ls({name:`CubemapFromEquirect`,uniforms:ts(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:1,blending:0});i.uniforms.tEquirect.value=t;let a=new qi(r,i),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=se),new nc(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let i=e.getRenderTarget();for(let i=0;i<6;i++)e.setRenderTarget(this,i),e.clear(t,n,r);e.setRenderTarget(i)}},Pc=class{constructor(e,t){this._renderer=e,this._name=t,this._cubeCamera=new nc(1,10,null),this._boxMesh=new qi(new wa(5,5,5),null),this._cubemapMaterial=null,this._equirectMaterial=null}fromTexture(e,t){let n;return e.mapping===301||e.mapping===302?(this._cubemapMaterial===null&&(this._cubemapMaterial=Rc(this._name)),n=this._cubemapMaterial,n.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):(this._equirectMaterial===null&&(this._equirectMaterial=Lc(this._name)),n=this._equirectMaterial),n.uniforms.envMap.value=e,this.render(t,0,n),t}render(e,t,n){let r=this._boxMesh,i=this._cubeCamera;r.material=n,i.renderTarget=e,i.activeMipmapLevel=t;let a=e.width>>t;e.viewport.set(0,0,a,a),i.update(this._renderer,r),e.viewport.set(0,0,e.width,e.height)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Rc(this._name),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Lc(this._name),this._compileMaterial(this._equirectMaterial))}dispose(){this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose(),this._boxMesh.geometry.dispose()}_compileMaterial(e){this._boxMesh.material=e,this._renderer.compile(this._boxMesh,this._cubeCamera.children[0])}};function Fc(e,t,n){return new Nc(e,{minFilter:le,generateMipmaps:t,type:ge,colorSpace:yt,depthBuffer:n})}function Ic(e,t,n){return new ls({name:e,uniforms:t,vertexShader:Y.cube_vert,fragmentShader:n,side:1,blending:0,depthTest:!1,depthWrite:!1})}function Lc(e){return Ic(e+`EquirectangularToCubemap`,{envMap:{value:null}},`

		varying vec3 vWorldDirection;

		uniform sampler2D envMap;

		#include <common>

		void main() {

			// Average four subpixel samples to preserve small, bright features.
			vec3 direction = normalize( vWorldDirection );
			vec3 dx = dFdx( direction ) * 0.25;
			vec3 dy = dFdy( direction ) * 0.25;

			vec3 color = textureLod( envMap, equirectUv( normalize( direction - dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx - dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction - dx + dy ) ), 0.0 ).rgb;
			color += textureLod( envMap, equirectUv( normalize( direction + dx + dy ) ), 0.0 ).rgb;
			gl_FragColor = vec4( color * 0.25, 1.0 );

		}
	`)}function Rc(e){return Ic(e+`CubemapToCubemap`,{envMap:{value:null},flipEnvMap:{value:-1}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float flipEnvMap;

		void main() {

			gl_FragColor = vec4( textureLod( envMap, vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ), 0.0 ).rgb, 1.0 );

		}
	`)}var zc=256,Bc=256,Vc=512,Hc=class{constructor(e){this._cubeMapGenerator=new Pc(e,`BackgroundBlur`),this._sourceTarget=null,this._blurMaterial=null}fromTexture(e,t,n=null){let r=t*9-1,i=(r<0?Math.max(r+1,0):2**r)/64,a=Math.min(Math.max(Ut(6/i),16),zc),o=Math.min(2*a,Bc),s=2/o,c=2/a,l=Math.max(Math.sqrt(Math.max(i*i-c*c/3-s*s/6,0)),.25*c);n!==null&&n.width!==a&&(n.dispose(),n=null),n===null&&(n=Fc(a,!1,!1),n.texture.minFilter=se);let u=this._getSourceTarget(e);this._blurMaterial===null&&(this._blurMaterial=Uc());let d=this._blurMaterial.uniforms;return d.envMap.value=u.texture,d.falloff.value=-.5/(l*l),d.level.value=Math.log2(u.width/o),d.sourceSize.value=o,d.radius.value=a>16?Math.ceil(4*l/s):0,this._cubeMapGenerator.render(n,0,this._blurMaterial),n}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._cubeMapGenerator.dispose()}_getSourceTarget(e){let t=e.image,n=e.mapping===301||e.mapping===302?t[0].width||t[0].image.width:t.width/8,r=Math.min(Math.max(Ut(n),Bc),Vc);return this._sourceTarget!==null&&this._sourceTarget.width!==r&&(this._sourceTarget.dispose(),this._sourceTarget=null),this._sourceTarget===null&&(this._sourceTarget=Fc(r,!0,!1)),this._cubeMapGenerator.fromTexture(e,this._sourceTarget),this._sourceTarget}};function Uc(){return Ic(`BackgroundBlur`,{envMap:{value:null},falloff:{value:0},level:{value:0},sourceSize:{value:0},radius:{value:0}},`

		#include <common>

		uniform samplerCube envMap;
		uniform float falloff;
		uniform float level;
		uniform int sourceSize;
		uniform int radius;

		varying vec3 vWorldDirection;

		// The texels of a cube map get smaller towards the edges of a face.
		// Taps read a coarser level there, so that they do not skip texels.
		vec3 sampleSource( vec3 tap ) {

			vec3 a = abs( tap );

			float m = max( a.x, max( a.y, a.z ) );

			return textureLod( envMap, tap, m < 1.0 ? level - 2.0 * log2( m ) : level ).rgb;

		}

		void main() {

			vec3 direction = normalize( vWorldDirection );
			float spacing = 2.0 / float( sourceSize );
			vec3 color = vec3( 0.0 );
			float weightSum = 0.0;

			if ( radius > 0 ) {

				vec3 up = abs( direction.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
				vec3 tangent = normalize( cross( up, direction ) );
				vec3 bitangent = cross( direction, tangent );

				// Weight tangent-plane taps by angular Gaussian and solid angle.
				// Uniform bounds prevent loop unrolling.
				int radius2 = radius * radius;

				for ( int i = - radius; i <= radius; i ++ ) {

					int jMax = int( sqrt( float( radius2 - i * i ) + 0.5 ) );
					float ox = float( i ) * spacing;
					vec3 row = direction + ox * tangent;

					for ( int j = 0; j <= jMax; j ++ ) {

						float oy = float( j ) * spacing;
						float r2 = ox * ox + oy * oy;
						float theta = atan( sqrt( r2 ) );
						float invR = inversesqrt( 1.0 + r2 );
						float weight = exp( falloff * theta * theta ) * invR * invR * invR;
						vec3 dy = oy * bitangent;

						color += weight * sampleSource( row + dy );
						weightSum += weight;

						// Mirrored taps share Gaussian and solid angle weights.
						if ( j > 0 ) {

							color += weight * sampleSource( row - dy );
							weightSum += weight;

						}

					}

				}

			} else {

				// Wide blurs pair every texel of the source with its antipode.
				for ( int axis = 0; axis < 3; axis ++ ) {

					for ( int y = 0; y < sourceSize; y ++ ) {

						for ( int x = 0; x < sourceSize; x ++ ) {

							vec2 st = ( vec2( float( x ), float( y ) ) + 0.5 ) * spacing - 1.0;

							vec3 d = axis == 0 ? vec3( 1.0, st ) : axis == 1 ? vec3( st.x, 1.0, st.y ) : vec3( st, 1.0 );
							float r2 = dot( d, d );
							float solidAngle = inversesqrt( r2 * r2 * r2 );
							float theta = acos( clamp( dot( direction, d * inversesqrt( r2 ) ), - 1.0, 1.0 ) );
							float weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, d, level ).rgb;
							weightSum += weight;

							theta = PI - theta;
							weight = exp( falloff * theta * theta ) * solidAngle;

							color += weight * textureLod( envMap, - d, level ).rgb;
							weightSum += weight;

						}

					}

				}

			}

			gl_FragColor = vec4( color / weightSum, 1.0 );

		}
	`)}var X={common:{diffuse:{value:new q(0xffffff)},opacity:{value:1},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new G}},envmap:{envMap:{value:null},envMapRotation:{value:new G},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98},dfgLUT:{value:null}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new G}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new G}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new G},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new G},normalScale:{value:new U(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new G},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new G}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new G}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new G}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new q(0xffffff)}},lights:{ambientLightColor:{value:[]},sunLights:{value:[],properties:{direction:{},color:{}}},sunLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},sunShadowMatrix:{value:[]},sunShadowCascade:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null},probesSH:{value:[]},probesMin:{value:[]},probesMax:{value:[]},probesResolution:{value:[]},probesIntensity:{value:[]}},points:{diffuse:{value:new q(0xffffff)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0},uvTransform:{value:new G}},sprite:{diffuse:{value:new q(0xffffff)},opacity:{value:1},center:{value:new U(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new G},alphaMap:{value:null},alphaMapTransform:{value:new G},alphaTest:{value:0}}},Wc={basic:{uniforms:ns([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.fog]),vertexShader:Y.meshbasic_vert,fragmentShader:Y.meshbasic_frag},lambert:{uniforms:ns([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},envMapIntensity:{value:1}}]),vertexShader:Y.meshlambert_vert,fragmentShader:Y.meshlambert_frag},phong:{uniforms:ns([X.common,X.specularmap,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.fog,X.lights,{emissive:{value:new q(0)},specular:{value:new q(1118481)},shininess:{value:30},envMapIntensity:{value:1}}]),vertexShader:Y.meshphong_vert,fragmentShader:Y.meshphong_frag},standard:{uniforms:ns([X.common,X.envmap,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.roughnessmap,X.metalnessmap,X.fog,X.lights,{emissive:{value:new q(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag},toon:{uniforms:ns([X.common,X.aomap,X.lightmap,X.emissivemap,X.bumpmap,X.normalmap,X.displacementmap,X.gradientmap,X.fog,X.lights,{emissive:{value:new q(0)}}]),vertexShader:Y.meshtoon_vert,fragmentShader:Y.meshtoon_frag},matcap:{uniforms:ns([X.common,X.bumpmap,X.normalmap,X.displacementmap,X.fog,{matcap:{value:null}}]),vertexShader:Y.meshmatcap_vert,fragmentShader:Y.meshmatcap_frag},points:{uniforms:ns([X.points,X.fog]),vertexShader:Y.points_vert,fragmentShader:Y.points_frag},dashed:{uniforms:ns([X.common,X.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Y.linedashed_vert,fragmentShader:Y.linedashed_frag},depth:{uniforms:ns([X.common,X.displacementmap]),vertexShader:Y.depth_vert,fragmentShader:Y.depth_frag},normal:{uniforms:ns([X.common,X.bumpmap,X.normalmap,X.displacementmap,{opacity:{value:1}}]),vertexShader:Y.meshnormal_vert,fragmentShader:Y.meshnormal_frag},sprite:{uniforms:ns([X.sprite,X.fog]),vertexShader:Y.sprite_vert,fragmentShader:Y.sprite_frag},background:{uniforms:{uvTransform:{value:new G},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Y.background_vert,fragmentShader:Y.background_frag},backgroundCube:{uniforms:{envMap:{value:null},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new G}},vertexShader:Y.backgroundCube_vert,fragmentShader:Y.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Y.cube_vert,fragmentShader:Y.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Y.equirect_vert,fragmentShader:Y.equirect_frag},distance:{uniforms:ns([X.common,X.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Y.distance_vert,fragmentShader:Y.distance_frag},shadow:{uniforms:ns([X.lights,X.fog,{color:{value:new q(0)},opacity:{value:1}}]),vertexShader:Y.shadow_vert,fragmentShader:Y.shadow_frag}};Wc.physical={uniforms:ns([Wc.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new G},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new G},clearcoatNormalScale:{value:new U(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new G},diffuseRoughness:{value:0},diffuseRoughnessMap:{value:null},diffuseRoughnessMapTransform:{value:new G},dispersion:{value:0},retroreflectivity:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new G},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new G},sheen:{value:0},sheenColor:{value:new q(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new G},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new G},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new G},transmissionSamplerSize:{value:new U},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new G},attenuationDistance:{value:0},attenuationColor:{value:new q(0)},specularColor:{value:new q(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new G},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new G},anisotropyVector:{value:new U},anisotropyMap:{value:null},anisotropyMapTransform:{value:new G}}]),vertexShader:Y.meshphysical_vert,fragmentShader:Y.meshphysical_frag};var Gc={r:0,b:0,g:0},Kc=new gn,qc=new G;qc.set(-1,0,0,0,1,0,0,0,1);function Jc(e,t,n,r,i,a){let o=new q(0),s=i===!0?0:1,c,l,u=null,d=0,f=null,p=new WeakMap,m=null;function h(e){let n=e.isScene===!0?e.background:null;if(n&&n.isTexture){let r=n.mapping;n=(r===301||r===302||r===303||r===304)&&e.backgroundBlurriness>0&&n.isPMREMTexture===!1?g(e):t.get(n)}return n}function g(t){let n=t.background,r=p.get(t);r===void 0&&(r={texture:null,version:0,blurriness:0,renderTarget:null,onTextureDispose:function(){r.texture.removeEventListener(`dispose`,r.onTextureDispose),r.texture=null,r.renderTarget.dispose(),r.renderTarget=null}},p.set(t,r));let i=t.backgroundBlurriness;if(r.texture!==n||r.version!==n.pmremVersion||r.blurriness!==i){let t=n.image;if(!(t&&(n.isCubeTexture===!0?t.length===6&&t.includes(void 0)===!1:t.height>0)))return null;m===null&&(m=new Hc(e)),r.renderTarget=m.fromTexture(n,i,r.renderTarget),r.texture!==n&&(r.texture!==null&&r.texture.removeEventListener(`dispose`,r.onTextureDispose),n.addEventListener(`dispose`,r.onTextureDispose),r.texture=n),r.version=n.pmremVersion,r.blurriness=i}return r.renderTarget.texture}function _(t){let r=!1,i=h(t);i===null?y(o,s):i&&i.isColor&&(y(i,1),r=!0);let c=e.xr.getEnvironmentBlendMode();c===`additive`?n.buffers.color.setClear(0,0,0,1,a):c===`alpha-blend`&&n.buffers.color.setClear(0,0,0,0,a),(e.autoClear||r)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),e.clear(e.autoClearColor,e.autoClearDepth,e.autoClearStencil))}function v(t,n){let i=h(n);i&&i.isCubeTexture?(l===void 0&&(l=new qi(new wa(1,1,1),new ls({name:`BackgroundCubeMaterial`,uniforms:ts(Wc.backgroundCube.uniforms),vertexShader:Wc.backgroundCube.vertexShader,fragmentShader:Wc.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),l.geometry.deleteAttribute(`normal`),l.geometry.deleteAttribute(`uv`),l.onBeforeRender=function(e,t,n){this.matrixWorld.copyPosition(n.matrixWorld)},Object.defineProperty(l.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(l)),l.material.uniforms.envMap.value=i,l.material.uniforms.backgroundBlurriness.value=n.backgroundBlurriness,l.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,l.material.uniforms.backgroundRotation.value.setFromMatrix4(Kc.makeRotationFromEuler(n.backgroundRotation)).transpose(),i.isRenderTargetTexture===!1&&l.material.uniforms.backgroundRotation.value.premultiply(qc),l.material.toneMapped=K.getTransfer(i.colorSpace)!==xt,(u!==i||d!==i.version||f!==e.toneMapping)&&(l.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),l.layers.enableAll(),t.unshift(l,l.geometry,l.material,0,0,null)):i&&i.isTexture&&(c===void 0&&(c=new qi(new Xo(2,2),new ls({name:`BackgroundMaterial`,uniforms:ts(Wc.background.uniforms),vertexShader:Wc.background.vertexShader,fragmentShader:Wc.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute(`normal`),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=i,c.material.uniforms.backgroundIntensity.value=n.backgroundIntensity,c.material.toneMapped=K.getTransfer(i.colorSpace)!==xt,i.matrixAutoUpdate===!0&&i.updateMatrix(),c.material.uniforms.uvTransform.value.copy(i.matrix),(u!==i||d!==i.version||f!==e.toneMapping)&&(c.material.needsUpdate=!0,u=i,d=i.version,f=e.toneMapping),c.layers.enableAll(),t.unshift(c,c.geometry,c.material,0,0,null))}function y(t,r){t.getRGB(Gc,as(e)),n.buffers.color.setClear(Gc.r,Gc.g,Gc.b,r,a)}function b(){l!==void 0&&(l.geometry.dispose(),l.material.dispose(),l=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0),p=new WeakMap,m!==null&&(m.dispose(),m=null)}return{getClearColor:function(){return o},setClearColor:function(e,t=1){o.set(e),s=t,y(o,s)},getClearAlpha:function(){return s},setClearAlpha:function(e){s=e,y(o,s)},render:_,addToRenderList:v,dispose:b}}function Yc(e,t){let n=e.getParameter(e.MAX_VERTEX_ATTRIBS),r={},i=f(null),a=i,o=!1;function s(n,r,i,s,c){let u=!1,f=d(n,s,i,r);a!==f&&(a=f,l(a.object)),u=p(n,s,i,c),u&&m(n,s,i,c),c!==null&&t.update(c,e.ELEMENT_ARRAY_BUFFER),(u||o)&&(o=!1,b(n,r,i,s),c!==null&&e.bindBuffer(e.ELEMENT_ARRAY_BUFFER,t.get(c).buffer))}function c(){return e.createVertexArray()}function l(t){return e.bindVertexArray(t)}function u(t){return e.deleteVertexArray(t)}function d(e,t,n,i){let a=i.wireframe===!0,o=r[t.id];o===void 0&&(o={},r[t.id]=o);let s=e.isInstancedMesh===!0?e.id:0,l=o[s];l===void 0&&(l={},o[s]=l);let u=l[n.id];u===void 0&&(u={},l[n.id]=u);let d=u[a];return d===void 0&&(d=f(c()),u[a]=d),d}function f(e){let t=[],r=[],i=[];for(let e=0;e<n;e++)t[e]=0,r[e]=0,i[e]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:t,enabledAttributes:r,attributeDivisors:i,object:e,attributes:{},index:null}}function p(e,t,n,r){let i=a.attributes,o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=i[t],r=o[t];if(r===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(r=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(r=e.instanceColor)),n===void 0||n.attribute!==r||r&&n.data!==r.data)return!0;s++}return a.attributesNum!==s||a.index!==r}function m(e,t,n,r){let i={},o=t.attributes,s=0,c=n.getAttributes();for(let t in c)if(c[t].location>=0){let n=o[t];n===void 0&&(t===`instanceMatrix`&&e.instanceMatrix&&(n=e.instanceMatrix),t===`instanceColor`&&e.instanceColor&&(n=e.instanceColor));let r={};r.attribute=n,n&&n.data&&(r.data=n.data),i[t]=r,s++}a.attributes=i,a.attributesNum=s,a.index=r}function h(){let e=a.newAttributes;for(let t=0,n=e.length;t<n;t++)e[t]=0}function g(e){_(e,0)}function _(t,n){let r=a.newAttributes,i=a.enabledAttributes,o=a.attributeDivisors;r[t]=1,i[t]===0&&(e.enableVertexAttribArray(t),i[t]=1),o[t]!==n&&(e.vertexAttribDivisor(t,n),o[t]=n)}function v(){let t=a.newAttributes,n=a.enabledAttributes;for(let r=0,i=n.length;r<i;r++)n[r]!==t[r]&&(e.disableVertexAttribArray(r),n[r]=0)}function y(t,n,r,i,a,o,s){s===!0?e.vertexAttribIPointer(t,n,r,a,o):e.vertexAttribPointer(t,n,r,i,a,o)}function b(n,r,i,a){h();let o=a.attributes,s=i.getAttributes(),c=r.defaultAttributeValues;for(let r in s){let i=s[r];if(i.location>=0){let s=o[r];if(s===void 0&&(r===`instanceMatrix`&&n.instanceMatrix&&(s=n.instanceMatrix),r===`instanceColor`&&n.instanceColor&&(s=n.instanceColor)),s!==void 0){let r=s.normalized,o=s.itemSize,c=t.get(s);if(c===void 0)continue;let l=c.buffer,u=c.type,d=c.bytesPerElement,f=u===e.INT||u===e.UNSIGNED_INT||s.gpuType===1013;if(s.isInterleavedBufferAttribute){let t=s.data,c=t.isInterleavedBuffer===!0?t.stride:t.itemSize,p=s.offset;if(t.isInstancedInterleavedBuffer||t.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,t.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=t.meshPerAttribute*t.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,c*d,(p+o/i.locationSize*e)*d,f)}else{if(s.isInstancedBufferAttribute){for(let e=0;e<i.locationSize;e++)_(i.location+e,s.meshPerAttribute);n.isInstancedMesh!==!0&&a._maxInstanceCount===void 0&&(a._maxInstanceCount=s.meshPerAttribute*s.count)}else for(let e=0;e<i.locationSize;e++)g(i.location+e);e.bindBuffer(e.ARRAY_BUFFER,l);for(let e=0;e<i.locationSize;e++)y(i.location+e,o/i.locationSize,u,r,o*d,o/i.locationSize*e*d,f)}}else if(c!==void 0){let t=c[r];if(t!==void 0)switch(t.length){case 2:e.vertexAttrib2fv(i.location,t);break;case 3:e.vertexAttrib3fv(i.location,t);break;case 4:e.vertexAttrib4fv(i.location,t);break;default:e.vertexAttrib1fv(i.location,t)}}}}v()}function x(){T();for(let e in r){let t=r[e];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e]}}function S(e){if(r[e.id]===void 0)return;let t=r[e.id];for(let e in t){let n=t[e];for(let e in n){let t=n[e];for(let e in t)u(t[e].object),delete t[e];delete n[e]}}delete r[e.id]}function C(e){for(let t in r){let n=r[t];for(let t in n){let r=n[t];if(r[e.id]===void 0)continue;let i=r[e.id];for(let e in i)u(i[e].object),delete i[e];delete r[e.id]}}}function w(e){for(let t in r){let n=r[t],i=e.isInstancedMesh===!0?e.id:0,a=n[i];if(a!==void 0){for(let e in a){let t=a[e];for(let e in t)u(t[e].object),delete t[e];delete a[e]}delete n[i],Object.keys(n).length===0&&delete r[t]}}}function T(){E(),o=!0,a!==i&&(a=i,l(a.object))}function E(){i.geometry=null,i.program=null,i.wireframe=!1}return{setup:s,reset:T,resetDefaultState:E,dispose:x,releaseStatesOfGeometry:S,releaseStatesOfObject:w,releaseStatesOfProgram:C,initAttributes:h,enableAttribute:g,disableUnusedAttributes:v}}function Xc(e,t,n){let r;this.setMode=function(e){r=e},this.render=function(t,i){e.drawArrays(r,t,i),n.update(i,r,1)},this.renderInstances=function(t,i,a){a!==0&&(e.drawArraysInstanced(r,t,i,a),n.update(i,r,a))},this.renderMultiDraw=function(e,i,a){if(a===0)return;t.get(`WEBGL_multi_draw`).multiDrawArraysWEBGL(r,e,0,i,0,a);let o=0;for(let e=0;e<a;e++)o+=i[e];n.update(o,r,1)}}function Zc(e,t,n,r){let i;function a(){if(i!==void 0)return i;if(t.has(`EXT_texture_filter_anisotropic`)===!0){let n=t.get(`EXT_texture_filter_anisotropic`);i=e.getParameter(n.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else i=0;return i}function o(t){return t===1023||r.convert(t)===e.getParameter(e.IMPLEMENTATION_COLOR_READ_FORMAT)}function s(n){let i=n===1016&&(t.has(`EXT_color_buffer_half_float`)||t.has(`EXT_color_buffer_float`));return!(n!==1009&&n!==1015&&!i&&r.convert(n)!==e.getParameter(e.IMPLEMENTATION_COLOR_READ_TYPE))}function c(t){if(t===`highp`){if(e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.HIGH_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.HIGH_FLOAT).precision>0)return`highp`;t=`mediump`}return t===`mediump`&&e.getShaderPrecisionFormat(e.VERTEX_SHADER,e.MEDIUM_FLOAT).precision>0&&e.getShaderPrecisionFormat(e.FRAGMENT_SHADER,e.MEDIUM_FLOAT).precision>0?`mediump`:`lowp`}let l=n.precision===void 0?`highp`:n.precision,u=c(l);u!==l&&(B(`WebGLRenderer:`,l,`not supported, using`,u,`instead.`),l=u);let d=n.reversedDepthBuffer===!0&&t.has(`EXT_clip_control`),f=n.logarithmicDepthBuffer===!0&&d===!1;n.reversedDepthBuffer===!0&&d===!1&&B(`WebGLRenderer: Unable to use reversed depth buffer due to missing EXT_clip_control extension. Fallback to default depth buffer.`),n.logarithmicDepthBuffer===!0&&d===!0&&B(`WebGLRenderer: Logarithmic depth buffer is ignored when reversed depth buffer is enabled.`);let p=e.getParameter(e.MAX_TEXTURE_IMAGE_UNITS),m=e.getParameter(e.MAX_VERTEX_TEXTURE_IMAGE_UNITS),h=e.getParameter(e.MAX_TEXTURE_SIZE),g=e.getParameter(e.MAX_CUBE_MAP_TEXTURE_SIZE),_=e.getParameter(e.MAX_VERTEX_ATTRIBS),v=e.getParameter(e.MAX_VERTEX_UNIFORM_VECTORS),y=e.getParameter(e.MAX_VARYING_VECTORS),b=e.getParameter(e.MAX_FRAGMENT_UNIFORM_VECTORS),x=e.getParameter(e.MAX_SAMPLES),S=e.getParameter(e.SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:a,getMaxPrecision:c,textureFormatReadable:o,textureTypeReadable:s,precision:l,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:m,maxTextureSize:h,maxCubemapSize:g,maxAttributes:_,maxVertexUniforms:v,maxVaryings:y,maxFragmentUniforms:b,maxSamples:x,samples:S}}function Qc(e){let t=this,n=null,r=0,i=!1,a=!1,o=new ai,s=new G,c={value:null,needsUpdate:!1};this.uniform=c,this.numPlanes=0,this.numIntersection=0,this.init=function(e,t){let n=e.length!==0||t||r!==0||i;return i=t,r=e.length,n},this.beginShadows=function(){a=!0,u(null)},this.endShadows=function(){a=!1},this.setGlobalState=function(e,t){n=u(e,t,0)},this.setState=function(t,o,s){let d=t.clippingPlanes,f=t.clipIntersection,p=t.clipShadows,m=e.get(t);if(!i||d===null||d.length===0||a&&!p)a?u(null):l();else{let e=a?0:r,t=e*4,i=m.clippingState||null;c.value=i,i=u(d,o,t,s);for(let e=0;e!==t;++e)i[e]=n[e];m.clippingState=i,this.numIntersection=f?this.numPlanes:0,this.numPlanes+=e}};function l(){c.value!==n&&(c.value=n,c.needsUpdate=r>0),t.numPlanes=r,t.numIntersection=0}function u(e,n,r,i){let a=e===null?0:e.length,l=null;if(a!==0){if(l=c.value,i!==!0||l===null){let t=r+a*4,i=n.matrixWorldInverse;s.getNormalMatrix(i),(l===null||l.length<t)&&(l=new Float32Array(t));for(let t=0,n=r;t!==a;++t,n+=4)o.copy(e[t]).applyMatrix4(i,s),o.normal.toArray(l,n),l[n+3]=o.constant}c.value=l,c.needsUpdate=!0}return t.numPlanes=a,t.numIntersection=0,l}}var $c=256,el=3,tl=20,nl=256,rl=16,il=3,al=new W,ol=new q,sl=class e{constructor(e){this._renderer=e,this._cubeSize=0,this._sourceTarget=null,this._cubeMapGenerator=new Pc(e,`PMREM`),this._blurMaterial=null,this._ggxMaterial=null,this._integrationMaterial=null}fromScene(e,t=0,n=.1,r=100,i={}){let{size:a=256,position:o=al}=i,s=this._renderer;this._setSize(a);let c=this._allocateTarget(),l=this._getSourceTarget(!0);t>0&&(l.texture.mipmapsAutoUpdate=!1);let u=s.autoClear,d=s.autoClearColor,f=s.autoClearDepth,p=s.autoClearStencil,m=e.background;s.autoClear=!0,s.autoClearColor=!0,s.autoClearDepth=!0,s.autoClearStencil=!0,m===null&&(e.background=s.getClearColor(ol));let h=new nc(n,r,l);return h.position.copy(o),h.update(s,e),s.autoClear=u,s.autoClearColor=d,s.autoClearDepth=f,s.autoClearStencil=p,e.background=m,t>0&&(l.texture.mipmapsAutoUpdate=!0,this._blur(c,t)),this._applyPMREM(c),c}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubeMapGenerator.compileCubemapShader()}compileEquirectangularShader(){this._cubeMapGenerator.compileEquirectangularShader()}dispose(){this._sourceTarget!==null&&this._sourceTarget.dispose(),this._blurMaterial!==null&&this._blurMaterial.dispose(),this._ggxMaterial!==null&&this._ggxMaterial.dispose(),this._integrationMaterial!==null&&this._integrationMaterial.dispose(),this._cubeMapGenerator.dispose()}static lodToRoughness(e,t){return t>0?1-Math.sqrt(1-e/t):0}_setSize(e){this._cubeSize=Math.max($c,Ut(e))}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?$c:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4);let n=t||this._allocateTarget();return this._cubeMapGenerator.fromTexture(e,this._getSourceTarget()),this._applyPMREM(n),n}_allocateTarget(){let e=this._cubeSize,t=Fc(e,!1,!1),n=Math.log2(e)-el;for(let r=0;r<=n;r++)t.texture.mipmaps.push({width:e>>r,height:e>>r});return t.texture.name=`PMREM`,t.texture.isPMREMTexture=!0,t}_getSourceTarget(e=!1){let t=this._cubeSize,n=this._sourceTarget;return(n===null||n.width!==t||e&&n.depthBuffer===!1)&&(n!==null&&n.dispose(),this._sourceTarget=Fc(t,!0,e)),this._sourceTarget}_applyPMREM(t){this._ggxMaterial===null&&(this._ggxMaterial=cl(),this._integrationMaterial=ll());let n=this._cubeSize,r=t.texture.mipmaps.length-1,i=this._ggxMaterial.uniforms;i.envMap.value=this._sourceTarget.texture;let a=this._integrationMaterial.uniforms;a.envMap.value=this._sourceTarget.texture,a.sourceLod.value=Math.log2(n/rl);for(let o=0;o<=r;o++){let s=e.lodToRoughness(o,r);if(o>r-il)a.roughness.value=s,this._cubeMapGenerator.render(t,o,this._integrationMaterial);else{let e=s>0?Math.log2(n)+.5*Math.log2(6/(nl*s**4))+.5:0;i.roughness.value=s,i.lodBias.value=e,this._cubeMapGenerator.render(t,o,this._ggxMaterial)}}}_blur(e,t){this._blurMaterial===null&&(this._blurMaterial=ul());let n=this._blurMaterial,r=n.uniforms,i=this._sourceTarget;r.sigma.value=Math.min(t,Math.PI)/Math.SQRT2,r.envMap.value=i.texture,this._cubeMapGenerator.render(e,0,n),r.envMap.value=e.texture,this._cubeMapGenerator.render(i,0,n)}};function cl(){return Ic(`PMREMGGXConvolution`,{envMap:{value:null},roughness:{value:0},lodBias:{value:0}},`

		#define GGX_SAMPLES ${nl}u

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float lodBias;

		#include <common>

		// Van der Corput radical inverse
		float radicalInverse_VdC( uint bits ) {

			bits = ( bits << 16u ) | ( bits >> 16u );
			bits = ( ( bits & 0x55555555u ) << 1u ) | ( ( bits & 0xAAAAAAAAu ) >> 1u );
			bits = ( ( bits & 0x33333333u ) << 2u ) | ( ( bits & 0xCCCCCCCCu ) >> 2u );
			bits = ( ( bits & 0x0F0F0F0Fu ) << 4u ) | ( ( bits & 0xF0F0F0F0u ) >> 4u );
			bits = ( ( bits & 0x00FF00FFu ) << 8u ) | ( ( bits & 0xFF00FF00u ) >> 8u );
			return float( bits ) * 2.3283064365386963e-10; // / 0x100000000

		}

		// Hammersley sequence
		vec2 hammersley( uint i, uint N ) {

			return vec2( float( i ) / float( N ), radicalInverse_VdC( i ) );

		}

		void main() {

			vec3 N = normalize( vWorldDirection );

			// For very low roughness, just sample the environment directly
			if ( roughness < 0.001 ) {

				gl_FragColor = vec4( textureLod( envMap, N, 0.0 ).rgb, 1.0 );
				return;

			}

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			// Tangent space basis for VNDF sampling
			vec3 up = abs( N.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, N ) );
			vec3 bitangent = cross( N, tangent );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			for ( uint i = 0u; i < GGX_SAMPLES; i ++ ) {

				vec2 Xi = hammersley( i, GGX_SAMPLES );

				// With V = N, sample the reflected direction directly.
				float invQ = 1.0 / ( 1.0 - Xi.x + alpha2 * Xi.x );
				float NdotL = ( 1.0 - Xi.x - alpha2 * Xi.x ) * invQ;

				if ( NdotL > 0.0 ) {

					float phi = 2.0 * PI * Xi.y;
					float sinTheta = 2.0 * alpha * sqrt( Xi.x * ( 1.0 - Xi.x ) ) * invQ;
					vec3 L = N * NdotL + ( tangent * cos( phi ) + bitangent * sin( phi ) ) * sinTheta;

					// Match the source mip to the sample's solid angle. The terms
					// independent of the sample are precomputed in lodBias.
					float d = alpha2 * invQ;
					float lod = max( log2( d ) + lodBias, 0.0 );

					// Weight by NdotL for the split-sum approximation
					prefilteredColor += textureLod( envMap, L, lod ).rgb * NdotL;
					totalWeight += NdotL;

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ll(){return Ic(`PMREMGGXIntegration`,{envMap:{value:null},roughness:{value:0},sourceLod:{value:0},sourceSize:{value:rl}},`

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float roughness;
		uniform float sourceLod;
		uniform int sourceSize;

		void main() {

			vec3 N = normalize( vWorldDirection );

			float alpha = roughness * roughness;
			float alpha2 = alpha * alpha;

			float texelSize = 2.0 / float( sourceSize );

			vec3 prefilteredColor = vec3( 0.0 );
			float totalWeight = 0.0;

			// Pair opposite texels: only the one in N's hemisphere contributes.
			for ( int face = 0; face < 3; face ++ ) {

				for ( int y = 0; y < sourceSize; y ++ ) {

					for ( int x = 0; x < sourceSize; x ++ ) {

						vec2 uv = ( vec2( x, y ) + 0.5 ) * texelSize - 1.0;
						vec3 texelDirection = face == 0 ? vec3( 1.0, uv ) : ( face == 1 ? vec3( uv.x, 1.0, uv.y ) : vec3( uv, 1.0 ) );

						float invDistance = inversesqrt( 1.0 + dot( uv, uv ) );
						float NdotL = dot( N, texelDirection );
						texelDirection *= NdotL < 0.0 ? - 1.0 : 1.0;
						NdotL = abs( NdotL ) * invDistance;

						// With V = N, NdotH squared is ( 1 + NdotL ) / 2. Common factors
						// in the GGX distribution and texel solid angle cancel when normalized.
						float d = 1.0 + alpha2 + ( alpha2 - 1.0 ) * NdotL;
						float weight = NdotL * invDistance * invDistance * invDistance / ( d * d );

						prefilteredColor += textureLod( envMap, texelDirection, sourceLod ).rgb * weight;
						totalWeight += weight;

					}

				}

			}

			gl_FragColor = vec4( prefilteredColor / totalWeight, 1.0 );

		}
	`)}function ul(){return Ic(`PMREMSphericalGaussianBlur`,{envMap:{value:null},sigma:{value:0}},`

		#define SAMPLES ${tl}
		#define GOLDEN_ANGLE 2.39996322973

		varying vec3 vWorldDirection;

		uniform samplerCube envMap;
		uniform float sigma;

		#include <common>

		void main() {

			vec3 outputDirection = normalize( vWorldDirection );

			vec3 up = abs( outputDirection.z ) < 0.999 ? vec3( 0.0, 0.0, 1.0 ) : vec3( 1.0, 0.0, 0.0 );
			vec3 tangent = normalize( cross( up, outputDirection ) );
			vec3 bitangent = cross( outputDirection, tangent );

			// Truncate the kernel at three standard deviations or at the antipode.
			float thetaMax = min( 3.0 * sigma, PI );
			float truncation = 1.0 - exp( - 0.5 * thetaMax * thetaMax / ( sigma * sigma ) );

			vec3 accumColor = vec3( 0.0 );
			float accumWeight = 0.0;

			for ( int i = 0; i < SAMPLES; i ++ ) {

				// Stratified inverse-CDF sampling of the Gaussian, placed on a golden-angle spiral.
				float stratum = ( float( i ) + 0.5 ) / float( SAMPLES );
				float theta = sigma * sqrt( - 2.0 * log( 1.0 - stratum * truncation ) );
				float phi = float( i ) * GOLDEN_ANGLE;

				vec3 offset = cos( phi ) * tangent + sin( phi ) * bitangent;
				vec3 sampleDirection = cos( theta ) * outputDirection + sin( theta ) * offset;

				// Correct the planar sample density to solid angle.
				float weight = sin( theta ) / theta;

				accumColor += weight * textureLod( envMap, sampleDirection, 0.0 ).rgb;
				accumWeight += weight;

			}

			gl_FragColor = vec4( accumColor / accumWeight, 1.0 );

		}
	`)}function dl(e){let t=new WeakMap,n=new WeakMap,r=null;function i(e,t=!1){return e==null?null:t?o(e):a(e)}function a(n){if(n&&n.isTexture){let r=n.mapping;if(r===303||r===304){if(t.has(n))return s(t.get(n).texture,n.mapping);{let r=n.image;if(r&&r.height>0){let i=new Nc(r.height);return i.fromEquirectangularTexture(e,n),t.set(n,i),n.addEventListener(`dispose`,l),s(i.texture,n.mapping)}return null}}}return n}function o(t){if(t&&t.isTexture&&t.isPMREMTexture!==!0){let i=t.mapping,a=i===303||i===304,o=i===301||i===302;if(a||o){let i=n.get(t),s=i===void 0?0:i.texture.pmremVersion;if(t.isRenderTargetTexture&&t.pmremVersion!==s)return r===null&&(r=new sl(e)),i=a?r.fromEquirectangular(t,i):r.fromCubemap(t,i),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),i.texture;if(i!==void 0)return i.texture;{let s=t.image;return a&&s&&s.height>0||o&&s&&c(s)?(r===null&&(r=new sl(e)),i=a?r.fromEquirectangular(t):r.fromCubemap(t),i.texture.pmremVersion=t.pmremVersion,n.set(t,i),t.addEventListener(`dispose`,u),i.texture):null}}}return t}function s(e,t){return t===303?e.mapping=301:t===304&&(e.mapping=302),e}function c(e){let t=0;for(let n=0;n<6;n++)e[n]!==void 0&&t++;return t===6}function l(e){let n=e.target;n.removeEventListener(`dispose`,l);let r=t.get(n);r!==void 0&&(t.delete(n),r.dispose())}function u(e){let t=e.target;t.removeEventListener(`dispose`,u);let r=n.get(t);r!==void 0&&(n.delete(t),r.dispose())}function d(){t=new WeakMap,n=new WeakMap,r!==null&&(r.dispose(),r=null)}return{get:i,dispose:d}}function fl(e){let t={};function n(n){if(t[n]!==void 0)return t[n];let r=e.getExtension(n);return t[n]=r,r}return{has:function(e){return n(e)!==null},init:function(){n(`EXT_color_buffer_float`),n(`WEBGL_clip_cull_distance`),n(`OES_texture_float_linear`),n(`EXT_color_buffer_half_float`),n(`WEBGL_multisampled_render_to_texture`),n(`WEBGL_render_shared_exponent`)},get:function(e){let t=n(e);return t===null&&Nt(`WebGLRenderer: `+e+` extension not supported.`),t}}}function pl(e,t,n,r){let i={},a=new WeakMap,o=new FinalizationRegistry(e=>delete i[e]);function s(e){c(e.target)}function c(e){e.index!==null&&t.remove(e.index);for(let n in e.attributes)t.remove(e.attributes[n]);e.removeEventListener(`dispose`,s),delete i[e.id],o.unregister(e);let c=a.get(e);c&&(t.remove(c),a.delete(e)),r.releaseStatesOfGeometry(e),e.isInstancedBufferGeometry===!0&&delete e._maxInstanceCount,n.memory.geometries--}function l(e,t){return i[t.id]===void 0&&(t.addEventListener(`dispose`,s),i[t.id]=new WeakRef(t),o.register(t,t.id,t),n.memory.geometries++),t}function u(n){let r=n.attributes;for(let n in r)t.update(r[n],e.ARRAY_BUFFER)}function d(e){let n=e.index,r=e.attributes.position,i=0;if(r===void 0)return;let o=n===null?r.count-1:n.count,s=new(r.count>=65535?Lr:Ir)(Math.ceil(o/3)*6,1),c=s.array;if(n!==null){let e=n.array;i=n.version;for(let t=0,n=0;t<o;t+=3){let r=e[t+0],i=e[t+1],a=e[t+2];c[n++]=r,c[n++]=i,c[n++]=i,c[n++]=a,c[n++]=a,c[n++]=r}}else{i=r.version;for(let e=0,t=0;e<o;e+=3){let n=e+0,r=e+1,i=e+2;c[t++]=n,c[t++]=r,c[t++]=r,c[t++]=i,c[t++]=i,c[t++]=n}}s.version=i;let l=a.get(e);l&&t.remove(l),a.set(e,s)}function f(e){let t=a.get(e);if(t){let n=e.index;n!==null&&t.version<n.version&&d(e)}else d(e);return a.get(e)}function p(){for(let e in i){let t=i[e].deref();t!==void 0&&c(t)}}return{get:l,update:u,getWireframeAttribute:f,dispose:p}}function ml(e,t,n){let r,i,a;this.setMode=function(e){r=e},this.setIndex=function(e){i=e.type,a=e.bytesPerElement},this.render=function(t,o){e.drawElements(r,o,i,t*a),n.update(o,r,1)},this.renderInstances=function(t,o,s){s!==0&&(e.drawElementsInstanced(r,o,i,t*a,s),n.update(o,r,s))},this.renderMultiDraw=function(e,a,o){if(o===0)return;t.get(`WEBGL_multi_draw`).multiDrawElementsWEBGL(r,a,0,i,e,0,o);let s=0;for(let e=0;e<o;e++)s+=a[e];n.update(s,r,1)}}function hl(e){let t={geometries:0,textures:0},n={frame:0,calls:0,triangles:0,points:0,lines:0};function r(t,r,i){switch(n.calls++,r){case e.TRIANGLES:n.triangles+=t/3*i;break;case e.LINES:n.lines+=t/2*i;break;case e.LINE_STRIP:n.lines+=i*(t-1);break;case e.LINE_LOOP:n.lines+=i*t;break;case e.POINTS:n.points+=i*t;break;default:V(`WebGLInfo: Unknown draw mode:`,r)}}function i(){n.calls=0,n.triangles=0,n.points=0,n.lines=0}return{memory:t,render:n,programs:null,autoReset:!0,reset:i,update:r}}function gl(e,t,n){let r=new WeakMap,i=new dn;function a(a,o,s){let c=a.morphTargetInfluences,l=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=l===void 0?0:l.length,d=r.get(o);if(d===void 0||d.count!==u){d!==void 0&&d.texture.dispose();let e=o.morphAttributes.position!==void 0,n=o.morphAttributes.normal!==void 0,a=o.morphAttributes.color!==void 0,s=o.morphAttributes.position||[],c=o.morphAttributes.normal||[],l=o.morphAttributes.color||[],f=0;e===!0&&(f=1),n===!0&&(f=2),a===!0&&(f=3);let p=o.attributes.position.count*f,m=1;p>t.maxTextureSize&&(m=Math.ceil(p/t.maxTextureSize),p=t.maxTextureSize);let h=new Float32Array(p*m*4*u),g=new mn(h,p,m,u);g.type=he,g.needsUpdate=!0;let _=f*4;for(let t=0;t<u;t++){let r=s[t],o=c[t],u=l[t],d=p*m*4*t;for(let t=0;t<r.count;t++){let s=t*_;e===!0&&(i.fromBufferAttribute(r,t),h[d+s+0]=i.x,h[d+s+1]=i.y,h[d+s+2]=i.z,h[d+s+3]=0),n===!0&&(i.fromBufferAttribute(o,t),h[d+s+4]=i.x,h[d+s+5]=i.y,h[d+s+6]=i.z,h[d+s+7]=0),a===!0&&(i.fromBufferAttribute(u,t),h[d+s+8]=i.x,h[d+s+9]=i.y,h[d+s+10]=i.z,h[d+s+11]=u.itemSize===4?i.w:1)}}d={count:u,texture:g,size:new U(p,m)},r.set(o,d);function v(){g.dispose(),r.delete(o),o.removeEventListener(`dispose`,v)}o.addEventListener(`dispose`,v)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)s.getUniforms().setValue(e,`morphTexture`,a.morphTexture,n);else{let t=0;for(let e=0;e<c.length;e++)t+=c[e];let n=o.morphTargetsRelative?1:1-t;s.getUniforms().setValue(e,`morphTargetBaseInfluence`,n),s.getUniforms().setValue(e,`morphTargetInfluences`,c)}s.getUniforms().setValue(e,`morphTargetsTexture`,d.texture,n),s.getUniforms().setValue(e,`morphTargetsTextureSize`,d.size)}return{update:a}}function _l(e,t,n,r,i){let a=new WeakMap;function o(r){let o=i.render.frame,s=r.geometry,l=t.get(r,s);if(a.get(l)!==o&&(t.update(l),a.set(l,o)),r.isInstancedMesh&&(r.hasEventListener(`dispose`,c)===!1&&r.addEventListener(`dispose`,c),a.get(r)!==o&&(n.update(r.instanceMatrix,e.ARRAY_BUFFER),r.instanceColor!==null&&n.update(r.instanceColor,e.ARRAY_BUFFER),a.set(r,o))),r.isSkinnedMesh){let e=r.skeleton;a.get(e)!==o&&(e.update(),a.set(e,o))}return l}function s(){a=new WeakMap}function c(e){let t=e.target;t.removeEventListener(`dispose`,c),r.releaseStatesOfObject(t),n.remove(t.instanceMatrix),t.instanceColor!==null&&n.remove(t.instanceColor)}return{update:o,dispose:s}}var vl={1:`LINEAR_TONE_MAPPING`,2:`REINHARD_TONE_MAPPING`,3:`CINEON_TONE_MAPPING`,4:`ACES_FILMIC_TONE_MAPPING`,6:`AGX_TONE_MAPPING`,7:`NEUTRAL_TONE_MAPPING`,5:`CUSTOM_TONE_MAPPING`};function yl(e,t,n,r,i,a){let o=new pn(t,n,{type:e,depthBuffer:i,stencilBuffer:a,samples:r?4:0,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,resolveDepthBuffer:!1,resolveStencilBuffer:!1}),s=null,c=null,l=null,u=new Zr;u.setAttribute(`position`,new J([-1,3,0,-1,-1,0,3,-1,0],3)),u.setAttribute(`uv`,new J([0,2,0,0,2,0],2));let d=new us({uniforms:{tDiffuse:{value:null}},vertexShader:`
			precision highp float;

			uniform mat4 modelViewMatrix;
			uniform mat4 projectionMatrix;

			attribute vec3 position;
			attribute vec2 uv;

			varying vec2 vUv;

			void main() {
				vUv = uv;
				gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
			}`,fragmentShader:`
			precision highp float;

			uniform sampler2D tDiffuse;

			varying vec2 vUv;

			#include <tonemapping_pars_fragment>
			#include <colorspace_pars_fragment>

			void main() {
				gl_FragColor = texture2D( tDiffuse, vUv );

				#ifdef LINEAR_TONE_MAPPING
					gl_FragColor.rgb = LinearToneMapping( gl_FragColor.rgb );
				#elif defined( REINHARD_TONE_MAPPING )
					gl_FragColor.rgb = ReinhardToneMapping( gl_FragColor.rgb );
				#elif defined( CINEON_TONE_MAPPING )
					gl_FragColor.rgb = CineonToneMapping( gl_FragColor.rgb );
				#elif defined( ACES_FILMIC_TONE_MAPPING )
					gl_FragColor.rgb = ACESFilmicToneMapping( gl_FragColor.rgb );
				#elif defined( AGX_TONE_MAPPING )
					gl_FragColor.rgb = AgXToneMapping( gl_FragColor.rgb );
				#elif defined( NEUTRAL_TONE_MAPPING )
					gl_FragColor.rgb = NeutralToneMapping( gl_FragColor.rgb );
				#elif defined( CUSTOM_TONE_MAPPING )
					gl_FragColor.rgb = CustomToneMapping( gl_FragColor.rgb );
				#endif

				#ifdef SRGB_TRANSFER
					gl_FragColor = sRGBTransferOETF( gl_FragColor );
				#endif
			}`,depthTest:!1,depthWrite:!1}),f=new qi(u,d),p=new Zs(-1,1,1,-1,0,1),m=null,h=null,g=!1,_,v=null,y=[],b=!1,x=performance.now();this.setSize=function(e,t){o.setSize(e,t),s!==null&&s.setSize(e,t),c!==null&&c.setSize(e,t);for(let n=0;n<y.length;n++){let r=y[n];r.setSize&&r.setSize(e,t)}},this.setEffects=function(e){y=e,b=y.length>0&&y[0].isRenderPass===!0;let t=o.width,n=o.height;y.length>0&&s===null&&(s=new pn(t,n,{type:ge,depthBuffer:!1,stencilBuffer:!1}),c=new pn(t,n,{type:ge,depthBuffer:!1,stencilBuffer:!1}));let r=i===!0&&y.some(e=>e.needsDepthTexture===!0);r!==(o.depthTexture!==null)&&(r===!0&&l===null&&(l=new xa(t,n),a===!0&&(l.format=Ee,l.type=ye)),o.dispose(),o.depthTexture=r?l:null,o.resolveDepthBuffer=r,o.storeMultisampledDepthBuffer=r);for(let e=0;e<y.length;e++){let i=y[e];i.setSize&&i.setSize(t,n),r&&i.needsDepthTexture===!0&&i.setDepthTexture&&i.setDepthTexture(l)}},this.begin=function(e,t){if(g||e.toneMapping===0&&y.length===0)return!1;if(v=t,t!==null){let e=t.width,n=t.height;(o.width!==e||o.height!==n)&&this.setSize(e,n)}return b===!1&&e.setRenderTarget(o),_=e.toneMapping,e.toneMapping=0,!0},this.hasRenderPass=function(){return b},this.end=function(e){e.toneMapping=_,g=!0;let t=performance.now(),n=(t-x)/1e3;x=t;let r=o,i=s;for(let t=0;t<y.length;t++){let a=y[t];a.enabled!==!1&&(a.render(e,i,r,n),a.needsSwap!==!1&&(r=i,i=i===s?c:s))}if(m!==e.outputColorSpace||h!==e.toneMapping){m=e.outputColorSpace,h=e.toneMapping,d.defines={},K.getTransfer(m)===`srgb`&&(d.defines.SRGB_TRANSFER=``);let t=vl[h];t&&(d.defines[t]=``),d.needsUpdate=!0}d.uniforms.tDiffuse.value=r.texture,e.setRenderTarget(v),e.render(f,p),v=null,g=!1},this.isCompositing=function(){return g},this.dispose=function(){o.dispose(),s!==null&&s.dispose(),c!==null&&c.dispose(),l!==null&&l.dispose(),u.dispose(),d.dispose()}}var bl=new un,xl=new xa(1,1),Sl=new Sa(1),Cl=new mn,wl=new hn,Tl=new ya,El=[],Dl=[],Ol=new Float32Array(16),kl=new Float32Array(9),Al=new Float32Array(4);function jl(e,t,n){let r=e[0];if(r<=0||r>0)return e;let i=t*n,a=El[i];if(a===void 0&&(a=new Float32Array(i),El[i]=a),t!==0){r.toArray(a,0);for(let r=1,i=0;r!==t;++r)i+=n,e[r].toArray(a,i)}return a}function Ml(e,t){if(e.length!==t.length)return!1;for(let n=0,r=e.length;n<r;n++)if(e[n]!==t[n])return!1;return!0}function Nl(e,t){for(let n=0,r=t.length;n<r;n++)e[n]=t[n]}function Pl(e,t){let n=Dl[t];n===void 0&&(n=new Int32Array(t),Dl[t]=n);for(let r=0;r!==t;++r)n[r]=e.allocateTextureUnit();return n}function Fl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1f(this.addr,t),n[0]=t)}function Il(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2f(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ml(n,t))return;e.uniform2fv(this.addr,t),Nl(n,t)}}function Ll(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3f(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else if(t.r!==void 0)(n[0]!==t.r||n[1]!==t.g||n[2]!==t.b)&&(e.uniform3f(this.addr,t.r,t.g,t.b),n[0]=t.r,n[1]=t.g,n[2]=t.b);else{if(Ml(n,t))return;e.uniform3fv(this.addr,t),Nl(n,t)}}function Rl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4f(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ml(n,t))return;e.uniform4fv(this.addr,t),Nl(n,t)}}function zl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ml(n,t))return;e.uniformMatrix2fv(this.addr,!1,t),Nl(n,t)}else{if(Ml(n,r))return;Al.set(r),e.uniformMatrix2fv(this.addr,!1,Al),Nl(n,r)}}function Bl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ml(n,t))return;e.uniformMatrix3fv(this.addr,!1,t),Nl(n,t)}else{if(Ml(n,r))return;kl.set(r),e.uniformMatrix3fv(this.addr,!1,kl),Nl(n,r)}}function Vl(e,t){let n=this.cache,r=t.elements;if(r===void 0){if(Ml(n,t))return;e.uniformMatrix4fv(this.addr,!1,t),Nl(n,t)}else{if(Ml(n,r))return;Ol.set(r),e.uniformMatrix4fv(this.addr,!1,Ol),Nl(n,r)}}function Hl(e,t){let n=this.cache;t=Number(t),n[0]!==t&&(e.uniform1i(this.addr,t),n[0]=t)}function Ul(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2i(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ml(n,t))return;e.uniform2iv(this.addr,t),Nl(n,t)}}function Wl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3i(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ml(n,t))return;e.uniform3iv(this.addr,t),Nl(n,t)}}function Gl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4i(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ml(n,t))return;e.uniform4iv(this.addr,t),Nl(n,t)}}function Kl(e,t){let n=this.cache;n[0]!==t&&(e.uniform1ui(this.addr,t),n[0]=t)}function ql(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y)&&(e.uniform2ui(this.addr,t.x,t.y),n[0]=t.x,n[1]=t.y);else{if(Ml(n,t))return;e.uniform2uiv(this.addr,t),Nl(n,t)}}function Jl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z)&&(e.uniform3ui(this.addr,t.x,t.y,t.z),n[0]=t.x,n[1]=t.y,n[2]=t.z);else{if(Ml(n,t))return;e.uniform3uiv(this.addr,t),Nl(n,t)}}function Yl(e,t){let n=this.cache;if(t.x!==void 0)(n[0]!==t.x||n[1]!==t.y||n[2]!==t.z||n[3]!==t.w)&&(e.uniform4ui(this.addr,t.x,t.y,t.z,t.w),n[0]=t.x,n[1]=t.y,n[2]=t.z,n[3]=t.w);else{if(Ml(n,t))return;e.uniform4uiv(this.addr,t),Nl(n,t)}}function Xl(e){return e.version===0&&(e.compareFunction=519,e.needsUpdate=!0),e}function Zl(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_2D_SHADOW?Xl(xl):bl,n.setTexture2D(t||a,i)}function Ql(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture3D(t||wl,i)}function $l(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i);let a;a=this.type===e.SAMPLER_CUBE_SHADOW?Xl(Sl):Tl,n.setTextureCube(t||a,i)}function eu(e,t,n){let r=this.cache,i=n.allocateTextureUnit();r[0]!==i&&(e.uniform1i(this.addr,i),r[0]=i),n.setTexture2DArray(t||Cl,i)}function tu(e){switch(e){case 5126:return Fl;case 35664:return Il;case 35665:return Ll;case 35666:return Rl;case 35674:return zl;case 35675:return Bl;case 35676:return Vl;case 5124:case 35670:return Hl;case 35667:case 35671:return Ul;case 35668:case 35672:return Wl;case 35669:case 35673:return Gl;case 5125:return Kl;case 36294:return ql;case 36295:return Jl;case 36296:return Yl;case 35678:case 36198:case 36298:case 36306:case 35682:return Zl;case 35679:case 36299:case 36307:return Ql;case 35680:case 36300:case 36308:case 36293:return $l;case 36289:case 36303:case 36311:case 36292:return eu}}function nu(e,t){e.uniform1fv(this.addr,t)}function ru(e,t){let n=jl(t,this.size,2);e.uniform2fv(this.addr,n)}function iu(e,t){let n=jl(t,this.size,3);e.uniform3fv(this.addr,n)}function au(e,t){let n=jl(t,this.size,4);e.uniform4fv(this.addr,n)}function ou(e,t){let n=jl(t,this.size,4);e.uniformMatrix2fv(this.addr,!1,n)}function su(e,t){let n=jl(t,this.size,9);e.uniformMatrix3fv(this.addr,!1,n)}function cu(e,t){let n=jl(t,this.size,16);e.uniformMatrix4fv(this.addr,!1,n)}function lu(e,t){e.uniform1iv(this.addr,t)}function uu(e,t){e.uniform2iv(this.addr,t)}function du(e,t){e.uniform3iv(this.addr,t)}function fu(e,t){e.uniform4iv(this.addr,t)}function pu(e,t){e.uniform1uiv(this.addr,t)}function mu(e,t){e.uniform2uiv(this.addr,t)}function hu(e,t){e.uniform3uiv(this.addr,t)}function gu(e,t){e.uniform4uiv(this.addr,t)}function _u(e,t,n){let r=this.cache,i=t.length,a=Pl(n,i);Ml(r,a)||(e.uniform1iv(this.addr,a),Nl(r,a));let o;o=this.type===e.SAMPLER_2D_SHADOW?Xl(xl):bl;for(let e=0;e!==i;++e)n.setTexture2D(t[e]||o,a[e])}function vu(e,t,n){let r=this.cache,i=t.length,a=Pl(n,i);Ml(r,a)||(e.uniform1iv(this.addr,a),Nl(r,a));for(let e=0;e!==i;++e)n.setTexture3D(t[e]||wl,a[e])}function yu(e,t,n){let r=this.cache,i=t.length,a=Pl(n,i);Ml(r,a)||(e.uniform1iv(this.addr,a),Nl(r,a));let o;o=this.type===e.SAMPLER_CUBE_SHADOW?Xl(Sl):Tl;for(let e=0;e!==i;++e)n.setTextureCube(t[e]||o,a[e])}function bu(e,t,n){let r=this.cache,i=t.length,a=Pl(n,i);Ml(r,a)||(e.uniform1iv(this.addr,a),Nl(r,a));for(let e=0;e!==i;++e)n.setTexture2DArray(t[e]||Cl,a[e])}function xu(e){switch(e){case 5126:return nu;case 35664:return ru;case 35665:return iu;case 35666:return au;case 35674:return ou;case 35675:return su;case 35676:return cu;case 5124:case 35670:return lu;case 35667:case 35671:return uu;case 35668:case 35672:return du;case 35669:case 35673:return fu;case 5125:return pu;case 36294:return mu;case 36295:return hu;case 36296:return gu;case 35678:case 36198:case 36298:case 36306:case 35682:return _u;case 35679:case 36299:case 36307:return vu;case 35680:case 36300:case 36308:case 36293:return yu;case 36289:case 36303:case 36311:case 36292:return bu}}var Su=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=tu(t.type)}},Cu=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=xu(t.type)}},wu=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let i=0,a=r.length;i!==a;++i){let a=r[i];a.setValue(e,t[a.id],n)}}},Tu=/(\w+)(\])?(\[|\.)?/g;function Eu(e,t){e.seq.push(t),e.map[t.id]=t}function Du(e,t,n){let r=e.name,i=r.length;for(Tu.lastIndex=0;;){let a=Tu.exec(r),o=Tu.lastIndex,s=a[1],c=a[2]===`]`,l=a[3];if(c&&(s|=0),l===void 0||l===`[`&&o+2===i){Eu(n,l===void 0?new Su(s,e,t):new Cu(s,e,t));break}{let e=n.map[s];e===void 0&&(e=new wu(s),Eu(n,e)),n=e}}}var Ou=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let n=e.getActiveUniform(t,r);Du(n,e.getUniformLocation(t,n.name),this)}let r=[],i=[];for(let t of this.seq)t.type===e.SAMPLER_2D_SHADOW||t.type===e.SAMPLER_CUBE_SHADOW||t.type===e.SAMPLER_2D_ARRAY_SHADOW?r.push(t):i.push(t);r.length>0&&(this.seq=r.concat(i))}setValue(e,t,n,r){let i=this.map[t];i!==void 0&&i.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let i=0,a=t.length;i!==a;++i){let a=t[i],o=n[a.id];o.needsUpdate!==!1&&a.setValue(e,o.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,i=e.length;r!==i;++r){let i=e[r];i.id in t&&n.push(i)}return n}};function ku(e,t,n){let r=e.createShader(t);return e.shaderSource(r,n),e.compileShader(r),r}var Au=37297,ju=0;function Mu(e,t){let n=e.split(`
`),r=[],i=Math.max(t-6,0),a=Math.min(t+6,n.length);for(let e=i;e<a;e++){let i=e+1;r.push(`${i===t?`>`:` `} ${i}: ${n[e]}`)}return r.join(`
`)}var Nu=new G;function Pu(e){K._getMatrix(Nu,K.workingColorSpace,e);let t=`mat3( ${Nu.elements.map(e=>e.toFixed(4))} )`;switch(K.getTransfer(e)){case bt:return[t,`LinearTransferOETF`];case xt:return[t,`sRGBTransferOETF`];default:return B(`WebGLProgram: Unsupported color space: `,e),[t,`LinearTransferOETF`]}}function Fu(e,t,n){let r=e.getShaderParameter(t,e.COMPILE_STATUS),i=(e.getShaderInfoLog(t)||``).trim();if(r&&i===``)return``;let a=/ERROR: 0:(\d+)/.exec(i);if(a){let r=parseInt(a[1]);return n.toUpperCase()+`

`+i+`

`+Mu(e.getShaderSource(t),r)}return i}function Iu(e,t){let n=Pu(t);return[`vec4 ${e}( vec4 value ) {`,`	return ${n[1]}( vec4( ${n[0]} * value.rgb, value.a ) );`,`}`].join(`
`)}var Lu={1:`Linear`,2:`Reinhard`,3:`Cineon`,4:`ACESFilmic`,6:`AgX`,7:`Neutral`,5:`Custom`};function Ru(e,t){let n=Lu[t];return n===void 0?(B(`WebGLProgram: Unsupported toneMapping:`,t),`vec3 `+e+`( vec3 color ) { return LinearToneMapping( color ); }`):`vec3 `+e+`( vec3 color ) { return `+n+`ToneMapping( color ); }`}var zu=new W;function Bu(){return K.getLuminanceCoefficients(zu),[`float luminance( const in vec3 rgb ) {`,`	const vec3 weights = vec3( ${zu.x.toFixed(4)}, ${zu.y.toFixed(4)}, ${zu.z.toFixed(4)} );`,`	return dot( weights, rgb );`,`}`].join(`
`)}function Vu(e){return[e.extensionClipCullDistance?`#extension GL_ANGLE_clip_cull_distance : require`:``,e.extensionMultiDraw?`#extension GL_ANGLE_multi_draw : require`:``].filter(Wu).join(`
`)}function Hu(e){let t=[];for(let n in e){let r=e[n];r!==!1&&t.push(`#define `+n+` `+r)}return t.join(`
`)}function Uu(e,t){let n={},r=e.getProgramParameter(t,e.ACTIVE_ATTRIBUTES);for(let i=0;i<r;i++){let r=e.getActiveAttrib(t,i),a=r.name,o=1;r.type===e.FLOAT_MAT2&&(o=2),r.type===e.FLOAT_MAT3&&(o=3),r.type===e.FLOAT_MAT4&&(o=4),n[a]={type:r.type,location:e.getAttribLocation(t,a),locationSize:o}}return n}function Wu(e){return e!==``}function Gu(e,t){let n=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return e.replace(/NUM_SUN_LIGHTS/g,t.numSunLights).replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,n).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_SUN_LIGHT_SHADOWS/g,t.numSunLightShadows).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows).replace(/NUM_LIGHT_PROBE_GRIDS/g,t.numLightProbeGrids)}function Ku(e,t){return e.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var qu=/^[ \t]*#include +<([\w\d./]+)>/gm;function Ju(e){return e.replace(qu,Yu)}function Yu(e,t){let n=Y[t];if(n===void 0)throw Error(`THREE.WebGLProgram: Can not resolve #include <`+t+`>`);return Ju(n)}var Xu=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Zu(e){return e.replace(Xu,Qu)}function Qu(e,t,n,r){let i=``;for(let e=parseInt(t);e<parseInt(n);e++)i+=r.replace(/\[\s*i\s*\]/g,`[ `+e+` ]`).replace(/UNROLLED_LOOP_INDEX/g,e);return i}function $u(e){let t=`precision ${e.precision} float;
	precision ${e.precision} int;
	precision ${e.precision} sampler2D;
	precision ${e.precision} samplerCube;
	precision ${e.precision} sampler3D;
	precision ${e.precision} sampler2DArray;
	precision ${e.precision} sampler2DShadow;
	precision ${e.precision} samplerCubeShadow;
	precision ${e.precision} sampler2DArrayShadow;
	precision ${e.precision} isampler2D;
	precision ${e.precision} isampler3D;
	precision ${e.precision} isamplerCube;
	precision ${e.precision} isampler2DArray;
	precision ${e.precision} usampler2D;
	precision ${e.precision} usampler3D;
	precision ${e.precision} usamplerCube;
	precision ${e.precision} usampler2DArray;
	`;return e.precision===`highp`?t+=`
#define HIGH_PRECISION`:e.precision===`mediump`?t+=`
#define MEDIUM_PRECISION`:e.precision===`lowp`&&(t+=`
#define LOW_PRECISION`),t}var ed={1:`SHADOWMAP_TYPE_PCF`,3:`SHADOWMAP_TYPE_VSM`};function td(e){return ed[e.shadowMapType]||`SHADOWMAP_TYPE_BASIC`}var nd={302:`ENVMAP_MODE_REFRACTION`};function rd(e){return e.envMap===!1?`ENVMAP_MODE_REFLECTION`:nd[e.envMapMode]||`ENVMAP_MODE_REFLECTION`}var id={0:`ENVMAP_BLENDING_MULTIPLY`,1:`ENVMAP_BLENDING_MIX`,2:`ENVMAP_BLENDING_ADD`};function ad(e){return e.envMap===!1?`ENVMAP_BLENDING_NONE`:id[e.combine]||`ENVMAP_BLENDING_NONE`}function od(e,t,n,r){let i=e.getContext(),a=n.defines,o=n.vertexShader,s=n.fragmentShader,c=td(n),l=n.envMapPMREM===!0?`ENVMAP_TYPE_PMREM`:`ENVMAP_TYPE_CUBE`,u=rd(n),d=ad(n),f=Vu(n),p=Hu(a),m=i.createProgram(),h,g,_=n.glslVersion?`#version `+n.glslVersion+`
`:``;n.isRawShaderMaterial?(h=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Wu).join(`
`),h.length>0&&(h+=`
`),g=[`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p].filter(Wu).join(`
`),g.length>0&&(g+=`
`)):(h=[$u(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.extensionClipCullDistance?`#define USE_CLIP_DISTANCE`:``,n.batching?`#define USE_BATCHING`:``,n.batchingColor?`#define USE_BATCHING_COLOR`:``,n.instancing?`#define USE_INSTANCING`:``,n.instancingColor?`#define USE_INSTANCING_COLOR`:``,n.instancingMorph?`#define USE_INSTANCING_MORPH`:``,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.map?`#define USE_MAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+u:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.displacementMap?`#define USE_DISPLACEMENTMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.mapUv?`#define MAP_UV `+n.mapUv:``,n.alphaMapUv?`#define ALPHAMAP_UV `+n.alphaMapUv:``,n.lightMapUv?`#define LIGHTMAP_UV `+n.lightMapUv:``,n.aoMapUv?`#define AOMAP_UV `+n.aoMapUv:``,n.emissiveMapUv?`#define EMISSIVEMAP_UV `+n.emissiveMapUv:``,n.bumpMapUv?`#define BUMPMAP_UV `+n.bumpMapUv:``,n.normalMapUv?`#define NORMALMAP_UV `+n.normalMapUv:``,n.displacementMapUv?`#define DISPLACEMENTMAP_UV `+n.displacementMapUv:``,n.metalnessMapUv?`#define METALNESSMAP_UV `+n.metalnessMapUv:``,n.roughnessMapUv?`#define ROUGHNESSMAP_UV `+n.roughnessMapUv:``,n.anisotropyMapUv?`#define ANISOTROPYMAP_UV `+n.anisotropyMapUv:``,n.clearcoatMapUv?`#define CLEARCOATMAP_UV `+n.clearcoatMapUv:``,n.clearcoatNormalMapUv?`#define CLEARCOAT_NORMALMAP_UV `+n.clearcoatNormalMapUv:``,n.clearcoatRoughnessMapUv?`#define CLEARCOAT_ROUGHNESSMAP_UV `+n.clearcoatRoughnessMapUv:``,n.diffuseRoughnessMapUv?`#define DIFFUSE_ROUGHNESSMAP_UV `+n.diffuseRoughnessMapUv:``,n.iridescenceMapUv?`#define IRIDESCENCEMAP_UV `+n.iridescenceMapUv:``,n.iridescenceThicknessMapUv?`#define IRIDESCENCE_THICKNESSMAP_UV `+n.iridescenceThicknessMapUv:``,n.sheenColorMapUv?`#define SHEEN_COLORMAP_UV `+n.sheenColorMapUv:``,n.sheenRoughnessMapUv?`#define SHEEN_ROUGHNESSMAP_UV `+n.sheenRoughnessMapUv:``,n.specularMapUv?`#define SPECULARMAP_UV `+n.specularMapUv:``,n.specularColorMapUv?`#define SPECULAR_COLORMAP_UV `+n.specularColorMapUv:``,n.specularIntensityMapUv?`#define SPECULAR_INTENSITYMAP_UV `+n.specularIntensityMapUv:``,n.transmissionMapUv?`#define TRANSMISSIONMAP_UV `+n.transmissionMapUv:``,n.thicknessMapUv?`#define THICKNESSMAP_UV `+n.thicknessMapUv:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexNormals?`#define HAS_NORMAL`:``,n.vertexColors?`#define USE_COLOR`:``,n.vertexAlphas?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.flatShading?`#define FLAT_SHADED`:``,n.skinning?`#define USE_SKINNING`:``,n.morphTargets?`#define USE_MORPHTARGETS`:``,n.morphNormals&&n.flatShading===!1?`#define USE_MORPHNORMALS`:``,n.morphColors?`#define USE_MORPHCOLORS`:``,n.morphTargetsCount>0?`#define MORPHTARGETS_TEXTURE_STRIDE `+n.morphTextureStride:``,n.morphTargetsCount>0?`#define MORPHTARGETS_COUNT `+n.morphTargetsCount:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.sizeAttenuation?`#define USE_SIZEATTENUATION`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 modelMatrix;`,`uniform mat4 modelViewMatrix;`,`uniform mat4 projectionMatrix;`,`uniform mat4 viewMatrix;`,`uniform mat3 normalMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,`#ifdef USE_INSTANCING`,`	attribute mat4 instanceMatrix;`,`#endif`,`#ifdef USE_INSTANCING_COLOR`,`	attribute vec3 instanceColor;`,`#endif`,`#ifdef USE_INSTANCING_MORPH`,`	uniform sampler2D morphTexture;`,`#endif`,`attribute vec3 position;`,`attribute vec3 normal;`,`attribute vec2 uv;`,`#ifdef USE_UV1`,`	attribute vec2 uv1;`,`#endif`,`#ifdef USE_UV2`,`	attribute vec2 uv2;`,`#endif`,`#ifdef USE_UV3`,`	attribute vec2 uv3;`,`#endif`,`#ifdef USE_TANGENT`,`	attribute vec4 tangent;`,`#endif`,`#if defined( USE_COLOR_ALPHA )`,`	attribute vec4 color;`,`#elif defined( USE_COLOR )`,`	attribute vec3 color;`,`#endif`,`#ifdef USE_SKINNING`,`	attribute vec4 skinIndex;`,`	attribute vec4 skinWeight;`,`#endif`,`
`].filter(Wu).join(`
`),g=[$u(n),`#define SHADER_TYPE `+n.shaderType,`#define SHADER_NAME `+n.shaderName,p,n.useFog&&n.fog?`#define USE_FOG`:``,n.useFog&&n.fogExp2?`#define FOG_EXP2`:``,n.alphaToCoverage?`#define ALPHA_TO_COVERAGE`:``,n.map?`#define USE_MAP`:``,n.matcap?`#define USE_MATCAP`:``,n.envMap?`#define USE_ENVMAP`:``,n.envMap?`#define `+l:``,n.envMap?`#define `+u:``,n.envMap?`#define `+d:``,n.envMapPMREM?`#define ENVMAP_MAX_LOD `+n.envMapMaxLod+`.0`:``,n.envMapPMREM?`#define ENVMAP_SIZE `+n.envMapSize+`.0`:``,n.lightMap?`#define USE_LIGHTMAP`:``,n.aoMap?`#define USE_AOMAP`:``,n.bumpMap?`#define USE_BUMPMAP`:``,n.normalMap?`#define USE_NORMALMAP`:``,n.normalMapObjectSpace?`#define USE_NORMALMAP_OBJECTSPACE`:``,n.normalMapTangentSpace?`#define USE_NORMALMAP_TANGENTSPACE`:``,n.packedNormalMap?`#define USE_PACKED_NORMALMAP`:``,n.emissiveMap?`#define USE_EMISSIVEMAP`:``,n.anisotropy?`#define USE_ANISOTROPY`:``,n.anisotropyMap?`#define USE_ANISOTROPYMAP`:``,n.clearcoat?`#define USE_CLEARCOAT`:``,n.clearcoatMap?`#define USE_CLEARCOATMAP`:``,n.clearcoatRoughnessMap?`#define USE_CLEARCOAT_ROUGHNESSMAP`:``,n.clearcoatNormalMap?`#define USE_CLEARCOAT_NORMALMAP`:``,n.diffuseRoughness?`#define USE_DIFFUSE_ROUGHNESS`:``,n.diffuseRoughnessMap?`#define USE_DIFFUSE_ROUGHNESSMAP`:``,n.dispersion?`#define USE_DISPERSION`:``,n.retroreflection?`#define USE_RETROREFLECTION`:``,n.iridescence?`#define USE_IRIDESCENCE`:``,n.iridescenceMap?`#define USE_IRIDESCENCEMAP`:``,n.iridescenceThicknessMap?`#define USE_IRIDESCENCE_THICKNESSMAP`:``,n.specularMap?`#define USE_SPECULARMAP`:``,n.specularColorMap?`#define USE_SPECULAR_COLORMAP`:``,n.specularIntensityMap?`#define USE_SPECULAR_INTENSITYMAP`:``,n.roughnessMap?`#define USE_ROUGHNESSMAP`:``,n.metalnessMap?`#define USE_METALNESSMAP`:``,n.alphaMap?`#define USE_ALPHAMAP`:``,n.alphaTest?`#define USE_ALPHATEST`:``,n.alphaHash?`#define USE_ALPHAHASH`:``,n.sheen?`#define USE_SHEEN`:``,n.sheenColorMap?`#define USE_SHEEN_COLORMAP`:``,n.sheenRoughnessMap?`#define USE_SHEEN_ROUGHNESSMAP`:``,n.transmission?`#define USE_TRANSMISSION`:``,n.transmissionMap?`#define USE_TRANSMISSIONMAP`:``,n.thicknessMap?`#define USE_THICKNESSMAP`:``,n.vertexTangents&&n.flatShading===!1?`#define USE_TANGENT`:``,n.vertexColors||n.instancingColor?`#define USE_COLOR`:``,n.vertexAlphas||n.batchingColor?`#define USE_COLOR_ALPHA`:``,n.vertexUv1s?`#define USE_UV1`:``,n.vertexUv2s?`#define USE_UV2`:``,n.vertexUv3s?`#define USE_UV3`:``,n.pointsUvs?`#define USE_POINTS_UV`:``,n.gradientMap?`#define USE_GRADIENTMAP`:``,n.flatShading?`#define FLAT_SHADED`:``,n.doubleSided?`#define DOUBLE_SIDED`:``,n.flipSided?`#define FLIP_SIDED`:``,n.shadowMapEnabled?`#define USE_SHADOWMAP`:``,n.shadowMapEnabled?`#define `+c:``,n.premultipliedAlpha?`#define PREMULTIPLIED_ALPHA`:``,n.decodeVideoTexture?`#define DECODE_VIDEO_TEXTURE`:``,n.decodeVideoTextureEmissive?`#define DECODE_VIDEO_TEXTURE_EMISSIVE`:``,n.logarithmicDepthBuffer?`#define USE_LOGARITHMIC_DEPTH_BUFFER`:``,n.reversedDepthBuffer?`#define USE_REVERSED_DEPTH_BUFFER`:``,`uniform mat4 viewMatrix;`,`uniform vec3 cameraPosition;`,`uniform bool isOrthographic;`,n.toneMapping===0?``:`#define TONE_MAPPING`,n.toneMapping===0?``:Y.tonemapping_pars_fragment,n.toneMapping===0?``:Ru(`toneMapping`,n.toneMapping),n.dithering?`#define DITHERING`:``,n.opaque?`#define OPAQUE`:``,Y.colorspace_pars_fragment,Iu(`linearToOutputTexel`,n.outputColorSpace),Bu(),n.useDepthPacking?`#define DEPTH_PACKING `+n.depthPacking:``,`
`].filter(Wu).join(`
`)),o=Ju(o),o=Gu(o,n),o=Ku(o,n),s=Ju(s),s=Gu(s,n),s=Ku(s,n),o=Zu(o),s=Zu(s),n.isRawShaderMaterial!==!0&&(_=`#version 300 es
`,h=[f,`#define attribute in`,`#define varying out`,`#define texture2D texture`].join(`
`)+`
`+h,g=[`#define varying in`,n.glslVersion===`300 es`?``:`layout(location = 0) out highp vec4 pc_fragColor;`,n.glslVersion===`300 es`?``:`#define gl_FragColor pc_fragColor`,`#define gl_FragDepthEXT gl_FragDepth`,`#define texture2D texture`,`#define textureCube texture`,`#define texture2DProj textureProj`,`#define texture2DLodEXT textureLod`,`#define texture2DProjLodEXT textureProjLod`,`#define textureCubeLodEXT textureLod`,`#define texture2DGradEXT textureGrad`,`#define texture2DProjGradEXT textureProjGrad`,`#define textureCubeGradEXT textureGrad`].join(`
`)+`
`+g);let v=_+h+o,y=_+g+s,b=ku(i,i.VERTEX_SHADER,v),x=ku(i,i.FRAGMENT_SHADER,y);i.attachShader(m,b),i.attachShader(m,x),n.index0AttributeName===void 0?n.hasPositionAttribute===!0&&i.bindAttribLocation(m,0,`position`):i.bindAttribLocation(m,0,n.index0AttributeName),i.linkProgram(m);function S(t){if(e.debug.checkShaderErrors){let n=i.getProgramInfoLog(m)||``,r=i.getShaderInfoLog(b)||``,a=i.getShaderInfoLog(x)||``,o=n.trim(),s=r.trim(),c=a.trim(),l=!0,u=!0;if(i.getProgramParameter(m,i.LINK_STATUS)===!1){if(l=!1,typeof e.debug.onShaderError==`function`)e.debug.onShaderError(i,m,b,x);else{let e=Fu(i,b,`vertex`),n=Fu(i,x,`fragment`);V(`WebGLProgram: Shader Error `+i.getError()+` - VALIDATE_STATUS `+i.getProgramParameter(m,i.VALIDATE_STATUS)+`

Material Name: `+t.name+`
Material Type: `+t.type+`

Program Info Log: `+o+`
`+e+`
`+n)}}else o===``?(s===``||c===``)&&(u=!1):B(`WebGLProgram: Program Info Log:`,o);u&&(t.diagnostics={runnable:l,programLog:o,vertexShader:{log:s,prefix:h},fragmentShader:{log:c,prefix:g}})}i.deleteShader(b),i.deleteShader(x),C=new Ou(i,m),w=Uu(i,m)}let C;this.getUniforms=function(){return C===void 0&&S(this),C};let w;this.getAttributes=function(){return w===void 0&&S(this),w};let T=n.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return T===!1&&(T=i.getProgramParameter(m,Au)),T},this.destroy=function(){r.releaseStatesOfProgram(this),i.deleteProgram(m),this.program=void 0},this.type=n.shaderType,this.name=n.shaderName,this.id=ju++,this.cacheKey=t,this.usedTimes=1,this.program=m,this.vertexShader=b,this.fragmentShader=x,this}var sd=0,cd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e,t,n){let r=this._getShaderCacheForMaterial(e);return r.has(t)===!1&&(r.add(t),t.usedTimes++),r.has(n)===!1&&(r.add(n),n.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let e of t)e.usedTimes--,e.usedTimes===0&&this.shaderCache.delete(e.code);return this.materialCache.delete(e),this}getVertexShaderStage(e){return this._getShaderStage(e.vertexShader)}getFragmentShaderStage(e){return this._getShaderStage(e.fragmentShader)}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new ld(e),t.set(e,n)),n}},ld=class{constructor(e){this.id=sd++,this.code=e,this.usedTimes=0}};function ud(e){return e===1030||e===37490||e===36285}function dd(e,t,n,r,i,a){let o=new Dn,s=new cd,c=new Set,l=[],u=new Map,d=r.logarithmicDepthBuffer,f={MeshDepthMaterial:`depth`,MeshDistanceMaterial:`distance`,MeshNormalMaterial:`normal`,MeshBasicMaterial:`basic`,MeshLambertMaterial:`lambert`,MeshPhongMaterial:`phong`,MeshToonMaterial:`toon`,MeshStandardMaterial:`physical`,MeshPhysicalMaterial:`physical`,MeshMatcapMaterial:`matcap`,LineBasicMaterial:`basic`,LineDashedMaterial:`dashed`,PointsMaterial:`points`,ShadowMaterial:`shadow`,SpriteMaterial:`sprite`};function p(e){return c.add(e),e===0?`uv`:`uv${e}`}function m(i,o,l,u,m,h){let g=u.fog,_=m.geometry,v=i.isMeshStandardMaterial||i.isMeshLambertMaterial||i.isMeshPhongMaterial?u.environment:null,y=i.isMeshStandardMaterial||i.isMeshLambertMaterial&&!i.envMap||i.isMeshPhongMaterial&&!i.envMap,b=t.get(i.envMap||v,y),x=f[i.type],S=r.precision;i.precision!==null&&(S=r.getMaxPrecision(i.precision),S!==i.precision&&B(`WebGLProgram.getParameters:`,i.precision,`not supported, using`,S,`instead.`));let C=_.morphAttributes.position||_.morphAttributes.normal||_.morphAttributes.color,w=C===void 0?0:C.length,T=0;_.morphAttributes.position!==void 0&&(T=1),_.morphAttributes.normal!==void 0&&(T=2),_.morphAttributes.color!==void 0&&(T=3);let E,D,O,k;if(x){let e=Wc[x];E=e.vertexShader,D=e.fragmentShader}else{E=i.vertexShader,D=i.fragmentShader;let e=s.getVertexShaderStage(i),t=s.getFragmentShaderStage(i);s.update(i,e,t),O=e.id,k=t.id}let A=e.getRenderTarget(),j=e.state.buffers.depth.getReversed(),ee=m.isInstancedMesh===!0,M=m.isBatchedMesh===!0,te=!!i.map,N=!!i.matcap,P=!!b,ne=P&&b.isPMREMTexture===!0,re=!!i.aoMap,ie=!!i.lightMap,ae=!!i.bumpMap&&i.wireframe===!1,oe=!!i.normalMap,se=!!i.displacementMap,ce=!!i.emissiveMap,le=!!i.metalnessMap,F=!!i.roughnessMap,ue=i.anisotropy>0,de=i.clearcoat>0,fe=i.diffuseRoughness>0,pe=i.dispersion>0,me=i.retroreflectivity>0,he=i.iridescence>0,ge=i.sheen>0,_e=i.transmission>0,ve=ue&&!!i.anisotropyMap,ye=de&&!!i.clearcoatMap,be=de&&!!i.clearcoatNormalMap,xe=de&&!!i.clearcoatRoughnessMap,Se=fe&&!!i.diffuseRoughnessMap,Ce=he&&!!i.iridescenceMap,we=he&&!!i.iridescenceThicknessMap,Te=ge&&!!i.sheenColorMap,Ee=ge&&!!i.sheenRoughnessMap,De=!!i.specularMap,Oe=!!i.specularColorMap,ke=!!i.specularIntensityMap,Ae=_e&&!!i.transmissionMap,je=_e&&!!i.thicknessMap,Me=!!i.gradientMap,Ne=!!i.alphaMap,I=i.alphaTest>0,Pe=!!i.alphaHash,Fe=!!i.extensions,Ie=0;i.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Ie=e.toneMapping);let L=ne?b.isCompressedCubeTexture?b.image[0].mipmaps:b.mipmaps:null,Le={shaderID:x,shaderType:i.type,shaderName:i.name,vertexShader:E,fragmentShader:D,defines:i.defines,customVertexShaderID:O,customFragmentShaderID:k,isRawShaderMaterial:i.isRawShaderMaterial===!0,glslVersion:i.glslVersion,precision:S,batching:M,batchingColor:M&&m._colorsTexture!==null,instancing:ee,instancingColor:ee&&m.instanceColor!==null,instancingMorph:ee&&m.morphTexture!==null,outputColorSpace:A===null?e.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:K.workingColorSpace,alphaToCoverage:!!i.alphaToCoverage,map:te,matcap:N,envMap:P,envMapMode:P&&b.mapping,envMapPMREM:ne,envMapMaxLod:ne?L.length-1:null,envMapSize:ne?L[0].width:null,aoMap:re,lightMap:ie,bumpMap:ae,normalMap:oe,displacementMap:se,emissiveMap:ce,normalMapObjectSpace:oe&&i.normalMapType===1,normalMapTangentSpace:oe&&i.normalMapType===0,packedNormalMap:oe&&i.normalMapType===0&&ud(i.normalMap.format),metalnessMap:le,roughnessMap:F,anisotropy:ue,anisotropyMap:ve,clearcoat:de,clearcoatMap:ye,clearcoatNormalMap:be,clearcoatRoughnessMap:xe,diffuseRoughness:fe,diffuseRoughnessMap:Se,dispersion:pe,retroreflection:me,iridescence:he,iridescenceMap:Ce,iridescenceThicknessMap:we,sheen:ge,sheenColorMap:Te,sheenRoughnessMap:Ee,specularMap:De,specularColorMap:Oe,specularIntensityMap:ke,transmission:_e,transmissionMap:Ae,thicknessMap:je,gradientMap:Me,opaque:i.transparent===!1&&i.blending===1&&i.alphaToCoverage===!1,alphaMap:Ne,alphaTest:I,alphaHash:Pe,combine:i.combine,mapUv:te&&p(i.map.channel),aoMapUv:re&&p(i.aoMap.channel),lightMapUv:ie&&p(i.lightMap.channel),bumpMapUv:ae&&p(i.bumpMap.channel),normalMapUv:oe&&p(i.normalMap.channel),displacementMapUv:se&&p(i.displacementMap.channel),emissiveMapUv:ce&&p(i.emissiveMap.channel),metalnessMapUv:le&&p(i.metalnessMap.channel),roughnessMapUv:F&&p(i.roughnessMap.channel),anisotropyMapUv:ve&&p(i.anisotropyMap.channel),clearcoatMapUv:ye&&p(i.clearcoatMap.channel),clearcoatNormalMapUv:be&&p(i.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:xe&&p(i.clearcoatRoughnessMap.channel),diffuseRoughnessMapUv:Se&&p(i.diffuseRoughnessMap.channel),iridescenceMapUv:Ce&&p(i.iridescenceMap.channel),iridescenceThicknessMapUv:we&&p(i.iridescenceThicknessMap.channel),sheenColorMapUv:Te&&p(i.sheenColorMap.channel),sheenRoughnessMapUv:Ee&&p(i.sheenRoughnessMap.channel),specularMapUv:De&&p(i.specularMap.channel),specularColorMapUv:Oe&&p(i.specularColorMap.channel),specularIntensityMapUv:ke&&p(i.specularIntensityMap.channel),transmissionMapUv:Ae&&p(i.transmissionMap.channel),thicknessMapUv:je&&p(i.thicknessMap.channel),alphaMapUv:Ne&&p(i.alphaMap.channel),vertexTangents:!!_.attributes.tangent&&(oe||ue),vertexNormals:!!_.attributes.normal,vertexColors:i.vertexColors,vertexAlphas:i.vertexColors===!0&&!!_.attributes.color&&_.attributes.color.itemSize===4,pointsUvs:m.isPoints===!0&&!!_.attributes.uv&&(te||Ne),fog:!!g,useFog:i.fog===!0,fogExp2:!!g&&g.isFogExp2,flatShading:i.wireframe===!1&&(i.flatShading===!0||_.attributes.normal===void 0&&oe===!1&&(i.isMeshLambertMaterial||i.isMeshPhongMaterial||i.isMeshStandardMaterial||i.isMeshPhysicalMaterial)),sizeAttenuation:i.sizeAttenuation===!0,logarithmicDepthBuffer:d,reversedDepthBuffer:j,skinning:m.isSkinnedMesh===!0,hasPositionAttribute:_.attributes.position!==void 0,morphTargets:_.morphAttributes.position!==void 0,morphNormals:_.morphAttributes.normal!==void 0,morphColors:_.morphAttributes.color!==void 0,morphTargetsCount:w,morphTextureStride:T,numSunLights:o.sun.length,numDirLights:o.directional.length,numPointLights:o.point.length,numSpotLights:o.spot.length,numSpotLightMaps:o.spotLightMap.length,numRectAreaLights:o.rectArea.length,numHemiLights:o.hemi.length,numSunLightShadows:o.sunShadowMap.length,numDirLightShadows:o.directionalShadowMap.length,numPointLightShadows:o.pointShadowMap.length,numSpotLightShadows:o.spotShadowMap.length,numSpotLightShadowsWithMaps:o.numSpotLightShadowsWithMaps,numLightProbeGrids:h.filter(e=>e.texture!==null).length,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:i.dithering,shadowMapEnabled:e.shadowMap.enabled&&l.length>0,shadowMapType:e.shadowMap.type,toneMapping:Ie,decodeVideoTexture:te&&i.map.isVideoTexture===!0&&K.getTransfer(i.map.colorSpace)===`srgb`,decodeVideoTextureEmissive:ce&&i.emissiveMap.isVideoTexture===!0&&K.getTransfer(i.emissiveMap.colorSpace)===`srgb`,premultipliedAlpha:i.premultipliedAlpha,doubleSided:i.side===2,flipSided:i.side===1,useDepthPacking:i.depthPacking>=0,depthPacking:i.depthPacking||0,index0AttributeName:i.index0AttributeName,extensionClipCullDistance:Fe&&i.extensions.clipCullDistance===!0&&n.has(`WEBGL_clip_cull_distance`),extensionMultiDraw:(Fe&&i.extensions.multiDraw===!0||M)&&n.has(`WEBGL_multi_draw`),rendererExtensionParallelShaderCompile:n.has(`KHR_parallel_shader_compile`),customProgramCacheKey:i.customProgramCacheKey()};return Le.vertexUv1s=c.has(1),Le.vertexUv2s=c.has(2),Le.vertexUv3s=c.has(3),c.clear(),Le}function h(e){let t=[];if(e.shaderID?t.push(e.shaderID):(t.push(e.customVertexShaderID),t.push(e.customFragmentShaderID)),e.defines!==void 0)for(let n in e.defines)t.push(n),t.push(e.defines[n]);return e.isRawShaderMaterial===!1&&(g(t,e),_(t,e)),t.push(e.customProgramCacheKey),t.join()}function g(e,t){e.push(t.precision),e.push(t.outputColorSpace),e.push(t.envMapMode),e.push(t.envMapPMREM),e.push(t.envMapMaxLod),e.push(t.envMapSize),e.push(t.mapUv),e.push(t.alphaMapUv),e.push(t.lightMapUv),e.push(t.aoMapUv),e.push(t.bumpMapUv),e.push(t.normalMapUv),e.push(t.displacementMapUv),e.push(t.emissiveMapUv),e.push(t.metalnessMapUv),e.push(t.roughnessMapUv),e.push(t.anisotropyMapUv),e.push(t.clearcoatMapUv),e.push(t.clearcoatNormalMapUv),e.push(t.clearcoatRoughnessMapUv),e.push(t.diffuseRoughnessMapUv),e.push(t.iridescenceMapUv),e.push(t.iridescenceThicknessMapUv),e.push(t.sheenColorMapUv),e.push(t.sheenRoughnessMapUv),e.push(t.specularMapUv),e.push(t.specularColorMapUv),e.push(t.specularIntensityMapUv),e.push(t.transmissionMapUv),e.push(t.thicknessMapUv),e.push(t.combine),e.push(t.fogExp2),e.push(t.sizeAttenuation),e.push(t.morphTargetsCount),e.push(t.numSunLights),e.push(t.numDirLights),e.push(t.numPointLights),e.push(t.numSpotLights),e.push(t.numSpotLightMaps),e.push(t.numHemiLights),e.push(t.numRectAreaLights),e.push(t.numSunLightShadows),e.push(t.numDirLightShadows),e.push(t.numPointLightShadows),e.push(t.numSpotLightShadows),e.push(t.numSpotLightShadowsWithMaps),e.push(t.numLightProbeGrids),e.push(t.shadowMapType),e.push(t.toneMapping),e.push(t.numClippingPlanes),e.push(t.numClipIntersection),e.push(t.depthPacking)}function _(e,t){o.disableAll(),t.instancing&&o.enable(0),t.instancingColor&&o.enable(1),t.instancingMorph&&o.enable(2),t.matcap&&o.enable(3),t.envMap&&o.enable(4),t.normalMapObjectSpace&&o.enable(5),t.normalMapTangentSpace&&o.enable(6),t.clearcoat&&o.enable(7),t.iridescence&&o.enable(8),t.alphaTest&&o.enable(9),t.vertexColors&&o.enable(10),t.vertexAlphas&&o.enable(11),t.vertexUv1s&&o.enable(12),t.vertexUv2s&&o.enable(13),t.vertexUv3s&&o.enable(14),t.vertexTangents&&o.enable(15),t.anisotropy&&o.enable(16),t.alphaHash&&o.enable(17),t.batching&&o.enable(18),t.dispersion&&o.enable(19),t.retroreflection&&o.enable(24),t.diffuseRoughness&&o.enable(25),t.batchingColor&&o.enable(20),t.gradientMap&&o.enable(21),t.packedNormalMap&&o.enable(22),t.vertexNormals&&o.enable(23),e.push(o.mask),o.disableAll(),t.fog&&o.enable(0),t.useFog&&o.enable(1),t.flatShading&&o.enable(2),t.logarithmicDepthBuffer&&o.enable(3),t.reversedDepthBuffer&&o.enable(4),t.skinning&&o.enable(5),t.morphTargets&&o.enable(6),t.morphNormals&&o.enable(7),t.morphColors&&o.enable(8),t.premultipliedAlpha&&o.enable(9),t.shadowMapEnabled&&o.enable(10),t.doubleSided&&o.enable(11),t.flipSided&&o.enable(12),t.useDepthPacking&&o.enable(13),t.dithering&&o.enable(14),t.transmission&&o.enable(15),t.sheen&&o.enable(16),t.opaque&&o.enable(17),t.pointsUvs&&o.enable(18),t.decodeVideoTexture&&o.enable(19),t.decodeVideoTextureEmissive&&o.enable(20),t.alphaToCoverage&&o.enable(21),t.numLightProbeGrids>0&&o.enable(22),t.hasPositionAttribute&&o.enable(23),e.push(o.mask)}function v(e){let t=f[e.type],n;if(t){let e=Wc[t];n=os.clone(e.uniforms)}else n=e.uniforms;return n}function y(t,n){let r=u.get(n);return r===void 0?(r=new od(e,n,t,i),l.push(r),u.set(n,r)):++r.usedTimes,r}function b(e){if(--e.usedTimes===0){let t=l.indexOf(e);l[t]=l[l.length-1],l.pop(),u.delete(e.cacheKey),e.destroy()}}function x(e){s.remove(e)}function S(){s.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:v,acquireProgram:y,releaseProgram:b,releaseShaderCache:x,programs:l,dispose:S}}function fd(){let e=new WeakMap;function t(t){return e.has(t)}function n(t){let n=e.get(t);return n===void 0&&(n={},e.set(t,n)),n}function r(t){e.delete(t)}function i(t,n,r){e.get(t)[n]=r}function a(){e=new WeakMap}return{has:t,get:n,remove:r,update:i,dispose:a}}function pd(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.material.id===t.material.id?e.materialVariant===t.materialVariant?e.z===t.z?e.id-t.id:e.z-t.z:e.materialVariant-t.materialVariant:e.material.id-t.material.id:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function md(e,t){return e.groupOrder===t.groupOrder?e.renderOrder===t.renderOrder?e.z===t.z?e.id-t.id:t.z-e.z:e.renderOrder-t.renderOrder:e.groupOrder-t.groupOrder}function hd(){let e=[],t=0,n=[],r=[],i=[];function a(){t=0,n.length=0,r.length=0,i.length=0}function o(e){let t=0;return e.isInstancedMesh&&(t+=2),e.isSkinnedMesh&&(t+=1),t}function s(n,r,i,a,s,c){let l=e[t];return l===void 0?(l={id:n.id,object:n,geometry:r,material:i,materialVariant:o(n),groupOrder:a,renderOrder:n.renderOrder,z:s,group:c},e[t]=l):(l.id=n.id,l.object=n,l.geometry=r,l.material=i,l.materialVariant=o(n),l.groupOrder=a,l.renderOrder=n.renderOrder,l.z=s,l.group=c),t++,l}function c(e,t,a,o,c,l,u){u.reversedDepth===!0&&(c=-c);let d=s(e,t,a,o,c,l);a.transmission>0?r.push(d):a.transparent===!0?i.push(d):n.push(d)}function l(e,t,a,o,c,l){let u=s(e,t,a,o,c,l);a.transmission>0?r.unshift(u):a.transparent===!0?i.unshift(u):n.unshift(u)}function u(e,t){n.length>1&&n.sort(e||pd),r.length>1&&r.sort(t||md),i.length>1&&i.sort(t||md)}function d(){for(let n=t,r=e.length;n<r;n++){let t=e[n];if(t.id===null)break;t.id=null,t.object=null,t.geometry=null,t.material=null,t.group=null}}return{opaque:n,transmissive:r,transparent:i,init:a,push:c,unshift:l,finish:d,sort:u}}function gd(){let e=new WeakMap;function t(t,n){let r=e.get(t),i;return r===void 0?(i=new hd,e.set(t,[i])):n>=r.length?(i=new hd,r.push(i)):i=r[n],i}function n(){e=new WeakMap}return{get:t,dispose:n}}function _d(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:n={direction:new W,color:new q};break;case`SpotLight`:n={position:new W,direction:new W,color:new q,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case`PointLight`:n={position:new W,color:new q,distance:0,decay:0};break;case`HemisphereLight`:n={direction:new W,skyColor:new q,groundColor:new q};break;case`RectAreaLight`:n={color:new q,position:new W,halfWidth:new W,halfHeight:new W}}return e[t.id]=n,n}}}function vd(){let e={};return{get:function(t){if(e[t.id]!==void 0)return e[t.id];let n;switch(t.type){case`SunLight`:case`DirectionalLight`:case`SpotLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U};break;case`PointLight`:n={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new U,shadowCameraNear:1,shadowCameraFar:1e3}}return e[t.id]=n,n}}}var yd=0;function bd(e,t){return(t.castShadow?2:0)-(e.castShadow?2:0)+ +!!t.map-!!e.map}function xd(e){let t=new _d,n=vd(),r={version:0,hash:{sunLength:-1,directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numSunShadows:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1},ambient:[0,0,0],sun:[],sunShadow:[],sunShadowMap:[],sunShadowMatrix:[],sunShadowCascade:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0},i=new W,a=new gn,o=new gn;function s(i){let a=0,o=0,s=0,c=0,l=0,u=0,d=0,f=0,p=0,m=0,h=0,g=0,_=0,v=0,y=0,b=0;i.sort(bd);for(let e=0,x=i.length;e<x;e++){let x=i[e],S=x.color,C=x.intensity,w=x.distance,T=null;if(x.shadow&&x.shadow.map&&(T=x.shadow.map.texture.format===1030?x.shadow.map.texture:x.shadow.map.depthTexture||x.shadow.map.texture),x.isAmbientLight)a+=S.r*C,o+=S.g*C,s+=S.b*C;else if(x.isSunLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize.copy(e.mapSize).multiply(e.getFrameExtents()),r.sunShadow[l]=t,r.sunShadowMap[l]=T;let i=e.getViewportCount();for(let t=0;t<i;t++)r.sunShadowMatrix[u+t]=e.getMatrix(t),r.sunShadowCascade[u+t]=e._cascadeData[t];u+=i,l++}r.sun[c]=e,c++}else if(x.isDirectionalLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,r.directionalShadow[d]=t,r.directionalShadowMap[d]=T,r.directionalShadowMatrix[d]=x.shadow.matrix,g++}r.directional[d]=e,d++}else if(x.isSpotLight){let e=t.get(x);e.position.setFromMatrixPosition(x.matrixWorld),e.color.copy(S).multiplyScalar(C),e.distance=w,e.coneCos=Math.cos(x.angle),e.penumbraCos=Math.cos(x.angle*(1-x.penumbra)),e.decay=x.decay,r.spot[p]=e;let i=x.shadow;if(x.map&&(r.spotLightMap[y]=x.map,y++,i.updateMatrices(x),x.castShadow&&b++),r.spotLightMatrix[p]=i.matrix,x.castShadow){let e=n.get(x);e.shadowIntensity=i.intensity,e.shadowBias=i.bias,e.shadowNormalBias=i.normalBias,e.shadowRadius=i.radius,e.shadowMapSize=i.mapSize,r.spotShadow[p]=e,r.spotShadowMap[p]=T,v++}p++}else if(x.isRectAreaLight){let e=t.get(x);e.color.copy(S).multiplyScalar(C),e.halfWidth.set(x.width*.5,0,0),e.halfHeight.set(0,x.height*.5,0),r.rectArea[m]=e,m++}else if(x.isPointLight){let e=t.get(x);if(e.color.copy(x.color).multiplyScalar(x.intensity),e.distance=x.distance,e.decay=x.decay,x.castShadow){let e=x.shadow,t=n.get(x);t.shadowIntensity=e.intensity,t.shadowBias=e.bias,t.shadowNormalBias=e.normalBias,t.shadowRadius=e.radius,t.shadowMapSize=e.mapSize,t.shadowCameraNear=e.camera.near,t.shadowCameraFar=e.camera.far,r.pointShadow[f]=t,r.pointShadowMap[f]=T,r.pointShadowMatrix[f]=x.shadow.matrix,_++}r.point[f]=e,f++}else if(x.isHemisphereLight){let e=t.get(x);e.skyColor.copy(x.color).multiplyScalar(C),e.groundColor.copy(x.groundColor).multiplyScalar(C),r.hemi[h]=e,h++}}m>0&&(e.has(`OES_texture_float_linear`)===!0?(r.rectAreaLTC1=X.LTC_FLOAT_1,r.rectAreaLTC2=X.LTC_FLOAT_2):(r.rectAreaLTC1=X.LTC_HALF_1,r.rectAreaLTC2=X.LTC_HALF_2)),r.ambient[0]=a,r.ambient[1]=o,r.ambient[2]=s;let x=r.hash;(x.sunLength!==c||x.directionalLength!==d||x.pointLength!==f||x.spotLength!==p||x.rectAreaLength!==m||x.hemiLength!==h||x.numSunShadows!==l||x.numDirectionalShadows!==g||x.numPointShadows!==_||x.numSpotShadows!==v||x.numSpotMaps!==y)&&(r.sun.length=c,r.directional.length=d,r.spot.length=p,r.rectArea.length=m,r.point.length=f,r.hemi.length=h,r.sunShadow.length=l,r.sunShadowMap.length=l,r.sunShadowMatrix.length=u,r.sunShadowCascade.length=u,r.directionalShadow.length=g,r.directionalShadowMap.length=g,r.directionalShadowMatrix.length=g,r.pointShadow.length=_,r.pointShadowMap.length=_,r.pointShadowMatrix.length=_,r.spotShadow.length=v,r.spotShadowMap.length=v,r.spotLightMatrix.length=v+y-b,r.spotLightMap.length=y,r.numSpotLightShadowsWithMaps=b,x.sunLength=c,x.directionalLength=d,x.pointLength=f,x.spotLength=p,x.rectAreaLength=m,x.hemiLength=h,x.numSunShadows=l,x.numDirectionalShadows=g,x.numPointShadows=_,x.numSpotShadows=v,x.numSpotMaps=y,r.version=yd++)}function c(e,t){let n=0,s=0,c=0,l=0,u=0,d=0,f=t.matrixWorldInverse;for(let t=0,p=e.length;t<p;t++){let p=e[t];if(p.isSunLight){let e=r.sun[n];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),n++}else if(p.isDirectionalLight){let e=r.directional[s];e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),s++}else if(p.isSpotLight){let e=r.spot[l];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),e.direction.setFromMatrixPosition(p.matrixWorld),i.setFromMatrixPosition(p.target.matrixWorld),e.direction.sub(i),e.direction.transformDirection(f),l++}else if(p.isRectAreaLight){let e=r.rectArea[u];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),o.identity(),a.copy(p.matrixWorld),a.premultiply(f),o.extractRotation(a),e.halfWidth.set(p.width*.5,0,0),e.halfHeight.set(0,p.height*.5,0),e.halfWidth.applyMatrix4(o),e.halfHeight.applyMatrix4(o),u++}else if(p.isPointLight){let e=r.point[c];e.position.setFromMatrixPosition(p.matrixWorld),e.position.applyMatrix4(f),c++}else if(p.isHemisphereLight){let e=r.hemi[d];e.direction.setFromMatrixPosition(p.matrixWorld),e.direction.transformDirection(f),d++}}}return{setup:s,setupView:c,state:r}}function Sd(e){let t=new xd(e),n=[],r=[],i=[];function a(e){u.camera=e,n.length=0,r.length=0,i.length=0}function o(e){e.isLightProbeGrid?i.push(e):n.push(e)}function s(e){r.push(e)}function c(){t.setup(n),i.sort((e,t)=>e.priority-t.priority||e.id-t.id)}function l(e){t.setupView(n,e)}let u={lightsArray:n,shadowsArray:r,lightProbeGridArray:i,camera:null,lights:t,transmissionRenderTarget:{},textureUnits:0};return{init:a,state:u,setupLights:c,setupLightsView:l,pushLight:o,pushShadow:s}}function Cd(e){let t=new WeakMap;function n(n,r=0){let i=t.get(n),a;return i===void 0?(a=new Sd(e),t.set(n,[a])):r>=i.length?(a=new Sd(e),i.push(a)):a=i[r],a}function r(){t=new WeakMap}return{get:n,dispose:r}}var wd=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Td=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution, 0.0 ).rg;
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = textureLod( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution, 0.0 ).r;
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( max( 0.0, squared_mean - mean * mean ) );
	gl_FragColor = vec4( mean, std_dev, 0.0, 1.0 );
}`,Ed=[new W(1,0,0),new W(-1,0,0),new W(0,1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1)],Dd=[new W(0,-1,0),new W(0,-1,0),new W(0,0,1),new W(0,0,-1),new W(0,-1,0),new W(0,-1,0)],Od=new gn,kd=new W,Ad=new W;function jd(e,t,n){let r=new la,i=new U,a=new U,o=new dn,s=new ps,c=new ms,l={},u=n.maxTextureSize,d={0:1,1:0,2:2},f=new ls({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new U},radius:{value:4}},vertexShader:wd,fragmentShader:Td}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let m=new Zr;m.setAttribute(`position`,new Fr(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let h=new qi(m,f),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let _=this.type;this.render=function(t,n,s){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||t.length===0)return;this.type===2&&(B(`WebGLShadowMap: PCFSoftShadowMap has been removed. Using PCFShadowMap instead.`),this.type=1);let c=e.getRenderTarget(),l=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),f=e.state;f.setBlending(0),f.buffers.depth.getReversed()===!0?f.buffers.color.setClear(0,0,0,0):f.buffers.color.setClear(1,1,1,1),f.buffers.depth.setTest(!0),f.setScissorTest(!1);let p=_!==this.type;p&&n.traverse(function(e){e.material&&(Array.isArray(e.material)?e.material.forEach(e=>e.needsUpdate=!0):e.material.needsUpdate=!0)});for(let c=0,l=t.length;c<l;c++){let l=t[c],d=l.shadow;if(d===void 0){B(`WebGLShadowMap:`,l,`has no shadow.`);continue}if(d.autoUpdate===!1&&d.needsUpdate===!1)continue;i.copy(d.mapSize);let m=d.getFrameExtents();i.multiply(m),a.copy(d.mapSize),(i.x>u||i.y>u)&&(i.x>u&&(a.x=Math.floor(u/m.x),i.x=a.x*m.x,d.mapSize.x=a.x),i.y>u&&(a.y=Math.floor(u/m.y),i.y=a.y*m.y,d.mapSize.y=a.y));let h=e.state.buffers.depth.getReversed();if(d.camera._reversedDepth=h,d.map===null||p===!0){if(d.map!==null&&(d.map.depthTexture!==null&&(d.map.depthTexture.dispose(),d.map.depthTexture=null),d.map.dispose()),this.type===3){if(l.isPointLight){B(`WebGLShadowMap: VSM shadow maps are not supported for PointLights. Use PCF or BasicShadowMap instead.`);continue}d.map=new pn(i.x,i.y,{format:ke,type:ge,minFilter:se,magFilter:se,generateMipmaps:!1}),d.map.texture.name=l.name+`.shadowMap`,d.map.depthTexture=new xa(i.x,i.y,he),d.map.depthTexture.name=l.name+`.shadowMapDepth`,d.map.depthTexture.format=Te,d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ie,d.map.depthTexture.magFilter=ie}else l.isPointLight?(d.map=new Nc(i.x),d.map.depthTexture=new Sa(i.x,me)):(d.map=new pn(i.x,i.y),d.map.depthTexture=new xa(i.x,i.y,me)),d.map.depthTexture.name=l.name+`.shadowMap`,d.map.depthTexture.format=Te,this.type===1?(d.map.depthTexture.compareFunction=h?518:515,d.map.depthTexture.minFilter=se,d.map.depthTexture.magFilter=se):(d.map.depthTexture.compareFunction=null,d.map.depthTexture.minFilter=ie,d.map.depthTexture.magFilter=ie);d.camera.updateProjectionMatrix()}d.map.isWebGLCubeRenderTarget!==!0&&(d.map.width!==i.x||d.map.height!==i.y)&&d.map.setSize(i.x,i.y);let g=d.map.isWebGLCubeRenderTarget?6:d.getViewportCount();l.isPointLight!==!0&&d.updateMatrices(l,s);let _=d.camera.layers.mask&0xfffffffe?d.camera.layers:s.layers;for(let t=0;t<g;t++){let i=d.getCamera(t);if(l.isPointLight){let e=d.camera,n=d.matrix,r=l.distance||e.far;r!==e.far&&(e.far=r,e.updateProjectionMatrix()),kd.setFromMatrixPosition(l.matrixWorld),e.position.copy(kd),Ad.copy(e.position),Ad.add(Ed[t]),e.up.copy(Dd[t]),e.lookAt(Ad),e.updateMatrixWorld(),n.makeTranslation(-kd.x,-kd.y,-kd.z),Od.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),d._frustum.setFromProjectionMatrix(Od,e.coordinateSystem,e.reversedDepth)}if(d.map.isWebGLCubeRenderTarget)e.setRenderTarget(d.map,t),e.clear();else{t===0&&(e.setRenderTarget(d.map),e.clear());let n=d.getViewport(t);o.set(a.x*n.x,a.y*n.y,a.x*n.z,a.y*n.w),f.viewport(o)}r=d.getFrustum(t),b(n,s,i,l,_,this.type)}d.isPointLightShadow!==!0&&this.type===3&&v(d,s),d.needsUpdate=!1}_=this.type,g.needsUpdate=!1,e.setRenderTarget(c,l,d)};function v(n,r){let a=t.update(h);f.defines.VSM_SAMPLES!==n.blurSamples&&(f.defines.VSM_SAMPLES=n.blurSamples,p.defines.VSM_SAMPLES=n.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),n.mapPass===null?n.mapPass=new pn(i.x,i.y,{format:ke,type:ge}):(n.mapPass.width!==n.map.width||n.mapPass.height!==n.map.height)&&n.mapPass.setSize(n.map.width,n.map.height),f.uniforms.shadow_pass.value=n.map.depthTexture,f.uniforms.resolution.value.set(n.map.width,n.map.height),f.uniforms.radius.value=n.radius,e.setRenderTarget(n.mapPass),e.clear(),e.renderBufferDirect(r,null,a,f,h,null),p.uniforms.shadow_pass.value=n.mapPass.texture,p.uniforms.resolution.value.set(n.map.width,n.map.height),p.uniforms.radius.value=n.radius,e.setRenderTarget(n.map),e.clear(),e.renderBufferDirect(r,null,a,p,h,null)}function y(t,n,r,i){let a=null,o=r.isPointLight===!0?t.customDistanceMaterial:t.customDepthMaterial;if(o!==void 0)a=o;else if(a=r.isPointLight===!0?c:s,e.localClippingEnabled&&n.clipShadows===!0&&Array.isArray(n.clippingPlanes)&&n.clippingPlanes.length!==0||n.displacementMap&&n.displacementScale!==0||n.alphaMap&&n.alphaTest>0||n.map&&n.alphaTest>0||n.alphaToCoverage===!0){let e=a.uuid,t=n.uuid,r=l[e];r===void 0&&(r={},l[e]=r);let i=r[t];i===void 0&&(i=a.clone(),r[t]=i,n.addEventListener(`dispose`,x)),a=i}if(a.visible=n.visible,a.wireframe=n.wireframe,i===3?a.side=n.shadowSide===null?n.side:n.shadowSide:a.side=n.shadowSide===null?d[n.side]:n.shadowSide,a.alphaMap=n.alphaMap,a.alphaTest=n.alphaToCoverage===!0?.5:n.alphaTest,a.map=n.map,a.clipShadows=n.clipShadows,a.clippingPlanes=n.clippingPlanes,a.clipIntersection=n.clipIntersection,a.displacementMap=n.displacementMap,a.displacementScale=n.displacementScale,a.displacementBias=n.displacementBias,a.wireframeLinewidth=n.wireframeLinewidth,a.linewidth=n.linewidth,r.isPointLight===!0&&a.isMeshDistanceMaterial===!0){let t=e.properties.get(a);t.light=r}return a}function b(n,i,a,o,s,c){if(n.visible===!1)return;if(n.layers.test(s)&&(n.isMesh||n.isLine||n.isPoints)&&(n.castShadow||n.receiveShadow&&c===3)&&(!n.frustumCulled||n.intersectsFrustum(r))){n.modelViewMatrix.multiplyMatrices(a.matrixWorldInverse,n.matrixWorld);let r=t.update(n),s=n.material;if(Array.isArray(s)){let t=r.groups;for(let l=0,u=t.length;l<u;l++){let u=t[l],d=s[u.materialIndex];if(d&&d.visible){let t=y(n,d,o,c);n.onBeforeShadow(e,n,i,a,r,t,u),e.renderBufferDirect(a,null,r,t,n,u),n.onAfterShadow(e,n,i,a,r,t,u)}}}else if(s.visible){let t=y(n,s,o,c);n.onBeforeShadow(e,n,i,a,r,t,null),e.renderBufferDirect(a,null,r,t,n,null),n.onAfterShadow(e,n,i,a,r,t,null)}}let l=n.children;for(let e=0,t=l.length;e<t;e++)b(l[e],i,a,o,s,c)}function x(e){e.target.removeEventListener(`dispose`,x);for(let t in l){let n=l[t],r=e.target.uuid;r in n&&(n[r].dispose(),delete n[r])}}}function Md(e,t){function n(){let t=!1,n=new dn,r=null,i=new dn(0,0,0,0);return{setMask:function(n){r!==n&&!t&&(e.colorMask(n,n,n,n),r=n)},setLocked:function(e){t=e},setClear:function(t,r,a,o,s){s===!0&&(t*=o,r*=o,a*=o),n.set(t,r,a,o),i.equals(n)===!1&&(e.clearColor(t,r,a,o),i.copy(n))},reset:function(){t=!1,r=null,i.set(-1,0,0,0)}}}function r(){let n=!1,r=!1,i=null,a=null,o=null;return{setReversed:function(e){if(r!==e){let n=t.get(`EXT_clip_control`);e?n.clipControlEXT(n.LOWER_LEFT_EXT,n.ZERO_TO_ONE_EXT):n.clipControlEXT(n.LOWER_LEFT_EXT,n.NEGATIVE_ONE_TO_ONE_EXT),r=e;let i=o;o=null,this.setClear(i)}},getReversed:function(){return r},setTest:function(t){t?le(e.DEPTH_TEST):F(e.DEPTH_TEST)},setMask:function(t){i!==t&&!n&&(e.depthMask(t),i=t)},setFunc:function(t){if(r&&(t=Ft[t]),a!==t){switch(t){case 0:e.depthFunc(e.NEVER);break;case 1:e.depthFunc(e.ALWAYS);break;case 2:e.depthFunc(e.LESS);break;case 3:e.depthFunc(e.LEQUAL);break;case 4:e.depthFunc(e.EQUAL);break;case 5:e.depthFunc(e.GEQUAL);break;case 6:e.depthFunc(e.GREATER);break;case 7:e.depthFunc(e.NOTEQUAL);break;default:e.depthFunc(e.LEQUAL)}a=t}},setLocked:function(e){n=e},setClear:function(t){o!==t&&(o=t,r&&(t=1-t),e.clearDepth(t))},reset:function(){n=!1,i=null,a=null,o=null,r=!1}}}function i(){let t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null;return{setTest:function(n){t||(n?le(e.STENCIL_TEST):F(e.STENCIL_TEST))},setMask:function(r){n!==r&&!t&&(e.stencilMask(r),n=r)},setFunc:function(t,n,o){(r!==t||i!==n||a!==o)&&(e.stencilFunc(t,n,o),r=t,i=n,a=o)},setOp:function(t,n,r){(o!==t||s!==n||c!==r)&&(e.stencilOp(t,n,r),o=t,s=n,c=r)},setLocked:function(e){t=e},setClear:function(t){l!==t&&(e.clearStencil(t),l=t)},reset:function(){t=!1,n=null,r=null,i=null,a=null,o=null,s=null,c=null,l=null}}}let a=new n,o=new r,s=new i,c={},l=new WeakMap,u={},d={},f={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ee=e.getParameter(e.MAX_COMBINED_TEXTURE_IMAGE_UNITS),M=!1,te=0,N=e.getParameter(e.VERSION);N.indexOf(`WebGL`)===-1?N.indexOf(`OpenGL ES`)!==-1&&(te=parseFloat(/^OpenGL ES (\d)/.exec(N)[1]),M=te>=2):(te=parseFloat(/^WebGL (\d)/.exec(N)[1]),M=te>=1);let P=null,ne={},re=e.getParameter(e.SCISSOR_BOX),ie=e.getParameter(e.VIEWPORT),ae=new dn().fromArray(re),oe=new dn().fromArray(ie);function se(t,n,r,i){let a=new Uint8Array(4),o=e.createTexture();e.bindTexture(t,o),e.texParameteri(t,e.TEXTURE_MIN_FILTER,e.NEAREST),e.texParameteri(t,e.TEXTURE_MAG_FILTER,e.NEAREST);for(let o=0;o<r;o++)t===e.TEXTURE_3D||t===e.TEXTURE_2D_ARRAY?e.texImage3D(n,0,e.RGBA,1,1,i,0,e.RGBA,e.UNSIGNED_BYTE,a):e.texImage2D(n+o,0,e.RGBA,1,1,0,e.RGBA,e.UNSIGNED_BYTE,a);return o}let ce={};ce[e.TEXTURE_2D]=se(e.TEXTURE_2D,e.TEXTURE_2D,1),ce[e.TEXTURE_CUBE_MAP]=se(e.TEXTURE_CUBE_MAP,e.TEXTURE_CUBE_MAP_POSITIVE_X,6),ce[e.TEXTURE_2D_ARRAY]=se(e.TEXTURE_2D_ARRAY,e.TEXTURE_2D_ARRAY,1,1),ce[e.TEXTURE_3D]=se(e.TEXTURE_3D,e.TEXTURE_3D,1,1),a.setClear(0,0,0,1),o.setClear(1),s.setClear(0),le(e.DEPTH_TEST),o.setFunc(3),ve(!1),ye(1),le(e.CULL_FACE),ge(0);function le(t){u[t]!==!0&&(e.enable(t),u[t]=!0)}function F(t){u[t]!==!1&&(e.disable(t),u[t]=!1)}function ue(t,n){return t===e.FRAMEBUFFER?f[e.DRAW_FRAMEBUFFER]===n&&f[e.READ_FRAMEBUFFER]===n?!1:(e.bindFramebuffer(e.FRAMEBUFFER,n),f[e.DRAW_FRAMEBUFFER]=n,f[e.READ_FRAMEBUFFER]=n,!0):f[t]!==n&&(e.bindFramebuffer(t,n),f[t]=n,!0)}function de(t){return t===e.FRAMEBUFFER&&(t=e.DRAW_FRAMEBUFFER),f[t]||null}function fe(t,n){let r=m,i=!1;if(t){r=p.get(n),r===void 0&&(r=[],p.set(n,r));let a=t.textures;if(r.length!==a.length||r[0]!==e.COLOR_ATTACHMENT0){for(let t=0,n=a.length;t<n;t++)r[t]=e.COLOR_ATTACHMENT0+t;r.length=a.length,i=!0}}else r[0]!==e.BACK&&(r[0]=e.BACK,i=!0);i&&e.drawBuffers(r)}function pe(t){return h!==t&&(e.useProgram(t),h=t,!0)}let me={100:e.FUNC_ADD,101:e.FUNC_SUBTRACT,102:e.FUNC_REVERSE_SUBTRACT};me[103]=e.MIN,me[104]=e.MAX;let he={200:e.ZERO,201:e.ONE,202:e.SRC_COLOR,204:e.SRC_ALPHA,210:e.SRC_ALPHA_SATURATE,208:e.DST_COLOR,206:e.DST_ALPHA,203:e.ONE_MINUS_SRC_COLOR,205:e.ONE_MINUS_SRC_ALPHA,209:e.ONE_MINUS_DST_COLOR,207:e.ONE_MINUS_DST_ALPHA,211:e.CONSTANT_COLOR,212:e.ONE_MINUS_CONSTANT_COLOR,213:e.CONSTANT_ALPHA,214:e.ONE_MINUS_CONSTANT_ALPHA};function ge(t,n,r,i,a,o,s,c,l,u){if(t===0)g===!0&&(F(e.BLEND),g=!1);else if(g===!1&&(le(e.BLEND),g=!0),t!==5){if(t!==_||u!==E){if((v!==100||x!==100)&&(e.blendEquation(e.FUNC_ADD),v=100,x=100),u)switch(t){case 1:e.blendFuncSeparate(e.ONE,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFunc(e.ONE,e.ONE);break;case 3:e.blendFuncSeparate(e.ZERO,e.ONE_MINUS_SRC_COLOR,e.ZERO,e.ONE);break;case 4:e.blendFuncSeparate(e.DST_COLOR,e.ONE_MINUS_SRC_ALPHA,e.ZERO,e.ONE);break;default:V(`WebGLState: Invalid blending: `,t)}else switch(t){case 1:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE_MINUS_SRC_ALPHA,e.ONE,e.ONE_MINUS_SRC_ALPHA);break;case 2:e.blendFuncSeparate(e.SRC_ALPHA,e.ONE,e.ONE,e.ONE);break;case 3:V(`WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true`);break;case 4:V(`WebGLState: MultiplyBlending requires material.premultipliedAlpha = true`);break;default:V(`WebGLState: Invalid blending: `,t)}y=null,b=null,S=null,C=null,w.set(0,0,0),T=0,_=t,E=u}}else a||=n,o||=r,s||=i,(n!==v||a!==x)&&(e.blendEquationSeparate(me[n],me[a]),v=n,x=a),(r!==y||i!==b||o!==S||s!==C)&&(e.blendFuncSeparate(he[r],he[i],he[o],he[s]),y=r,b=i,S=o,C=s),(c.equals(w)===!1||l!==T)&&(e.blendColor(c.r,c.g,c.b,l),w.copy(c),T=l),_=t,E=!1}function _e(t,n){t.side===2?F(e.CULL_FACE):le(e.CULL_FACE);let r=t.side===1;n&&(r=!r),ve(r),t.blending===1&&t.transparent===!1?ge(0):ge(t.blending,t.blendEquation,t.blendSrc,t.blendDst,t.blendEquationAlpha,t.blendSrcAlpha,t.blendDstAlpha,t.blendColor,t.blendAlpha,t.premultipliedAlpha),o.setFunc(t.depthFunc),o.setTest(t.depthTest),o.setMask(t.depthWrite),a.setMask(t.colorWrite);let i=t.stencilWrite;s.setTest(i),i&&(s.setMask(t.stencilWriteMask),s.setFunc(t.stencilFunc,t.stencilRef,t.stencilFuncMask),s.setOp(t.stencilFail,t.stencilZFail,t.stencilZPass)),xe(t.polygonOffset,t.polygonOffsetFactor,t.polygonOffsetUnits),t.alphaToCoverage===!0?le(e.SAMPLE_ALPHA_TO_COVERAGE):F(e.SAMPLE_ALPHA_TO_COVERAGE)}function ve(t){D!==t&&(t?e.frontFace(e.CW):e.frontFace(e.CCW),D=t)}function ye(t){t===0?F(e.CULL_FACE):(le(e.CULL_FACE),t!==O&&(t===1?e.cullFace(e.BACK):t===2?e.cullFace(e.FRONT):e.cullFace(e.FRONT_AND_BACK))),O=t}function be(t){t!==k&&(M&&e.lineWidth(t),k=t)}function xe(t,n,r){t?(le(e.POLYGON_OFFSET_FILL),(A!==n||j!==r)&&(A=n,j=r,o.getReversed()&&(n=-n,r=-r),e.polygonOffset(n,r))):F(e.POLYGON_OFFSET_FILL)}function Se(t){t?le(e.SCISSOR_TEST):F(e.SCISSOR_TEST)}function Ce(t){t===void 0&&(t=e.TEXTURE0+ee-1),P!==t&&(e.activeTexture(t),P=t)}function we(t,n,r){r===void 0&&(r=P===null?e.TEXTURE0+ee-1:P);let i=ne[r];i===void 0&&(i={type:void 0,texture:void 0},ne[r]=i),(i.type!==t||i.texture!==n)&&(P!==r&&(e.activeTexture(r),P=r),e.bindTexture(t,n||ce[t]),i.type=t,i.texture=n)}function Te(){let t=ne[P];t!==void 0&&t.type!==void 0&&(e.bindTexture(t.type,null),t.type=void 0,t.texture=void 0)}function Ee(){try{e.compressedTexImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function De(){try{e.compressedTexImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Oe(){try{e.texSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function ke(){try{e.texSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ae(){try{e.compressedTexSubImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function je(){try{e.compressedTexSubImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Me(){try{e.texStorage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Ne(){try{e.texStorage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function I(){try{e.texImage2D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Pe(){try{e.texImage3D(...arguments)}catch(e){V(`WebGLState:`,e)}}function Fe(t){return d[t]===void 0?e.getParameter(t):d[t]}function Ie(t,n){d[t]!==n&&(e.pixelStorei(t,n),d[t]=n)}function L(t){ae.equals(t)===!1&&(e.scissor(t.x,t.y,t.z,t.w),ae.copy(t))}function Le(t){oe.equals(t)===!1&&(e.viewport(t.x,t.y,t.z,t.w),oe.copy(t))}function R(t,n){let r=l.get(n);r===void 0&&(r=new WeakMap,l.set(n,r));let i=r.get(t);i===void 0&&(i=e.getUniformBlockIndex(n,t.name),e.uniformBlockBinding(n,i,i),r.set(t,i))}function z(t,n,r){let i=l.get(n).get(t);c[i]!==r&&(e.bindBufferBase(e.UNIFORM_BUFFER,i,r),c[i]=r)}function Re(){e.disable(e.BLEND),e.disable(e.CULL_FACE),e.disable(e.DEPTH_TEST),e.disable(e.POLYGON_OFFSET_FILL),e.disable(e.SCISSOR_TEST),e.disable(e.STENCIL_TEST),e.disable(e.SAMPLE_ALPHA_TO_COVERAGE),e.blendEquation(e.FUNC_ADD),e.blendFunc(e.ONE,e.ZERO),e.blendFuncSeparate(e.ONE,e.ZERO,e.ONE,e.ZERO),e.blendColor(0,0,0,0),e.colorMask(!0,!0,!0,!0),e.clearColor(0,0,0,0),e.depthMask(!0),e.depthFunc(e.LESS),o.setReversed(!1),e.clearDepth(1),e.stencilMask(0xffffffff),e.stencilFunc(e.ALWAYS,0,0xffffffff),e.stencilOp(e.KEEP,e.KEEP,e.KEEP),e.clearStencil(0),e.cullFace(e.BACK),e.frontFace(e.CCW),e.polygonOffset(0,0),e.activeTexture(e.TEXTURE0),e.bindFramebuffer(e.FRAMEBUFFER,null),e.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),e.bindFramebuffer(e.READ_FRAMEBUFFER,null),e.useProgram(null),e.lineWidth(1),e.scissor(0,0,e.canvas.width,e.canvas.height),e.viewport(0,0,e.canvas.width,e.canvas.height),e.pixelStorei(e.PACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_ALIGNMENT,4),e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,!1),e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,!1),e.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,e.BROWSER_DEFAULT_WEBGL),e.pixelStorei(e.PACK_ROW_LENGTH,0),e.pixelStorei(e.PACK_SKIP_PIXELS,0),e.pixelStorei(e.PACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_ROW_LENGTH,0),e.pixelStorei(e.UNPACK_IMAGE_HEIGHT,0),e.pixelStorei(e.UNPACK_SKIP_PIXELS,0),e.pixelStorei(e.UNPACK_SKIP_ROWS,0),e.pixelStorei(e.UNPACK_SKIP_IMAGES,0),u={},d={},P=null,ne={},f={},c={},p=new WeakMap,m=[],h=null,g=!1,_=null,v=null,y=null,b=null,x=null,S=null,C=null,w=new q(0,0,0),T=0,E=!1,D=null,O=null,k=null,A=null,j=null,ae.set(0,0,e.canvas.width,e.canvas.height),oe.set(0,0,e.canvas.width,e.canvas.height),a.reset(),o.reset(),s.reset()}return{buffers:{color:a,depth:o,stencil:s},enable:le,disable:F,bindFramebuffer:ue,getBoundFramebuffer:de,drawBuffers:fe,useProgram:pe,setBlending:ge,setMaterial:_e,setFlipSided:ve,setCullFace:ye,setLineWidth:be,setPolygonOffset:xe,setScissorTest:Se,activeTexture:Ce,bindTexture:we,unbindTexture:Te,compressedTexImage2D:Ee,compressedTexImage3D:De,texImage2D:I,texImage3D:Pe,pixelStorei:Ie,getParameter:Fe,updateUBOMapping:R,uniformBlockBinding:z,texStorage2D:Me,texStorage3D:Ne,texSubImage2D:Oe,texSubImage3D:ke,compressedTexSubImage2D:Ae,compressedTexSubImage3D:je,scissor:L,viewport:Le,reset:Re}}function Nd(e,t,n,r,i,a,o){let s=t.has(`WEBGL_multisampled_render_to_texture`)?t.get(`WEBGL_multisampled_render_to_texture`):null,c=typeof navigator>`u`?!1:/OculusBrowser/g.test(navigator.userAgent),l=new U,u=new WeakMap,d=new Set,f,p=new WeakMap,m=new Set,h=new FinalizationRegistry(e=>m.delete(e)),g=!1;try{g=typeof OffscreenCanvas<`u`&&new OffscreenCanvas(1,1).getContext(`2d`)!==null}catch{}function _(e,t){return g?new OffscreenCanvas(e,t):Ot(`canvas`)}function v(e,t,n){let r=1,i=Ae(e);if((i.width>n||i.height>n)&&(r=n/Math.max(i.width,i.height)),r<1){if(typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<`u`&&e instanceof HTMLCanvasElement||typeof ImageBitmap<`u`&&e instanceof ImageBitmap||typeof VideoFrame<`u`&&e instanceof VideoFrame){let n=Math.floor(r*i.width),a=Math.floor(r*i.height);f===void 0&&(f=_(n,a));let o=t?_(n,a):f;return o.width=n,o.height=a,o.getContext(`2d`).drawImage(e,0,0,n,a),B(`WebGLRenderer: Texture has been resized from (`+i.width+`x`+i.height+`) to (`+n+`x`+a+`).`),o}return`data`in e&&B(`WebGLRenderer: Image in DataTexture is too big (`+i.width+`x`+i.height+`).`),e}return e}function y(e){return e.type===1015&&(t.has(`OES_texture_float_linear`)===!1||t.has(`EXT_color_buffer_float`)===!1)?!1:e.generateMipmaps}function b(t){e.generateMipmap(t)}function x(t){return t.isWebGLCubeRenderTarget?e.TEXTURE_CUBE_MAP:t.isWebGL3DRenderTarget?e.TEXTURE_3D:t.isWebGLArrayRenderTarget||t.isCompressedArrayTexture?e.TEXTURE_2D_ARRAY:e.TEXTURE_2D}function S(n,r,i,a,o,s=!1){if(n!==null){if(e[n]!==void 0)return e[n];B(`WebGLRenderer: Attempt to use non-existing WebGL internal format '`+n+`'`)}let c;a&&(c=t.get(`EXT_texture_norm16`),c||B(`WebGLRenderer: Unable to use normalized textures without EXT_texture_norm16 extension`));let l=r;if(r===e.RED&&(i===e.FLOAT&&(l=e.R32F),i===e.HALF_FLOAT&&(l=e.R16F),i===e.UNSIGNED_BYTE&&(l=e.R8),i===e.UNSIGNED_SHORT&&c&&(l=c.R16_EXT),i===e.SHORT&&c&&(l=c.R16_SNORM_EXT)),r===e.RED_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.R8UI),i===e.UNSIGNED_SHORT&&(l=e.R16UI),i===e.UNSIGNED_INT&&(l=e.R32UI),i===e.BYTE&&(l=e.R8I),i===e.SHORT&&(l=e.R16I),i===e.INT&&(l=e.R32I)),r===e.RG&&(i===e.FLOAT&&(l=e.RG32F),i===e.HALF_FLOAT&&(l=e.RG16F),i===e.UNSIGNED_BYTE&&(l=e.RG8),i===e.UNSIGNED_SHORT&&c&&(l=c.RG16_EXT),i===e.SHORT&&c&&(l=c.RG16_SNORM_EXT)),r===e.RG_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RG8UI),i===e.UNSIGNED_SHORT&&(l=e.RG16UI),i===e.UNSIGNED_INT&&(l=e.RG32UI),i===e.BYTE&&(l=e.RG8I),i===e.SHORT&&(l=e.RG16I),i===e.INT&&(l=e.RG32I)),r===e.RGB_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGB8UI),i===e.UNSIGNED_SHORT&&(l=e.RGB16UI),i===e.UNSIGNED_INT&&(l=e.RGB32UI),i===e.BYTE&&(l=e.RGB8I),i===e.SHORT&&(l=e.RGB16I),i===e.INT&&(l=e.RGB32I)),r===e.RGBA_INTEGER&&(i===e.UNSIGNED_BYTE&&(l=e.RGBA8UI),i===e.UNSIGNED_SHORT&&(l=e.RGBA16UI),i===e.UNSIGNED_INT&&(l=e.RGBA32UI),i===e.BYTE&&(l=e.RGBA8I),i===e.SHORT&&(l=e.RGBA16I),i===e.INT&&(l=e.RGBA32I)),r===e.RGB&&(i===e.UNSIGNED_SHORT&&c&&(l=c.RGB16_EXT),i===e.SHORT&&c&&(l=c.RGB16_SNORM_EXT),i===e.UNSIGNED_INT_5_9_9_9_REV&&(l=e.RGB9_E5),i===e.UNSIGNED_INT_10F_11F_11F_REV&&(l=e.R11F_G11F_B10F)),r===e.RGBA){let t=s?bt:K.getTransfer(o);i===e.FLOAT&&(l=e.RGBA32F),i===e.HALF_FLOAT&&(l=e.RGBA16F),i===e.UNSIGNED_BYTE&&(l=t===`srgb`?e.SRGB8_ALPHA8:e.RGBA8),i===e.UNSIGNED_SHORT&&c&&(l=c.RGBA16_EXT),i===e.SHORT&&c&&(l=c.RGBA16_SNORM_EXT),i===e.UNSIGNED_SHORT_4_4_4_4&&(l=e.RGBA4),i===e.UNSIGNED_SHORT_5_5_5_1&&(l=e.RGB5_A1)}return(l===e.R16F||l===e.R32F||l===e.RG16F||l===e.RG32F||l===e.RGBA16F||l===e.RGBA32F)&&t.get(`EXT_color_buffer_float`),l}function C(t,n){let r;return t?n===null||n===1014||n===1020?r=e.DEPTH24_STENCIL8:n===1015?r=e.DEPTH32F_STENCIL8:n===1012&&(r=e.DEPTH24_STENCIL8,B(`DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.`)):n===null||n===1014||n===1020?r=e.DEPTH_COMPONENT24:n===1015?r=e.DEPTH_COMPONENT32F:n===1012&&(r=e.DEPTH_COMPONENT16),r}function w(e,t){return y(e)===!0||e.isFramebufferTexture&&e.minFilter!==1003&&e.minFilter!==1006?Math.log2(Math.max(t.width,t.height))+1:e.mipmaps.length>0?e.mipmaps.length:e.isCompressedTexture&&Array.isArray(e.image)?t.mipmaps.length:1}function T(e){let t=new WeakRef(e);r.get(e).__ref=t,m.add(t),h.register(e,t,t)}function E(e){let t=r.get(e).__ref;t!==void 0&&(m.delete(t),h.unregister(t))}function D(e){k(e.target)}function O(e){A(e.target)}function k(e){e.removeEventListener(`dispose`,D),E(e),j(e),e.isVideoTexture&&u.delete(e),e.isHTMLTexture&&d.delete(e)}function A(e){e.removeEventListener(`dispose`,O),E(e),M(e)}function j(e){let t=r.get(e);if(t.__webglInit===void 0)return;let n=e.source,i=p.get(n);if(i){let r=i[t.__cacheKey];r.usedTimes--,r.usedTimes===0&&ee(e),Object.keys(i).length===0&&p.delete(n)}r.remove(e)}function ee(t){let n=r.get(t);e.deleteTexture(n.__webglTexture);let i=t.source,a=p.get(i);delete a[n.__cacheKey],o.memory.textures--}function M(t){let n=r.get(t);n.__depthDisposeCallback&&n.__depthDisposeCallback();let i=t.depthTexture;if(i&&i.renderTarget===t&&k(i),t.isWebGLCubeRenderTarget)for(let t=0;t<6;t++){if(Array.isArray(n.__webglFramebuffer[t]))for(let r=0;r<n.__webglFramebuffer[t].length;r++)e.deleteFramebuffer(n.__webglFramebuffer[t][r]);else e.deleteFramebuffer(n.__webglFramebuffer[t]);n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer[t])}else{if(Array.isArray(n.__webglFramebuffer))for(let t=0;t<n.__webglFramebuffer.length;t++)e.deleteFramebuffer(n.__webglFramebuffer[t]);else e.deleteFramebuffer(n.__webglFramebuffer);if(n.__webglDepthbuffer&&e.deleteRenderbuffer(n.__webglDepthbuffer),n.__webglMultisampledFramebuffer&&e.deleteFramebuffer(n.__webglMultisampledFramebuffer),n.__webglColorRenderbuffer)for(let t=0;t<n.__webglColorRenderbuffer.length;t++)n.__webglColorRenderbuffer[t]&&e.deleteRenderbuffer(n.__webglColorRenderbuffer[t]);n.__webglDepthRenderbuffer&&e.deleteRenderbuffer(n.__webglDepthRenderbuffer)}let a=t.textures;for(let t=0,n=a.length;t<n;t++){let n=r.get(a[t]);n.__webglTexture&&(e.deleteTexture(n.__webglTexture),o.memory.textures--),r.remove(a[t])}r.remove(t)}let te=0;function N(e){let t=[];return t.push(e.wrapS),t.push(e.wrapT),t.push(e.wrapR||0),t.push(e.magFilter),t.push(e.minFilter),t.push(e.anisotropy),t.push(e.internalFormat),t.push(e.format),t.push(e.type),t.push(e.generateMipmaps),t.push(e.mipmapsAutoUpdate),t.push(e.premultiplyAlpha),t.push(e.flipY),t.push(e.unpackAlignment),t.push(e.colorSpace),t.join()}function F(t,i){let a=r.get(t);if(t.isVideoTexture&&Oe(t),t.isRenderTargetTexture===!1&&t.isExternalTexture!==!0&&t.version>0&&a.__version!==t.version){let e=t.image;if(e===null)B(`WebGLRenderer: Texture marked for update but no image data found.`);else if(e.complete===!1)B(`WebGLRenderer: Texture marked for update but image is incomplete`);else{ve(a,t,i);return}}else t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null);n.bindTexture(e.TEXTURE_2D,a.__webglTexture,e.TEXTURE0+i)}function ue(t,i){let a=r.get(t);t.version>0&&a.__version!==t.version?ye(a,t,i):n.bindTexture(e.TEXTURE_CUBE_MAP,a.__webglTexture,e.TEXTURE0+i)}let de={[P]:e.REPEAT,[ne]:e.CLAMP_TO_EDGE,[re]:e.MIRRORED_REPEAT},fe={[ie]:e.NEAREST,[ae]:e.NEAREST_MIPMAP_NEAREST,[oe]:e.NEAREST_MIPMAP_LINEAR,[se]:e.LINEAR,[ce]:e.LINEAR_MIPMAP_NEAREST,[le]:e.LINEAR_MIPMAP_LINEAR},pe={512:e.NEVER,519:e.ALWAYS,513:e.LESS,515:e.LEQUAL,514:e.EQUAL,518:e.GEQUAL,516:e.GREATER,517:e.NOTEQUAL};function me(n,a){let o=a.magFilter,s=a.minFilter;if(a.type===1015&&a.format!==1026&&a.format!==1027&&t.has(`OES_texture_float_linear`)===!1&&((o!==1003||s!==1003&&s!==1004)&&Nt(`WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device. Falling back to nearest filtering.`),o=ie,s=s!==1003&&s!==1006&&a.mipmaps.length>0?ae:ie),e.texParameteri(n,e.TEXTURE_WRAP_S,de[a.wrapS]),e.texParameteri(n,e.TEXTURE_WRAP_T,de[a.wrapT]),(n===e.TEXTURE_3D||n===e.TEXTURE_2D_ARRAY)&&e.texParameteri(n,e.TEXTURE_WRAP_R,de[a.wrapR]),e.texParameteri(n,e.TEXTURE_MAG_FILTER,fe[o]),e.texParameteri(n,e.TEXTURE_MIN_FILTER,fe[s]),a.compareFunction&&(e.texParameteri(n,e.TEXTURE_COMPARE_MODE,e.COMPARE_REF_TO_TEXTURE),e.texParameteri(n,e.TEXTURE_COMPARE_FUNC,pe[a.compareFunction])),t.has(`EXT_texture_filter_anisotropic`)===!0){if(a.magFilter===1003||a.minFilter!==1005&&a.minFilter!==1008||a.type===1015&&t.has(`OES_texture_float_linear`)===!1)return;if(a.anisotropy>1||r.get(a).__currentAnisotropy){let o=t.get(`EXT_texture_filter_anisotropic`);e.texParameterf(n,o.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(a.anisotropy,i.getMaxAnisotropy())),r.get(a).__currentAnisotropy=a.anisotropy}}}function he(t,n){let r=!1;t.__webglInit===void 0&&(t.__webglInit=!0,n.addEventListener(`dispose`,D),T(n));let i=n.source,a=p.get(i);a===void 0&&(a={},p.set(i,a));let s=N(n);if(s!==t.__cacheKey){a[s]===void 0&&(a[s]={texture:e.createTexture(),usedTimes:0},o.memory.textures++,r=!0),a[s].usedTimes++;let i=a[t.__cacheKey];i!==void 0&&(a[t.__cacheKey].usedTimes--,i.usedTimes===0&&ee(n)),t.__cacheKey=s,t.__webglTexture=a[s].texture}return r}function ge(e,t,n){return Math.floor(Math.floor(e/n)/t)}function _e(t,r,i,a){let o=t.updateRanges;if(o.length===0)n.texSubImage2D(e.TEXTURE_2D,0,0,0,r.width,r.height,i,a,r.data);else{o.sort((e,t)=>e.start-t.start);let s=0;for(let e=1;e<o.length;e++){let t=o[s],n=o[e],i=t.start+t.count,a=ge(n.start,r.width,4),c=ge(t.start,r.width,4);n.start<=i+1&&a===c&&ge(n.start+n.count-1,r.width,4)===a?t.count=Math.max(t.count,n.start+n.count-t.start):(++s,o[s]=n)}o.length=s+1;let c=n.getParameter(e.UNPACK_ROW_LENGTH),l=n.getParameter(e.UNPACK_SKIP_PIXELS),u=n.getParameter(e.UNPACK_SKIP_ROWS);n.pixelStorei(e.UNPACK_ROW_LENGTH,r.width);for(let t=0,s=o.length;t<s;t++){let s=o[t],c=Math.floor(s.start/4),l=Math.ceil(s.count/4),u=c%r.width,d=Math.floor(c/r.width),f=l;n.pixelStorei(e.UNPACK_SKIP_PIXELS,u),n.pixelStorei(e.UNPACK_SKIP_ROWS,d),n.texSubImage2D(e.TEXTURE_2D,0,u,d,f,1,i,a,r.data)}t.clearUpdateRanges(),n.pixelStorei(e.UNPACK_ROW_LENGTH,c),n.pixelStorei(e.UNPACK_SKIP_PIXELS,l),n.pixelStorei(e.UNPACK_SKIP_ROWS,u)}}function ve(t,o,s){let c=e.TEXTURE_2D;(o.isDataArrayTexture||o.isCompressedArrayTexture)&&(c=e.TEXTURE_2D_ARRAY),o.isData3DTexture&&(c=e.TEXTURE_3D);let l=he(t,o),u=o.source;n.bindTexture(c,t.__webglTexture,e.TEXTURE0+s);let f=r.get(u);if(u.version!==f.__version||l===!0){if(n.activeTexture(e.TEXTURE0+s),!(typeof ImageBitmap<`u`&&o.image instanceof ImageBitmap)){let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),i=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,i)}n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment);let r=v(o.image,!1,i.maxTextureSize);r=ke(o,r);let p=a.convert(o.format,o.colorSpace),m=a.convert(o.type),h=S(o.internalFormat,p,m,o.normalized,o.colorSpace,o.isVideoTexture);me(c,o);let g,_=o.mipmaps,x=o.isVideoTexture!==!0,T=f.__version===void 0||l===!0,E=u.dataReady,D=w(o,r);if(o.isDepthTexture)h=C(o.format===Ee,o.type),T&&(x?n.texStorage2D(e.TEXTURE_2D,1,h,r.width,r.height):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,null));else if(o.isDataTexture){if(_.length>0){x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data);o.generateMipmaps=!1}else x?(T&&n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height),E&&_e(o,r,p,m)):n.texImage2D(e.TEXTURE_2D,0,h,r.width,r.height,0,p,m,r.data)}else if(o.isCompressedTexture){if(o.isCompressedArrayTexture){x&&T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,_[0].width,_[0].height,r.depth);for(let t=0,i=_.length;t<i;t++)if(g=_[t],o.format!==1023){if(p!==null){if(x){if(E){if(o.layerUpdates.size>0){let r=kc(g.width,g.height,o.format,o.type);for(let i of o.layerUpdates){let a=g.data.subarray(i*r/g.data.BYTES_PER_ELEMENT,(i+1)*r/g.data.BYTES_PER_ELEMENT);n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,i,g.width,g.height,1,p,a)}}else n.compressedTexSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,g.data)}}else n.compressedTexImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,g.data,0,0)}else B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`)}else x?E&&n.texSubImage3D(e.TEXTURE_2D_ARRAY,t,0,0,0,g.width,g.height,r.depth,p,m,g.data):n.texImage3D(e.TEXTURE_2D_ARRAY,t,h,g.width,g.height,r.depth,0,p,m,g.data);o.layerUpdates.size>0&&o.clearLayerUpdates()}else{x&&T&&n.texStorage2D(e.TEXTURE_2D,D,h,_[0].width,_[0].height);for(let t=0,r=_.length;t<r;t++)g=_[t],o.format===1023?x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,m,g.data):n.texImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,p,m,g.data):p===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()`):x?E&&n.compressedTexSubImage2D(e.TEXTURE_2D,t,0,0,g.width,g.height,p,g.data):n.compressedTexImage2D(e.TEXTURE_2D,t,h,g.width,g.height,0,g.data)}}else if(o.isDataArrayTexture){if(x){if(T&&n.texStorage3D(e.TEXTURE_2D_ARRAY,D,h,r.width,r.height,r.depth),E){if(o.layerUpdates.size>0){let t=kc(r.width,r.height,o.format,o.type);for(let i of o.layerUpdates){let a=r.data.subarray(i*t/r.data.BYTES_PER_ELEMENT,(i+1)*t/r.data.BYTES_PER_ELEMENT);n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,i,r.width,r.height,1,p,m,a)}o.clearLayerUpdates()}else n.texSubImage3D(e.TEXTURE_2D_ARRAY,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)}}else n.texImage3D(e.TEXTURE_2D_ARRAY,0,h,r.width,r.height,r.depth,0,p,m,r.data)}else if(o.isData3DTexture)x?(T&&n.texStorage3D(e.TEXTURE_3D,D,h,r.width,r.height,r.depth),E&&n.texSubImage3D(e.TEXTURE_3D,0,0,0,0,r.width,r.height,r.depth,p,m,r.data)):n.texImage3D(e.TEXTURE_3D,0,h,r.width,r.height,r.depth,0,p,m,r.data);else if(o.isFramebufferTexture){if(T){if(x)n.texStorage2D(e.TEXTURE_2D,D,h,r.width,r.height);else{let t=r.width,i=r.height;for(let r=0;r<D;r++)n.texImage2D(e.TEXTURE_2D,r,h,t,i,0,p,m,null),t>>=1,i>>=1}}}else if(o.isHTMLTexture){if(typeof e.texElementSubImage2D==`function`){let i=e.canvas;if(i.getAttribute(`content`)!==`drawable`&&i.setAttribute(`content`,`drawable`),r.hasAttribute(`drawable`)||r.setAttribute(`drawable`,``),r.parentNode!==i){i.appendChild(r),d.add(o),i.onpaint=e=>{let t=e.changedElements;for(let e of d)t.includes(e.image)&&(e.needsUpdate=!0)},i.requestPaint();return}let a;try{a=i.getElementImageDefaultSize(r)}catch(e){if(e.name!==`InvalidStateError`)throw e;i.requestPaint();return}let s=Math.ceil(a.width),c=Math.ceil(a.height);if(s===0||c===0)return;(T||t.__width!==s||t.__height!==c)&&(n.texImage2D(e.TEXTURE_2D,0,e.RGBA8,s,c,0,e.RGBA,e.UNSIGNED_BYTE,null),t.__width=s,t.__height=c),e.texElementSubImage2D(e.TEXTURE_2D,0,0,0,r,{width:s,height:c}),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_MIN_FILTER,e.LINEAR),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_S,e.CLAMP_TO_EDGE),e.texParameteri(e.TEXTURE_2D,e.TEXTURE_WRAP_T,e.CLAMP_TO_EDGE)}}else if(_.length>0){if(x&&T){let t=Ae(_[0]);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}for(let t=0,r=_.length;t<r;t++)g=_[t],x?E&&n.texSubImage2D(e.TEXTURE_2D,t,0,0,p,m,g):n.texImage2D(e.TEXTURE_2D,t,h,p,m,g);o.generateMipmaps=!1}else if(x){if(T){let t=Ae(r);n.texStorage2D(e.TEXTURE_2D,D,h,t.width,t.height)}E&&n.texSubImage2D(e.TEXTURE_2D,0,0,0,p,m,r)}else n.texImage2D(e.TEXTURE_2D,0,h,p,m,r);y(o)&&o.mipmapsAutoUpdate===!0&&b(c),f.__version=u.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function ye(t,o,s){if(o.image.length!==6)return;let c=he(t,o),l=o.source;n.bindTexture(e.TEXTURE_CUBE_MAP,t.__webglTexture,e.TEXTURE0+s);let u=r.get(l);if(l.version!==u.__version||c===!0){n.activeTexture(e.TEXTURE0+s);let t=K.getPrimaries(K.workingColorSpace),r=o.colorSpace===``?null:K.getPrimaries(o.colorSpace),d=o.colorSpace===``||t===r?e.NONE:e.BROWSER_DEFAULT_WEBGL;n.pixelStorei(e.UNPACK_FLIP_Y_WEBGL,o.flipY),n.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL,o.premultiplyAlpha),n.pixelStorei(e.UNPACK_ALIGNMENT,o.unpackAlignment),n.pixelStorei(e.UNPACK_COLORSPACE_CONVERSION_WEBGL,d);let f=o.isCompressedTexture||o.image[0].isCompressedTexture,p=o.image[0]&&o.image[0].isDataTexture,m=[];for(let e=0;e<6;e++)!f&&!p?m[e]=v(o.image[e],!0,i.maxCubemapSize):m[e]=p?o.image[e].image:o.image[e],m[e]=ke(o,m[e]);let h=m[0],g=a.convert(o.format,o.colorSpace),_=a.convert(o.type),x=S(o.internalFormat,g,_,o.normalized,o.colorSpace),T=o.isVideoTexture!==!0,E=u.__version===void 0||c===!0,D=l.dataReady,O=w(o,h);me(e.TEXTURE_CUBE_MAP,o);let k;if(o.isDepthTexture){if(x=C(o.format===Ee,o.type),E){if(T)n.texStorage2D(e.TEXTURE_CUBE_MAP,1,x,h.width,h.height);else for(let t=0;t<6;t++)n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,h.width,h.height,0,g,_,null)}}else if(f){T&&E&&n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,h.width,h.height);for(let t=0;t<6;t++){k=m[t].mipmaps;for(let r=0;r<k.length;r++){let i=k[r];o.format===1023?T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,g,_,i.data):g===null?B(`WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()`):T?D&&n.compressedTexSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,0,0,i.width,i.height,g,i.data):n.compressedTexImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r,x,i.width,i.height,0,i.data)}}}else{if(k=o.mipmaps,T&&E){k.length>0&&O++;let t=Ae(m[0]);n.texStorage2D(e.TEXTURE_CUBE_MAP,O,x,t.width,t.height)}for(let t=0;t<6;t++)if(p){T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,m[t].width,m[t].height,g,_,m[t].data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,m[t].width,m[t].height,0,g,_,m[t].data);for(let r=0;r<k.length;r++){let i=k[r].image[t].image;T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,i.width,i.height,g,_,i.data):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,i.width,i.height,0,g,_,i.data)}}else{T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,0,0,g,_,m[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,0,x,g,_,m[t]);for(let r=0;r<k.length;r++){let i=k[r];T?D&&n.texSubImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,0,0,g,_,i.image[t]):n.texImage2D(e.TEXTURE_CUBE_MAP_POSITIVE_X+t,r+1,x,g,_,i.image[t])}}}y(o)&&o.mipmapsAutoUpdate===!0&&b(e.TEXTURE_CUBE_MAP),u.__version=l.version,o.onUpdate&&o.onUpdate(o)}t.__version=o.version}function be(t,i,o,c,l,u){let d=a.convert(o.format,o.colorSpace),f=a.convert(o.type),p=S(o.internalFormat,d,f,o.normalized,o.colorSpace),m=r.get(i),h=r.get(o);if(h.__renderTarget=i,!m.__hasExternalTextures){let t=Math.max(1,i.width>>u),r=Math.max(1,i.height>>u);l===e.TEXTURE_3D||l===e.TEXTURE_2D_ARRAY?n.texImage3D(l,u,p,t,r,i.depth,0,d,f,null):n.texImage2D(l,u,p,t,r,0,d,f,null)}n.bindFramebuffer(e.FRAMEBUFFER,t),De(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,c,l,h.__webglTexture,0,Te(i)):(l===e.TEXTURE_2D||l>=e.TEXTURE_CUBE_MAP_POSITIVE_X&&l<=e.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&e.framebufferTexture2D(e.FRAMEBUFFER,c,l,h.__webglTexture,u),n.bindFramebuffer(e.FRAMEBUFFER,null)}function xe(t,n,r){if(e.bindRenderbuffer(e.RENDERBUFFER,t),n.depthBuffer){let i=n.depthTexture,a=i&&i.isDepthTexture?i.type:null,o=C(n.stencilBuffer,a),c=n.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;De(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),o,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),o,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,o,n.width,n.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,c,e.RENDERBUFFER,t)}else{let t=n.textures;for(let i=0;i<t.length;i++){let o=t[i],c=a.convert(o.format,o.colorSpace),l=a.convert(o.type),u=S(o.internalFormat,c,l,o.normalized,o.colorSpace);De(n)?s.renderbufferStorageMultisampleEXT(e.RENDERBUFFER,Te(n),u,n.width,n.height):r?e.renderbufferStorageMultisample(e.RENDERBUFFER,Te(n),u,n.width,n.height):e.renderbufferStorage(e.RENDERBUFFER,u,n.width,n.height)}}e.bindRenderbuffer(e.RENDERBUFFER,null)}function Se(t,i,a){let o=i.isWebGLCubeRenderTarget===!0;if(n.bindFramebuffer(e.FRAMEBUFFER,t),!(i.depthTexture&&i.depthTexture.isDepthTexture))throw Error(`THREE.WebGLTextures: renderTarget.depthTexture must be an instance of THREE.DepthTexture.`);let c=r.get(i.depthTexture);c.__renderTarget=i;let l=o?i.depthTexture.image[0]:i.depthTexture.image;c.__webglTexture&&l.width===i.width&&l.height===i.height||(l.width=i.width,l.height=i.height,i.depthTexture.needsUpdate=!0),o?ue(i.depthTexture,0):F(i.depthTexture,0);let u=c.__webglTexture,d=Te(i),f=o?e.TEXTURE_CUBE_MAP_POSITIVE_X+a:e.TEXTURE_2D,p=i.depthTexture.format===1027?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;if(i.depthTexture.format===1026)De(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else if(i.depthTexture.format===1027)De(i)?s.framebufferTexture2DMultisampleEXT(e.FRAMEBUFFER,p,f,u,0,d):e.framebufferTexture2D(e.FRAMEBUFFER,p,f,u,0);else throw Error(`THREE.WebGLTextures: Unknown depthTexture format.`)}function Ce(t){let i=r.get(t),a=t.isWebGLCubeRenderTarget===!0;if(i.__boundDepthTexture!==t.depthTexture){let e=t.depthTexture;if(i.__depthDisposeCallback&&i.__depthDisposeCallback(),e){let t=()=>{delete i.__boundDepthTexture,delete i.__depthDisposeCallback,e.removeEventListener(`dispose`,t)};e.addEventListener(`dispose`,t),i.__depthDisposeCallback=t}i.__boundDepthTexture=e}if(t.depthTexture&&!i.__autoAllocateDepthBuffer){if(a)for(let e=0;e<6;e++)Se(i.__webglFramebuffer[e],t,e);else t.texture.mipmaps.length>0?Se(i.__webglFramebuffer[0],t,0):Se(i.__webglFramebuffer,t,0)}else if(a){i.__webglDepthbuffer=[];for(let r=0;r<6;r++)if(n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[r]),i.__webglDepthbuffer[r]===void 0)i.__webglDepthbuffer[r]=e.createRenderbuffer(),xe(i.__webglDepthbuffer[r],t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,a=i.__webglDepthbuffer[r];e.bindRenderbuffer(e.RENDERBUFFER,a),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,a)}}else if(t.texture.mipmaps.length>0?n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer[0]):n.bindFramebuffer(e.FRAMEBUFFER,i.__webglFramebuffer),i.__webglDepthbuffer===void 0)i.__webglDepthbuffer=e.createRenderbuffer(),xe(i.__webglDepthbuffer,t,!1);else{let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,r=i.__webglDepthbuffer;e.bindRenderbuffer(e.RENDERBUFFER,r),e.framebufferRenderbuffer(e.FRAMEBUFFER,n,e.RENDERBUFFER,r)}n.bindFramebuffer(e.FRAMEBUFFER,null)}let we=[];function Te(e){return Math.min(i.maxSamples,e.samples)}function De(e){let n=r.get(e);return e.samples>0&&t.has(`WEBGL_multisampled_render_to_texture`)===!0&&n.__useRenderToTexture!==!1}function Oe(e){let t=o.render.frame;u.get(e)!==t&&(u.set(e,t),e.update())}function ke(e,t){let n=e.colorSpace,r=e.format,i=e.type;return e.isCompressedTexture===!0||e.isVideoTexture===!0||n!==`srgb-linear`&&n!==``&&(K.getTransfer(n)===`srgb`?(r!==1023||i!==1009)&&B(`WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType.`):V(`WebGLTextures: Unsupported texture color space:`,n)),t}function Ae(e){return typeof HTMLImageElement<`u`&&e instanceof HTMLImageElement?(l.width=e.naturalWidth||e.width,l.height=e.naturalHeight||e.height):typeof VideoFrame<`u`&&e instanceof VideoFrame?(l.width=e.displayWidth,l.height=e.displayHeight):(l.width=e.width,l.height=e.height),l}this.allocateTextureUnit=function(){let e=te;return e>=i.maxTextures&&B(`WebGLTextures: Trying to use `+(e+1)+` texture units while this GPU supports only `+i.maxTextures),te+=1,e},this.resetTextureUnits=function(){te=0},this.getTextureUnits=function(){return te},this.setTextureUnits=function(e){te=e},this.setTexture2D=F,this.setTexture2DArray=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):(t.isExternalTexture&&(a.__webglTexture=t.sourceTexture?t.sourceTexture:null),n.bindTexture(e.TEXTURE_2D_ARRAY,a.__webglTexture,e.TEXTURE0+i))},this.setTexture3D=function(t,i){let a=r.get(t);t.isRenderTargetTexture===!1&&t.version>0&&a.__version!==t.version?ve(a,t,i):n.bindTexture(e.TEXTURE_3D,a.__webglTexture,e.TEXTURE0+i)},this.setTextureCube=ue,this.rebindTextures=function(t,n,i){let a=r.get(t);n!==void 0&&be(a.__webglFramebuffer,t,t.texture,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,0),i!==void 0&&Ce(t)},this.setupRenderTarget=function(t){let i=t.texture,s=r.get(t),c=r.get(i);t.addEventListener(`dispose`,O),T(t);let l=t.textures,u=t.isWebGLCubeRenderTarget===!0,d=l.length>1;if(d||(c.__webglTexture===void 0&&(c.__webglTexture=e.createTexture()),c.__version=i.version,o.memory.textures++),u){s.__webglFramebuffer=[];for(let t=0;t<6;t++)if(i.mipmaps.length>0){s.__webglFramebuffer[t]=[];for(let n=0;n<i.mipmaps.length;n++)s.__webglFramebuffer[t][n]=e.createFramebuffer()}else s.__webglFramebuffer[t]=e.createFramebuffer()}else{if(i.mipmaps.length>0){s.__webglFramebuffer=[];for(let t=0;t<i.mipmaps.length;t++)s.__webglFramebuffer[t]=e.createFramebuffer()}else s.__webglFramebuffer=e.createFramebuffer();if(d)for(let t=0,n=l.length;t<n;t++){let n=r.get(l[t]);n.__webglTexture===void 0&&(n.__webglTexture=e.createTexture(),o.memory.textures++)}if(t.samples>0&&De(t)===!1){s.__webglMultisampledFramebuffer=e.createFramebuffer(),s.__webglColorRenderbuffer=[],n.bindFramebuffer(e.FRAMEBUFFER,s.__webglMultisampledFramebuffer);for(let n=0;n<l.length;n++){let r=l[n];s.__webglColorRenderbuffer[n]=e.createRenderbuffer(),e.bindRenderbuffer(e.RENDERBUFFER,s.__webglColorRenderbuffer[n]);let i=a.convert(r.format,r.colorSpace),o=a.convert(r.type),c=S(r.internalFormat,i,o,r.normalized,r.colorSpace,t.isXRRenderTarget===!0),u=Te(t);e.renderbufferStorageMultisample(e.RENDERBUFFER,u,c,t.width,t.height),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+n,e.RENDERBUFFER,s.__webglColorRenderbuffer[n])}e.bindRenderbuffer(e.RENDERBUFFER,null),t.depthBuffer&&(s.__webglDepthRenderbuffer=e.createRenderbuffer(),xe(s.__webglDepthRenderbuffer,t,!0)),n.bindFramebuffer(e.FRAMEBUFFER,null)}}if(u){n.bindTexture(e.TEXTURE_CUBE_MAP,c.__webglTexture),me(e.TEXTURE_CUBE_MAP,i);for(let n=0;n<6;n++)if(i.mipmaps.length>0)for(let r=0;r<i.mipmaps.length;r++)be(s.__webglFramebuffer[n][r],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,r);else be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,e.TEXTURE_CUBE_MAP_POSITIVE_X+n,0);y(i)?b(e.TEXTURE_CUBE_MAP):i.mipmaps.length>0&&e.texParameteri(e.TEXTURE_CUBE_MAP,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}else if(d){for(let i=0,a=l.length;i<a;i++){let a=l[i],o=r.get(a),c=e.TEXTURE_2D;(t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(c=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(c,o.__webglTexture),me(c,a),be(s.__webglFramebuffer,t,a,e.COLOR_ATTACHMENT0+i,c,0),y(a)&&b(c)}n.unbindTexture()}else{let r=e.TEXTURE_2D;if((t.isWebGL3DRenderTarget||t.isWebGLArrayRenderTarget)&&(r=t.isWebGL3DRenderTarget?e.TEXTURE_3D:e.TEXTURE_2D_ARRAY),n.bindTexture(r,c.__webglTexture),me(r,i),i.mipmaps.length>0)for(let n=0;n<i.mipmaps.length;n++)be(s.__webglFramebuffer[n],t,i,e.COLOR_ATTACHMENT0,r,n);else be(s.__webglFramebuffer,t,i,e.COLOR_ATTACHMENT0,r,0);y(i)?b(r):i.mipmaps.length>0&&e.texParameteri(r,e.TEXTURE_MAX_LEVEL,i.mipmaps.length-1),n.unbindTexture()}t.depthBuffer&&Ce(t)},this.updateRenderTargetMipmap=function(e){let t=e.textures;for(let i=0,a=t.length;i<a;i++){let a=t[i];if(y(a)&&a.mipmapsAutoUpdate===!0){let t=x(e),i=r.get(a).__webglTexture;n.bindTexture(t,i),b(t),n.unbindTexture()}}},this.updateMultisampleRenderTarget=function(t){if(t.samples>0){if(De(t)===!1){let i=t.textures,a=t.width,o=t.height,s=e.COLOR_BUFFER_BIT,l=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT,u=r.get(t),d=i.length>1;if(d)for(let t=0;t<i.length;t++)n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,null),n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,null,0);n.bindFramebuffer(e.READ_FRAMEBUFFER,u.__webglMultisampledFramebuffer),t.texture.mipmaps.length>0?n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer[0]):n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglFramebuffer);for(let n=0;n<i.length;n++){if(t.resolveDepthBuffer&&(t.depthBuffer&&(s|=e.DEPTH_BUFFER_BIT),t.stencilBuffer&&t.resolveStencilBuffer&&(s|=e.STENCIL_BUFFER_BIT)),d){e.framebufferRenderbuffer(e.READ_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.RENDERBUFFER,u.__webglColorRenderbuffer[n]);let t=r.get(i[n]).__webglTexture;e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0,e.TEXTURE_2D,t,0)}e.blitFramebuffer(0,0,a,o,0,0,a,o,s,e.NEAREST),c===!0&&(we.length=0,we.push(e.COLOR_ATTACHMENT0+n),t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&we.push(l),e.invalidateFramebuffer(e.READ_FRAMEBUFFER,we))}if(n.bindFramebuffer(e.READ_FRAMEBUFFER,null),n.bindFramebuffer(e.DRAW_FRAMEBUFFER,null),d)for(let t=0;t<i.length;t++){n.bindFramebuffer(e.FRAMEBUFFER,u.__webglMultisampledFramebuffer),e.framebufferRenderbuffer(e.FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.RENDERBUFFER,u.__webglColorRenderbuffer[t]);let a=r.get(i[t]).__webglTexture;n.bindFramebuffer(e.FRAMEBUFFER,u.__webglFramebuffer),e.framebufferTexture2D(e.DRAW_FRAMEBUFFER,e.COLOR_ATTACHMENT0+t,e.TEXTURE_2D,a,0)}n.bindFramebuffer(e.DRAW_FRAMEBUFFER,u.__webglMultisampledFramebuffer)}else if(t.depthBuffer&&t.storeMultisampledDepthBuffer===!1&&c){let n=t.stencilBuffer?e.DEPTH_STENCIL_ATTACHMENT:e.DEPTH_ATTACHMENT;e.invalidateFramebuffer(e.DRAW_FRAMEBUFFER,[n])}}},this.setupDepthRenderbuffer=Ce,this.setupFrameBufferTexture=be,this.useMultisampledRTT=De,this.dispose=function(){for(let e of m){let t=e.deref();t!==void 0&&(t.isRenderTarget===!0?A(t):k(t))}m.clear(),d.clear()}}function Pd(e,t){function n(n,r=``){let i,a=K.getTransfer(r);if(n===1009)return e.UNSIGNED_BYTE;if(n===1017)return e.UNSIGNED_SHORT_4_4_4_4;if(n===1018)return e.UNSIGNED_SHORT_5_5_5_1;if(n===35902)return e.UNSIGNED_INT_5_9_9_9_REV;if(n===35899)return e.UNSIGNED_INT_10F_11F_11F_REV;if(n===1010)return e.BYTE;if(n===1011)return e.SHORT;if(n===1012)return e.UNSIGNED_SHORT;if(n===1013)return e.INT;if(n===1014)return e.UNSIGNED_INT;if(n===1015)return e.FLOAT;if(n===1016)return e.HALF_FLOAT;if(n===1021)return e.ALPHA;if(n===1022)return e.RGB;if(n===1023)return e.RGBA;if(n===1026)return e.DEPTH_COMPONENT;if(n===1027)return e.DEPTH_STENCIL;if(n===1028)return e.RED;if(n===1029)return e.RED_INTEGER;if(n===1030)return e.RG;if(n===1031)return e.RG_INTEGER;if(n===1033)return e.RGBA_INTEGER;if(n===33776||n===33777||n===33778||n===33779){if(a===`srgb`){if(i=t.get(`WEBGL_compressed_texture_s3tc_srgb`),i!==null){if(n===33776)return i.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null}else if(i=t.get(`WEBGL_compressed_texture_s3tc`),i!==null){if(n===33776)return i.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===33777)return i.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===33778)return i.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===33779)return i.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null}if(n===35840||n===35841||n===35842||n===35843){if(i=t.get(`WEBGL_compressed_texture_pvrtc`),i!==null){if(n===35840)return i.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===35841)return i.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===35842)return i.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===35843)return i.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null}if(n===36196||n===37492||n===37496||n===37488||n===37489||n===37490||n===37491){if(i=t.get(`WEBGL_compressed_texture_etc`),i!==null){if(n===36196||n===37492)return a===`srgb`?i.COMPRESSED_SRGB8_ETC2:i.COMPRESSED_RGB8_ETC2;if(n===37496)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:i.COMPRESSED_RGBA8_ETC2_EAC;if(n===37488)return i.COMPRESSED_R11_EAC;if(n===37489)return i.COMPRESSED_SIGNED_R11_EAC;if(n===37490)return i.COMPRESSED_RG11_EAC;if(n===37491)return i.COMPRESSED_SIGNED_RG11_EAC}else return null}if(n===37808||n===37809||n===37810||n===37811||n===37812||n===37813||n===37814||n===37815||n===37816||n===37817||n===37818||n===37819||n===37820||n===37821){if(i=t.get(`WEBGL_compressed_texture_astc`),i!==null){if(n===37808)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:i.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===37809)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:i.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===37810)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:i.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===37811)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:i.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===37812)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:i.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===37813)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:i.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===37814)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:i.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===37815)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:i.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===37816)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:i.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===37817)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:i.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===37818)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:i.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===37819)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:i.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===37820)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:i.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===37821)return a===`srgb`?i.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:i.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null}if(n===36492||n===36494||n===36495){if(i=t.get(`EXT_texture_compression_bptc`),i!==null){if(n===36492)return a===`srgb`?i.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:i.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===36494)return i.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===36495)return i.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null}if(n===36283||n===36284||n===36285||n===36286){if(i=t.get(`EXT_texture_compression_rgtc`),i!==null){if(n===36283)return i.COMPRESSED_RED_RGTC1_EXT;if(n===36284)return i.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===36285)return i.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===36286)return i.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null}return n===1020?e.UNSIGNED_INT_24_8:e[n]===void 0?null:e[n]}return{convert:n}}var Fd=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Id=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`,Ld=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new ls({vertexShader:Fd,fragmentShader:Id,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new qi(new Xo(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Rd=class extends It{constructor(e,t){super();let n=this,r=null,i=1,a=null,o=`local-floor`,s=1,c=null,l=null,u=null,d=null,f=null,p=null,m=typeof XRWebGLBinding<`u`,h=new Ld,g={},_=t.getContextAttributes(),v=null,y=null,b=[],x=[],S=new U,C=null,w=null,T=new Js;T.viewport=new dn;let E=new Js;E.viewport=new dn;let D=[T,E],O=new rc,k=null,A=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(e){let t=b[e];return t===void 0&&(t=new Jn,b[e]=t),t.getTargetRaySpace()},this.getControllerGrip=function(e){let t=b[e];return t===void 0&&(t=new Jn,b[e]=t),t.getGripSpace()},this.getHand=function(e){let t=b[e];return t===void 0&&(t=new Jn,b[e]=t),t.getHandSpace()};function j(e){let t=x.indexOf(e.inputSource);if(t===-1)return;let n=b[t];n!==void 0&&(n.update(e.inputSource,e.frame,c||a),n.dispatchEvent({type:e.type,data:e.inputSource}))}function ee(){r.removeEventListener(`select`,j),r.removeEventListener(`selectstart`,j),r.removeEventListener(`selectend`,j),r.removeEventListener(`squeeze`,j),r.removeEventListener(`squeezestart`,j),r.removeEventListener(`squeezeend`,j),r.removeEventListener(`end`,ee),r.removeEventListener(`inputsourceschange`,M);for(let e=0;e<b.length;e++){let t=x[e];t!==null&&(x[e]=null,b[e].disconnect(t))}k=null,A=null,h.reset();for(let e in g)delete g[e];if(e.setRenderTarget(v),f=null,d=null,u=null,r=null,y=null,re.stop(),n.isPresenting=!1,e.setPixelRatio(C),e.setSize(S.width,S.height,!1),w!==null){let e=w.camera;e.fov=w.fov,e.zoom=w.zoom,e.updateProjectionMatrix(),w=null}n.dispatchEvent({type:`sessionend`})}this.setFramebufferScaleFactor=function(e){i=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change framebuffer scale while presenting.`)},this.setReferenceSpaceType=function(e){o=e,n.isPresenting===!0&&B(`WebXRManager: Cannot change reference space type while presenting.`)},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(e){c=e},this.getBaseLayer=function(){return d===null?f:d},this.getBinding=function(){return u===null&&m&&(u=new XRWebGLBinding(r,t)),u},this.getFrame=function(){return p},this.getSession=function(){return r},this.setSession=async function(l){if(r=l,r!==null){if(v=e.getRenderTarget(),r.addEventListener(`select`,j),r.addEventListener(`selectstart`,j),r.addEventListener(`selectend`,j),r.addEventListener(`squeeze`,j),r.addEventListener(`squeezestart`,j),r.addEventListener(`squeezeend`,j),r.addEventListener(`end`,ee),r.addEventListener(`inputsourceschange`,M),_.xrCompatible!==!0&&await t.makeXRCompatible(),C=e.getPixelRatio(),e.getSize(S),m&&`createProjectionLayer`in XRWebGLBinding.prototype){let n=null,a=null,o=null;_.depth&&(o=_.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,n=_.stencil?Ee:Te,a=_.stencil?ye:me);let s={colorFormat:t.RGBA8,depthFormat:o,scaleFactor:i};u=this.getBinding(),d=u.createProjectionLayer(s),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),y=new pn(d.textureWidth,d.textureHeight,{format:we,type:F,depthTexture:new xa(d.textureWidth,d.textureHeight,a,void 0,void 0,void 0,void 0,void 0,void 0,n),stencilBuffer:_.stencil,colorSpace:e.outputColorSpace,samples:_.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1,storeMultisampledDepthBuffer:d.ignoreDepthValues===!1,storeMultisampledStencilBuffer:d.ignoreDepthValues===!1})}else{let n={antialias:_.antialias,alpha:!0,depth:_.depth,stencil:_.stencil,framebufferScaleFactor:i};f=new XRWebGLLayer(r,t,n),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),y=new pn(f.framebufferWidth,f.framebufferHeight,{format:we,type:F,colorSpace:e.outputColorSpace,stencilBuffer:_.stencil,resolveDepthBuffer:f.ignoreDepthValues===!1,resolveStencilBuffer:f.ignoreDepthValues===!1,storeMultisampledDepthBuffer:f.ignoreDepthValues===!1,storeMultisampledStencilBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(s),c=null,a=await r.requestReferenceSpace(o),re.setContext(r),re.start(),n.isPresenting=!0,n.dispatchEvent({type:`sessionstart`})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return h.getDepthTexture()};function M(e){for(let t=0;t<e.removed.length;t++){let n=e.removed[t],r=x.indexOf(n);r>=0&&(x[r]=null,b[r].disconnect(n))}for(let t=0;t<e.added.length;t++){let n=e.added[t],r=x.indexOf(n);if(r===-1){for(let e=0;e<b.length;e++)if(e>=x.length){x.push(n),r=e;break}else if(x[e]===null){x[e]=n,r=e;break}if(r===-1)break}let i=b[r];i&&i.connect(n)}}function te(e,t){t===null?e.matrixWorld.copy(e.matrix):e.matrixWorld.multiplyMatrices(t.matrixWorld,e.matrix),e.matrixWorldInverse.copy(e.matrixWorld).invert()}this.updateCamera=function(e){if(r===null)return;let t=e.near,n=e.far;h.texture!==null&&(h.depthNear>0&&(t=h.depthNear),h.depthFar>0&&(n=h.depthFar)),O.near=E.near=T.near=t,O.far=E.far=T.far=n,(k!==O.near||A!==O.far)&&(r.updateRenderState({depthNear:O.near,depthFar:O.far}),k=O.near,A=O.far),O.layers.mask=e.layers.mask|6,T.layers.mask=O.layers.mask&-5,E.layers.mask=O.layers.mask&-3;let i=e.parent,a=O.cameras;te(O,i);for(let e=0;e<a.length;e++)te(a[e],i);O.projectionMatrix.copy(T.projectionMatrix),O.projectionMatrixInverse.copy(T.projectionMatrixInverse),w===null&&e.isPerspectiveCamera&&(w={camera:e,fov:e.fov,zoom:e.zoom}),N(e,O,i)};function N(e,t,n){n===null?e.matrix.copy(t.matrixWorld):(e.matrix.copy(n.matrixWorld),e.matrix.invert(),e.matrix.multiply(t.matrixWorld)),e.matrix.decompose(e.position,e.quaternion,e.scale),e.updateMatrixWorld(!0),e.projectionMatrix.copy(t.projectionMatrix),e.projectionMatrixInverse.copy(t.projectionMatrixInverse),e.isPerspectiveCamera&&(e.fov=zt*2*Math.atan(1/e.projectionMatrix.elements[5]),e.zoom=1)}this.getCamera=function(){return O},this.getFoveation=function(){if(d!==null||f!==null)return s},this.setFoveation=function(e){s=e,d!==null&&(d.fixedFoveation=e),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=e)},this.hasDepthSensing=function(){return h.texture!==null},this.getDepthSensingMesh=function(){return h.getMesh(O)},this.getCameraTexture=function(e){return g[e]};let P=null;function ne(t,i){if(l=i.getViewerPose(c||a),p=i,l!==null){let t=l.views;f!==null&&(e.setRenderTargetFramebuffer(y,f.framebuffer),e.setRenderTarget(y));let i=!1;t.length!==O.cameras.length&&(O.cameras.length=0,i=!0);for(let n=0;n<t.length;n++){let r=t[n],a=null;if(f!==null)a=f.getViewport(r);else{let t=u.getViewSubImage(d,r);a=t.viewport,n===0&&(e.setRenderTargetTextures(y,t.colorTexture,t.depthStencilTexture),e.setRenderTarget(y))}let o=D[n];o===void 0&&(o=new Js,o.layers.enable(n),o.viewport=new dn,D[n]=o),o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.quaternion,o.scale),o.projectionMatrix.fromArray(r.projectionMatrix),o.projectionMatrixInverse.copy(o.projectionMatrix).invert(),o.viewport.set(a.x,a.y,a.width,a.height),n===0&&(O.matrix.copy(o.matrix),O.matrix.decompose(O.position,O.quaternion,O.scale)),i===!0&&O.cameras.push(o)}let a=r.enabledFeatures;if(a&&a.includes(`depth-sensing`)&&r.depthUsage==`gpu-optimized`&&m){u=n.getBinding();let e=u.getDepthInformation(t[0]);e&&e.isValid&&e.texture&&h.init(e,r.renderState)}if(a&&a.includes(`camera-access`)&&m){e.state.unbindTexture(),u=n.getBinding();for(let e=0;e<t.length;e++){let n=t[e].camera;if(n){let e=g[n];e||(e=new Ca,g[n]=e);let t=u.getCameraImage(n);e.sourceTexture=t}}}}for(let e=0;e<b.length;e++){let t=x[e],n=b[e];t!==null&&n!==void 0&&n.update(t,i,c||a)}P&&P(t,i),i.detectedPlanes&&n.dispatchEvent({type:`planesdetected`,data:i}),p=null}let re=new jc;re.setAnimationLoop(ne),this.setAnimationLoop=function(e){P=e},this.dispose=function(){}}},zd=new gn,Bd=new G;Bd.set(-1,0,0,0,1,0,0,0,1);function Vd(e,t){function n(e,t){e.matrixAutoUpdate===!0&&e.updateMatrix(),t.value.copy(e.matrix)}function r(t,n){n.color.getRGB(t.fogColor.value,as(e)),n.isFog?(t.fogNear.value=n.near,t.fogFar.value=n.far):n.isFogExp2&&(t.fogDensity.value=n.density)}function i(e,t,n,r,i){t.isNodeMaterial?t.uniformsNeedUpdate=!1:t.isMeshBasicMaterial?a(e,t):t.isMeshLambertMaterial?(a(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshToonMaterial?(a(e,t),d(e,t)):t.isMeshPhongMaterial?(a(e,t),u(e,t),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)):t.isMeshStandardMaterial?(a(e,t),f(e,t),t.isMeshPhysicalMaterial&&p(e,t,i)):t.isMeshMatcapMaterial?(a(e,t),m(e,t)):t.isMeshDepthMaterial?a(e,t):t.isMeshDistanceMaterial?(a(e,t),h(e,t)):t.isMeshNormalMaterial?a(e,t):t.isLineBasicMaterial?(o(e,t),t.isLineDashedMaterial&&s(e,t)):t.isPointsMaterial?c(e,t,n,r):t.isSpriteMaterial?l(e,t):t.isShadowMaterial?(e.color.value.copy(t.color),e.opacity.value=t.opacity):t.isShaderMaterial&&(t.uniformsNeedUpdate=!1)}function a(e,r){e.opacity.value=r.opacity,r.color&&e.diffuse.value.copy(r.color),r.emissive&&e.emissive.value.copy(r.emissive).multiplyScalar(r.emissiveIntensity),r.map&&(e.map.value=r.map,n(r.map,e.mapTransform)),r.alphaMap&&(e.alphaMap.value=r.alphaMap,n(r.alphaMap,e.alphaMapTransform)),r.bumpMap&&(e.bumpMap.value=r.bumpMap,n(r.bumpMap,e.bumpMapTransform),e.bumpScale.value=r.bumpScale,r.side===1&&(e.bumpScale.value*=-1)),r.normalMap&&(e.normalMap.value=r.normalMap,n(r.normalMap,e.normalMapTransform),e.normalScale.value.copy(r.normalScale),r.side===1&&e.normalScale.value.negate()),r.displacementMap&&(e.displacementMap.value=r.displacementMap,n(r.displacementMap,e.displacementMapTransform),e.displacementScale.value=r.displacementScale,e.displacementBias.value=r.displacementBias),r.emissiveMap&&(e.emissiveMap.value=r.emissiveMap,n(r.emissiveMap,e.emissiveMapTransform)),r.specularMap&&(e.specularMap.value=r.specularMap,n(r.specularMap,e.specularMapTransform)),r.alphaTest>0&&(e.alphaTest.value=r.alphaTest);let i=t.get(r),a=i.envMap,o=i.envMapRotation;a&&(e.envMap.value=a,e.envMapRotation.value.setFromMatrix4(zd.makeRotationFromEuler(o)).transpose(),a.isCubeTexture&&a.isRenderTargetTexture===!1&&e.envMapRotation.value.premultiply(Bd),e.reflectivity.value=r.reflectivity,e.ior.value=r.ior,e.refractionRatio.value=r.refractionRatio),r.lightMap&&(e.lightMap.value=r.lightMap,e.lightMapIntensity.value=r.lightMapIntensity,n(r.lightMap,e.lightMapTransform)),r.aoMap&&(e.aoMap.value=r.aoMap,e.aoMapIntensity.value=r.aoMapIntensity,n(r.aoMap,e.aoMapTransform))}function o(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform))}function s(e,t){e.dashSize.value=t.dashSize,e.totalSize.value=t.dashSize+t.gapSize,e.scale.value=t.scale}function c(e,t,r,i){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.size.value=t.size*r,e.scale.value=i*.5,t.map&&(e.map.value=t.map,n(t.map,e.uvTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function l(e,t){e.diffuse.value.copy(t.color),e.opacity.value=t.opacity,e.rotation.value=t.rotation,t.map&&(e.map.value=t.map,n(t.map,e.mapTransform)),t.alphaMap&&(e.alphaMap.value=t.alphaMap,n(t.alphaMap,e.alphaMapTransform)),t.alphaTest>0&&(e.alphaTest.value=t.alphaTest)}function u(e,t){e.specular.value.copy(t.specular),e.shininess.value=Math.max(t.shininess,1e-4)}function d(e,t){t.gradientMap&&(e.gradientMap.value=t.gradientMap)}function f(e,t){e.metalness.value=t.metalness,t.metalnessMap&&(e.metalnessMap.value=t.metalnessMap,n(t.metalnessMap,e.metalnessMapTransform)),e.roughness.value=t.roughness,t.roughnessMap&&(e.roughnessMap.value=t.roughnessMap,n(t.roughnessMap,e.roughnessMapTransform)),t.envMap&&(e.envMapIntensity.value=t.envMapIntensity)}function p(e,t,r){e.ior.value=t.ior,t.diffuseRoughness>0&&(e.diffuseRoughness.value=t.diffuseRoughness,t.diffuseRoughnessMap&&(e.diffuseRoughnessMap.value=t.diffuseRoughnessMap,n(t.diffuseRoughnessMap,e.diffuseRoughnessMapTransform))),t.sheen>0&&(e.sheenColor.value.copy(t.sheenColor).multiplyScalar(t.sheen),e.sheenRoughness.value=t.sheenRoughness,t.sheenColorMap&&(e.sheenColorMap.value=t.sheenColorMap,n(t.sheenColorMap,e.sheenColorMapTransform)),t.sheenRoughnessMap&&(e.sheenRoughnessMap.value=t.sheenRoughnessMap,n(t.sheenRoughnessMap,e.sheenRoughnessMapTransform))),t.clearcoat>0&&(e.clearcoat.value=t.clearcoat,e.clearcoatRoughness.value=t.clearcoatRoughness,t.clearcoatMap&&(e.clearcoatMap.value=t.clearcoatMap,n(t.clearcoatMap,e.clearcoatMapTransform)),t.clearcoatRoughnessMap&&(e.clearcoatRoughnessMap.value=t.clearcoatRoughnessMap,n(t.clearcoatRoughnessMap,e.clearcoatRoughnessMapTransform)),t.clearcoatNormalMap&&(e.clearcoatNormalMap.value=t.clearcoatNormalMap,n(t.clearcoatNormalMap,e.clearcoatNormalMapTransform),e.clearcoatNormalScale.value.copy(t.clearcoatNormalScale),t.side===1&&e.clearcoatNormalScale.value.negate())),t.dispersion>0&&(e.dispersion.value=t.dispersion),t.retroreflectivity>0&&(e.retroreflectivity.value=t.retroreflectivity),t.iridescence>0&&(e.iridescence.value=t.iridescence,e.iridescenceIOR.value=t.iridescenceIOR,e.iridescenceThicknessMinimum.value=t.iridescenceThicknessMinimum,e.iridescenceThicknessMaximum.value=t.iridescenceThicknessMaximum,t.iridescenceMap&&(e.iridescenceMap.value=t.iridescenceMap,n(t.iridescenceMap,e.iridescenceMapTransform)),t.iridescenceThicknessMap&&(e.iridescenceThicknessMap.value=t.iridescenceThicknessMap,n(t.iridescenceThicknessMap,e.iridescenceThicknessMapTransform))),t.transmission>0&&(e.transmission.value=t.transmission,e.transmissionSamplerMap.value=r.texture,e.transmissionSamplerSize.value.set(r.width,r.height),t.transmissionMap&&(e.transmissionMap.value=t.transmissionMap,n(t.transmissionMap,e.transmissionMapTransform)),e.thickness.value=t.thickness,t.thicknessMap&&(e.thicknessMap.value=t.thicknessMap,n(t.thicknessMap,e.thicknessMapTransform)),e.attenuationDistance.value=t.attenuationDistance,e.attenuationColor.value.copy(t.attenuationColor)),t.anisotropy>0&&(e.anisotropyVector.value.set(t.anisotropy*Math.cos(t.anisotropyRotation),t.anisotropy*Math.sin(t.anisotropyRotation)),t.anisotropyMap&&(e.anisotropyMap.value=t.anisotropyMap,n(t.anisotropyMap,e.anisotropyMapTransform))),e.specularIntensity.value=t.specularIntensity,e.specularColor.value.copy(t.specularColor),t.specularColorMap&&(e.specularColorMap.value=t.specularColorMap,n(t.specularColorMap,e.specularColorMapTransform)),t.specularIntensityMap&&(e.specularIntensityMap.value=t.specularIntensityMap,n(t.specularIntensityMap,e.specularIntensityMapTransform))}function m(e,t){t.matcap&&(e.matcap.value=t.matcap)}function h(e,n){let r=t.get(n).light;e.referencePosition.value.setFromMatrixPosition(r.matrixWorld),e.nearDistance.value=r.shadow.camera.near,e.farDistance.value=r.shadow.camera.far}return{refreshFogUniforms:r,refreshMaterialUniforms:i}}function Hd(e,t,n,r){let i={},a={};function o(e,t){let n=t.program;r.uniformBlockBinding(e,n,i[e.id])}function s(e,n){let o=i[e.id];o===void 0&&(m(e),o=c(e),i[e.id]=o,e.addEventListener(`dispose`,g));let s=n.program;r.updateUBOMapping(e,s);let u=t.render.frame;a[e.id]!==u&&(l(e),a[e.id]=u)}function c(t){let n=e.createBuffer(),r=t.__size,i=t.usage;return e.bindBuffer(e.UNIFORM_BUFFER,n),e.bufferData(e.UNIFORM_BUFFER,r,i),e.bindBuffer(e.UNIFORM_BUFFER,null),n}function l(t){let n=i[t.id],r=t.uniforms,a=t.__cache;e.bindBuffer(e.UNIFORM_BUFFER,n);for(let e=0,t=r.length;e<t;e++){let t=r[e];if(Array.isArray(t))for(let n=0,r=t.length;n<r;n++)u(t[n],e,n,a);else u(t,e,0,a)}e.bindBuffer(e.UNIFORM_BUFFER,null)}function u(t,n,r,i){if(f(t,n,r,i)===!0){let n=t.__offset,r=t.value;if(Array.isArray(r)){let e=0;for(let n=0;n<r.length;n++){let i=r[n],a=h(i,!0);d(i,t.__data,e),e+=a.storage/Float32Array.BYTES_PER_ELEMENT}}else d(r,t.__data,0);e.bufferSubData(e.UNIFORM_BUFFER,n,t.__data)}}function d(e,t,n){typeof e==`number`||typeof e==`boolean`?t[n]=e:e.isMatrix3?(t[n]=e.elements[0],t[n+1]=e.elements[1],t[n+2]=e.elements[2],t[n+3]=0,t[n+4]=e.elements[3],t[n+5]=e.elements[4],t[n+6]=e.elements[5],t[n+7]=0,t[n+8]=e.elements[6],t[n+9]=e.elements[7],t[n+10]=e.elements[8],t[n+11]=0):ArrayBuffer.isView(e)?t.set(e.subarray(0,t.length-n),n):e.toArray(t,n)}function f(e,t,n,r){let i=e.value,a=t+`_`+n;if(Array.isArray(i)){r[a]===void 0&&(r[a]=[]);let e=r[a],t=!1;for(let n=0;n<i.length;n++)p(i[n],e,n)===!0&&(t=!0);return t}return p(i,r,a)}function p(e,t,n){if(t[n]===void 0)return t[n]=typeof e==`number`||typeof e==`boolean`?e:ArrayBuffer.isView(e)?e.slice():e.clone(),!0;{let r=t[n];if(typeof e==`number`||typeof e==`boolean`){if(r!==e)return t[n]=e,!0}else if(ArrayBuffer.isView(e))return!0;else if(r.equals(e)===!1)return r.copy(e),!0}return!1}function m(e){let t=e.uniforms,n=0;for(let e=0,r=t.length;e<r;e++){let r=Array.isArray(t[e])?t[e]:[t[e]];for(let i=0,a=r.length;i<a;i++){let a=r[i],o=Array.isArray(a.value)?a.value:[a.value],s=Array.isArray(t[e])||Array.isArray(a.value),c=n;for(let e=0,t=o.length;e<t;e++){let t=h(o[e],s),r=n%16,i=r%t.boundary,a=r+i;n+=i,a!==0&&16-a<t.storage&&(n+=16-a),e===0&&(c=n),n+=t.storage}a.__data=new(a.type===`int`?Int32Array:a.type===`uint`?Uint32Array:Float32Array)((n-c)/Float32Array.BYTES_PER_ELEMENT),a.__offset=c}}let r=n%16;return r>0&&(n+=16-r),e.__size=n,e.__cache={},this}function h(e,t){let n={boundary:0,storage:0};return typeof e==`number`||typeof e==`boolean`?(n.boundary=4,n.storage=4):e.isVector2?(n.boundary=8,n.storage=8):e.isVector3||e.isColor?(n.boundary=16,n.storage=12):e.isVector4?(n.boundary=16,n.storage=16):e.isMatrix3?(n.boundary=16,n.storage=48):e.isMatrix4?(n.boundary=16,n.storage=64):e.isTexture?B(`WebGLRenderer: Texture samplers can not be part of an uniforms group.`):ArrayBuffer.isView(e)?(n.boundary=16,n.storage=e.byteLength):B(`WebGLRenderer: Unsupported uniform value type.`,e),t===!0&&(n.boundary=16,n.storage=Math.ceil(n.storage/16)*16),n}function g(t){let n=t.target;n.removeEventListener(`dispose`,g),e.deleteBuffer(i[n.id]),delete i[n.id],delete a[n.id]}function _(){for(let t in i)e.deleteBuffer(i[t]);i={},a={}}return{bind:o,update:s,dispose:_}}var Ud=new Uint16Array([12469,15057,12620,14925,13266,14620,13807,14376,14323,13990,14545,13625,14713,13328,14840,12882,14931,12528,14996,12233,15039,11829,15066,11525,15080,11295,15085,10976,15082,10705,15073,10495,13880,14564,13898,14542,13977,14430,14158,14124,14393,13732,14556,13410,14702,12996,14814,12596,14891,12291,14937,11834,14957,11489,14958,11194,14943,10803,14921,10506,14893,10278,14858,9960,14484,14039,14487,14025,14499,13941,14524,13740,14574,13468,14654,13106,14743,12678,14818,12344,14867,11893,14889,11509,14893,11180,14881,10751,14852,10428,14812,10128,14765,9754,14712,9466,14764,13480,14764,13475,14766,13440,14766,13347,14769,13070,14786,12713,14816,12387,14844,11957,14860,11549,14868,11215,14855,10751,14825,10403,14782,10044,14729,9651,14666,9352,14599,9029,14967,12835,14966,12831,14963,12804,14954,12723,14936,12564,14917,12347,14900,11958,14886,11569,14878,11247,14859,10765,14828,10401,14784,10011,14727,9600,14660,9289,14586,8893,14508,8533,15111,12234,15110,12234,15104,12216,15092,12156,15067,12010,15028,11776,14981,11500,14942,11205,14902,10752,14861,10393,14812,9991,14752,9570,14682,9252,14603,8808,14519,8445,14431,8145,15209,11449,15208,11451,15202,11451,15190,11438,15163,11384,15117,11274,15055,10979,14994,10648,14932,10343,14871,9936,14803,9532,14729,9218,14645,8742,14556,8381,14461,8020,14365,7603,15273,10603,15272,10607,15267,10619,15256,10631,15231,10614,15182,10535,15118,10389,15042,10167,14963,9787,14883,9447,14800,9115,14710,8665,14615,8318,14514,7911,14411,7507,14279,7198,15314,9675,15313,9683,15309,9712,15298,9759,15277,9797,15229,9773,15166,9668,15084,9487,14995,9274,14898,8910,14800,8539,14697,8234,14590,7790,14479,7409,14367,7067,14178,6621,15337,8619,15337,8631,15333,8677,15325,8769,15305,8871,15264,8940,15202,8909,15119,8775,15022,8565,14916,8328,14804,8009,14688,7614,14569,7287,14448,6888,14321,6483,14088,6171,15350,7402,15350,7419,15347,7480,15340,7613,15322,7804,15287,7973,15229,8057,15148,8012,15046,7846,14933,7611,14810,7357,14682,7069,14552,6656,14421,6316,14251,5948,14007,5528,15356,5942,15356,5977,15353,6119,15348,6294,15332,6551,15302,6824,15249,7044,15171,7122,15070,7050,14949,6861,14818,6611,14679,6349,14538,6067,14398,5651,14189,5311,13935,4958,15359,4123,15359,4153,15356,4296,15353,4646,15338,5160,15311,5508,15263,5829,15188,6042,15088,6094,14966,6001,14826,5796,14678,5543,14527,5287,14377,4985,14133,4586,13869,4257,15360,1563,15360,1642,15358,2076,15354,2636,15341,3350,15317,4019,15273,4429,15203,4732,15105,4911,14981,4932,14836,4818,14679,4621,14517,4386,14359,4156,14083,3795,13808,3437,15360,122,15360,137,15358,285,15355,636,15344,1274,15322,2177,15281,2765,15215,3223,15120,3451,14995,3569,14846,3567,14681,3466,14511,3305,14344,3121,14037,2800,13753,2467,15360,0,15360,1,15359,21,15355,89,15346,253,15325,479,15287,796,15225,1148,15133,1492,15008,1749,14856,1882,14685,1886,14506,1783,14324,1608,13996,1398,13702,1183]),Wd=null;function Gd(){return Wd===null&&(Wd=new Xi(Ud,16,16,ke,ge),Wd.name=`DFG_LUT`,Wd.minFilter=se,Wd.magFilter=se,Wd.wrapS=ne,Wd.wrapT=ne,Wd.generateMipmaps=!1,Wd.needsUpdate=!0),Wd}var Kd=class{constructor(e={}){let{canvas:t=kt(),context:n=null,depth:r=!0,stencil:i=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:s=!0,preserveDrawingBuffer:c=!1,powerPreference:l=`default`,failIfMajorPerformanceCaveat:u=!1,reversedDepthBuffer:d=!1,outputBufferType:f=F}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<`u`&&n instanceof WebGLRenderingContext)throw Error(`THREE.WebGLRenderer: WebGL 1 is not supported since r163.`);p=n.getContextAttributes().alpha}else p=a;let m=f,h=new Set([je,Ae,Oe]),g=new Set([F,me,fe,ye,_e,ve]),_=new Uint32Array(4),v=new Int32Array(4),y={textures:[],min:[],max:[],resolution:[],intensity:[]},b=null,x=null,S=[],C=[],w=null;this.domElement=t,this.debug={checkShaderErrors:!0,diagnostics:{keywords:!1},onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=0,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let T=this,E=!1,D=null,O=null,k=null,A=null;this._outputColorSpace=vt;let j=0,ee=0,M=null,te=-1,N=null,P=new dn,ne=new dn,re=null,ie=new q(0),ae=0,oe=t.width,se=t.height,ce=1,ue=null,de=null,pe=new dn(0,0,oe,se),he=new dn(0,0,oe,se),be=!1,xe=new la,Se=new da,Ce=!1,we=!1,Te=new gn,Ee=new W,De=new dn,ke={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Me=!1;function Ne(){return M===null?ce:1}let I=n;function Pe(e,n){return t.getContext(e,n)}let Fe,Ie,L,Le,R,z,Re,ze,Be,Ve,He,Ue,We,Ge,Ke,qe,Je,Ye,Xe,Ze,Qe,$e,et;try{let e={alpha:!0,depth:r,stencil:i,antialias:o,premultipliedAlpha:s,preserveDrawingBuffer:c,powerPreference:l,failIfMajorPerformanceCaveat:u};if(`setAttribute`in t&&t.setAttribute(`data-engine`,`three.js r188`),t.addEventListener(`webglcontextlost`,rt,!1),t.addEventListener(`webglcontextrestored`,it,!1),t.addEventListener(`webglcontextcreationerror`,at,!1),I===null){let t=`webgl2`;if(I=Pe(t,e),I===null)throw Pe(t)?Error(`THREE.WebGLRenderer: Error creating WebGL context with your selected attributes.`):Error(`THREE.WebGLRenderer: Error creating WebGL context.`)}tt()}catch(e){throw t.removeEventListener(`webglcontextlost`,rt,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,at,!1),V(`WebGLRenderer: `+e.message),e}function tt(){Fe=new fl(I),Fe.init(),Qe=new Pd(I,Fe),Ie=new Zc(I,Fe,e,Qe),L=new Md(I,Fe),Ie.reversedDepthBuffer&&d&&L.buffers.depth.setReversed(!0),O=I.createFramebuffer(),k=I.createFramebuffer(),A=I.createFramebuffer(),Le=new hl(I),R=new fd,z=new Nd(I,Fe,L,R,Ie,Qe,Le),Re=new dl(T),ze=new Mc(I),$e=new Yc(I,ze),Be=new pl(I,ze,Le,$e),Ve=new _l(I,Be,ze,$e,Le),Ye=new gl(I,Ie,z),Ke=new Qc(R),He=new dd(T,Re,Fe,Ie,$e,Ke),Ue=new Vd(T,R),We=new gd,Ge=new Cd(Fe),Je=new Jc(T,Re,L,Ve,p,s),qe=new jd(T,Ve,Ie),et=new Hd(I,Le,Ie,L),Xe=new Xc(I,Fe,Le),Ze=new ml(I,Fe,Le),Le.programs=He.programs,T.capabilities=Ie,T.extensions=Fe,T.properties=R,T.renderLists=We,T.shadowMap=qe,T.state=L,T.info=Le}m!==1009&&(w=new yl(m,t.width,t.height,o,r,i));let nt=new Rd(T,I);this.xr=nt,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.loseContext()},this.forceContextRestore=function(){let e=Fe.get(`WEBGL_lose_context`);e&&e.restoreContext()},this.getPixelRatio=function(){return ce},this.setPixelRatio=function(e){e!==void 0&&e!==ce&&(ce=e,this.setSize(oe,se,!1))},this.getSize=function(e){return e.set(oe,se)},this.setSize=function(e,n,r=!0){nt.isPresenting?B(`WebGLRenderer: Can't change size while VR device is presenting.`):(oe=e,se=n,t.width=Math.floor(e*ce),t.height=Math.floor(n*ce),r===!0&&(t.style.width=e+`px`,t.style.height=n+`px`),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n))},this.getDrawingBufferSize=function(e){return e.set(oe*ce,se*ce).floor()},this.setDrawingBufferSize=function(e,n,r){oe=e,se=n,ce=r,t.width=Math.floor(e*r),t.height=Math.floor(n*r),w!==null&&w.setSize(t.width,t.height),this.setViewport(0,0,e,n)},this.setEffects=function(e){if(m===1009)V(`WebGLRenderer: setEffects() requires outputBufferType set to HalfFloatType or FloatType.`);else{if(e){for(let t=0;t<e.length;t++)if(e[t].isOutputPass===!0){B(`WebGLRenderer: OutputPass is not needed in setEffects(). Tone mapping and color space conversion are applied automatically.`);break}}w.setEffects(e||[])}},this.getCurrentViewport=function(e){return e.copy(P)},this.getViewport=function(e){return e.copy(pe)},this.setViewport=function(e,t,n,r){e.isVector4?pe.set(e.x,e.y,e.z,e.w):pe.set(e,t,n,r),L.viewport(P.copy(pe).multiplyScalar(Ne()).round())},this.getScissor=function(e){return e.copy(he)},this.setScissor=function(e,t,n,r){e.isVector4?he.set(e.x,e.y,e.z,e.w):he.set(e,t,n,r),L.scissor(ne.copy(he).multiplyScalar(Ne()).round())},this.getScissorTest=function(){return be},this.setScissorTest=function(e){L.setScissorTest(be=e)},this.setOpaqueSort=function(e){ue=e},this.setTransparentSort=function(e){de=e},this.getClearColor=function(e){return e.copy(Je.getClearColor())},this.setClearColor=function(){Je.setClearColor(...arguments)},this.getClearAlpha=function(){return Je.getClearAlpha()},this.setClearAlpha=function(){Je.setClearAlpha(...arguments)},this.clear=function(e=!0,t=!0,n=!0){let r=0;if(e){let e=!1;if(M!==null){let t=M.texture.format;e=h.has(t)}if(e){let e=M.texture.type,t=g.has(e),n=Je.getClearColor(),r=Je.getClearAlpha(),i=n.r,a=n.g,o=n.b;t?(_[0]=i,_[1]=a,_[2]=o,_[3]=r,I.clearBufferuiv(I.COLOR,0,_)):(v[0]=i,v[1]=a,v[2]=o,v[3]=r,I.clearBufferiv(I.COLOR,0,v))}else r|=I.COLOR_BUFFER_BIT}t&&(r|=I.DEPTH_BUFFER_BIT,this.state.buffers.depth.setMask(!0)),n&&(r|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(0xffffffff)),r!==0&&I.clear(r)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.setNodesHandler=function(e){e.setRenderer(this),D=e},this.dispose=function(){t.removeEventListener(`webglcontextlost`,rt,!1),t.removeEventListener(`webglcontextrestored`,it,!1),t.removeEventListener(`webglcontextcreationerror`,at,!1),w!==null&&w.dispose(),Je.dispose(),We.dispose(),Ge.dispose(),z.dispose(),R.dispose(),Re.dispose(),Ve.dispose(),Be.dispose(),$e.dispose(),et.dispose(),He.dispose(),nt.dispose(),nt.removeEventListener(`sessionstart`,ft),nt.removeEventListener(`sessionend`,pt),mt.stop()};function rt(e){e.preventDefault(),jt(`WebGLRenderer: Context Lost.`),E=!0}function it(){jt(`WebGLRenderer: Context Restored.`),E=!1;let e=Le.autoReset,t=qe.enabled,n=qe.autoUpdate,r=qe.needsUpdate,i=qe.type;tt(),Le.autoReset=e,qe.enabled=t,qe.autoUpdate=n,qe.needsUpdate=r,qe.type=i}function at(e){V(`WebGLRenderer: A WebGL context could not be created. Reason: `,e.statusMessage)}function ot(e){let t=e.target;t.removeEventListener(`dispose`,ot),st(t)}function st(e){ct(e),R.remove(e)}function ct(e){let t=R.get(e).programs;t!==void 0&&(t.forEach(function(e){He.releaseProgram(e)}),(e.isShaderMaterial||e.isNodeMaterial)&&He.releaseShaderCache(e))}this.renderBufferDirect=function(e,t,n,r,i,a){t===null&&(t=ke);let o=i.isMesh&&i.matrixWorld.determinantAffine()<0,s=Dt(e,t,n,r,i);L.setMaterial(r,o);let c=n.index,l=1;if(r.wireframe===!0){if(c=Be.getWireframeAttribute(n),c===void 0)return;l=2}let u=n.drawRange,d=n.attributes.position,f=u.start*l,p=(u.start+u.count)*l;a!==null&&(f=Math.max(f,a.start*l),p=Math.min(p,(a.start+a.count)*l)),c===null?d!=null&&(f=Math.max(f,0),p=Math.min(p,d.count)):(f=Math.max(f,0),p=Math.min(p,c.count));let m=p-f;if(m<0||m===1/0)return;$e.setup(i,r,s,n,c);let h,g=Xe;if(c!==null&&(h=ze.get(c),g=Ze,g.setIndex(h)),i.isMesh)r.wireframe===!0?(L.setLineWidth(r.wireframeLinewidth*Ne()),g.setMode(I.LINES)):g.setMode(I.TRIANGLES);else if(i.isLine){let e=r.linewidth;e===void 0&&(e=1),L.setLineWidth(e*Ne()),i.isLineSegments?g.setMode(I.LINES):i.isLineLoop?g.setMode(I.LINE_LOOP):g.setMode(I.LINE_STRIP)}else i.isPoints?g.setMode(I.POINTS):i.isSprite&&g.setMode(I.TRIANGLES);if(i.isBatchedMesh){if(Fe.get(`WEBGL_multi_draw`))g.renderMultiDraw(i._multiDrawStarts,i._multiDrawCounts,i._multiDrawCount);else{let e=i._multiDrawStarts,t=i._multiDrawCounts,n=i._multiDrawCount,a=c?ze.get(c).bytesPerElement:1,o=R.get(r).currentProgram.getUniforms();for(let r=0;r<n;r++)o.setValue(I,`_gl_DrawID`,r),g.render(e[r]/a,t[r])}}else if(i.isInstancedMesh)g.renderInstances(f,m,i.count);else if(n.isInstancedBufferGeometry){let e=n._maxInstanceCount===void 0?1/0:n._maxInstanceCount,t=Math.min(n.instanceCount,e);g.renderInstances(f,m,t)}else g.render(f,m)};function lt(e,t,n,r){D!==null&&e.isNodeMaterial&&D.setObject(r,e),Ce===!0&&Ke.setState(e,n,!1),e.transparent===!0&&e.side===2&&e.forceSinglePass===!1?(e.side=1,e.needsUpdate=!0,St(e,t,r),e.side=0,e.needsUpdate=!0,St(e,t,r),e.side=2):St(e,t,r)}this.compile=function(e,t,n=null){n===null&&(n=e),D!==null&&D.renderStart(e,t,n),x=Ge.get(n),x.init(t),C.push(x),n.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),e!==n&&e.traverseVisible(function(e){e.isLight&&e.layers.test(t.layers)&&(x.pushLight(e),e.castShadow&&x.pushShadow(e))}),x.setupLights(),D!==null&&D.updateLights(x.state.lightsArray),we=this.localClippingEnabled,Ce=Ke.init(this.clippingPlanes,we),Ce===!0&&Ke.setGlobalState(this.clippingPlanes,t),D!==null&&qe.render(x.state.shadowsArray,n,t);let r=new Set;return e.traverse(function(e){if(!(e.isMesh||e.isPoints||e.isLine||e.isSprite))return;let i=e.material;if(i){if(Array.isArray(i))for(let a=0;a<i.length;a++){let o=i[a];lt(o,n,t,e),r.add(o)}else lt(i,n,t,e),r.add(i)}}),x=C.pop(),D!==null&&D.renderEnd(),r},this.compileAsync=function(e,t,n=null){let r=this.compile(e,t,n);return new Promise(t=>{function n(){r.forEach(function(e){let t=R.get(e).currentProgram;(t===void 0||t.isReady())&&r.delete(e)}),r.size===0?t(e):setTimeout(n,10)}Fe.get(`KHR_parallel_shader_compile`)===null?setTimeout(n,10):n()})};let ut=null;function dt(e){ut&&ut(e)}function ft(){mt.stop()}function pt(){mt.start()}let mt=new jc;mt.setAnimationLoop(dt),typeof self<`u`&&mt.setContext(self),this.setAnimationLoop=function(e){ut=e,nt.setAnimationLoop(e),e===null?mt.stop():mt.start()},nt.addEventListener(`sessionstart`,ft),nt.addEventListener(`sessionend`,pt),this.render=function(e,t){if(t!==void 0&&t.isCamera!==!0){V(`WebGLRenderer.render: camera is not an instance of THREE.Camera.`);return}if(E===!0)return;D!==null&&D.renderStart(e,t);let n=nt.enabled===!0&&nt.isPresenting===!0,r=w!==null&&(M===null||n)&&w.begin(T,M);if(e.matrixWorldAutoUpdate===!0&&e.updateMatrixWorld(),t.parent===null&&t.matrixWorldAutoUpdate===!0&&t.updateMatrixWorld(),nt.enabled===!0&&nt.isPresenting===!0&&(w===null||w.isCompositing()===!1)&&(nt.cameraAutoUpdate===!0&&nt.updateCamera(t),t=nt.getCamera()),e.isScene===!0&&e.onBeforeRender(T,e,t,M),x=Ge.get(e,C.length),x.init(t),x.state.textureUnits=z.getTextureUnits(),C.push(x),Te.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),t.isArrayCamera?Se.setFromArrayCamera(t):xe.setFromProjectionMatrix(Te,Tt,t.reversedDepth),we=this.localClippingEnabled,Ce=Ke.init(this.clippingPlanes,we),b=We.get(e,S.length),b.init(),S.push(b),this.info.render.frame++,nt.enabled===!0&&nt.isPresenting===!0){let e=T.xr.getDepthSensingMesh();e!==null&&ht(e,t,-1/0,T.sortObjects)}ht(e,t,0,T.sortObjects),b.finish(),D!==null&&D.updateLights(x.state.lightsArray),T.sortObjects===!0&&b.sort(ue,de),Me=nt.enabled===!1||nt.isPresenting===!1||nt.hasDepthSensing()===!1,Me&&Je.addToRenderList(b,e),this.info.autoReset===!0&&this.info.reset(),Ce===!0&&Ke.beginShadows();let i=x.state.shadowsArray;if(qe.render(i,e,t),Ce===!0&&Ke.endShadows(),(r&&w.hasRenderPass())===!1){let n=b.opaque,r=b.transmissive;if(x.setupLights(),t.isArrayCamera){let i=t.cameras;if(r.length>0)for(let t=0,a=i.length;t<a;t++)_t(n,r,e,i[t]);Me&&Je.render(e);for(let t=0,n=i.length;t<n;t++){let n=i[t];gt(b,e,n,n.viewport)}}else r.length>0&&_t(n,r,e,t),Me&&Je.render(e),gt(b,e,t)}M!==null&&ee===0&&(z.updateMultisampleRenderTarget(M),z.updateRenderTargetMipmap(M)),r&&w.end(T),e.isScene===!0&&e.onAfterRender(T,e,t),$e.resetDefaultState(),te=-1,N=null,C.pop(),C.length>0?(x=C[C.length-1],z.setTextureUnits(x.state.textureUnits),Ce===!0&&Ke.setGlobalState(T.clippingPlanes,x.state.camera)):x=null,S.pop(),b=S.length>0?S[S.length-1]:null,D!==null&&D.renderEnd()};function ht(e,t,n,r){if(e.visible===!1)return;if(e.layers.test(t.layers)){if(e.isGroup)n=e.renderOrder;else if(e.isLOD)e.autoUpdate===!0&&e.update(t);else if(e.isLight)x.pushLight(e),e.castShadow&&x.pushShadow(e);else if(e.isSprite){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){r&&De.setFromMatrixPosition(e.matrixWorld).applyMatrix4(Te);let i=Ve.update(e),a=e.material;a.visible&&b.push(e,i,a,n,De.z,null,t)}}else if(e.isMesh||e.isLine||e.isPoints){let i=t.isArrayCamera?Se:xe;if(!e.frustumCulled||e.intersectsFrustum(i)){let i=Ve.update(e),a=e.material;if(r&&(e.boundingSphere===void 0?(i.boundingSphere===null&&i.computeBoundingSphere(),De.copy(i.boundingSphere.center)):(e.boundingSphere===null&&e.computeBoundingSphere(),De.copy(e.boundingSphere.center)),De.applyMatrix4(e.matrixWorld).applyMatrix4(Te)),Array.isArray(a)){let r=i.groups;for(let o=0,s=r.length;o<s;o++){let s=r[o],c=a[s.materialIndex];c&&c.visible&&b.push(e,i,c,n,De.z,s,t)}}else a.visible&&b.push(e,i,a,n,De.z,null,t)}}}let i=e.children;for(let e=0,a=i.length;e<a;e++)ht(i[e],t,n,r)}function gt(e,t,n,r){let{opaque:i,transmissive:a,transparent:o}=e;x.setupLightsView(n),Ce===!0&&Ke.setGlobalState(T.clippingPlanes,n),r&&L.viewport(P.copy(r)),i.length>0&&yt(i,t,n),a.length>0&&yt(a,t,n),o.length>0&&yt(o,t,n),L.buffers.depth.setTest(!0),L.buffers.depth.setMask(!0),L.buffers.color.setMask(!0),L.setPolygonOffset(!1)}function _t(e,t,n,r){if((n.isScene===!0?n.overrideMaterial:null)!==null)return;if(x.state.transmissionRenderTarget[r.id]===void 0){let e=Fe.has(`EXT_color_buffer_half_float`)||Fe.has(`EXT_color_buffer_float`);x.state.transmissionRenderTarget[r.id]=new pn(1,1,{generateMipmaps:!0,type:e?ge:F,minFilter:le,samples:Math.max(4,Ie.samples),stencilBuffer:i,resolveDepthBuffer:!1,resolveStencilBuffer:!1,storeMultisampledDepthBuffer:!1,storeMultisampledStencilBuffer:!1,colorSpace:K.workingColorSpace})}let a=x.state.transmissionRenderTarget[r.id],o=r.viewport||P;a.setSize(o.z*T.transmissionResolutionScale,o.w*T.transmissionResolutionScale);let s=T.getRenderTarget(),c=T.getActiveCubeFace(),l=T.getActiveMipmapLevel();T.setRenderTarget(a),T.getClearColor(ie),ae=T.getClearAlpha(),ae<1&&T.setClearColor(0xffffff,.5),T.clear(),Me&&Je.render(n);let u=T.toneMapping;T.toneMapping=0;let d=r.viewport;if(r.viewport!==void 0&&(r.viewport=void 0),x.setupLightsView(r),Ce===!0&&Ke.setGlobalState(T.clippingPlanes,r),yt(e,n,r),z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a),Fe.has(`WEBGL_multisampled_render_to_texture`)===!1){let e=!1;for(let i=0,a=t.length;i<a;i++){let{object:a,geometry:o,material:s,group:c}=t[i];if(s.side===2&&a.layers.test(r.layers)){let t=s.side;s.side=1,s.needsUpdate=!0,bt(a,n,r,o,s,c),s.side=t,s.needsUpdate=!0,e=!0}}e===!0&&(z.updateMultisampleRenderTarget(a),z.updateRenderTargetMipmap(a))}T.setRenderTarget(s,c,l),T.setClearColor(ie,ae),d!==void 0&&(r.viewport=d),T.toneMapping=u}function yt(e,t,n){let r=t.isScene===!0?t.overrideMaterial:null;for(let i=0,a=e.length;i<a;i++){let a=e[i],{object:o,geometry:s,group:c}=a,l=a.material;l.allowOverride===!0&&r!==null&&(l=r),o.layers.test(n.layers)&&bt(o,t,n,s,l,c)}}function bt(e,t,n,r,i,a){D!==null&&i.isNodeMaterial&&D.setObject(e,i),e.onBeforeRender(T,t,n,r,i,a),e.modelViewMatrix.multiplyMatrices(n.matrixWorldInverse,e.matrixWorld),e.normalMatrix.getNormalMatrix(e.modelViewMatrix),i.onBeforeRender(T,t,n,r,e,a),i.transparent===!0&&i.side===2&&i.forceSinglePass===!1?(i.side=1,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=0,i.needsUpdate=!0,T.renderBufferDirect(n,t,r,i,e,a),i.side=2):T.renderBufferDirect(n,t,r,i,e,a),e.onAfterRender(T,t,n,r,i,a)}function xt(e){let t=0;for(let n of e)n.texture!==null&&t++;return t}function St(e,t,n){t.isScene!==!0&&(t=ke);let r=R.get(e),i=x.state.lights,a=x.state.shadowsArray,o=i.state.version,s=He.getParameters(e,i.state,a,t,n,x.state.lightProbeGridArray),c=He.getProgramCacheKey(s),l=r.programs;r.environment=e.isMeshStandardMaterial||e.isMeshLambertMaterial||e.isMeshPhongMaterial?t.environment:null,r.fog=t.fog;let u=e.isMeshStandardMaterial||e.isMeshLambertMaterial&&!e.envMap||e.isMeshPhongMaterial&&!e.envMap;r.envMap=Re.get(e.envMap||r.environment,u),r.envMapRotation=r.environment!==null&&e.envMap===null?t.environmentRotation:e.envMapRotation,l===void 0&&(e.addEventListener(`dispose`,ot),l=new Map,r.programs=l,r.programVariants=new Map);let d=l.get(c);if(d!==void 0){if(r.currentProgram===d&&r.lightsStateVersion===o)return Et(e,s),d}else s.uniforms=He.getUniforms(e),D!==null&&e.isNodeMaterial&&D.build(e,n,s),e.onBeforeCompile(s,T),d=He.acquireProgram(s,c),l.set(c,d),r.uniforms=s.uniforms;let f=r.uniforms;return(!e.isShaderMaterial&&!e.isRawShaderMaterial||e.clipping===!0)&&(f.clippingPlanes=Ke.uniform),Et(e,s),r.needsLights=At(e),r.lightsStateVersion=o,r.needsLights&&(f.ambientLightColor.value=i.state.ambient,f.sunLights.value=i.state.sun,f.sunLightShadows.value=i.state.sunShadow,f.directionalLights.value=i.state.directional,f.directionalLightShadows.value=i.state.directionalShadow,f.spotLights.value=i.state.spot,f.spotLightShadows.value=i.state.spotShadow,f.rectAreaLights.value=i.state.rectArea,f.ltc_1.value=i.state.rectAreaLTC1,f.ltc_2.value=i.state.rectAreaLTC2,f.pointLights.value=i.state.point,f.pointLightShadows.value=i.state.pointShadow,f.hemisphereLights.value=i.state.hemi,f.sunShadowMatrix.value=i.state.sunShadowMatrix,f.sunShadowCascade.value=i.state.sunShadowCascade,f.directionalShadowMatrix.value=i.state.directionalShadowMatrix,f.spotLightMatrix.value=i.state.spotLightMatrix,f.spotLightMap.value=i.state.spotLightMap,f.pointShadowMatrix.value=i.state.pointShadowMatrix),r.numLightProbeGrids=xt(x.state.lightProbeGridArray),r.currentProgram=d,r.uniformsList=null,d}function Ct(e,t,n,r,i){let a=R.get(e),o=a.currentProgram.id+`,`+r+`,`+i,s=a.programVariants.get(o);return s===void 0?(s=St(e,t,n),a.programVariants.set(o,s)):(a.currentProgram=s,a.uniformsList=null,a.outputColorSpace=r,a.toneMapping=i),s}function wt(e){if(e.uniformsList===null){let t=e.currentProgram.getUniforms();e.uniformsList=Ou.seqWithValue(t.seq,e.uniforms)}return e.uniformsList}function Et(e,t){let n=R.get(e);n.outputColorSpace=t.outputColorSpace,n.batching=t.batching,n.batchingColor=t.batchingColor,n.instancing=t.instancing,n.instancingColor=t.instancingColor,n.instancingMorph=t.instancingMorph,n.skinning=t.skinning,n.morphTargets=t.morphTargets,n.morphNormals=t.morphNormals,n.morphColors=t.morphColors,n.morphTargetsCount=t.morphTargetsCount,n.numClippingPlanes=t.numClippingPlanes,n.numIntersection=t.numClipIntersection,n.vertexAlphas=t.vertexAlphas,n.vertexTangents=t.vertexTangents,n.toneMapping=t.toneMapping}function Dt(e,t,n,r,i){t.isScene!==!0&&(t=ke),z.resetTextureUnits();let a=t.fog,o=r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial?t.environment:null,s=M===null?T.outputColorSpace:M.isXRRenderTarget===!0?M.texture.colorSpace:K.workingColorSpace,c=r.isMeshStandardMaterial||r.isMeshLambertMaterial&&!r.envMap||r.isMeshPhongMaterial&&!r.envMap,l=Re.get(r.envMap||o,c),u=r.vertexColors===!0&&!!n.attributes.color&&n.attributes.color.itemSize===4,d=!!n.attributes.tangent&&(!!r.normalMap||r.anisotropy>0),f=!!n.morphAttributes.position,p=!!n.morphAttributes.normal,m=!!n.morphAttributes.color,h=0;r.toneMapped&&(M===null||M.isXRRenderTarget===!0)&&(h=T.toneMapping);let g=n.morphAttributes.position||n.morphAttributes.normal||n.morphAttributes.color,_=g===void 0?0:g.length,v=R.get(r),b=x.state.lights;if(Ce===!0&&(we===!0||e!==N)){let t=e===N&&r.id===te;Ke.setState(r,e,t)}let S=!1,C=!1;r.version===v.__version?v.needsLights&&v.lightsStateVersion!==b.state.version||i.isBatchedMesh&&v.batching===!1||!i.isBatchedMesh&&v.batching===!0||i.isBatchedMesh&&v.batchingColor===!0&&i._colorsTexture===null||i.isBatchedMesh&&v.batchingColor===!1&&i._colorsTexture!==null||i.isInstancedMesh&&v.instancing===!1||!i.isInstancedMesh&&v.instancing===!0||i.isSkinnedMesh&&v.skinning===!1||!i.isSkinnedMesh&&v.skinning===!0||i.isInstancedMesh&&v.instancingColor===!0&&i.instanceColor===null||i.isInstancedMesh&&v.instancingColor===!1&&i.instanceColor!==null||i.isInstancedMesh&&v.instancingMorph===!0&&i.morphTexture===null||i.isInstancedMesh&&v.instancingMorph===!1&&i.morphTexture!==null?S=!0:v.envMap===l?r.fog===!0&&v.fog!==a||v.numClippingPlanes!==void 0&&(v.numClippingPlanes!==Ke.numPlanes||v.numIntersection!==Ke.numIntersection)?S=!0:v.vertexAlphas===u&&v.vertexTangents===d&&v.morphTargets===f&&v.morphNormals===p&&v.morphColors===m&&v.morphTargetsCount===_&&v.numLightProbeGrids===xt(x.state.lightProbeGridArray)?(v.outputColorSpace!==s||v.toneMapping!==h)&&(C=!0):S=!0:S=!0:(S=!0,v.__version=r.version);let w=v.currentProgram;(S===!0||C===!0)&&(w=C===!0?Ct(r,t,i,s,h):St(r,t,i),D&&r.isNodeMaterial&&D.onUpdateProgram(r,w,v));let E=!1,O=!1,k=!1,A=w.getUniforms(),j=v.uniforms;if(L.useProgram(w.program)&&(E=!0,O=!0,k=!0),r.id!==te&&(te=r.id,O=!0),E||N!==e){L.buffers.depth.getReversed()&&e.reversedDepth!==!0&&(e._reversedDepth=!0,e.updateProjectionMatrix()),A.setValue(I,`projectionMatrix`,e.projectionMatrix),A.setValue(I,`viewMatrix`,e.matrixWorldInverse);let t=A.map.cameraPosition;t!==void 0&&t.setValue(I,Ee.setFromMatrixPosition(e.matrixWorld)),Ie.logarithmicDepthBuffer&&A.setValue(I,`logDepthBufFC`,2/(Math.log(e.far+1)/Math.LN2)),(r.isMeshPhongMaterial||r.isMeshToonMaterial||r.isMeshLambertMaterial||r.isMeshBasicMaterial||r.isMeshStandardMaterial||r.isShaderMaterial)&&A.setValue(I,`isOrthographic`,e.isOrthographicCamera===!0),N!==e&&(N=e,O=!0,k=!0)}if(v.needsLights&&(b.state.sunShadowMap.length>0&&A.setValue(I,`sunShadowMap`,b.state.sunShadowMap,z),b.state.directionalShadowMap.length>0&&A.setValue(I,`directionalShadowMap`,b.state.directionalShadowMap,z),b.state.spotShadowMap.length>0&&A.setValue(I,`spotShadowMap`,b.state.spotShadowMap,z),b.state.pointShadowMap.length>0&&A.setValue(I,`pointShadowMap`,b.state.pointShadowMap,z)),i.isSkinnedMesh){A.setOptional(I,i,`bindMatrix`),A.setOptional(I,i,`bindMatrixInverse`);let e=i.skeleton;e&&(e.boneTexture===null&&e.computeBoneTexture(),A.setValue(I,`boneTexture`,e.boneTexture,z))}i.isBatchedMesh&&(A.setOptional(I,i,`batchingTexture`),A.setValue(I,`batchingTexture`,i._matricesTexture,z),A.setOptional(I,i,`batchingIdTexture`),A.setValue(I,`batchingIdTexture`,i._indirectTexture,z),A.setOptional(I,i,`batchingColorTexture`),i._colorsTexture!==null&&A.setValue(I,`batchingColorTexture`,i._colorsTexture,z));let ee=n.morphAttributes;if((ee.position!==void 0||ee.normal!==void 0||ee.color!==void 0)&&Ye.update(i,n,w),(O||v.receiveShadow!==i.receiveShadow)&&(v.receiveShadow=i.receiveShadow,A.setValue(I,`receiveShadow`,i.receiveShadow)),(r.isMeshStandardMaterial||r.isMeshLambertMaterial||r.isMeshPhongMaterial)&&r.envMap===null&&t.environment!==null&&(j.envMapIntensity.value=t.environmentIntensity),j.dfgLUT!==void 0&&(j.dfgLUT.value=Gd()),O){if(A.setValue(I,`toneMappingExposure`,T.toneMappingExposure),v.needsLights&&Ot(j,k),a&&r.fog===!0&&Ue.refreshFogUniforms(j,a),Ue.refreshMaterialUniforms(j,r,ce,se,x.state.transmissionRenderTarget[e.id]),v.needsLights&&v.numLightProbeGrids>0){let e=y,t=0;for(let n of x.state.lightProbeGridArray)n.texture!==null&&(e.textures[t]=n.texture,e.min[t]=n.boundingBox.min,e.max[t]=n.boundingBox.max,e.resolution[t]=n.resolution,e.intensity[t]=n.intensity,t++);for(let n in e)e[n].length=t;j.probesSH.value=e.textures,j.probesMin.value=e.min,j.probesMax.value=e.max,j.probesResolution.value=e.resolution,j.probesIntensity.value=e.intensity}Ou.upload(I,wt(v),j,z)}if(r.isShaderMaterial&&r.uniformsNeedUpdate===!0&&(Ou.upload(I,wt(v),j,z),r.uniformsNeedUpdate=!1),r.isSpriteMaterial&&A.setValue(I,`center`,i.center),A.setValue(I,`modelViewMatrix`,i.modelViewMatrix),A.setValue(I,`normalMatrix`,i.normalMatrix),A.setValue(I,`modelMatrix`,i.matrixWorld),r.uniformsGroups!==void 0){let e=r.uniformsGroups;for(let t=0,n=e.length;t<n;t++){let n=e[t];et.update(n,w),et.bind(n,w)}}return w}function Ot(e,t){e.ambientLightColor.needsUpdate=t,e.sunLights.needsUpdate=t,e.sunLightShadows.needsUpdate=t,e.directionalLights.needsUpdate=t,e.directionalLightShadows.needsUpdate=t,e.pointLights.needsUpdate=t,e.pointLightShadows.needsUpdate=t,e.spotLights.needsUpdate=t,e.spotLightShadows.needsUpdate=t,e.rectAreaLights.needsUpdate=t,e.hemisphereLights.needsUpdate=t}function At(e){return e.isMeshLambertMaterial||e.isMeshToonMaterial||e.isMeshPhongMaterial||e.isMeshStandardMaterial||e.isShadowMaterial||e.isShaderMaterial&&e.lights===!0}this.getActiveCubeFace=function(){return j},this.getActiveMipmapLevel=function(){return ee},this.getRenderTarget=function(){return M},this.setRenderTargetTextures=function(e,t,n){let r=R.get(e);r.__autoAllocateDepthBuffer=e.resolveDepthBuffer===!1,r.__autoAllocateDepthBuffer===!1&&(r.__useRenderToTexture=!1),R.get(e.texture).__webglTexture=t,R.get(e.depthTexture).__webglTexture=r.__autoAllocateDepthBuffer?void 0:n,r.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(e,t){let n=R.get(e);n.__webglFramebuffer=t,n.__useDefaultFramebuffer=t===void 0},this.setRenderTarget=function(e,t=0,n=0){M=e,j=t,ee=n;let r=null,i=!1,a=!1;if(e){let o=R.get(e);if(o.__useDefaultFramebuffer!==void 0){L.bindFramebuffer(I.FRAMEBUFFER,o.__webglFramebuffer),P.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest,L.viewport(P),L.scissor(ne),L.setScissorTest(re),te=-1;return}if(o.__webglFramebuffer===void 0)z.setupRenderTarget(e);else if(o.__hasExternalTextures)z.rebindTextures(e,R.get(e.texture).__webglTexture,R.get(e.depthTexture).__webglTexture);else if(e.depthBuffer){let t=e.depthTexture;if(o.__boundDepthTexture!==t){if(t!==null&&R.has(t)&&(e.width!==t.image.width||e.height!==t.image.height))throw Error(`THREE.WebGLRenderer: Attached DepthTexture is initialized to the incorrect size.`);z.setupDepthRenderbuffer(e)}}let s=e.texture;(s.isData3DTexture||s.isDataArrayTexture||s.isCompressedArrayTexture)&&(a=!0);let c=R.get(e).__webglFramebuffer;e.isWebGLCubeRenderTarget?(r=Array.isArray(c[t])?c[t][n]:c[t],i=!0):r=e.samples>0&&z.useMultisampledRTT(e)===!1?R.get(e).__webglMultisampledFramebuffer:Array.isArray(c)?c[n]:c,P.copy(e.viewport),ne.copy(e.scissor),re=e.scissorTest}else P.copy(pe).multiplyScalar(ce).round(),ne.copy(he).multiplyScalar(ce).round(),re=be;if(n!==0&&(r=O),L.bindFramebuffer(I.FRAMEBUFFER,r)&&L.drawBuffers(e,r),L.viewport(P),L.scissor(ne),L.setScissorTest(re),i){let r=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+t,r.__webglTexture,n)}else if(a){let r=t;for(let t=0;t<e.textures.length;t++){let i=R.get(e.textures[t]);I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0+t,i.__webglTexture,n,r)}}else if(e!==null&&n!==0){let t=R.get(e.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,t.__webglTexture,n)}te=-1};function Mt(e){let t=R.get(e);return(t.__readFormat!==e.format||t.__readType!==e.type)&&(t.__readFormat=e.format,t.__readType=e.type,t.__formatReadable=Ie.textureFormatReadable(e.format),t.__typeReadable=Ie.textureTypeReadable(e.type)),t}this.readRenderTargetPixels=function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget)){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);return}let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);try{let o=e.textures[s],c=o.format,l=o.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let u=Mt(o);if(u.__formatReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.`);return}if(u.__typeReadable===!1){V(`WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.`);return}t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i&&I.readPixels(t,n,r,i,Qe.convert(c),Qe.convert(l),a)}finally{L.bindFramebuffer(I.READ_FRAMEBUFFER,o)}}},this.readRenderTargetPixelsAsync=async function(e,t,n,r,i,a,o,s=0){if(!(e&&e.isWebGLRenderTarget))throw Error(`THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.`);let c=R.get(e).__webglFramebuffer;if(e.isWebGLCubeRenderTarget&&o!==void 0&&(c=c[o]),Array.isArray(c)&&(c=c[0]),c){if(t>=0&&t<=e.width-r&&n>=0&&n<=e.height-i){let o=L.getBoundFramebuffer(I.READ_FRAMEBUFFER);L.bindFramebuffer(I.READ_FRAMEBUFFER,c);let l=e.textures[s],u=l.format,d=l.type;e.textures.length>1&&I.readBuffer(I.COLOR_ATTACHMENT0+s);let f=Mt(l);if(f.__formatReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.`);if(f.__typeReadable===!1)throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.`);let p=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.bufferData(I.PIXEL_PACK_BUFFER,a.byteLength,I.STREAM_READ),I.readPixels(t,n,r,i,Qe.convert(u),Qe.convert(d),0),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),L.bindFramebuffer(I.READ_FRAMEBUFFER,o);let m=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Pt(I,m,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,p),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,a),I.bindBuffer(I.PIXEL_PACK_BUFFER,null),I.deleteBuffer(p),I.deleteSync(m),a}throw Error(`THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.`)}},this.copyFramebufferToTexture=function(e,t=null,n=0){let r=2**-n,i=Math.floor(e.image.width*r),a=Math.floor(e.image.height*r),o=t===null?0:t.x,s=t===null?0:t.y;z.setTexture2D(e,0),L.activeTexture(I.TEXTURE0),I.copyTexSubImage2D(I.TEXTURE_2D,n,0,0,o,s,i,a),L.unbindTexture()},this.copyTextureToTexture=function(e,t,n=null,r=null,i=0,a=0){let o,s,c,l,u,d,f,p,m,h=e.isCompressedTexture?e.mipmaps[a]:e.image;if(n!==null)o=n.max.x-n.min.x,s=n.max.y-n.min.y,c=n.isBox3?n.max.z-n.min.z:1,l=n.min.x,u=n.min.y,d=n.isBox3?n.min.z:0;else{let t=2**-i;o=Math.floor(e.width*t),s=Math.floor(e.height*t),c=e.isDataArrayTexture?h.depth:e.isData3DTexture?Math.floor(h.depth*t):1,l=0,u=0,d=0}r===null?(f=0,p=0,m=0):(f=r.x,p=r.y,m=r.z);let g=Qe.convert(t.format),_=Qe.convert(t.type),v;t.isData3DTexture?(z.setTexture3D(t,0),v=I.TEXTURE_3D):t.isDataArrayTexture||t.isCompressedArrayTexture?(z.setTexture2DArray(t,0),v=I.TEXTURE_2D_ARRAY):(z.setTexture2D(t,0),v=I.TEXTURE_2D),L.activeTexture(I.TEXTURE0),L.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,t.flipY),L.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,t.premultiplyAlpha),L.pixelStorei(I.UNPACK_ALIGNMENT,t.unpackAlignment);let y=L.getParameter(I.UNPACK_ROW_LENGTH),b=L.getParameter(I.UNPACK_IMAGE_HEIGHT),x=L.getParameter(I.UNPACK_SKIP_PIXELS),S=L.getParameter(I.UNPACK_SKIP_ROWS),C=L.getParameter(I.UNPACK_SKIP_IMAGES);L.pixelStorei(I.UNPACK_ROW_LENGTH,h.width),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,h.height),L.pixelStorei(I.UNPACK_SKIP_PIXELS,l),L.pixelStorei(I.UNPACK_SKIP_ROWS,u),L.pixelStorei(I.UNPACK_SKIP_IMAGES,d);let w=e.isDataArrayTexture||e.isData3DTexture,T=t.isDataArrayTexture||t.isData3DTexture;if(e.isDepthTexture){let n=R.get(e),r=R.get(t),h=R.get(n.__renderTarget),g=R.get(r.__renderTarget);L.bindFramebuffer(I.READ_FRAMEBUFFER,h.__webglFramebuffer),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,g.__webglFramebuffer);for(let n=0;n<c;n++)w&&(I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(e).__webglTexture,i,d+n),I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,R.get(t).__webglTexture,a,m+n)),I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.DEPTH_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else if(i!==0||e.isRenderTargetTexture||R.has(e)){let n=R.get(e),r=R.get(t);L.bindFramebuffer(I.READ_FRAMEBUFFER,k),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,A);for(let e=0;e<c;e++)w?I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,n.__webglTexture,i,d+e):I.framebufferTexture2D(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,n.__webglTexture,i),T?I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,r.__webglTexture,a,m+e):I.framebufferTexture2D(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_2D,r.__webglTexture,a),i===0?T?I.copyTexSubImage3D(v,a,f,p,m+e,l,u,o,s):I.copyTexSubImage2D(v,a,f,p,l,u,o,s):I.blitFramebuffer(l,u,l+o,u+s,f,p,f+o,p+s,I.COLOR_BUFFER_BIT,I.NEAREST);L.bindFramebuffer(I.READ_FRAMEBUFFER,null),L.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else T?e.isDataTexture||e.isData3DTexture?I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h.data):t.isCompressedArrayTexture?I.compressedTexSubImage3D(v,a,f,p,m,h.width,h.height,c,g,h.data):I.texSubImage3D(v,a,f,p,m,o,s,c,g,_,h):e.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h.data):e.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,a,f,p,h.width,h.height,g,h.data):I.texSubImage2D(I.TEXTURE_2D,a,f,p,o,s,g,_,h);L.pixelStorei(I.UNPACK_ROW_LENGTH,y),L.pixelStorei(I.UNPACK_IMAGE_HEIGHT,b),L.pixelStorei(I.UNPACK_SKIP_PIXELS,x),L.pixelStorei(I.UNPACK_SKIP_ROWS,S),L.pixelStorei(I.UNPACK_SKIP_IMAGES,C),a===0&&t.generateMipmaps===!0&&t.mipmapsAutoUpdate===!0&&I.generateMipmap(v),L.unbindTexture()},this.initRenderTarget=function(e){R.get(e).__webglFramebuffer===void 0&&z.setupRenderTarget(e)},this.initTexture=function(e){e.isCubeTexture?z.setTextureCube(e,0):e.isData3DTexture?z.setTexture3D(e,0):e.isDataArrayTexture||e.isCompressedArrayTexture?z.setTexture2DArray(e,0):z.setTexture2D(e,0),L.unbindTexture()},this.resetState=function(){j=0,ee=0,M=null,L.reset(),$e.reset()},typeof __THREE_DEVTOOLS__<`u`&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent(`observe`,{detail:this}))}get coordinateSystem(){return Tt}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=K._getDrawingBufferColorSpace(e),t.unpackColorSpace=K._getUnpackColorSpace()}},qd=new W;function Jd(e,t,n,r,i,a){let o=2*Math.PI*i/4,s=Math.max(a-2*i,0),c=Math.PI/4;qd.copy(t),qd[r]=0,qd.normalize();let l=.5*o/(o+s),u=1-qd.angleTo(e)/c;return Math.sign(qd[n])===1?u*l:s/(o+s)+l+l*(1-u)}var Yd=class e extends wa{constructor(e=1,t=1,n=1,r=2,i=.1){let a=r*2+1;if(i=Math.min(e/2,t/2,n/2,i),super(1,1,1,a,a,a),this.type=`RoundedBoxGeometry`,this.parameters={width:e,height:t,depth:n,segments:r,radius:i},a===1)return;let o=this.toNonIndexed();this.index=null,this.attributes.position=o.attributes.position,this.attributes.normal=o.attributes.normal,this.attributes.uv=o.attributes.uv;let s=new W,c=new W,l=new W(e,t,n).divideScalar(2).subScalar(i),u=this.attributes.position.array,d=this.attributes.normal.array,f=this.attributes.uv.array,p=u.length/6,m=new W,h=.5/a;for(let r=0,a=0;r<u.length;r+=3,a+=2)switch(s.fromArray(u,r),c.copy(s),c.x-=Math.sign(c.x)*h,c.y-=Math.sign(c.y)*h,c.z-=Math.sign(c.z)*h,c.normalize(),u[r+0]=l.x*Math.sign(s.x)+c.x*i,u[r+1]=l.y*Math.sign(s.y)+c.y*i,u[r+2]=l.z*Math.sign(s.z)+c.z*i,d[r+0]=c.x,d[r+1]=c.y,d[r+2]=c.z,Math.floor(r/p)){case 0:m.set(1,0,0),f[a+0]=Jd(m,c,`z`,`y`,i,n),f[a+1]=1-Jd(m,c,`y`,`z`,i,t);break;case 1:m.set(-1,0,0),f[a+0]=1-Jd(m,c,`z`,`y`,i,n),f[a+1]=1-Jd(m,c,`y`,`z`,i,t);break;case 2:m.set(0,1,0),f[a+0]=1-Jd(m,c,`x`,`z`,i,e),f[a+1]=Jd(m,c,`z`,`x`,i,n);break;case 3:m.set(0,-1,0),f[a+0]=1-Jd(m,c,`x`,`z`,i,e),f[a+1]=1-Jd(m,c,`z`,`x`,i,n);break;case 4:m.set(0,0,1),f[a+0]=1-Jd(m,c,`x`,`y`,i,e),f[a+1]=1-Jd(m,c,`y`,`x`,i,t);break;case 5:m.set(0,0,-1),f[a+0]=Jd(m,c,`x`,`y`,i,e),f[a+1]=1-Jd(m,c,`y`,`x`,i,t)}}static fromJSON(t){return new e(t.width,t.height,t.depth,t.segments,t.radius)}};function Xd(e,t=!1){let n=e[0].index!==null,r=new Set(Object.keys(e[0].attributes)),i=new Set(Object.keys(e[0].morphAttributes)),a={},o={},s=e[0].morphTargetsRelative,c=new Zr;c.morphTargetsRelative=s;let l=0;for(let u=0;u<e.length;++u){let d=e[u],f=0,p=0;if(n!==(d.index!==null))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them.`),null;for(let e in d.attributes){if(!r.has(e))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have compatible attributes; make sure "`+e+`" attribute exists among all geometries, or in none of them.`),null;a[e]===void 0&&(a[e]=[]),a[e].push(d.attributes[e]),f++}if(f!==r.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of attributes.`),null;if(s!==d.morphTargetsRelative)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. .morphTargetsRelative must be consistent throughout all geometries.`),null;for(let t in d.morphAttributes){if(!i.has(t))return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`.  .morphAttributes must be consistent throughout all geometries.`),null;if(d.morphAttributes[t].length!==e[0].morphAttributes[t].length)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. All geometries must have the same number of morph targets for the "`+t+`" morph attribute.`),null;o[t]===void 0&&(o[t]=[]),o[t].push(d.morphAttributes[t]),p++}if(p!==i.size)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. Make sure all geometries have the same number of morph attributes.`),null;if(t){let e;if(n)e=d.index.count;else if(d.attributes.position!==void 0)e=d.attributes.position.count;else return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index `+u+`. The geometry must have either an index or a position attribute`),null;c.addGroup(l,e,u),l+=e}}if(n){let t=0,n=[];for(let r=0;r<e.length;++r){let i=e[r].index;for(let e=0;e<i.count;++e)n.push(i.getX(e)+t);t+=e[r].attributes.position.count}c.setIndex(n)}for(let e in a){let t=Zd(a[e]);if(!t)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` attribute.`),null;c.setAttribute(e,t)}for(let e in o){let t=o[e][0].length;if(t!==0){c.morphAttributes=c.morphAttributes||{},c.morphAttributes[e]=[];for(let n=0;n<t;++n){let t=[];for(let r=0;r<o[e].length;++r)t.push(o[e][r][n]);let r=Zd(t);if(!r)return console.error(`THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the `+e+` morphAttribute.`),null;c.morphAttributes[e].push(r)}}}return c}function Zd(e){let t,n,r,i=-1,a=0;for(let o=0;o<e.length;++o){let s=e[o];if(t===void 0&&(t=s.array.constructor),t!==s.array.constructor)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes.`),null;if(n===void 0&&(n=s.itemSize),n!==s.itemSize)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes.`),null;if(r===void 0&&(r=s.normalized),r!==s.normalized)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes.`),null;let c=s.isInterleavedBufferAttribute?he:s.gpuType;if(i===-1&&(i=c),i!==c)return console.error(`THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes.`),null;a+=s.count*n}let o=new t(a),s=new Fr(o,n,r),c=0;for(let t=0;t<e.length;++t){let r=e[t];if(r.isInterleavedBufferAttribute){let e=c/n;for(let t=0,i=r.count;t<i;t++)for(let i=0;i<n;i++){let n=r.getComponent(t,i);s.setComponent(t+e,i,n)}}else o.set(r.array,c);c+=r.count*n}return i!==void 0&&(s.gpuType=i),s}new Int32Array(new Float64Array(1).buffer);var Qd=(e,t=0,n=1)=>Math.min(n,Math.max(t,e)),$d=(e,t,n)=>e+(t-e)*n,ef=e=>e*e*(3-2*e),tf={io:e=>e<.5?4*e*e*e:1-(-2*e+2)**3/2,out:e=>1-(1-e)**3,in:e=>e*e*e,lin:e=>e,back:e=>1+2.7*(e-1)**3+1.7*(e-1)**2,pegas:e=>e===0||e===1?e:2**(-9*e)*Math.sin((e*9-.75)*(2*Math.PI)/3)+1},nf={value:0};function rf(e={}){let t=new ds({vertexColors:!0,roughness:e.kilap?.25:.82,metalness:e.logam?.55:0,side:e.dua?2:0});return t.userData.nyala={value:1},t.userData.warna={value:new q(e.lampu||`#ffcf87`)},t.userData.titik={value:e.titik||new W(0,2.5,.3)},t.onBeforeCompile=e=>{e.uniforms.uNyala=t.userData.nyala,e.uniforms.uMalam=nf,e.uniforms.uWarna=t.userData.warna,e.uniforms.uTitik=t.userData.titik,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vLok; varying vec3 vNLok;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vLok = position; vNLok = normal;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vLok; varying vec3 vNLok; uniform float uNyala; uniform float uMalam; uniform vec3 uWarna; uniform vec3 uTitik;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
        vec3 kd = uTitik - vLok; float jr = dot(kd, kd); float arah = .45 + .55 * max(0., dot(normalize(vNLok), normalize(kd)));
        float sudut = smoothstep(0., .5, vLok.y) * .25 + .75;
        totalEmissiveRadiance += diffuseColor.rgb * uWarna * uNyala * sudut * (.16 + 1.25 * arah / (1. + jr * .2)) * mix(.24, .95, uMalam);`)},t.customProgramCacheKey=()=>`dalam`,t}var af={matte:new ds({vertexColors:!0,roughness:.85}),kilap:new ds({vertexColors:!0,roughness:.28,metalness:.05}),emas:new ds({vertexColors:!0,roughness:.26,metalness:.75}),nyala:new ki({vertexColors:!0,toneMapped:!1}),kaca:new ds({color:0xcdeaf5,roughness:.04,metalness:.15,transparent:!0,opacity:.2,depthWrite:!1})},Z=`#e2ab3e`,of=new gn,sf=new qt,cf=new En,lf=new W,uf=new W,df=new q,ff=class{constructor(){this.b=[]}tambah(e,t,n=0,r=0,i=0,a,o){let s=e.index?e.toNonIndexed():e.clone();e.dispose();for(let e of Object.keys(s.attributes))e!==`position`&&e!==`normal`&&s.deleteAttribute(e);cf.set(...a||[0,0,0]),uf.set(...o||[1,1,1]),s.applyMatrix4(of.compose(lf.set(n,r,i),sf.setFromEuler(cf),uf)),df.set(t);let c=s.attributes.position.count,l=new Float32Array(c*3);for(let e=0;e<c;e++)l[e*3]=df.r,l[e*3+1]=df.g,l[e*3+2]=df.b;return s.setAttribute(`color`,new Fr(l,3)),this.b.push(s),this}kotak(e,t,n,r,i,a,o,s=0,c){return this.tambah(s?new Yd(r,i,a,2,Math.min(s,r/2.05,i/2.05,a/2.05)):new wa(r,i,a),o,e,t+i/2,n,c)}tabung(e,t,n,r,i,a,o,s=14,c){return this.tambah(new Da(i,r,a,s),o,e,t+a/2,n,c)}bola(e,t,n,r,i,a,o=14){return this.tambah(new $o(r,o,Math.max(7,Math.round(o*.7))),i,e,t,n,null,a)}cincin(e,t,n,r,i,a,o,s=Math.PI*2,c=24){return this.tambah(new es(r,i,6,c,s),a,e,t,n,o)}geo(){let e=Xd(this.b,!1);return this.b.forEach(e=>e.dispose()),this.b=[],e}mesh(e=af.matte,t=!0,n=!0){if(!this.b.length)return new Kn;let r=new qi(this.geo(),e);return r.castShadow=t,r.receiveShadow=n,r}},pf=class{constructor(){this.a=new ff,this.k=new ff,this.n=new ff}ke(e,t=af.matte,n=af.kilap,r=af.nyala,i=!0){return this.a.b.length&&e.add(this.a.mesh(t,i)),this.k.b.length&&e.add(this.k.mesh(n,i)),this.n.b.length&&e.add(this.n.mesh(r,!1,!1)),e}};function mf(e,t,n,r=.5,i=.5){let a=e/2+r,o=t/2+r,s=Math.max(.02,a-o*i*2*.9),c=[[-a,0,o],[a,0,o],[a,0,-o],[-a,0,-o],[-s,n,0],[s,n,0]],l=[[0,1,5],[0,5,4],[1,2,5],[2,3,4],[2,4,5],[3,0,4],[0,3,2],[0,2,1]],u=[];for(let e of l)for(let t of e)u.push(...c[t]);let d=new Zr;return d.setAttribute(`position`,new J(u,3)),d.computeVertexNormals(),d}function hf(e,t,n){let r=document.createElement(`canvas`);r.width=e,r.height=t,n(r.getContext(`2d`),e,t);let i=new ba(r);return i.colorSpace=vt,i.anisotropy=4,i}var gf;function _f(e,t,n=.6){gf??=hf(128,128,e=>{let t=e.createRadialGradient(64,64,0,64,64,64);t.addColorStop(0,`rgba(255,255,255,1)`),t.addColorStop(.25,`rgba(255,255,255,.42)`),t.addColorStop(.6,`rgba(255,255,255,.1)`),t.addColorStop(1,`rgba(255,255,255,0)`),e.fillStyle=t,e.fillRect(0,0,128,128)});let r=new Si(new ci({map:gf,color:e,transparent:!0,opacity:n,blending:2,depthWrite:!1,fog:!1,toneMapped:!1}));return r.scale.set(t,t,1),r.userData.o=n,r}var vf=()=>(_f(`#fff`,1),gf);function yf(e){e.removeFromParent(),e.traverse(e=>{e.isSprite?(e.material.map&&e.material.map!==gf&&e.material.map.dispose(),e.material.dispose()):e.isMesh&&!e.userData.bersama&&(e.geometry.dispose(),e.material.userData.sendiri&&(e.material.map?.dispose(),e.material.dispose()))})}var bf=class{constructor(){this.l=[]}tambah(e,t,n={}){this.l.push({t:-(n.tunda||0),d:e,e:n.ease||tf.out,on:t,usai:n.usai})}nanti(e,t){this.l.push({t:-e,d:1e-4,e:tf.lin,on(){},usai:t})}tick(e){if(!this.l.length)return;let t=this.l;this.l=[];for(let n of t){if(n.t+=e,n.t<0){this.l.push(n);continue}let t=Qd(n.t/n.d);n.on(n.e(t)),t<1?this.l.push(n):n.usai?.()}}},xf=class extends tr{constructor(){super(),this.name=`RoomEnvironment`,this.position.y=-3.5;let e=new wa;e.deleteAttribute(`uv`);let t=new ds({side:1}),n=new ds,r=new Xs(0xffffff,900,28,2);r.position.set(.418,16.199,.3),this.add(r);let i=new qi(e,t);i.position.set(-.757,13.219,.717),i.scale.set(31.713,28.305,28.591),this.add(i);let a=new aa(e,n,6),o=new Gn;o.position.set(-10.906,2.009,1.846),o.rotation.set(0,-.195,0),o.scale.set(2.328,7.905,4.651),o.updateMatrix(),a.setMatrixAt(0,o.matrix),o.position.set(-5.607,-.754,-.758),o.rotation.set(0,.994,0),o.scale.set(1.97,1.534,3.955),o.updateMatrix(),a.setMatrixAt(1,o.matrix),o.position.set(6.167,.857,7.803),o.rotation.set(0,.561,0),o.scale.set(3.927,6.285,3.687),o.updateMatrix(),a.setMatrixAt(2,o.matrix),o.position.set(-2.017,.018,6.124),o.rotation.set(0,.333,0),o.scale.set(2.002,4.566,2.064),o.updateMatrix(),a.setMatrixAt(3,o.matrix),o.position.set(2.291,-.756,-2.621),o.rotation.set(0,-.286,0),o.scale.set(1.546,1.552,1.496),o.updateMatrix(),a.setMatrixAt(4,o.matrix),o.position.set(-2.193,-.369,-5.547),o.rotation.set(0,.516,0),o.scale.set(3.875,3.487,2.986),o.updateMatrix(),a.setMatrixAt(5,o.matrix),this.add(a);let s=new qi(e,Sf(50));s.position.set(-16.116,14.37,8.208),s.scale.set(.1,2.428,2.739),this.add(s);let c=new qi(e,Sf(50));c.position.set(-16.109,18.021,-8.207),c.scale.set(.1,2.425,2.751),this.add(c);let l=new qi(e,Sf(17));l.position.set(14.904,12.198,-1.832),l.scale.set(.15,4.265,6.331),this.add(l);let u=new qi(e,Sf(43));u.position.set(-.462,8.89,14.52),u.scale.set(4.38,5.441,.088),this.add(u);let d=new qi(e,Sf(20));d.position.set(3.235,11.486,-12.541),d.scale.set(2.5,2,.1),this.add(d);let f=new qi(e,Sf(100));f.position.set(0,20,0),f.scale.set(1,.1,1),this.add(f)}dispose(){super.dispose();let e=new Set;this.traverse(t=>{t.isMesh&&(e.add(t.geometry),e.add(t.material))});for(let t of e)t.dispose()}};function Sf(e){return new fs({color:0,emissive:0xffffff,emissiveIntensity:e})}var Cf=0,wf=1,Tf=new W,Ef=new Oc,Df=new ai,Of=new W,kf=new hr,Af=class{constructor(){this.tolerance=-1,this.faces=[],this.newFaces=[],this.assigned=new Pf,this.unassigned=new Pf,this.vertices=[]}setFromPoints(e){if(e.length>=4){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.vertices.push(new Nf(e[t]));this._compute()}return this}setFromObject(e){let t=[];return e.updateMatrixWorld(!0),e.traverse(function(e){let n=e.geometry;if(n!==void 0){let r=n.attributes.position;if(r!==void 0)for(let n=0,i=r.count;n<i;n++){let i=new W;i.fromBufferAttribute(r,n).applyMatrix4(e.matrixWorld),t.push(i)}}}),this.setFromPoints(t)}containsPoint(e){let t=this.faces;for(let n=0,r=t.length;n<r;n++)if(t[n].distanceToPoint(e)>this.tolerance)return!1;return!0}intersectRay(e,t){let n=this.faces,r=-1/0,i=1/0;for(let t=0,a=n.length;t<a;t++){let a=n[t],o=a.distanceToPoint(e.origin),s=a.normal.dot(e.direction);if(o>0&&s>=0)return null;let c=s===0?0:-o/s;if(!(c<=0)&&(s>0?i=Math.min(c,i):r=Math.max(c,r),r>i))return null}return r===-1/0?e.at(i,t):e.at(r,t),t}intersectsRay(e){return this.intersectRay(e,Tf)!==null}makeEmpty(){return this.faces=[],this.vertices=[],this}_addVertexToFace(e,t){return e.face=t,t.outside===null?this.assigned.append(e):this.assigned.insertBefore(t.outside,e),t.outside=e,this}_removeVertexFromFace(e,t){return e===t.outside&&(t.outside=e.next!==null&&e.next.face===t?e.next:null),this.assigned.remove(e),this}_removeAllVerticesFromFace(e){if(e.outside!==null){let t=e.outside,n=e.outside;for(;n.next!==null&&n.next.face===e;)n=n.next;return this.assigned.removeSubList(t,n),t.prev=n.next=null,e.outside=null,t}}_deleteFaceVertices(e,t){let n=this._removeAllVerticesFromFace(e);if(n!==void 0){if(t===void 0)this.unassigned.appendChain(n);else{let e=n;do{let n=e.next;t.distanceToPoint(e.point)>this.tolerance?this._addVertexToFace(e,t):this.unassigned.append(e),e=n}while(e!==null)}}return this}_resolveUnassignedPoints(e){if(this.unassigned.isEmpty()===!1){let t=this.unassigned.first();do{let n=t.next,r=this.tolerance,i=null;for(let n=0;n<e.length;n++){let a=e[n];if(a.mark===Cf){let e=a.distanceToPoint(t.point);if(e>r&&(r=e,i=a),r>1e3*this.tolerance)break}}i!==null&&this._addVertexToFace(t,i),t=n}while(t!==null)}return this}_computeExtremes(){let e=new W,t=new W,n=[],r=[];for(let e=0;e<3;e++)n[e]=r[e]=this.vertices[0];e.copy(this.vertices[0].point),t.copy(this.vertices[0].point);for(let i=0,a=this.vertices.length;i<a;i++){let a=this.vertices[i],o=a.point;for(let t=0;t<3;t++)o.getComponent(t)<e.getComponent(t)&&(e.setComponent(t,o.getComponent(t)),n[t]=a);for(let e=0;e<3;e++)o.getComponent(e)>t.getComponent(e)&&(t.setComponent(e,o.getComponent(e)),r[e]=a)}return this.tolerance=3*2**-52*(Math.max(Math.abs(e.x),Math.abs(t.x))+Math.max(Math.abs(e.y),Math.abs(t.y))+Math.max(Math.abs(e.z),Math.abs(t.z))),{min:n,max:r}}_computeInitialHull(){let e=this.vertices,t=this._computeExtremes(),n=t.min,r=t.max,i=0,a=0;for(let e=0;e<3;e++){let t=r[e].point.getComponent(e)-n[e].point.getComponent(e);t>i&&(i=t,a=e)}let o=n[a],s=r[a],c,l;i=0,Ef.set(o.point,s.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s){Ef.closestPointToPoint(n.point,!0,Of);let e=Of.distanceToSquared(n.point);e>i&&(i=e,c=n)}}i=-1,Df.setFromCoplanarPoints(o.point,s.point,c.point);for(let t=0,n=this.vertices.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c){let e=Math.abs(Df.distanceToPoint(n.point));e>i&&(i=e,l=n)}}let u=[];if(Df.distanceToPoint(l.point)<0){u.push(jf.create(o,s,c),jf.create(l,s,o),jf.create(l,c,s),jf.create(l,o,c));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge(t)),u[e+1].getEdge(1).setTwin(u[t+1].getEdge(0))}}else{u.push(jf.create(o,c,s),jf.create(l,o,s),jf.create(l,s,c),jf.create(l,c,o));for(let e=0;e<3;e++){let t=(e+1)%3;u[e+1].getEdge(2).setTwin(u[0].getEdge((3-e)%3)),u[e+1].getEdge(0).setTwin(u[t+1].getEdge(1))}}for(let e=0;e<4;e++)this.faces.push(u[e]);for(let t=0,n=e.length;t<n;t++){let n=e[t];if(n!==o&&n!==s&&n!==c&&n!==l){i=this.tolerance;let e=null;for(let t=0;t<4;t++){let r=this.faces[t].distanceToPoint(n.point);r>i&&(i=r,e=this.faces[t])}e!==null&&this._addVertexToFace(n,e)}}return this}_reindexFaces(){let e=[];for(let t=0;t<this.faces.length;t++){let n=this.faces[t];n.mark===Cf&&e.push(n)}return this.faces=e,this}_nextVertexToAdd(){if(this.assigned.isEmpty()===!1){let e,t=0,n=this.assigned.first().face,r=n.outside;do{let i=n.distanceToPoint(r.point);i>t&&(t=i,e=r),r=r.next}while(r!==null&&r.face===n);return e}}_computeHorizon(e,t,n,r){this._deleteFaceVertices(n),n.mark=wf;let i;i=t===null?t=n.getEdge(0):t.next;do{let t=i.twin,n=t.face;n.mark===Cf&&(n.distanceToPoint(e)>this.tolerance?this._computeHorizon(e,t,n,r):r.push(i)),i=i.next}while(i!==t);return this}_addAdjoiningFace(e,t){let n=jf.create(e,t.tail(),t.head());return this.faces.push(n),n.getEdge(-1).setTwin(t.twin),n.getEdge(0)}_addNewFaces(e,t){this.newFaces=[];let n=null,r=null;for(let i=0;i<t.length;i++){let a=t[i],o=this._addAdjoiningFace(e,a);n===null?n=o:o.next.setTwin(r),this.newFaces.push(o.face),r=o}return n.next.setTwin(r),this}_addVertexToHull(e){let t=[];return this.unassigned.clear(),this._removeVertexFromFace(e,e.face),this._computeHorizon(e.point,null,e.face,t),this._addNewFaces(e,t),this._resolveUnassignedPoints(this.newFaces),this}_cleanup(){return this.assigned.clear(),this.unassigned.clear(),this.newFaces=[],this}_compute(){let e;for(this._computeInitialHull();(e=this._nextVertexToAdd())!==void 0;)this._addVertexToHull(e);return this._reindexFaces(),this._cleanup(),this}},jf=class e{constructor(){this.normal=new W,this.midpoint=new W,this.area=0,this.constant=0,this.outside=null,this.mark=Cf,this.edge=null}static create(t,n,r){let i=new e,a=new Mf(t,i),o=new Mf(n,i),s=new Mf(r,i);return a.next=s.prev=o,o.next=a.prev=s,s.next=o.prev=a,i.edge=a,i.compute()}getEdge(e){let t=this.edge;for(;e>0;)t=t.next,e--;for(;e<0;)t=t.prev,e++;return t}compute(){let e=this.edge.tail(),t=this.edge.head(),n=this.edge.next.head();return kf.set(e.point,t.point,n.point),kf.getNormal(this.normal),kf.getMidpoint(this.midpoint),this.area=kf.getArea(),this.constant=this.normal.dot(this.midpoint),this}distanceToPoint(e){return this.normal.dot(e)-this.constant}},Mf=class{constructor(e,t){this.vertex=e,this.prev=null,this.next=null,this.twin=null,this.face=t}head(){return this.vertex}tail(){return this.prev?this.prev.vertex:null}length(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceTo(e.point)}lengthSquared(){let e=this.head(),t=this.tail();return t===null?-1:t.point.distanceToSquared(e.point)}setTwin(e){return this.twin=e,e.twin=this,this}},Nf=class{constructor(e){this.point=e,this.prev=null,this.next=null,this.face=null}},Pf=class{constructor(){this.head=null,this.tail=null}first(){return this.head}last(){return this.tail}clear(){return this.head=this.tail=null,this}insertBefore(e,t){return t.prev=e.prev,t.next=e,t.prev===null?this.head=t:t.prev.next=t,e.prev=t,this}insertAfter(e,t){return t.prev=e,t.next=e.next,t.next===null?this.tail=t:t.next.prev=t,e.next=t,this}append(e){return this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail,e.next=null,this.tail=e,this}appendChain(e){for(this.head===null?this.head=e:this.tail.next=e,e.prev=this.tail;e.next!==null;)e=e.next;return this.tail=e,this}remove(e){return e.prev===null?this.head=e.next:e.prev.next=e.next,e.next===null?this.tail=e.prev:e.next.prev=e.prev,this}removeSubList(e,t){return e.prev===null?this.head=t.next:e.prev.next=t.next,t.next===null?this.tail=e.prev:t.next.prev=e.prev,this}isEmpty(){return this.head===null}},Ff=class extends Zr{constructor(e=[]){super();let t=[],n=[],r=new Af().setFromPoints(e).faces;for(let e=0;e<r.length;e++){let i=r[e],a=i.edge;do{let e=a.head().point;t.push(e.x,e.y,e.z),n.push(i.normal.x,i.normal.y,i.normal.z),a=a.next}while(a!==i.edge)}this.setAttribute(`position`,new J(t,3)),this.setAttribute(`normal`,new J(n,3))}},If=5.2,Lf=3.3,Rf=(e,t,n)=>`#`+new q(e).lerp(new q(t),n).getHexString();function zf(e,t,n,r,i,a,o){e.k.kotak(t,i-.06,-2.4,n+.2,.08,.16,a.kayu),e.k.kotak(t,i+r,-2.42,n+.2,.1,.12,a.kayu);for(let o of[-1,0,1])e.k.kotak(t+o*n/2,i,-2.42,.07,r,.08,a.kayu);if(e.k.kotak(t,i+r*.62,-2.42,n,.05,.06,a.kayu),o)for(let a of[-1,1])for(let s=0;s<4;s++)e.a.tabung(t+a*(n/2+.12-s*.085),i-.35,-2.3+s%2*.05,.06,.05,r+.5,o,7)}function Bf(e,t,n={}){let r=If,i=Lf,a=n.jw??1.3,o=n.jx??1.15,s=n.jh??1.35,c=n.jy??.95;if(n.papan)for(let n=0;n<10;n++)e.k.kotak(-2.6+(n+.5)*r/10,.06,0,r/10-.012,.07,5,n%2?t.lantai:Rf(t.lantai,`#000000`,.07));else for(let n=0;n<6;n++)for(let i=0;i<6;i++)e.k.kotak(-2.6+(n+.5)*r/6,.06,-2.5+(i+.5)*5/6,r/6-.01,.07,5/6-.01,(n+i)%2?t.lantai:Rf(t.lantai,`#ffffff`,.12));let l=(n,r,i,a)=>r>n&&a>i&&e.a.kotak((n+r)/2,i,-2.5,r-n,a-i,.12,t.dinding);a?(l(-2.6,o-a/2,0,i),l(o+a/2,r/2,0,i),l(o-a/2,o+a/2,0,c),l(o-a/2,o+a/2,c+s,i),zf(e,o,a,s,c,t,n.tirai)):l(-2.6,r/2,0,i),e.a.kotak(-2.54,0,0,.1,i,5,Rf(t.dinding,`#000000`,.06)),e.a.kotak(r/2-.05,2.35,0,.09,.9499999999999997,5,t.dinding).kotak(r/2-.05,0,-1.55,.09,2.35,1.9,t.dinding).kotak(r/2-.05,0,1.95,.09,2.35,1.1,t.dinding),e.k.kotak(r/2-.1,0,-.62,.1,2.4,.1,t.kayu).kotak(r/2-.1,0,1.42,.1,2.4,.1,t.kayu).kotak(r/2-.1,2.35,.4,.1,.1,2.14,t.kayu),e.a.kotak(0,3.1399999999999997,0,r,.06,5,`#fbf5ea`),e.a.kotak(0,.13,-2.41,5.1000000000000005,.16,.05,t.kayu),n.panel&&e.a.kotak(0,.28,-2.42,5.1000000000000005,.72,.04,t.dinding2)}var Vf=(e,t,n,r,i,a=1)=>{e.k.tabung(t,n,r,.07*a,.03*a,.22*a,i.aksen,10),e.n.tabung(t,n+.2*a,r,.13*a,.08*a,.18*a,i.lampu,12)};function Hf(e,t,n,r=-1.15){let i=[1.35,1.6,1.85,2,2.15][t],a=[1.95,2,2.1,2.15,2.2][t],o=-2.38+a/2+.08,s=.12;if(t===0){for(let t of[-1,1])for(let c of[-1,1])e.a.kotak(r+t*(i/2-.08),s,o+c*(a/2-.08),.08,.2,.08,n.kayu);e.a.kotak(r,.3,o,i,.08,a,n.kayu)}else e.a.kotak(r,s,o,i+.08,.26,a+.04,n.kayu,.04);let c=s+(t===0?.26:.24);e.a.kotak(r,c,o,i,.22,a-.04,`#fffdf6`,.08),e.a.kotak(r,c+.12,o+a*.16,i+.06,.14,a*.7,n.kain,.06),e.a.kotak(r,c+.165,o+a*.36,i+.08,.115,a*.2,n.aksen,.05);for(let s of t?[-1,1]:[0])e.a.kotak(r+s*i*.24,c+.16,o-a*.36,i*(t?.42:.6),.17,.38,`#ffffff`,.08),t>1&&e.a.kotak(r+s*i*.2,c+.2,o-a*.24,i*.3,.24,.13,n.aksen,.06,[-.35,0,0]);let l=[.55,.85,1.05,1.15,1.35][t];if(e.k.kotak(r,s,-2.36,i+(t?.22:.04),l+.25,.1,n.kayu,.03),t>1)for(let t=0;t<5;t++)e.a.kotak(r-i/2+(t+.5)*i/5,.5700000000000001,-2.28,i/5-.03,l-.3,.08,n.dinding2,.04);if(t>=3){for(let c of[-1,1])for(let l of[-1,1])e.k.tabung(r+c*(i/2+.04),s,o+a/2*l,.045,.035,2.3,t===4?Z:n.kayu,8);e.k.kotak(r,2.4,o,i+.2,.07,a+.12,t===4?Z:n.kayu);for(let t of[-1,1])for(let s=0;s<3;s++)e.a.tabung(r+t*(i/2+.03),.62,o-a/2+.12+s*.09,.05,.035,1.8,n.kain,6);e.a.kotak(r,2.24,o+a/2,i+.1,.2,.04,n.aksen)}if(t===4){e.k.tambah(new $o(.2,12,8),Z,r,s+l+.32,-2.32,null,[1.6,.8,.4]);for(let t=-2;t<=2;t++)e.k.tambah(new Oa(.06,.22,6),Z,r+t*.13,s+l+.5-Math.abs(t)*.05,-2.32)}}function Uf(e,t,n){if(e.a.kotak(.18,.12,-2.05,.42,.46,.42,n.kayu,.03),Vf(e,.18,.58,-2.05,n),t>=1&&(e.a.kotak(-2.4,.12,-2.05,.3,.46,.42,n.kayu,.03),Vf(e,-2.4,.58,-2.05,n)),t>=2&&(e.k.tabung(2.2,.12,-2.1,.16,.14,.04,n.kayu,14).tabung(2.2,.14,-2.1,.02,.02,1.5,n.kayu,6),e.n.tabung(2.2,1.6,-2.1,.22,.14,.3,n.lampu,14)),t===3){e.k.tabung(0,2.7,.4,.012,.012,.45,n.kayu,5);for(let t=0;t<5;t++){let r=t/5*6.283;e.k.tambah(new Da(.012,.012,.32,5),Z,Math.cos(r)*.16,2.66,.4+Math.sin(r)*.16,[0,-r,Math.PI/2]),e.n.bola(Math.cos(r)*.32,2.6,.4+Math.sin(r)*.32,.09,n.lampu,null,10)}}if(t===4)for(let t=0;t<3;t++){let n=.42-t*.13,r=12-t*3,i=2.86-t*.16;e.k.cincin(0,i,.4,n,.018,Z,[Math.PI/2,0,0]);for(let t=0;t<r;t++){let a=t/r*6.283;e.n.tambah(new Yo(.045),`#fff3d0`,Math.cos(a)*n,i-.08,.4+Math.sin(a)*n,null,[.8,1.5,.8])}}}function Wf(e,t,n,r){let i=[[1.5,1.1],[2.1,1.4],[2.4,1.5],[2.9,1.9],[3.2,2]][t];if(e.a.kotak(.35,.128,.9,i[0],.025+(t>=3?.04:0),i[1],t>=3?Rf(n.kain,n.aksen,.12):n.aksen,t>=3?.02:0),e.a.kotak(.35,.145+(t>=3?.035:0),.9,i[0]-.3,.02,i[1]-.3,t>=3?Rf(n.kain,n.aksen,.3):Rf(n.aksen,`#ffffff`,.35)),t>=1){let t=new qi(new Xo(1,.66),new ds({map:Kf(n),roughness:.8,emissive:`#ffffff`,emissiveMap:Kf(n),emissiveIntensity:.25}));t.userData.bersama=!0,t.position.set(-1.15,2.2,-2.36),r.add(t),e.k.kotak(-1.15,1.84,-2.4,1.1,.74,.05,Z)}if(t>=4)for(let t of[-2.3,.1,2.25])e.k.kotak(t,.3,-2.4,.05,2.6,.05,Z);t>=4&&e.k.kotak(0,2.86,-2.4,5,.06,.06,Z)}var Gf={};function Kf(e){return Gf[e.aksen]??=hf(192,128,(t,n,r)=>{let i=t.createLinearGradient(0,0,0,r);i.addColorStop(0,e.lampu),i.addColorStop(1,e.aksen),t.fillStyle=i,t.fillRect(0,0,n,r),t.fillStyle=e.kain,t.beginPath(),t.arc(148,36,17,0,7),t.fill(),t.fillStyle=e.kayu;for(let[n,r,i]of[[34,50,.8],[88,44,1]]){t.save(),t.translate(n,r),t.scale(i,i),t.beginPath(),t.ellipse(26,26,27,12,0,0,7),t.fill(),t.beginPath(),t.moveTo(42,26),t.lineTo(56,2),t.lineTo(70,8),t.lineTo(66,14),t.lineTo(58,13),t.lineTo(52,32),t.fill(),t.lineWidth=5,t.strokeStyle=e.kayu,t.lineCap=`round`;for(let[e,n,r]of[[10,-6,54],[16,10,58],[40,56,50],[44,62,58]])t.beginPath(),t.moveTo(e,32),t.lineTo(n,r),t.stroke();t.beginPath(),t.moveTo(0,22),t.quadraticCurveTo(-14,16,-20,28),t.stroke(),t.restore()}t.fillStyle=`rgba(0,0,0,.18)`,t.fillRect(0,108,n,20)})}function qf(e,t,n){let r=1.45,i=.15;if(t===0){e.a.kotak(r,.5,i,.44,.06,.44,n.kayu,.02).kotak(r,.56,-.05000000000000002,.44,.5,.05,n.kayu,.02);for(let t of[-1,1])for(let a of[-1,1])e.a.kotak(r+t*.18,.12,i+a*.18,.05,.4,.05,n.kayu)}if(t===1){e.k.kotak(1.5,.78,-1,1.3,.06,.55,n.kayu,.02);for(let t of[-1,1])e.k.kotak(1.5+t*.58,.12,-1,.06,.68,.5,n.kayu);e.a.kotak(1.5,.5,-.35,.46,.07,.44,n.aksen,.03).kotak(1.5,.56,-.13,.46,.5,.06,n.aksen,.03).tabung(1.5,.12,-.35,.04,.04,.4,n.kayu,8),e.k.kotak(1.35,.84,-1,.4,.02,.28,`#2f3340`).kotak(1.35,.85,-1.14,.4,.27,.02,`#2f3340`),e.n.kotak(1.35,.87,-1.127,.36,.22,.005,`#bfe4ff`),Vf(e,1.95,.84,-1.05,n,.9)}if(t>=2){let r=t===2?`#a9592f`:n.dinding2,i=t===2?1.5:1.9;e.k.kotak(1.55,.16,-.75,i,.3,.72,r,.1).kotak(1.55,.4,-1.05,i,.5,.2,r,.09);for(let t of[-1,1])e.k.kotak(1.55+t*i/2,.16,-.75,.2,.5,.74,r,.09);for(let t of[-1,1])e.a.kotak(1.55+t*i*.25,.44,-.72,i*.44,.12,.56,Rf(r,`#ffffff`,.12),.05).kotak(1.55+t*i*.36,.52,-.92,.34,.3,.12,n.aksen,.05,[-.2,0,.1*t]);e.k.kotak(1.55,.34,.35,.9,.05,.5,n.kayu,.02);for(let t of[-1,1])e.k.kotak(1.55+t*.36,.12,.35,.05,.24,.4,n.kayu);e.a.tabung(1.7,.39,.35,.05,.07,.12,`#fff`,10).bola(1.7,.56,.35,.11,n.aksen,null,8),t>=3&&e.k.kotak(2.3,.16,.02,.66,.3,1,r,.1).kotak(2.45,.16,.02,.001,.3,.1,r)}if(t===4){e.k.kotak(-.05,.12,1.95,1.5,.85,.42,n.kayu,.04).kotak(-.05,.97,1.95,1.64,.06,.54,Z,.02);for(let t=0;t<5;t++)e.k.tabung(-.55+t*.24,1.03,1.98,.05,.025,.26+t%2*.07,[`#3f7d4a`,`#a8442f`,`#d9a53a`,`#5b3c7a`,`#2f6f8c`][t],8)}}function Jf(e,t,n){let r=-1.75,i=1.35,a=(t,n)=>{e.k.kotak(2.46,1.2,-1.45,.06,n,t,`#20222b`,.02),e.n.kotak(2.425,1.24,-1.45,.01,n-.08,t-.08,`#7fc4e8`),e.n.kotak(2.42,1.24,-1.45,.008,(n-.08)*.35,t-.08,`#e8b06a`)};if(t===0)e.a.kotak(-2.2,.12,1,.55,.5,.6,n.kayu,.03),e.k.kotak(-2.2,.62,1,.46,.42,.5,`#5a4a42`,.05),e.n.kotak(-1.965,.68,1,.01,.3,.36,`#a9e0d0`),e.k.tabung(-2.25,1.04,.95,.008,.008,.35,`#888`,4,[0,0,.4]).tabung(-2.15,1.04,1.05,.008,.008,.35,`#888`,4,[0,0,-.4]);else{if(t>=1){let r=t>=3?2.1:-2.15,i=t>=3?1.75:1.3;e.a.tabung(r,.12,i,.17,.23,.4,n.aksen,12);for(let t=0;t<9;t++){let n=t/9*6.283;e.a.tambah(new $o(.13,7,5),t%2?`#4f8f4a`:`#6aa85a`,r+Math.cos(n)*.2,.85+t%3*.2,i+Math.sin(n)*.2,[Math.sin(n)*.7,0,-Math.cos(n)*.7],[.55,2,.3])}}if(t>=2&&a(1.15,.68),t===3){e.k.tambah(new $o(.5,18,10,0,6.283,Math.PI/2,Math.PI/2),`#ffffff`,r,.72,i,null,[1.45,1.1,.85]).cincin(r,.72,i,.5,.04,`#ffffff`,[Math.PI/2,0,0]),e.n.tambah(new Ea(.47,20),`#bfe9f2`,r,.66,i,[-Math.PI/2,0,0],[1.4,.82,1]),e.k.tabung(-2.4699999999999998,.12,i,.025,.025,.95,Z,6).kotak(-2.37,1.04,i,.22,.04,.04,Z);for(let[t,n]of[[.2,.1],[-.1,-.12],[.35,-.08]])e.a.bola(r+t,.7,i+n,.09,`#ffffff`,null,8)}if(t===4){e.k.tabung(-1.65,.12,i,.86,.86,.5,n.kayu,28).cincin(-1.65,.62,i,.82,.07,Z,[Math.PI/2,0,0]),e.n.tambah(new Ea(.78,28),`#6fdcee`,-1.65,.6,i,[-Math.PI/2,0,0]);for(let t=0;t<12;t++)e.a.bola(-1.65+Math.cos(t*2.4)*(.15+t*.045),.62,i+Math.sin(t*2.4)*(.15+t*.045),.06+t%3*.02,`#ffffff`,null,7);e.a.bola(-1.45,.7,1.55,.1,`#f7c62f`,null,8).bola(-1.37,.8,1.57,.065,`#f7c62f`,null,8)}}}function Yf(e,t,n,r){if(t===`tropis`){for(let t=0;t<7;t++)e.a.tambah(new $o(.2,7,5),t%2?`#4f9a52`:`#78b45a`,-2.35+Math.cos(t)*.16,1.3+t*.1,2+Math.sin(t*2)*.16,[0,t,.9],[.35,2.3,.16]);e.a.tabung(-2.35,.12,2,.18,.22,.5,`#b5794a`,10);for(let t=0;t<9;t++)e.a.kotak(-2.4+t*.6,2.86,0,.1,.08,4.8,`#a8713c`);e.k.tabung(.35,2.62,.4,.03,.03,.3,n.kayu,6);for(let t=0;t<4;t++)e.a.tambah(new wa(.9,.02,.2),`#8a5a2b`,.35,2.62,.4,[0,t*Math.PI/2,0]).tambah(new wa(.9,.02,.2),`#a87440`,.35+Math.cos(t*1.57)*.45,2.6,.4-Math.sin(t*1.57)*.45,[0,t*1.57,0])}if(t===`condo`){e.k.kotak(-2.47,.2,1.1,.08,2.5,.62,n.kayu,.02);for(let[t,n]of[[1.3,1],[1.95,1.2]])e.k.kotak(-2.3,t,1.1,.34,.09,n,`#f3e6c4`,.02);e.n.kotak(-2.3,2.05,1.1,.3,.03,1,`#ffd34a`),e.k.tabung(-2.28,1.39,1,.07,.09,.16,`#4a2a2a`,10);for(let t=0;t<6;t++)e.a.bola(-2.28+Math.cos(t*1.9)*.1,1.68+t*.045,1+Math.sin(t*1.9)*.12,.06,t%2?`#d6457a`:`#f08fb0`,null,6);if(e.k.kotak(-2.3,1.39,1.38,.16,.07,.22,`#f4f1ea`,.02),r<3){e.k.kotak(2.05,.13,1.75,.78,.3,.9,`#c96a35`,.1).kotak(2.38,.3,1.75,.18,.42,.9,`#c96a35`,.08);for(let t of[-1,1])e.k.kotak(2.05,.13,1.75+t*.46,.78,.44,.16,`#b85c2b`,.07)}}if(t===`batik`){for(let t=0;t<9;t++)for(let r=0;r<2;r++)e.a.tambah(new es(.13,.02,5,12),n.aksen,-2.35+t*.58,.5+r*.3,-2.37);e.k.tambah(new Oa(.3,.85,4),Z,2.35,2.4,-1.4,[0,0,0],[.12,1,.8]);for(let t of[-2.45,2.4])e.k.kotak(t,.12,2.3,.16,2.95,.16,n.kayu,.03).kotak(t,2.75,2.3,.3,.2,.3,n.aksen,.04);e.k.kotak(0,2.92,2.3,5,.16,.14,n.kayu)}if(t===`zen`){for(let t=0;t<4;t++)e.a.kotak(-2.5,.35,-1.2+t*.75,.04,2.2,.68,`#fffdf4`),e.k.kotak(-2.47,.3,-1.57+t*.75,.05,2.3,.05,n.kayu).kotak(-2.47,1.3,-1.2+t*.75,.05,.04,.7,n.kayu);e.a.tabung(2.15,.12,2,.16,.2,.34,`#3f5a52`,10).tabung(2.15,.4,2,.035,.02,.7,`#5a3a2a`,6,[0,0,.25]);for(let t=0;t<9;t++)e.a.bola(2.05+Math.cos(t*2)*.28,1.1+t%3*.14,2+Math.sin(t*2)*.24,.12,t%2?`#f4a9bd`:`#fbd0dc`,null,7)}if(t===`laut`){e.k.cincin(-2.45,1.7,.5,.32,.08,`#ffffff`,[0,Math.PI/2,0]).cincin(-2.45,1.7,.5,.32,.085,`#e0544a`,[.4,Math.PI/2,0],.8).cincin(-2.45,1.7,.5,.32,.085,`#e0544a`,[3.5,Math.PI/2,0],.8);for(let t=0;t<9;t++)e.a.kotak(-2.33+t*.58,.28,-2.4,.29,.72,.04,`#ffffff`);e.a.kotak(2.2,.12,1.95,.5,.24,.16,`#8a5a2b`,.08).kotak(2.2,.34,1.95,.02,.6,.02,`#5a3a22`).tambah(new Oa(.24,.5,3),`#ffffff`,2.24,.68,1.95,null,[1,1,.15])}if(t===`bunga`)for(let t=0;t<26;t++){let n=-2.45+t%13*.4,r=2.85-Math.abs(Math.sin(t*1.7))*.3;e.a.bola(n,r,-2.3+(t>12?4.55:0),.12,[`#f7a8bd`,`#ffffff`,`#e7718f`,`#7fb069`][t%4],null,7)}if(t===`raja`){for(let t of[-2.42,2.35])e.k.tabung(t,.12,2.25,.15,.13,2.75,`#f4ead2`,14).tabung(t,.12,2.25,.2,.18,.16,Z,14).tabung(t,2.75,2.25,.15,.22,.18,Z,14);e.a.kotak(.35,.13,1.6,.9,.03,1.7,`#a3253a`);for(let t=0;t<6;t++)e.k.tambah(new Yo(.08),Z,-2.2+t*.88,.66,-2.38)}if(t===`angkasa`){e.n.bola(1.9,2.5,1.4,.26,`#f2a65a`,null,16),e.k.cincin(1.9,2.5,1.4,.4,.03,`#f7dfa8`,[1.2,.3,0]),e.n.bola(-2.1,2.6,1.6,.15,`#5fd6e8`,null,12).bola(.9,2.7,1.9,.1,`#e87fb0`,null,10);for(let t=0;t<40;t++)e.n.bola(-2.45+t*.617%1*4.9,1.1+t*.381%1*1.8,-2.4,.012+t%3*.007,`#ffffff`,null,4);e.n.kotak(0,.13,2.42,5,.03,.04,`#5fd6e8`).kotak(0,.3,-2.39,5,.03,.03,`#5fd6e8`)}}function Xf(e,t){let n=i[t].p,r=new Kn,a=new pf,o=t=>Math.floor((e-1-t+5)/5)-1,s=o(0);Bf(a,s===0?{...n,dinding:Rf(n.dinding,`#b9a88c`,.22)}:n,{papan:s>=1&&t!==`condo`,panel:s>=2,tirai:o(2)>=2?n.aksen:o(2)>=0?Rf(n.kain,n.dinding2,.3):null,jw:1.3+Math.min(2,s)*.15}),s>=3&&a.k.kotak(0,3,-2.38,5,.12,.12,Z).kotak(-2.48,3,0,.1,.12,4.8,Z),Hf(a,s,n),o(1)>=0?Uf(a,o(1),n):a.n.bola(0,3.02,.4,.09,n.lampu,null,8),o(2)>=0&&Wf(a,o(2),n,r),o(3)>=0&&qf(a,o(3),n),o(4)>=0&&Jf(a,o(4),n),Yf(a,t,n,s);let c=rf({lampu:n.lampu}),l=rf({lampu:n.lampu,kilap:1});return l.userData.nyala=c.userData.nyala,c.userData.sendiri=l.userData.sendiri=!0,a.ke(r,c,l),r.userData.nyala=c.userData.nyala,r.userData.tidur=new W(-1.15,.62,-.75),r.userData.duduk=o(3)>=2?new W(1.3,.28,-.6):null,r}var Zf={dinding:`#f3e4cc`,dinding2:`#c98a5a`,lantai:`#c79a68`,kayu:`#5d3527`,kain:`#fffaf2`,aksen:`#b5462f`,lampu:`#ffcf87`},Qf=(e,t,n,r,i=.36)=>{e.k.tabung(t,.78,n,i,i,.05,r.kayu,18).tabung(t,.12,n,.05,.05,.68,`#3a3030`,8).tabung(t,.12,n,.2,.16,.04,`#3a3030`,12),e.a.tabung(t,.83,n,.06,.07,.07,`#fff`,10)},$f=(e,t,n,r,i=0)=>{let a=Math.cos(i),o=Math.sin(i);e.a.tabung(t,.5,n,.2,.2,.08,r,12).kotak(t-o*.19,.55,n-a*.19,.36,.42,.05,r,.03,[0,i,0]).tabung(t,.12,n,.03,.03,.4,`#3a3030`,6)},ep={kafe(e,t,n){let r={...Zf,dinding:`#efe0c6`,dinding2:`#3f6b5c`,aksen:`#d98436`};Bf(e,r,{papan:1,panel:1,jw:1.7,jx:1.1}),e.k.kotak(-1.35,.12,-1.35,2.2,.95,.6,r.kayu,.03).kotak(-1.35,1.07,-1.35,2.34,.06,.74,`#f2e8d8`,.02);for(let t=0;t<9;t++)e.a.kotak(-2.33+t*.245,.2,-1.03,.15,.8,.03,`#8a5a38`);e.k.kotak(-1.9,1.13,-1.4,.5,.46,.4,`#c9ced6`,.05).kotak(-1.9,1.59,-1.4,.54,.05,.42,r.aksen,.02).tabung(-1.78,1.22,-1.16,.03,.03,.1,`#333`,6),e.k.kotak(-.85,1.13,-1.38,.7,.34,.4,`#dfeff2`,.03);for(let t=0;t<4;t++)e.a.bola(-1.1+t*.17,1.2,-1.24,.06,[`#d98a4a`,`#e8b46a`,`#c46a4a`,`#f0c987`][t],[1,.7,1],8);for(let n=0;n<2+(t>1);n++){e.k.kotak(-1.35,1.75+n*.4,-2.3,2,.05,.24,r.kayu);for(let t=0;t<8;t++)e.a.tabung(-2.2+t*.24,1.8+n*.4,-2.3,.055,.06,.15+t%3*.04,[`#fff`,`#d98436`,`#3f6b5c`,`#e9d3a8`][(t+n)%4],8)}let i=2+t;[[.6,.5],[1.75,.2],[-.4,1.5],[1.4,1.65],[-1.7,1.2]].slice(0,i).forEach(([t,n],i)=>{Qf(e,t,n,r),$f(e,t-.5,n,i%2?r.aksen:r.dinding2,-Math.PI/2),$f(e,t+.5,n,i%2?r.aksen:r.dinding2,Math.PI/2)});for(let n=0;n<2+t;n++){let r=-1.8+n*(3.6/(1+t));e.k.tabung(r,2.55,.7,.008,.008,.6,`#333`,4),e.n.bola(r,2.5,.7,.13,`#ffd891`,null,12)}},resto(e,t){let n={...Zf,dinding:`#f2dcc4`,dinding2:`#7a2f2a`,aksen:`#c4483a`,lantai:`#a87850`};Bf(e,n,{papan:1,panel:1,jw:0}),e.k.kotak(0,1,-2.42,2.6,1.1,.06,`#5a5f66`).kotak(0,.12,-1.7,3.1,.9,.42,`#e9e2d6`,.03).kotak(0,1.02,-1.7,3.2,.05,.52,`#4a3a34`),e.k.kotak(0,2.1,-2.1,2.7,.4,.6,`#b9bec6`,.04),e.n.kotak(0,2.07,-2.1,2.3,.03,.4,`#ffd9a0`);for(let t=0;t<4;t++)e.k.tabung(-1.1+t*.72,1.07,-1.7,.13,.15,.1,`#33363c`,12),e.a.bola(-1.1+t*.72,1.17,-1.7,.11,[`#e2a33a`,`#c4483a`,`#7aa35a`,`#f2e2c2`][t],[1,.5,1],8);[[-1.5,.1],[.2,.35],[1.6,.1],[-.8,1.6],[1,1.65]].slice(0,2+t).forEach(([t,r])=>{e.a.tabung(t,.55,r,.5,.42,.28,`#fffaf0`,20).tabung(t,.12,r,.06,.06,.5,`#444`,8),e.k.tabung(t,.83,r,.44,.44,.02,`#fffaf0`,20),e.n.tabung(t,.85,r,.025,.02,.12,`#ffcf70`,6);for(let i of[-1,1])e.k.tabung(t+i*.25,.85,r,.1,.11,.015,`#ffffff`,12),$f(e,t+i*.62,r,n.dinding2,i*Math.PI/2)}),e.k.tabung(0,2.85,.8,.015,.015,.3,Z,5).cincin(0,2.8,.8,.5,.03,Z,[Math.PI/2,0,0]);for(let t=0;t<8;t++)e.n.tabung(Math.cos(t*.785)*.5,2.8,.8+Math.sin(t*.785)*.5,.04,.05,.14,`#ffe0a0`,8)},spa(e,t){let n={...Zf,dinding:`#dfe8dc`,dinding2:`#7fa08c`,lantai:`#b7a48a`,kayu:`#7a5a3c`,aksen:`#5f8f7a`};Bf(e,n,{panel:1,jw:1.3,tirai:`#f4f7ee`});for(let r=0;r<1+(t>0)+(t>2);r++){let t=-1.7+r*1.35;e.a.kotak(t,.12,-1,.7,.55,1.8,n.kayu,.04).kotak(t,.66,-1,.74,.14,1.85,`#ffffff`,.06).kotak(t,.78,-1.65,.4,.1,.3,n.aksen,.04).kotak(t,.79,-.6,.76,.04,.5,n.aksen,.02)}e.k.tabung(1.2,.12,1,.95,.95,.5,`#8f8a80`,26),e.n.tambah(new Ea(.84,26),`#8fe0de`,1.2,.63,1,[-Math.PI/2,0,0]);for(let t=0;t<8;t++)e.a.bola(1.2+Math.cos(t*1.1)*.5,.65,1+Math.sin(t*1.7)*.5,.06,t%2?`#f7a8bd`:`#fff`,[1,.4,1],7);for(let n=0;n<5+t*2;n++){let t=-2.3+n*.47%2.4,r=1.4+n%3*.35;e.a.tabung(t,.12,r,.06,.06,.14+n%3*.07,`#fff3dc`,8),e.n.bola(t,.32+n%3*.07,r,.035,`#ffb950`,[1,1.6,1],6)}for(let t=0;t<6;t++)e.a.tabung(2.3,.12,-2.1+t*.16,.03,.03,2.4-t*.1,`#7fae5a`,6)},gym(e,t){let n={...Zf,dinding:`#eef0ee`,dinding2:`#d9812f`,lantai:`#d29c5f`,kayu:`#8a929c`,aksen:`#d9812f`};Bf(e,n,{papan:1,jw:0}),e.k.kotak(0,.7,-2.42,4.6,1.7,.03,`#b9dbe6`);for(let t=-2;t<=2;t++)e.k.kotak(t*1.15,.7,-2.4,.05,1.7,.04,`#eef0ee`);e.n.kotak(-1.2,3.03,0,.16,.04,3.6,`#ffffff`).kotak(1.2,3.03,0,.16,.04,3.6,`#ffffff`);for(let n=0;n<1+Math.min(2,t);n++){let t=-1.8+n*1.05;e.k.kotak(t,.14,-.9,.6,.16,1.5,`#2f343c`,.04).kotak(t,.3,-.9,.46,.02,1.36,`#555c66`).kotak(t-.28,.28,-1.55,.05,1,.05,`#8a929c`).kotak(t+.28,.28,-1.55,.05,1,.05,`#8a929c`).kotak(t,1.25,-1.55,.62,.3,.06,`#2f343c`,.02),e.n.kotak(t,1.3,-1.515,.4,.2,.01,`#7fe0c0`)}e.k.kotak(1.6,.12,.9,.4,.08,1.3,`#2f343c`).kotak(1.6,.5,.9,.4,.12,1.3,n.aksen,.04).kotak(1.6,.2,.5,.08,.32,.08,`#8a929c`).kotak(1.6,.2,1.3,.08,.32,.08,`#8a929c`);for(let t of[-1,1])e.k.kotak(1.6+t*.34,.12,.35,.06,1.1,.06,`#8a929c`);e.k.tabung(1.6,1.12,.35,.02,.02,1.5,`#c9ced6`,8,[0,0,Math.PI/2]);for(let t of[-1,1])e.k.tabung(1.6+t*.6,1.12,.35,.2,.2,.1,`#2f343c`,16,[0,0,Math.PI/2]);for(let r=0;r<4+t;r++){let t=-2.2+r*.38;e.k.bola(t,.22,1.9,.09,n.aksen,null,8).bola(t+.2,.22,1.9,.09,n.aksen,null,8).kotak(t+.1,.2,1.9,.16,.04,.04,`#8a929c`)}t>1&&e.k.bola(.4,.5,1.4,.38,`#4f9ac0`,null,18)},bioskop(e,t){let n={...Zf,dinding:`#3a2338`,dinding2:`#5a2f4a`,lantai:`#4a2a3a`,aksen:`#c4343f`,lampu:`#e8a0ff`};Bf(e,n,{jw:0}),e.k.kotak(0,1.05,-2.42,3.7,1.75,.05,`#17131f`),e.n.kotak(0,1.12,-2.38,3.5,1.6,.01,`#f0b04a`).kotak(0,1.12,-2.375,3.5,.55,.01,`#8a4a7a`).kotak(0,1.12,-2.37,3.5,.2,.01,`#3a2f5a`).tambah(new Ea(.3,20),`#fff3c0`,.7,1.95,-2.365);for(let t of[-2.2,2.2])for(let n=0;n<4;n++)e.a.tabung(t+(n-1.5)*.11,.5,-2.3,.07,.06,2.5,`#a3253a`,7);for(let r=0;r<2+(t>1);r++){e.a.kotak(0,.12,-.3+r*1,4.4,.12+r*.16,.95,n.dinding2);for(let t=0;t<5;t++){let i=-1.7+t*.85,a=.24+r*.16,o=-.3+r*1;e.a.kotak(i,a,o,.6,.28,.5,n.aksen,.08).kotak(i,a+.2,o+.24,.6,.55,.14,n.aksen,.07)}}e.n.kotak(-2.48,.4,0,.02,.04,4.6,`#ffb84a`).kotak(2.42,.4,0,.02,.04,4.6,`#ffb84a`)},anak(e,t){Bf(e,{...Zf,dinding:`#fff0cf`,dinding2:`#7cc4d8`,lantai:`#8fcf9a`,kayu:`#f2784b`,aksen:`#f2c230`},{panel:1,jw:1.3}),e.a.kotak(-1.7,.12,-1.6,1.2,1.2,1.2,`#f2784b`,.06).tambah(new Oa(.95,.7,4),`#5a78c0`,-1.7,1.67,-1.6,[0,Math.PI/4,0]),e.k.kotak(-1.05,.62,-.75,.6,.06,1.6,`#f2c230`,.02,[.62,0,0]),e.k.tabung(1.2,.12,.9,.95,.95,.36,`#7cc4d8`,24);for(let t=0;t<46;t++){let n=t*2.4,r=Math.sqrt(t/46)*.82;e.k.bola(1.2+Math.cos(n)*r,.5+t%3*.03,.9+Math.sin(n)*r,.1,[`#e0544a`,`#f2c230`,`#5a78c0`,`#7aa35a`,`#fff`][t%5],null,8)}for(let n=0;n<5+t;n++)e.a.kotak(-2+n%3*.34,.12+Math.floor(n/3)*.3,1.4,.3,.3,.3,[`#e0544a`,`#5a78c0`,`#f2c230`,`#7aa35a`][n%4],.03);e.a.bola(2,.45,-1.7,.3,`#c98a52`,null,12).bola(2,.88,-1.65,.22,`#c98a52`,null,12).bola(1.84,1.05,-1.65,.08,`#a86c3a`,null,8).bola(2.16,1.05,-1.65,.08,`#a86c3a`,null,8);for(let t=0;t<8;t++)e.a.tambah(new Oa(.12,.24,3),[`#e0544a`,`#5a78c0`,`#f2c230`,`#7aa35a`][t%4],-2.2+t*.62,2.72-Math.sin(t/7*3.14)*.16,1.2,[Math.PI,0,0],[1,1,.1])},ballroom(e,t){Bf(e,{...Zf,dinding:`#f6ead2`,dinding2:`#e2c78f`,lantai:`#e9d9b8`,kayu:Z,aksen:`#a3253a`},{panel:1,jw:1.9,jx:0,jh:1.7,jy:.8,tirai:`#a3253a`}),e.k.tabung(0,2.75,.3,.02,.02,.4,Z,6);for(let t=0;t<3;t++){let n=.72-t*.2,r=2.72-t*.2;e.k.cincin(0,r,.3,n,.03,Z,[Math.PI/2,0,0]);for(let i=0;i<16-t*4;i++){let a=i/(16-t*4)*6.283;e.n.tambah(new Yo(.055),`#fff4d8`,Math.cos(a)*n,r-.1,.3+Math.sin(a)*n,null,[.8,1.6,.8])}}e.a.tabung(0,.125,.7,1.35,1.35,.02,`#c9a25a`,32).tabung(0,.135,.7,1.2,1.2,.02,`#fff5df`,32);for(let[n,r]of[[-1.95,-.9],[1.8,-1],[-1.95,1.4],[1.85,1.6]].slice(0,2+t))e.a.tabung(n,.15,r,.5,.4,.68,`#fffaf0`,18),e.k.tabung(n,.85,r,.05,.03,.3,Z,8),e.a.bola(n,1.24,r,.19,`#f4a9bd`,null,9).bola(n+.1,1.32,r,.11,`#fff`,null,8);e.a.tabung(0,.15,-1.5,.4,.4,.5,`#fff`,18).tabung(0,.65,-1.5,.3,.3,.3,`#fff`,18).tabung(0,.95,-1.5,.2,.2,.26,`#fff`,18),e.k.bola(0,1.27,-1.5,.07,Z,null,8)},lounge(e,t){Bf(e,{...Zf,dinding:`#2f2f5c`,dinding2:`#4a4388`,lantai:`#4d4a78`,kayu:Z,aksen:`#e2ab3e`,lampu:`#ffd9a0`},{jw:3.9,jx:0,jh:2.1,jy:.5}),e.k.tabung(-1.5,.12,.3,.75,.75,.95,`#6a4fa8`,26).cincin(-1.5,1.08,.3,.77,.05,Z,[Math.PI/2,0,0]),e.n.tabung(-1.5,.13,.3,.79,.79,.05,`#ffb84a`,26);for(let t=0;t<6;t++)e.k.tabung(-1.5+Math.cos(t)*.4,1.08,.3+Math.sin(t)*.4,.05,.03,.28,[`#e87fb0`,`#5fd6e8`,Z][t%3],8);for(let[n,r]of[[.6,-.5],[1.8,.4],[.7,1.5]].slice(0,1+t))e.a.kotak(n,.14,r-.5,1,.3,.5,`#e8d8ff`,.1).kotak(n,.34,r-.72,1,.42,.14,`#e8d8ff`,.07),e.k.tabung(n,.12,r+.1,.24,.05,.4,Z,12).tabung(n,.5,r+.1,.32,.32,.04,`#fff`,18),e.n.bola(n,.62,r+.1,.07,`#ffd070`,null,8);for(let t=0;t<24;t++)e.n.bola(-2.4+t*.618%1*4.8,2.5+t*.37%1*.5,-2+t*.77%1*4,.02+t%3*.01,`#fff3c8`,null,5)}};function tp(e,t){let n=new Kn,r=new pf,i=t>=10?3:t>=7?2:+(t>=4);ep[e](r,i,t);let a={bioskop:`#c79ae0`,lounge:`#ffc27a`,gym:`#fff3dc`}[e]||`#ffcf87`,o=rf({lampu:a}),s=rf({lampu:a,kilap:1});return s.userData.nyala=o.userData.nyala,o.userData.sendiri=s.userData.sendiri=!0,r.ke(n,o,s),n.userData.nyala=o.userData.nyala,n}function np(){let e=new Kn,t=new pf;Bf(t,{dinding:`#d3c8b6`,dinding2:`#b9ab94`,lantai:`#bdb09c`,kayu:`#a08a6c`},{jw:1.3});for(let e of[-1,1])t.a.kotak(-.6,.12,-.9+e*.32,.06,1.7,.05,`#d9a53a`,0,[e*-.2,0,0]).kotak(-.15,.12,-.9+e*.32,.06,1.7,.05,`#d9a53a`,0,[e*-.2,0,0]);for(let e=0;e<4;e++)t.a.kotak(-.375,.45+e*.34,-.58-e*.075,.45,.04,.1,`#d9a53a`);t.a.tabung(1.1,.12,.4,.17,.17,.3,`#e8e2d6`,12).tabung(1.1,.42,.4,.15,.15,.01,`#e08a4a`,12).tabung(1.55,.12,.1,.17,.17,.3,`#e8e2d6`,12),t.a.kotak(-1.9,.12,.8,.8,.28,.5,`#c79a68`,.02).kotak(-1.85,.4,.78,.7,.24,.45,`#b98a5a`,.02,[0,.2,0]);let n=rf(),r=rf({kilap:1});return n.userData.nyala.value=.25,r.userData.nyala=n.userData.nyala,n.userData.sendiri=r.userData.sendiri=!0,t.ke(e,n,r),e.userData.nyala=n.userData.nyala,e}var rp=4.2,ip=1.3,ap=ip+If,op=e=>e<=0?0:rp+(e-1)*Lf,sp=e=>e===`P`?new W(12.6,0,1):new W((e.endsWith(`L`)?-1:1)*(ip+If/2),op(parseInt(e,10)),0),cp=(e,t)=>`#`+new q(e).multiplyScalar(t).getHexString(),lp=e=>{let t=c.fasad.isi[e.fasad].warna;return[t[0],t[1],t[2],t[3]||t[1],t[4]||t[2]]},up=7.85,dp=(e,t,n)=>`#`+new q(e).lerp(new q(t),n).getHexString(),fp={t:{value:0}};function pp(e=`#0f86c9`,t=`#5fd8ea`){return new ls({uniforms:{t:fp.t,a:{value:new q(e)},b:{value:new q(t)},m:nf},vertexShader:`varying vec2 u; void main(){ vec4 w = modelMatrix * vec4(position,1.); u = w.xz; gl_Position = projectionMatrix * viewMatrix * w; }`,fragmentShader:`varying vec2 u; uniform float t, m; uniform vec3 a, b; float n(vec2 p){ return sin(p.x*2.3+t)*sin(p.y*2.7-t*.8)+sin(p.x*1.1-p.y*1.9+t*.6); }
      void main(){ float k = pow(1.-abs(n(u*1.35+vec2(n(u*.8),n(u*.9+3.)))*.5), 5.); float w = max(fwidth(u.x), fwidth(u.y)); k = mix(k, .22, smoothstep(.12, .6, w)); vec3 c = mix(a, b, .28+.5*k); c = mix(c, c*vec3(.55,.75,1.15)+vec3(0.,.05,.12), m); gl_FragColor = vec4(c+k*.16, 1.);
      #include <tonemapping_fragment>
      #include <colorspace_fragment>
      }`})}function mp(e=1,t=af.emas){let n=new ff;n.tambah(new Da(.34*e,.34*e,.08*e,24,1,!1,-Math.PI/2,Math.PI),Z,0,0,0,[Math.PI/2,0,0]);for(let t=0;t<7;t++){let r=t/6*Math.PI,i=t%2?.3:.44;n.kotak(Math.cos(r)*(.44+i/2)*e,Math.sin(r)*(.44+i/2)*e-i*e/2,0,.07*e,i*e,.06*e,Z,.01,[0,0,r-Math.PI/2])}return n.kotak(0,-.1*e,0,1.8*e,.06*e,.06*e,Z),n.mesh(t,!1,!1)}function hp(e,t,n,r,i,a,o,s,c=.85){let l=[[-i/2,0],[-i/2,c*.55],[-i/2+.4,c],[i/2-.4,c],[i/2,c*.55],[i/2,0]];for(let i=0;i<5;i++){let[c,u]=l[i],[d,f]=l[i+1],p=Math.hypot(d-c,f-u),m=Math.atan2(-(f-u),d-c),h=t+(c+d)/2,g=r+(u+f)/2;e.a.kotak(h,n,g,p+.05,a,.09,o,0,[0,m,0]).kotak(h,n+a,g,p+.09,.07,.15,s,0,[0,m,0])}}function gp(e,t,n,r,i,a){let o=.85,s=new oo;s.moveTo(-r/2,0),s.lineTo(-r/2,o*.55),s.lineTo(-r/2+.4,o),s.lineTo(r/2-.4,o),s.lineTo(r/2,o*.55),s.lineTo(r/2,0),s.closePath(),e.a.tambah(new Go(s,{depth:.24,bevelEnabled:!1}),i,t,n-.16,2.52,[Math.PI/2,0,0],[1,1,1]);let c=[[-r/2,0],[-r/2,o*.55],[-r/2+.4,o],[r/2-.4,o],[r/2,o*.55],[r/2,0]];hp(e,t,n-.02,2.52,r,.14,i,i);for(let r=0;r<5;r++){let[i,o]=c[r],[s,l]=c[r+1],u=Math.hypot(s-i,l-o),d=Math.atan2(-(l-o),s-i);e.k.kotak(t+(i+s)/2,n+.5,2.52+(o+l)/2,u+.03,.05,.05,a,0,[0,d,0]);let f=Math.max(1,Math.round(u/.3));for(let r=0;r<=f;r++)e.k.kotak(t+i+(s-i)*r/f,n-.02,2.52+o+(l-o)*r/f,.025,.54,.025,a)}}function _p(e,t,n,[r,i,,a,o]){let s=(...e)=>e.map(e=>new W(...e)),c=n+4.3,l=6.46,u=2.95,d=-2.5;e.a.tambah(new Ff(s([l,0,u],[up,0,u],[l,0,d],[up,0,d],[up,c,u],[up,c,2.45],[l,c-1.5,u],[l,c-1.5,2.45],[up,c-2.6,d],[l,c-3.4,d])),dp(r,`#ffffff`,.18)),e.a.tambah(new Ff(s([4.1,n+.5,u],[4.1,n+.5,1.7],[6.4799999999999995,n+.5,u],[6.4799999999999995,n+.5,1.7],[6.4799999999999995,c-1.5,u],[6.4799999999999995,c-1.5,2.45])),dp(r,`#ffffff`,.18));for(let n=1;n<=t+1;n++){let r=op(n)+(n>t?.55:.75);e.a.kotak(7.15,r-.09,u,.98,1.5,.08,i),e.k.kotak(7.15,r,2.97,.8,1.3,.08,`#3f4a55`);let o=n*5%3?`#ffdf9e`:`#8fa6b8`;e.n.kotak(6.96,r+.07,3,.33,1.16,.03,o).kotak(7.34,r+.07,3,.33,1.16,.03,o),n<=t&&e.a.kotak(7.15,op(n)-.06,u,1.4,.07,.05,a).kotak(up,op(n)-.06,.22,.05,.07,5.3,a)}e.a.kotak(7.15,0,2.93,1.46,3.9000000000000004,.14,o).kotak(7.15,3.9000000000000004,u,1.5,.14,.2,i);for(let t=1;t<4;t++)e.a.kotak(7.15,t*.95,3.0050000000000003,1.42,.03,.01,cp(o,.8));e.k.tabung(7.55,c-.35,2.67,.05,.04,.8,`#4a4f5a`,6),e.n.bola(7.55,c+.5,2.67,.14,`#fff3c8`,null,10)}function vp(e,t,n,[r,i,a,o,s]){let c=7.5,l=9.6,u=-2.6-l/2,d=(t,n,r,i,a,o,s,c=e.a)=>c.kotak(t,n,r,o,a,i,s);e.a.kotak(4.4,4,u,6.2,n-rp+.2,l,r),e.a.kotak(3.6,0,u,4.6,rp,l,cp(s,.62));for(let t=0;t<5;t++)e.a.kotak(7.3,0,-3-t*2.2,.4,4.1000000000000005,.4,s);e.a.kotak(7.3,3.7,u,.5,.4,l,s),e.n.kotak(6.4,3.6500000000000004,u,.5,.05,8.1,`#ffe2a4`);for(let n=1;n<=t;n++){let t=op(n);d(c,t-.1,u,l,.1,.08,i);for(let r=0;r<4;r++){let a=-3.9000000000000004-r*2.35,s=r%2,l=(n*7+r*3)%4?`#ffd58a`:`#8fa6b8`;if(d(c,t+(s?.12:.82),a,s?1.5:1.15,s?2.2:1.4,.12,`#3f4a55`,e.k),d(7.55,t+(s?.18:.9),a,s?1.34:1,s?2.06:1.24,.05,l,e.n),d(7.59,t+(s?.18:.9),a,.06,s?2.06:1.24,.04,`#3f4a55`,e.k),s){d(7.9,t-.14,a,2.2,.16,.8,o),d(8.28,t,a,1.7,.62,.09,o);for(let n of[-1,1])e.a.kotak(8.02,t,a+n*.97,.62,.62,.09,o,0,[0,n*.6,0]);d(8.28,t+.62,a,1.75,.07,.15,i)}else d(7.54,t+.72,a,1.4,.1,.2,i)}}e.a.kotak(4.4,n,u,6.5,.22,9.799999999999999,i).kotak(4.4,n+.2,u,5.6,.6,9,r).kotak(4.6,n+.78,u,7.2,.16,10.2,cp(a,.75)),e.a.tambah(mf(l,6,1.2,.3),a,4.6,n+.92,u,[0,Math.PI/2,0])}function yp(e,t){let n=new Kn,r=new pf,i=lp(t),[a,o,s,c,l]=i,u=op(e)+Lf,d=cp(a,.86);_p(r,e,u,i),vp(r,e,u,i);for(let t=1;t<=e;t++){let e=op(t);for(let n of[-1,1]){let i=n*(ip+If/2);if(r.a.kotak(i,e-.14,0,If+.06,.19,5,o),r.a.kotak(i,e-.16,2.54,If+.06,.24,.1,o),gp(r,n*(ap-1.75),e+.02,3.1,c,o),r.a.kotak(n*(ap+.09),e,0,.18,Lf,5.1,a),n<0)for(let i of[-1.2,1.1])r.k.kotak(n*(ap+.19),e+1,i,.04,1.25,1.05,`#4c5a68`),r.n.kotak(n*(ap+.215),e+1.05,i,.01,1.15,.93,(t*7+i*3+n)%3<1?`#ffd58a`:`#8fa6b8`),r.a.kotak(n*(ap+.22),e+.9,i,.1,.08,1.2,o)}}r.a.kotak(0,0,-2.6,ap*2+.36,u,.2,d);for(let e of[-1,1])r.a.kotak(e*(ap+.09),0,-1.6,.18,rp,1.9,a),r.a.kotak(e*(ap+.09),3.7,0,.18,.5,5.1,a),r.k.kotak(e*(ap+.06),0,2.38,.34,4.04,.34,l,.03).kotak(e*3.9,0,2.62,.3,4.04,.3,l,.03);r.a.kotak(0,3.8600000000000003,2.58,ap*2+.4,.36,.24,l),r.k.kotak(0,.02,-2.3,ip*2,u,.1,`#33415f`);for(let t=0;t<=e;t++){let e=op(t),n=t?Lf:rp;for(let t of[-1,1])r.k.kotak(t*1.27,e,2.45,.1,n,.12,Z);r.k.kotak(0,e-.06,2.45,ip*2,.14,.14,Z),r.n.kotak(0,e+n-.35,-2.2,ip*1.5,.06,.04,`#ffd58a`);for(let t of[-1,1])r.k.kotak(t*.62,e,-2.2,.05,n,.05,`#c9a55a`);r.a.kotak(bp(t)*.98,e-.02,.4,.62,.1,2,o).kotak(-bp(t)*.98,e-.02,.4,.62,.1,2,o)}for(let e of[-1,1]){let t=e*(ip+If/2+.1),n=u+.72,i=1.2;r.a.kotak(t,u-.02,0,If+.3,.3,5.3,o),r.a.kotak(t,u+.2,-.1,If-.1,.62,4.8,a);for(let e=0;e<6;e++)r.k.kotak(t-2.05+e*.82,u+.4,2.3,.5,.28,.05,`#4a3a34`);r.a.kotak(t+e*.05,n-.02,.1,If+1,.16,6.3,cp(s,.75)),r.a.tambah(mf(If,5,i,.72),s,t,n+.12,.1);for(let e=1;e<5;e++)r.a.kotak(t,n+.12+e*i/6,.1+(2.5+.72)*(1-e/6)+.02,(If+1.4)*(1-e*.125),.04,.05,cp(s,.82))}let f=u+2.7;r.a.kotak(0,u,-.2,2.7,2.7,4.5,a).kotak(0,f,-.2,3.1,.22,4.9,o).kotak(0,f+.22,-.2,2.7,.1,4.5,d);for(let e=0;e<2;e++)r.n.kotak(0,u+.42+e*.62,2.06,.7,.36,.03,`#ffdc96`);r.a.kotak(0,u+1.62,2.06,2.2,.96,.06,cp(s,.9),.04),r.ke(n);let p=mp(.62);p.position.set(0,u+1.88,2.14),n.add(p);let m=_f(`#ffc860`,3.4,.3);m.position.set(0,u+2.1,2.4),m.userData.malam=1,n.add(m);let h=new qi(new Xo(ip*2,u),af.kaca);return h.position.set(0,u/2,2.44),h.userData.kaca=1,n.add(h),n.userData.atas=u,n.userData.menara=f+.3,n}var bp=()=>1;function xp(e,t={},n){let r=new Kn,i=new pf,[a,o]=c.lantai.isi[e.lantai].warna,s=ap*2;for(let e=0;e<14;e++)for(let t=0;t<6;t++)i.k.kotak(-s/2+(e+.5)*s/14,.02,-2.5+(t+.5)*5/6,s/14-.006,.08,5/6-.006,(e+t)%2?a:o);if(e.lantai===`emas`)for(let e=0;e<9;e++)i.k.kotak(-5.6+e*1.4,.105,Math.sin(e)*1.4,1.1,.006,.02,Z,0,[0,e,0]);if(e.lantai===`permadani`)for(let e of[-2.1,2.1])i.k.kotak(0,.105,e,12.6,.006,.1,Z);i.k.kotak(0,-.02,3.6,5.2,.1,2.2,`#4a4044`).kotak(0,.02,3.3,4.6,.08,1.6,`#5b4f52`),i.a.kotak(-ap/2-.65,.1,-2.42,If,3.9000000000000004,.08,`#efe2c8`).kotak(ap/2+.65,.1,-2.42,If,3.9000000000000004,.08,`#efe2c8`),i.a.kotak(0,3.96,0,s,.06,5,`#fbf5ea`),i.n.kotak(-3.9,3.93,.4,3.4,.03,.1,`#ffdf9e`).kotak(3.9,3.93,.4,3.4,.03,.1,`#ffdf9e`).kotak(-3.9,3.93,-1.4,3.4,.03,.1,`#ffdf9e`).kotak(3.9,3.93,-1.4,3.4,.03,.1,`#ffdf9e`),i.k.kotak(-4.35,.1,-2.3,3.6,3.3,.1,`#4a2c1f`);for(let e=0;e<15;e++)i.a.kotak(-6.05+e*.243,.1,-2.2,.1,3.3,.1,e%2?`#7a4a30`:`#8c5838`);i.k.kotak(-4.35,.1,-.75,3,1,.62,`#f3dcae`,.04).kotak(-4.35,1.1,-.75,3.2,.09,.78,`#3b2a26`,.03);for(let e=0;e<12;e++)i.n.kotak(-5.68+e*.242,.24,-.43,.045,.76,.02,`#ffc45e`);i.k.kotak(-3.45,1.19,-.85,.5,.34,.05,`#2b2f3a`,.02).tabung(-5.3,1.19,-.6,.1,.1,.03,Z,14),i.k.bola(-5.3,1.24,-.6,.085,Z,[1,.8,1],12);for(let e=0;e<6;e++)i.a.kotak(-6.2+e*.35,3.45+e*.1,-1.2,.22,.06,2.3,`#7a4a30`,0,[0,0,.3]);for(let[e,t,n]of[[5.2,-1.75,0],[2.6,-1.75,0]]){i.k.kotak(e,.14,t,1.7,.34,.72,`#3a2a2a`,.1).kotak(e,.4,t-.3,1.7,.5,.2,`#3a2a2a`,.09);for(let n of[-1,1])i.k.kotak(e+n*.82,.14,t,.2,.52,.74,`#3a2a2a`,.08);for(let n of[-1,1])i.a.kotak(e+n*.4,.5,t-.12,.32,.3,.12,[`#c98a2b`,`#a63a2b`][(n+1)/2],.05,[-.2,0,0])}i.k.kotak(3.9,1.7,-2.36,2.1,1.2,.06,Z);let l=new qi(new Xo(1.95,1.05),new ki({map:Cp()}));l.userData.bersama=!0,l.position.set(3.9,2.3,-2.31),r.add(l);let u=(e,t,n=1)=>{i.k.tabung(e,.1,t,.15*n,.2*n,.5*n,`#3d2b2b`,12),i.a.tabung(e,.55*n,t,.05*n,.02,1.1*n,`#5a3a2a`,6,[0,0,.12]);for(let r=0;r<26;r++){let a=r*2.4,o=(.2+r%5*.11)*n;i.a.bola(e+Math.cos(a)*o,(1.25+r%7*.13)*n,t+Math.sin(a)*o*.7,.1*n,[`#f4a3bb`,`#fbcfdc`,`#e97fa0`][r%3],null,6)}};u(-2.05,-1.9,1),e.pusat===`kosong`&&(u(4,.9,1.05),i.k.kotak(4,.1,.9,.9,.12,.9,`#5b4f52`,.03));let d=4.1,f=.75;if(e.pusat===`piano`){let e=new oo;e.moveTo(-.75,-.5),e.lineTo(.75,-.5),e.lineTo(.75,.1),e.quadraticCurveTo(.5,.9,-.1,1),e.quadraticCurveTo(-.75,1,-.75,.4),i.k.tambah(new Go(e,{depth:.26,bevelEnabled:!1}),`#17141a`,d,.95,f,[Math.PI/2,0,Math.PI]).kotak(d,.72,1.37,1.4,.06,.22,`#fff`).kotak(d,.78,1.3199999999999998,1.4,.02,.1,`#17141a`);for(let[e,t]of[[-.6,.4],[.6,.4],[0,-.7]])i.k.tabung(d+e,.1,f+t,.05,.05,.65,`#17141a`,8);i.k.tambah(new wa(1.3,.03,1.1),`#221d26`,4.199999999999999,1.45,.4,[0,0,.5]).kotak(d,.5,1.9,.7,.1,.32,`#a63a2b`,.03).tabung(d,.1,1.9,.04,.04,.4,Z,8)}if(e.pusat===`akuarium`){i.k.kotak(d,.1,f,2.4,.5,.7,`#3b2a26`,.03).kotak(d,2,f,2.4,.1,.7,`#3b2a26`,.02),i.n.kotak(d,.6,f,2.3,1.4,.56,`#2f9fc4`).kotak(d,.6,.77,2.28,.16,.56,`#e8d3a0`);for(let e=0;e<6;e++)i.a.tabung(3.0999999999999996+e*.4,.7,1.05,.04,.02,.5+e%3*.2,`#3f9a5a`,5);r.userData.ikan=new W(d,1.3,1.08)}if(e.pusat===`pohon`){i.k.tabung(d,.1,f,.75,.7,.4,`#5b4f52`,22),i.a.tabung(d,.4,f,.16,.1,1.5,`#5a3a2a`,9,[0,0,.08]);for(let e=0;e<60;e++){let t=e*2.4,n=Math.sqrt(e/60)*1.15;i.a.bola(d+Math.cos(t)*n,2.15+(1-n/1.2)*.9+e%4*.08,f+Math.sin(t)*n*.8,.2,[`#f4a3bb`,`#fbcfdc`,`#e97fa0`,`#fff0f4`][e%4],null,7)}}if(e.pusat===`naga`){i.k.tabung(d,.1,f,.8,.65,.5,`#5b4f52`,8).tabung(d,.6,f,.3,.22,.3,Z,10).bola(d,1.4,f,.34,Z,[.9,1.4,.8],14).bola(d,2.05,.83,.19,Z,null,12).tambah(new Oa(.07,.24,6),`#fff0c0`,d,2.02,1.05,[Math.PI/2,0,0]);for(let e of[-1,1])for(let t=0;t<6;t++)i.k.kotak(d+e*(.35+t*.15),1.15+t*.1,.65,.11,.95-t*.06,.05,Z,.02,[0,0,e*(-.55-t*.09)]);for(let e=-2;e<=2;e++)i.k.kotak(d+e*.11,.75,.6,.1,.5,.04,Z,.01,[0,0,e*-.16])}let p=[-3.9,3.9];if(e.gantung===`bulat`)for(let e of[-3.4,3.2,4.8])i.k.tabung(e,3.45,.3,.012,.012,.5,`#444`,4),i.n.bola(e,3.35,.3,.19,`#ffe0a0`,null,14);if(e.gantung===`rotan`)for(let e of[-3.4,3.2,4.8])i.k.tabung(e,3.5,.3,.012,.012,.45,`#444`,4),i.a.cincin(e,3.2,.3,.3,.05,`#b98048`,[Math.PI/2,0,0]).cincin(e,3.34,.3,.24,.05,`#d29c5f`,[Math.PI/2,0,0]).cincin(e,3.46,.3,.14,.05,`#b98048`,[Math.PI/2,0,0]),i.n.bola(e,3.22,.3,.15,`#ffd98a`,null,12);if(e.gantung===`kristal`)for(let e of p)for(let t=0;t<3;t++){let n=.7-t*.2,r=3.65-t*.22;i.k.cincin(e,r,.3,n,.025,Z,[Math.PI/2,0,0]);for(let a=0;a<14-t*3;a++){let o=a/(14-t*3)*6.283;i.n.tambah(new Yo(.05),`#fff6df`,e+Math.cos(o)*n,r-.1,.3+Math.sin(o)*n,null,[.8,1.7,.8])}}if(e.gantung===`planet`&&(i.n.bola(3.9,3.2,.3,.34,`#ffb84a`,null,18),[[`#c9a58a`,.6,.09],[`#5f9fd8`,.9,.12],[`#d9654a`,1.2,.1],[`#e2c48a`,1.6,.2]].forEach(([e,t,n],r)=>{i.k.cincin(3.9,3.2,.3,t,.008,`#cdb98a`,[Math.PI/2,0,0],6.283,40).bola(3.9+Math.cos(r*2)*t,3.2,.3+Math.sin(r*2)*t,n,e,null,12)}),i.n.bola(-3.6,3.3,.3,.2,`#ffe0a0`,null,14)),e.gantung===`air`)for(let e of p)for(let t=0;t<60;t++){let n=t*2.4,r=+Math.sqrt(t/60);i.n.kotak(e+Math.cos(n)*r,2.75+r*.5+t%4*.12,.3+Math.sin(n)*r*.7,.02,.4,.02,t%3?`#ffd070`:`#fff3d0`)}for(let e of[-1,1]){let t=e*2.2;i.a.kotak(t,.06,3.5,.62,.42,.72,`#cfc8bd`,.03).bola(t,.8,3.42,.27,`#f7f4ee`,[.95,1.2,1],12).bola(t,1.2,3.6,.23,`#f7f4ee`,null,12).bola(t,1.14,3.8,.1,`#f7f4ee`,[1.2,.8,1],8);for(let e=0;e<9;e++){let n=e/9*6.283;i.a.bola(t+Math.cos(n)*.22,1.24+Math.sin(n)*.22,3.54,.085,`#ebe5da`,null,7)}for(let e of[-1,1])i.a.tabung(t+e*.13,.47,3.7,.075,.07,.36,`#f7f4ee`,8).bola(t+e*.13,.52,3.7800000000000002,.09,`#f7f4ee`,null,7);i.a.bola(t-e*.13,.56,3.84,.1,Z,null,8),i.a.bola(t-.075,1.25,3.81,.022,`#333`,null,5).bola(t+.075,1.25,3.81,.022,`#333`,null,5)}if(i.k.kotak(0,3.9000000000000004,3.35,4.2,.07,.06,Z).kotak(-2.1,3.9000000000000004,2.9,.06,.07,1,Z).kotak(2.1,3.9000000000000004,2.9,.06,.07,1,Z),t.kucing&&i.a.kotak(-2.75,1.19,-.72,.5,.07,.36,`#c4483a`,.04),n===`natal`){i.a.tabung(1.75,.1,1.7,.12,.12,.3,`#5a3a2a`,8);for(let e=0;e<4;e++)i.a.tambah(new Oa(.6-e*.13,.62,12),e%2?`#2f7a4a`:`#3a8c56`,1.75,.65+e*.38,1.7);for(let e=0;e<18;e++)i.n.bola(1.75+Math.cos(e*2.4)*(.55-e*.027),.5+e*.085,1.7+Math.sin(e*2.4)*(.55-e*.027),.045,[`#ffd24a`,`#ff6a5a`,`#8fe0ff`][e%3],null,6);i.n.tambah(new Yo(.13),`#ffd24a`,1.75,2.28,1.7)}if(n===`imlek`||n===`lebaran`)for(let e=0;e<7;e++){let t=-5.4+e*1.8;n===`imlek`?(i.n.bola(t,3.35,2.2,.2,`#e8402f`,[1,.85,1],12),i.k.tabung(t,3.5,2.2,.08,.08,.04,Z,10).tabung(t,3,2.2,.02,.03,.16,Z,6)):(i.n.tambah(new es(.16,.035,6,16,4.4),`#ffd97a`,t,3.4,2.2,[0,0,2.5]),i.a.kotak(t+.5,3.2,2.2,.22,.22,.06,e%2?`#5fae5a`:`#8fcf6a`,.02,[0,0,.78]))}if(n===`merdeka`)for(let e=0;e<16;e++)i.a.kotak(-6+e*.8,3.55,2.72,.4,.13,.02,`#d8262f`).kotak(-6+e*.8,3.42,2.72,.4,.13,.02,`#ffffff`);let m=rf({titik:new W(-3.4,3.1,.5)}),h=rf({kilap:1,titik:new W(3.6,3.1,.5)});return m.userData.sendiri=h.userData.sendiri=!0,m.userData.nyala.value=h.userData.nyala.value=1.25,i.ke(r,m,h),r}var Sp;function Cp(){return Sp??=hf(512,272,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);r.addColorStop(0,`#6b3a2a`),r.addColorStop(.55,`#d98a3a`),r.addColorStop(1,`#8a5a2a`),e.fillStyle=r,e.fillRect(0,0,t,n),e.fillStyle=`#f7d489`,e.beginPath(),e.arc(400,96,34,0,7),e.fill();for(let[t,n,r,i]of[[70,110,1.5,`#3a2018`],[220,90,1.9,`#f1e2c8`],[330,128,1.4,`#5a2a1c`]]){e.save(),e.translate(t,n),e.scale(r,r),e.fillStyle=e.strokeStyle=i,e.beginPath(),e.ellipse(26,26,27,11,-.06,0,7),e.fill(),e.beginPath(),e.moveTo(40,24),e.lineTo(56,0),e.lineTo(72,8),e.lineTo(67,14),e.lineTo(58,12),e.lineTo(50,32),e.fill(),e.lineWidth=5,e.lineCap=e.lineJoin=`round`;for(let t of[[8,30,-6,42,-14,54],[16,32,12,46,2,58],[40,32,54,40,62,34],[44,32,60,46,74,48]])e.beginPath(),e.moveTo(t[0],t[1]),e.lineTo(t[2],t[3]),e.lineTo(t[4],t[5]),e.stroke();e.lineWidth=6,e.beginPath(),e.moveTo(0,22),e.quadraticCurveTo(-18,10,-28,22),e.stroke(),e.beginPath(),e.moveTo(54,2),e.quadraticCurveTo(40,4,34,18),e.stroke(),e.restore()}e.fillStyle=`rgba(60,25,10,.45)`,e.fillRect(0,236,t,40)})}function wp(e,t){let n=new Kn,r=new pf,i=0,a=()=>(Math.sin(++i*91.7)*43758.5%1+1)%1,o=e===`lampu`,s=t.match(/^(.+?)\s+(hotel|condotel)\s*$/i),c=(s?s[1]:t).toUpperCase(),l=s?s[2]:``;r.a.kotak(0,0,-.35,7.2,1.75,.7,`#3f7338`,.16);for(let e of[-1,1])r.a.kotak(e*3.3,0,.05,1,e<0?2.25:1.95,1.1,`#467d3d`,.14);for(let e=0;e<74;e++){let t=e%2?1:-1,n=a(),i=a();e<52?r.a.bola(t*(2.88+n*.86),.15+i*(t<0?1.95:1.65),.52+a()*.1,.15+n*.08,[`#4f8f45`,`#5f9f4c`,`#3f7a3c`][e%3],[1,1,.55],6):r.a.bola(-3.4+(e-52)*.325,1.72,-.3,.24,[`#4f8f45`,`#5f9f4c`,`#3f7a3c`][e%3],[1,.6,1],6)}r.n.bola(-3.3,2.5,.05,.22,`#fff0cc`,null,12),r.k.tabung(-3.3,2.2,.05,.1,.1,.12,`#4a4f5a`,8),r.a.kotak(0,.1,.12,5.5,1.86,.4,`#cbc2b2`,.03).kotak(0,1.93,.14,5.9,.14,.56,`#ddd5c6`,.03);for(let e=0;e<9;e++)r.a.bola(-2.4+e*.6,.1,.72,.24,e%2?`#8fb84a`:`#4a8440`,[1,.8,.8],8);for(let e of[-1.9,1.7])for(let t=0;t<9;t++)r.a.tambah(new Oa(.045,.5,4),t%2?`#a9c08a`:`#8fae74`,e+Math.cos(t*.7)*.13,.36,.92+Math.sin(t*.7)*.1,[Math.sin(t*.7)*.8,0,-Math.cos(t*.7)*.8]);let u=hf(1024,320,(e,t,n)=>{let r=e.createLinearGradient(0,0,0,n);if(o?(r.addColorStop(0,`#ffd684`),r.addColorStop(.5,`#f0a93c`),r.addColorStop(1,`#c97a1e`)):(r.addColorStop(0,`#6d6a64`),r.addColorStop(1,`#4b4844`)),e.fillStyle=r,e.fillRect(0,0,t,n),o){e.strokeStyle=`rgba(255,240,200,.35)`;for(let n=0;n<24;n++)e.beginPath(),e.moveTo(0,n*14),e.bezierCurveTo(300,n*14+20,700,n*14-20,t,n*14+8),e.stroke()}else for(let t=0;t<8;t++)for(let n=-1;n<9;n++)e.fillStyle=[`rgba(255,240,215,.10)`,`rgba(20,18,16,.14)`,`rgba(190,170,140,.16)`,`rgba(120,130,130,.14)`][Math.floor(a()*4)],e.fillRect(n*128+t%2*60+2,t*40+2,124,36);e.fillStyle=o?`#5a2314`:`#ffd987`,o||(e.shadowColor=`rgba(20,10,0,.75)`,e.shadowBlur=6,e.shadowOffsetY=5),e.textAlign=`center`,e.textBaseline=`middle`;let i=124;do e.font=`${i}px Limelight, Georgia, serif`,i-=4;while(e.measureText(c).width>t-100&&i>30);if(e.fillText(c,t/2,l?196:214),l){e.font=`700 46px "Plus Jakarta Sans Variable", sans-serif`;try{e.letterSpacing=`14px`}catch{}e.fillText(l.toUpperCase(),t/2+7,278)}e.save(),e.translate(t/2,104),e.beginPath(),e.arc(0,0,32,Math.PI,0),e.fill();for(let t=0;t<7;t++)e.save(),e.rotate(-Math.PI/2+t/6*Math.PI),e.fillRect(-4,-84+t%2*16,8,40-t%2*12),e.restore();e.fillRect(-96,4,192,6),e.restore()}),d=new qi(new Xo(4.5,1.4),new ki({map:u,toneMapped:!1}));d.material.userData.sendiri=!0,d.position.set(0,.98,.37),n.add(d),r.k.kotak(0,.22,.31,4.66,1.52,.06,o?`#fff1cc`:`#8a7a5c`,.02);let f=_f(`#ffb84a`,7.5,o?.42:.26);if(f.position.set(0,1,.7),f.userData.malam=1,n.add(f),e===`lampu`)for(let e=0;e<34;e++){let t=e/34*12.4,[n,i]=t<4.8?[-2.4+t,1.78]:t<6.2?[2.4,1.78-(t-4.8)*1.14]:t<11?[2.4-(t-6.2),.18]:[-2.4,.18+(t-11)*1.14];r.n.bola(n,i,.42,.055,e%2?`#fff4cf`:`#ffc24a`,null,7)}if(e===`neon`){r.n.kotak(0,1.8,.4,4.8,.05,.05,`#ff7ab0`).kotak(0,.13,.4,4.8,.05,.05,`#ff7ab0`).kotak(-2.4,.13,.4,.05,1.7,.05,`#5fe0f0`).kotak(2.4,.13,.4,.05,1.7,.05,`#5fe0f0`);let e=_f(`#ff7ab0`,6,.4);e.position.set(0,1.6,.8),e.userData.malam=1,n.add(e)}if(e===`mahkota`){for(let e=-4;e<=4;e++)r.k.tambah(new Oa(.16,.62-Math.abs(e)*.06,6),Z,e*.44,2.28-Math.abs(e)*.03,0).bola(e*.44,2.63-Math.abs(e)*.06,0,.07,e%2?`#e8402f`:`#5fd6e8`,null,8);r.k.kotak(0,2,0,4.2,.14,.4,Z,.03)}return r.ke(n),n}function Tp(e,t,n){let r=new Kn,i=new pf;if(r.userData.jenis=e,e===`taman`)for(let e of[-1,1]){i.a.kotak(0,n,e*.9-.2,2.6,.3,.5,`#8a5a3a`,.03);for(let t=0;t<9;t++)i.a.bola(-1.1+t*.28,n+.42+t%3*.08,e*.9-.2,.2,[`#5f9a4a`,`#7ab85a`,`#f4a3bb`,`#4a8440`][t%4],null,7);i.a.tabung(e*.95,n,-.2,.1,.07,.9,`#6a4a2a`,7);for(let t=0;t<7;t++)i.a.bola(e*.95+Math.cos(t)*.3,n+1.1+t%3*.18,-.2+Math.sin(t)*.3,.27,t%2?`#5f9a4a`:`#7ab85a`,null,8)}if(e===`sorot`)for(let e of[-1,1]){i.k.tabung(e*.9,n,.6,.2,.26,.4,`#333842`,12);let t=new qi(new Da(2.2,.2,26,20,1,!0),new ki({color:`#ffe6a8`,transparent:!0,opacity:.11,side:2,depthWrite:!1,blending:2,fog:!1}));t.geometry.translate(0,13,0),t.position.set(e*.9,n+.4,.6),t.rotation.z=-e*.35,t.userData.sorot=e,t.material.userData.sendiri=!0,r.add(t)}if(e===`balon`){for(let e=0;e<12;e++)i.a.tambah(new $o(1.7,5,14,e/12*6.283,.5236),e%2?`#e2ab3e`:`#c4483a`,0,6,0,null,[1,1.12,1]);i.a.tambah(new Oa(.95,1.1,12,1,!0),`#e2ab3e`,0,4.05,0,[Math.PI,0,0]).kotak(0,2.5,0,.8,.5,.8,`#8a5a2b`,.05);for(let e of[-1,1])for(let t of[-1,1])i.a.tabung(e*.36,3,t*.36,.015,.015,.9,`#5a3a22`,4);i.n.bola(0,3.7,0,.16,`#ffc24a`,null,8),i.a.tabung(0,0,0,.02,.02,2.6,`#5a3a22`,4),r.position.set(-5.4,n-2,-.5)}if(e===`heli`){i.k.tabung(0,n+.5,-.2,2.2,2.2,.16,`#4a4f5a`,28).cincin(0,n+.68,-.2,1.8,.06,`#ffd24a`,[Math.PI/2,0,0],6.283,36);for(let e of[-1,1])i.k.tabung(e*1.1,n,-.2,.1,.1,.5,`#8a909a`,8).kotak(e*.4,n+.665,-.2,.18,.02,1.5,`#ffffff`);i.k.kotak(0,n+.665,-.2,.8,.02,.18,`#ffffff`);for(let e=0;e<12;e++)i.n.bola(Math.cos(e*.5236)*2.1,n+.7,-.2+Math.sin(e*.5236)*2.1,.05,e%2?`#ff6a4a`:`#7affb0`,null,6)}if(e===`matahari`){let e=new Kn,t=new ff;t.cincin(0,0,0,2.3,.13,Z,null,6.283,48).cincin(0,0,0,1.75,.06,Z,null,6.283,40);for(let e=0;e<24;e++){let n=e/24*6.283,r=e%2?.75:1.25;t.tambah(new Oa(.13,r,5),Z,Math.cos(n)*(2.4+r/2),Math.sin(n)*(2.4+r/2),0,[0,0,n-Math.PI/2])}e.add(t.mesh(af.emas));let a=new ff;a.tambah(new $o(1.2,22,14),`#ffc64a`,0,0,0,null,[1,1,.35]),e.add(a.mesh(af.nyala,!1,!1)),e.position.set(0,n+3.2,-1.2),e.userData.putar=1,r.add(e);let o=_f(`#ffb840`,15,.5);o.position.copy(e.position),r.add(o),i.k.tabung(0,n,-1.2,.3,.18,.8,Z,12)}return i.ke(r),r}function Ep(e,t,n,r=1,i=0,a=0){let o=i===1?[`#f4a3bb`,`#fbcfdc`,`#e97fa0`]:[`#4f8f45`,`#6aa852`,`#3f7a3c`];e.a.tabung(t,a,n,.2*r,.12*r,1.7*r,`#6a4a32`,7);for(let i=0;i<9;i++){let s=i*2.4,c=(.35+i%3*.28)*r;e.a.tambah(new Jo((.75-i%3*.1)*r,1),o[i%3],t+Math.cos(s)*c,a+(2.1+i%4*.33)*r,n+Math.sin(s)*c)}}function Dp(e,t,n,r=1,i=0){let a=t,o=i;for(let t=0;t<7;t++)e.a.tabung(a,o,n,(.16-t*.008)*r,(.14-t*.008)*r,.56*r,t%2?`#8a6a48`:`#9a7a56`,8),a+=t*.025*r,o+=.54*r;for(let t=0;t<9;t++){let i=t/9*6.283;for(let t=0;t<4;t++){let s=(.3+t*.38)*r;e.a.tambah(new wa(.44*r,.04,(.34-t*.06)*r),t%2?`#4f9a4a`:`#66b058`,a+Math.cos(i)*s,o+(.18-t*t*.085)*r,n+Math.sin(i)*s,[0,-i,-.1-t*.24])}}e.a.bola(a,o-.08,n,.17*r,`#7a5a32`,null,8)}function Op(e,t){for(let t=0;t<46;t++)e.a.kotak(-14.6+t*.72,-.03,7.55,.72,.24,.54,t%2?`#2b2b2e`:`#f4f1ea`);let n=-7.35,r=5.9;e.a.kotak(n,0,r,1.15,2,1.15,`#e9e4da`).kotak(n,1.98,r,1.6,.16,1.6,`#f6f2ea`,.02).kotak(n,0,r,1.22,.5,1.22,`#8b857d`),e.k.kotak(n,.85,6.460000000000001,.84,.85,.06,`#3f4a55`).kotak(-6.789999999999999,.85,r,.06,.85,.84,`#3f4a55`),e.n.kotak(n,.9,6.48,.74,.75,.04,`#ffe2a4`).kotak(-6.77,.9,r,.04,.75,.74,`#ffe2a4`),e.a.kotak(-6.2,0,6.85,.3,1,.3,`#e8b23a`,.03);let i=2.18;for(let t=0;t<9;t++){let n=.25+t*.5;e.a.kotak(-6.2+Math.cos(i)*n,.95+Math.sin(i)*n-.05,6.85,.5,.1,.08,t%2?`#2b2b2e`:`#fbf8f2`,0,[0,0,i])}if(e.k.kotak(-5.6,0,7,.07,1.2,.07,`#c9c2b6`).kotak(-5.6,1,7.03,.52,.52,.05,`#2355a8`,.02),e.n.tambah(new Oa(.13,.24,3),`#ffffff`,-5.6,1.27,7.07,[0,0,0],[1,1,.1]),t!==`palem`&&t!==`sakura`){let t=7.3,n=5.3;for(let r=0;r<14;r++){let i=r/14*6.283;e.a.kotak(t+Math.cos(i)*.95,0,n+Math.sin(i)*.75,.4,.3,.2,r%2?`#2b2b2e`:`#f4f1ea`,0,[0,-i+Math.PI/2,0])}e.a.tabung(t,0,n,.85,.8,.26,`#6fae55`,18).tabung(t,.2,n,.1,.08,1.2,`#6a4a32`,7).bola(t,1.75,n,.82,`#4a8440`,[1,.72,1],12);for(let r=0;r<16;r++)e.a.bola(t+Math.cos(r*2.4)*.6,1.75+Math.sin(r*1.7)*.3,n+Math.sin(r*2.4)*.6,.26,r%2?`#5f9a4a`:`#6aa852`,null,6);Dp(e,-8.7,3.4,1.15)}}function kp(e){let t=new Kn,n=new pf;Op(n,e),((e,t,r,i)=>n.a.kotak(e,0,t,r,.16,i,`#c9bfae`,.02).kotak(e,.1,t,4.4399999999999995,.1,5.04,`#7ab055`))(-9.9,1.2,4.6,5.2),n.a.kotak(-9.9,.18,-1.3,4.3,.5,.4,`#4f8a42`,.1),Ep(n,-11.2,.3,1,+(e===`sakura`));for(let e of[-5,-3.4,3.4,5])n.a.kotak(e,0,4,1.1,.3,.5,`#b9ab98`,.03).bola(e-.25,.42,4,.26,`#5f9a4a`,[1,.8,.8],8).bola(e+.25,.42,4,.26,`#4a8440`,[1,.8,.8],8);if(e!==`rumput`)for(let e=0;e<26;e++)n.a.bola([-5,-3.4,3.4,5][e%4]+(e*.37%1-.5)*.9,.58,4.05+(e*.73%1-.5)*.4,.085,[`#f2784b`,`#f2c230`,`#e7718f`,`#fff`][e%4],null,6);if(e===`bunga`)for(let e=0;e<60;e++)n.a.bola(-11.7+e*.618%1*3.8,.28,1+e*.317%1*2.5,.11,[`#f2784b`,`#f2c230`,`#e7718f`,`#fff`,`#8a5fa8`][e%5],null,6);if(e===`palem`)for(let[e,t,r]of[[-8.6,2.6,1.05],[-10.3,2.9,.9],[-8.4,4.3,1],[7.7,5.2,1],[-12.3,2.4,1.1]])Dp(n,e,t,r);if(e===`airmancur`){let e=-9.5;n.k.tabung(e,.15,2,1.5,1.45,.45,`#efe6d6`,30).tabung(e,.5,2,.22,.16,.9,`#efe6d6`,12).tabung(e,1.35,2,.3,.75,.22,`#efe6d6`,22).tabung(e,1.55,2,.1,.08,.4,Z,10);let r=new qi(new Ea(1.36,28),pp(`#2f9fc4`,`#c9f2f6`));r.rotation.x=-Math.PI/2,r.position.set(e,.62,2),t.add(r),t.userData.mancur=new W(e,1.95,2)}if(e===`sakura`){Ep(n,-8.7,2.8,.85,1),Ep(n,7.8,5.3,.8,1),Ep(n,-12,2.8,.75,1);for(let e=0;e<70;e++)n.a.tabung(-12+e*.618%1*4.4,.205,-.5+e*.317%1*4,.06,.06,.01,`#fbcfdc`,5)}if(e===`lentera`){for(let e=0;e<22;e++){let t=-11.8+e*.618%1*3.9,r=-.4+e*.317%1*3.8,i=.9+e%4*.5;n.k.tabung(t,.15,r,.02,.02,i,`#5a3a22`,4),n.n.tabung(t,i+.1,r,.13,.13,.26,[`#ffb84a`,`#ff8a4a`,`#ffd97a`][e%3],8)}for(let e=0;e<4;e++){let n=_f(`#ffae4a`,3.2,.35);n.position.set(-11.2+e*1.1,1.8,1.5),n.userData.malam=1,t.add(n)}}return n.ke(t),t}function Ap(e){let t=new Kn,n=new pf;if(t.position.set(12.6,0,1),!e){n.a.kotak(0,0,0,9,.1,6.6,`#b8a070`).kotak(0,.06,0,8.6,.06,6.2,`#a9b96a`);for(let e=0;e<9;e++)for(let t of[-3.3,3.3])n.a.kotak(-4.4+e*1.1,0,t,.1,.8,.1,`#e8ddc8`);for(let e of[-3.3,3.3])n.a.kotak(0,.5,e,9,.08,.05,`#e8ddc8`);for(let e=0;e<26;e++)n.a.tambah(new Oa(.1,.4,4),`#7a9a4a`,-4+e*.618%1*8,.28,-2.8+e*.317%1*5.6);return n.a.kotak(-1,0,1.8,.1,1.5,.1,`#8a5a3a`).kotak(1,0,1.8,.1,1.5,.1,`#8a5a3a`).kotak(0,.8,1.85,2.6,.9,.08,`#f6ead2`,.03),n.ke(t),t}let r=e>=10?3:e>=7?2:+(e>=4),i=0,a=()=>(Math.sin(++i*57.3)*43758.5%1+1)%1;for(let e=0;e<12;e++)for(let t=0;t<9;t++)n.a.kotak(-4.2+e*.765,0,-2.95+t*.74,.75,.12,.72,(e+t)%2?`#e9e2d4`:`#b9b4ac`);n.a.kotak(0,0,-3.4,9.2,2.6,.3,`#4a4446`);for(let e=0;e<8;e++)for(let t=0;t<20;t++){let r=a();n.a.kotak(-4.35+t*.455+e%2*.1,.06+e*.31,-3.24,.42,.28,.06+r*.05,[`#5a5254`,`#6b6262`,`#4a4446`,`#807670`][Math.floor(r*4)],.03)}n.a.kotak(0,2.6,-3.4,9.4,.12,.5,`#8c8078`),n.a.kotak(0,2.7,-3.42,9.2,2.2,.16,`#e9dfc8`).kotak(0,4.86,-3.42,9.4,.1,.3,`#8c8078`);let o=new qi(new Xo(9,2.04),new ds({map:Mp(),roughness:.95}));o.userData.bersama=!0,o.position.set(0,3.78,-3.33),t.add(o);for(let e=0;e<4;e++){n.k.kotak(-3.4+e*2.27,1.7,-3.1,.18,.34,.16,`#fff`),n.n.kotak(-3.4+e*2.27,1.66,-3.1,.14,.04,.12,`#ffe0a0`);let r=_f(`#ffcf80`,1.9,.5);r.position.set(-3.4+e*2.27,1.35,-3),r.userData.malam=1,t.add(r)}n.a.kotak(0,.06,-2.95,8.8,.3,.4,`#8c8078`,.03);for(let e=0;e<22;e++)n.a.bola(-4.2+e*.4,.48,-2.95,.22,e%3?`#5f9a4a`:`#7ab85a`,[1,1.1,.8],7);let s=new oo;s.moveTo(-3.4,-1.1),s.lineTo(1.2,-1.1),s.bezierCurveTo(2,-1.1,2,1.5,1,1.5),s.lineTo(-2.4,1.5),s.bezierCurveTo(-4,1.5,-4,-1.1,-3.4,-1.1),n.a.tambah(new Go(s,{depth:.05,bevelEnabled:!0,bevelSize:.62,bevelThickness:.01,bevelSegments:1,curveSegments:12}),`#2f6fae`,-.2,.175,-.7,[Math.PI/2,0,0]).tabung(2.9,.11,-.9,1.95,1.95,.04,`#2f6fae`,28),n.k.tambah(new Go(s,{depth:.12,bevelEnabled:!0,bevelSize:.16,bevelThickness:.03,bevelSegments:1,curveSegments:10}),`#f3ead8`,-.2,.17,-.7,[Math.PI/2,0,0]);let c=new qi(new Zo(s,14),pp(`#0b5fc0`,`#4fc6ee`));c.rotation.x=Math.PI/2,c.material.side=2,c.position.set(-.2,.215,-.7),t.add(c),n.k.tabung(2.9,.1,-.9,1.35,1.3,.55,`#d8c6a4`,28),n.a.tabung(1.75,.1,.1,.75,.75,.26,`#cbb893`,18);let l=new qi(new Ea(1.12,28),pp(`#1b78d0`,`#8fe6f2`));l.rotation.x=-Math.PI/2,l.position.set(2.9,.67,-.9),t.add(l);let u=(e,t)=>{n.a.kotak(e,.2,t,.5,.08,1.3,`#8a5a34`,.02).kotak(e,.28,t,.44,.06,1.2,`#fff6e2`,.03).kotak(e,.34,t-.5,.46,.07,.5,`#fff6e2`,.03,[.7,0,0]).kotak(e,.34,t+.36,.3,.08,.2,`#3f7fc0`,.03)},d=(e,t,r)=>{n.a.tabung(e,.1,t,.035,.035,2,`#7a5232`,6).tambah(new Oa(1,.45,8),r,e,2.2,t),n.k.bola(e,2.45,t,.06,Z,null,6)};for(let e=0;e<2+r;e++)u(-3.5+e*1.15,2.25);return d(-2.95,2.4,`#f4ead2`),r>0&&(d(-.65,2.4,`#c4483a`),Dp(n,4.1,1.9,.85),n.k.cincin(-1.6,.3,-.4,.32,.11,`#f2784b`,[Math.PI/2,0,0]),n.k.cincin(.4,.3,.1,.3,.1,`#f2c230`,[Math.PI/2,0,0])),r>1&&n.k.kotak(-3.7,.1,-1.9,.7,2,.7,`#f2c230`,.05).tambah(new es(1.5,.24,8,18,Math.PI*.62),`#e0544a`,-2.3,.55,-1.9,[0,0,Math.PI*.4],[1,1,1.3]),r>2&&(n.a.kotak(.6,2.7,-3.2,1.8,.3,.6,`#8c8078`,.06),t.userData.mancur=new W(.6,2.6,-2.8),n.n.kotak(.6,.3,-2.75,1.4,2.4,.04,`#a9e6f5`)),n.ke(t),t}var jp;function Mp(){return jp||=hf(1024,232,(e,t,n)=>{let r=0,i=()=>(Math.sin(++r*37.9)*43758.5%1+1)%1,a=e.createLinearGradient(0,0,0,n*.6);a.addColorStop(0,`#9fd0e4`),a.addColorStop(1,`#fbe9c4`),e.fillStyle=a,e.fillRect(0,0,t,n);let o=(r,i,a,o)=>{e.fillStyle=o,e.beginPath(),e.moveTo(0,n);for(let n=0;n<=t;n+=8)e.lineTo(n,r-Math.abs(Math.sin(n*a+i))*46-Math.sin(n*a*2.7+i)*9);e.lineTo(t,n),e.fill()};o(112,.4,.0052,`#7fa9b8`),o(126,1.9,.0081,`#7fae8c`);for(let r=0;r<7;r++){e.fillStyle=[`#a9c45a`,`#c8cf62`,`#8fb84e`,`#d9c765`,`#9cbf52`,`#c4a94e`,`#a88b45`][r];let i=122+r*16;e.beginPath(),e.moveTo(0,n);for(let n=0;n<=t;n+=12)e.lineTo(n,i+Math.sin(n*.011+r*.8)*9);e.lineTo(t,n),e.fill(),e.strokeStyle=`rgba(70,90,30,.35)`,e.lineWidth=2,e.beginPath();for(let n=0;n<=t;n+=12)e.lineTo(n,i+Math.sin(n*.011+r*.8)*9);e.stroke()}e.fillStyle=`#8fcbdc`,e.beginPath(),e.moveTo(250,128),e.bezierCurveTo(300,160,190,180,260,n),e.lineTo(370,n),e.bezierCurveTo(270,190,350,160,268,128),e.fill();let s=(t,n,r)=>{e.strokeStyle=`#6a4a2c`,e.lineWidth=7*r,e.beginPath(),e.moveTo(t,n),e.quadraticCurveTo(t+14*r,n-60*r,t+6*r,n-112*r),e.stroke(),e.lineWidth=8*r;for(let i=0;i<8;i++){e.strokeStyle=i%2?`#3f7a3a`:`#5c9a48`;let a=i/8*6.283;e.beginPath(),e.moveTo(t+6*r,n-112*r),e.quadraticCurveTo(t+6*r+Math.cos(a)*34*r,n-132*r+Math.sin(a)*12*r,t+6*r+Math.cos(a)*54*r,n-104*r+Math.sin(a)*26*r),e.stroke()}};s(90,214,1.25),s(150,222,.95),s(934,218,1.3),s(872,226,.9),e.fillStyle=`#8a5a34`,e.fillRect(640,128,74,40),e.fillStyle=`#b57a3e`,e.beginPath(),e.moveTo(624,132),e.lineTo(677,92),e.lineTo(730,132),e.fill(),e.fillStyle=`#4a2c1c`,e.fillRect(668,142,18,26);for(let n=0;n<90;n++)e.fillStyle=[`#f2d25a`,`#e98a4a`,`#fff3d0`][n%3],e.fillRect(i()*t,196+i()*34,5,5);e.fillStyle=`rgba(90,70,40,.10)`;for(let r=0;r<t;r+=128)e.fillRect(r,0,2,n);e.fillRect(0,n/2,t,2)})}function Np(e){let[t,n,,,r]=lp(e),i=new Kn,a=new pf,o=3.8600000000000003,s=(e,t)=>{a.a.kotak((e+t)/2,0,0,t-e,o,.16,r);for(let n=1;n<4;n++)a.a.kotak((e+t)/2,n*.96,.085,t-e,.03,.01,cp(r,.78));for(let n=e+.9;n<t-.2;n+=.9)a.a.kotak(n,0,.085,.03,o,.01,cp(r,.78))};s(-6.5,-1.95),s(1.95,6.5);for(let e of[-5.75,-4.6,3.1,4.4,5.7]){a.a.kotak(e,.35,.1,1,3.1,.1,n).kotak(e,2.62,.16,.9,.1,.08,t),a.n.kotak(e,.45,.15,.82,2.1,.02,`#ffdf9e`).kotak(e,2.76,.15,.82,.56,.02,`#ffcf7a`);for(let t of[-1,1])for(let n=0;n<3;n++)a.a.tabung(e+t*(.36-n*.08),.45,.18,.05,.035,2.1,`#fff3dc`,6);a.k.kotak(e,.45,.17,.04,2.1,.03,`#4a3a34`)}a.a.tambah(new Da(.62,.62,.14,28),n,-3.1,2.25,.1,[Math.PI/2,0,0]),a.n.tambah(new Da(.48,.48,.05,28),`#cfe3ea`,-3.1,2.25,.17,[Math.PI/2,0,0]),a.k.kotak(-3.1,1.77,.21,.06,.96,.03,n).kotak(-3.1,2.22,.21,.96,.06,.03,n);for(let e of[-1,1])a.k.kotak(e*1.65,0,.08,.62,o,.3,`#7d5a41`,.02);a.k.kotak(0,2.95,.08,2.7,.9100000000000001,.3,`#7d5a41`,.02);for(let e=0;e<26;e++){let t=(Math.sin(e*12.7)*43758.5%1+1)%1,n=e%2?1:-1;a.k.kotak(n*(1.42+t*.4),.2+e*.137%1*3.3,.235,.16+t*.12,.03,.01,e%3?`#c9a57f`:`#5a3d2b`,0,[0,0,t*3-1.5])}a.n.kotak(0,.1,0,2.7,2.85,.04,`#ffcf80`),a.k.kotak(0,.1,.06,.07,2.85,.06,Z).kotak(0,2.9,.06,2.7,.08,.08,Z);for(let e of[-1,1])a.k.kotak(e*1.3,.1,.06,.07,2.85,.06,Z).kotak(e*.2,.9,.12,.05,1,.05,Z);return a.a.kotak(-.75,.1,.035,.55,1,.02,`#7a4a30`).bola(.8,1,.03,.42,`#f4a3bb`,[1,.9,.1],10).kotak(.8,.1,.035,.3,.6,.02,`#3d2b2b`),a.ke(i),i.position.set(0,0,2.8),i.userData.arah=0,i}function Pp(e,t){let[n,r,,i]=lp(t),a=new Kn,o=new pf,s=2.72;o.a.kotak(0,0,0,s,Lf,.2,r);for(let e of[-1,1])o.a.kotak(e*(s/2-.12),0,.1,.24,Lf,.18,i);for(let t=0;t<2;t++)o.k.kotak(0,.42+t*1.5,.1,1.05,.92,.06,`#4a3a34`,.02),o.n.kotak(-.24,.49+t*1.5,.13,.4,.78,.03,(e+t)%3?`#ffdf9e`:`#ffc067`).kotak(.24,.49+t*1.5,.13,.4,.78,.03,(e+t)%4?`#ffd48a`:`#ffe9bd`),o.a.kotak(0,.32+t*1.5,.16,1.25,.1,.16,n);return o.ke(a),a.position.set(0,op(e),2.66),a.userData.arah=0,a}function Fp(e,t,n){let r=e.endsWith(`L`)?-1:1,[i,a,,o]=lp(t),s=new Kn,c=new pf,l=n*7%5!=1,u=l?[`#ffcf7a`,`#ffdf9e`,`#ffc067`][n%3]:`#5a6f8c`,d=(e=>-r*(If/2)+e)(0),f=(e,t,n,r)=>c.a.kotak(d+(e+t)/2,n,0,t-e,r-n,.14,i),p=r*.85,m=-r*1.35,h=(e,t)=>[Math.min(e,t),Math.max(e,t)],[g,_]=h(p-.85,p+.85),[v,y]=h(m-.7,m+.7),b=[[g,_,.1,2.35],[v,y,.95,2.35]].sort((e,t)=>e[0]-t[0]);f(-If/2,b[0][0],0,Lf),f(b[0][1],b[1][0],0,Lf),f(b[1][1],If/2,0,Lf);for(let[e,t,n,r]of b){n>.1&&f(e,t,0,n),f(e,t,r,Lf),c.n.kotak(d+(e+t)/2,n,-.03,t-e,r-n,.02,u),c.k.kotak(d+(e+t)/2,n,.02,.06,r-n,.06,`#4a3a34`).kotak(d+(e+t)/2,r-.04,.02,t-e,.07,.1,`#4a3a34`);for(let i of[e,t])c.k.kotak(d+i,n,.02,.07,r-n,.1,`#4a3a34`);for(let i of[e+.2,t-.2])for(let e=0;e<2;e++)c.a.tabung(d+i+e*.09-.05,n,-.005,.05,.04,r-n,l?`#fff0cf`:`#8f98a8`,6)}hp(c,-r*1.75,0,-.06,3.12,.72,o,dp(a,`#5a5450`,.35));for(let e=0;e<9;e++)c.k.kotak(d+p+r*.42,.25+e*.235,.05,.72,.16,.05,`#33363b`);return c.a.kotak(d+m,.1,.24,.72,.5,.34,`#e6e3dc`,.03),c.k.tambah(new Da(.18,.18,.02,14),`#4a4f55`,d+m,.36,.42,[Math.PI/2,0,0]),c.a.kotak(d+m,.84,.1,1.6,.09,.16,a).kotak(d,Lf-.1,.06,If,.12,.12,a),c.k.kotak(d+r*2.1,1.7,.1,.12,.3,.12,`#4a3a34`),c.n.kotak(d+r*2.1,1.74,.12,.09,.2,.1,`#ffe0a0`),c.ke(s),s.position.set(r*ap,op(parseInt(e,10)),2.6),s.userData.arah=r,s}var Ip=[[0,`#3f86d8`,`#a9d6f2`,`#ffe9c9`,`#ffe3b8`,2.5,`#dfeeff`,1.15,0,.5,.1],[22,`#2f86e0`,`#8fcdf5`,`#e4f4fb`,`#fff3dc`,3,`#e6f3ff`,1.3,0,.9,0],[72,`#3585da`,`#9fd2f0`,`#fbeed2`,`#ffefcf`,2.9,`#e9f1fa`,1.25,0,.8,0],[93,`#4a78c0`,`#f2c28a`,`#ffc970`,`#ffca7a`,2.9,`#ffe2bd`,1.15,.15,.42,.75],[104,`#5b5fa8`,`#ff9f5c`,`#ffd073`,`#ffb052`,3,`#ffcf9d`,1.1,.38,.26,1],[122,`#4c4590`,`#f57a58`,`#ffb35c`,`#ff9446`,2.3,`#f3ae9a`,.95,.62,.12,1],[134,`#2a2a66`,`#a8527e`,`#f08a62`,`#ff8f70`,1,`#b48fc0`,.8,.88,.02,.4],[146,`#0e1638`,`#25336e`,`#5a4f86`,`#9db4ff`,.62,`#7f92d6`,.7,1,.6,0],[176,`#0e1638`,`#25336e`,`#54528a`,`#9db4ff`,.62,`#7f92d6`,.7,1,.8,0],[184,`#2b4a94`,`#d9988c`,`#ffc79a`,`#ffc08a`,1.5,`#d8c0d0`,.95,.5,.2,.5],[190,`#3f86d8`,`#a9d6f2`,`#ffe9c9`,`#ffe3b8`,2.5,`#dfeeff`,1.15,0,.5,.1]].map(e=>e.map((e,t)=>typeof e==`string`?new q(e):e)),Lp=(e,t,n)=>new W(e,t,n),Rp=new ds({vertexColors:!0,roughness:.9});Rp.onBeforeCompile=e=>{e.uniforms.uMalam=nf,e.vertexShader=e.vertexShader.replace(`#include <common>`,`#include <common>
varying vec3 vP;`).replace(`#include <begin_vertex>`,`#include <begin_vertex>
vP = position;`),e.fragmentShader=e.fragmentShader.replace(`#include <common>`,`#include <common>
varying vec3 vP; uniform float uMalam;`).replace(`#include <emissivemap_fragment>`,`#include <emissivemap_fragment>
  vec2 q = vec2((vP.x + vP.z) * .55, vP.y * .42), id = floor(q), f = fract(q); float jd = step(.22, f.x) * step(f.x, .78) * step(.3, f.y) * step(f.y, .8) * step(2., vP.y); float h = fract(sin(dot(id, vec2(12.9, 78.2))) * 43758.5);
  diffuseColor.rgb *= 1. - jd * .2; totalEmissiveRadiance += vec3(1., .78, .42) * jd * step(.45, h) * uMalam * .85;`)};var zp=class{constructor(e){this.wadah=e;let t=Math.min(innerWidth,innerHeight)<600;this.mutu=+!!t;let n=this.r=new Kd({antialias:!0,powerPreference:`high-performance`,preserveDrawingBuffer:!1});n.toneMapping=7,n.toneMappingExposure=1,n.shadowMap.enabled=!0,n.shadowMap.type=1,e.appendChild(n.domElement),this.s=new tr,this.kam=new Js(30,1,.5,900),this.tw=new bf,this.t=0,this.jam=28;let r=new sl(n);this.s.environment=r.fromScene(new xf,.04).texture,this.s.environmentIntensity=.32,r.dispose(),this.s.fog=new er(`#fff`,70,330),this.sun=new $s(`#fff`,3),this.sun.castShadow=!0,this.sun.shadow.mapSize.set(t?1024:2048,t?1024:2048),this.sun.shadow.bias=-5e-4,this.sun.shadow.normalBias=.04;let i=this.sun.shadow.camera;i.left=-19,i.right=21,i.top=20,i.bottom=-20,i.near=1,i.far=120,this.hemi=new Is(`#fff`,`#b99a78`,1),this.s.add(this.sun,this.sun.target,this.hemi),this.langit(),this.lingkungan=new Kn,this.s.add(this.lingkungan),this.hiasMalam=[],this.cam={ty:8,tx:0,az:0,el:.1,d:40,fov:30},this.mau={...this.cam},this.batas={y0:2.2,y1:12,x0:-7,x1:13},this.sinema=null,this.goyang=0,this.sapu={px:0,py:0},this.partikel(),this.ukur(),new ResizeObserver(()=>this.ukur()).observe(e)}langit(){this.u={a:{value:new q},b:{value:new q},c:{value:new q},m:{value:Lp(0,.1,-1)},mc:{value:new q},e:{value:0},n:{value:0},t:{value:0},au:{value:0},sz:{value:0},sr2:{value:.9951}};let e=new qi(new $o(600,32,20),new ls({side:1,depthWrite:!1,fog:!1,uniforms:this.u,vertexShader:`varying vec3 p; void main(){ p = position; gl_Position = projectionMatrix * modelViewMatrix * vec4(position,1.); }`,fragmentShader:`varying vec3 p; uniform vec3 a,b,c,m,mc; uniform float e,n,t,au,sz,sr2;
      float h(vec2 q){ return fract(sin(dot(q,vec2(127.1,311.7)))*43758.5453); }
      float ns(vec2 q){ vec2 i=floor(q),f=fract(q); f=f*f*(3.-2.*f); return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y); }
      float fb(vec2 q){ return ns(q)*.5+ns(q*2.1+4.)*.27+ns(q*4.3+9.)*.15+ns(q*8.7)*.08; }
      void main(){ vec3 d=normalize(p); float y=d.y; vec3 k=mix(c,b,smoothstep(-.03,.17,y)); k=mix(k,a,smoothstep(.07,.5,y));
        float s=max(0.,dot(d,normalize(m))); k+=mc*(pow(s,6.)*.22+pow(s,40.)*.35)*(.35+e); vec3 md=normalize(m); vec2 dl=vec2(dot(d,normalize(cross(md,vec3(0.,1.,0.)))),d.y-md.y); if(sz>.01){ float an=atan(dl.y,dl.x)+t*.012,r=length(dl); float w0=fwidth(an)*9.; float sr=smoothstep(-w0,w0,sin(an*18.)); k+=mc*sz*(sr-.35)*.26*exp(-r*1.7)*smoothstep(.1,.16,r); }
        vec3 mt=mix(vec3(1.,.95,.78)*1.15,mix(vec3(1.,.8,.36),vec3(1.,.97,.74),smoothstep(-.09,.09,dl.y)),step(.01,sz)); k=mix(k,mt,mix(smoothstep(.9975,.9985,s),smoothstep(sr2,sr2+.0003,s),step(.01,sz))*(1.-n*.2)*step(-.03,y));
        vec2 q=d.xz/(max(y,.0)+.22); float f=fb(q*vec2(1.1,2.6)+vec2(t*.006,0.)); float w=smoothstep(.5,.82,f)*smoothstep(.0,.16,y); vec3 wc=mix(mix(c,vec3(1.),.65),mc*1.1,e*.75); wc=mix(wc,b*1.25,n*.8); k=mix(k,wc,w*(.62-.3*n));
        if(n>.3){ vec2 g=vec2(atan(d.x,d.z)*38.,d.y*60.); vec2 id=floor(g); float r=h(id); float st=step(.955,r)*smoothstep(.42,.0,length(fract(g)-.5+(vec2(h(id+3.),h(id+7.))-.5)*.5)); k+=st*(n-.3)*1.5*smoothstep(.02,.3,y)*(.6+.4*sin(t*2.+r*90.)); }
        if(au>.01){ float v=fb(vec2(d.x*4.+t*.05,t*.04)); float aa=smoothstep(.35,.6,y+v*.25)*smoothstep(1.,.5,y)*(.5+.5*sin(d.x*22.+v*9.)); k+=vec3(.12,.7,.5)*aa*au*n*.5; }
        gl_FragColor=vec4(k,1.);
        #include <colorspace_fragment>
      }`}));e.frustumCulled=!1,e.renderOrder=-10,this.kubah=e,this.s.add(e),this.au={sl:{value:new q(`#ffffff`)},dl:{value:new q(`#b9cbe6`)},md:{value:Lp(.4,.6,.5)},fg:{value:new q},o:{value:1}},this.matAwan=new ls({transparent:!0,uniforms:this.au,vertexShader:`varying vec3 n; varying float dz; void main(){ n = normalize(mat3(modelMatrix)*normal); vec4 v = modelViewMatrix*vec4(position,1.); dz=-v.z; gl_Position = projectionMatrix*v; }`,fragmentShader:`varying vec3 n; varying float dz; uniform vec3 sl,dl,md,fg; uniform float o; void main(){ vec3 q=normalize(n); float l=clamp(dot(q,normalize(md))*.5+.5+q.y*.22,0.,1.); vec3 k=mix(dl,sl,smoothstep(.15,.85,l)); k=mix(k,fg,smoothstep(60.,270.,dz)*.96); gl_FragColor=vec4(k,o*(1.-smoothstep(90.,330.,dz)));
      #include <colorspace_fragment>
      }`}),this.awan=[];let t=0,n=()=>(Math.sin(++t*77.7)*43758.5%1+1)%1,r=[];for(let e=0;e<4;e++){let t=new ff,i=7+e*2;for(let r=0;r<i;r++){let a=(r/(i-1)-.5)*(7+e*1.5),o=1-Math.abs(a)/(5+e);t.tambah(new Jo(1.1+o*1.35+n()*.5,3),`#fff`,a,o*.8+n()*.4,(n()-.5)*2.2,null,[1.15,.78,1])}r.push(t.geo())}this.bentukAwan=r;for(let[e,t,i,a]of[[-15,27,-9,1],[17,31,-11,1.1],[-19,38,3,.9],[18,22,-26,1.5],[-30,24,-40,2],[34,40,-46,2.2],[15,41,4,.8],[-13,46,-14,1.3],[0,36,-34,2],[-45,34,-70,3],[50,28,-80,3.2],[10,52,-50,2.4],[-70,44,-100,4],[80,50,-120,4]]){let o=new qi(r[Math.floor(n()*4)],this.matAwan);o.position.set(e,t,i),o.scale.setScalar(a),o.userData={x:e,v:.12+n()*.25,bersama:!0,r:26+Math.abs(i)},this.awan.push(o),this.s.add(o)}}lautAwan(e){if(!e){if(this.laut){let e=this.laut;this.laut=null,this.tw.tambah(2.4,t=>{e.position.y=-t*16,e.children.forEach((e,n)=>{e.position.x=e.userData.x+Math.sign(e.userData.x||1)*t*(12+n%5*4)})},{usai:()=>e.removeFromParent(),ease:e=>e*e})}return}if(this.laut)return;let t=this.laut=new Kn;for(let e=0;e<46;e++){let n=e*2.4,r=9+Math.sqrt(e/46)*62,i=new qi(this.bentukAwan[e%4],this.matAwan);i.position.set(Math.cos(n)*r,-.4+e%5*.5-r*.025,Math.sin(n)*r*.8+4),i.scale.setScalar(1.1+r*.03+e%3*.2),i.rotation.y=e,i.userData={x:i.position.x,bersama:!0},t.add(i)}let n=new qi(new Ea(560,40),this.matAwan);n.rotation.x=-Math.PI/2,n.position.y=-3.2,n.userData={x:0,bersama:!0},t.add(n),this.s.add(t)}lenteraHias(e,t=30){if(!e){this.lh_&&=(yf(this.lh_),null);return}if(this.lh_)return;let n=this.lh_=new Kn;n.userData.T=t;let r=0,i=()=>(Math.sin(++r*53.1)*43758.5%1+1)%1;for(let e=0;e<22;e++){let t=new pf;t.n.tabung(0,-.32,0,.2,.33,.6,e%3?`#ffb63e`:`#ffd070`,10).tabung(0,-.36,0,.13,.13,.05,`#fff6d0`,8);let r=t.ke(new Kn,void 0,void 0,void 0,!1),a=_f(`#ff9a30`,3.2,.8),o=e%2?1:-1;r.add(a),r.userData={x:o*(8.5+i()*16),z:-14+i()*24,f:i(),v:.018+i()*.02,k:.7+i()*.8},n.add(r)}this.s.add(n)}tickHias(e){let t=this.lh_;if(t)for(let n of t.children){let r=n.userData;r.f=(r.f+r.v*e*1.4)%1,n.position.set(r.x+Math.sin(this.t*.5+r.k*9)*.9,1+r.f*(t.userData.T+6),r.z),n.scale.setScalar(r.k*Math.min(1,r.f*9,(1-r.f)*9)+.001),n.rotation.z=Math.sin(this.t+r.k*7)*.1}}diAwan(e){for(let t of this.lingkungan.children)!this.balon.includes(t)&&t!==this.serpih&&(t.visible=!e)}setLingkungan(e,t){this.lingkungan.children.slice().forEach(yf);let n=this.lingkungan,r=new pf,i=0,a=()=>(Math.sin(++i*91.3)*43758.5%1+1)%1;this.idLing=e;let o={kota:`#93b46a`,pantai:`#efdcb0`,gunung:`#7fa65a`}[e],s=new qi(new Ea(e===`pantai`?60:260,48),new ds({color:o,roughness:1}));s.material.userData.sendiri=!0,s.rotation.x=-Math.PI/2,s.position.set(0,-.06,e===`pantai`?26:0),s.receiveShadow=!0,n.add(s),r.a.kotak(2,-.05,4.6,34,.08,5.4,`#b9afa6`).kotak(0,-.05,0,14,.07,6,`#c9bfae`);for(let e=0;e<34;e++)r.a.kotak(-14.5+e,.03,4.6,.04,.012,5.4,`#a59b92`);for(let e=0;e<5;e++)r.a.kotak(2,.03,2.4+e*1.1,34,.012,.04,`#a59b92`);r.a.kotak(0,-.05,11,240,.09,6.2,`#4d4c55`).kotak(0,-.05,7.55,240,.2,.5,`#d9d2c6`).kotak(0,-.05,14.6,240,.2,.9,`#d9d2c6`);for(let e=-28;e<28;e++)r.a.kotak(e*4,.045,11,1.7,.012,.13,`#f4e6b8`);let c=(e,t)=>{r.a.tabung(e,0,t,.09,.06,4.4,`#3b3f4a`,8).kotak(e,4.35,t+.4,.08,.08,.9,`#3b3f4a`),r.n.kotak(e,4.28,t+.75,.22,.07,.4,`#ffe6b0`);let i=_f(`#ffc870`,4,.5);i.position.set(e,4.1,t+.75),i.userData.malam=1,n.add(i)};for(let e of[-24,-14,20,30])c(e,7.7);let l=new ff,u=[`#f4a3bb`,`#ffd24a`,`#fff`,`#e8674a`,`#c79be0`];if(e!==`pantai`){for(let e=0;e<3;e++)for(let t=0;t<15;t++){let n=-14+t*2+e,i=16.4+e*2.1;if((t+e)%3==0){r.a.bola(n,.22,i,.55,e%2?`#5f9a4a`:`#6fae55`,[1.3,.75,.9],9);for(let a=0;a<5;a++)r.a.bola(n+Math.cos(a*1.3)*.5,.52+a%2*.1,i+Math.sin(a*1.3)*.32,.1,u[(t+e)%5],null,6)}else if((t+e)%3==1)for(let e=0;e<6;e++)r.a.tabung(n+(a()-.5)*1.5,0,i+(a()-.5)*1.4,.02,.02,.3,`#5f9a4a`,4).bola(n+(a()-.5)*1.5,.32,i+(a()-.5)*1.4,.11,u[(e+t)%5],[1,.7,1],6)}r.a.kotak(0,-.04,23.6,60,.07,1.7,`#dcc9a6`);for(let e of[-6,5]){r.a.kotak(e,.42,22,1.9,.09,.55,`#a8683a`,.03).kotak(e,.75,21.75,1.9,.34,.07,`#a8683a`,.03);for(let t of[-.75,.75])r.a.kotak(e+t,0,22,.08,.44,.5,`#3b3f4a`)}}if(e===`kota`){for(let[e,t,n]of[[-15,6.4,1.25],[-20,6.3,1.4],[19,6.4,1.2],[25,6.2,1.35],[-27,6.4,1.3],[32,6.4,1.4],[-14,-4,1.3],[20,-3.5,1.5],[-25,16.8,1.2],[33,17,1.3],[-33,17,1.4],[40,17.2,1.2],[-12,-9,1.5],[11,-8.6,1.4],[-7,-11,1.6],[-4,-9.5,1.4]])Ep(r,e,t,n);for(let e=0;e<30;e++){let t=e%2,n=-66+(e>>1)*9.3+a()*2,i=t?-15-a()*5:-27-a()*6,o=2.6+Math.floor(a()*3)*1.5,s=5.2+a()*2;if(n>-5&&n<13&&t)continue;let c=[`#f0e4d0`,`#e6d3b8`,`#f5efe4`,`#d9c4b0`,`#e8cfc0`][e%5];r.a.kotak(n,0,i,s,o,5,c).tambah(mf(s,5,1.5,.5),[`#b5573f`,`#9c4a38`,`#c4694a`][e%3],n,o,i);for(let e=-1;e<=1;e++)for(let t=0;t<Math.floor(o/1.6);t++)r.n.kotak(n+e*s*.28,.9+t*1.55,i+2.52,.7,.8,.03,a()>.45?`#e8c98a`:`#8aa4b5`)}for(let e=0;e<9;e++){let t=[-30,-40,-52,30,41,53,-64,66,78][e];r.a.kotak(t,0,20.5,6.5,3+e%3,5,[`#f0e4d0`,`#e6d3b8`,`#d9c4b0`][e%3]).tambah(mf(6.5,5,1.4,.5),`#a85040`,t,3+e%3,20.5)}for(let e=0;e<44;e++){let t=-190+e*8.8+a()*5,n=-120-a()*70,r=12+a()**2*44;l.kotak(t,0,n,6+a()*6,r,7,[`#9fb4c9`,`#b3c3d3`,`#8fa6bd`,`#c4ced8`][e%4])}}else if(e===`pantai`){let e=new qi(new Xo(900,500),pp(`#0f7fb4`,`#5fd0dc`));e.rotation.x=-Math.PI/2,e.position.set(0,-.12,-262),n.add(e);let t=e.clone();t.geometry=e.geometry.clone(),t.position.set(0,-.12,285),n.add(t);for(let e=0;e<3;e++)r.a.kotak(0,-.1+e*.01,-13.5+e*1.1,130,.02,.5-e*.12,`#ffffff`);for(let[e,t,n]of[[-15,5.8,1.5],[-19,-3,1.8],[-13,-7,1.6],[19.5,5.9,1.5],[22,-4,1.9],[27,6,1.6],[-26,5.6,1.7],[11,-8.5,1.5],[-6,-8.4,1.7],[33,-5,1.8]])Dp(r,e,t,n);for(let e=0;e<8;e++){let t=-34+e*9.4,n=18.5+e%2*2.4;r.a.tabung(t,0,n,.05,.05,2.2,`#8a6a48`,6).tambah(new Oa(1.4,.6,8),[`#e0544a`,`#f2c230`,`#3f8fc0`,`#fff`][e%4],t,2.3,n).kotak(t+.9,.05,n+.3,.6,.22,1.6,`#fff6e2`,.05)}for(let e=0;e<7;e++){let t=-80+e*26,n=-60-e%3*34;r.a.kotak(t,-.2,n,5,1,1.6,`#f4f0e6`,.3).tabung(t,.6,n,.1,.06,7,`#8a6a48`,6),l.tambah(new Oa(2.4,6,3),[`#fff6e8`,`#ffb07a`,`#fff`][e%3],t+.3,4.2,n,null,[1,1,.1])}for(let[e,t,n]of[[-120,22,46],[135,30,60],[60,14,34]])l.tambah(new $o(n,22,10,0,6.283,0,1.57),`#6a9a72`,e,-2,-250,null,[1.5,t/n,.5])}else{for(let e=0;e<16;e++){e*.7;let t=-75+e*10,n=-24-e%3*14;for(let e=0;e<5;e++)r.a.tabung(t,-.4+e*1.05,n,13-e*2.1,12.3-e*2.1,1.1,e%2?`#6f9f4a`:`#82b257`,26)}for(let e=0;e<34;e++){let t=-48+e*2.9+a(),n=e%2?-9-a()*4:17+a()*6;if(Math.abs(t)<(e%2?8:13))continue;let i=.9+a()*.8;r.a.tabung(t,0,n,.16*i,.1*i,+i,`#5a3f2a`,6);for(let e=0;e<4;e++)r.a.tambah(new Oa((1.25-e*.26)*i,1.3*i,8),e%2?`#3a6f4a`:`#4a8558`,t,(1.3+e*.75)*i,n)}for(let[e,t,n,r]of[[-34,34,40,-128],[24,46,48,-150],[82,36,42,-140],[-96,40,50,-150],[150,44,56,-170],[-160,36,50,-165]])l.tambah(new Oa(n,t,9),`#4f7894`,e,t/2-3,r).tambah(new Oa(n*.3,t*.3,9),`#f4f8fb`,e,t*.853-3,r);for(let e=0;e<7;e++){let t=new qi(this.bentukAwan[e%4],this.matAwan);t.position.set(-52+e*17,1.4,-20-e%2*9),t.scale.set(1.6,.5,1),t.userData={bersama:!0},n.add(t)}}r.ke(n);let d=l.mesh(e===`kota`?Rp:af.matte,!1,!1);n.add(d),this.balon=[];for(let e=0;e<3;e++){let t=new pf,r=[[`#e2ab3e`,`#c4483a`],[`#5f9fd8`,`#fff3d6`],[`#e7718f`,`#ffd97a`]][e];for(let e=0;e<12;e++)t.a.tambah(new $o(2,4,12,e/12*6.283,.5236),r[e%2],0,0,0,null,[1,1.12,1]);t.a.tambah(new Oa(1.15,1.3,12,1,!0),r[0],0,-2.25,0,[Math.PI,0,0]).kotak(0,-4,0,.8,.6,.8,`#8a5a2b`,.05);let i=t.ke(new Kn,void 0,void 0,void 0,!1);i.position.set([-24,26,-8][e],[20,27,44][e],[-30,-38,-60][e]),i.userData.y=i.position.y,i.userData.f=e*2,this.balon.push(i),n.add(i)}this.mobil?.forEach(e=>e.removeFromParent()),this.mobil=[];let f=[`#c4483a`,`#f4f0e6`,`#3f7fc0`,`#e2ab3e`,`#4a4f5a`,`#5fae8a`];for(let e=0;e<6;e++){let t=new pf,r=e%2?1:-1;t.k.kotak(0,.28,0,2.5,.5,1.15,f[e],.14).kotak(-.1,.7,0,1.4,.48,1,`#2d3644`,.16).kotak(-.1,1.12,0,1.2,.08,.92,f[e],.04);for(let e of[-.8,.8])for(let n of[-.55,.55])t.a.tabung(e,.13,n,.24,.24,.16,`#22232a`,12,[Math.PI/2,0,0]);t.n.kotak(1.24,.45,.35,.04,.14,.22,`#fff3cf`).kotak(1.24,.45,-.35,.04,.14,.22,`#fff3cf`).kotak(-1.24,.45,.35,.04,.12,.22,`#ff5a4a`).kotak(-1.24,.45,-.35,.04,.12,.22,`#ff5a4a`),e===3&&t.n.kotak(-.1,1.2,0,.5,.16,.24,`#fff3cf`);let i=t.ke(new Kn);i.rotation.y=r>0?0:Math.PI,i.position.set(-60+e*21,0,r>0?12.5:9.5),i.userData={v:r*(5+e%3*1.6)},this.mobil.push(i),n.add(i)}if(t===`natal`){let e=new Zr,t=new Float32Array(780);for(let e=0;e<260;e++)t[e*3]=(a()-.5)*46,t[e*3+1]=a()*40,t[e*3+2]=-6+a()*18;e.setAttribute(`position`,new Fr(t,3)),this.serpih=new _a(e,new fa({size:.34,map:vf(),color:`#ffe9b0`,transparent:!0,opacity:.8,depthWrite:!1,blending:2})),n.add(this.serpih)}else this.serpih=null;this.segarkanMalam()}segarkanMalam(){this.hiasMalam=[],this.s.traverse(e=>{e.userData.malam&&this.hiasMalam.push(e)})}partikel(){this.pN=420,this.p=[];let e=new wa(1,1,.3);this.pm=new aa(e,new ki({toneMapped:!1}),420),this.pm.frustumCulled=!1,this.pm.instanceMatrix.setUsage(wt);for(let e=0;e<420;e++)this.p.push({h:0}),this.pm.setMatrixAt(e,new gn().makeScale(0,0,0)),this.pm.setColorAt(e,new q(`#fff`));this.pi=0,this.s.add(this.pm),this.d0=new Gn,this.pAda=!1}sembur(e,t,n={}){let r=n.warna||[`#ffd24a`,`#ffe9a0`,`#f2a63a`];for(let i=0;i<t;i++){let t=this.p[this.pi],i=Math.random()*6.283,a=(n.v||3)*(.4+Math.random()*.8);t.x=e.x+(Math.random()-.5)*(n.lebar||.4),t.y=e.y+(Math.random()-.5)*(n.tinggi||.3),t.z=e.z+(Math.random()-.5)*.4,t.vx=Math.cos(i)*a*.7,t.vz=Math.sin(i)*a*.5+.4,t.vy=a*(n.naik??1)*(.5+Math.random()),t.h=t.H=(n.umur||1)*(.6+Math.random()*.7),t.b=(n.besar||.12)*(.6+Math.random()*.8),t.g=n.g??7,t.r=Math.random()*6,this.pm.setColorAt(this.pi,new q(r[Math.floor(Math.random()*r.length)])),this.pi=(this.pi+1)%this.pN}this.pm.instanceColor.needsUpdate=!0,this.pAda=!0}tickPartikel(e){if(!this.pAda)return;let t=!1,n=this.d0;for(let r=0;r<this.pN;r++){let i=this.p[r];i.h<=0?i.b&&(i.b=0,n.scale.setScalar(0),n.updateMatrix(),this.pm.setMatrixAt(r,n.matrix)):(t=!0,i.h-=e,i.vy-=i.g*e,i.vx*=1-e*.8,i.vz*=1-e*.8,i.x+=i.vx*e,i.y+=i.vy*e,i.z+=i.vz*e,i.r+=e*6,n.position.set(i.x,i.y,i.z),n.rotation.set(i.r,i.r*.7,0),n.scale.setScalar(i.b*Qd(i.h/i.H*2.4)),n.updateMatrix(),this.pm.setMatrixAt(r,n.matrix))}this.pm.instanceMatrix.needsUpdate=!0,this.pAda=t}kembangApi(e,t,n){let r=[[`#ffd24a`,`#fff3c0`],[`#ff7a9a`,`#ffd0dc`],[`#7ae0f0`,`#e0fbff`],[`#9affb0`,`#eaffee`]][Math.floor(Math.random()*4)];this.sembur(Lp(e,t,n),46,{v:7,naik:.55,umur:1.5,g:2.6,besar:.2,warna:r})}ukur(){let e=Math.max(1,this.wadah.clientWidth),t=Math.max(1,this.wadah.clientHeight);this.lw=e,this.lh=t,this.r.setPixelRatio(Math.min(devicePixelRatio||1,[2,1.6,1.2,.9][this.mutu])),this.r.setSize(e,t),this.kam.aspect=e/t,this.kam.updateProjectionMatrix(),this.jarak()}jarak(){let e=Math.tan(this.kam.fov*Math.PI/360),t=this.lw/this.lh;this.dPas=Math.min(8.9/e/t,64),t>.9&&(this.dPas=7.75/e),this.lebar=t>.9,this.zoom||=1}fokus(e,t,n,r){this.mau.tx=e,this.mau.ty=t,n&&(this.zoom=n),r!==void 0&&(this.mau.az=r),this.sapu.py=0}geser(e,t){let n=this.cam.d*Math.tan(this.kam.fov*Math.PI/360)*2/this.lh;this.mau.ty=Qd(this.mau.ty+t*n,this.batas.y0,this.batas.y1),this.zoom>1.25||this.lebar?this.mau.tx=Qd(this.mau.tx-e*n*.55,this.batas.x0,this.batas.x1):this.mau.tx=Qd(this.mau.tx-e*n*.4,this.batas.x0,this.batas.x1),this.mau.az=Qd(this.mau.az-e*.0022,-.62,.62),this.sapu.py=t}perbesar(e){this.zoom=Qd(this.zoom*e,.55,2.6)}tickKamera(e){let t=this.cam,n=this.mau,r=1-Math.exp(-e*6);if(this.sinema)this.sinema(e);else{n.d=this.dPas/this.zoom;for(let e of[`ty`,`tx`,`az`,`el`,`d`])t[e]=$d(t[e],n[e],r)}let i=Math.sin(t.az)*Math.cos(t.el),a=Math.sin(t.el),o=Math.cos(t.az)*Math.cos(t.el);this.kam.position.set(t.tx+i*t.d,Math.max(.6,t.ty+a*t.d),o*t.d),this.goyang>0&&(this.goyang-=e,this.kam.position.x+=Math.sin(this.t*70)*this.goyang*.12,this.kam.position.y+=Math.cos(this.t*83)*this.goyang*.12),this.kam.lookAt(t.tx,t.ty,0);let s=+!this.sinema;this._r=$d(this._r||0,(this.ruang||0)*s,r),this._x=$d(this._x||0,(this.ruangX||0)*s,r),Math.abs(this._r)+Math.abs(this._x)>.5?this.kam.setViewOffset(this.lw,this.lh,-this._x/2,this._r/2,this.lw,this.lh):this.kam.view&&this.kam.clearViewOffset(),this.kam.updateMatrixWorld()}proyeksi(e){let t=e.clone().project(this.kam);return{x:(t.x+1)/2*this.lw,y:(1-t.y)/2*this.lh,z:t.z}}sinar(e,t){let n=new vc;return n.setFromCamera(new U(e/this.lw*2-1,1-t/this.lh*2),this.kam),n.ray}setWaktu(e,t){let n=1;for(;n<Ip.length-1&&e>Ip[n][0];)n++;let r=Ip[n-1],i=Ip[n],a=ef(Qd((e-r[0])/(i[0]-r[0]))),o=this.u,s=e=>r[e].clone().lerp(i[e],a),c=e=>$d(r[e],i[e],a),l={a:s(1),b:s(2),c:s(3),mc:s(4),mi:c(5),hc:s(6),hi:c(7),n:c(8),ti:c(9),e:c(10)};this.L||=l;let u=this.L,d=this.cepat?1:.06;for(let e of[`a`,`b`,`c`,`mc`,`hc`])u[e].lerp(l[e],d);for(let e of[`mi`,`hi`,`n`,`ti`,`e`])u[e]=$d(u[e],l[e],d);o.a.value.copy(u.a),o.b.value.copy(u.b),o.c.value.copy(u.c),o.mc.value.copy(u.mc),o.e.value=u.e,o.n.value=Qd((u.n-.35)/.65),nf.value=u.n;let f=$d(-.75,.55,Qd((e-5)/130));o.m.value.set(f*.55,u.ti*.75-.02,-1).normalize(),this.sun.color.copy(u.mc),this.sun.intensity=u.mi;let p=this.cam.ty;if(this.sun.target.position.set(1,p,0),this.sun.position.set(1+$d(-22,20,Qd((e-5)/135)),p+14+u.ti*26,34),this.sun.target.updateMatrixWorld(),this.hemi.color.copy(u.hc),this.hemi.groundColor.set(`#c4a080`).lerp(u.c,.35),this.hemi.intensity=u.hi,this.s.fog.color.copy(u.c).lerp(u.b,.35),this.s.environmentIntensity=.34-u.n*.16,this.au.sl.value.set(`#ffffff`).lerp(u.mc,.3+u.e*.2).lerp(u.b,Qd((u.n-.5)*1.5)),this.au.dl.value.copy(u.b).lerp(u.a,.35).lerp(new q(`#ffffff`),.22*(1-u.n)),this.au.fg.value.copy(this.s.fog.color),this.au.md.value.set(f*-.3+.2,.55,.5-u.e*.3),this.matahariPos){let e=new q(`#fff6ea`);this.sun.color.lerp(e,.55),this.hemi.color.lerp(e,.6),this.hemi.groundColor.lerp(e,.3),this.au.fg.value.copy(u.c).add(u.mc.clone().multiplyScalar(.3)),this.u.sr2.value=this.lebar?.9951:.9976}for(let e of this.hiasMalam)e.material.opacity=(e.userData.o??.5)*Qd(u.n*1.25)}tick(e,t){this.t+=e,fp.t.value=this.t*1.3,this.u.t.value=this.t,this.jam=t,this.setWaktu(t),this.tw.tick(e),this.tickPartikel(e),this.tickHias(e);for(let t of this.awan)t.position.x+=t.userData.v*e,t.position.x>t.userData.r+30&&(t.position.x=-t.userData.r-30);for(let t of this.mobil||[])t.position.x+=t.userData.v*e,t.position.x>75&&(t.position.x=-75),t.position.x<-75&&(t.position.x=75);for(let t of this.balon||[])t.position.y=t.userData.y+Math.sin(this.t*.3+t.userData.f)*1.4,t.position.x+=e*.18,t.position.x>60&&(t.position.x=-60);if(this.serpih){let t=this.serpih.geometry.attributes.position;for(let n=0;n<t.count;n++){let r=t.getY(n)-e*(.7+n%5*.16);r<0&&(r+=40),t.setY(n,r),t.setX(n,t.getX(n)+Math.sin(this.t+n)*e*.3)}t.needsUpdate=!0}this.tickKamera(e),this.kubah.position.copy(this.kam.position);let n=this.matahariPos;this.u.sz.value=$d(this.u.sz.value,+!!n,n?1:Math.min(1,e*2)),n&&this.u.m.value.copy(n).sub(this.kam.position).normalize()}gambar(){let e=this.r.shadowMap;e.autoUpdate=!1,this.nb=(this.nb||0)+1,(this.nb<4||this.nb%[2,3,4,40][this.mutu]===0)&&(e.needsUpdate=!0),this.r.render(this.s,this.kam)}},Bp=(e,t)=>new Ta(e,t,3,8),Vp=(e,t=.72)=>`#`+new q(e).multiplyScalar(t).getHexString();function Hp(e,t){let n=new ff,{kulit:r,rambut:i,baju:a,celana:o,aks:s,gaya:c}=e,l=Vp(a);n.tambah(new Da(.19,.25,.56,12),a,0,.8,0,null,[1,1,.78]).bola(0,1.07,0,.2,a,[1,.5,.78],12),n.tabung(0,.5,0,.24,.25,.12,o,12).tabung(0,1.08,0,.07,.07,.12,r,8),n.bola(0,1.4,0,.27,r,[1,1.02,.95],18);for(let e of[-1,1])n.bola(e*.095,1.41,.24,.036,`#2a1c1c`,[.85,1.25,.5],8),n.bola(e*.17,1.33,.2,.042,`#f29a86`,[1,.6,.4],8),n.bola(e*.27,1.39,0,.05,r,[.6,1,1],8);n.cincin(0,1.325,.246,.05,.011,`#8a3b32`,[0,0,Math.PI],Math.PI,8);let u=(e=.295,t=.5)=>new $o(e,16,10,0,Math.PI*2,0,Math.PI*t);if(c===2?n.tambah(u(.31,.62),i===`#2a2220`?l:i,0,1.41,-.045,[-.5,0,0]).bola(0,1.27,-.05,.285,i===`#2a2220`?l:i,[.98,.9,.9],14).tabung(0,.9,0,.29,.15,.3,i===`#2a2220`?l:i,12):(n.tambah(u(),i,0,1.41,-.018,[-.32,0,0]),c===1?n.kotak(0,.98,-.2,.5,.5,.17,i,.08):c===3?n.bola(0,1.72,-.08,.115,i,null,10):c===4?n.bola(-.27,1.5,-.06,.11,i,null,10).bola(.27,1.5,-.06,.11,i,null,10):n.kotak(0,1.58,.13,.34,.12,.18,i,.06,[.25,0,0])),s===`kacamata`)for(let e of[-1,1])n.cincin(e*.1,1.41,.262,.065,.012,`#2a2a33`,null,Math.PI*2,12);if(s===`topi`&&n.tabung(0,1.55,0,.42,.42,.03,l,18).tabung(0,1.56,0,.25,.22,.18,l,14),s===`ransel`&&n.kotak(0,.68,-.25,.36,.44,.2,l,.08),s===`koki`&&n.tabung(0,1.55,0,.22,.25,.2,`#ffffff`,14).bola(0,1.78,0,.27,`#ffffff`,[1,.5,1],12),s===`pilot`&&n.tabung(0,1.54,0,.26,.3,.14,`#26365e`,16).kotak(0,1.53,.24,.32,.03,.16,`#151c33`,.01).bola(0,1.62,.27,.04,`#e2ab3e`,null,8),s===`blangkon`&&n.tambah(u(.305,.5),`#4a2a16`,0,1.44,-.01,[-.12,0,0]).bola(0,1.46,-.28,.08,`#4a2a16`,null,8),s===`mahkota`)for(let e=0;e<7;e++){let t=e/7*6.283;n.tambah(new Oa(.045,.16,5),`#e8b23f`,Math.sin(t)*.2,1.72,Math.cos(t)*.2)}if(s===`dasi`&&n.kotak(0,.78,.2,.07,.3,.03,`#b5372f`,.01),s===`helm`&&n.cincin(0,1.18,0,.25,.05,`#c9d2e4`,[Math.PI/2,0,0]).kotak(0,.62,-.27,.42,.56,.22,`#dfe5f0`,.07),t){n.tabung(0,1.6,0,.19,.19,.11,t,14).tabung(0,1.7,0,.2,.2,.02,`#e8b23f`,14);for(let e=0;e<3;e++)n.bola(0,.7+e*.13,.2,.022,`#e8b23f`,null,6)}return n.mesh(af.matte,!0,!1)}function Up(e){let t=new ff;t.bola(0,.24,-.05,.2,e,[.85,.85,1.35],14).bola(0,.44,.24,.17,e,null,14).tambah(new Oa(.06,.12,5),e,-.09,.6,.23).tambah(new Oa(.06,.12,5),e,.09,.6,.23),t.bola(-.06,.46,.39,.025,`#23301c`,null,6).bola(.06,.46,.39,.025,`#23301c`,null,6).bola(0,.41,.405,.02,`#e58a8a`,null,6).bola(0,.37,.35,.07,`#fff1dc`,[1,.7,.6],8);for(let n=0;n<3;n++)t.cincin(0,.25,-.2+n*.13,.175,.018,Vp(e,.7),null,Math.PI,10);return t.tambah(Bp(.035,.34),e,0,.42,-.36,[-.5,0,0]),t.mesh(af.matte,!0,!1)}var Wp=()=>new ff().kotak(0,.06,0,.3,.42,.17,`#c8553d`,.05).kotak(0,.48,0,.14,.2,.03,`#e9d9b8`,.01).kotak(0,.2,.09,.31,.03,.01,`#f3e2bd`).mesh(af.matte,!0,!1),Gp=class extends Kn{constructor(e,t={}){super(),this.kucing=e.gaya===9,this.b=new Kn,this.add(this.b),this.fase=Math.random()*9,this.yaw=0,this.pose=`diri`,this.jalan=0,this.lompat=0,this.lambai=0,this.atas=this.kucing?Up(e.baju):Hp(e,t.staf),this.b.add(this.atas),this.kaki=[],this.tangan=[];for(let t of[-1,1]){let n=this.kucing?new ff().tabung(0,-.12,0,.04,.04,.14,e.baju,6).mesh(af.matte,!1,!1):new ff().tambah(Bp(.08,.26),e.celana,0,-.22,0).kotak(0,-.5,.04,.16,.11,.26,`#33272a`,.04).mesh(af.matte,!0,!1);if(n.position.set(t*.1,this.kucing?.14:.5,this.kucing?.1:0),this.kaki.push(n),this.b.add(n),!this.kucing){let n=new ff().tambah(Bp(.058,.25),e.baju,0,-.15,0).bola(0,-.36,0,.064,e.kulit,null,8).mesh(af.matte,!0,!1);n.position.set(t*.265,1.03,0),this.tangan.push(n),this.b.add(n)}}t.koper&&!this.kucing&&(this.koper=Wp(),this.koper.position.set(.42,0,-.12),this.b.add(this.koper))}tick(e,t){this.fase+=e;let n=this.yaw-this.b.rotation.y;n=Math.atan2(Math.sin(n),Math.cos(n)),this.b.rotation.y+=n*(1-Math.exp(-e*11)),this.jalan+=e*(t?11:0);let r=t?Math.sin(this.jalan):0,i=Math.sin(this.fase*2.2),a=this.pose===`tidur`,o=this.pose===`duduk`,s=r*.75,c=-r*.75,l=-r*.6,u=r*.6,d=.13;o&&(s=c=-1.45,l=u=-.5),this.lambai>0&&(this.lambai-=e,d=2.5+.3*Math.sin(this.fase*14),u=0),this.lompat>0&&(this.lompat=Math.max(0,this.lompat-e*2),d=2.4),this.kaki[0].rotation.x=s,this.kaki[1].rotation.x=c,this.tangan[0]&&(this.tangan[0].rotation.set(l,0,this.lompat>0?-2.4:-.13),this.tangan[1].rotation.set(u,0,d)),this.b.rotation.x=a?-Math.PI/2:0,this.b.position.y=(a?.1:o?-.2:0)+(t?Math.abs(r)*.05:0)+(this.lompat>0?Math.sin(this.lompat*Math.PI*2%Math.PI)*.3:0),this.atas.scale.y=t?1:1+i*.008,this.koper&&(this.koper.visible=!a&&!o&&this.bawa!==!1)}},Q=(e,t,n)=>new W(e,t,n),Kp=.13,qp={resep:{kulit:`#e8b48c`,rambut:`#2a2020`,gaya:3,baju:`#a63a2b`,celana:`#3a2a2a`},bersih:{kulit:`#d9a274`,rambut:`#3a2a22`,gaya:2,baju:`#5f9a8a`,celana:`#f4efe4`},layan:{kulit:`#c98d62`,rambut:`#1f1a1a`,gaya:0,baju:`#8a2f3a`,celana:`#2a2530`},darmo:{kulit:`#c68a5e`,rambut:`#9a9a9a`,gaya:0,baju:`#a63a2b`,celana:`#2a2530`}},Jp=class{constructor(e,t,n){this.D=e,this.g=t,this.nama=n,this.h=new Kn,e.s.add(this.h),this.ruang={},this.org=new Map,this.lt=new Map,this.kap=[],this.stafO={},this.cap={},this.pilih=null,this.antri=[],this.kotakPilih=this.buatSorot(),this.h.add(this.kotakPilih),this.kapsul=[];for(let e=0;e<8;e++){let e=new pf;e.k.tabung(0,0,0,.52,.52,.1,Z,18).tabung(0,2.2,0,.52,.44,.14,Z,18);for(let t=0;t<6;t++)e.k.tabung(Math.cos(t*1.047)*.5,.1,Math.sin(t*1.047)*.5,.022,.022,2.1,Z,5);e.n.tabung(0,2.15,0,.34,.34,.03,`#ffe6b0`,14);let t=e.ke(new Kn);t.visible=!1,this.kapsul.push(t),this.h.add(t)}}buatSorot(){let e=new Kn,t=new ki({color:`#ffd24a`,toneMapped:!1}),n=.07,r=(r,i,a,o)=>{let s=new qi(new wa(a,o,n),t);s.position.set(r,i,0),e.add(s)};return r(0,n,If,n),r(0,Lf-.16,If,n),r(-If/2+.05,Lf/2,n,Lf),r(If/2-.05,Lf/2,n,Lf),e.visible=!1,e}semua(e=!0){for(let e of[`struktur`,`lobi`,`papan`,`atap`,`taman`,`kolam`])this.bagian(e);for(let e of Object.keys(this.ruang))yf(this.ruang[e]),delete this.ruang[e];this.antri=[];for(let t=1;t<=this.g.s.lantai;t++)for(let n of`LR`)e?this.isi(t+n):this.antri.push(t+n);this.batas(),this.D.segarkanMalam()}bagian(e){let t=this.g.s.pakai,n=this.g.s;this[e]&&yf(this[e]);let r;return e===`struktur`&&(r=yp(n.lantai,t)),e===`lobi`&&(r=xp(t,n.tanda,this.fest)),e===`papan`&&(r=wp(t.papan,this.nama),r.position.set(-11.6,0,5.2),r.rotation.y=.2),e===`atap`&&(r=Tp(t.atap,this.struktur.userData.atas,this.struktur.userData.menara)),e===`taman`&&(r=kp(t.taman)),e===`kolam`&&(r=Ap(n.bay.P?.l||0)),this[e]=r,this.h.add(r),r}isi(e){if(e===`P`)return this.bagian(`kolam`),this.D.segarkanMalam(),this.kolam;this.ruang[e]&&yf(this.ruang[e]);let t=this.g.s.bay[e],n=t?t.t===`kamar`?Xf(t.l,t.th):tp(t.t,t.l):np();return n.position.copy(sp(e)),e.endsWith(`R`)&&(n.scale.x=-1),this.ruang[e]=n,this.h.add(n),n}batas(){let e=this.g.s;this.D.batas.y1=op(e.lantai)+Lf+1.5}muncul(e,t){let n=this.isi(e),r=sp(e),i=n.position.y;this.D.tw.tambah(t?.45:.8,e=>{n.scale.y=$d(t?.86:.3,1,e),n.position.y=i},{ease:tf.pegas}),this.D.sembur(r.clone().add(Q(0,1.4,2.2)),t?16:34,{v:3.4,lebar:4,tinggi:2,warna:t?[`#ffe9a0`,`#ffd24a`,`#fff`]:[`#ffd24a`,`#fff`,`#f2784b`,`#7ad0c0`]})}lantaiBaru(){let e=this.g.s;this.bagian(`struktur`),this.bagian(`atap`);for(let t of`LR`)this.isi(e.lantai+t);this.batas(),this.struktur,this.atap,this.D.goyang=.5,this.D.tw.tambah(1.1,t=>{this.atap.position.y=(1-t)*7;for(let n of`LR`){let r=this.ruang[e.lantai+n];r&&(r.scale.y=Math.max(.02,t))}},{ease:tf.back});for(let t=0;t<4;t++)this.D.sembur(Q(-5+t*3.4,op(e.lantai)+1.5,2.4),22,{v:4,warna:[`#e9e2d4`,`#cfc4b2`,`#ffd24a`]});this.D.segarkanMalam()}dekor(e){({fasad:[`struktur`,`atap`],papan:[`papan`],taman:[`taman`],lantai:[`lobi`],gantung:[`lobi`],pusat:[`lobi`],atap:[`atap`]})[e].forEach(e=>this.bagian(e)),this.D.segarkanMalam();let t=this.lokasi(e);this.D.sembur(t,40,{v:4.5,lebar:4,tinggi:2,warna:[`#ffd24a`,`#fff`,`#f4a3bb`,`#7ad0c0`]})}lokasi(e){return{fasad:Q(0,op(1)+1.6,3),papan:Q(-11.4,1.4,6),taman:Q(-9.6,1.4,2),lantai:Q(0,.6,2),gantung:Q(3,3.2,1.5),pusat:Q(4,1.4,1.8),atap:Q(0,this.struktur.userData.menara+1,1)}[e]}sorot(e){this.pilih=e;let t=this.kotakPilih;if(t.visible=!!e&&e!==`P`,t.visible){let n=sp(e);t.position.set(n.x,n.y+.02,2.6)}}hapus(){for(let e of this.org.values())yf(e);for(let e of this.lt.values())yf(e);(this.panel||[]).forEach(yf),yf(this.h),this.org.clear(),this.lt.clear()}tutupFasad(){this.panel=[];for(let e of Object.values(this.ruang))e.visible=!1;let e=this.g.s.lantai;for(let t=1;t<=e;t++)for(let[e,n]of[`L`,`R`].entries()){let r=Fp(t+n,this.g.s.pakai,t*2+e);this.h.add(r),this.panel.push(r)}for(let t=1;t<=e;t++){let e=Pp(t,this.g.s.pakai);this.h.add(e),this.panel.push(e)}let t=Np(this.g.s.pakai);this.h.add(t),this.panel.push(t)}bukaFasad(e){let t=this.panel||[];this.panel=null;for(let e of Object.values(this.ruang))e.visible=!0;let n=t.length;t.forEach((t,r)=>this.D.tw.tambah(1.05,e=>{t.userData.arah?(t.rotation.y=-t.userData.arah*e*1.9,t.scale.x=Math.max(.01,1-Math.max(0,e-.55)*2.2)):t.scale.y=Math.max(.01,1-e)},{tunda:(n-r)*.045,ease:tf.io,usai:()=>{yf(t),r===0&&e?.()}}))}susulTamu(){for(let e of this.g.tamu)e.f===`diFas`&&e.fas!==`P`&&this.org.get(e.id)?.position.copy(this.titik(e.fas,e.id+3))}slot(e){return Q(-3.7+e*1.02,.1,.55+(e?.55:0)+e%2*.12)}titik(e,t){let n=sp(e),r=e.endsWith(`L`)?-1:1;return e===`P`?Q(n.x-3.2+t*1.7%6,.12,2.6+t%3*.55):Q(n.x+(t*.73%1-.5)*2.4-r*.2,n.y+Kp,1.45+t%3*.25)}jalur(e){this.g;let t=this.org.get(e.id);if(!t)return;let n=[],r=0,i=(e,t,i)=>{r+=t,n.push({v:e,w:r,lift:i})},a=t.position.clone();n.push({v:a,w:0});let o=e=>e.endsWith(`L`)?-1:1,s=e.id%2?.55:-.55,c=(e,t)=>{let n=op(e)+(e?Kp:.1),r=T(t);return[n,op(r)+(r?Kp:.1)]};if(e.f===`datang`){let r=e.id%2?1:-1;t.position.set(r*8.5,0,6.6),n[0].v=t.position.clone(),i(Q(r*.7,0,5),e.d*.5),i(Q(r*.4,.1,2.6),e.d*.2),i(this.slot(this.urut(e)),e.d*.3)}if(e.f===`keKamar`){let[t,n]=c(0,e.bay),r=this.titik(e.bay,e.id);i(Q(s,t,.6),1.6),i(Q(s,n,.6),e.d-3.2,1),i(Q(o(e.bay)*1.7,n,.5),.6),i(r,1)}if(e.f===`pulang`){let[t,n]=[op(T(e.bay))+Kp,.1];i(Q(o(e.bay)*1.7,t,.5),.9),i(Q(s,t,.6),.6),i(Q(s,n,.6),Math.max(.4,e.d-5.4),1),i(Q(s*1.5,.1,3),1.3),i(Q((e.id%2?-1:1)*9,0,6.6),2.4)}if(e.f===`pergi`&&(i(Q(.3,.1,3),1.2),i(Q(9,0,6.6),1.8)),e.f===`keFas`||e.f===`balik`){let t=e.f===`keFas`?e.bay:e.fas,n=e.f===`keFas`?e.fas:e.bay,r=T(t),a=T(n),c=op(r)+(r?Kp:.1),l=op(a)+(a?Kp:.1),u=Math.max(0,e.d-2.4-(t===`P`||n===`P`?1.6:0));t===`P`?(i(Q(6.9,.1,3.4),.9),i(Q(s,.1,1.6),1.6)):(i(Q(o(t)*1.6,c,.5),.7),i(Q(s,c,.6),.5)),u>.05&&i(Q(s,l,.6),u,1),n===`P`?(i(Q(s,.1,2.8),.4),i(Q(6.9,.1,3.4),1.5),i(this.titik(`P`,e.id),.8)):(i(Q(o(n)*1.6,l,.5),.5),i(this.titik(n,e.id+3),.7))}let l=e.d/(r||1);for(let e of n)e.w*=l;t.P=n}urut(e){return this.g.antrean().indexOf(e)}tickTamu(e){let t=this.g,n=0,r=new Set;for(let i of t.tamu){r.add(i.id);let t=this.org.get(i.id);t||(t=new Gp(i.l,{koper:!0}),this.org.set(i.id,t),this.h.add(t),t.f=``,t.scale.setScalar(.01),t.muncul=0,i.al&&(t.bin=_f(`#ffc84a`,2.2,.4),t.bin.position.y=1.1,t.add(t.bin))),t.muncul<1&&(t.muncul=Math.min(1,t.muncul+e*4),t.scale.setScalar(1.08*tf.back(t.muncul))),t.f!==i.f&&(t.f=i.f,t.P=null,t.pose=`diri`,i.f===`inap`&&(t.bawa=!1,t.tKeg=0),i.f===`pulang`&&(t.bawa=!0),i.f===`diFas`&&t.position.copy(this.titik(i.fas,i.fas===`P`?i.id:i.id+3)),i.f!==`antre`&&i.f!==`inap`&&i.f!==`diFas`&&this.jalur(i));let a=!1,o=!1,s=Q(0,0,0);if(t.P){let e=t.P,n=Math.min(i.t,i.d),r=1;for(;r<e.length-1&&n>e[r].w;)r++;let c=e[r-1],l=e[r],u=Qd((n-c.w)/Math.max(.001,l.w-c.w));if(o=!!l.lift&&u>0&&u<1,s.copy(c.v).lerp(l.v,o?u*u*(3-2*u):u),o)t.yaw=0;else{let e=l.v.x-c.v.x,n=l.v.z-c.v.z;Math.abs(e)+Math.abs(n)>.05&&(t.yaw=Math.atan2(e,n),a=u<1)}t.position.copy(s)}else if(i.f===`antre`){let n=this.slot(this.urut(i)),r=n.distanceTo(t.position);r>.04?(t.position.lerp(n,Math.min(1,e*3.2/Math.max(r,.01))),a=r>.1,t.yaw=-Math.PI/2):t.yaw=this.urut(i)?-Math.PI/2:Math.PI+.5,i.dipilih&&(t.yaw=.2)}else i.f===`inap`?this.kegiatan(i,t,e,e=>a=e):i.f===`diFas`&&(t.yaw=Math.sin(i.id)*.8,i.fas===`P`&&i.id%2&&t.position.lerp(Q(11+i.id*1.3%3,-.42,.4),Math.min(1,e*1.6)));if(o&&n<this.kapsul.length){let e=this.kapsul[n++];e.visible=!0,e.position.set(t.position.x,t.position.y-.1,t.position.z)}t.tick(e,a)}for(;n<this.kapsul.length;)this.kapsul[n++].visible=!1;for(let[e,t]of this.org)r.has(e)||(yf(t),this.org.delete(e))}kegiatan(e,t,n,r){let i=this.ruang[e.bay];if(!i)return;let a=sp(e.bay),o=e.bay.endsWith(`R`)?-1:1,s=this.D.L.n>.8;if(t.tKeg=(t.tKeg||0)-n,t.tKeg<=0){t.tKeg=4+e.id*1.7%4;let n=t.n=(t.n||e.id)+1,r=i.userData.duduk;t.keg=(s||n%3==0)&&!t.kucing?`tidur`:r&&n%3==1&&!t.kucing?`duduk`:`jalan`,t.tuju=Q(a.x+o*(-.9+n*1.37%2.6),a.y+Kp,1+n*.7%1.2)}if(e.req&&(t.keg=`jalan`,t.tuju=Q(a.x+o*.3,a.y+Kp,1.9)),t.keg===`tidur`){let e=i.userData.tidur;t.pose=`tidur`,t.position.lerp(Q(a.x+o*e.x,a.y+e.y,a.z+e.z+.55),Math.min(1,n*6)),t.yaw=0}else if(t.keg===`duduk`){let e=i.userData.duduk;t.pose=`duduk`,t.position.lerp(Q(a.x+o*e.x,a.y+e.y,e.z),Math.min(1,n*6)),t.yaw=0}else{t.pose=`diri`;let i=t.tuju.clone().sub(t.position),a=i.length();a>.08?(t.position.add(i.multiplyScalar(Math.min(1,n*1.5/a))),t.yaw=Math.atan2(i.x,i.z),r(!0)):(t.yaw=e.req?0:Math.sin(t.n)*.9,e.req&&t.lambai<=0&&(t.lambai=1.4))}}staf(e){let t=this.g.s,n=this.stafO,r=(e,t,r,i,a,o,s)=>{let c=n[e];return c||(c=n[e]=new Gp(t,{staf:s}),c.position.set(r,i,a),c.scale.setScalar(1.08),this.h.add(c)),Q(r,i,a).distanceTo(c.position)>3&&(c.position.set(r,i,a),this.D.sembur(Q(r,i+1,a),8,{v:1.6,warna:[`#fff`,`#ffe9a0`]})),c.yaw=o,c.visible=!0,c};r(`darmo`,qp.darmo,1.35,.1,3.1,.15,`#a63a2b`).tick(e,!1),t.staf.resep&&r(`resep`,qp.resep,-4.4,.1,-1.45,.25).tick(e,!1);let i=Object.entries(t.bay).filter(([,e])=>e.t===`kamar`&&e.kotor&&e.bt>0).slice(0,4);for(let t=0;t<4;t++){let a=i[t];if(a){let n=sp(a[0]),i=Math.sin(this.D.t*2.2+t)*1.4,o=r(`b`+t,qp.bersih,n.x+i,n.y+Kp,1.2,Math.cos(this.D.t*2.2+t)>0?1.4:-1.4);o.position.x=n.x+i,o.tick(e,!0)}else n[`b`+t]&&(n[`b`+t].visible=!1)}if(this.lyn){this.lyn.t-=e;let t=sp(this.lyn.k);r(`layan`,qp.layan,t.x+(this.lyn.k.endsWith(`L`)?1.7:-1.7),t.y+Kp,1.3,this.lyn.k.endsWith(`L`)?-1.2:1.2,`#8a2f3a`).tick(e,!1),this.lyn.t<=0&&(this.lyn=null,n.layan.visible=!1)}t.tanda.kucing&&(n.oyen||(n.oyen=new Gp({gaya:9,baju:`#f2a24a`}),n.oyen.position.set(-2.75,1.25,-.72),n.oyen.yaw=.5,this.h.add(n.oyen)),n.oyen.tick(e,!1))}lentera(e){let t=this.D.cam.ty,n=this.D,r=Math.tan(n.kam.fov*Math.PI/360)*n.cam.d,i=Math.min(r*n.kam.aspect*.8,13);for(let e of this.g.lentera){let a=this.lt.get(e.id);if(!a){let o=new pf;o.n.tabung(0,-.32,0,.22,.34,.62,e.kunci?`#8fe8ff`:`#ffc04a`,12).tabung(0,-.36,0,.14,.14,.05,`#fff6d0`,10),o.k.cincin(0,-.32,0,.23,.025,Z,[Math.PI/2,0,0]).cincin(0,.3,0,.34,.025,Z,[Math.PI/2,0,0]),a=o.ke(new Kn,void 0,void 0,void 0,!1);let s=_f(e.kunci?`#8fe8ff`:`#ffb040`,3.4,.75);a.add(s),a.y0=t-r*.75+e.y*r*.5,a.x0=n.cam.tx+(e.x*2-1)*i,this.lt.set(e.id,a),this.h.add(a)}let o=e.t/e.d;a.position.set(a.x0+Math.sin(e.t*.9+e.id)*.9,a.y0+o*r*1.25,4.6);let s=1.25*Math.min(1,e.t*3,(e.d-e.t)*2);a.scale.setScalar(Math.max(.01,s)),a.rotation.z=Math.sin(e.t*1.4)*.12}for(let[e,t]of this.lt)this.g.lentera.some(t=>t.id===e)||(yf(t),this.lt.delete(e))}tick(e){this.antri.length&&this.isi(this.antri.shift()),this.tickTamu(e),this.staf(e),this.lentera(e);let t=this.g,n=this.D;for(let[n,r]of Object.entries(this.ruang)){let i=t.s.bay[n],a=r.userData.nyala;if(!a)continue;let o=i?i.t===`kamar`?i.kotor?.32:i.g?1.1:.72:1:.25;a.value+=(o-a.value)*Math.min(1,e*4)}this.kotakPilih.visible&&this.kotakPilih.children.forEach(e=>e.material.color.setHSL(.125,1,.62+Math.sin(n.t*6)*.12)),this.atap?.traverse(t=>{t.userData.putar&&(t.rotation.z+=e*.15),t.userData.sorot&&(t.rotation.z=-t.userData.sorot*(.35+Math.sin(n.t*.4)*.25),t.visible=n.L.n>.5)}),this.atap?.userData.jenis===`balon`&&(this.atap.position.y=this.struktur.userData.menara-2+Math.sin(n.t*.7)*.25);for(let t of[this.taman,this.kolam]){let r=t?.userData.mancur;r&&Math.random()<e*26&&n.sembur(r.clone().add(t.position),1,{v:2.2,naik:t===this.kolam?.1:1.2,umur:.8,besar:.09,warna:[`#d6f6ff`,`#fff`,`#9fe0f0`]})}}sentuh(e,t){let n=this.D.sinar(e,t),r=e=>{let t=(e-n.origin.z)/n.direction.z;return t>0?n.origin.clone().addScaledVector(n.direction,t):null},i=r(2.5),a=this.g.s;if(i&&Math.abs(i.x)<6.6&&i.y>0){if(i.y<4.2-.1)return{j:`lobi`};let e=Math.floor((i.y-rp)/Lf)+1;return e<=a.lantai?Math.abs(i.x)<1.3?null:{j:`bay`,k:e+(i.x<0?`L`:`R`)}:i.y<op(a.lantai)+3.3+4?{j:`atap`}:null}let o=-n.origin.y/n.direction.y;if(o>0){if(i=n.origin.clone().addScaledVector(n.direction,o),i.x>7.6&&i.x<17.6&&i.z>-4&&i.z<5.4)return{j:`bay`,k:`P`};if(i.x<-8&&i.x>-15.4&&i.z>3.2&&i.z<7)return{j:`papan`}}return i=r(-2),i&&i.x>7.8&&i.x<17.4&&i.y>0&&i.y<2.8?{j:`bay`,k:`P`}:null}},Yp={uang:`<circle cx="12" cy="12" r="10" fill="#f6b93b"/><circle cx="12" cy="12" r="7.6" fill="#ffd976" stroke="#d98f1c" stroke-width="1.2"/><path d="M8.6 15.8V8.4h2.9c1.6 0 2.5.8 2.5 2.1 0 1-.5 1.700-1.400 2l1.700 3.300M8.600 12.700h2.900" fill="none" stroke="#a5630f" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>`,kunci:`<circle cx="7.500" cy="8" r="5.200" fill="#ffd24a" stroke="#a5630f" stroke-width="1.300"/><circle cx="7.500" cy="8" r="1.900" fill="#7a3d12"/><path d="M11 11.500l9 9M16.500 17l2.600-2.600M14 14.500l1.900-1.900" stroke="#a5630f" stroke-width="4" stroke-linecap="round"/><path d="M11 11.500l9 9M16.500 17l2.600-2.600M14 14.500l1.900-1.900" stroke="#ffd24a" stroke-width="2" stroke-linecap="round"/>`,bintang:`<path d="M12 2.200l3 6.300 6.800.9-5 4.800 1.300 6.900L12 17.700l-6.100 3.400 1.300-6.900-5-4.800 6.800-.9z" fill="currentColor"/>`,hati:`<path d="M12 20.500S3 15 3 8.800C3 6 5.200 4 7.700 4c1.800 0 3.400 1 4.300 2.600C12.900 5 14.500 4 16.300 4 18.800 4 21 6 21 8.800c0 6.200-9 11.700-9 11.700z" fill="currentColor"/>`,sapu:`<path d="M19.500 3L12 11.500" stroke="#8a5a34" stroke-width="2.600" stroke-linecap="round"/><path d="M10 9.500l4.500 4.300c-.5 3.700-3 6.700-8.500 7.200-1.200-1.300-2.300-2.400-3-4 3.700-.6 5.700-3 7-7.500z" fill="#f2c25a" stroke="#a5630f" stroke-width="1"/><path d="M6 20.500c2-1 3.500-2.500 4.300-4.500M4 18c1.800-.7 3.200-2 4.200-3.800" stroke="#a5630f" fill="none"/>`,handuk:`<rect x="3.500" y="5" width="17" height="6" rx="3" fill="#fff" stroke="#4a9ab0" stroke-width="1.400"/><rect x="3.500" y="12.500" width="17" height="6.500" rx="3" fill="#a7dce6" stroke="#4a9ab0" stroke-width="1.400"/><circle cx="6.800" cy="8" r="1.200" fill="#4a9ab0"/><circle cx="6.800" cy="15.700" r="1.300" fill="#fff"/>`,kopi:`<path d="M4 9h12v6.500A4.500 4.500 0 0 1 11.500 20h-3A4.500 4.500 0 0 1 4 15.500z" fill="#fff" stroke="#6b3a24" stroke-width="1.500"/><path d="M16 10.500h1.500a2.500 2.500 0 0 1 0 5H16" fill="none" stroke="#6b3a24" stroke-width="1.700"/><path d="M5 10h10v2H5z" fill="#8a4f2e"/><path d="M8 6.500c-1-1.300 1-2 0-3.500M12 6.500c-1-1.300 1-2 0-3.500" stroke="#b58a6a" stroke-width="1.500" fill="none" stroke-linecap="round"/>`,makan:`<path d="M3 13h18c0 4.500-3.500 7-9 7s-9-2.500-9-7z" fill="#e8674a"/><path d="M5 13c0-4 3-6.500 7-6.500s7 2.500 7 6.500z" fill="#ffe2a0"/><circle cx="9.500" cy="10.500" r="1.200" fill="#e8674a"/><circle cx="13" cy="9" r="1.100" fill="#5f9a4a"/><circle cx="15.500" cy="11" r="1.100" fill="#e8674a"/><path d="M2.500 13h19" stroke="#8a2f22" stroke-width="1.600" stroke-linecap="round"/>`,bantal:`<path d="M4 6c3 1.200 13 1.200 16 0 .800 3-.200 9 0 12-3-1.200-13-1.200-16 0 .200-3-.800-9 0-12z" fill="#fff" stroke="#8a78b8" stroke-width="1.500" stroke-linejoin="round"/><path d="M8 10c2.500 1 5.500 1 8 0M8.500 14c2 .800 5 .800 7 0" stroke="#c9bde4" stroke-width="1.300" fill="none"/>`,ac:`<rect x="2.500" y="5" width="19" height="8" rx="2.200" fill="#fff" stroke="#3f8fc0" stroke-width="1.500"/><path d="M5.500 10.500h13" stroke="#3f8fc0" stroke-width="1.500"/><path d="M7 16c0 2 1.500 1.500 1.500 3.500M12 16c0 2 1.500 1.500 1.500 3.500M17 16c0 2 1.500 1.500 1.500 3.500" stroke="#6fc0e8" stroke-width="1.700" fill="none" stroke-linecap="round"/>`,musik:`<path d="M9 17V5.500l10-2V15" fill="none" stroke="#c4483a" stroke-width="2" stroke-linejoin="round"/><ellipse cx="6.800" cy="17.300" rx="3" ry="2.500" fill="#c4483a"/><ellipse cx="16.800" cy="15.300" rx="3" ry="2.500" fill="#c4483a"/>`,koper:`<rect x="3" y="8" width="18" height="12" rx="2.500" fill="#d9733a" stroke="#7a3514" stroke-width="1.400"/><path d="M9 8V5.500A1.500 1.500 0 0 1 10.500 4h3A1.500 1.500 0 0 1 15 5.500V8M7.500 8v12M16.500 8v12" fill="none" stroke="#7a3514" stroke-width="1.500"/>`,bunga:`<path d="M12 12v9.500M12 18c-2 0-3.500-1-4-2.700M12 19.500c2 0 3.300-1 3.800-2.600" stroke="#4a8a44" stroke-width="1.800" fill="none" stroke-linecap="round"/><g fill="#f07a9a"><circle cx="12" cy="4.800" r="2.800"/><circle cx="8.300" cy="7.800" r="2.800"/><circle cx="15.700" cy="7.800" r="2.800"/><circle cx="9.800" cy="11.600" r="2.800"/><circle cx="14.200" cy="11.600" r="2.800"/></g><circle cx="12" cy="8.600" r="2.200" fill="#ffd24a"/>`,naik:`<path d="M12 3l7 7.500h-4V21H9V10.500H5z" fill="currentColor"/>`,turun:`<path d="M12 21l7-7.500h-4V3H9v10.500H5z" fill="currentColor"/>`,tenang:`<path d="M20 14.500A8.500 8.500 0 1 1 10 3.800a7 7 0 0 0 10 10.700z" fill="#8a78d8"/><path d="M14.500 4.500h4l-4 4.500h4" fill="none" stroke="#8a78d8" stroke-width="1.700" stroke-linecap="round" stroke-linejoin="round"/>`,mahkota:`<path d="M3 18.500L2 7.500l5.500 4L12 4l4.500 7.500 5.500-4-1 11z" fill="#f6b93b" stroke="#a5630f" stroke-width="1.300" stroke-linejoin="round"/><path d="M4 18h16" stroke="#a5630f" stroke-width="2.200" stroke-linecap="round"/><circle cx="12" cy="14" r="1.500" fill="#d9434a"/>`,dompet:`<rect x="2.500" y="6" width="19" height="13" rx="3" fill="#8a5a34"/><path d="M2.500 9.500h19" stroke="#6b4224" stroke-width="1.500"/><rect x="14" y="11" width="7.500" height="4.500" rx="2" fill="#f2c25a"/><circle cx="16.700" cy="13.200" r="1" fill="#6b4224"/>`,tema:`<path d="M12 3a9 9 0 1 0 0 18c1.600 0 2-1.100 1.500-2.200-.7-1.500.200-2.800 1.800-2.800H18a3 3 0 0 0 3-3c0-5.500-4-10-9-10z" fill="#fff" stroke="#6b3a5a" stroke-width="1.500"/><circle cx="7.500" cy="11" r="1.600" fill="#e8674a"/><circle cx="11" cy="7.200" r="1.600" fill="#f2c230"/><circle cx="15.700" cy="8.500" r="1.600" fill="#4a9ab8"/><circle cx="8" cy="15.500" r="1.600" fill="#6aa852"/>`,tambah:`<path d="M12 4.500v15M4.500 12h15" stroke="currentColor" stroke-width="3.600" stroke-linecap="round"/>`,staf:`<path d="M3 17a9 9 0 0 1 18 0z" fill="currentColor"/><rect x="2" y="17.500" width="20" height="2.800" rx="1.400" fill="currentColor"/><circle cx="12" cy="6" r="1.900" fill="currentColor"/>`,dekor:`<path d="M12 2v3" stroke="currentColor" stroke-width="1.800" stroke-linecap="round"/><path d="M6.500 5h11l3 9h-17z" fill="currentColor"/><circle cx="6" cy="17.500" r="1.700" fill="currentColor"/><circle cx="12" cy="19.500" r="2" fill="currentColor"/><circle cx="18" cy="17.500" r="1.700" fill="currentColor"/>`,buku:`<path d="M4 4.500A2.500 2.500 0 0 1 6.500 2H19a1 1 0 0 1 1 1v14H6.500A1.500 1.500 0 0 0 5 18.500 1.500 1.500 0 0 0 6.500 20H20v2H6.500A2.500 2.500 0 0 1 4 19.500z" fill="currentColor"/><path d="M12 13.200s-3.500-2-3.500-4.300c0-1.100.800-1.900 1.800-1.900.700 0 1.300.400 1.700 1 .400-.6 1-1 1.700-1 1 0 1.800.8 1.800 1.900 0 2.300-3.500 4.300-3.500 4.300z" fill="#fff6e6"/>`,hari:`<rect x="3" y="5" width="18" height="16" rx="3" fill="currentColor"/><path d="M7.500 3v4M16.500 3v4" stroke="currentColor" stroke-width="2.600" stroke-linecap="round"/><path d="M8 14.200l2.700 2.600L16 11.500" stroke="#fff6e6" stroke-width="2.300" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,atur:`<path d="M4 7h16M4 12h16M4 17h16" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/>`,tutup:`<path d="M6 6l12 12M18 6L6 18" stroke="currentColor" stroke-width="2.800" stroke-linecap="round"/>`,matahari:`<path d="M4 16a8 8 0 0 1 16 0z" fill="#f6b93b"/><path d="M12 5V2M5.500 8L3.500 6M18.500 8l2-2M2.500 13H1M23 13h-1.500" stroke="#f6b93b" stroke-width="2" stroke-linecap="round"/><path d="M2 19h20" stroke="#f6b93b" stroke-width="2.200" stroke-linecap="round"/>`,kolam:`<path d="M2 15c2 0 2 1.500 4 1.500S8 15 10 15s2 1.500 4 1.500S16 15 18 15s2 1.500 4 1.500M2 19.500c2 0 2 1.500 4 1.500s2-1.500 4-1.500 2 1.500 4 1.500 2-1.500 4-1.500 2 1.500 4 1.500" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/><path d="M8 13V5.500A2.500 2.500 0 0 1 13 5M15 13V5.500A2.500 2.500 0 0 1 20 5M8 9h7" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>`,pesan:`<path d="M4 11.2C4 7.2 7.6 4 12 4s8 3.2 8 7.2-3.6 7.2-8 7.2c-1 0-2-.2-2.900-.5L4.600 20l1.200-4C4.700 14.700 4 13 4 11.200z" fill="currentColor"/><path d="M8.500 11.200h.01M12 11.200h.01M15.500 11.200h.01" stroke="#fff6e6" stroke-width="2.200" stroke-linecap="round"/>`,tautan:`<path d="M10 14l8-8M12.500 5.500H18.500V11.500M16.500 14v4.500h-11v-11H10" fill="none" stroke="currentColor" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/>`,suara:`<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z" fill="currentColor"/><path d="M15 9a4 4 0 0 1 0 6M17.500 6.500a8 8 0 0 1 0 11" stroke="currentColor" stroke-width="2" fill="none" stroke-linecap="round"/>`,bisu:`<path d="M4 9.500v5h3.500L12 19V5L7.500 9.500z" fill="currentColor"/><path d="M15.500 9.500l5 5M20.500 9.500l-5 5" stroke="currentColor" stroke-width="2.200" stroke-linecap="round"/>`,foto:`<path d="M4 7h3.500L9 4.500h6L16.500 7H20a1.500 1.500 0 0 1 1.500 1.500v10A1.500 1.500 0 0 1 20 20H4a1.500 1.500 0 0 1-1.500-1.500v-10A1.500 1.500 0 0 1 4 7z" fill="currentColor"/><circle cx="12" cy="13" r="3.900" fill="#fff6e6"/><circle cx="12" cy="13" r="2" fill="currentColor"/>`,hadiah:`<rect x="3.500" y="11" width="17" height="10" rx="1.500" fill="#c4483a"/><rect x="2.500" y="7.500" width="19" height="4.500" rx="1.200" fill="#e0604f"/><path d="M12 7.500V21" stroke="#ffd24a" stroke-width="3"/><path d="M12 7.500C9 7.500 6.500 6.500 7 4.500S11 3 12 7.500c1-4.500 4.500-5 5-3s-2 3-5 3z" fill="none" stroke="#ffd24a" stroke-width="1.900"/>`,cek:`<path d="M4.500 12.500l5 5L19.500 7" stroke="currentColor" stroke-width="3.400" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,gembok:`<rect x="4.500" y="10.500" width="15" height="10.500" rx="2.500" fill="currentColor"/><path d="M8 10.500V8a4 4 0 0 1 8 0v2.500" fill="none" stroke="currentColor" stroke-width="2.300"/>`,kasur:`<path d="M2.500 5v14M2.500 16h19M21.500 19v-5a3 3 0 0 0-3-3H10v5" stroke="currentColor" stroke-width="2.200" fill="none" stroke-linecap="round" stroke-linejoin="round"/><circle cx="6.300" cy="12" r="2" fill="currentColor"/>`,pindah:`<path d="M4 8.500h14l-3.500-3.500M20 15.500H6l3.500 3.500" stroke="currentColor" stroke-width="2.300" fill="none" stroke-linecap="round" stroke-linejoin="round"/>`,tempat:`<path d="M12 2.500a7 7 0 0 1 7 7c0 5-7 12-7 12s-7-7-7-12a7 7 0 0 1 7-7z" fill="currentColor"/><circle cx="12" cy="9.500" r="2.600" fill="#fff6e6"/>`};for(let e in Yp)Yp[e]=Yp[e].replace(/(\.\d)0{2}\b/g,`$1`).replace(/(\.\d)00/g,`$1`);var $=(e,t=``)=>`<svg class="ik ${t}" viewBox="0 0 24 24" aria-hidden="true">${Yp[e]||Yp.tema}</svg>`,Xp,Zp,Qp,$p=new Map,em=[];function tm(){Xp=new Kd({antialias:!0,alpha:!0,preserveDrawingBuffer:!0}),Xp.setSize(144,144,!1),Xp.toneMapping=4,Xp.toneMappingExposure=1.15,Zp=new tr,Qp=new Js(24,1,.1,20),Zp.add(new Is(`#fff6e6`,`#d9a882`,2.1));let e=new $s(`#ffe2b0`,2.6);e.position.set(-2,3,4),Zp.add(e);let t=new $s(`#ff9a6a`,1.6);t.position.set(3,2,-3),Zp.add(t)}function nm(e){Xp||tm();let t=new Gp(e);e.gaya!==9&&(t.lambai=1),t.tick(.001,!1),t.b.rotation.y=-.28,Zp.add(t),e.gaya===9?(Qp.position.set(0,.55,2.9),Qp.lookAt(0,.36,0)):(Qp.position.set(0,1.45,3.3),Qp.lookAt(0,1.3,0)),Xp.render(Zp,Qp);let n=Xp.domElement.toDataURL(`image/png`);return Zp.remove(t),t.traverse(e=>e.geometry?.dispose()),n}function rm(e){let t=JSON.stringify(e),n=$p.get(t);return n||(n=nm(e),$p.size>90&&$p.delete($p.keys().next().value),$p.set(t,n)),n}function im(e,t){for(let t of e.querySelectorAll(`img[data-pot]`))em.includes(t)||em.push(t);im.cari=t}function am(){for(let e=0;e<2&&em.length;e++){let t=em.shift(),n=t.dataset.pot;if(!t.isConnected||!n){e--;continue}let r=im.cari(n);t.removeAttribute(`data-pot`),r&&(t.src=rm(r))}}var om,sm,cm,lm,um={sfx:!0,mus:!0},dm=0,fm=0,pm;function mm(){if(om){om.state===`suspended`&&om.resume();return}let e=window.AudioContext||window.webkitAudioContext;if(!e)return;om=new e,sm=om.createDynamicsCompressor(),sm.connect(om.destination),cm=om.createGain(),lm=om.createGain(),cm.connect(sm);let t=om.createBiquadFilter();t.type=`lowpass`,t.frequency.value=3200,lm.connect(t),t.connect(sm),pm=om.createBuffer(1,om.sampleRate,om.sampleRate);let n=pm.getChannelData(0);for(let e=0;e<n.length;e++)n[e]=Math.random()*2-1;hm(),dm=om.currentTime+.2,setInterval(Em,120)}function hm(){om&&(cm.gain.setTargetAtTime(um.sfx?.5:0,om.currentTime,.05),lm.gain.setTargetAtTime(um.mus?.17:0,om.currentTime,.3))}function gm(e){um={...um,...e},hm()}function _m(e){om&&(e?om.suspend():om.resume())}function vm(e,t,n,r=.3,i=`sine`,a=cm,o=.005){let s=om.createOscillator(),c=om.createGain();return s.type=i,s.frequency.value=e,c.gain.setValueAtTime(0,t),c.gain.linearRampToValueAtTime(r,t+o),c.gain.exponentialRampToValueAtTime(8e-4,t+n),s.connect(c),c.connect(a),s.start(t),s.stop(t+n+.05),s}function ym(e,t,n,r,i=cm,a=1){let o=om.createBufferSource(),s=om.createGain(),c=om.createBiquadFilter();o.buffer=pm,c.type=`bandpass`,c.frequency.value=r,c.Q.value=a,s.gain.setValueAtTime(n,e),s.gain.exponentialRampToValueAtTime(8e-4,e+t),o.connect(c),c.connect(s),s.connect(i),o.start(e,Math.random()*.5,t+.05)}var bm={ketuk:e=>vm(620,e,.06,.12,`triangle`),koin:(e,t=0)=>{let n=2**(Math.min(12,t)/12);vm(988*n,e,.09,.16,`square`),vm(1319*n,e+.06,.28,.16,`triangle`)},lonceng:e=>{vm(2093,e,.9,.22),vm(4186,e,.5,.06),vm(2637,e+.13,.8,.14)},layan:(e,t=0)=>{let n=2**(Math.min(12,t)/12);vm(659*n,e,.12,.22,`triangle`),vm(880*n,e+.07,.2,.22,`triangle`)},sapu:e=>{ym(e,.16,.3,2600),ym(e+.14,.18,.26,3200),vm(1319,e+.26,.24,.16,`triangle`)},naik:e=>[523,659,784,1047].forEach((t,n)=>vm(t,e+n*.055,.2,.2,`triangle`)),bangun:e=>{for(let t=0;t<4;t++)ym(e+t*.1,.07,.5,700+t*200),vm(170+t*30,e+t*.1,.1,.3,`square`);[523,784,1047].forEach((t,n)=>vm(t,e+.45+n*.08,.35,.2,`triangle`))},emas:e=>[392,494,587,784,988].forEach((t,n)=>{vm(t,e+n*.13,1.6,.15),vm(t*2,e+n*.13,1,.05)}),lentera:(e,t=0)=>{let n=[784,880,988,1175,1319,1568,1760][t%7];vm(n,e,.5,.22),vm(n*1.5,e+.05,.5,.1)},tolak:e=>{vm(220,e,.1,.16,`square`),vm(185,e+.09,.16,.16,`square`)},bintang:e=>{[523,659,784,1047,1319,1568].forEach((t,n)=>{vm(t,e+n*.11,.9,.2,`triangle`),vm(t/2,e+n*.11,.7,.1,`sawtooth`)}),[1047,1319,1568].forEach(t=>vm(t,e+.8,2,.16)),ym(e+.8,1.4,.1,6e3)},kartu:e=>{ym(e,.1,.2,4e3),[784,988,1319].forEach((t,n)=>vm(t,e+.1+n*.09,.7,.15))},kabur:e=>{vm(440,e,.2,.1,`triangle`),vm(330,e+.15,.3,.1,`triangle`)},angin:e=>ym(e,1.6,.22,500,cm,.6)};function xm(e,t){om&&um.sfx&&om.state===`running`&&bm[e]?.(om.currentTime+.005,t)}var Sm=[[50,[57,60,64,65]],[55,[57,59,62,65]],[48,[55,59,62,64]],[57,[55,60,61,64]],[50,[57,60,64,65]],[55,[56,59,62,65]],[52,[55,59,62,67]],[57,[55,58,61,64]]],Cm=e=>440*2**((e-69)/12),wm=[0,2,4,7,9,12,14,16],Tm={emas:!1,malam:!1};function Em(){if(!om||om.state!==`running`)return;dm<om.currentTime&&(dm=om.currentTime+.1);let e=60/(Tm.malam?58:Tm.emas?74:68)/4*2;for(;dm<om.currentTime+.4;){let t=fm%16,[n,r]=Sm[Math.floor(fm/16)%8],i=dm;if(um.mus){(t===0||t===8)&&vm(Cm(n-12),i,.5,.5,`triangle`,lm),(t===6||t===14)&&vm(Cm(n-5),i,.3,.34,`triangle`,lm),[0,3,6,10,12].includes(t)&&(r.forEach((e,t)=>vm(Cm(e),i+t*.008,.55,.12,`sine`,lm,.012)),r.forEach(e=>vm(Cm(e)*2,i,.25,.022,`sine`,lm))),Tm.malam||ym(i,.045,t%4==2?.11:.05,7500,lm),(t===4||t===12)&&vm(1900,i,.03,.045,`triangle`,lm);let e=Math.sin(fm*12.9898+Math.floor(fm/128)*7)*43758.5,a=e-Math.floor(e);if(t%2==0&&a<(Tm.emas?.42:.24)||t===0&&a<.7){let e=72+wm[Math.floor(a*97)%wm.length]-(Tm.malam?12:0);vm(Cm(e),i,1.1,.16,`sine`,lm,.01),vm(Cm(e)*3,i,.35,.02,`sine`,lm)}}dm+=e*(t%2?.92:1.08),fm++}}var Dm=e=>{e.punya.tema=Object.keys(i),e.punya.dekor=Object.fromEntries(Object.entries(c).map(([e,t])=>[e,Object.keys(t.isi).filter(e=>t.isi[e].n)]))},Om=e=>{for(let t of p)e.album[t.id]||={n:1,h:5}},km=e=>{for(let t of Object.keys(o))e.staf[t]=10},Am=e=>{for(let t of Object.values(e.bay))t.l=t.t===`kamar`?25:10};function jm(e=0){let t=A();Object.assign(t,{intro:!0,bintang:6,lantai:12,uang:1e15,total:1e15,kunci:999,nilai:4.9,misi:h.length,cabang:e,rata:5e8,t:40}),t.stat.masuk=900,t.stat.puas=800,t.stat.lentera=400,Dm(t),Om(t),km(t),t.pakai={fasad:`emas`,papan:`mahkota`,taman:`lentera`,lantai:`emas`,gantung:`air`,pusat:`naga`,atap:`matahari`};let n={"2R":`kafe`,"3L":`resto`,"4R":`gym`,"5L":`spa`,"6R":`bioskop`,"7L":`anak`,"9R":`ballroom`,"12L":`lounge`},r=Object.keys(i),a=0;t.bay={P:{t:`kolam`,l:1}};for(let e=1;e<=12;e++)for(let i of`LR`)t.bay[e+i]=n[e+i]?{t:n[e+i],l:1}:{t:`kamar`,l:1,th:r[a++%r.length]};return Am(t),t}var Mm=(e,t=e.g.s)=>{e.ui.tutup(),e.g=new j(t),e.D.setLingkungan(e.g.tempat().id,e.fest),e.ganti(e.g),e.D.fokus(0,6,1)},Nm=e=>t=>(t.g.s.cabang=e,Mm(t),t.g.tempat().nama),Pm=e=>t=>{t.g.s.t=e,t.g.emasExtra=0,t.D.cepat=!0,setTimeout(()=>{t.D.cepat=!1},1500)},Fm={SEMUA:[`Hasil akhir`,`Langit Emas, 12 lantai, semua fasilitas, dekor, staf, dan tamu.`,e=>(Mm(e,jm(e.g.s.cabang)),`Semua terbuka`)],UANG:[`Tambah uang`,`Rp 1 T langsung masuk.`,e=>(e.g.s.uang+=1e12,`+`+N(1e12))],KUNCI:[`Tambah kunci emas`,`100 kunci emas.`,e=>(e.g.s.kunci+=100,`+100 kunci emas`)],BINTANG:[`Naik satu bintang`,`Tanpa syarat, sampai Langit Emas.`,t=>{let n=t.g.s;if(n.bintang>5)return`Sudah Langit Emas`;n.bintang++,n.puncak=Math.max(n.puncak||1,n.bintang),n.kunci+=e[n.bintang].kunci,t.g.kabar(`bintang`,{n:n.bintang}),t.ui.tutup()}],LANTAI:[`Tambah satu lantai`,`Sampai batas bintang sekarang.`,t=>{let n=t.g.s;if(n.lantai>=12)return`Sudah 12 lantai`;if(n.lantai>=e[n.bintang].lantai)return`Pakai kode BINTANG dulu`;n.lantai++,t.g.kabar(`lantai`,{n:n.lantai}),t.ui.tutup()}],KAMAR:[`Kamar level puncak`,`Semua kamar dan fasilitas yang sudah ada.`,e=>(Am(e.g.s),Mm(e),`Semua ruang di level puncak`)],STAF:[`Staf level puncak`,`Kelima staf bekerja di level 10.`,e=>(km(e.g.s),`Staf lengkap`)],DEKOR:[`Semua dekor dan tema`,`Tinggal dipasang dari menu Dekor dan tab Tema.`,e=>(Dm(e.g.s),`Dekor dan tema terbuka`)],TAMU:[`Buku Tamu lengkap`,`30 tamu istimewa beserta ceritanya.`,e=>(Om(e.g.s),`Buku Tamu lengkap`)],MISI:[`Lewati misi`,`Hadiah misinya tetap diberikan.`,e=>{let t=e.g,n=t.misi();if(!n)return`Semua misi selesai`;let r=t.terima(n.r*t.kaliCabang(),!0);return t.s.kunci+=n.k||0,t.s.misi++,t.kabar(`misi`,{u:r,ku:n.k||0}),`Misi dilewati`}],EMAS:[`Jam Emas sekarang`,`Tip berlipat dan lentera melayang.`,e=>{e.g.emasExtra=e.g.lamaEmas(),e.ui.tutup()}],PAGI:[`Ganti ke pagi`,``,Pm(35)],MALAM:[`Ganti ke malam`,``,Pm(148)],KOTA:[`Pindah ke Jalan Rindang`,``,Nm(0)],PANTAI:[`Pindah ke Teluk Senja`,`Cabang di tepi laut.`,Nm(1)],GUNUNG:[`Pindah ke Bukit Kabut`,`Cabang di pegunungan.`,Nm(2)],ACARA:[`Munculkan kejadian`,`Cerita dengan pilihan jawaban.`,e=>(e.ui.tutup(),e.g.kejadian=null,e.g.ajukan(),e.g.kejadian?``:`Belum ada kejadian baru`)],HADIAH:[`Hadiah harian lagi`,`Hadiah hari berikutnya bisa langsung diambil.`,e=>{e.g.s.hadiah.tgl=``,e.ui.buka(`harian`)}],PERGI:[`Seolah pergi 8 jam`,`Melihat penghasilan saat game ditutup.`,e=>{if(e.g.s.stat.masuk<3)return`Terima 3 tamu dulu, baru ada penghasilan`;e.ui.tutup(),e.pulang(28800)}],ULANG:[`Kosongkan hotel coba`,`Kembali ke satu kamar.`,e=>{let t=A();return t.intro=!0,Mm(e,t),`Mulai dari satu kamar`}]};function Im(e,t){let n=String(t||``).trim().toUpperCase(),r=Fm[n];if(!r)return`Kode ${n||`kosong`} tidak dikenal`;let i=r[2](e);return e.simpan(),i||``}var Lm=()=>({j:`Kode<small>Mode coba. Hotel aslimu tidak berubah</small>`,i:`<form class="kodef"><input id="kodeI" autocomplete="off" autocapitalize="characters" spellcheck="false" maxlength="12" placeholder="Tulis kode" aria-label="Tulis kode"><button class="tb kecil hijau" type="submit">Pakai</button></form>${Object.entries(Fm).map(([e,[t,n]])=>`<div class="baris"><div class="t"><b>${t}</b>${n?`<p>${n}</p>`:``}</div><button class="tb kecil tipis" data-a="kode:${e}">${e}</button></div>`).join(``)}`}),Rm=[[`Melayani tamu`,[[`kasur`,`Terima tamu`,`Ketuk gelembung tamu di lobi, lalu pilih kamar. Kamar yang cocok dengan keinginannya memberi tip lebih besar.`],[`kopi`,`Penuhi permintaan`,`Ketuk gelembung di kamar sebelum lingkarannya habis.`],[`sapu`,`Bersihkan kamar`,`Setelah tamu pulang, ketuk ikon sapu. Tipnya diambil saat kamar dibersihkan.`],[`bintang`,`Jaga kombo`,`Jarak antar ketukan paling lama 7 detik. Kombo membuat tip naik sampai dua kali lipat.`]]],[`Membangun hotel`,[[`naik`,`Upgrade`,`Ketuk kamar lalu Upgrade. Tahan tombolnya untuk naik beberapa level sekaligus. Kamar punya 25 level.`],[`tambah`,`Ruang baru`,`Ketuk ruang kosong untuk membuat kamar, kafe, spa, dan fasilitas lain.`],[`dekor`,`Dekor dan tema`,`Tiap poin keindahan menaikkan bayaran 1%. Tema kamar menaikkan 12%.`],[`staf`,`Staf`,`Staf menerima, membersihkan, dan melayani sendiri. Manajer Malam menambah hasil saat game ditutup.`],[`mahkota`,`Naik bintang`,`Ketuk angka bintang di kanan atas untuk melihat syaratnya. Bintang membuka lantai dan fasilitas baru.`]]],[`Setiap hari`,[[`matahari`,`Jam Emas`,`Setiap sore di dalam game, tip dua kali lipat dan lentera bisa ditangkap.`],[`hadiah`,`Harian`,`Ambil hadiah, selesaikan tiga tugas, dan sambut tamu istimewa hari ini.`],[`buku`,`Buku Tamu`,`Kumpulkan 30 tamu istimewa. Set yang lengkap memberi bonus tetap.`],[`kunci`,`Kunci emas`,`Didapat dari misi, tamu istimewa, dan hadiah. Tidak dijual dengan uang asli.`]]]],zm=(e,t=document)=>t.querySelector(e),Bm=(e,t={},n=``)=>{let r=document.createElement(e);for(let[e,n]of Object.entries(t))r.setAttribute(e,n);return r.innerHTML=n,r},Vm=e=>String(e??``).replace(/[&<>"']/g,e=>({"&":`&amp;`,"<":`&lt;`,">":`&gt;`,'"':`&quot;`,"'":`&#39;`})[e]),Hm=e=>e===`P`?`Halaman`:`${T(e)}0${e.endsWith(`L`)?1:2}`,Um=e=>`${$(`uang`)}<span class="angka">${N(e,!0)}</span>`,Wm=e=>`${$(`kunci`)}<span class="angka">${e}</span>`,Gm=e=>e.startsWith(`tema:`)?`tema `+i[e.slice(5)].nama:u[e].nama,Km=e=>e.startsWith(`tema:`)?`tema`:u[e].ikon,qm={kafe:`kopi`,kolam:`kolam`,resto:`makan`,spa:`bunga`,gym:`naik`,bioskop:`foto`,anak:`hati`,ballroom:`musik`,lounge:`matahari`},Jm={resep:{kulit:`#e8b48c`,rambut:`#2a2020`,gaya:3,baju:`#a63a2b`,celana:`#3a2a2a`},bersih:{kulit:`#d9a274`,rambut:`#3a2a22`,gaya:2,baju:`#5f9a8a`,celana:`#f4efe4`},layan:{kulit:`#c98d62`,rambut:`#1f1a1a`,gaya:0,baju:`#8a2f3a`,celana:`#2a2530`},pasar:{kulit:`#f0c49c`,rambut:`#7a4a2a`,gaya:1,baju:`#f0b83d`,celana:`#4a5a7a`,aks:`kacamata`},manajer:{kulit:`#c68a5e`,rambut:`#9a9a9a`,gaya:0,baju:`#3a2a4a`,celana:`#2a2530`,aks:`dasi`}},Ym=e=>`<span class="ht">${[0,1,2,3,4].map(t=>$(`hati`,t<e?``:`k`)).join(``)}</span>`,Xm=class{constructor(e){this.A=e,this.akar=zm(`#ui`),this.gl=zm(`#gelembung`),this.pool=new Map,this.buka_=null,this.dlg=[],this.tampilUang=e.g.s.uang,this.t=0,this.tab={},this.susun(),this.pasang()}get g(){return this.A.g}get D(){return this.A.D}get T(){return this.A.T}susun(){this.akar.innerHTML=`<div id="atas"><div class="pil" id="uang" aria-label="Uang">${$(`uang`)}<span class="angka">0</span></div><button class="pil" id="kunci" data-a="infoKunci" aria-label="Kunci emas">${$(`kunci`)}<span class="angka">0</span></button><button class="pil" id="bint" data-a="buka:bintang" aria-label="Bintang hotel"></button></div>
    <button id="misi" data-a="misi"></button><div id="hariini"><button class="bulat" id="jam" data-a="jam" aria-label="Jam Emas"><span></span></button><button class="bulat" id="hadiahB" data-a="buka:harian" aria-label="Hadiah harian">${$(`hadiah`)}<i class="tk"></i></button>${this.A.H.nyata&&this.A.tautan().length?`<button class="bulat" id="hotelB" data-a="buka:hotel" aria-label="Hubungi hotel">${$(`koper`)}</button>`:``}${this.A.coba?`<button class="bulat" id="kodeB" data-a="buka:kode" aria-label="Kode">Kode</button>`:``}</div>
    <div id="lift"><button data-a="lift:1" aria-label="Naik satu lantai">${$(`naik`)}</button><button data-a="lift:0" aria-label="Lihat seluruh hotel" id="lantaiKini">1</button><button data-a="lift:-1" aria-label="Turun satu lantai">${$(`turun`)}</button></div><div id="kombo"><b></b><small>kombo</small></div><div id="spanduk"><b></b><span></span></div>
    <nav id="nav">${[[`staf`,`Staf`],[`dekor`,`Dekor`],[`buku`,`Buku Tamu`,`album`],[`hari`,`Harian`,`harian`],[`atur`,`Menu`,`menu`]].map(([e,t,n])=>`<button data-a="buka:${n||e}" id="n-${n||e}">${$(e)}<span>${t}</span></button>`).join(``)}</nav>
    <section id="lembar" role="dialog" aria-label="Panel"><header><h2></h2><button class="x" data-a="tutup" aria-label="Tutup">${$(`tutup`)}</button></header><div class="tab"></div><div class="isi"></div></section><div id="roti" role="status"></div>`,this.L=zm(`#lembar`),this.isi=zm(`.isi`,this.L)}pasang(){let e=(e,t)=>{let n=e.target.closest?.(`[data-a]`);if(!n||n.disabled||n.dataset.tahan!==void 0&&!t&&e.detail!==0)return;let[r,...i]=n.dataset.a.split(`:`);this.aksi(r,i.join(`:`),n)};for(let t of[this.akar,this.gl])t.addEventListener(`click`,t=>e(t));this.akar.addEventListener(`submit`,e=>{e.preventDefault();let t=zm(`#kodeI`);if(t&&this.A.coba){let e=t.value;t.value=``,t.blur(),this.aksi(`kode`,e)}}),this.akar.addEventListener(`pointerdown`,e=>{this.tekan=!0;let t=e.target.closest?.(`[data-tahan]`);if(!t||t.disabled)return;let n=t.dataset.a,r=380,i=()=>{let e=this.L.querySelector(`[data-a="${n}"]`);if(!e||e.disabled||!this.tahan)return this.tahan=0;this.aksi(...n.split(/:(.*)/s)),this.segar(!0),r=Math.max(85,r*.8),this.tahan=setTimeout(i,r)};this.tahan=1,i()});for(let e of[`pointerup`,`pointercancel`])addEventListener(e,()=>{clearTimeout(this.tahan),this.tahan=0,setTimeout(()=>{this.tekan=!1},30)});addEventListener(`keydown`,e=>{if(e.target.matches?.(`input,textarea`))return;e.key===`Escape`&&(this.dlg.length&&this.dlg[0].bisaTutup?this.tutupDlg():this.tutup());let t=[`staf`,`dekor`,`album`,`harian`,`menu`][e.key-1];t&&!this.dlg.length&&this.A.main&&this.buka(t),this.A.main&&!this.dlg.length&&(e.key===`ArrowUp`&&this.aksi(`lift`,`1`),e.key===`ArrowDown`&&this.aksi(`lift`,`-1`))})}aksi(t,n,r){let o=this.g,s=this.A,l=e=>{xm(`tolak`),e&&this.roti(e)},u=e=>l(`Uang kurang ${N(e-o.s.uang)}`),d=e=>l(`Perlu ${e} kunci emas. Dapatkan dari misi dan hadiah harian.`);t!==`naik`&&xm(`ketuk`),{buka:()=>this.buka_?.n===n?this.tutup():this.buka(n),tutup:()=>this.tutup(),tab:()=>{this.tab[this.buka_.n]=n,this.segar(!0,!0),this.buka_.n===`dekor`&&this.lihatDekor(n)},misi:()=>{o.misiSiap()?o.klaimMisi():this.antarMisi()},jam:()=>{if(o.jamEmas())return this.roti(`Jam Emas! Tip dua kali lipat, tangkap lenteranya.`);this.dialog({judul:`Jam Emas`,isi:`<p>Setiap sore langit berubah emas: tip dua kali lipat dan lentera melayang di sekitar hotel. Tidak sabar menunggu?</p>`,tombol:[{t:`Panggil sekarang ${Wm(2)}`,f:()=>{o.panggilEmas()||d(2)}},{t:`Tunggu sore`,k:`tipis`}]})},infoKunci:()=>this.roti(`Kunci emas didapat dari misi, tamu istimewa, dan hadiah harian. Tidak dijual.`),lift:()=>{let e=this.D,t=+n;if(t)e.mau.ty=Math.min(e.batas.y1,Math.max(e.batas.y0,e.mau.ty+t*Lf)),e.sapu.py=0;else{let t=e.zoom>.7;e.zoom=t?Math.max(.55,Math.min(1,e.dPas*.5/(op(o.s.lantai+1)+4)*1.02)):1,t&&(e.mau.ty=(op(o.s.lantai)+Lf)/2+1,e.mau.tx=0)}},bay:()=>s.sentuhBay(n),tamu:()=>this.pilihTamu(+n),masuk:()=>{let[e,t]=n.split(`,`);this.beriKamar(+e,t)},lantai:()=>{let t=o.hargaLantai();if(o.s.lantai>=e[o.s.bintang].lantai)return this.buka(`bintang`),this.roti(`Lantai berikutnya terbuka di ${e[Math.min(6,o.s.bintang+1)].nama}`);o.tambahLantai()||u(t)},naik:()=>{let e=o.hargaNaik(n);!o.naik(n)&&o.s.bay[n].l<o.maksLv(n)&&(u(e),this.tahan=0)},bangun:()=>{let[e,t]=n.split(`,`),r=t===`kamar`?o.hargaKamar():a[t].harga;o.bangun(e,t)?this.tutup():u(r)},tema:()=>{let[t,r]=n.split(`,`),a=i[r];o.beliTema(r)?o.pasangTema(t,r):o.s.bintang<a.bintang?l(`Terbuka di ${e[a.bintang].nama}`):a.kunci?d(a.kunci):u(a.harga)},pindah:()=>{let[e,t]=n.split(`,`);o.pindah(e,t)?(this.tutup(),this.roti(`Ruang sudah dipindah`)):l(`Tunggu sampai kedua ruang kosong`)},bongkar:()=>{let e=o.nilaiBongkar(n);this.dialog({judul:`Bongkar ruang ini?`,isi:`<p>Isinya dijual dan kamu mendapat ${N(e)}. Tidak bisa dibatalkan.</p>`,tombol:[{t:`Bongkar`,f:()=>{o.bongkar(n)?this.tutup():l(`Masih ada tamu di dalam`)}},{t:`Batal`,k:`tipis`}]})},rekrut:()=>{let e=o.hargaStaf(n);o.rekrut(n)||u(e)},dekor:()=>{let[t,r]=n.split(`,`),i=c[t].isi[r];o.beliDekor(t,r)||(o.s.bintang<(i.bintang||1)?l(`Terbuka di ${e[i.bintang].nama}`):i.kunci?d(i.kunci):u(i.harga))},juri:()=>{o.naikBintang()&&this.tutup()},undang:()=>{if(o.antrean().length>5)return l(`Lobi sedang penuh`);o.undang()?(this.tutup(),this.roti(`Undangan terkirim. Lihat ke pintu depan!`)):d(5)},hadiah:()=>o.ambilHadiah(),klaimH:()=>o.klaimHarian(+n),peti:()=>o.klaimPeti(),minggu:()=>o.klaimMinggu(),kartu:()=>this.kartuTamu(n),cabang:()=>this.tanyaCabang(),sfx:()=>s.opsi(`sfx`),mus:()=>s.opsi(`mus`),hemat:()=>s.opsi(`hemat`),foto:()=>s.modeFoto(),pasang:()=>s.pasangPwa(),ekspor:()=>s.ekspor(),impor:()=>s.impor(),ulang:()=>s.mulaiUlang(),tentang:()=>this.tentang(),kode:()=>{if(!s.coba)return;let e=Im(s,n);e&&this.roti(e)},judul:()=>{this.tutup(),s.keJudul()}}[t]?.(),this.segar(!0)}pilihTamu(e){let t=this.g,n=t.tamu.find(t=>t.id===e);if(!n||n.f!==`antre`)return;let r=t.kamarSiap();if(!r.length){xm(`tolak`);let e=t.kamar().some(([,e])=>e.kotor);return this.roti(e?`Bersihkan kamar dulu`:`Semua kamar terisi. Bangun kamar baru!`)}if(r.length===1&&(t.jmlKamar()===1||!n.w.length))return this.beriKamar(e,r[0]);this.buka(`masuk`,e)}beriKamar(e,t){let n=this.g;if(!n.masuk(e,t)){xm(`tolak`);return}let r=n.tamu.find(e=>e.f===`antre`);r&&this.buka_?.n===`masuk`&&n.kamarSiap().length?this.buka(`masuk`,r.id):this.buka_?.n===`masuk`&&this.tutup()}antarMisi(){let e=this.g,t=e.misi();if(!t)return;let n=this.D,r=t.ke,i=e.kamar(),a=e=>i.find(e)?.[0],o=(e,t)=>{if(e){let r=sp(e);n.fokus(r.x*.35,r.y+1.6,t||1)}};if([`staf`,`dekor`,`bintang`,`album`].includes(r))return this.buka(r);if(this.tutup(),r===`antre`&&n.fokus(0,3.4,1),r===`minta`&&o(a(([e])=>this.minta(e))),r===`kotor`&&o(a(([,e])=>e.kotor)),r===`kosong`){let t=e.bayKosong()[0];t?o(t):this.aksi(`lift`,`9`)}if(r===`lantai`&&n.fokus(0,op(e.s.lantai)+Lf,1),r===`kolam`&&n.fokus(8,3,1),r===`kamar`){let e=i.slice().sort((e,t)=>t[1].l-e[1].l)[0][0];return o(e),this.tab.kamar=t.tab||`naik`,this.buka(`kamar`,e)}t.d&&this.roti(t.d)}minta(e){let t=this.g.s.bay[e];return t?.g&&this.g.tamu.find(e=>e.id===t.g)?.req}buka(e,t){if(!this.A.main)return;this.buka_?.n===`masuk`&&this.lepasPilih(),this.buka_={n:e,arg:t},this.sig=``;let n=this.g,r=this.D;if(e===`masuk`){let e=n.tamu.find(e=>e.id===t);e&&(e.dipilih=!0)}if(e===`kamar`||e===`kosong`){let e=sp(t);this.T.sorot(t),r.fokus(r.lebar?e.x:e.x*.75,e.y+1.5,r.lebar?1.5:1.7)}else this.T.sorot(null);e===`dekor`&&this.lihatDekor(this.tab.dekor||`fasad`),[`kamar`,`kosong`,`dekor`].includes(e)||(r.zoom=1,r.mau.tx=0),this.segar(!0,!0),this.L.classList.add(`buka`),document.body.classList.add(`sheet-buka`),document.querySelectorAll(`#nav button`).forEach(t=>t.classList.toggle(`on`,t.id===`n-`+e)),this.ruangKamera()}ruangKamera(){let e=this.D;this.L.getBoundingClientRect(),this.buka_?e.lebar?(e.ruangX=this.L.offsetWidth,e.ruang=0):(e.ruang=this.L.offsetHeight*.86,e.ruangX=0):(e.ruang=e.lebar?60:70,e.ruangX=e.lebar?0:-44)}lepasPilih(){for(let e of this.g.tamu)e.dipilih=!1}tutup(){if(!this.buka_)return;let e=this.buka_.n;this.lepasPilih(),this.buka_=null,this.L.classList.remove(`buka`),document.body.classList.remove(`sheet-buka`),document.querySelectorAll(`#nav button.on`).forEach(e=>e.classList.remove(`on`)),this.T.sorot(null),this.ruangKamera(),[`kamar`,`kosong`,`dekor`].includes(e)&&(this.D.zoom=1,this.D.mau.tx=0)}segar(e,t){if(!this.buka_||this.tekan&&!e)return;let{n,arg:r}=this.buka_,i=this[`l_`+n]?.(r);if(!i)return this.tutup();let a=i.j+(i.tab||``)+i.i;if(a===this.sig)return;this.sig=a;let o=this.isi.scrollTop,s=zm(`.tab`,this.L),c=s.scrollLeft;zm(`h2`,this.L).innerHTML=i.j,s.innerHTML=i.tab||``,s.style.display=i.tab?``:`none`,s.scrollLeft=c,this.isi.innerHTML=i.i,this.isi.scrollTop=t?0:o,im(this.isi,e=>this.lookDari(e)),t&&this.ruangKamera()}lookDari(e){return/^t\d+$/.test(e)?this.g.tamu.find(t=>t.id===+e.slice(1))?.l:e.startsWith(`s-`)?Jm[e.slice(2)]:p.find(t=>t.id===e)?.l}tabs(e,t){let n=this.tab[e]??t[0][0];return[n,t.map(([e,t])=>`<button data-a="tab:${e}" class="${e===n?`on`:``}">${t}</button>`).join(``)]}tombolHarga(e,t,n,r,i={}){let a=n?this.g.s.kunci>=t:this.g.s.uang>=t;return`<button class="tb ${i.k||``}" data-a="${e}" ${i.tahan?`data-tahan`:``} ${a?``:`aria-disabled="true" style="filter:grayscale(.7);opacity:.75"`}>${r?r+` `:``}${n?Wm(t):Um(t)}</button>`}l_masuk(e){let t=this.g,n=t.tamu.find(t=>t.id===e);if(!n||n.f!==`antre`)return null;let r=n.al&&p.find(e=>e.id===n.al),a=t.kamarSiap().map(e=>[e,t.cocok(n,e)]).sort((e,n)=>n[1]-e[1]||t.s.bay[n[0]].l-t.s.bay[e[0]].l),o=t.terbaik(n);return{j:`${Vm(n.nama)}<small>${r?Vm(r.job):n.w.length?`Tamu baru dengan permintaan`:`Tamu baru, kamar mana saja boleh`}</small>`,i:`<div class="baris"><div class="muka"><img data-pot="t${n.id}" alt=""></div><div>${n.w.length?`<p>Ingin</p>`+n.w.map(e=>`<span class="chip">${$(Km(e))}${Gm(e)}</span>`).join(``):`<p>Siap menginap. Pilih kamarnya, bayaran mengikuti level kamar.</p>`}</div></div>
      <div class="petak">${a.slice(0,12).map(([e,r])=>{let a=t.s.bay[e];return`<button class="kt ${e===o?`on`:``}" data-a="masuk:${n.id},${e}"><b>Kamar ${Hm(e)}</b><p>${i[a.th].nama}, level ${a.l}</p>${n.w.length?`<span class="chip ${r===1?``:`beda`}">${$(`hati`)}${r===1?`Cocok`:r>0?`Setengah cocok`:`Kurang cocok`}</span>`:``}<span class="hg">${Um(t.bayar(e))}</span></button>`}).join(``)||`<div class="info">Belum ada kamar siap. Bersihkan yang kotor dulu.</div>`}</div>`}}l_kamar(t){let o=this.g,s=o.s.bay[t];if(!s)return null;let c=s.t===`kamar`,l=o.maksLv(t),u=t!==`P`,[d,f]=this.tabs(`kamar`,[[`naik`,`Upgrade`],...c?[[`tema`,`Tema`]]:[],...u?[[`atur`,`Atur`]]:[]]),p=d;(!c&&p===`tema`||!u&&p===`atur`)&&(p=this.tab.kamar=`naik`);let m=``,h=c?`Kamar ${Hm(t)}`:a[s.t].nama,g=Math.min(4,Math.floor((s.l-1)/5));if(p===`naik`){let e=c?o.bayar(t):o.hasilFas(s.t,s.l);s.l++;let i=c?o.bayar(t):o.hasilFas(s.t,s.l);if(s.l--,c){let e=s.l%5,t=Math.floor(s.l/5);m+=`<div class="brg">${n.map((n,r)=>{let i=s.l>r?Math.floor((s.l-1-r)/5)+1:0,a=s.l<l&&r===e;return`<div class="${a?`nx`:``}"><u>${[0,1,2,3,4].map(e=>`<i class="${e<i?`a`:a&&e===i?`n`:``}"></i>`).join(``)}</u>${a?n[t]:i?n[i-1]:`Belum ada`}</div>`}).join(``)}</div>`,s.l<l&&(m+=`<div class="info">Berikutnya: <b>${n[e][t]}</b>${e===0&&t?`. Kamar naik ke kelas ${r[t]}!`:``}</div>`)}else m+=`<div class="info">${a[s.t].ket}</div>`;m+=`<div class="baris"><div class="t"><b>${c?`Bayaran per tamu`:`Hasil per kunjungan`}</b><p>${N(e)}${s.l<l?` menjadi <b style="display:inline;color:var(--teduh)">${N(i)}</b>`:``}</p></div>${s.l<l?this.tombolHarga(`naik:`+t,o.hargaNaik(t),0,`Upgrade`,{tahan:1,k:`hijau`}):`<b>Level puncak</b>`}</div>`}if(p===`tema`&&(m=`<div class="info">Tema menambah bayaran 12% dan disukai tamu tertentu. Sekali beli, bisa dipakai di semua kamar.</div><div class="petak">${Object.entries(i).map(([n,r])=>{let i=o.s.punya.tema.includes(n),a=o.s.bintang<r.bintang;return`<button class="kt ${s.th===n?`on`:``} ${a?`kunci`:``}" data-a="tema:${t},${n}"><span class="wr">${[`dinding`,`dinding2`,`lantai`,`kayu`,`aksen`].map(e=>`<i style="background:${r.p[e]}"></i>`).join(``)}</span><b>${r.nama}</b><span class="hg">${s.th===n?`Terpasang`:i?`Pasang`:a?$(`gembok`)+e[r.bintang].nama:r.kunci?Wm(r.kunci):Um(r.harga)}</span></button>`}).join(``)}</div>`),p===`atur`){let e=[];for(let n=1;n<=o.s.lantai;n++)for(let r of`LR`)n+r!==t&&e.push(n+r);m=`<div class="sub">Pindah atau tukar dengan</div>${s.g?`<div class="info">Masih ada tamu di dalam. Tunggu ia pulang.</div>`:``}<div class="petak">${e.map(e=>{let n=o.s.bay[e];return`<button class="kt" style="min-height:0" data-a="pindah:${t},${e}" ${s.g||n?.g?`disabled style="opacity:.45"`:``}><b>Ruang ${Hm(e)}</b><p>${n?n.t===`kamar`?`Kamar level `+n.l:a[n.t].nama:`Kosong`}${n?.g?`, ada tamu`:``}</p></button>`}).join(``)}</div><div class="baris" style="margin-top:12px"><div class="t"><b>Bongkar</b><p>Dijual ${N(o.nilaiBongkar(t))}</p></div><button class="tb tipis kecil" data-a="bongkar:${t}" ${o.bisaBongkar(t)?``:`disabled`}>Bongkar</button></div>`}return{j:`${h}<small>${c?r[g]+`, level`:`Level`} ${s.l} dari ${l}</small>`,tab:u?f:``,i:m}}l_kosong(t){let n=this.g;if(n.s.bay[t])return null;let r=t===`P`,i=Object.entries(a).filter(([e,t])=>!!t.luar===r&&!n.punyaFas(e)&&t.bintang<=n.s.bintang+1);return{j:r?`Halaman samping`:`Ruang ${Hm(t)}<small>Mau diisi apa?</small>`,i:`<div class="petak">${r?``:`<button class="kt" data-a="bangun:${t},kamar"><b>${$(`kasur`)} Kamar tamu</b><p>Tempat tamu menginap. Bisa diupgrade 25 kali.</p><span class="hg">${Um(n.hargaKamar())}</span></button>`}${i.map(([r,i])=>{let a=n.s.bintang<i.bintang;return`<button class="kt ${a?`kunci`:``} ${!a&&n.s.uang<i.harga?`mahal`:``}" data-a="bangun:${t},${r}" ${a?`disabled`:``}><b>${$(qm[r])} ${i.nama}</b><p>${i.ket}</p><span class="hg">${a?$(`gembok`)+e[i.bintang].nama:Um(i.harga)}</span></button>`}).join(``)}</div>`}}l_staf(){let e=this.g;return{j:`Staf<small>Mereka bekerja sendiri saat kamu sibuk atau istirahat</small>`,i:Object.entries(o).map(([t,n])=>{let r=e.s.staf[t];return`<div class="baris"><div class="muka"><img data-pot="s-${t}" alt=""></div><div><b>${n.orang}, ${n.nama}</b><p>${r?`Level `+r+`. `+n.ket(r):n.ket(1)}${r&&r<10?`<br><span style="color:var(--teduh);font-weight:700">Lalu: ${n.ket(r+1)}</span>`:``}</p></div>${r<10?this.tombolHarga(`rekrut:`+t,e.hargaStaf(t),0,``,{k:`kecil`+(r?``:` hijau`)}):`<b>Puncak</b>`}</div>`}).join(``)}}lihatDekor(e){let t=this.T.lokasi(e),n=this.D;n.fokus(n.lebar?t.x:t.x*.92,e===`fasad`?5.5:t.y+.4,{fasad:1,taman:1.5,atap:1.4}[e]||1.8)}l_dekor(){let t=this.g,[n,r]=this.tabs(`dekor`,Object.entries(c).map(([e,t])=>[e,t.nama]));return{j:`Dekor<small>Keindahan ${t.indah()}. Tiap poin menaikkan bayaran 1%</small>`,tab:r,i:`<div class="petak">${Object.entries(c[n].isi).map(([r,i])=>{let a=t.s.pakai[n]===r,o=t.punyaDekor(n,r),s=t.s.bintang<(i.bintang||1);return`<button class="kt ${a?`on`:``} ${s&&!o?`kunci`:``} ${!o&&!i.kunci&&t.s.uang<i.harga?`mahal`:``}" data-a="dekor:${n},${r}">${i.warna?`<span class="wr">${i.warna.map(e=>`<i style="background:${e}"></i>`).join(``)}</span>`:``}${i.n?`<span class="plus" ${i.warna?`style="top:auto;bottom:11px"`:``}>+${i.n}</span>`:``}<b style="padding-right:${i.warna?0:34}px">${i.nama}</b><span class="hg">${a?`Terpasang`:o?`Pakai`:s?$(`gembok`)+e[i.bintang].nama:i.kunci?Wm(i.kunci):Um(i.harga)}</span></button>`}).join(``)}</div>`}}l_album(){let e=this.g,t=e.jmlAlbum(),n=Object.entries(m);return{j:`Buku Tamu<small>${t} dari ${p.length} tamu istimewa sudah menginap</small>`,i:`<button class="tb penuh" data-a="undang">Kirim undangan ${Wm(5)}</button>${n.map(([t,n])=>{let r=p.filter(e=>e.set===t),i=r.filter(t=>e.s.album[t.id]).length;return`<div class="sub">${n.nama} ${i}/${r.length}. Lengkap: ${n.efek}${i===r.length?` (aktif)`:``}</div><div class="alb">${r.map(t=>{let n=e.s.album[t.id];return`<button class="r${t.r} ${n?``:`blm`}" data-a="kartu:${t.id}"><span class="muka"><img data-pot="${t.id}" alt=""></span>${n?Vm(t.nama)+Ym(n.h):e.s.bintang<t.b?`Bintang ${Math.min(5,t.b)}${t.b>5?`+`:``}`:`???`}</button>`}).join(``)}</div>`}).join(``)}`}}l_harian(){let e=this.g,t=e.s.harian,n=e.s.hadiah,r=e.bisaHadiah(),i=r?n.ke%7:(n.ke-1)%7,a=e.misiHarian(),o=p.find(e=>e.id===t.tamu),s=e.s.mingguan,c=v[s.a];return{j:`Harian<small>Hadiah lanjut dari hari terakhirmu, tidak pernah mulai ulang</small>`,i:`<div class="hari7">${_.map((e,t)=>`<div class="${t<i||t===i&&!r?`sdh`:t===i?`kini`:``}">${t+1}${$(t<i||t===i&&!r?`cek`:e.k?`kunci`:`uang`)}${e.k||`uang`}</div>`).join(``)}</div>${r?`<button class="tb penuh" data-a="hadiah">Ambil hadiah hari ini</button>`:``}
      <div class="sub">Tamu istimewa hari ini</div><div class="baris"><div class="muka"><img data-pot="${o.id}" alt=""></div><div><b>${Vm(o.nama)}</b><p>${t.tamuOk?`Sudah menginap hari ini.`:`Ingin ${o.w.map(Gm).join(` dan `)}. Datang hari ini, membawa 2 kunci tambahan.`}</p></div>${t.tamuOk?$(`cek`):``}</div>
      <div class="sub">Tugas hari ini</div>${a.map((e,t)=>`<div class="baris"><div class="t"><b>${e.teks}</b><div class="bar"><i style="width:${e.a/e.n*100}%"></i></div></div>${e.ok?$(`cek`):e.a>=e.n?`<button class="tb kecil hijau" data-a="klaimH:${t}">Ambil</button>`:`<span class="angka">${e.a}/${e.n}</span>`}</div>`).join(``)}<div class="baris"><div class="t"><b>Peti harian</b><p>Selesaikan ketiganya: 3 kunci dan uang besar</p></div>${t.peti?$(`cek`):`<button class="tb kecil" data-a="peti" ${t.m.every(e=>e.ok)?``:`disabled`}>Buka</button>`}</div>
      <div class="sub">Poin minggu ini</div><div class="baris"><div class="t"><b>${s.p} poin${c?` dari ${c[0]}`:``}</b><div class="bar"><i style="width:${c?Math.min(100,s.p/c[0]*100):100}%"></i></div><p style="margin-top:4px">Dari tugas harian, tamu istimewa, dan lentera</p></div>${c?`<button class="tb kecil" data-a="minggu" ${s.p>=c[0]?``:`disabled`}>${Wm(c[1])}</button>`:$(`cek`)}</div>`}}l_bintang(){let n=this.g,r=n.s.bintang,i=t[r+1],a=e[r+1];return{j:`${e[r].nama}<small>Rating ${String(n.rating()).replace(`.`,`,`)} dari 5. Bayaran dikali ${String(e[r].kali).replace(`.`,`,`)}</small>`,i:`${i?`<div class="info">Naik ke <b>${a.nama}</b>: bayaran dikali ${String(a.kali).replace(`.`,`,`)}, ${a.kunci} kunci emas. Membuka ${a.buka}.</div>${i.map(([e,t])=>{let[r,i]=t(n),a=r>=i;return`<div class="baris"><div class="t"><b>${e}</b><div class="bar"><i style="width:${Math.min(100,r/i*100)}%"></i></div></div>${a?`<span style="color:var(--teduh)">${$(`cek`)}</span>`:`<span class="angka">${String(r).replace(`.`,`,`)}/${String(i).replace(`.`,`,`)}</span>`}</div>`}).join(``)}<button class="tb penuh" style="margin-top:8px" data-a="juri" ${n.siapBintang()?``:`disabled`}>Undang juri bintang</button>`:`<div class="info">Langit Emas. Tidak ada hotel yang lebih tinggi dari milikmu.</div>`}
      ${n.bisaCabang()?`<div class="sub">Cabang baru</div><div class="baris"><div class="t"><b>${b[(n.s.cabang+1)%3].nama}</b><p>${b[(n.s.cabang+1)%3].ket} Mulai lagi dari satu kamar, bayaran selamanya naik 75%.</p></div><button class="tb kecil" data-a="cabang">Buka</button></div>`:``}${this.A.voucherHtml()}`}}l_kode(){return this.A.coba?Lm():null}l_hotel(){let e=this.A.H;return{j:`${Vm(e.nama)}<small>${Vm(e.alamat||`Hubungi hotel`)}</small>`,i:this.A.kontakHtml()+this.A.voucherHtml()}}l_panduan(){return{j:`Cara main`,i:Rm.map(([e,t])=>`<div class="sub">${e}</div>${t.map(([e,t,n])=>`<div class="baris"><span class="bik">${$(e)}</span><div class="t"><b>${t}</b><p>${n}</p></div></div>`).join(``)}`).join(``)}}l_menu(){let e=this.A.o,t=this.A.H,n=(t,n)=>`<div class="setel"><span>${n}</span><button class="sak" role="switch" aria-checked="${!!e[t]}" aria-label="${n}" data-a="${t}"></button></div>`;return{j:`Menu`,i:`<button class="tb penuh hijau" style="margin-bottom:10px" data-a="buka:panduan">${$(`buku`)} Cara main</button>${t.nyata?`<button class="tb penuh tipis" style="margin-bottom:10px" data-a="buka:hotel">${$(`koper`)} Hubungi ${Vm(t.nama)}</button>`:``}${n(`sfx`,`Efek suara`)}${n(`mus`,`Musik lobi`)}${n(`hemat`,`Hemat baterai`)}<div class="dua" style="margin:12px 0"><button class="tb tipis" data-a="foto">${$(`foto`)} Mode foto</button><button class="tb tipis" data-a="judul">${$(`matahari`)} Layar awal</button></div>${this.A.bisaPasang?`<button class="tb penuh" data-a="pasang">Pasang di layar utama</button>`:``}
      <div class="sub">Simpanan</div><p style="font-size:13px;color:var(--tinta2);margin-bottom:8px">Hotelmu tersimpan otomatis di perangkat ini. Buat cadangan kalau mau pindah HP.</p><div class="dua"><button class="tb tipis kecil" data-a="ekspor">Unduh cadangan</button><button class="tb tipis kecil" data-a="impor">Pulihkan</button></div>
      <div class="dua" style="margin-top:14px"><button class="tb tipis kecil" data-a="tentang">Tentang game</button><button class="tb tipis kecil" data-a="ulang">Mulai dari awal</button></div><p style="text-align:center;font-size:13px;margin-top:18px;line-height:2">Dibuat oleh Amajing Labs<br><a href="https://forms.gle/fZAtNMCwKqhQhgpKA" target="_blank" rel="noopener">💬 Kirim masukan</a> · <a href="https://saweria.co/amajinglabs" target="_blank" rel="noopener">☕ Traktir kopi</a></p>`}}dialog(e){this.dlg.push({bisaTutup:!0,...e}),this.dlg.length===1&&this.tampilDlg()}tampilDlg(){zm(`#tirai`)?.remove();let e=this.dlg[0];if(!e)return;let t=Bm(`div`,{id:`tirai`},`<div class="dlg ${e.kelas||``}" role="dialog" aria-modal="true">${e.atas||``}<h2>${e.judul}</h2>${e.isi||``}<div class="tbs">${(e.tombol||[{t:`Lanjut`}]).map((e,t)=>`<button class="tb penuh ${e.k||``}" data-i="${t}">${e.t}</button>`).join(``)}</div></div>`);t.addEventListener(`click`,t=>{t.stopPropagation();let n=t.target.closest(`[data-i]`);if(!n)return;let r=(e.tombol||[{}])[+n.dataset.i];if(xm(`ketuk`),r.tetap)return r.f?.(n);this.tutupDlg(),r.f?.()}),this.akar.append(t),im(t,e=>this.lookDari(e)),zm(`[data-i]`,t)?.focus({preventScroll:!0}),e.buka?.(t)}tutupDlg(){this.dlg.shift(),zm(`#tirai`)?.remove(),this.dlg.length&&this.tampilDlg()}kartuTamu(t,n){let r=p.find(e=>e.id===t),i=this.g.s.album[t],a=[``,`Biasa`,`Langka`,`Epik`,`Legenda`][r.r];if(!i)return this.dialog({judul:`???`,atas:`<div class="foto alb"><span class="blm" style="display:block"><img src="${rm(r.l)}" alt=""></span></div>`,isi:`<p>${this.g.s.bintang<r.b?`Baru mau datang saat hotelmu ${e[r.b].nama}.`:`Belum pernah menginap. Kabarnya ia mencari ${r.w.map(Gm).join(` dan `)}.`}</p>`});this.dialog({kelas:n?`gelap`:``,atas:`<div class="foto"><img src="${rm(r.l)}" alt=""></div>`,judul:Vm(r.nama),isi:`<p>${Vm(r.job)}. ${a}. ${n?`Kartu baru, +${n} kunci emas.`:`Menginap ${i.n} kali.`}</p><p style="${n?`color:#fff6e6`:`color:var(--tinta)`};font-weight:600">${Vm(r.c)}</p>`,tombol:[{t:n?`Simpan di Buku Tamu`:`Tutup`}]})}tanyaCabang(){let e=b[(this.g.s.cabang+1)%3];this.dialog({kelas:`gelap`,judul:`Buka cabang di ${e.nama}?`,isi:`<p>${e.ket}</p><p>Gedung, kamar, dan uang mulai dari awal. Buku Tamu, tema, dekorasi, dan kunci emas ikut pindah. Bayaran naik 75% selamanya.</p>`,tombol:[{t:`Buka cabang`,f:()=>{this.tutup(),this.A.cabang()}},{t:`Nanti saja`,k:`tipis`}]})}tentang(){let e=this.A.H;this.dialog({judul:Vm(e.nama),isi:`<p>${e.contoh?`Contoh buatan Amajing Labs untuk ditawarkan ke pemilik hotel. Belum menjadi game resmi hotel mana pun. Voucher dan tombolnya hanya contoh.`:e.nyata?`Game simulasi untuk ${Vm(e.nama)}. Tamu, harga, dan ceritanya fiksi.`:`Hotel, tokoh, dan ceritanya fiksi. Game ini bukan game resmi hotel mana pun dan tidak menerima pemesanan kamar.`}</p><p>Tidak ada pembelian dengan uang asli. Data permainan hanya disimpan di perangkatmu.</p><p>Versi ${this.A.versi}</p>`,tombol:[{t:`Tutup`}]})}roti(e){let t=zm(`#roti`);t.textContent=e,t.classList.add(`ada`),clearTimeout(this.tR),this.tR=setTimeout(()=>t.classList.remove(`ada`),2600)}spanduk(e,t,n=2.6){let r=zm(`#spanduk`);zm(`b`,r).textContent=e,zm(`span`,r).textContent=t,r.classList.add(`ada`),clearTimeout(this.tS),this.tS=setTimeout(()=>r.classList.remove(`ada`),n*1e3)}apung(e,t,n=``){if(this.nApung>14||!this.A.main)return;let r=this.D.proyeksi(e);if(r.x<-20||r.y<0||r.x>this.D.lw+20||r.y>this.D.lh)return;let i=Bm(`div`,{class:`apung `+n},`<i>${t}</i>`),a=performance.now();this.yA=a-(this.tA||0)<260?(this.yA+24)%96:0,this.tA=a,i.style.transform=`translate(${r.x}px,${r.y+this.yA}px)`,this.gl.append(i),this.nApung=(this.nApung||0)+1,setTimeout(()=>{i.remove(),this.nApung--},1250)}koin(e,t=5,n=`uang`){if(!this.A.main||document.hidden)return;let r=this.D.proyeksi(e),i=zm(n===`uang`?`#uang`:`#kunci`).getBoundingClientRect();t=Math.min(t,12-(this.nKoin||0));for(let e=0;e<t;e++){let t=Bm(`div`,{class:`koin`},$(n));this.gl.append(t),this.nKoin=(this.nKoin||0)+1;let a=r.x-12,o=r.y-12,s=Math.random()*6.3,c=24+Math.random()*30,l=t.animate([{transform:`translate(${a}px,${o}px) scale(.4)`},{transform:`translate(${a+Math.cos(s)*c}px,${o+Math.sin(s)*c}px) scale(1.1)`,offset:.3,easing:`cubic-bezier(.5,0,.9,.5)`},{transform:`translate(${i.left+8}px,${i.top+8}px) scale(.8)`}],{duration:640+e*45,easing:`ease-out`});l.onfinish=l.oncancel=()=>{t.remove(),this.nKoin--,e||this.denyut(n)}}}denyut(e){let t=zm(e===`uang`?`#uang`:`#kunci`);t.classList.remove(`denyut`),t.offsetWidth,t.classList.add(`denyut`)}kombo(e){let t=zm(`#kombo`);zm(`b`,t).textContent=`×`+e,t.classList.add(`ada`),t.classList.remove(`pop`),t.offsetWidth,t.classList.add(`pop`)}daftar(){let t=this.g,n=t.s,r=(e,t,n)=>new W(e,t,n),i=[],o=t.misi(),s=o&&!t.misiSiap()&&!this.buka_?o.ke:``,c=this.buka_,u=this.D.lebar,d=!0,f=e=>e&&d?(d=!1,` tunjuk`):``;if(c?.n===`masuk`){let e=t.tamu.find(e=>e.id===c.arg);if(e)for(let n of t.kamarSiap()){let a=t.cocok(e,n),o=sp(n);i.push({k:`r`+n,c:`label `+(e.w.length?a===1?`cocok2`:`cocok0`:`mampu`),h:`${$(`hati`)}${Hm(n)}`,a:`masuk:${e.id},${n}`,v:r(o.x,o.y+1.7,2.4),l:`Beri kamar ${Hm(n)}`})}return i}if(c&&(c.n===`dekor`||c.n===`kosong`))return i;let p=t.tamu.filter(e=>e.f===`antre`);p.forEach((e,t)=>{if(t&&!e.al)return;let n=this.T.org.get(e.id);if(!n)return;let a=e.w[0],o=1-e.tunggu/e.sabar;i.push({k:`t`+e.id,c:`tamu`+(e.al?` istimewa`:``)+(o<.25?` genting`:``)+f(s===`antre`),h:`<span>${$(a?Km(a):`kasur`)}</span>${e.al?`<i class="lv">${$(`bintang`)}</i>`:p.length>1&&!t?`<i class="lv" style="background:#e8473a;font:800 12px var(--isi)">${p.length}</i>`:``}`,a:`tamu:`+e.id,v:r(n.position.x,n.position.y+2.15,n.position.z),p:o,w:o<.3?`#e8473a`:e.al?`#ffb52e`:`#3f9186`,l:`Terima ${e.nama}`})});for(let[e,a]of Object.entries(n.bay)){if(a.t!==`kamar`){if(e!==`P`&&n.uang>=t.hargaNaik(e)&&a.l<t.maksLv(e)){let t=sp(e);i.push(this.up(e,t,``))}continue}let o=sp(e),c=a.g&&t.tamu.find(e=>e.id===a.g),u=e.endsWith(`L`)?-1:1;if(c?.req){let t=1-c.req.t/c.req.d;i.push({k:`m`+e,c:(t<.3?`genting`:``)+f(s===`minta`),h:`<span>${$(c.req.j)}</span>`,a:`bay:`+e,v:r(o.x+u*.1,o.y+1.9,2.2),p:t,w:t<.3?`#e8473a`:`#f5ab2e`,l:l[c.req.j]})}else a.kotor?i.push({k:`k`+e,c:f(s===`kotor`).trim(),h:`<span>${$(`sapu`)}</span>`,a:`bay:`+e,v:r(o.x,o.y+1.4,2.2),p:n.staf.bersih?a.bt||0:1,w:`#5fae9a`,l:`Bersihkan kamar ${Hm(e)}`}):n.uang>=t.hargaNaik(e)&&a.l<t.maksLv(e)&&i.push(this.up(e,o,f(s===`kamar`)))}let m=t.hargaKamar();if(t.bayKosong().slice(0,4).forEach((e,t)=>{let a=sp(e);i.push({k:`e`+e,c:`label `+(n.uang>=m?`mampu`:`redup`)+f(s===`kosong`&&n.uang>=m),h:`${$(`tambah`)}<span class="angka">${N(m,!0)}</span>`,a:`bay:`+e,v:r(a.x,a.y+1.5,2.2),l:`Bangun ruang ${Hm(e)}`})}),n.lantai<12&&n.misi>=3&&!c){let a=n.lantai<e[n.bintang].lantai,o=t.hargaLantai(),c=op(n.lantai)+Lf;i.push({k:`lantai`,c:`label `+(a&&n.uang>=o?`mampu`:`redup`)+f(s===`lantai`),h:a?`${$(`naik`)}Lantai ${n.lantai+1}<span class="angka">${N(o,!0)}</span>`:`${$(`gembok`)}Lantai ${n.lantai+1} di ${e[n.bintang+1].nama}`,a:`lantai`,v:r(u?-4.4:-3.6,c+.5,3.2),l:`Bangun lantai baru`})}return!n.bay.P&&n.bintang>=2&&i.push({k:`P`,c:`label `+(n.uang>=a.kolam.harga?`mampu`:`redup`)+f(s===`kolam`),h:`${$(`kolam`)}Kolam <span class="angka">${N(a.kolam.harga,!0)}</span>`,a:`bay:P`,v:r(11.6,1.2,2),l:`Bangun kolam renang`}),i}up(e,t,n){return{k:`u`+e,c:`up`+n,h:$(`naik`),a:`bay:`+e,v:new W(t.x+(e.endsWith(`L`)?-1:1)*1.8,t.y+.5,2.5),l:`Upgrade ruang ${Hm(e)}`}}gelembung(){let e=this.daftar(),t=new Set;this.D.kam.updateMatrixWorld();for(let n of e){t.add(n.k);let e=this.pool.get(n.k);if(e||(e={b:Bm(`button`,{})},this.pool.set(n.k,e),this.gl.append(e.b)),e.c!==n.c&&(e.b.className=`gl `+(e.c=n.c)),e.h!==n.h&&(e.b.innerHTML=e.h=n.h),e.a!==n.a&&(e.b.dataset.a=e.a=n.a,e.b.setAttribute(`aria-label`,n.l)),n.p!==void 0){let t=Math.round(Math.max(0,n.p)*50)*2+`%`;e.p!==t&&e.b.style.setProperty(`--p`,e.p=t),e.w!==n.w&&e.b.style.setProperty(`--w`,e.w=n.w)}e.v=n.v}for(let[e,n]of this.pool)t.has(e)||(n.b.remove(),this.pool.delete(e))}letak(){let e=this.D;for(let t of this.pool.values()){let n=e.proyeksi(t.v),r=Math.round(n.x*2)/2,i=Math.round(n.y*2)/2;if(r!==t.x||i!==t.y){t.x=r,t.y=i;let n=r<-70||i<-20||r>e.lw+70||i>e.lh+60;n!==t.luar&&(t.b.style.display=(t.luar=n)?`none`:``),n||(t.b.style.transform=`translate(${r}px,${i}px)`)}}}hud(){let e=this.g,t=e.s,n=(e,t)=>{let n=typeof e==`string`?zm(e):e;n._h!==t&&(n.innerHTML=n._h=t)};n(`#uang .angka`,N(this.tampilUang,!0)),n(`#kunci .angka`,String(t.kunci)),n(`#bint`,`<small>${String(e.rating()).replace(`.`,`,`)}</small>${t.bintang>5?$(`matahari`):$(`bintang`)}<span class="angka">${t.bintang>5?`Emas`:t.bintang}</span>`),zm(`#bint`).classList.toggle(`siap`,e.siapBintang());let r=e.misi(),i=zm(`#misi`);if(r){let[t,a]=r.c(e),o=t>=a;i.style.display=``,i.classList.toggle(`siap`,o),n(i,`<span class="lc" style="--p:${Math.min(100,t/a*100)}%"><span>${o?$(`hadiah`):`${Math.min(t,a)}/${a}`}</span></span><span><b>${r.t}</b><p>${o?`Ambil ${N(r.r*e.kaliCabang())}${r.k?` + ${r.k} kunci`:``}`:r.d}</p></span>`)}else i.style.display=`none`;let a=zm(`#jam`),s=e.jamEmas();n(`#jam span`,$(`matahari`)),a.classList.toggle(`emas`,s);let c=(95-t.t+190)%190;a.style.setProperty(`--p`,s?`100%`:Math.round((1-c/190)*100)+`%`),document.body.classList.toggle(`emas`,s&&this.A.main);let l=+!!e.bisaHadiah()+e.misiHarian().filter(e=>!e.ok&&e.a>=e.n).length,u=zm(`#hadiahB`);u.style.display=l&&t.misi>=3?``:`none`,n(`#hadiahB .tk`,String(l)),this.tanda(`harian`,l),this.tanda(`staf`,Object.keys(o).filter(n=>!t.staf[n]&&t.uang>=e.hargaStaf(n)).length),zm(`#lift`).style.display=t.lantai>2?``:`none`,n(`#lantaiKini`,String(Math.max(0,Math.min(t.lantai,Math.round((this.D.mau.ty-4.2-1.65)/3.3)+1))||`L`));let d=r&&!e.misiSiap()&&!this.buka_?r.ke:``;for(let n of[`staf`,`dekor`,`album`])zm(`#n-`+n).classList.toggle(`tunjuk`,d===n&&!(n===`staf`&&!Object.keys(o).some(n=>t.uang>=e.hargaStaf(n))));e.combo<2&&zm(`#kombo`).classList.remove(`ada`)}tanda(e,t){let n=zm(`#n-`+e),r=zm(`.tk`,n);if(!t)return r?.remove();r||n.append(r=Bm(`i`,{class:`tk`})),r.textContent!==String(t)&&(r.textContent=t)}tick(e){let t=this.g.s.uang-this.tampilUang;this.tampilUang=Math.abs(t)<2?this.g.s.uang:this.tampilUang+t*Math.min(1,e*9),this.t+=e,am(),this.A.main&&(this.tH=(this.tH||0)-e,this.tH<=0&&(this.tH=.12,this.hud(),this.gelembung()),this.tL=(this.tL||0)-e,this.tL<=0&&(this.tL=.4,this.segar()),this.letak())}},Zm=e=>document.querySelector(e),Qm=(e,t,n)=>new W(e,t,n),$m=new URLSearchParams(location.search),eh=`1.0.0`;function th(e=new Date){let t=(e.getMonth()+1)*100+e.getDate(),n=e.getFullYear(),r=(e,n)=>t>=e&&t<=n;if(t>=1220||t<=103)return`natal`;if(r(810,820))return`merdeka`;let i={2027:[130,207],2028:[119,127],2029:[206,214]}[n],a={2027:[305,320],2028:[223,309],2029:[211,226]}[n];return i&&r(...i)?`imlek`:a&&r(...a)?`lebaran`:null}var nh=e=>/^https?:\/\//i.test(e||``)?e:``,rh=class{constructor(){this.versi=eh,this.main=!1,this.H={nama:`Sky Golden Condotel`,tagline:`Bangun hotel dari satu kamar sampai menyentuh langit emas.`,voucher:{}},this.o={sfx:!0,mus:!0,hemat:!1},this.tSimpan=0,this.fest=th()}async siap(){let e=($m.get(`hotel`)||``).replace(/[^a-z0-9-]/gi,``);try{let t=await fetch(e?`./mitra/${e}.json`:`./hotel.json`);t.ok&&Object.assign(this.H,await t.json())}catch{}if(this.coba=$m.has(`coba`),this.kunciS=`golden-sky-hotel`+(e?`-`+e:``)+(this.coba?`-coba`:``),document.title=this.H.nama,this.H.warna)for(let[e,t]of Object.entries(this.H.warna))/^#[0-9a-f]{3,8}$/i.test(t)&&document.documentElement.style.setProperty(`--`+e,t);try{Object.assign(this.o,JSON.parse(localStorage.getItem(this.kunciS+`-atur`)||`{}`))}catch{}gm(this.o),await Promise.race([Promise.all([document.fonts.load(`60px Limelight`,this.H.nama),document.fonts.load(`700 16px "Plus Jakarta Sans Variable"`)]),new Promise(e=>setTimeout(e,2500))]);let t=null;try{t=ee(localStorage.getItem(this.kunciS)||``)}catch{}$m.get(`coba`)===`akhir`?t=jm(t?.cabang):this.coba&&!t&&(t=A(),t.intro=!0),this.g=new j(t||A()),this.D=new zp(Zm(`#dunia`)),this.o.hemat&&(this.D.mutu=2,this.D.ukur()),this.D.setLingkungan(this.g.tempat().id,this.fest),this.ui=new Xm(this),this.kendali(),this.keJudul(!0),this.pwa(),requestAnimationFrame(e=>{this.akhirT=e,this.bingkai(e)}),setTimeout(()=>{let e=Zm(`#muat`);e.style.opacity=0,setTimeout(()=>e.remove(),700)},350)}mimpi(){let e=A();e.lantai=7,e.bintang=5,e.intro=!0,e.staf={resep:8,bersih:8,layan:8,pasar:4,manajer:1},e.pakai={fasad:`abu`,papan:`batu`,taman:`bunga`,lantai:`marmer`,gantung:`kristal`,pusat:`pohon`,atap:`genteng`},e.stat.masuk=40,e.kejadianT=1e9;let t=[`condo`,`tropis`,`condo`,`laut`,`batik`,`zen`,`condo`,`bunga`],n={"2R":`kafe`,"3L":`resto`,"4R":`spa`,"5L":`gym`,"6R":`bioskop`,"7L":`anak`},r=0;e.bay={P:{t:`kolam`,l:6}};for(let i=1;i<=7;i++)for(let a of`LR`){let o=i+a;e.bay[o]=n[o]?{t:n[o],l:7}:{t:`kamar`,l:12+r*5%14,th:t[r++%8]}}e.bay[`2L`]={t:`kamar`,l:15,th:`condo`};let i=new j(e);for(let e=0;e<45;e+=.25)i.tick(.25);return i.ev=[],i}ganti(e){this.T?.hapus(),this.gT=e,this.T=new Jp(this.D,e,this.H.nama),this.T.fest=this.fest,this.T.semua(!0)}keJudul(t){this.main=!1,document.body.classList.add(`sembunyi`),document.body.classList.remove(`emas`);let n=this.D,r=!this.g.s.intro;this.bersih=r,t||this.simpan(),this.ganti(r?this.mimpi():this.g),this.T.tutupFasad(),n.sinema=null,n.zoom=1,this.jam=107;let i=this.gT.s.lantai,a=op(i)+Lf,o=0,s=.31,c=.78;this.ukurJ=0,n.lenteraHias(!1),n.lenteraHias(!0,a),n.L=null,n.cepat=!0,n.setWaktu(107);let l=n.lebar?[-13,.74]:[3,.8];n.matahariPos=Qm(l[0],Math.max(15,(op(i)+Lf)*l[1]),-62),n.sinema=e=>{o+=e;let t=n.cam,r=n.lebar,l=Math.tan(n.kam.fov*Math.PI/360),u=a+6,d=r?u/2/l/.86:Math.max(u/2/l/.53,8.75/l/n.kam.aspect);if(t.az=(r?.36:.4)+Math.sin(o*.11)*.24,t.el=(i>4?-.02:.05)+Math.sin(o*.17)*.03,!r&&this.ukurJ!==n.lh+n.lw){let e=document.querySelector(`#judul .tg`)?.getBoundingClientRect(),t=document.querySelector(`#judul .bw`)?.getBoundingClientRect();e&&t&&(this.ukurJ=n.lh+n.lw,s=e.bottom/n.lh,c=t.top/n.lh)}let f=Math.max(.34,c-s);t.d=(r?Math.max(30,d):Math.max((a+5.5)/2/l/f/.97,9.5/l/n.kam.aspect,30))*(1+.1*Math.exp(-o*.7)),t.ty=r?a*.5+2.1:(a+4.6)/2+((s+c)/2-.5)*2*l*t.d,t.tx=r?-t.d*.15+1.5:1.2},Zm(`#judul`)?.remove();let u=document.createElement(`div`);u.id=`judul`;let d=this.H.nama.match(/^(.+?)\s+(hotel|condotel)\s*$/i);u.innerHTML=`<h1>${Vm(d?d[1]:this.H.nama).replace(/ /g,`<br>`)}${d?`<small>${d[2].toUpperCase()}</small>`:``}</h1><p class="tg">${Vm(this.H.tagline)}</p><div class="bw"><button class="tb mulai">${r?`Mulai`:`Lanjutkan`}</button><button class="tb tipis kecil keliling">${$(`foto`)} Keliling hotel</button>${r?``:`<span class="kc">${e[this.g.s.bintang].nama}, ${this.g.s.lantai} lantai, ${this.g.jmlAlbum()} tamu istimewa</span>`}${this.coba?`<span class="kc">Mode coba. Tombol Kode ada di kanan atas setelah masuk.</span>`:``}${this.H.nyata&&this.tautan().length?`<div class="dua tau">${this.tautan().slice(0,3).map(e=>`<a class="tb tipis kecil" href="${Vm(e.u)}" target="_blank" rel="noopener">${$(e.i)} ${Vm(e.t)}</a>`).join(``)}</div>`:``}<span class="kc">${this.H.contoh?`Contoh untuk pemilik hotel, dibuat`:`Dibuat`} oleh Amajing Labs · <a href="https://forms.gle/fZAtNMCwKqhQhgpKA" target="_blank" rel="noopener">💬 Kirim masukan</a> · <a href="https://saweria.co/amajinglabs" target="_blank" rel="noopener">☕ Traktir kopi</a></span></div>`,Zm(`#ui`).append(u);let f=u.querySelector(`.mulai`);f.onclick=()=>{mm(),xm(`lonceng`),f.onclick=null,n.cepat=!1,u.classList.add(`pergi`),setTimeout(()=>u.remove(),800),r?this.cerita():this.lanjut()},u.querySelector(`.keliling`).onclick=()=>{mm(),xm(`lonceng`),u.classList.add(`pergi`),setTimeout(()=>u.remove(),800),this.keliling()}}keliling(){let e=this.D,t=Math.tan(e.kam.fov*Math.PI/360),n=op(7)+Lf,r=sp(`2L`);this.mimpi_??=this.mimpi();let i=[[`gedung`,`Gedung di sudut jalan`,`Menara runcing yang miring di pojok gedung. Dari jalan, ini yang pertama kelihatan.`,2,n*.5+1,0,.5,.02,107,1],[`papan`,`Papan nama di pagar hijau`,`Tanaman rambat, trotoar hitam-putih, pos jaga, dan palang yang selalu terangkat untuk tamu.`,-10,2.1,12,.12,.08,60,1],[`pintu`,`Sepasang singa putih`,`Mereka menjaga pintu kaca berbingkai marmer cokelat.`,.2,2,10.4,-.2,.06,60,1],[`lobi`,`Lobi bunga sakura`,`Meja resepsionis berbilah kayu, sofa gelap, dan lukisan kuda di dinding.`,0,2.2,12.6,0,.07,60,0],[`kamar`,`Kamar condotel`,`Sofa jingga, ubin putih, rak kecil dengan anggrek. Rasanya seperti punya apartemen sendiri.`,r.x,r.y+1.6,6.4,0,.07,60,0],[`kolam`,`Kolam di halaman samping`,`Kolam biru, kolam bundar untuk anak, dan lukisan sawah di temboknya.`,12.4,1.9,10.6,.12,.3,60,0],[`malam`,`Saat malam`,`Lampu kamar menyala satu per satu. Sekarang giliranmu membangunnya, mulai dari satu kamar.`,2,n*.5+1,0,.42,.02,150,0]];this.gT=null,this.ganti(this.mimpi_),this.T.tutupFasad(),e.lenteraHias(!1),e.lautAwan(!1),e.diAwan(!1),e.cepat=!0;let a=document.createElement(`div`);a.id=`tur`;let o=-1,s=0,c,l;Zm(`#ui`).append(a);let u=r=>{let[,,,i,a,o,s,c]=r,l=e.kam.aspect<1,u=l?0:Math.min(.44,400/e.lw),d=o?Math.max(o/2/t/e.kam.aspect/(1-u),l?0:o*.5/2/t*1.1):Math.max((n+9)/2/t/(l?.72:.86),9.5/t/e.kam.aspect);return{tx:i-(o?u*d*t*e.kam.aspect:0),ty:a-(l?d*t*.24:d*t*.1),d,az:s,el:c}},d=t=>{o=t;let r=i[o],d=this.H.tur?.[r[0]],f=d?.[0]||r[1],p=d?.[1]||r[2];c={...e.cam},l=u(r),s=0,this.jam=r[8],e.matahariPos=o?null:Qm(e.lebar?-13:3,n*.78,-62),!r[9]&&this.T.panel?this.T.bukaFasad():r[9]&&!this.T.panel&&this.T.tutupFasad();let m=o===i.length-1;a.innerHTML=`<small>${o+1} dari ${i.length}</small><b>${Vm(f)}</b><p>${Vm(p)}</p><div class="dua"><button class="tb tipis kecil" data-t="${o?-1:0}">${o?`Sebelumnya`:`Tutup`}</button><button class="tb kecil" data-t="${+!m}">${m?`Selesai`:`Berikutnya`}</button></div>${o&&!m?`<button class="x" data-t="0" aria-label="Tutup">`+$(`tutup`)+`</button>`:``}`};a.onclick=t=>{let n=t.target.closest(`[data-t]`);if(!n)return;xm(`ketuk`);let r=+n.dataset.t;if(r)return d(o+r);a.remove(),e.cepat=!1,this.keJudul(!0)},e.sinema=t=>{s+=t;let n=tf.io(Qd(s/1.7));for(let t in l)e.cam[t]=$d(c[t],l[t]+(t===`az`?Math.sin(s*.22)*.07:0),n);s>1.6&&(e.cepat=!1)},d(0)}lanjut(){let e=this.D;e.matahariPos=null;let t={...e.cam},n={az:0,el:.1,d:e.dPas,tx:0,ty:Math.min(e.batas.y1,e.lebar?5.4:7)},r=0;e.mau={...e.mau,...n},this.T.bukaFasad(),e.sinema=i=>{r+=i;let a=tf.io(Qd(r/1.9));for(let r in n)e.cam[r]=$d(t[r],n[r],a);r>=1.9&&(e.sinema=null,this.mulaiMain())}}cerita(){let e=this.D,t=Zm(`#ui`),n={...e.cam},r=document.createElement(`div`),i=document.createElement(`button`),a=document.createElement(`div`);r.id=`cerita`,i.id=`lewati`,i.textContent=`Lewati`,a.id=`kabut`,t.append(a,r,i);let o=0,s=!1,c=!1,l=-1,u=op(this.gT.s.lantai),d=[[.3,`Oma Ratna pernah bermimpi tentang sebuah hotel.`],[3.4,`Tingginya menembus awan, dan setiap sore langitnya jadi emas.`],[6.9,`Lalu ia bangun. Hotelnya baru punya satu kamar.`]];requestAnimationFrame(()=>a.classList.add(`ada`)),setTimeout(()=>{s||(e.lautAwan(!0),e.diAwan(!0),this.T.bukaFasad(),e.matahariPos=null,c=!0,a.classList.remove(`ada`))},950);let f=()=>{s||(s=!0,i.remove(),r.classList.remove(`ada`),a.classList.add(`ada`),setTimeout(()=>{e.matahariPos=null,e.laut?.removeFromParent(),e.laut=null,e.lenteraHias(!1),e.diAwan(!1),this.g.s.t=60,this.ganti(this.g),this.jam=60,e.cepat=!0,e.tick(.016,60),e.sinema=null;let t={az:0,el:.1,d:e.dPas,tx:0,ty:e.lebar?5:6};e.mau={...e.mau,...t},e.cam={...e.cam,...t,d:e.dPas*1.9,ty:11,az:-.4};let n=0,i={...e.cam};e.sinema=r=>{n+=r;let a=tf.io(Qd(n/2.2));for(let n in t)e.cam[n]=$d(i[n],t[n],a);n>=2.2&&(e.sinema=null,this.surat())},a.classList.remove(`ada`),setTimeout(()=>{a.remove(),r.remove(),e.cepat=!1},1e3)},950))};i.onclick=f,e.sinema=t=>{if(!c)return;o+=t;let i=e.cam,a=ef(Qd(o/3.4)),p=ef(Qd((o-3.2)/4));i.az=$d($d(n.az,.28,a),-.12,p),i.el=$d($d(n.el,.02,a),-.05,p),i.d=$d($d(n.d,e.lebar?21:32,a),e.lebar?27:44,p),i.tx=$d($d(n.tx,0,a),0,p),i.ty=$d($d(n.ty,5,a),u,p);let m=d.findLastIndex(e=>o>e[0]);m!==l&&(l=m,r.classList.remove(`ada`),setTimeout(()=>{s||(r.textContent=d[m][1],r.classList.add(`ada`))},280)),o>9.8&&f()}}surat(){this.ui.dialog({bisaTutup:!1,judul:`Surat dari Oma`,isi:`<p class="surat">Nak, kunci hotel ini sekarang milikmu.<br><br>Kamarnya baru satu dan kasurnya tipis, tapi langit sorenya paling bagus di kota. Rawat tamunya dengan baik, sisanya akan menyusul.<br><br>Oma Ratna</p>`,tombol:[{t:`Buka hotelnya`,f:()=>{this.g.s.intro=!0,this.g.s.t=28,this.mulaiMain()}}]})}mulaiMain(){let e=this.g,t=this.D;this.gT!==e&&this.ganti(e),t.cepat=!1,t.matahariPos=null,t.lenteraHias(!1),t.diAwan(!1),this.main=!0,document.body.classList.remove(`sembunyi`),this.ui.tampilUang=e.s.uang,this.ui.hud(),e.cekHari(),e.s.akhir&&this.pulang((Date.now()-e.s.akhir)/1e3),e.bisaHadiah()&&e.s.misi>=4&&this.ui.dialog({judul:`Hadiah harian`,isi:`<p>Hari baru di hotelmu. Ada hadiah menunggu di meja depan.</p>`,tombol:[{t:`Ambil`,f:()=>{e.ambilHadiah(),this.ui.buka(`harian`)}}]}),this.simpan()}pulang(e){let t=this.g,n=t.pulang(e);if(!n||n.u<1||t.s.stat.masuk<3)return;let r=Math.floor(n.d/3600),i=Math.round(n.d%3600/60);this.ui.dialog({bisaTutup:!1,kelas:`gelap`,judul:`Selamat datang kembali`,isi:`<p>Selama ${r?r+` jam `:``}${i?i+` menit`:``} kamu pergi, hotel tetap berjalan.</p><div class="hg2"><span>${$(`uang`)}${N(n.u)}</span></div>${n.penuh?`<p>${t.s.staf.manajer?`Naikkan level Manajer Malam`:`Pekerjakan Manajer Malam`} supaya hotel berjalan lebih lama.</p>`:``}`,tombol:[{t:`Terima`,f:()=>{t.terima(n.u,!0),this.ui.koin(Qm(0,ih(this),3),10),xm(`koin`,6)}}]})}cabang(){let e=document.createElement(`div`);e.id=`kabut`,Zm(`#ui`).append(e),requestAnimationFrame(()=>e.classList.add(`ada`)),setTimeout(()=>{this.g.bukaCabang(),this.D.setLingkungan(this.g.tempat().id,this.fest),this.ganti(this.g),this.D.fokus(0,6,1),this.simpan(),e.classList.remove(`ada`),setTimeout(()=>e.remove(),900),this.ui.spanduk(this.g.tempat().nama,`Cabang baru, langit yang sama`)},950)}waHref(e){let t=String(this.H.wa||``).replace(/\D/g,``);return t||this.H.contoh?`https://wa.me/${t}?text=${encodeURIComponent((this.coba?`[Mode coba] `:``)+e)}`:``}tautan(){let e=this.H,t=[[e.teksPesan||`Pesan kamar`,nh(e.web),`kasur`,`Halaman pemesanan`],[`WhatsApp`,this.waHref(`Halo ${e.nama}, saya tahu hotel ini dari game. Saya mau tanya kamar.`),`pesan`,`Pesan langsung ke resepsionis`],[`Lokasi`,nh(e.maps),`tempat`,`Buka di Google Maps`]].map(([e,t,n,r])=>({t:e,u:t,i:n,k:r}));for(let n of Array.isArray(e.tautan)?e.tautan:[])t.push({t:n.teks,u:nh(n.url),i:`tautan`,k:n.ket||``});return t.filter(e=>e.t&&e.u)}kontakHtml(){return`${this.H.contoh?`<div class="info">Ini contoh untuk pemilik hotel. Tiap tombol bisa diarahkan ke nomor, peta, atau halaman yang hotel inginkan.</div>`:``}${this.tautan().map(e=>`<div class="baris"><span class="bik">${$(e.i)}</span><div class="t"><b>${Vm(e.t)}</b>${e.k?`<p>${Vm(e.k)}</p>`:``}</div><a class="tb kecil hijau" href="${Vm(e.u)}" target="_blank" rel="noopener" aria-label="Buka ${Vm(e.t)}">Buka</a></div>`).join(``)}`}voucherHtml(){let t=Object.entries(this.H.voucher||{});return!this.H.nyata||!t.length?``:`<div class="sub">Hadiah dari ${Vm(this.H.nama)}</div>${t.map(([t,n])=>{let r=Math.max(this.g.s.puncak||1,this.g.s.bintang)>=+t,i=this.waHref(`Halo ${this.H.nama}, saya mencapai ${e[t].nama} di game dan mau klaim: ${n}`);return`<div class="baris"><div class="t"><b>${Vm(n)}</b><p>${r?`Terbuka. Syarat dan masa berlaku dari hotel.`:`Terbuka di ${e[t].nama}`}</p></div>${r&&i?`<a class="tb kecil hijau" href="${i}" target="_blank" rel="noopener">Klaim</a>`:$(r?`cek`:`gembok`)}</div>`}).join(``)}`}opsi(e){this.o[e]=!this.o[e];try{localStorage.setItem(this.kunciS+`-atur`,JSON.stringify(this.o))}catch{}gm(this.o),e===`hemat`&&(this.D.mutu=this.o.hemat?2:1,this.D.ukur())}simpan(){if(!this.g.s.intro||this.berhentiSimpan)return;try{localStorage.setItem(this.kunciS,this.g.simpan())}catch{}let e=Math.max(this.g.s.skorLama||0,this.g.nilaiHotel());if(!this.coba&&e>(this.skorKirim||0)*1.02){this.skorKirim=e;try{window.amajing?.skor(e,N(e))}catch{}}}ekspor(){let e=document.createElement(`a`);e.href=URL.createObjectURL(new Blob([this.g.simpan()],{type:`application/json`})),e.download=`sky-golden-condotel.json`,e.click(),setTimeout(()=>URL.revokeObjectURL(e.href),4e3)}impor(){let t=document.createElement(`input`);t.type=`file`,t.accept=`.json,application/json`,t.onchange=async()=>{let n=t.files[0]&&ee(await t.files[0].text());if(!n)return this.ui.roti(`Berkas ini bukan cadangan Sky Golden Condotel`);this.ui.dialog({judul:`Pulihkan hotel ini?`,isi:`<p>${e[n.bintang]?.nama}, ${n.lantai} lantai. Hotel yang sekarang akan diganti.</p>`,tombol:[{t:`Pulihkan`,f:()=>{try{localStorage.setItem(this.kunciS,JSON.stringify(n))}catch{return this.ui.roti(`Penyimpanan di perangkat ini tertutup`)}this.berhentiSimpan=!0,location.reload()}},{t:`Batal`,k:`tipis`}]})},t.click()}mulaiUlang(){this.ui.dialog({judul:`Mulai dari awal?`,isi:`<p>Hotel, uang, staf, dan Buku Tamu di perangkat ini akan dihapus. Tidak bisa dibatalkan.</p>`,tombol:[{t:`Jangan, kembali`},{t:`Hapus dan mulai ulang`,k:`tipis`,f:()=>{this.berhentiSimpan=!0,localStorage.removeItem(this.kunciS),location.reload()}}]})}modeFoto(){this.ui.tutup(),this.main=!1,this.foto=!0,Zm(`#spanduk`).classList.remove(`ada`),document.body.classList.add(`sembunyi`);let e=document.createElement(`div`);e.className=`fotobar`,e.innerHTML=`<button class="tb" data-f="1">${$(`foto`)} Simpan foto</button><button class="tb tipis" data-f="0">Selesai</button>`,Zm(`#ui`).append(e),e.onclick=t=>{let n=t.target.closest(`[data-f]`);n&&(n.dataset.f===`0`?(e.remove(),this.foto=!1,this.main=!0,document.body.classList.remove(`sembunyi`)):this.jepret())}}jepret(){this.D.gambar();let t=this.D.r.domElement,n=document.createElement(`canvas`);n.width=t.width,n.height=t.height;let r=n.getContext(`2d`);r.drawImage(t,0,0);let i=Math.min(n.width,n.height)/15,a=r.createLinearGradient(0,0,0,i*4);a.addColorStop(0,`rgba(50,20,50,.6)`),a.addColorStop(1,`rgba(50,20,50,0)`),r.fillStyle=a,r.fillRect(0,0,n.width,i*4),r.fillStyle=`#ffe7a6`,r.textAlign=`center`,r.font=`${i}px Limelight, serif`,r.fillText(this.H.nama,n.width/2,i*1.6),r.font=`700 ${i*.42}px "Plus Jakarta Sans Variable", sans-serif`,r.fillStyle=`#fff6e6`,r.fillText(`${e[this.g.s.bintang].nama} · ${this.g.s.lantai} lantai`,n.width/2,i*2.4),xm(`kartu`),n.toBlob(async e=>{let t=new File([e],`sky-golden-condotel.jpg`,{type:`image/jpeg`});if(matchMedia(`(pointer:coarse)`).matches&&navigator.canShare?.({files:[t]}))try{await navigator.share({files:[t]});return}catch(e){if(e.name===`AbortError`)return}let n=document.createElement(`a`);n.href=URL.createObjectURL(t),n.download=t.name,n.click(),setTimeout(()=>URL.revokeObjectURL(n.href),4e3)},`image/jpeg`,.92)}pwa(){addEventListener(`beforeinstallprompt`,e=>{e.preventDefault(),this.pasangE=e,this.bisaPasang=!0}),addEventListener(`appinstalled`,()=>{this.bisaPasang=!1}),`serviceWorker`in navigator&&navigator.serviceWorker.register(`./sw.js`).catch(()=>{})}async pasangPwa(){this.pasangE&&(this.pasangE.prompt(),(await this.pasangE.userChoice).outcome===`accepted`&&(this.bisaPasang=!1),this.pasangE=null,this.bisaPasang=!1)}kendali(){let e=Zm(`#dunia`),t=this.D,n=new Map,r=0,i=0,a=()=>(this.main||this.foto)&&!this.ui.dlg.length;e.addEventListener(`pointerdown`,i=>{e.setPointerCapture(i.pointerId),n.set(i.pointerId,{x:i.clientX,y:i.clientY}),n.size===1&&(r=0),t.sapu.py=0}),e.addEventListener(`pointermove`,e=>{let o=n.get(e.pointerId);if(!o||!a())return;let s=e.clientX-o.x,c=e.clientY-o.y;if(o.x=e.clientX,o.y=e.clientY,r+=Math.abs(s)+Math.abs(c),n.size===2){let[e,a]=[...n.values()],o=Math.hypot(e.x-a.x,e.y-a.y);i&&t.perbesar(o/i),i=o,r=99}else r>7&&t.geser(s,c)});let o=e=>{n.delete(e.pointerId)&&(i=0,e.type===`pointerup`&&r<=9&&this.main&&a()&&this.ketuk(e.clientX,e.clientY))};e.addEventListener(`pointerup`,o),e.addEventListener(`pointercancel`,o),addEventListener(`wheel`,e=>{a()&&!e.target.closest?.(`#lembar`)&&(e.ctrlKey?t.perbesar(Math.exp(-e.deltaY*.01)):t.geser(-e.deltaX*.6,-e.deltaY*.6))},{passive:!0}),addEventListener(`contextmenu`,e=>{e.target.closest(`#dunia,#gelembung`)&&e.preventDefault()}),document.addEventListener(`visibilitychange`,()=>{if(document.hidden)this.main&&(this.simpan(),this.tidur=Date.now()),_m(!0);else if(_m(!1),this.akhirT=performance.now(),this.tidur&&this.main){let e=(Date.now()-this.tidur)/1e3;this.tidur=0,this.g.cekHari(),this.fest=th(),this.pulang(e)}}),addEventListener(`pagehide`,()=>{this.main&&this.simpan()}),addEventListener(`resize`,()=>setTimeout(()=>this.ui.ruangKamera(),60))}ketuk(e,t){let n=this.g,r=this.D,i=null,a=46;for(let[n,o]of this.T.lt){let s=r.proyeksi(o.position),c=Math.hypot(s.x-e,s.y-t);c<a&&(a=c,i=n)}if(i!==null)return n.ambilLentera(i);let o=this.T.sentuh(e,t);if(!o)return this.ui.tutup();if(o.j===`bay`)return this.sentuhBay(o.k);if(o.j===`atap`)return n.s.misi>=3?this.ui.aksi(`lantai`):0;if(o.j===`papan`)return this.ui.buka(`dekor`);if(o.j===`lobi`){let e=n.tamu.find(e=>e.f===`antre`);e?this.ui.pilihTamu(e.id):(this.ui.tutup(),xm(`lonceng`))}}sentuhBay(e){let t=this.g,n=t.s.bay[e],r=this.ui;if(r.buka_?.n===`masuk`&&n?.t===`kamar`&&!n.g&&!n.kotor)return r.beriKamar(r.buka_.arg,e);if(!n)return e===`P`&&t.s.bintang<2?r.roti(`Halaman samping terbuka di Bintang 2`):r.buka(`kosong`,e);t.layani(e)||t.bersih(e)||r.buka(`kamar`,e)}olah(e){let t=this.g,n=this.T,r=this.D,i=this.ui,o=xm,s=(e,t=1.5)=>{let n=sp(e);return Qm(n.x,n.y+t,2.6)},c;switch(e.j){case`antre`:t.antrean().length<3&&o(`lonceng`);break;case`masuk`:e.oto||o(`layan`,t.combo),e.c===1&&t.tamu.find(t=>t.id===e.id)?.w.length&&i.apung(s(e.k),`Cocok!`,``);break;case`layan`:c=s(e.k),i.apung(c,`+`+N(e.u,!0)),e.oto?n.lyn={k:e.k,t:1.6}:(o(`layan`,t.combo),r.sembur(c,12,{v:2.4,warna:[`#ff8fa3`,`#ffd24a`,`#fff`]}));break;case`bersih`:c=s(e.k),e.oto||(o(`sapu`),r.sembur(c,18,{v:2.6,lebar:3.4,warna:[`#fff`,`#c8f4ff`,`#ffe9a0`]})),e.u>0&&(i.apung(c,`+`+N(e.u,!0)),e.oto||i.koin(c,3));break;case`bayar`:c=s(e.k,1.9),i.apung(c,`+`+N(e.u,!0),`besar`),i.koin(c,5),o(`koin`,Math.min(8,t.combo));break;case`fas`:i.apung(s(e.k),`+`+N(e.u,!0));break;case`combo`:i.kombo(e.n);break;case`lentera`:{let a=n.lt.get(e.id);a&&(c=a.position.clone(),r.sembur(c,22,{v:4,g:2,warna:[`#ffd24a`,`#ff9a3a`,`#fff3c0`]}),i.apung(c,e.ku?`+1 kunci`:`+`+N(e.u,!0)),i.koin(c,e.ku?1:3,e.ku?`kunci`:`uang`)),o(`lentera`,t.combo);break}case`emasMulai`:o(`emas`),i.spanduk(`Jam Emas`,`Tip dua kali lipat. Tangkap lenteranya!`,3.2);break;case`bangun`:o(`bangun`),n.muncul(e.k),r.goyang=.25,r.segarkanMalam(),e.tipe!==`kamar`&&i.spanduk(a[e.tipe].nama,`Sekarang buka untuk tamu`,2);break;case`naik`:o(`naik`),n.muncul(e.k,!0),t.s.bay[e.k].t===`kamar`&&e.l%5==1&&r.sembur(s(e.k),40,{v:4.5,lebar:4});break;case`tema`:o(`bangun`),n.muncul(e.k);break;case`pindah`:n.muncul(e.a),n.muncul(e.b),n.susulTamu(),o(`bangun`);break;case`bongkar`:n.isi(e.k),o(`koin`);break;case`dekor`:n.dekor(e.kat),o(`naik`);break;case`beli`:o(`koin`,5);break;case`lantai`:o(`bangun`),n.lantaiBaru(),r.fokus(0,op(e.n)+1,1),i.spanduk(`Lantai ${e.n}`,`Dua ruang baru siap diisi`,2);break;case`staf`:o(`naik`),e.l===1&&i.roti(`Selamat bergabung! Langsung bekerja.`);break;case`misi`:o(`kartu`),i.koin(Qm(r.cam.tx,r.cam.ty+2,3),7),e.ku&&i.koin(Qm(r.cam.tx,r.cam.ty+2,3),e.ku,`kunci`),t.s.misi===5&&t.s.stat.lentera<5&&!t.jamEmas()&&(t.s.t=90),t.s.misi===4&&t.bisaHadiah()&&setTimeout(()=>this.main&&i.roti(`Ada hadiah harian untukmu di kanan atas`),1500);break;case`hadiah`:o(`kartu`),c=Qm(r.cam.tx,r.cam.ty,3),e.u&&(i.koin(c,7),i.apung(c,`+`+N(e.u,!0),`besar`)),e.ku&&i.koin(c,Math.min(5,e.ku),`kunci`);break;case`album`:o(`kartu`),e.baru?i.kartuTamu(e.al,e.ku):i.roti(`Tamu istimewa hari ini puas. +2 kunci emas`);break;case`kabur`:o(`kabur`);{let t=n.org.get(e.id);t&&i.apung(t.position.clone().add(Qm(0,2,0)),`Terlalu lama menunggu`,`buruk`)}break;case`bintang`:this.pesta(e.n);break;case`jawab`:e.tanda===`kucing`&&o(`kartu`);break;case`kejadian`:this.tanya();break;case`sampai`:e.c===1&&n.org.get(e.id)&&(n.org.get(e.id).lompat=1)}}tanya(){let e=this.g,t=e.kejadian;if(!t)return;xm(`lonceng`);let n=t=>{let n=[];if(t.m){let r=e.efekUang(t.m);n.push(`${r<0?`Bayar`:`Dapat`} ${N(Math.abs(r))}`)}return t.k&&n.push(`+${t.k} kunci`),n.length?`<small style="font-weight:700;opacity:.8"> ${n.join(`, `)}</small>`:``};this.ui.dialog({bisaTutup:!1,judul:t.t,isi:`<p>${t.d}</p>`,tombol:t.o.map((t,r)=>({t:`<span>${t.t}${n(t.e)}</span>`,k:r?`tipis`:``,f:()=>{let t=e.jawab(r);if(!t)return;let n=t.e,i=[];t.u&&i.push(`${t.u>0?`+`:``}${N(t.u)}`),n.k&&i.push(`+${n.k} kunci emas`),n.rt&&i.push(n.rt>0?`Rating naik`:`Rating turun`),n.datang&&i.push(`Tamu datang lebih cepat`),n.tip&&i.push(`Tip lebih besar`),this.ui.dialog({judul:t.teks,isi:`<p>${i.join(`. `)}</p>`,tombol:[{t:`Lanjut`}]})}}))})}pesta(t){let n=this.D,r=e[t],i=this.H;xm(`bintang`),n.fokus(0,op(this.g.s.lantai)*.6+2,.85),this.tPesta=6;let a=i.nyata&&i.voucher?.[t];this.ui.dialog({kelas:`gelap`,bisaTutup:!1,atas:`<div class="bt">${Array.from({length:Math.min(5,t)},(e,t)=>`<span style="--i:${t}">${$(`bintang`)}</span>`).join(``)}</div>`,judul:t>5?`Langit Emas!`:`Resmi ${r.nama}!`,isi:`<p>Bayaran sekarang dikali ${String(r.kali).replace(`.`,`,`)}. Terbuka: ${r.buka}.</p><div class="hg2"><span>${$(`kunci`)}+${r.kunci}</span></div>${a?`<p><b>Hadiah dari ${Vm(i.nama)}:</b> ${Vm(a)}. Klaim di menu bintang.</p>`:``}`,tombol:[{t:`Rayakan`,f:()=>n.fokus(0,n.mau.ty,1)}]})}langkah(e){let t=this.g,n=this.D,r=this.ui.dlg.length>0;if(this.main&&!r?t.tick(e):this.gT!==t&&this.gT.tick(e),this.gT!==t)this.gT.ev.length=0;else if(t.ev.length){let e=t.ev;t.ev=[];for(let t of e)this.main&&this.olah(t)}(this.main||this.foto)&&(this.jam=t.emasExtra>0&&!(t.s.t>=95&&t.s.t<129)?108:t.s.t),Tm.emas=this.main&&t.jamEmas(),Tm.malam=this.jam>140&&this.jam<182,this.tPesta>0&&(this.tPesta-=e,(this.tKa=(this.tKa||0)-e)<=0&&(this.tKa=.38,n.kembangApi(-9+Math.random()*18,n.cam.ty+2+Math.random()*7,1+Math.random()*3))),this.T.tick(e),n.tick(e,this.jam),this.ui.tick(e),this.main&&(this.tSimpan+=e)>10&&(this.tSimpan=0,this.simpan(),t.cekHari()&&this.ui.roti(`Hari baru! Tugas harian sudah berganti.`))}bingkai(e){if(requestAnimationFrame(e=>this.bingkai(e)),this.kendaliUji)return;let t=(e-this.akhirT)/1e3;this.o.hemat&&t<.03||(this.akhirT=e,t<=0||(this.ukurFps(t),this.langkah(Math.min(t,.1)),this.D.gambar()))}ukurFps(e){if(!(e>.25||document.hidden)&&(this.fr=(this.fr||0)+1,this.ft=(this.ft||0)+e,this.ft>4)){let e=this.fr/this.ft;this.fps=e,this.fr=this.ft=0,e<34&&this.D.mutu<3&&(this.D.mutu++,this.D.ukur())}}},ih=e=>e.D.cam.ty,ah=new rh;window.GSH=ah,ah.siap().catch(e=>{console.error(e);let t=Zm(`#muat span`);t&&(t.textContent=`Perangkat ini belum bisa menampilkan 3D. Coba Chrome versi terbaru.`)});