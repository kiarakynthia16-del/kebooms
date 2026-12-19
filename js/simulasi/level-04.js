/* --- simulasi Level 4 (G3) --- */
SIM.batas={j:'Simulasi 1: Adu Lempeng',t:'Pilih jenis kedua lempeng dan arah geraknya, lalu tunggu hasilnya.',
 misi:['Buat punggungan di dasar samudra','Buat palung dengan gunung api di tepi benua','Buat pegunungan tinggi dari dua benua','Geser dua lempeng sampai sungainya terpotong'],
 buat(el,selesai){
  const pil=(id,l,a)=>`<div class="pil" id="${id}" role="group" aria-label="${l}"><span>${l}</span>${a.map(z=>`<button type="button" data-v="${z[0]}">${z[1]}</button>`).join('')}</div>`,J=[['samudra','Samudra'],['benua','Benua']];
  el.innerHTML=`<canvas aria-label="Penampang dua lempeng yang bergerak"></canvas>${pil('k1','Lempeng kiri',J)}${pil('k2','Lempeng kanan',J)}${pil('k3','Gerak',[['jauh','Menjauh'],['dekat','Mendekat'],['geser','Bergeser']])}<div class="read" id="kR"></div>`;
  const s={k1:'samudra',k2:'samudra',k3:''},R=el.querySelector('#kR');let p=0,last='';
  const tanda=()=>el.querySelectorAll('.pil button').forEach(b=>b.setAttribute('aria-pressed',s[b.parentNode.id]===b.dataset.v));
  el.querySelectorAll('.pil button').forEach(b=>b.onclick=()=>{s[b.parentNode.id]=b.dataset.v;p=0;tanda()});tanda();
  const Wn={samudra:'#4c6562',benua:'#c99a6b'},Y={samudra:112,benua:64},D={samudra:146,benua:168};
  kanvas(el,270,(x,W,H,dt,t)=>{const c=W/2,m=s.k3;if(m)p=Math.min(1,p+dt/3);const poli=(w,a)=>{x.fillStyle=w;x.beginPath();a.forEach((z,i)=>x[i?'lineTo':'moveTo'](z[0],z[1]));x.fill()},tul=(q,X,y,w='#14302e')=>{x.font='600 13px sans-serif';x.textAlign='center';x.fillStyle=w;x.fillText(q,X,y)};
   if(m==='geser'){const g=p*34;x.fillStyle='#8fb59a';x.fillRect(0,0,W,H/2);x.fillStyle='#b9dcc3';x.fillRect(0,H/2,W,H/2);x.strokeStyle='#14708c';x.lineWidth=13;x.beginPath();x.moveTo(c+g+14,0);x.quadraticCurveTo(c+g-14,H/4,c+g,H/2);x.stroke();x.beginPath();x.moveTo(c-g,H/2);x.quadraticCurveTo(c-g+14,H*.75,c-g-12,H);x.stroke();x.strokeStyle='#14302e';x.lineWidth=3;x.setLineDash([9,6]);x.beginPath();x.moveTo(0,H/2);x.lineTo(W,H/2);x.stroke();x.setLineDash([]);tul('dilihat dari atas',74,22);tul('kanan →',W-48,H/2-16);tul('← kiri',44,H/2+26)}
   else{x.fillStyle='#e6f2f5';x.fillRect(0,0,W,H);x.fillStyle='#7fb7c9';x.fillRect(0,84,W,70);x.fillStyle='#d9763f';x.fillRect(0,146,W,H);
    const sama=s.k1===s.k2;
    if(m==='dekat'&&!(sama&&s.k1==='benua')){const balik=s.k1==='benua',k=balik?s.k1:s.k2;x.save();if(balik){x.translate(W,0);x.scale(-1,1)}
      const jalur=o=>{x.beginPath();x.moveTo(-5,129+o);x.lineTo(c-64,129+o);x.quadraticCurveTo(c-14,129+o,c+8,157+o);x.lineTo(c+8+95*p,157+o+110*p);x.stroke()};x.strokeStyle='#4c6562';x.lineWidth=34;jalur(0);x.strokeStyle='#2c4340';x.lineWidth=7;jalur(-13);
      const vx=c+78,h=p*(k==='benua'?34:46);poli(Wn[k],[[c-6,Y[k]+(k==='benua'?30:8)],[c+18,Y[k]],[W+5,Y[k]],[W+5,D[k]],[c+46,D[k]]]);poli('#b23a2e',[[vx-26,Y[k]+1],[vx,Y[k]-h],[vx+26,Y[k]+1]]);
      if(p>.6){for(let i=0;i<5;i++){const u=(t*.35+i/5)%1;x.globalAlpha=1-u*.5;x.fillStyle='#ffd27a';x.beginPath();x.arc(vx+Math.sin(i*4+t)*3,226-u*(226-Y[k]+h),4,0,7);x.fill()}x.globalAlpha=1}
      x.restore();const X=q=>balik?W-q:q;if(p>.5){tul('palung',X(c-34),104);tul('gunung api',X(vx),Y[k]-h-9);x.fillStyle='#14302e';tul('lempeng menunjam',X(c-72),190,'#fff')}}
    else if(m==='dekat'){const h=p*46;poli(Wn.benua,[[0,64],[c-70,64],[c-30,64-h*.6],[c-14,64-h*.4],[c+6,64-h],[c+30,64-h*.5],[c+70,64],[W,64],[W,168],[c+56,168],[c,168+p*46],[c-56,168],[0,168]]);x.strokeStyle='#8a5430';x.lineWidth=3;[0,1,2].forEach(i=>{x.beginPath();for(let q=-70;q<=70;q+=5)x[q>-70?'lineTo':'moveTo'](c+q,96+i*22-Math.sin(q*.14)*9*p);x.stroke()});if(p>.5)tul('kerak menebal',c,160)}
    else{const g=m==='jauh'?p*54:0;[['k1',-1],['k2',1]].forEach(([k,a])=>{const z=s[k],e=c+a*g,f=a<0?0:W;poli(Wn[z],[[f,Y[z]],[e,Y[z]],[e,D[z]],[f,D[z]]])});
     if(g&&sama){if(s.k1==='samudra'){poli('#6d8a85',[[c-g,112],[c-9,112-p*16],[c,112-p*4],[c+9,112-p*16],[c+g,112],[c+g,146],[c-g,146]]);poli('#f0ad2c',[[c-18,152],[c-4,112-p*2],[c+4,112-p*2],[c+18,152]]);if(p>.5)tul('punggungan',c,112-p*16-10)}
      else{const y=64+p*40;if(p>.6){x.fillStyle='#7fb7c9';x.fillRect(c-g,84,g*2,30)}poli('#b98055',[[c-g,y-14],[c-g*.5,y-14],[c-g*.5,y],[c+g*.5,y],[c+g*.5,y-14],[c+g,y-14],[c+g,168],[c-g,168]]);if(p>.5)tul('lembah rift',c,52)}}}
    if(m!=='dekat'||p<.5){tul(s.k1,44,Y[s.k1]+22,s.k1==='benua'?'#14302e':'#fff');tul(s.k2,W-44,Y[s.k2]+22,s.k2==='benua'?'#14302e':'#fff')}tul('astenosfer',m==='dekat'&&!sama&&s.k1==='benua'?W-50:50,H-12,'#fff')}
   const dua=s.k1===s.k2,q=!m?'Pilih arah geraknya dulu.':m==='geser'?(p<1?'Dua lempeng berpapasan ...':'**Batas transform!** Sungainya tergeser, litosfernya tetap. Contoh: San Andreas.'):m==='jauh'?(!dua?'Coba samakan jenis kedua lempengnya dulu, supaya hasilnya jelas.':p<1?'Lempeng saling menjauh ...':s.k1==='samudra'?'**Divergen samudra!** Magma naik menjadi kerak baru di punggungan. Contoh: Punggungan Atlantik.':'**Divergen benua!** Terbentuk lembah rift, lalu laut sempit. Contoh: Rift Afrika Timur dan Laut Merah.'):p<1?'Lempeng saling mendekat ...':!dua?'**Samudra–benua!** Lempeng samudra menunjam: ada palung dan gunung api di tepi benua. Contoh: Andes.':s.k1==='samudra'?'**Samudra–samudra!** Ada palung dan busur pulau vulkanik. Contoh: Mariana.':'**Benua–benua!** Sama-sama ringan dan sulit menunjam, jadi terlipat tinggi. Contoh: Himalaya.';
   if(q!==last){R.innerHTML=teks(q);last=q}
   if(p>=1){if(m==='jauh'&&dua&&s.k1==='samudra')selesai(0);if(m==='dekat'&&!dua)selesai(1);if(m==='dekat'&&dua&&s.k1==='benua')selesai(2);if(m==='geser')selesai(3)}})},
 ket:'Penampang skematis dan sangat dipercepat. Aslinya lempeng cuma bergerak ±1–15 cm per tahun.'};

