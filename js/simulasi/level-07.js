/* --- simulasi Level 7 (G5) --- */
SIM.sesar=simu({n:'sesar',j:'Simulasi 1: Mesin Patahan',t:'Pilih gaya yang bekerja, lalu besarkan sampai batuannya patah.',
 pil:[['g','Gaya',[['tarik','Tarikan'],['tekan','Tekanan'],['geser','Geseran']]]],geser:[['f','Besar gaya',0,100,1,20,v=>v<50?'belum patah':v+'%']],
 gambar(x,W,H,s,t,dt){const tuju=s.f<50?0:(s.f-50)/50;s.u=(s.u||0)+(tuju-(s.u||0))*Math.min(1,dt*4);kotak(x,0,0,W,H,'#cfe6ee');const c=W/2,lap=['#e3c39c','#c99a6b','#8a5430'],u=s.u;
  if(s.g==='geser'){const d=u*W*.16;[[-d,60,0],[d,130,1]].forEach(([g,y,b])=>{kotak(x,W*.2+g,y,W*.6,62,lap[b]);kotak(x,c-7+g,y,14,62,'#14708c')});panah(x,W*.2,44,W*.2-34,44,'#b23a2e');panah(x,W*.8,212,W*.8+34,212,'#b23a2e');tulis(x,'dilihat dari atas, biru = sungai',c,24)}
  else{const a=s.g==='tarik'?1:-1,d=u*42*a,g=u*22*a;lap.forEach((k,i)=>{const y=70+i*40;poli(x,k,[[20-g,y],[c+30-(y-70)*.5-g,y],[c+30-(y-30)*.5-g,y+40],[20-g,y+40]]);const Y=y+d;poli(x,k,[[c+30-(y-70)*.5+g,Y],[W-20+g,Y],[W-20+g,Y+40],[c+30-(y-30)*.5+g,Y+40]])});
   if(a>0){panah(x,60,40,22,40,'#b23a2e');panah(x,W-60,40,W-22,40,'#b23a2e')}else{panah(x,22,24,60,24,'#b23a2e');panah(x,W-22,24,W-60,24,'#b23a2e')}tulis(x,'footwall',W*.2,96);tulis(x,'hanging wall',W*.78,96+d)}},
 baca:s=>s.f<50?'Batuannya masih menahan gaya. Tambah lagi!':s.f<80?'Mulai patah. Besarkan sedikit lagi supaya jelas.':{tarik:'**Sesar normal.** Batuan ditarik, hanging wall turun.',tekan:'**Sesar naik.** Batuan ditekan, hanging wall naik.',geser:'**Sesar mendatar.** Kedua blok bergeser ke samping, sungainya ikut tergeser.'}[s.g],
 capai:[['Buat sesar normal',s=>s.g==='tarik'&&s.f>=80],['Buat sesar naik',s=>s.g==='tekan'&&s.f>=80],['Buat sesar mendatar',s=>s.g==='geser'&&s.f>=80]],
 ket:'Besar pergeseran diperbesar supaya mudah dilihat.'});

SIM.tebal=simu({n:'tebal',j:'Simulasi 2: Penggaris Lapisan',t:'Ubah dip dan lebar singkapan. Berapa tebal lapisan dan sedalam apa sumurnya?',h:250,
 geser:[['d','Dip δ',5,60,1,15,v=>v+'°'],['w','Lebar singkapan w',50,300,10,120,v=>v+' m']],
 gambar(x,W,H,s){const r=s.d*Math.PI/180,k=W/900,X=W*.12,w=s.w*k,Y=70;kotak(x,0,0,W,Y,'#cfe6ee');kotak(x,0,Y,W,H,'#e3c39c');const m=Math.tan(r);poli(x,'#8a5430',[[X,Y],[X+w,Y],[X+w+900,Y+900*m],[X,Y+900*m]].map((p,i)=>i===3?[X+900,Y+900*m]:p));
  garis(x,'#b23a2e',4,[[X,Y-8],[X+w,Y-8]]);tulis(x,`w = ${s.w} m`,Math.max(60,X+w/2),Y-18);const a=X+w;garis(x,'#f0ad2c',4,[[a,Y],[a-w*Math.sin(r)*Math.sin(r),Y+w*Math.sin(r)*Math.cos(r)]]);garis(x,'#14708c',4,[[a,Y],[a,Y+w*m]]);tulis(x,'kuning = tebal',12,H-32,'#14302e','left');tulis(x,'biru = kedalaman',12,H-12,'#14302e','left')},
 baca:s=>{const r=s.d*Math.PI/180;return `Tebal = ${s.w} × sin ${s.d}° = **${nf(s.w*Math.sin(r),0)} m**. Kedalaman sumur = ${s.w} × tan ${s.d}° = **${nf(s.w*Math.tan(r),0)} m**.`},
 capai:[['Dari singkapan 200 m, dapatkan tebal 100 m',s=>s.w===200&&s.d===30],['Buat kedalaman sumur sama dengan lebar singkapan',s=>s.d===45]],
 ket:'Berlaku untuk tanah datar dan lintasan tegak lurus strike. Sumur dibor di ujung singkapan, searah dip.'});
