/* --- simulasi Level 16 (A2) --- */
SIM.orbit=simu({n:'orbit',j:'Simulasi 1: Bengkel Orbit',t:'Atur ukuran dan kelonjongan orbit. Perhatikan kapan planetnya ngebut. Satu detik di sini = satu tahun.',h:270,
 geser:[['a','Sumbu semi-mayor a',1,10,.5,2,v=>nf(v)+' SA'],['e','Eksentrisitas e',0,.9,.05,.2,v=>nf(v,2)]],
 gambar(x,W,H,s,t,dt){langit(x,W,H);const A=Math.min(W/2-20,H/2-14)*Math.sqrt(s.a/10),b=A*Math.sqrt(1-s.e*s.e),X=W/2,Y=H/2,F=X-A*s.e;s.M=((s.M||0)+dt*2*Math.PI/Math.pow(s.a,1.5))%(2*Math.PI);let E=s.M+s.e*Math.sin(s.M);for(let i=0;i<12;i++)E-=(E-s.e*Math.sin(E)-s.M)/(1-s.e*Math.cos(E));
  x.beginPath();x.ellipse(X,Y,A,b,0,0,7);x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1.5;x.stroke();const P=[X-A*Math.cos(E),Y+b*Math.sin(E)];garis(x,'rgba(240,173,44,.6)',1.5,[[F,Y],P]);bulat(x,F,Y,Math.min(10,4+A*.08),'#f0ad2c');bulat(x,...P,7,'#7fb7c9','#fff')},
 baca:s=>`T = √(${nf(s.a)}³) = **${nf(Math.pow(s.a,1.5))} tahun**. Perihelion ${nf(s.a*(1-s.e),2)} SA, aphelion ${nf(s.a*(1+s.e),2)} SA. Di perihelion ${nf((1+s.e)/(1-s.e))} kali lebih cepat daripada di aphelion.`,
 capai:[['Buat orbit berperiode 8 tahun',s=>s.a===4],['Buat komet dengan perihelion 1 SA dan aphelion 7 SA',s=>s.a===4&&Math.abs(s.e-.75)<.01]],
 ket:'Ukuran orbit di gambar memakai skala akar, supaya orbit kecil tetap kelihatan.'});

{const f=s=>s.u/29.53*2*Math.PI,nama=u=>u<1||u>28.5?'Bulan baru':u<6.5?'Sabit awal':u<8.5?'Kuartir awal':u<13.8?'Cembung awal':u<15.8?'Purnama':u<21?'Cembung akhir':u<23.2?'Kuartir akhir':'Sabit akhir';
SIM.fase=simu({n:'fase',j:'Simulasi 2: Album Foto Bulan',t:'Geser umur Bulan. Kiri: wajah yang kita lihat. Kanan: posisi Bulan mengelilingi Bumi, dilihat dari atas kutub utara.',h:230,
 geser:[['u','Umur Bulan',0,29.5,.5,3,v=>nf(v)+' hari']],
 gambar(x,W,H,s){langit(x,W,H);const p=f(s),R=Math.min(66,W*.2),X=W*.27,Y=H/2;bulat(x,X,Y,R,'#2b4644','#8fa9a3');for(let y=-R;y<=R;y++){const w=Math.sqrt(R*R-y*y),c=w*Math.cos(p),a=p<Math.PI?c:-w,b=p<Math.PI?w:-c;if(b-a>.5)kotak(x,X+a,Y+y,b-a,1.2,'#f0dcc4')}
  const E=[W*.7,H/2],r=Math.min(62,W*.17);bulat(x,...E,r,null,'rgba(255,255,255,.4)');bulat(x,...E,12,'#7fb7c9');tulis(x,'Bumi',E[0],E[1]+28,'#fff');const M=[E[0]+r*Math.cos(p),E[1]-r*Math.sin(p)];bulat(x,...M,8,'#2b4644','#fff');x.beginPath();x.arc(M[0],M[1],8,-Math.PI/2,Math.PI/2);x.fillStyle='#f0dcc4';x.fill();[-50,0,50].forEach(d=>panah(x,W-4,H/2+d,W-24,H/2+d,'#f0ad2c',3));tulis(x,'Matahari di kanan',W-8,H-8,'#f0ad2c','right')},
 baca(s){const j=(6+s.u/29.53*24)%24,h=j|0;return `**${nama(s.u)}.** Bagian terang ${nf((1-Math.cos(f(s)))/2*100,0)}%. Terbit sekitar pukul ${String(h).padStart(2,'0')}.${String((j-h)*60|0).padStart(2,'0')}.`},
 capai:[['Temukan kuartir awal',s=>nama(s.u)==='Kuartir awal'],['Temukan purnama',s=>nama(s.u)==='Purnama'],['Temukan kuartir akhir',s=>nama(s.u)==='Kuartir akhir']],
 ket:'Wajah Bulan digambar seperti terlihat dari belahan utara. Dari belahan selatan, kiri dan kanannya terbalik.'})}
