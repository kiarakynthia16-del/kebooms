/* --- simulasi Level 2 (G1) --- */
SIM.nebula={j:'Simulasi 1: Awan yang Berputar',t:'Geser untuk menyusutkan awan gas dan debu. Perhatikan bentuk dan kecepatan putarannya.',
 misi:['Susutkan awan sampai memipih jadi cakram','Kembangkan lagi awannya sampai putarannya kembali pelan'],
 buat(el,selesai){
  el.innerHTML=`<canvas aria-label="Awan gas berputar yang bisa disusutkan"></canvas><div class="ctl" style="grid-template-columns:1fr"><label>Penyusutan awan <output id="nO"></output><input type="range" id="n1" min="0" max="100" value="0"></label></div><div class="read" id="nR"></div>`;
  const a=el.querySelector('#n1'),R=el.querySelector('#nR');let k=0,cakram=false,last='';
  const p=Array.from({length:190},()=>({a:Math.random()*6.283,r:Math.sqrt(Math.random()),z:Math.random()*2-1,w:Math.random()}));
  kanvas(el,240,(x,W,H,dt)=>{k+=(a.value/100-k)*Math.min(1,dt*3);const r=1-.6*k,v=1/r,B=Math.min(W*.44,190),cx=W/2,cy=H/2;
   x.fillStyle='#0d1430';x.fillRect(0,0,W,H);
   const bola=1-k;p.forEach(q=>{q.a+=dt*.35*v/r;const R1=q.r*B*r,X=cx+Math.cos(q.a)*R1,Y=cy+Math.sin(q.a)*R1*(.22+.1*bola)+q.z*bola*Math.sqrt(1-q.r*q.r)*H*.4;q.X=X;q.Y=Y});
   const gambar=d=>p.forEach(q=>{if((Math.sin(q.a)>0)!==d)return;x.globalAlpha=.55+.45*q.w;x.fillStyle=q.w>.6?'#e3b787':q.w>.3?'#b98055':'#8fb3d9';x.beginPath();x.arc(q.X,q.Y,1.6+2.2*q.w,0,7);x.fill()});
   gambar(false);x.globalAlpha=1;const g=x.createRadialGradient(cx,cy,0,cx,cy,12+34*k);g.addColorStop(0,`rgba(255,226,140,${.25+.75*k})`);g.addColorStop(1,'rgba(240,173,44,0)');x.fillStyle=g;x.beginPath();x.arc(cx,cy,12+34*k,0,7);x.fill();gambar(true);x.globalAlpha=1;
   el.querySelector('#nO').textContent=a.value+'%';
   const s=`Jari-jari awan: **${nf(r*100,0)}%** dari semula. Kecepatan putar: **${nf(v)} kali** semula. `+(k>.93?'Awannya sudah jadi cakram, pusatnya menjadi protomatahari.':k>.3?'Makin kecil, makin cepat, makin pipih.':'Masih awan gembung yang berputar santai.');if(s!==last){R.innerHTML=teks(s);last=s}
   if(k>.93){cakram=true;selesai(0)}if(cakram&&k<.06)selesai(1)})},
 ket:'Yang berlaku di sini L = m × v × r tetap: jari-jari mengecil, kecepatan membesar. Putarannya dipercepat supaya terlihat; aslinya jauh lebih lama.'};

