/* --- simulasi Level 11 (M2) --- */
{const sudut=s=>s.l===0?90:s.g===0?0:Math.atan(s.g/100*.8/Math.abs(Math.sin(s.l*Math.PI/180)))*180/Math.PI;
SIM.angin=simu({n:'angin',j:'Simulasi 1: Setir Angin',t:'Tekanan rendah di atas, tekanan tinggi di bawah. Atur lintang dan gesekannya, lalu ikuti arah anginnya.',h:260,
 geser:[['l','Lintang',-60,60,10,20,v=>v?Math.abs(v)+(v>0?'° LU':'° LS'):'ekuator'],['g','Gesekan',0,100,10,20,v=>v?v+'%':'tidak ada']],
 gambar(x,W,H,s,t){kotak(x,0,0,W,H,'#dcebf0');for(let i=0;i<5;i++)garis(x,'#8fa9a3',1.5,[[0,38+i*(H-76)/4],[W,38+i*(H-76)/4]]);tulis(x,'R (tekanan rendah)',W/2,20);tulis(x,'T (tekanan tinggi)',W/2,H-10);
  const a=sudut(s)*Math.PI/180,k=s.l<0?-1:1,dx=Math.cos(a)*k,dy=-Math.sin(a),X=W/2,Y=H/2+8;
  for(let i=0;i<26;i++){const p=((t*55+i*47)%260)-130,q=(i*83%W)-W/2,r=(i*59%(H-90))-(H-90)/2,A=X+q+dx*p,B=Y+r*.9+dy*p;if(B>32&&B<H-28)garis(x,'rgba(255,255,255,.9)',3,[[A,B],[A-dx*14,B-dy*14]])}
  panah(x,X,Y,X,Y-74,'#b23a2e',4);const c=Math.cos(a)*74;if(s.l)panah(x,X,Y,X-dy*c*k,Y+dx*c*k,'#14708c',4);const g=Math.sin(a)*74;if(s.l&&s.g)panah(x,X,Y,X-dx*g,Y-dy*g,'#4c6562',4);panah(x,X,Y,X+dx*96,Y+dy*96,'#f0ad2c',6);bulat(x,X,Y,6,'#14302e')},
 baca(s){const n=s.l>0?'kanan':'kiri';return s.l===0?'Di ekuator Coriolis nol. Angin langsung menuju tekanan rendah.':s.g===0?`**Angin geostropik.** Coriolis (belok ${n}) mengimbangi gradien tekanan, jadi angin sejajar isobar.`:`Gesekan melemahkan Coriolis. Angin memotong isobar sekitar ${nf(sudut(s),0)}° ke arah tekanan rendah.`},
 capai:[['Buat angin geostropik di BBU',s=>s.l>0&&s.g===0],['Buat angin geostropik di BBS',s=>s.l<0&&s.g===0],['Buat angin yang tidak dibelokkan sama sekali',s=>s.l===0],['Buat angin BBU memotong isobar lebih dari 40°',s=>s.l>0&&sudut(s)>40]],
 ket:'Kuning = angin, merah = gradien tekanan, biru = Coriolis, abu-abu = gesekan. Besar gesekannya disederhanakan.'})}

{const T=s=>{const p=s.p/1000,k=Math.min(s.k,s.p)/1000,a=28-10*k-5*(p-k);return [a,a+10*p]};
SIM.fohn=simu({n:'fohn',j:'Simulasi 2: Mesin Angin Fohn',t:'Udara 28 °C naik melewati gunung. Atur tinggi puncak dan ketinggian awan mulai terbentuk.',h:240,
 geser:[['p','Tinggi puncak',1000,3500,100,2000,v=>nf(v,0)+' m'],['k','Awan mulai di',500,2500,100,1500,v=>nf(v,0)+' m']],
 gambar(x,W,H,s,t){kotak(x,0,0,W,H,'#cfe6ee');const b=H-30,k=(b-46)/3500,P=b-s.p*k,K=b-s.k*k,h=X=>b-s.p*k*Math.exp(-Math.pow((X-W/2)/(W*.17),2));const a=[[0,H]];for(let i=0;i<=W;i+=6)a.push([i,h(i)]);a.push([W,H]);
  garis(x,'#14708c',1.5,[[0,K],[W,K]],[6,5]);if(s.k<s.p){for(let i=0;i<5;i++)bulat(x,W*.5-12-i*15,Math.min(K-4,P+10+i*(K-P)*.2),17,'#f6f8f8');for(let i=0;i<10;i++){const q=(t*1.4+i*.31)%1,X=W*.5-14-i*8,Y=K+q*40;if(Y<h(X))garis(x,'#14708c',2,[[X,Y],[X-3,Y+8]])}}
  poli(x,'#8a5430',a);for(let i=0;i<9;i++){const X=((t*46+i*W/9)%W);bulat(x,X,h(X)-11,5,X<W/2?'#14708c':'#b23a2e')}
  const [u,v]=T(s);tulis(x,'28 °C',8,H-9,'#fff','left');tulis(x,nf(v)+' °C',W-8,H-9,'#fff','right');tulis(x,nf(u)+' °C',W/2,Math.max(16,P-24))},
 baca(s){const [u,v]=T(s);return s.k<s.p?`Di puncak ${nf(u)} °C, lalu turun menjadi **${nf(v)} °C**. Lebih panas ${nf(v-28)} °C daripada awalnya, dan lebih kering.`:'Udara tidak sempat jenuh. Tanpa hujan, suhunya kembali **28 °C**. Tidak ada efek fohn.'},
 capai:[['Buat udara tiba di seberang bersuhu 38 °C',s=>s.p-s.k===2000],['Buat udara menyeberang tanpa efek fohn',s=>s.k>=s.p]],
 ket:'Laju kering 10 °C/km dan laju jenuh 5 °C/km. Semua air dianggap jatuh sebagai hujan.'})}