SIM.hotspot={j:'Simulasi 2: Pabrik Pulau',t:'Hotspot-nya diam, lempengnya bergerak. Atur kecepatan lempeng dan lihat jarak antarpulau.',
 misi:['Buat pulau berumur 5 juta tahun berjarak 450 km dari hotspot','Sekarang buat jaraknya tepat 300 km'],
 buat(el,selesai){
  el.innerHTML=`<canvas aria-label="Rantai pulau yang terbentuk di atas hotspot"></canvas><div class="ctl" style="grid-template-columns:1fr"><label>Kecepatan lempeng <output id="hO"></output><input type="range" id="h1" min="1" max="15" value="3"></label></div><div class="read" id="hR"></div>`;
  const a=el.querySelector('#h1'),R=el.querySelector('#hR');let T=0,last='';a.oninput=()=>{T=0};
  kanvas(el,230,(x,W,H,dt,t)=>{T=Math.min(5,T+dt*1.5);const v=+a.value,hx=W-44,px=(W-84)/750,y=122;el.querySelector('#hO').textContent=v+' cm/tahun';
   x.fillStyle='#cfe6ee';x.fillRect(0,0,W,70);x.fillStyle='#7fb7c9';x.fillRect(0,70,W,60);x.fillStyle='#4c6562';x.fillRect(0,y,W,26);x.fillStyle='#d9763f';x.fillRect(0,y+26,W,H);
   x.fillStyle='#f0ad2c';x.beginPath();x.moveTo(hx-16,H);x.quadraticCurveTo(hx-6,180,hx-7,y);x.lineTo(hx+7,y);x.quadraticCurveTo(hx+6,180,hx+16,H);x.fill();
   x.font='600 13px sans-serif';x.textAlign='center';for(let b=0;b<=Math.floor(T+1e-6);b++){const u=T-b,X=hx-v*10*u*px,baru=u<.5;x.fillStyle=baru?'#b23a2e':'#8a5430';x.beginPath();x.moveTo(X-19,y+1);x.lineTo(X,52);x.lineTo(X+19,y+1);x.fill();if(b===0||v*10*px>24&&b<T-.3||b===5&&v>2){x.fillStyle='#14302e';x.fillText(nf(u,0),X,44)}}
   x.fillStyle='#14302e';x.textAlign='left';x.fillText('umur (juta tahun)',10,20);x.fillStyle='#fff';x.textAlign='right';x.fillText('hotspot',hx-20,H-34);
   x.strokeStyle='#fff';x.lineWidth=2;x.textAlign='center';for(let k=0;k<=750;k+=150){const X=hx-k*px;x.beginPath();x.moveTo(X,y+20);x.lineTo(X,y+30);x.stroke();x.fillText(k,X,y+45)}x.textAlign='left';x.fillText('jarak (km)',10,H-34);
   const J=v*50,s=T<5?'Lempeng bergerak, pulau baru terus lahir ...':`Pulau tertua: **${J} km** dalam 5 juta tahun. ${J} ÷ 5 = ${J/5} km/juta tahun = **${v} cm/tahun**.`;if(s!==last){R.innerHTML=teks(s);last=s}
   if(T>=5){if(v===9)selesai(0);if(v===6)selesai(1)}})},
 ket:'Dianggap satu pulau lahir setiap 1 juta tahun dan kecepatan lempeng tetap. Angka di atas pulau adalah umurnya.'};

