/* ===== 6. SIMULASI: SIM.nama = {j, t, misi:[...], buat(el, selesai)}; panggil selesai(i) saat misi ke-i tercapai ===== */
const SIM={};
let bersih=[];
function kanvas(el,tinggi,gambar){const c=el.querySelector('canvas'),x=c.getContext('2d');let id,prev=0,w=0;
 const loop=t=>{const r=Math.min(2,window.devicePixelRatio||1),W=c.clientWidth||300;if(W!==w||c.height!==Math.round(tinggi*r)){w=W;c.width=W*r;c.height=tinggi*r;c.style.height=tinggi+'px'}
  x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,W,tinggi);const dt=Math.min(.05,(t-prev)/1000||0);prev=t;gambar(x,W,tinggi,dt,t/1000);id=requestAnimationFrame(loop)};
 id=requestAnimationFrame(loop);bersih.push(()=>cancelAnimationFrame(id))}
const nf=(n,d=1)=>n.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});

/* pensil kanvas */
const kotak=(x,X,Y,w,h,c)=>{x.fillStyle=c;x.fillRect(X,Y,w,h)};
const bulat=(x,X,Y,r,c,g)=>{x.beginPath();x.arc(X,Y,Math.max(0,r),0,7);if(c){x.fillStyle=c;x.fill()}if(g){x.strokeStyle=g;x.lineWidth=1.5;x.stroke()}};
const poli=(x,c,a,g)=>{x.beginPath();a.forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0],p[1]));x.closePath();x.fillStyle=c;x.fill();if(g){x.strokeStyle=g;x.lineWidth=1.5;x.stroke()}};
const garis=(x,c,l,a,d)=>{x.setLineDash(d||[]);x.strokeStyle=c;x.lineWidth=l;x.beginPath();a.forEach((p,i)=>x[i?'lineTo':'moveTo'](p[0],p[1]));x.stroke();x.setLineDash([])};
const tulis=(x,s,X,Y,c='#14302e',a='center')=>{x.font='600 13px sans-serif';x.textAlign=a;x.fillStyle=c;x.fillText(s,X,Y)};
const panah=(x,X,Y,A,B,c='#14302e',l=3)=>{if(Math.hypot(A-X,B-Y)<4)return;const s=Math.atan2(B-Y,A-X),p=q=>[A-11*Math.cos(s+q),B-11*Math.sin(s+q)];garis(x,c,l,[[X,Y],[A-6*Math.cos(s),B-6*Math.sin(s)]]);poli(x,c,[[A,B],p(.45),p(-.45)])};
const jepit=(v,a,b)=>Math.max(a,Math.min(b,v));

/* simu: simulasi ringkas. n=awalan id, pil=[[kunci,label,[[nilai,teks]],awal]], geser=[[kunci,label,min,max,langkah,awal,format]],
   gambar(x,W,H,s,t,dt), baca(s)=teks hasil, capai=[[misi, s=>syarat]] yang harus bertahan 0,8 detik */
const simu=o=>({j:o.j,t:o.t,ket:o.ket||'',misi:o.capai.map(c=>c[0]),buat(el,selesai){const n=o.n,s={},diam=o.capai.map(()=>0);let last='';
 el.innerHTML=`<canvas aria-label="${o.j}"></canvas>`+(o.pil||[]).map(p=>`<div class="pil" id="${n}_${p[0]}" role="group" aria-label="${p[1]}"><span>${p[1]}</span>${p[2].map(z=>`<button type="button" id="${n}_${p[0]}_${z[0]}" data-v="${z[0]}">${z[1]}</button>`).join('')}</div>`).join('')+(o.geser?`<div class="ctl"${o.geser.length<2?' style="grid-template-columns:1fr"':''}>${o.geser.map(g=>`<label>${g[1]} <output></output><input type="range" id="${n}_${g[0]}" min="${g[2]}" max="${g[3]}" step="${g[4]}" value="${g[5]}"></label>`).join('')}</div>`:'')+'<div class="read"></div>';
 (o.pil||[]).forEach(p=>{const b=[...el.querySelectorAll(`#${n}_${p[0]} button`)],f=v=>{s[p[0]]=v;b.forEach(z=>z.setAttribute('aria-pressed',z.dataset.v===v))};b.forEach(z=>z.onclick=()=>f(z.dataset.v));f(p[3]||p[2][0][0])});
 (o.geser||[]).forEach(g=>{const i=el.querySelector(`#${n}_${g[0]}`),f=()=>{s[g[0]]=+i.value;i.previousElementSibling.textContent=g[6]?g[6](+i.value):i.value};i.oninput=f;f()});
 const R=el.querySelector('.read');kanvas(el,o.h||230,(x,W,H,dt,t)=>{o.gambar(x,W,H,s,t,dt);const q=teks(o.baca(s));if(q!==last){R.innerHTML=q;last=q}o.capai.forEach((c,i)=>{diam[i]=c[1](s)?diam[i]+dt:0;if(diam[i]>.8)selesai(i)})})}});
