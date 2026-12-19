/* --- simulasi Level 15 (A1) --- */
const langit=(x,W,H,n=50)=>{kotak(x,0,0,W,H,'#10262f');for(let i=0;i<n;i++)bulat(x,(i*97.3)%W,(i*61.7)%H,.6+i%3*.4,'rgba(255,255,255,.65)')};
{const J={mars:1.52,venus:.723},el=s=>{const r=J[s.p],a=s.a*Math.PI/180,X=r*Math.cos(a)-1,Y=r*Math.sin(a);return Math.atan2(Math.abs(Y),-X)*180/Math.PI};
SIM.konfigurasi=simu({n:'konf',j:'Simulasi 1: Sudut Pandang Bumi',t:'Geser planetnya mengelilingi Matahari. Perhatikan sudut planet–Bumi–Matahari, yaitu elongasinya.',h:270,
 pil:[['p','Planet',[['mars','Mars'],['venus','Venus']]]],geser:[['a','Posisi planet',0,180,1,100,v=>v+'°']],
 gambar(x,W,H,s){langit(x,W,H);const X=W/2,Y=H/2,k=72,r=J[s.p]*k,a=s.a*Math.PI/180,P=[X+r*Math.cos(a),Y-r*Math.sin(a)],E=[X+k,Y];[k,r].forEach(q=>bulat(x,X,Y,q,null,'rgba(255,255,255,.45)'));garis(x,'#b23a2e',2.5,[[X,Y],E,P]);bulat(x,X,Y,13,'#f0ad2c');bulat(x,...E,8,'#7fb7c9','#fff');bulat(x,...P,7,s.p==='mars'?'#d9763f':'#f0dcc4','#fff');tulis(x,'Matahari',X,Y+30,'#fff');tulis(x,'Bumi',E[0],Y+24,'#fff')},
 baca(s){const e=el(s),m=s.p==='mars';return `Elongasi **${nf(e,0)}°**. `+(m?s.a<=2?'**Oposisi!** Mars terdekat, paling terang, dan terlihat sepanjang malam.':e<2?'Konjungsi. Mars tersembunyi di balik Matahari.':Math.abs(e-90)<3?'Kuadratur, sudutnya siku-siku.':'Mars terlihat sebagian malam.':e>46.2?'**Elongasi maksimum!** Waktu terbaik melihat Venus.':e<2?s.a<90?'Konjungsi dalam. Venus ada di antara Bumi dan Matahari.':'Konjungsi luar. Venus di balik Matahari.':'Venus tidak pernah jauh dari Matahari di langit.')},
 capai:[['Tempatkan Mars pada posisi oposisi',s=>s.p==='mars'&&s.a<=2],['Cari elongasi maksimum Venus',s=>s.p==='venus'&&el(s)>46.2]],
 ket:'Orbit dianggap lingkaran sempurna, sehingga elongasi maksimum Venus di sini ±46°. Ukuran benda tidak sesuai skala.'})}

SIM.komet=simu({n:'komet',j:'Simulasi 2: Menata Ekor Komet',t:'Geser komet sepanjang orbitnya. Ke mana ekornya menunjuk?',h:250,
 geser:[['f','Posisi di orbit',5,95,1,20,v=>v<48?'mendekat':v>52?'menjauh':'perihelion']],
 gambar(x,W,H,s){langit(x,W,H);const a=Math.min(W*.32,170),b=Math.min(a*.62,84),X=W*.6,Y=H/2,c=Math.sqrt(a*a-b*b),F=X-c,E=(s.f-50)/50*Math.PI,P=[X-a*Math.cos(E),Y-b*Math.sin(E)];x.beginPath();x.ellipse(X,Y,a,b,0,0,7);x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=1.5;x.stroke();bulat(x,F,Y,12,'#f0ad2c');
  const dx=P[0]-F,dy=P[1]-Y,r=Math.hypot(dx,dy),u=[dx/r,dy/r],L=jepit(3600/r,14,78),v=[a*Math.sin(E),-b*Math.cos(E)],q=Math.hypot(...v),g=[v[0]/q,v[1]/q];
  x.beginPath();x.moveTo(P[0],P[1]);x.quadraticCurveTo(P[0]+u[0]*L*.6,P[1]+u[1]*L*.6,P[0]+u[0]*L*.85-g[0]*L*.5,P[1]+u[1]*L*.85-g[1]*L*.5);x.strokeStyle='#e3c39c';x.lineWidth=7;x.lineCap='round';x.stroke();x.lineCap='butt';garis(x,'#7fb7c9',4,[P,[P[0]+u[0]*L,P[1]+u[1]*L]]);bulat(x,...P,7,'#fff');panah(x,P[0]+g[0]*12,P[1]+g[1]*12,P[0]+g[0]*38,P[1]+g[1]*38,'#b23a2e',3)},
 baca:s=>s.f>=49&&s.f<=51?'**Perihelion.** Komet paling dekat dengan Matahari, ekornya paling panjang.':s.f<49?'Komet mendekat. Ekornya menjauhi Matahari, jadi tertinggal di belakang.':'Komet menjauh. Ekornya tetap menjauhi Matahari, jadi sekarang **mendahului** kometnya.',
 capai:[['Bawa komet ke perihelion',s=>s.f>=49&&s.f<=51],['Buat ekor komet mendahului kepalanya',s=>s.f>=58&&s.f<=90]],
 ket:'Biru = ekor ion, krem = ekor debu, merah = arah gerak komet. Bentuknya disederhanakan.'});
