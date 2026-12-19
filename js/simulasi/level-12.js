/* --- simulasi Level 12 (M3) --- */
{const L=s=>125*Math.max(0,s.T-s.d);
SIM.lcl=simu({n:'lcl',j:'Simulasi 1: Mencari Dasar Awan',t:'Atur suhu dan titik embun di permukaan. Parsel naik, dan awan mulai terbentuk begitu udaranya jenuh.',h:260,
 geser:[['T','Suhu udara',20,38,1,28,v=>v+' °C'],['d','Titik embun',10,28,1,24,v=>v+' °C']],
 gambar(x,W,H,s,t){kotak(x,0,0,W,H,'#bfdde8');const b=H-24,k=(b-34)/3500,Y=b-L(s)*k;kotak(x,0,b,W,24,'#24704f');for(let i=1;i<4;i++){garis(x,'rgba(20,48,46,.25)',1,[[0,b-i*1000*k],[W,b-i*1000*k]]);tulis(x,i+' km',W-8,b-i*1000*k-4,'#14302e','right')}
  const f=t%4/4,y=b-10-f*(b-30);if(y>Y)bulat(x,W*.34,y,9,'#f0ad2c','#14302e');
  if(L(s)>0){[[-34,16],[-12,24],[14,22],[36,15]].forEach(a=>bulat(x,W*.34+a[0],Y-a[1]*.7,a[1],'#fff'));garis(x,'#b23a2e',2,[[W*.14,Y],[W*.62,Y]],[6,4])}else kotak(x,0,b-26,W,26,'rgba(255,255,255,.75)')},
 baca:s=>L(s)?`Dasar awan = 125 × (${s.T} − ${s.d}) = **${nf(L(s),0)} m**.`:'Udara di permukaan sudah jenuh. Bukan awan yang muncul, melainkan **kabut**.',
 capai:[['Buat dasar awan tepat 1.000 m',s=>L(s)===1000],['Buat dasar awan setinggi 2.500 m atau lebih',s=>L(s)>=2500]],
 ket:'Rumus 125 m per °C adalah pendekatan untuk awan yang tumbuh dari udara permukaan.'})}

{const cocok=s=>s.a==='hangat'?s.b==='garam':s.b==='agi';
SIM.semai=simu({n:'semai',j:'Simulasi 2: Pilot Hujan Buatan',t:'Pilih jenis awan dan bahan semainya. Kalau cocok, butirannya membesar lalu jatuh.',h:230,
 pil:[['a','Awan',[['hangat','Awan hangat'],['dingin','Awan dingin']]],['b','Bahan semai',[['agi','AgI'],['garam','Garam']]]],
 gambar(x,W,H,s,t,dt){kotak(x,0,0,W,H,s.a==='hangat'?'#cfe6ee':'#b3c9dc');const kunci=s.a+s.b;if(s.z!==kunci){s.z=kunci;s.m=0}s.m=Math.min(1,s.m+dt/2);kotak(x,0,H-20,W,20,'#24704f');
  [[.2,30],[.34,40],[.5,46],[.66,40],[.8,30]].forEach(a=>bulat(x,W*a[0],92-a[1]*.3,a[1],'#f3f6f6'));const P=(t*60)%(W+60)-30;poli(x,'#14302e',[[P-18,20],[P+14,18],[P+22,22],[P-14,25]]);for(let i=0;i<6;i++)if(P-i*9>0)bulat(x,P-20-i*8,28+i*5,2,s.b==='garam'?'#fff':'#8a5430');
  const r=2+(cocok(s)?s.m*3.5:0);for(let i=0;i<26;i++){const X=W*.16+(i*97%100)/100*W*.68;let Y=60+i*23%52;if(cocok(s)&&s.m>=1)Y=90+((t*.6+i*.137)%1)*(H-110);if(s.a==='dingin'&&s.b==='agi'&&Y<150){garis(x,'#14708c',1.5,[[X-r,Y],[X+r,Y]]);garis(x,'#14708c',1.5,[[X,Y-r],[X,Y+r]])}else bulat(x,X,Y,r,'#14708c')}
  tulis(x,s.a==='hangat'?'di atas 0 °C':'sekitar −15 °C',W-8,H-6,'#fff','right')},
 baca:s=>cocok(s)?(s.a==='hangat'?'**Hujan!** Garam menarik uap air, tetesnya membesar, lalu bertumbukan dan menyatu.':'**Hujan!** AgI mirip struktur es, jadi kristal es tumbuh lewat proses Bergeron.'):(s.a==='hangat'?'AgI butuh tetes yang lebih dingin dari 0 °C. Di awan hangat ia tidak berguna.':'Untuk awan dingin, yang dibutuhkan adalah inti es. Garam bukan pilihan yang tepat.'),
 capai:[['Turunkan hujan dari awan hangat',s=>s.a==='hangat'&&cocok(s)],['Turunkan hujan dari awan dingin',s=>s.a==='dingin'&&cocok(s)]],
 ket:'Di lapangan hasilnya tidak selalu pasti, dan awan yang potensial harus sudah ada.'})}
