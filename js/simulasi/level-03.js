/* --- simulasi Level 3 (G2) --- */
SIM.bor={j:'Simulasi 1: Cacing Bor',t:'Geser untuk turun ke pusat Bumi. Kolom kiri memakai sifat kimia, kolom kanan memakai sifat fisika.',
 misi:['Berhenti di tempat yang sudah mantel tetapi masih litosfer','Berhenti di lapisan yang cair','Sampai ke inti dalam yang padat'],
 buat(el,selesai){
  el.innerHTML=`<canvas aria-label="Dua kolom lapisan Bumi dengan kendaraan bor di tengah"></canvas><div class="ctl" style="grid-template-columns:1fr"><label>Kedalaman <output id="bO"></output><input type="range" id="b1" min="0" max="1000" value="0"></label></div><div class="read" id="bR"></div>`;
  const a=el.querySelector('#b1'),R=el.querySelector('#bR'),V=[0,110,230,400,690,860,1000],D=[0,35,100,350,2890,5150,6371];let v=0,diam=0,lama='',last='';
  const dalam=q=>{let i=1;while(i<6&&q>V[i])i++;return D[i-1]+(D[i]-D[i-1])*(q-V[i-1])/(V[i]-V[i-1])};
  const K=[['kerak',0,110,'#c99a6b','#14302e'],['mantel',110,690,'#d9763f','#14302e'],['inti',690,1000,'#f0ad2c','#14302e']],F=[['litosfer',0,230,'#8a5430','#fff'],['astenosfer',230,400,'#d9763f','#14302e'],['mesosfer',400,690,'#b23a2e','#fff'],['inti luar',690,860,'#f0ad2c','#14302e'],['inti dalam',860,1000,'#4c6562','#fff']];
  const sifat={litosfer:'kaku dan getas',astenosfer:'padat tetapi plastis',mesosfer:'padat dan lebih kuat','inti luar':'CAIR','inti dalam':'PADAT'};
  kanvas(el,330,(x,W,H,dt,t)=>{v+=(a.value-v)*Math.min(1,dt*5);const y0=30,h=H-y0-8,Y=q=>y0+h*q/1000,kw=(W-74)/2,cari=A=>A.find(l=>v<=l[2])||A[A.length-1],k=cari(K),f=cari(F),d=dalam(v);
   x.fillStyle='#e8f1f4';x.fillRect(0,0,W,H);x.textAlign='center';x.font='600 14px sans-serif';x.fillStyle='#14302e';x.fillText('Kimia',8+kw/2,20);x.fillText('Fisika',W-8-kw/2,20);
   const kol=(A,X,on)=>A.forEach(l=>{x.fillStyle=l[3];x.fillRect(X,Y(l[1]),kw,Y(l[2])-Y(l[1]));x.fillStyle=l[4];x.font=(l===on?'700 ':'500 ')+'14px sans-serif';x.fillText(l[0],X+kw/2,(Y(l[1])+Y(l[2]))/2+5)});
   kol(K,8,k);kol(F,W-8-kw,f);x.strokeStyle='#14302e';x.lineWidth=3;x.strokeRect(9,Y(k[1])+1,kw-2,Y(k[2])-Y(k[1])-2);x.strokeRect(W-7-kw,Y(f[1])+1,kw-2,Y(f[2])-Y(f[1])-2);
   const cx=W/2,cy=Y(v),gy=Math.abs(a.value-v)>2?Math.sin(t*40)*1.5:0;x.fillStyle='#c5d3d0';x.fillRect(cx-9,y0,18,h);x.fillStyle='#14302e';x.fillRect(cx-9,y0,18,cy-y0);
   x.save();x.beginPath();x.rect(cx-29,0,58,H);x.clip();x.fillStyle='#14708c';x.beginPath();x.arc(cx+gy,cy-12,13,0,7);x.fill();x.fillStyle='#fff';x.beginPath();x.arc(cx+gy,cy-14,6,0,7);x.fill();x.fillStyle='#14302e';x.beginPath();x.arc(cx+gy,cy-13,3,0,7);x.fill();x.fillStyle='#6d8a85';x.beginPath();x.moveTo(cx-10+gy,cy-3);x.lineTo(cx+10+gy,cy-3);x.lineTo(cx+gy,cy+9);x.fill();x.restore();
   el.querySelector('#bO').textContent=nf(d,0)+' km';const rho=d<35?'2,7–3,0':d<660?'3,3–4,0':d<2890?'4,4–5,6':d<5150?'9,9–12,2':'12,8–13,1';
   const s=`Menurut kimia: **${k[0]}**. Menurut fisika: **${f[0]}**, ${sifat[f[0]]}. Densitas lapisan: ${rho} g/cm³.`;if(s!==last){R.innerHTML=teks(s);last=s}
   const di=k[0]+f[0];if(di!==lama||Math.abs(a.value-v)>2){lama=di;diam=0}else diam+=dt;
   if(diam>.7){if(di==='mantellitosfer')selesai(0);if(f[0]==='inti luar')selesai(1);if(f[0]==='inti dalam')selesai(2)}})},
 ket:'Tinggi lapisan tidak sesuai skala supaya yang tipis tetap terlihat. Keraknya dianggap kerak benua setebal 35 km.'};

