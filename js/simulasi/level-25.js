/* --- simulasi Level 25 (O5) --- */
{const G=9.8,/* panjang gelombang dari hubungan dispersi, dicari dengan membagi dua */
 pj=s=>{const L0=G*s.T*s.T/(2*Math.PI);let a=.1,b=L0;for(let i=0;i<40;i++){const m=(a+b)/2;m>L0*Math.tanh(2*Math.PI*s.d/m)?b=m:a=m}return (a+b)/2},dalam=s=>s.d>.78*s.T*s.T,dangkal=s=>s.d<.078*s.T*s.T;/* L laut dalam = 1,56 T² */
SIM.ombak=simu({n:'omb',j:'Simulasi 1: Mengintip Bawah Ombak',t:'Atur periode dan kedalaman. Lihat seberapa dalam gerakan ombak terasa.',h:250,
 geser:[['T','Periode',4,14,1,6,v=>v+' detik'],['d','Kedalaman',2,200,1,20,v=>v+' m']],
 gambar(x,W,H,s,t){const Y=46,p=.92,v=Math.max(p,64/s.d),L=pj(s),k=2*Math.PI/L,w=2*Math.PI/s.T*1.6,D=Y+s.d*v,f=X=>k*X/p-w*t;kotak(x,0,0,W,H,'#e8f1f4');const a=[[0,D]];for(let X=0;X<=W+4;X+=4)a.push([X,Y-6*Math.cos(f(X))]);a.push([W,D]);poli(x,'#7fb7c9',a);kotak(x,0,D,W,H-D,'#b79a73');
  for(let y=Y+10;y<D-3;y+=16)for(let X=20;X<W;X+=34){const z=(y-Y)/v,n=Math.min(k*s.d,30),q=Math.min(k*Math.max(0,s.d-z),30),A=Math.min(13,7*Math.cosh(q)/Math.sinh(n)),B=Math.min(7,7*Math.sinh(q)/Math.sinh(n));x.beginPath();x.ellipse(X,y,A,B,0,0,7);x.strokeStyle='rgba(20,80,110,.35)';x.lineWidth=1;x.stroke();bulat(x,X-A*Math.sin(-f(X)),y-B*Math.cos(f(X)),2.6,'#14506e')}
  if(dalam(s)){const y=Y+L/2*v;garis(x,'#b23a2e',2,[[0,y],[W,y]],[6,4]);tulis(x,'L/2',W-8,y-6,'#b23a2e','right')}},
 baca(s){const L=pj(s);return `Panjang gelombang **${nf(L,0)} m**, kecepatan **${nf(L/s.T)} m/s**. `+(dalam(s)?'**Perairan dalam:** dasar laut tidak merasakan ombaknya.':dangkal(s)?'**Perairan dangkal:** gerak airnya gepeng, dan kecepatannya mendekati √(g d).':'Perairan **transisi:** ombaknya mulai merasakan dasar laut.')},
 capai:[['Buat ombak berperiode 10 detik di perairan dalam',s=>s.T===10&&dalam(s)],['Bawa ombak 10 detik itu ke perairan dangkal',s=>s.T===10&&dangkal(s)]],
 ket:'Titik = partikel air. Tinggi ombak, lebar putaran, dan kedalaman air dangkal diperbesar supaya terlihat. Batas dalam dan dangkal dihitung dari panjang gelombang di laut dalam.'})}

