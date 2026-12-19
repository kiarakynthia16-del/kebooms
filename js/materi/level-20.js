Object.assign(ISTILAH,{
 'exoplanet':'Planet di luar tata surya, yang mengelilingi bintang lain.',
 'zona layak huni':'Daerah di sekitar bintang tempat air bisa berwujud cair di permukaan planet.',
 'CHNOPS':'Enam unsur penting kehidupan: karbon, hidrogen, nitrogen, oksigen, fosfor, dan sulfur.',
 'biosignature':'Tanda kimia yang mengisyaratkan kehidupan, misalnya O₂ bersama CH₄.',
 'transit':'Lewatnya planet di depan bintangnya, sehingga bintang tampak sedikit meredup.',
 'kecepatan radial':'Gerak bintang mendekat dan menjauh dari kita, diukur dengan efek Doppler.',
 'lensa mikro':'Penguatan cahaya bintang jauh oleh gravitasi benda yang lewat di depannya.',
 'astrometri':'Pengukuran posisi bintang dengan sangat teliti.',
 'mikrogravitasi':'Keadaan hampir tanpa bobot, seperti di stasiun luar angkasa.'
});
CHAPTER.A6={
 judul:'Exoplanet',
 cerita:{j:'Titik kecil yang membuat bintang meredup',
  t:['Lewat teropong kapten, kamu melihat sebuah bintang meredup sedikit, lalu terang lagi, tepat setiap beberapa hari.',
     '"Itu planet!" seru pilot. "Di bintang lain! Kapten benar selama ini."',
     'Tugasmu: cari tahu sebesar apa planet itu, dan apakah kita bisa berpiknik di sana.'],
  m:'Kalau ada air cair, aku yang bawa tikar.'},
 kartu:[
  {j:'Daftar belanja kehidupan',m:'Air, energi, unsur, dan ketenangan. Ternyata sama dengan kebutuhanku.',
   t:'Kehidupan butuh **air cair**, sumber energi, unsur **[[CHNOPS]]**, dan lingkungan yang stabil dalam waktu lama. Atmosfer, medan magnet, dan bintang yang tenang sangat membantu. Tandanya bisa dicari lewat **[[biosignature]]**, misalnya O₂ bersama CH₄.',
   g:al(['Air cair','Sumber energi','Unsur CHNOPS','Stabil dalam waktu lama'])},
  {j:'Nggak kepanasan, nggak kedinginan',m:'Zona ini pas, seperti bubur di dongeng tiga beruang.',
   t:'**[[zona layak huni|Zona layak huni]]** adalah daerah tempat air bisa cair di permukaan. Di tata surya letaknya ±0,95–1,4 SA. Untuk bintang lain, jaraknya ≈ **√(L ÷ L☉)** SA. Bintang redup 0,04 L☉ punya zona di sekitar 0,2 SA.',
   g:sv(`<path d="M0 0h320v170H0z" fill="#14302e"/><g fill="none"><circle cx="0" cy="85" r="120" stroke="#b23a2e" stroke-width="40" opacity=".7"/><circle cx="0" cy="85" r="174" stroke="#24704f" stroke-width="56"/><circle cx="0" cy="85" r="250" stroke="#7fb7c9" stroke-width="84" opacity=".6"/></g><circle cx="0" cy="85" r="42" fill="#f0ad2c"/>${tx(120,90,'panas','middle','#fff')}${tx(174,90,'pas!','middle','#fff')}${tx(250,90,'beku','middle','#fff')}`)},
  {j:'Bintang yang kurang ramah',m:'Bintang merah kecil: hemat, awet, tapi gampang meledak-ledak.',
   t:'Di bintang katai merah (M), zona layak huninya **sangat dekat**. Akibatnya planet rawan [[terkunci pasang surut]] dan terkena flare. Bintang O dan B sebaliknya: umurnya **terlalu pendek** untuk kehidupan berkembang.',
   g:tb([['Katai M','dekat, rawan flare'],['Mirip Matahari (G)','cukup tenang'],['O dan B','umur terlalu pendek']])},
  {j:'Transit: kedipan yang berulang',m:'Seperti nyamuk lewat di depan lampu. Bedanya, nyamuk ini seukuran Jupiter.',
   t:'Pada metode **[[transit]]**, planet lewat di depan bintang dan cahayanya meredup. Dalamnya redup = **(R planet ÷ R bintang)²**. Planet seukuran Jupiter di depan bintang mirip Matahari meredupkan **1%**, seukuran Bumi hanya ±0,008%. Syaratnya, orbitnya hampir sebidang dengan garis pandang.',
   g:sv(`<circle cx="160" cy="52" r="42" fill="#f0ad2c"/><circle cx="160" cy="60" r="7" fill="#14302e"/><path d="M100 60h44M176 60h44" stroke="#14302e" stroke-dasharray="4 4"/><path d="M20 118h94l14 24h64l14-24h94" stroke="#b23a2e" stroke-width="4" fill="none"/>${tx(160,130,'redup')}${tx(20,108,'terang','start')}`)},
  {j:'Kecepatan radial: bintang goyang',m:'Planetnya kecil, tapi bintangnya ikut joget.',
   t:'Planet menarik bintangnya sehingga bintang bergoyang. Pada metode **[[kecepatan radial]]**, goyangan itu terlihat dari **efek Doppler**. Hasilnya hanya **massa minimum** (m sin i), karena kemiringan orbitnya tidak diketahui. Metode ini paling peka untuk planet yang masif dan dekat dengan bintangnya.',
   g:sv(`<circle cx="76" cy="80" r="18" fill="#f0ad2c"/><circle cx="76" cy="80" r="52" fill="none" stroke="#8fa9a3" stroke-dasharray="5 4"/><circle cx="128" cy="80" r="8" fill="#14708c"/><path d="M170 80h140" stroke="#8fa9a3"/><path d="M170 80q17-56 35 0t35 0 35 0 35 0" stroke="#b23a2e" stroke-width="4" fill="none"/>${tx(76,156,'saling menarik')}${tx(240,156,'kecepatan bintang')}`)},
  {j:'Tiga cara lainnya',m:'Memotret planet di samping bintang itu seperti memotret kunang-kunang di samping lampu sorot.',
   t:'**Pencitraan langsung** cocok untuk planet besar, muda, dan jauh dari bintangnya. **[[lensa mikro|Lensa mikro]]** memakai penguatan cahaya oleh gravitasi, tetapi kejadiannya tidak berulang. **[[astrometri|Astrometri]]** mengukur goyangan posisi bintang dan memberi massa sebenarnya.',
   g:tb([['Transit','jari-jari, periode'],['Kecepatan radial','massa minimum'],['Pencitraan langsung','suhu, atmosfer'],['Lensa mikro','massa'],['Astrometri','massa sebenarnya']])},
  {j:'Batu atau gas?',m:'Massa dibagi volume. Pelajaran SMP, dipakai sampai ke bintang lain.',
   t:'**Transit** memberi jari-jari, **kecepatan radial** memberi massa. Kalau digabung, kita dapat **[[densitas|kerapatan]]** planetnya. Kerapatan di atas 4 g/cm³ berarti batuan dan besi, sedangkan ±1–2 berarti es atau gas. Misi pemburunya antara lain **Kepler**, **TESS**, dan **JWST**.',
   g:sv(`<rect x="14" y="26" width="120" height="34" rx="8" fill="#14708c"/><rect x="14" y="100" width="120" height="34" rx="8" fill="#8a5430"/><rect x="206" y="62" width="104" height="38" rx="8" fill="#24704f"/>${pn(140,44,200,72)}${pn(140,116,200,92)}${tx(74,48,'transit: R','middle','#fff')}${tx(74,122,'radial: M','middle','#fff')}${tx(258,86,'kerapatan','middle','#fff')}`)},
  {j:'Koper untuk ke angkasa',m:'Air minum hasil daur ulang urine. Iya. Jangan ditanya rasanya.',
   t:'Ruang hampa dilawan dengan **baju bertekanan**, suhu ekstrem dengan insulasi berlapis. Oksigen dibuat dari **elektrolisis air**, dan CO₂ diserap. Pada **[[mikrogravitasi]]**, astronaut berolahraga ±2 jam per hari supaya tulang dan ototnya tidak menyusut.',
   g:tb([['Ruang hampa','baju bertekanan'],['CO₂ menumpuk','penyerap LiOH'],['Radiasi','polietilena, air'],['Tulang menyusut','olahraga ±2 jam'],['Mikrometeoroid','perisai Whipple']])}
 ],
 sim:['transit','huni'],
 kuis:[
  {k:'pg',q:'Transit meredupkan bintang sebesar 4%. Jari-jari planetnya ... kali bintang.',o:['0,2','0,04','0,4','0,02'],e:'√0,04 = 0,2.'},
  {k:'pg',q:'Metode kecepatan radial hanya memberi massa minimum karena ...',o:['inklinasi orbit tidak diketahui','bintangnya bergerak','planetnya terlalu redup','periodenya tidak diketahui'],e:'Yang terukur hanya komponen searah garis pandang.'},
  {k:'pilah',satu:true,q:'Jodohkan metode dengan yang diukurnya.',bin:['Redupnya bintang','Efek Doppler','Goyangan posisi','Penguatan cahaya'],isi:[['Transit',0],['Kecepatan radial',1],['Astrometri',2],['Lensa mikro',3]],e:'Masing-masing punya kelebihan, jadi sering digabung.'},
  {k:'bs',q:'Bintang O dan B cocok untuk kehidupan karena sangat terang.',a:false,e:'Umurnya terlalu pendek untuk memberi waktu kehidupan berkembang.'},
  {k:'pg',q:'Bintang dengan luminositas 9 kali Matahari punya zona layak huni di sekitar ...',o:['3 SA','9 SA','1 SA','81 SA'],e:'√9 = 3.'}
 ],
 boss:{j:'Planet Impian Sang Kapten',t:'Empat pemeriksaan terakhir sebelum kita menggelar tikar. Nilai minimalnya 60%.',
  kalah:'Planetnya belum bisa dipastikan.',
  soal:[
   {k:'pg',q:'Periksa 1: Bintang redup 0,04 L☉. Planet ini harus berjarak sekitar ... supaya airnya cair.',o:['0,2 SA','0,04 SA','1 SA','2 SA'],e:'√0,04 = 0,2 SA.'},
   {k:'pilah',q:'Periksa 2: Pilih solusi untuk tiap ancaman.',bin:['Tanpa udara','Radiasi','Mikrogravitasi'],isi:[['Baju bertekanan',0],['Elektrolisis air',0],['Pelindung polietilena',1],['Peringatan badai Matahari',1],['Olahraga ±2 jam per hari',2]],e:'Tiap ancaman di angkasa butuh perlengkapan sendiri.'},
   {k:'pg',q:'Periksa 3: Untuk tahu planet ini batuan atau gas, kita perlu ...',o:['transit dan kecepatan radial','transit saja','kecepatan radial saja','warna bintangnya'],e:'Jari-jari dari transit dan massa dari kecepatan radial memberi kerapatan.'},
   {k:'bs',q:'Periksa 4: Kalau orbit planet terlalu miring terhadap garis pandang kita, transitnya tidak terlihat.',a:true,e:'Benar. Planetnya lewat di atas atau di bawah bintang, jadi bukan berarti tidak ada planet.'}
  ],
  menang:'Batuan, di zona layak huni, dan mungkin berair! Terlalu jauh untuk piknik, tapi kapten pasti bangga.'},
 fakta:['Zona layak huni ≈ √(L ÷ L☉) SA.','Kedalaman transit = (R planet ÷ R bintang)².','Transit memberi jari-jari, kecepatan radial memberi massa minimum.','Transit + kecepatan radial = kerapatan.','51 Pegasi b (1995): exoplanet pertama di bintang mirip Matahari.','Katai M: zona huni dekat, rawan flare.','Unsur kehidupan: CHNOPS.'],
 lencana:{n:'Pemburu Planet',d:'Menemukan planet impian kapten',w:'#14708c',i:'M30 16a14 14 0 100 28 14 14 0 000-28M8 38q22 2 44-18'}
};
