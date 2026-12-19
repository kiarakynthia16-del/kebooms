/* --- simulasi Level 24 (O4) --- */
{const C={pas:4300,atl:5000},larut=s=>s.c==='kapur'&&s.z>C[s.o];
SIM.ccd=simu({n:'ccd',j:'Simulasi 1: Hujan Cangkang',t:'Cangkang plankton berjatuhan ke dasar laut. Atur kedalaman dasarnya, lalu lihat siapa yang selamat.',h:260,
 pil:[['o','Samudra',[['pas','Pasifik'],['atl','Atlantik']]],['c','Cangkang',[['kapur','Kapur'],['silika','Silika']]]],geser:[['z','Kedalaman dasar laut',1000,6000,100,3000,v=>nf(v,0)+' m']],
 gambar(x,W,H,s,t,dt){const Y=z=>14+z/6400*(H-30),g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3f9db5');g.addColorStop(1,'#0b2230');kotak(x,0,0,W,H,g);s.q=(s.q||s.z)+(s.z-(s.q||s.z))*Math.min(1,dt*5);const d=Y(s.q),c=Y(C[s.o]),k=s.c==='kapur';
  for(let i=0;i<44;i++){const y=(t*34+(i*.7549%1)*(H+10))%(H+10),X=(i*.5698%1)*W;if(y<d-3){let r=3.4;if(k&&y>c-22)r*=jepit(1-(y-c+22)/44,0,1);if(r>.3)k?bulat(x,X,y,r,'#fff'):poli(x,'#f0ad2c',[[X,y-r-1],[X+r+1,y],[X,y+r+1],[X-r-1,y]])}}
  kotak(x,0,d,W,H-d,'#7a4a35');if(!larut(s))kotak(x,0,d,W,7,k?'#fff':'#f0ad2c');garis(x,'#f3b0a8',2,[[0,c],[W,c]],[7,5]);tulis(x,'CCD '+(s.o==='pas'?'Pasifik':'Atlantik'),8,d<c+8?c+18:c-7,'#fff','left')},
 baca:s=>larut(s)?'**Larut semua.** Dasarnya di bawah CCD, jadi tersisa lempung abisal.':s.c==='silika'?'**Bertahan.** Cangkang silika tidak larut seperti kapur, jadi terbentuk ooze silikaan.':'**Mengendap.** Dasarnya di atas CCD, jadi tertutup ooze gampingan yang putih.',
 capai:[['Lenyapkan cangkang kapur di Pasifik',s=>s.o==='pas'&&larut(s)],['Selamatkan cangkang kapur di Atlantik, di dasar sedalam 4.500 m atau lebih',s=>s.o==='atl'&&s.c==='kapur'&&!larut(s)&&s.z>=4500],['Buat endapan cangkang yang bertahan di 5.500 m atau lebih',s=>s.c==='silika'&&s.z>=5500]],
 ket:'CCD dianggap 4.300 m di Pasifik dan 5.000 m di Atlantik. Kedalaman sebenarnya berbeda di tiap tempat.'})}

{const I=(a,z)=>{let i=1;while(a[i][0]<z&&i<a.length-1)i++;const p=a[i-1],q=a[i],f=(z-p[0])/(q[0]-p[0]),u=f*f*(3-2*f);return p[1]+(q[1]-p[1])*u},O=[[0,.92],[100,.88],[800,.14],[2500,.55],[4000,.62]],N=[[0,.04],[100,.08],[900,.9],[2500,.8],[4000,.78]],K=[[0,.3],[100,.34],[1000,.84],[2500,.9],[4000,.9]],kat=v=>v<.25?'rendah':v<.7?'sedang':'tinggi';
SIM.profil=simu({n:'prof',j:'Simulasi 2: Ember Pengambil Contoh',t:'Turunkan botol contoh air. Bandingkan oksigen dan haranya di tiap kedalaman.',h:270,
 geser:[['z','Kedalaman',0,4000,50,2000,v=>nf(v,0)+' m']],
 gambar(x,W,H,s,t,dt){const Y=z=>34+Math.sqrt(z/4000)*(H-52),g=x.createLinearGradient(0,0,0,H);g.addColorStop(0,'#3f9db5');g.addColorStop(1,'#0b2230');kotak(x,0,0,W,H,g);const X=v=>64+v*(W-84);s.q=(s.q===undefined?s.z:s.q)+(s.z-(s.q===undefined?s.z:s.q))*Math.min(1,dt*5);
  [[O,'#fff'],[N,'#8ee09a'],[K,'#f0ad2c']].forEach(c=>{const a=[];for(let i=0;i<=80;i++){const z=4000*i*i/6400;a.push([X(I(c[0],z)),Y(z)])}garis(x,c[1],3,a);bulat(x,X(I(c[0],s.q)),Y(s.q),6,c[1],'#14302e')});garis(x,'rgba(255,255,255,.6)',1.5,[[40,Y(s.q)],[W-8,Y(s.q)]],[4,4]);garis(x,'#14302e',2,[[26,0],[26,Y(s.q)-12]]);kotak(x,18,Y(s.q)-12,16,24,'#b23a2e');tulis(x,'sedikit',62,18,'#fff','left');tulis(x,'banyak',W-10,18,'#fff','right')},
 baca(s){const z=s.z;return `Oksigen **${kat(I(O,z))}**, hara **${kat(I(N,z))}**, CO₂ **${kat(I(K,z))}**. `+(z>=500&&z<=1000?'Ini lapisan minimum oksigen, tempat bakteri sibuk mengurai.':z<=100?'Fitoplankton menghabiskan hara dan menghasilkan oksigen.':z>1500?'Oksigennya dibawa air dingin dari kutub.':'')},
 capai:[['Temukan lapisan minimum oksigen',s=>s.z>=500&&s.z<=1000],['Temukan air yang paling miskin hara',s=>s.z<=50]],
 ket:'Putih = oksigen, hijau = hara, kuning = CO₂ total. Kurvanya skematis, dan kedalaman memakai skala akar.'})}