SIM.garisbeku={j:'Simulasi 2: Pabrik Planet',t:'Taruh bibit planet di dekat atau jauh dari Matahari, lalu tumbuhkan. Planet apa yang lahir?',
 misi:['Lahirkan satu planet batuan','Lahirkan satu planet raksasa'],
 buat(el,selesai){
  el.innerHTML=`<canvas aria-label="Matahari, garis beku, dan bibit planet"></canvas><div class="ctl" style="grid-template-columns:1fr"><label>Jarak bibit dari Matahari <output id="gO"></output><input type="range" id="g1" min="1" max="10" step="0.5" value="4"></label></div><div class="row"><button class="btn" id="gB">Tumbuhkan planet</button></div><div class="read" id="gR">Pilih jaraknya, lalu tekan tombol.</div>`;
  const a=el.querySelector('#g1'),R=el.querySelector('#gR');let g=0,jalan=false;const b=Array.from({length:130},()=>({d:.8+Math.random()*9.4,y:Math.random()*2-1,e:Math.random()<.6,s:Math.random()}));
  a.oninput=()=>{g=0;jalan=false;R.innerHTML='Bibit dipindah. Tekan tombol untuk menumbuhkannya.'};
  el.querySelector('#gB').onclick=()=>{g=0;jalan=true;R.innerHTML='Bibit mengumpulkan padatan di sekitarnya ...'};
  kanvas(el,230,(x,W,H,dt,t)=>{const d=+a.value,X=q=>20+q*(W-58)/10,cy=H/2;el.querySelector('#gO').textContent=nf(d)+' SA';
   x.fillStyle='#0d1430';x.fillRect(0,0,W,H);x.fillStyle='rgba(111,208,234,.18)';x.fillRect(X(3),0,X(5)-X(3),H);
   x.fillStyle='#f0ad2c';x.beginPath();x.arc(0,cy,26,0,7);x.fill();
   b.forEach(q=>{const es=q.e&&q.d>4;if(q.e&&!es)return;const dk=Math.abs(q.d-d)<1.1?1-g:1;if(dk<.05)return;x.globalAlpha=dk;x.fillStyle=es?'#dff3fa':'#c08a5c';x.beginPath();x.arc(X(q.d),cy+q.y*64+Math.sin(t+q.s*6)*2,1.6+q.s*1.6,0,7);x.fill()});x.globalAlpha=1;
   x.fillStyle='#bfe6f2';x.font='600 13px sans-serif';x.textAlign='center';x.fillText('garis beku',X(4),18);x.textAlign='left';x.fillStyle='#e3b787';x.fillText('logam, silikat',X(.9),H-10);x.textAlign='right';x.fillStyle='#dff3fa';x.fillText('+ es',W-12,H-10);
   if(jalan){g=Math.min(1,g+dt/2.6);if(g===1){jalan=false;const s=d<3?0:d>5?1:2;R.innerHTML=teks(['**Planet batuan!** Di dalam garis beku hanya logam dan silikat yang memadat, jadi planetnya kecil.','**Planet raksasa!** Es ikut memadat, intinya besar, lalu ia menarik gas di sekitarnya.','Ini persis di daerah garis beku, jadi hasilnya belum jelas. Coba geser lebih dekat atau lebih jauh.'][s]);if(s<2)selesai(s)}}
   const px=X(d);if(d>5){const i=Math.min(1,g/.5),gs=Math.max(0,(g-.5)/.5);if(gs){x.fillStyle='#c99a6b';x.beginPath();x.arc(px,cy,12+20*gs,0,7);x.fill();x.save();x.clip();x.fillStyle='#e3c39c';x.fillRect(px-40,cy-10,80,6);x.fillRect(px-40,cy+7,80,5);x.restore()}else{x.fillStyle='#dff3fa';x.beginPath();x.arc(px,cy,4+9*i,0,7);x.fill()}}else{x.fillStyle=d<3?'#b5683a':'#a98f7c';x.beginPath();x.arc(px,cy,4+6*g,0,7);x.fill()}
   if(!g){x.strokeStyle='#f0ad2c';x.lineWidth=2;x.beginPath();x.arc(px,cy,11+Math.sin(t*4)*2,0,7);x.stroke()}})},
 ket:'Bagian biru muda menandai garis beku, ±3–5 SA. Butir cokelat = logam dan silikat, butir putih = es. Ukuran planet tidak sesuai skala.'};