SIM.seismik={j:'Simulasi 2: Detektif Gempa',t:'Pindahkan stasiun pencatat, lalu guncang! Lihat gelombang P (kuning) dan S (putih) mana yang sampai.',
 misi:['Temukan stasiun yang menerima P dan S','Temukan stasiun yang tidak menerima P langsung maupun S','Temukan stasiun jauh yang hanya menerima P'],
 buat(el,selesai){
  el.innerHTML=`<canvas aria-label="Penampang Bumi dengan gempa, jalur gelombang, dan stasiun pencatat"></canvas><div class="ctl" style="grid-template-columns:1fr"><label>Jarak stasiun dari episentrum <output id="eO"></output><input type="range" id="e1" min="20" max="180" step="5" value="50"></label></div><div class="row"><button class="btn" id="eB">Guncang!</button></div><div class="read" id="eR">Atur jarak stasiun, lalu tekan tombol.</div>`;
  const a=el.querySelector('#e1'),R=el.querySelector('#eR');let q=-1;const N=40,rad=g=>g*Math.PI/180,P=(g,r)=>[Math.sin(rad(g))*r,-Math.cos(rad(g))*r],I=.546;
  const lurus=(A,B,n)=>Array.from({length:n+1},(_,i)=>[A[0]+(B[0]-A[0])*i/n,A[1]+(B[1]-A[1])*i/n]);
  const mantel=g=>{const A=P(0,1),B=P(g,1),C=P(g/2,.82*Math.cos(rad(g/2)));return Array.from({length:N+1},(_,i)=>{const u=i/N,w=1-u;return[0,1].map(k=>w*w*A[k]+2*w*u*C[k]+u*u*B[k])})};
  const inti=g=>{const f=(180-g)*.6;return[...lurus(P(0,1),P(f,I),12),...lurus(P(f,I),P(g-f,I),16),...lurus(P(g-f,I),P(g,1),12)]},henti=g=>lurus(P(0,1),P(g*.22,I),N);
  a.oninput=()=>{q=-1;R.innerHTML='Stasiun dipindah. Tekan tombol untuk mengguncang lagi.'};
  el.querySelector('#eB').onclick=()=>{q=0;R.innerHTML='Gempa! Gelombang sedang merambat ...'};
  kanvas(el,370,(x,W,H,dt,t)=>{const g=+a.value,r=Math.min(W*.4,128),cx=W/2,cy=r+28,zona=g<=104?0:g<140?1:2;el.querySelector('#eO').textContent=g+'°';
   x.fillStyle='#0d1430';x.fillRect(0,0,W,H);const bulat=(z,w)=>{x.fillStyle=w;x.beginPath();x.arc(cx,cy,z,0,7);x.fill()};bulat(r,'#8a4a2a');bulat(r*I,'#c9781f');bulat(r*.19,'#4c6562');
   x.font='600 13px sans-serif';x.textAlign='center';x.fillStyle='#fff';x.fillText('mantel',cx,cy+r*.8);x.fillText('inti luar',cx,cy+r*.4);
   const gar=(p,m,w,l,s=1)=>{const n=Math.max(1,Math.min(1,m)*(p.length-1)),j=Math.floor(n);x.strokeStyle=w;x.lineWidth=l;x.beginPath();p.slice(0,j+1).forEach((z,i)=>x[i?'lineTo':'moveTo'](cx+z[0]*r*s,cy+z[1]*r));if(j<p.length-1){const A=p[j],B=p[j+1],u=n-j;x.lineTo(cx+(A[0]+(B[0]-A[0])*u)*r*s,cy+(A[1]+(B[1]-A[1])*u)*r)}x.stroke()};
   [30,55,80,104].forEach(z=>[1,-1].forEach(s=>gar(mantel(z),1,'rgba(240,173,44,.28)',1.5,s)));[142,155,168].forEach(z=>[1,-1].forEach(s=>gar(inti(z),1,'rgba(240,173,44,.28)',1.5,s)));
   const sd=b=>rad(b)-Math.PI/2;x.strokeStyle='#8fb3d9';x.lineWidth=5;x.beginPath();x.arc(cx,cy,r+5,sd(104),sd(140));x.stroke();x.beginPath();x.arc(cx,cy,r+5,sd(220),sd(256));x.stroke();
   if(q>=0){q+=dt/2;const ps=q/1.7;if(zona===0){gar(mantel(g),q,'#f0ad2c',4);gar(mantel(g),ps,'#fff',2)}else{if(zona===2)gar(inti(g),q,'#f0ad2c',4);else{gar(mantel(104),q,'#f0ad2c',3);gar(inti(142),q,'#f0ad2c',3)}gar(henti(g),Math.min(1,ps*2),'#fff',2.5);if(ps>.5){const z=P(g*.22,I);x.strokeStyle='#ff8f7d';x.lineWidth=4;x.beginPath();x.moveTo(cx+z[0]*r-6,cy+z[1]*r-6);x.lineTo(cx+z[0]*r+6,cy+z[1]*r+6);x.moveTo(cx+z[0]*r+6,cy+z[1]*r-6);x.lineTo(cx+z[0]*r-6,cy+z[1]*r+6);x.stroke()}}
    if(q>=2&&q-dt/2<2){R.innerHTML=teks(['**P dan S tiba!** Keduanya hanya lewat mantel yang padat, jadi aman sampai tujuan.','**Sunyi.** Stasiunmu di zona bayangan: P dibelokkan inti, sedangkan S berhenti di inti luar.','**Hanya P yang tiba.** P bisa menembus inti luar yang cair, S tidak bisa.'][zona]);selesai(zona)}}
   const e=P(0,1);x.fillStyle='#ff6b57';x.beginPath();x.arc(cx,cy+e[1]*r,6+Math.sin(t*5)*1.5,0,7);x.fill();x.fillStyle='#fff';x.textAlign='left';x.fillText('gempa',cx+14,cy-r-8);
   const s=P(g,1.06);x.save();x.translate(cx+s[0]*r,cy+s[1]*r);x.rotate(rad(g));x.fillStyle='#6fd0ea';x.beginPath();x.moveTo(-9,0);x.lineTo(9,0);x.lineTo(0,-15);x.fill();x.restore();
   const y=H-30;x.fillStyle='#14302e';x.fillRect(10,y-24,W-20,48);x.strokeStyle='#9fe3c0';x.lineWidth=1.6;x.beginPath();const akhir=q<0?1:Math.min(1,q/2);for(let i=0;i<=200*akhir;i++){const u=i/100;let z=Math.sin(i*1.7)*.8;if(q>=0){if(zona!==1&&u>1)z+=Math.sin(i*1.9)*8*Math.exp(-(u-1)*6);if(zona===0&&u>1.7)z+=Math.sin(i*1.3)*19*Math.exp(-(u-1.7)*5)}x[i?'lineTo':'moveTo'](14+(W-28)*i/200,y+z)}x.stroke();
   if(q>=1&&zona!==1){x.fillStyle='#f0ad2c';x.fillText('P',14+(W-28)*.5-12,y-10)}if(q>=1.7&&zona===0){x.fillStyle='#fff';x.fillText('S',14+(W-28)*.85-12,y-10)}})},
 ket:'Busur biru menandai zona bayangan P, ±104°–140°. Jalur gelombang digambar sederhana. Garis di bawah adalah rekaman stasiunmu.'};

