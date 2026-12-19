/* --- simulasi Level 10 (M1) --- */
SIM.parsel=simu({n:'parsel',j:'Simulasi 1: Lift Udara',t:'Dua parsel udara didorong naik sampai 1 km. Ubah penurunan suhu lingkungan, lalu lihat siapa yang terus naik.',h:240,
 geser:[['e','Suhu lingkungan turun',-4,14,1,4,v=>v+' °C/km']],
 gambar(x,W,H,s,t){const g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,s.e<0?'#f3d9b0':'#8fc0d2');g.addColorStop(1,s.e<0?'#b9d6de':'#f3e3c4');kotak(x,0,0,W,H,g);kotak(x,0,H-18,W,18,'#24704f');
  const bawah=H-40,satu=H*.5,f=t%5;garis(x,'#14302e',1.5,[[0,satu],[W,satu]],[6,5]);tulis(x,'1 km',W-10,satu-8,'#14302e','right');
  [[.28,'kering',10,'#f0ad2c'],[.62,'jenuh',6,'#ffffff']].forEach(a=>{const naik=s.e>a[2],diam=s.e===a[2];let y;if(f<1.5)y=bawah+(satu-bawah)*f/1.5;else{const q=(f-1.5)/3.5;y=diam?satu:naik?satu+(38-satu)*q:satu+(bawah-satu)*Math.min(1,q*1.6)}bulat(x,W*a[0],y,17,a[3],'#14302e');tulis(x,a[1],W*a[0],H-4,'#fff')})},
 baca(s){const n=`Di 1 km, suhu lingkungan ${30-s.e} °C, parsel kering 20 °C, parsel jenuh 24 °C. `;return n+(s.e<0?'**Inversi!** Makin tinggi makin hangat, jadi udara dan polusi tertahan di bawah.':s.e>10?'**Labil mutlak.** Kedua parsel lebih hangat dari sekitarnya, jadi terus naik.':s.e===10||s.e===6?'Salah satu parsel sama hangat dengan sekitarnya, jadi ia diam (netral).':s.e>6?'**Labil bersyarat.** Hanya parsel jenuh yang terus naik.':'**Stabil mutlak.** Kedua parsel lebih dingin, jadi turun lagi.')},
 capai:[['Buat atmosfer labil mutlak',s=>s.e>10],['Buat atmosfer labil bersyarat',s=>s.e>6&&s.e<10],['Buat lapisan inversi',s=>s.e<0]],
 ket:'Suhu awal di permukaan 30 °C. Laju jenuh dianggap tetap 6 °C/km, padahal di alam berubah dengan suhu.'});

{const es=T=>6.11*Math.pow(10,7.5*T/(237.3+T)),D=s=>Math.min(s.d,s.T);
SIM.embun=simu({n:'embun',j:'Simulasi 2: Gelas Uap Air',t:'Tinggi gelas adalah daya tampung udara, isinya adalah uap yang ada. Atur suhu dan titik embunnya.',h:230,
 geser:[['T','Suhu udara',10,35,1,30,v=>v+' °C'],['d','Titik embun',0,30,1,10,v=>v+' °C']],
 gambar(x,W,H,s,t){kotak(x,0,0,W,H,'#e8f1f4');const k=(H-50)/56.2,b=H-16,X=W*.5-55,h=es(s.T)*k,u=es(D(s))*k;kotak(x,X,b-u,110,u,'#7fb7c9');garis(x,'#14302e',3,[[X,b-h],[X,b],[X+110,b],[X+110,b-h]]);tulis(x,'daya tampung',W*.5,b-h-8);
  if(s.d>=s.T)for(let i=0;i<12;i++){const p=(t*.5+i*.37)%1;bulat(x,X+118+(i*31%70),40+p*(b-50),3.5,'#14708c')}tulis(x,s.d>=s.T?'mengembun!':nf(es(D(s)))+' hPa',W*.5,b-10)},
 baca(s){const r=es(D(s))/es(s.T)*100;return `Uap yang ada ${nf(es(D(s)))} hPa, daya tampung ${nf(es(s.T))} hPa. RH = **${nf(r,0)}%**.`+(s.d>=s.T?' Udara sudah jenuh, embun dan kabut mulai terbentuk.':'')},
 capai:[['Buat udara 30 °C dengan titik embun 20 °C',s=>s.T===30&&s.d===20],['Dinginkan atau lembapkan udara sampai jenuh',s=>s.d>=s.T]],
 ket:'Titik embun tidak bisa melebihi suhu udara. Kalau digeser lebih tinggi, kelebihan uapnya mengembun.'})}
