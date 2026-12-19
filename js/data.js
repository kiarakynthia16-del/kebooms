/* ===== 2. DAFTAR LEVEL (urutan = urutan buku) ===== */
const WILAYAH={S:'Pos Pantau Bumi',G:'Lapisan Geologi',M:'Langit Meteorologi',A:'Angkasa Keplanetan',O:'Samudra Oseanografi'};
const LEVEL=[
 ['S1','Sistem dan Siklus Bumi'],
 ['G1','Pembentukan Bumi'],['G2','Struktur Dalam Bumi'],['G3','Tektonik Lempeng'],['G4','Magma, Mineral, dan Batuan Beku'],['G4b','Batuan Sedimen sampai Siklus Batuan'],['G5','Geologi Struktur dan Geomorfologi'],['G6','Paleontologi dan Geologi Sejarah'],['G7','Geofisika, Sumber Daya, dan Bencana'],
 ['M1','Struktur Atmosfer'],['M2','Komposisi dan Sirkulasi Udara'],['M3','Pembentukan Awan dan Hujan'],['M4','Iklim Global'],['M5','Bencana Meteorologi dan Klimatologi'],
 ['A1','Sistem dan Evolusi Tata Surya'],['A2','Fisika dan Gerak Planet'],['A3','Koordinat Langit'],['A4','Fisika Matahari'],['A5','Teropong dan Peta Bintang'],['A6','Exoplanet'],
 ['O1','Sifat Fisik Air Laut'],['O2','Organisme Laut'],['O3','Geologi dan Fisiografi Laut'],['O4','Sifat Kimia Air Laut'],['O5','Gerakan Air Laut']
];

