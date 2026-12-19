/* --- simulasi Level 23 (O3) --- */
{const tahap=s=>s.t<35?0:s.t<=75?1:2;
SIM.atol=simu({n:'atol',j:'Simulasi 1: Pulau yang Tenggelam',t:'Majukan waktunya. Pulaunya turun, karangnya tumbuh ke atas mengejar cahaya.',h:240,
 geser:[['t','Waktu',0,100,1,8,v=>v<35?'awal':v<=75?'pertengahan':'akhir']],
 gambar(x,W,H,s,t,dt){s.q=(s.q===undefined?s.t:s.q)+(s.t-(s.q===undefined?s.t:s.q))*Math.min(1,dt*5);const L=84,X=W/2,w=Math.min(W*.44,190),sink=s.q/100*(H-L-64+62),top=L-58+sink;kotak(x,0,0,W,H,'#cfe6ee');kotak(x,0,L,W,H,'#14708c');
  const P=y=>(y-top)/(H-L+58)*w;/* setengah lebar gunung pada ketinggian y */
  const a=[];for(let y=top;y<=H+4;y+=4)a.push([X+P(y),y]);const b=a.map(p=>[2*X-p[0],p[1]]).reverse();const awal=(58/((H-L)+58))*w;
  [1,-1].forEach(k=>{const c=[[X+k*Math.max(6,awal-4),L+2],[X+k*(awal+20),L+2]];for(let y=L+14;y<=Math.min(H,L+2+sink+26);y+=6)c.push([X+k*(awal+20+(y-L)*.18),y]);const d=Math.min(H,L+2+sink+26);for(let y=d;y>=L+8;y-=6)c.push([X+k*Math.max(awal-4,Math.min(P(y),awal+20+(y-L)*.18)),y]);poli(x,'#e2603f',c)});
  poli(x,'#8a5430',a.concat(b));if(top<L-14)poli(x,'#24704f',[[X,top],[X+P(L-12),L-12],[X-P(L-12),L-12]]);garis(x,'#fff',1.5,[[0,L],[W,L]]);if(tahap(s)===2)tulis(x,'laguna',X,L+22,'#fff');tulis(x,'muka laut',8,L-8,'#14302e','left')},
 baca:s=>['**Terumbu tepi.** Karang menempel di pinggir pulau.','**Terumbu penghalang.** Pulau mengecil, dan ada laguna di antara pulau dan karang.','**Atol.** Pulaunya sudah tenggelam, tersisa cincin karang mengelilingi laguna.'][tahap(s)],
 capai:[['Buat terumbu penghalang',s=>tahap(s)===1],['Buat atol',s=>tahap(s)===2]],
 ket:'Teori subsidensi Darwin. Di alam, prosesnya berlangsung jutaan tahun. Jingga = karang, cokelat = gunung api.'})}

{const P=[[0,20],[24,160],[38,3000],[50,4100],[54,4600],[70,5000],[77,2500],[84,4900],[89,5400],[93,10200],[97,3500],[100,900]],d=q=>{let i=1;while(P[i][0]<q&&i<P.length-1)i++;const a=P[i-1],b=P[i];return a[1]+(b[1]-a[1])*(q-a[0])/(b[0]-a[0])},N=q=>q<=24?['Paparan benua','Landai dan dangkal. Dulu daratan saat zaman es.']:q<=38?['Lereng benua','Lebih curam, sering dipotong ngarai bawah laut.']:q<=51?['Tinggian benua','Kipas endapan turbidit di kaki lereng.']:q<=70?['Dataran abisal','Permukaan paling datar di Bumi.']:q<=83?['Punggungan','Kerak samudra baru terbentuk di sini.']:q<90?['Lantai samudra','Kerak tua yang menuju palung.']:q<=96?['Palung','Lempeng menunjam di sini. Tempat terdalam.']:['Lereng busur','Naik lagi ke arah busur kepulauan.'];
SIM.selam=simu({n:'sel',j:'Simulasi 2: Tur Kapal Selam',t:'Jalankan kapal selam dari pantai ke laut dalam. Bentuk dasar lautnya apa saja?',h:250,
 geser:[['x','Posisi kapal',0,100,1,6,v=>v<25?'dekat pantai':v<72?'laut lepas':'jauh sekali']],
 gambar(x,W,H,s,t,dt){const Y=q=>34+q/11000*(H-54);s.q=(s.q===undefined?s.x:s.q)+(s.x-(s.q===undefined?s.x:s.q))*Math.min(1,dt*4);kotak(x,0,0,W,34,'#cfe6ee');const g=x.createLinearGradient(0,34,0,H);g.addColorStop(0,'#3f9db5');g.addColorStop(.45,'#14506e');g.addColorStop(1,'#06141c');kotak(x,0,34,W,H,g);const a=[[0,H]];for(let i=0;i<=100;i++)a.push([i/100*W,Y(d(i))]);a.push([W,H]);poli(x,'#8a5430',a);
  const X=jepit(s.q/100*W,20,W-20),y=Math.max(38,Y(d(s.q))-15);garis(x,'rgba(255,255,255,.4)',1,[[X,34],[X,y]],[4,4]);x.beginPath();x.ellipse(X,y,17,8,0,0,7);x.fillStyle='#f0ad2c';x.fill();kotak(x,X-4,y-13,8,7,'#f0ad2c');bulat(x,X+7,y-1,3,'#14302e');tulis(x,nf(Math.round(d(s.x)/50)*50,0)+' m',W/2,20)},
 baca:s=>{const n=N(s.x);return `**${n[0]}**, dalamnya ±${nf(Math.round(d(s.x)/50)*50,0)} m. ${n[1]}`},
 capai:[['Temukan tinggian benua',s=>N(s.x)[0]==='Tinggian benua'],['Temukan dataran abisal',s=>N(s.x)[0]==='Dataran abisal'],['Temukan palung',s=>N(s.x)[0]==='Palung']],
 ket:'Profil contoh, bukan samudra tertentu. Kemiringannya sangat diperbesar supaya bentuknya terlihat.'})}
