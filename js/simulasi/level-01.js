SIM.danau={j:'Simulasi 1: Keran Danau Sagara',t:'Geser keran masuk dan keluar, lalu lihat apa yang terjadi pada danau. Satu detik di sini kira-kira setengah tahun.',
 misi:['Buat danau seimbang: aliran masuk = keluar, dan tahan 3 detik','Dalam keadaan seimbang, buat waktu tinggalnya 3 tahun (boleh meleset 0,2)'],
 buat(el,selesai){
  el.innerHTML=`<canvas aria-label="Danau dengan sungai masuk dan keluar"></canvas><div class="ctl"><label>Aliran masuk <output id="dO1"></output><input type="range" id="d1" min="0" max="4" step="0.5" value="1"></label><label>Aliran keluar <output id="dO2"></output><input type="range" id="d2" min="0" max="4" step="0.5" value="2"></label></div><div class="read" id="dR"></div>`;
  const a=el.querySelector('#d1'),b=el.querySelector('#d2'),R=el.querySelector('#dR');let V=5,tahan=0,p=[],last='';
  kanvas(el,230,(x,W,H,dt,t)=>{const i=+a.value,o=+b.value;V=Math.max(0,Math.min(12,V+(i-o)*dt*.5));
   x.fillStyle='#cfe6ee';x.fillRect(0,0,W,H);x.fillStyle='#8fb59a';x.beginPath();x.moveTo(0,70);x.quadraticCurveTo(W*.2,10,W*.42,84);x.quadraticCurveTo(W*.7,20,W,90);x.lineTo(W,H);x.lineTo(0,H);x.fill();
   const L=W*.2,Rr=W*.8,top=96,bot=H-16,yw=bot-(bot-top)*V/12;
   x.fillStyle='#8a5430';x.beginPath();x.moveTo(0,top-14);x.lineTo(L,top-6);x.lineTo(L+26,bot);x.lineTo(Rr-26,bot);x.lineTo(Rr,top-6);x.lineTo(W,top+12);x.lineTo(W,H);x.lineTo(0,H);x.fill();x.fillStyle='#cfe6ee';x.fillRect(Rr-30,bot-15,W-Rr+30,13);
   if(V>.02){const k=26*(yw-top+6)/(bot-top+6);x.fillStyle='#14708c';x.beginPath();for(let s=0;s<=24;s++){const px=L+k+(Rr-L-2*k)*s/24;x.lineTo(px,yw+Math.sin(s*.9+t*3)*1.6)}x.lineTo(Rr-26,bot);x.lineTo(L+26,bot);x.fill()}
   if(Math.random()<i*dt*22)p.push({m:1,u:0,j:Math.random()*8});if(V>.05&&Math.random()<o*dt*22)p.push({m:0,u:0,j:Math.random()*8});
   x.fillStyle='#2f9cbd';p.forEach(q=>{q.u+=dt*.9;let px,py;if(q.m){if(q.u<.6){px=L*q.u/.6;py=top-20+8*q.u+q.j*.5}else{const f=(q.u-.6)/.4;px=L+30*f;py=top-12+(yw-top+12)*f*f+q.j*.4}}else{px=Rr-26+(W-Rr+30)*q.u;py=bot-11+q.j*.6}x.beginPath();x.arc(px,py,3.2,0,7);x.fill()});p=p.filter(q=>q.u<1);
   x.fillStyle='#fff';x.font='600 15px sans-serif';x.textAlign='center';if(V>2)x.fillText(nf(V)+' × 10⁸ m³',W/2,Math.min(bot-8,yw+26));
   el.querySelector('#dO1').textContent=nf(i);el.querySelector('#dO2').textContent=nf(o);
   const seimbang=i===o&&o>0&&V>.1,w=o?V/o:0;
   let s=seimbang?`**Kesetimbangan dinamis!** Waktu tinggal = ${nf(V)} ÷ ${nf(o)} = **${nf(w)} tahun**`:i>o?(V>=12?'Danaunya penuh! Kecilkan keran masuk.':'Masuk lebih besar dari keluar: danau terus naik.'):i<o?(V<=0?'Danaunya kering. Tobi ikut haus.':'Keluar lebih besar dari masuk: danau menyusut.'):i===0?'Tidak ada aliran. Airnya diam, bukan setimbang dinamis.':'Danaunya kosong. Isi dulu, ya.';
   if(s!==last){R.innerHTML=teks(s);last=s}
   tahan=seimbang?tahan+dt:0;if(tahan>3)selesai(0);if(tahan>1&&Math.abs(w-3)<=.2)selesai(1)});
 },
 ket:'Satuan aliran: × 10⁸ m³ per tahun. Petunjuk: biarkan danau naik atau turun dulu sampai volumenya pas, baru samakan kedua keran.'};