/* ===== 3. KAMUS ISTILAH: dipakai di teks sebagai [[kunci]] atau [[kunci|teks tampil]] ===== */
const ISTILAH={
 'geosfer':'Bagian Bumi yang berupa batuan, magma, dan inti.',
 'hidrosfer':'Seluruh air di Bumi: laut, es, airtanah, dan sungai.',
 'atmosfer':'Selimut udara Bumi, terutama nitrogen, oksigen, argon, dan uap air.',
 'biosfer':'Seluruh makhluk hidup, dari dasar laut sampai troposfer.',
 'sistem':'Kumpulan bagian yang saling memengaruhi dan bekerja sebagai satu kesatuan.',
 'radiasi inframerah':'Pancaran panas yang tidak terlihat mata. Lewat cara inilah Bumi melepas energi ke angkasa.',
 'peluruhan radioaktif':'Perubahan inti atom yang tidak stabil menjadi atom lain sambil melepas panas.',
 'fotosintesis':'Cara tumbuhan dan organisme sejenis membuat makanan memakai cahaya Matahari.',
 'kemosintesis':'Cara bakteri tertentu membuat makanan dari energi kimia, tanpa cahaya.',
 'reservoir':'Tempat materi tersimpan. Contoh: laut adalah reservoir air.',
 'fluks':'Perpindahan materi dari satu reservoir ke reservoir lain dalam waktu tertentu.',
 'kesetimbangan dinamis':'Keadaan saat yang masuk sama banyak dengan yang keluar. Jumlahnya tetap, isinya terus berganti.',
 'waktu tinggal':'Lama rata-rata materi berada di suatu reservoir, yaitu massa reservoir dibagi fluks keluar (atau masuk).',
 'umpan balik':'Akibat suatu perubahan yang balik memengaruhi perubahan itu sendiri.',
 'albedo':'Perbandingan radiasi yang dipantulkan dengan radiasi yang datang. Salju tinggi, aspal rendah.',
 'pelapukan silikat':'Penguraian batuan silikat oleh air dan CO₂. Prosesnya menyerap CO₂ dari udara.',
 'permafrost':'Tanah yang terus membeku. Saat meleleh, ia bisa melepas metana.',
 'milankovitch':'Perubahan berkala orbit dan sumbu Bumi, sekitar 23, 41, dan 100 ribu tahun.',
 'enso':'Naik-turunnya suhu laut Pasifik ekuator yang melahirkan El Niño dan La Niña.',
 'keterpaparan':'Seberapa banyak orang dan bangunan yang berada di daerah bahaya.',
 'kerentanan':'Seberapa mudah orang atau bangunan itu rusak atau celaka.',
 'kapasitas':'Kemampuan menghadapi bencana, misalnya peringatan dini dan latihan evakuasi.',
 'aerosol':'Butiran sangat kecil yang melayang di udara.',
 'stratosfer':'Lapisan atmosfer di atas troposfer, kira-kira 12–50 km.',
 'infiltrasi':'Meresapnya air ke dalam tanah.',
 'limpasan':'Air hujan yang mengalir di permukaan karena tidak meresap.',
 'sedimentasi':'Pengendapan material seperti lumpur dan pasir.',
 'hipotesis nebula':'Gagasan bahwa tata surya lahir dari awan gas dan debu yang runtuh oleh gravitasinya sendiri.',
 'momentum sudut':'Ukuran gerak berputar: massa × kecepatan × jari-jari. Nilainya tetap selama tidak ada gangguan dari luar.',
 'garis beku':'Batas jarak dari Matahari (sekitar 3\u20135 SA) tempat es mulai bisa memadat.',
 'SA':'Satuan astronomi, yaitu jarak Bumi ke Matahari: sekitar 150 juta km.',
 'akresi':'Proses benda-benda kecil saling menempel dan bergabung menjadi benda yang lebih besar.',
 'planetesimal':'Bongkahan seukuran kilometer yang menjadi bahan pembentuk planet.',
 'densitas':'Kerapatan: seberapa banyak massa yang muat dalam volume tertentu.',
 'litofil':'Sifat unsur yang lebih suka berada di batuan silikat daripada di besi.',
 'diferensiasi magma':'Proses yang membuat satu magma induk menghasilkan batuan dengan komposisi berbeda.',
 'asimilasi':'Batuan di sekitar magma ikut meleleh dan bercampur ke dalamnya.',
 'konveksi':'Perpindahan panas lewat aliran bahan: yang panas naik, yang dingin turun.',
 'konduksi':'Perpindahan panas lewat sentuhan, tanpa bahannya ikut berpindah.',
 'zirkon':'Mineral yang sangat awet, sehingga bisa menyimpan catatan umur batuan tertua.',
 'outgassing':'Pelepasan gas terlarut dari dalam Bumi lewat kegiatan gunung api.',
 'iron catastrophe':'Peristiwa tenggelamnya besi dan nikel cair ke pusat Bumi muda, sehingga inti terbentuk.',
 'silikat':'Bahan batuan yang tersusun terutama dari silikon dan oksigen.',
 'peridotit':'Batuan kaya magnesium dan besi yang menyusun mantel.',
 'litosfer':'Lapisan terluar yang kaku dan getas: kerak ditambah bagian teratas mantel.',
 'astenosfer':'Lapisan mantel di bawah litosfer yang padat tetapi plastis, sehingga bisa mengalir sangat lambat.',
 'mesosfer':'Di dalam Bumi: mantel bagian bawah yang padat dan lebih kuat daripada astenosfer.',
 'plastis':'Bisa berubah bentuk perlahan tanpa pecah, seperti plastisin.',
 'gradien geotermal':'Kenaikan suhu setiap kali kita turun lebih dalam, sekitar 25–30 °C per km di kerak.',
 'geodinamo':'Mesin alami pembuat medan magnet: besi cair di inti luar yang bergerak sambil Bumi berotasi.',
 'panas laten':'Panas yang dilepas atau diserap saat zat berubah wujud, misalnya saat besi cair membeku.',
 'diskontinuitas':'Batas antarlapisan Bumi, tempat kecepatan gelombang gempa berubah.',
 'gelombang P':'Gelombang gempa yang tiba paling awal. Bisa merambat lewat zat padat maupun cair.',
 'gelombang S':'Gelombang gempa yang tiba setelah gelombang P. Hanya bisa merambat lewat zat padat.',
 'episentrum':'Titik di permukaan Bumi tepat di atas pusat gempa.',
 'zona bayangan':'Daerah yang tidak menerima gelombang gempa tertentu secara langsung karena terhalang inti Bumi.',
 'lempeng':'Potongan litosfer yang kaku dan bergerak perlahan di atas astenosfer.',
 'slab pull':'Tarikan dari lempeng yang menunjam ke mantel. Ini penggerak lempeng yang terbesar.',
 'ridge push':'Dorongan dari punggungan tengah samudra ke arah luar.',
 'Pangaea':'Benua raksasa pada masa lalu, saat semua benua masih menyatu.',
 'divergen':'Batas lempeng yang saling menjauh.',
 'konvergen':'Batas lempeng yang saling mendekat.',
 'transform':'Batas lempeng yang saling bergeser mendatar.',
 'subduksi':'Menunjamnya satu lempeng ke bawah lempeng lain.',
 'palung':'Parit sangat dalam di dasar laut, tempat lempeng mulai menunjam.',
 'punggungan':'Pegunungan panjang di dasar samudra, tempat kerak baru terbentuk.',
 'busur vulkanik':'Deretan gunung api yang sejajar dengan palung.',
 'prisma akresi':'Tumpukan bahan di dekat palung yang membentuk punggungan busur luar, contohnya Mentawai.',
 'zona Wadati–Benioff':'Bidang miring tempat gempa terjadi makin dalam, mengikuti lempeng yang menunjam.',
 'baji mantel':'Bagian mantel yang terjepit di atas lempeng menunjam.',
 'graben':'Lembah memanjang karena bagian tengahnya turun di antara dua sesar.',
 'lava bantal':'Lava berbentuk gumpalan bantal karena membeku di bawah air.',
 'sesar':'Patahan pada batuan yang kedua sisinya sudah bergeser.',
 'hotspot':'Titik panas dari mantel yang melahirkan gunung api, dan bukan batas lempeng.',
 'anomali magnetik':'Pola belang kemagnetan batuan di dasar samudra yang simetris di kiri dan kanan punggungan.',
 'magma':'Lelehan silikat di dalam Bumi, bercampur kristal dan gas terlarut.',
 'mineral':'Padatan alami, anorganik, dengan komposisi kimia tertentu dan struktur kristal.',
 'viskositas':'Kekentalan. Makin tinggi viskositasnya, makin susah mengalir.',
 'efusif':'Letusan yang mengalirkan lava dengan tenang.',
 'eksplosif':'Letusan yang meledak dan melontarkan material.',
 'cerat':'Warna bubuk mineral, dilihat dengan menggoreskannya.',
 'belahan':'Kecenderungan mineral pecah mengikuti bidang datar tertentu.',
 'konkoidal':'Pecahan melengkung seperti kulit kerang atau pecahan kaca tebal.',
 'tetrahedron':'Bentuk limas bersisi tiga. Di silikat: satu silikon dikelilingi empat oksigen.',
 'deret Bowen':'Urutan mineral mengkristal dari magma, dari suhu tinggi ke suhu rendah.',
 'faneritik':'Tekstur dengan kristal yang terlihat mata, karena magma mendingin lambat.',
 'afanitik':'Tekstur dengan kristal terlalu halus untuk dilihat mata, karena magma mendingin cepat.',
 'porfiritik':'Tekstur kristal besar (fenokris) di dalam massa dasar yang halus.',
 'intrusif':'Membeku di dalam Bumi.',
 'ekstrusif':'Membeku di permukaan Bumi.',
 'batolit':'Tubuh batuan beku intrusif sangat besar, luasnya lebih dari 100 km².',
 'mafik':'Kaya magnesium dan besi, warnanya gelap.',
 'felsik':'Kaya silika, warnanya cenderung terang.',
 'diagenesis':'Perubahan sedimen lepas menjadi batuan: dipadatkan, disemen, dan mengkristal ulang.',
 'suspensi':'Butir halus terangkut sambil melayang di dalam air.',
 'saltasi':'Butir terangkut sambil melompat-lompat di dasar.',
 'traksi':'Butir besar terangkut dengan menggelinding atau terseret di dasar.',
 'kohesi':'Gaya saling menempel antarbutir yang sangat halus, misalnya lempung.',
 'sortasi':'Tingkat keseragaman ukuran butir.',
 'matriks':'Bahan halus yang mengisi ruang di antara butir besar.',
 'evaporit':'Batuan dari garam yang tertinggal saat air menguap.',
 'foliasi':'Susunan mineral yang sejajar sehingga batuan tampak berlapis.',
 'protolit':'Batuan asal sebelum berubah menjadi batuan metamorf.',
 'migmatit':'Batuan yang sudah meleleh sebagian.',
 'fasies':'Kelompok mineral khas yang menandai suhu dan tekanan tertentu.',
 'tefra':'Semua material yang dilontarkan letusan gunung api.',
 'ignimbrit':'Batuan dari aliran piroklastik yang kaya pumis.'
};