SIM.ripcurrent=simu({n:'rip',j:'Simulasi 2: Lolos dari Arus Balik',t:'Kamu (titik kuning) terseret rip current. Pilih caramu berenang dan lihat akibatnya.',h:270,
 pil:[['a','Cara berenang',[['diam','Mengapung'],['pantai','Ke pantai'],['sejajar','Sejajar pantai']]]],
 gambar(x,W,H,s,t,dt){const X=W/2,B=H-46,R=32,mulai=()=>{s.x=0;s.y=B-34;s.e=100;s.lelah=s.darat=false};if(s.y===undefined){mulai();s.p=s.a}if(s.a!==s.p){if(s.lelah||s.darat)mulai();s.p=s.a}
  s.luar=s.x>R+6;if(!s.lelah&&!s.darat){if(s.a==='sejajar'){s.x=Math.min(R+34,s.x+30*dt);s.e=Math.max(20,s.e-4*dt)}if(s.a==='pantai'){s.y+=(s.luar?60:12)*dt;if(!s.luar)s.e-=34*dt}if(s.e<=0){s.e=0;s.lelah=true}}
  if(!s.luar&&!s.darat)s.y-=22*dt;s.y=Math.max(52,s.y);if(s.luar&&s.y>=B+10){s.y=B+10;s.darat=true}
  kotak(x,0,0,W,H,'#14708c');kotak(x,0,B,W,H-B,'#e3c39c');for(let i=0;i<4;i++){const y=B-118+i*28+Math.sin(t*1.4+i)*4;[[8,X-R-8],[X+R+8,W-8]].forEach(q=>{x.lineCap='round';garis(x,'rgba(255,255,255,.85)',6,[[q[0]+i%2*10,y],[q[1]-(i+1)%2*8,y]]);x.lineCap='butt'})}
  kotak(x,X-R,34,2*R,B-34,'rgba(20,80,110,.55)');for(let i=0;i<4;i++){const y=B-((t*26+i*46)%(B-60));panah(x,X-18,y,X-18,y-20,'rgba(255,255,255,.55)',2)}
  bulat(x,X+s.x,s.y,9,s.lelah?'#b9c8c2':'#f0ad2c','#fff');kotak(x,12,12,90,9,'rgba(255,255,255,.35)');kotak(x,12,12,.9*s.e,9,s.e<35?'#e2603f':'#8ee09a');tulis(x,'tenaga',12,36,'#fff','left');tulis(x,'laut lepas',W-10,22,'#fff','right');tulis(x,'pantai',12,H-16,'#14302e','left')},
 baca:s=>s.lelah?'**Tenagamu habis.** Arusnya lebih kuat daripada kamu. Pilih cara lain untuk mencoba lagi.':s.darat?'**Selamat sampai di pantai!** Keluar dari arus dulu, baru kembali.':s.luar?'**Kamu sudah keluar dari arus.** Sekarang aman untuk berenang ke pantai.':s.a==='pantai'?'Kamu berenang ke pantai, tapi arus tetap menyeretmu ke laut.':s.a==='sejajar'?'Kamu bergerak ke samping, menuju tepi arus.':'Arus menyeretmu menjauh dari pantai.',
 capai:[['Lihat akibatnya kalau melawan arus',s=>s.lelah],['Keluar dari arus dengan berenang sejajar pantai',s=>s.luar&&s.a==='sejajar'],['Kembali ke pantai dengan selamat',s=>s.darat]],
 ket:'Dilihat dari atas. Celah tanpa buih di antara ombak pecah adalah tanda rip current. Di pantai sungguhan, ikuti petunjuk penjaga pantai.'});

{const K=s=>Math.cos(4*Math.PI*s.u/29.53),besar=s=>K(s)>.97,kecil=s=>K(s)<-.97;
SIM.pasut=simu({n:'pst',j:'Simulasi 3: Bulan Menarik Laut',t:'Geser umur Bulan. Kapan beda pasang dan surutnya paling besar?',h:290,
 geser:[['u','Umur Bulan',0,29.5,.5,4,v=>nf(v)+' hari']],
 gambar(x,W,H,s,t){langit(x,W,H);const X=W*.4,Y=86,q=2*Math.PI*s.u/29.53,S=.46,a=[];for(let i=0;i<60;i++){const f=i*Math.PI/30,r=33+7*(Math.cos(2*(f-q))+S*Math.cos(2*f));a.push([X+r*Math.cos(f),Y-r*Math.sin(f)])}bulat(x,X,Y,66,null,'rgba(255,255,255,.3)');poli(x,'#7fb7c9',a);bulat(x,X,Y,20,'#24704f');bulat(x,X+66*Math.cos(q),Y-66*Math.sin(q),8,'#d9d6cc','#fff');bulat(x,W+14,Y,42,'#f0ad2c');tulis(x,'Bumi',X,Y+5,'#fff');tulis(x,'Matahari',W-34,Y+60,'#f0ad2c');
  const y=226,A=Math.sqrt(1+S*S+2*S*K(s))/(1+S)*42;kotak(x,0,170,W,H-170,'#e8f1f4');garis(x,'#8fa9a3',1.5,[[0,y],[W,y]],[5,4]);const g=[];for(let i=0;i<=W;i+=3)g.push([i,y-A*Math.cos(2*Math.PI*(i/W*48/12.42-t*.15))]);garis(x,'#14708c',3,g);tulis(x,'muka laut selama 48 jam',W/2,H-6)},
 baca:s=>besar(s)?`**Pasang purnama (spring).** Bulan ${s.u>7&&s.u<22?'purnama':'baru'}: tarikan Bulan dan Matahari searah, tunggangnya terbesar.`:kecil(s)?'**Pasang perbani (neap).** Bulan kuartir: tarikannya saling tegak lurus, tunggangnya terkecil.':K(s)>0?'Tunggangnya cukup besar, dekat dengan pasang purnama.':'Tunggangnya cukup kecil, dekat dengan pasang perbani.',
 capai:[['Temukan pasang purnama (tunggang terbesar)',besar],['Temukan pasang perbani (tunggang terkecil)',kecil]],
 ket:'Pasut tipe harian ganda. Tonjolan air sangat dibesarkan, dan ukuran serta jarak benda langit tidak sesuai skala.'})}