SIM.pemekaran={j:'Simulasi 3: Printer Dasar Samudra',t:'Punggungan mencetak kerak baru ke kiri dan kanan. Balik medan magnetnya dan lihat pola yang terekam.',
 misi:['Cetak minimal 5 pita magnetik di tiap sisi','Atur laju pembukaan penuh menjadi 6 cm/tahun'],
 buat(el,selesai){
  el.innerHTML=`<canvas aria-label="Dasar samudra dari atas dengan pita magnetik simetris"></canvas><div class="ctl" style="grid-template-columns:1fr"><label>Laju setengah (satu sisi) <output id="rO"></output><input type="range" id="r1" min="0.5" max="8" step="0.5" value="1.5"></label></div><div class="row"><button class="btn" id="rB">Balik medan magnet</button></div><div class="read" id="rR"></div>`;
  const a=el.querySelector('#r1'),R=el.querySelector('#rR');let P=[{n:true,w:0}],diam=0,last='';a.oninput=()=>{diam=0};el.querySelector('#rB').onclick=()=>{if(P[0].w>=8)P.unshift({n:!P[0].n,w:0})};
  kanvas(el,220,(x,W,H,dt,t)=>{const v=+a.value,c=W/2;P[0].w+=v*dt*5;diam+=dt;el.querySelector('#rO').textContent=nf(v)+' cm/tahun';
   x.fillStyle='#4c6562';x.fillRect(0,0,W,H);let q=0;P.forEach((z,i)=>{if(q<c){x.fillStyle=z.n?'#8a5430':'#e3c39c';x.fillRect(c+q,34,z.w+.5,H-68);x.fillRect(c-q-z.w-.5,34,z.w+.5,H-68)}else P.length=Math.min(P.length,i);q+=z.w});
   x.fillStyle='#ffb347';x.fillRect(c-4,34,8,H-68);x.fillStyle=`rgba(255,226,140,${.5+.3*Math.sin(t*4)})`;x.fillRect(c-2,34,4,H-68);
   x.fillStyle='#fff';x.font='600 13px sans-serif';x.textAlign='center';x.fillText('punggungan',c,22);x.textAlign='left';x.fillText('← '+nf(v),10,22);x.textAlign='right';x.fillText(nf(v)+' →',W-10,22);
   x.textAlign='left';x.fillStyle='#8a5430';x.fillRect(10,H-23,14,14);x.fillStyle='#e3c39c';x.fillRect(92,H-23,14,14);x.fillStyle='#fff';x.fillText('normal',29,H-11);x.fillText('terbalik',111,H-11);
   const n=P.filter(z=>z.w>=8).length,s=`Pita per sisi: **${n}**, dan kiri-kanannya simetris. Laju penuh = 2 × ${nf(v)} = **${nf(2*v)} cm/tahun**.`;if(s!==last){R.innerHTML=teks(s);last=s}
   if(n>=5)selesai(0);if(v===3&&diam>.8)selesai(1)})},
 ket:'Dilihat dari atas. Pola simetris seperti inilah yang menjadi bukti pemekaran dasar samudra (Vine–Matthews, 1963).'};