SIM.dapurbumi={j:'Simulasi 3: Dapur Bumi Muda',t:'Kamu pegang kenop panasnya! Lelehkan Bumi dulu, lalu dinginkan sampai punya kerak, udara, dan laut.',
 misi:['Lelehkan Bumi sampai besinya tenggelam membentuk inti','Biarkan outgassing mengisi atmosfer dengan uap air','Dinginkan di bawah titik didih air sampai samudra terbentuk'],
 buat(el,selesai){
  el.innerHTML=`<canvas aria-label="Penampang Bumi muda dengan butir besi, kerak, uap, dan laut"></canvas><div class="ctl" style="grid-template-columns:1fr"><label>Panas Bumi <output id="pO"></output><input type="range" id="p1" min="0" max="100" value="50"></label></div><div class="read" id="pR"></div>`;
  const a=el.querySelector('#p1'),R=el.querySelector('#pR');let T=50,kr=0,uap=0,air=0,inti=0,last='';const N=80;
  const fe=Array.from({length:N},(_,i)=>({a:Math.random()*6.283,r:.15+.8*Math.sqrt(Math.random()),t:Math.sqrt(i/N)*.34}));
  const gas=Array.from({length:22},()=>({a:Math.random()*6.283,u:Math.random()}));
  kanvas(el,270,(x,W,H,dt,t)=>{T+=(a.value-T)*Math.min(1,dt*2);const leleh=T>70,dingin=T<20;el.querySelector('#pO').textContent=leleh?'meleleh':dingin?'di bawah titik didih air':'permukaan membeku';
   if(leleh)fe.forEach(q=>{q.r+=Math.sign(q.t-q.r)*Math.min(Math.abs(q.t-q.r),dt*.22)});inti=fe.filter(q=>Math.abs(q.r-q.t)<.02).length/N;const jadi=inti>.95;
   kr=Math.max(0,Math.min(1,kr+(leleh?-1:1)*dt*.5));if(jadi&&!dingin)uap=Math.min(1-air,uap+dt*.16);if(dingin&&uap>0){const z=Math.min(uap,dt*.2);uap-=z;air+=z}if(T>25&&air>0){const z=Math.min(air,dt*.4);air-=z;uap+=z}
   const cx=W/2,cy=H/2,r=88,h=Math.max(0,Math.min(1,(T-15)/65));x.fillStyle='#0d1430';x.fillRect(0,0,W,H);
   if(uap>.01){x.fillStyle=`rgba(207,222,226,${.6*uap})`;x.beginPath();x.arc(cx,cy,r+26,0,7);x.fill()}
   x.fillStyle=`rgb(${150+75*h},${84+30*h},${52-6*h})`;x.beginPath();x.arc(cx,cy,r,0,7);x.fill();
   if(leleh){x.fillStyle='rgba(255,196,84,.5)';for(let i=0;i<9;i++){x.beginPath();x.arc(cx+Math.cos(i*2.4+t*.3)*r*(.5+i%3*.17),cy+Math.sin(i*2.4+t*.3)*r*(.5+i%3*.17),6+3*Math.sin(t*2+i),0,7);x.fill()}}
   if(inti>.9){x.fillStyle='#77878a';x.beginPath();x.arc(cx,cy,r*.37,0,7);x.fill()}x.fillStyle='#dfe6e6';fe.forEach(q=>{x.beginPath();x.arc(cx+Math.cos(q.a)*q.r*r,cy+Math.sin(q.a)*q.r*r,3,0,7);x.fill()});
   if(kr>0){x.strokeStyle='#4a2c19';x.lineWidth=9*kr;x.beginPath();x.arc(cx,cy,r-2,0,7);x.stroke()}
   if(air>.01){x.strokeStyle='#2f9cbd';x.lineWidth=1+8*air;[[.2,1.5],[2.1,3.5],[4.1,5.6]].forEach(s=>{x.beginPath();x.arc(cx,cy,r+2,s[0],s[1]);x.stroke()})}
   if(jadi&&!dingin&&uap+air<.99){x.fillStyle='#e8eef0';gas.forEach(q=>{q.u=(q.u+dt*.6)%1;x.globalAlpha=1-q.u;const z=r+q.u*26;x.beginPath();x.arc(cx+Math.cos(q.a)*z,cy+Math.sin(q.a)*z,3.4,0,7);x.fill()});x.globalAlpha=1}
   if(dingin&&uap>.02){x.strokeStyle='#8fd3ea';x.lineWidth=2;gas.forEach(q=>{q.u=(q.u+dt*1.3)%1;const z=r+26-q.u*22;x.beginPath();x.moveTo(cx+Math.cos(q.a)*z,cy+Math.sin(q.a)*z);x.lineTo(cx+Math.cos(q.a)*(z-7),cy+Math.sin(q.a)*(z-7));x.stroke()})}
   x.fillStyle='#fff';x.font='600 13px sans-serif';x.textAlign='center';if(jadi){x.fillStyle='#14302e';x.fillRect(cx-19,cy-10,38,20);x.fillStyle='#fff';x.fillText('inti',cx,cy+5)}
   const s=!jadi?(leleh?`Meleleh! Besi tenggelam ke pusat: **${Math.round(inti*100)}%** sudah sampai.`:'Besinya masih tercecer di batuan padat. Naikkan panasnya.'):air>.9?'**Samudra terbentuk!** Bumi mulai kelihatan seperti rumah.':dingin?(uap>.02?'Uap mengembun, hujan turun lama sekali ...':'Sudah dingin, tapi uapnya belum ada. Naikkan sedikit biar gunung api mengeluarkan gas.'):uap>.95?'Atmosfer penuh uap air. Sekarang dinginkan Bumi.':leleh?'**Inti terbentuk!** Gas mulai keluar. Turunkan panas supaya keraknya membeku.':'Kerak membeku, gunung api mengeluarkan gas (outgassing).';
   if(s!==last){R.innerHTML=teks(s);last=s}
   if(jadi)selesai(0);if(uap>.95)selesai(1);if(air>.9)selesai(2)})},
 ket:'Penampang dan waktunya disederhanakan: di sini hitungan detik, aslinya jutaan tahun. Butir putih = besi.'};
