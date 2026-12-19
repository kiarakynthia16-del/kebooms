/* ===== 6. SIMULASI: SIM.nama = {j, t, misi:[...], buat(el, selesai)}; panggil selesai(i) saat misi ke-i tercapai ===== */
const SIM={};
let bersih=[];
function kanvas(el,tinggi,gambar){const c=el.querySelector('canvas'),x=c.getContext('2d');let id,prev=0,w=0;
 const loop=t=>{const r=Math.min(2,window.devicePixelRatio||1),W=c.clientWidth||300;if(W!==w||c.height!==Math.round(tinggi*r)){w=W;c.width=W*r;c.height=tinggi*r;c.style.height=tinggi+'px'}
  x.setTransform(r,0,0,r,0,0);x.clearRect(0,0,W,tinggi);const dt=Math.min(.05,(t-prev)/1000||0);prev=t;gambar(x,W,tinggi,dt,t/1000);id=requestAnimationFrame(loop)};
 id=requestAnimationFrame(loop);bersih.push(()=>cancelAnimationFrame(id))}
const nf=(n,d=1)=>n.toLocaleString('id-ID',{minimumFractionDigits:d,maximumFractionDigits:d});