SIM.umpanbalik={j:'Simulasi 2: Gas dan Rem Bumi',t:'Beri dorongan pemanasan kecil, lalu atur mana yang lebih kuat: umpan balik positif (es mencair) atau negatif (pelapukan silikat).',
 misi:['Buat pemanasan makin menjadi-jadi sampai semua es hilang','Buat Bumi meredam dorongan sampai hampir kembali normal'],
 buat(el,selesai){
  el.innerHTML=`<canvas aria-label="Bumi dengan es kutub dan grafik perubahan suhu"></canvas><div class="ctl"><label>Positif: es mencair <output id="uO1"></output><input type="range" id="u1" min="0" max="3" step="1" value="1"></label><label>Negatif: pelapukan silikat <output id="uO2"></output><input type="range" id="u2" min="0" max="3" step="1" value="1"></label></div><div class="row"><button class="btn" id="uB">Beri dorongan pemanasan</button></div><div class="read" id="uR">Tekan tombolnya untuk memulai.</div>`;
  const a=el.querySelector('#u1'),b=el.querySelector('#u2'),R=el.querySelector('#uR');let T=0,run=false,h=[],ak=0,last='';
  el.querySelector('#uB').onclick=()=>{T=2;run=true;h=[2];ak=0};
  const kata=['mati','lemah','sedang','kuat'];
  kanvas(el,230,(x,W,H,dt,t)=>{const p=+a.value,n=+b.value;el.querySelector('#uO1').textContent=kata[p];el.querySelector('#uO2').textContent=kata[n];
   if(run){T=Math.min(10,T*Math.exp((p-n)*.28*dt));ak+=dt;if(ak>.1&&h.length<120){h.push(T);ak=0}else if(ak>.1){h.shift();h.push(T);ak=0}}
   const pa=T/10;x.fillStyle='#0d1430';x.fillRect(0,0,W,H);const cx=W*.25,cy=H/2+6,r=Math.min(74,W*.19);
   x.fillStyle='#f0ad2c';x.beginPath();x.arc(8,8,24,0,7);x.fill();
   x.save();x.beginPath();x.arc(cx,cy,r,0,7);x.clip();x.fillStyle=`rgb(${20+90*pa},${112-20*pa},${140-60*pa})`;x.fillRect(cx-r,cy-r,2*r,2*r);x.fillStyle='#4f9d6f';x.beginPath();x.ellipse(cx-r*.3,cy,r*.34,r*.26,.4,0,7);x.ellipse(cx+r*.42,cy+r*.22,r*.26,r*.36,0,0,7);x.fill();
   const es=.62*(1-pa);x.fillStyle='#fff';if(es>.01){x.fillRect(cx-r,cy-r,2*r,r*es);x.fillRect(cx-r,cy+r-r*es,2*r,r*es)}x.restore();
   x.strokeStyle='#f0ad2c';x.lineWidth=2;const ph=(t*.7)%1;x.beginPath();x.moveTo(28,26);x.lineTo(cx-r*.25,cy-r*.82);x.stroke();if(es>.05){x.globalAlpha=.25+.75*es/.62;x.beginPath();x.moveTo(cx-r*.25,cy-r*.82);x.lineTo(cx+r*.35+ph*12,12);x.stroke();x.globalAlpha=1}
   x.fillStyle='#fff';x.font='600 13px sans-serif';x.textAlign='center';x.fillText(es>.02?'es kutub tersisa':'es habis',cx,H-8);
   const gx=W*.52,gw=W*.44,gy=30,gh=H-64;x.strokeStyle='#7f90b5';x.lineWidth=1.5;x.beginPath();x.moveTo(gx,gy);x.lineTo(gx,gy+gh);x.lineTo(gx+gw,gy+gh);x.stroke();x.textAlign='left';x.fillText('Perubahan suhu',gx,20);x.textAlign='right';x.fillText('waktu',gx+gw,gy+gh+18);
   if(h.length){x.strokeStyle=p>n?'#ff8a73':p<n?'#6fd0ea':'#f0ad2c';x.lineWidth=3;x.beginPath();h.forEach((v,i)=>x.lineTo(gx+gw*i/120,gy+gh-gh*v/10.5));x.stroke()}
   if(run){const s=T>=9.99?'Es habis! Umpan balik **positif** memperbesar dorongan kecil tadi.':T<.2?'Hampir normal lagi. Umpan balik **negatif** berhasil meredam.':p>n?'Positif lebih kuat: perubahan membesar.':p<n?'Negatif lebih kuat: perubahan mengecil.':'Sama kuat: perubahannya bertahan, tidak membesar atau mengecil.';if(s!==last){R.innerHTML=teks(s);last=s}
    if(T>=9.99)selesai(0);if(T<.2)selesai(1)}});
 },
 ket:'Ini model sederhana untuk melihat pola, bukan ramalan iklim. Waktunya juga dimampatkan: rem pelapukan silikat yang asli bekerja dalam jutaan tahun.'};