SIM.geodinamo={j:'Simulasi 3: Mesin Magnet Bumi',t:'Atur konveksi inti luar dan rotasi Bumi. Kapan medan magnetnya menyala?',
 misi:['Nyalakan medan magnet sampai kuat','Padamkan lagi dengan menghentikan konveksi, sementara Bumi tetap berotasi'],
 buat(el,selesai){
  el.innerHTML=`<canvas aria-label="Bumi dengan inti luar yang bergerak, garis medan magnet, dan kompas"></canvas><div class="ctl"><label>Konveksi besi cair <output id="mO1"></output><input type="range" id="m1" min="0" max="100" value="10"></label><label>Rotasi Bumi <output id="mO2"></output><input type="range" id="m2" min="0" max="100" value="10"></label></div><div class="read" id="mR"></div>`;
  const a=el.querySelector('#m1'),b=el.querySelector('#m2'),R=el.querySelector('#mR');let B=0,f=0,w=0,nyala=false,last='';const kata=z=>z<5?'berhenti':z<40?'lemah':z<70?'sedang':'kuat';
  kanvas(el,290,(x,W,H,dt,t)=>{const k=a.value/100,o=b.value/100;B+=(k*o-B)*Math.min(1,dt*1.6);f+=dt*k*2.4;w+=dt*o*1.6;el.querySelector('#mO1').textContent=kata(+a.value);el.querySelector('#mO2').textContent=kata(+b.value);
   const cx=W*.42,cy=H/2,r=66;x.fillStyle='#0d1430';x.fillRect(0,0,W,H);
   if(B>.03){x.lineWidth=2;x.strokeStyle=`rgba(111,208,234,${Math.min(1,B*1.4)})`;[1.35,1.75,2.3].forEach(L=>[1,-1].forEach(s=>{x.beginPath();let on=false;for(let i=0;i<=80;i++){const h=Math.PI*i/80,z=L*Math.sin(h)**2;if(z<1){on=false;continue}const X=cx+s*z*Math.sin(h)*r,Y=cy-z*Math.cos(h)*r;x[on?'lineTo':'moveTo'](X,Y);on=true}x.stroke()}))}
   const bulat=(z,c)=>{x.fillStyle=c;x.beginPath();x.arc(cx,cy,z,0,7);x.fill()};bulat(r,'#8a4a2a');bulat(r*.66,'#e08a24');
   x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.clip();x.fillStyle='rgba(255,255,255,.3)';for(let i=0;i<6;i++){const h=w+i*1.047,c=Math.cos(h);if(c>0){x.beginPath();x.ellipse(cx+Math.sin(h)*r*.83,cy+(i%2?1:-1)*r*.52,5*c+1,6,0,0,7);x.fill()}}x.restore();
   for(let i=0;i<6;i++){const h=i*1.047,X=cx+Math.cos(h)*r*.45,Y=cy+Math.sin(h)*r*.45;for(let j=0;j<4;j++){const z=f*(i%2?1:-1)+j*1.571;x.fillStyle=j%2?'#ffe2a0':'#b23a2e';x.beginPath();x.arc(X+Math.cos(z)*8,Y+Math.sin(z)*8,2.3,0,7);x.fill()}}
   bulat(r*.24,'#4c6562');x.strokeStyle='rgba(255,255,255,.6)';x.lineWidth=1.5;x.setLineDash([4,4]);x.beginPath();x.moveTo(cx,cy-r-16);x.lineTo(cx,cy-r);x.moveTo(cx,cy+r);x.lineTo(cx,cy+r+16);x.stroke();x.setLineDash([]);
   const qx=W-48,qy=H-62,ac=Math.max(0,1-B*3.5),g=Math.sin(t*1.7)*2.6*ac+Math.sin(t*2.9)*1.3*ac;x.fillStyle='#fff';x.beginPath();x.arc(qx,qy,30,0,7);x.fill();x.save();x.translate(qx,qy);x.rotate(g);x.fillStyle='#b23a2e';x.beginPath();x.moveTo(-5,0);x.lineTo(5,0);x.lineTo(0,-23);x.fill();x.fillStyle='#4c6562';x.beginPath();x.moveTo(-5,0);x.lineTo(5,0);x.lineTo(0,23);x.fill();x.restore();x.fillStyle='#fff';x.font='600 13px sans-serif';x.textAlign='center';x.fillText('kompas',qx,qy+48);
   const s=B>.5?'**Medan magnet kuat!** Besi cair bergolak, Bumi berputar, kompas menunjuk mantap.':B>.12?'Medan magnetnya ada, tapi masih lemah.':k<.05&&o>=.5?'Bumi berotasi, tetapi besinya diam. **Geodinamo mati**, kompas bingung.':o<.05&&k>=.5?'Besi bergolak, tetapi Bumi tidak berotasi. Geodinamonya tidak jalan.':'Hampir tidak ada medan magnet. Geodinamo butuh konveksi dan rotasi sekaligus.';if(s!==last){R.innerHTML=teks(s);last=s}
   if(B>.5){nyala=true;selesai(0)}if(nyala&&k<.05&&o>=.5&&B<.05)selesai(1)})},
 ket:'Model sederhana untuk melihat hubungannya saja. Perubahan medan magnet yang sebenarnya tidak secepat ini.'};