/* ===== 4. LENCANA UMUM (lencana chapter ada di data chapter) ===== */
const LENCANA={
 mulai:{n:'Langkah Pertama',d:'Menyelesaikan cerita pembuka pertamamu',w:'#14708c',i:'M20 44V16l22 8-22 8'},
 istilah:{n:'Kolektor Istilah',d:'Membuka 10 istilah berbeda',w:'#8a5430',i:'M18 18h24v26H18zM24 26h12M24 34h12'},
 kuis:{n:'Tanpa Cela',d:'Mini-kuis benar semua',w:'#24704f',i:'M17 32l9 9 18-21'},
 bintang:{n:'Tiga Bintang',d:'Meraih 3 bintang di satu level',w:'#b47a0c',i:'M30 14l5 11 12 1-9 8 3 12-11-6-11 6 3-12-9-8 12-1z'}
};

/* ===== 5. ISI CHAPTER =====
   CARA MENAMBAH CHAPTER: salin blok CHAPTER.S1, ganti kuncinya (misalnya CHAPTER.G1),
   lalu isi bagian-bagiannya. Level otomatis aktif di peta begitu datanya ada.
   kartu : {j:judul, t:teks, g:svg}          teks mendukung **tebal** dan [[istilah]]
   sim   : daftar nama fungsi di objek SIM (bagian 6)
   soal  : {k:'pg', q, o:[opsi; yang PERTAMA benar], e}
           {k:'bs', q, a:true/false, e}
           {k:'pilah', q, bin:[wadah], isi:[[teks, nomor wadah]], e, satu:true bila 1 kolom}
           {k:'urut', q, isi:[urutan yang benar], e}
           {k:'risiko', q, e}   tantangan khusus, lihat SOAL.risiko
*/
const CHAPTER={};
const sv=(b,h=170)=>`<svg viewBox="0 0 320 ${h}" role="img" aria-hidden="true">${b}</svg>`;
const tx=(x,y,s,a='middle',f='')=>`<text x="${x}" y="${y}" text-anchor="${a}" ${f?`style="fill:${f}"`:''}>${s}</text>`;
const pn=(x1,y1,x2,y2,c='#14302e')=>`<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${c}" stroke-width="3" marker-end="url(#pn)"/>`;
/* gambar siap pakai: tb = tabel 2 kolom, al = alur ke bawah, sb = sumbu grafik */
const tb=r=>{const h=158/r.length;return sv(r.map((a,i)=>`<rect x="8" y="${6+i*h}" width="304" height="${h-3}" rx="5" fill="${i%2?'#d5e6ea':'#fff'}"/>${tx(18,10+i*h+h/2,a[0],'start')}${tx(302,10+i*h+h/2,a[1],'end')}`).join(''))};
const al=a=>{const h=170/a.length;return sv(a.map((s,i)=>`<rect x="30" y="${i*h+4}" width="260" height="${h-13}" rx="8" fill="${['#8a5430','#14708c','#24704f'][i%3]}"/>${tx(160,i*h+h/2+2,s,'middle','#fff')}${i?`<path d="M153 ${i*h-7}h14l-7 9z" fill="#14302e"/>`:''}`).join(''))};
const sb=(a,b)=>`<path d="M40 24v120h270" stroke="#14302e" stroke-width="2" fill="none"/>${tx(176,162,a)}${tx(12,17,b,'start')}`;
