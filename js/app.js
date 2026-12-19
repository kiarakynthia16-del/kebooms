/* ===== 7. PENYIMPANAN ===== */
const KUNCI='jelajahBumi.v1';
let S={nama:'',lv:{},xp:{},istilah:[],lencana:{},log:[]};
try{const d=JSON.parse(localStorage.getItem(KUNCI));if(d&&d.lv)S=Object.assign(S,d)}catch(e){}
const simpan=()=>{try{localStorage.setItem(KUNCI,JSON.stringify(S))}catch(e){}};
const lv=id=>S.lv[id]||(S.lv[id]={langkah:0,maks:0,kartu:0,kuis:0,boss:0,bintang:0,selesai:false});
const PANGKAT=[[0,'Lempung'],[100,'Lanau'],[250,'Pasir'],[600,'Kerikil'],[1200,'Kerakal'],[2500,'Berangkal'],[5000,'Bongkah']];
const totalXP=()=>Object.values(S.xp).reduce((a,b)=>a+b,0);
const pangkat=()=>{const x=totalXP();let i=0;while(PANGKAT[i+1]&&x>=PANGKAT[i+1][0])i++;return i};
function beriXP(k,n){const l=S.xp[k]||0;if(n<=l)return;const p=pangkat();S.xp[k]=n;simpan();toast(`+${n-l} XP`);if(pangkat()>p)toast(`Naik pangkat: ${PANGKAT[pangkat()][1]}!`);header()}
const semuaLencana=()=>Object.assign({},LENCANA,...Object.keys(CHAPTER).map(k=>({['ch'+k]:CHAPTER[k].lencana})));
function beriLencana(k){if(S.lencana[k])return;S.lencana[k]=Date.now();simpan();toast('Lencana baru: '+semuaLencana()[k].n)}

/* ===== 8. ALAT BANTU TAMPILAN ===== */
const $=s=>document.querySelector(s),app=$('#app');
const aman=s=>String(s).replace(/[&<>"]/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
const teks=s=>s.replace(/\[\[([^\]|]+)(?:\|([^\]]+))?\]\]/g,(m,k,t)=>`<button type="button" class="term" data-k="${k}">${t||k}</button>`).replace(/\*\*(.+?)\*\*/g,'<b>$1</b>');
const acak=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.random()*(i+1)|0;[a[i],a[j]]=[a[j],a[i]]}return a};
const buat=(h)=>{const d=document.createElement('div');d.innerHTML=h;return d.firstElementChild};
function toast(t){const d=document.createElement('div');d.textContent=t;$('#toast').append(d);setTimeout(()=>d.remove(),2800)}
function konfeti(){for(let i=0;i<36;i++){const d=document.createElement('i');d.className='conf';d.style.cssText=`left:${Math.random()*100}vw;background:${['#f0ad2c','#24704f','#14708c','#b23a2e'][i%4]};animation-delay:${Math.random()*.9}s`;document.body.append(d);setTimeout(()=>d.remove(),4000)}}
const bintang=n=>`<span class="stars" role="img" aria-label="${n} dari 3 bintang">${[1,2,3].map(i=>`<svg viewBox="0 0 24 24"><path d="M12 2l3 7 7 .6-5.400 4.700 1.700 7.200L12 17.600 5.700 21.500l1.700-7.200L2 9.600 9 9z" fill="${i<=n?'#f0ad2c':'#b9c8c2'}" stroke="#14302e" stroke-width="1"/></svg>`).join('')}</span>`;
const gbLencana=b=>`<svg viewBox="0 0 60 60" aria-hidden="true"><path d="M30 2l24 14v28L30 58 6 44V16z" fill="${b.w}" stroke="#14302e" stroke-width="2"/><path d="${b.i}" fill="none" stroke="#fff" stroke-width="4" stroke-linejoin="round" stroke-linecap="round"/></svg>`;
const TOBI=`<svg viewBox="0 0 120 130" aria-hidden="true"><g stroke="#14302e" stroke-width="3" stroke-linejoin="round"><path d="M38 34Q22 18 12 22M82 34q16-16 26-12" fill="none"/><path d="M32 76q28 10 56 0l-5 36q-23 22-46 0z" fill="#b8723f"/><path d="M33 88q27 9 54 0M35 100q25 8 50 0M38 111q22 7 44 0" fill="none"/><path d="M14 78Q14 30 60 30t46 48q-10 12-20 2-26 10-52 0-10 10-20-2z" fill="#d58d52"/><path d="M34 36q4-26 26-26t26 26q-26-9-52 0z" fill="#f0ad2c"/><circle cx="60" cy="18" r="6" fill="#fff"/></g><g class="eye"><ellipse cx="42" cy="56" rx="10" ry="12" fill="#fff" stroke="#14302e" stroke-width="3"/><ellipse cx="78" cy="56" rx="10" ry="12" fill="#fff" stroke="#14302e" stroke-width="3"/><circle cx="44" cy="58" r="5" fill="#14302e"/><circle cx="76" cy="58" r="5" fill="#14302e"/></g><path d="M50 70q10 9 20 0" fill="none" stroke="#14302e" stroke-width="3" stroke-linecap="round"/></svg>`;
const tobi=t=>`<div class="guide">${TOBI}<div class="bub"><p>${teks(t)}</p></div></div>`;
const DEFS='<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><marker id="pn" viewBox="0 0 8 8" refX="6" refY="4" markerWidth="4" markerHeight="4" orient="auto"><path d="M0 0l8 4-8 4z" fill="context-stroke"/></marker></defs></svg>';
document.body.insertAdjacentHTML('afterbegin',DEFS);
function header(){const x=totalXP(),i=pangkat(),a=PANGKAT[i][0],b=PANGKAT[i+1]?PANGKAT[i+1][0]:a;$('#xpT').textContent=`${PANGKAT[i][1]} · ${x} XP`+(b>a?` dari ${b}`:'');$('#xpB').style.width=(b>a?(x-a)/(b-a)*100:100)+'%'}

/* pop-up istilah */
const pop=$('#pop');
document.addEventListener('click',e=>{const t=e.target.closest('.term');if(!t){pop.hidden=true;return}
 const k=t.dataset.k;pop.innerHTML=`<b>${k[0].toUpperCase()+k.slice(1)}</b>${ISTILAH[k]||''}`;pop.hidden=false;const r=t.getBoundingClientRect(),w=pop.offsetWidth;
 pop.style.left=Math.max(12,Math.min(innerWidth-w-12,r.left+r.width/2-w/2))+'px';const atas=r.top-pop.offsetHeight-8;pop.style.top=scrollY+(atas>60?atas:r.bottom+8)+'px';
 if(!S.istilah.includes(k)){S.istilah.push(k);simpan();if(S.istilah.length>=10)beriLencana('istilah')}});
document.addEventListener('keydown',e=>{if(e.key==='Escape')pop.hidden=true});
document.addEventListener('click',e=>{const g=e.target.closest('[data-go]');if(g)location.hash='#'+g.dataset.go.replace('/','-')});

/* ===== 9. MESIN SOAL: SOAL.jenis(el, q, jawab) lalu jawab(nilai 0..1) ===== */
const SOAL={};
SOAL.pg=(el,q,jawab)=>{const o=q.k==='bs'?['Benar','Salah']:acak(q.o),b=q.k==='bs'?(q.a?'Benar':'Salah'):q.o[0];
 o.forEach(t=>{const n=document.createElement('button');n.className='opt';n.textContent=t;n.onclick=()=>{el.querySelectorAll('.opt').forEach(z=>{z.disabled=true;if(z.textContent===b)z.classList.add('good')});if(t!==b)n.classList.add('bad');jawab(t===b?1:0)};el.append(n)})};
SOAL.bs=SOAL.pg;
SOAL.pilah=(el,q,jawab)=>{
 const tray=buat('<div class="tray"></div>'),bins=buat(`<div class="bins ${q.satu?'one':''}">${q.bin.map((b,i)=>`<div class="bin" data-b="${i}" tabindex="0" role="button" aria-label="Taruh di: ${b}"><span>${b}</span><div></div></div>`).join('')}</div>`),cek=buat('<button class="btn" disabled>Periksa jawaban</button>'),rw=buat('<div class="row"></div>');
 let sel=null,kunci=false;rw.append(cek);el.append(tray,bins,rw);
 const pilih=c=>{if(sel)sel.classList.remove('sel');sel=c;if(c)c.classList.add('sel')};
 const taruh=(c,b)=>{if(kunci)return;(b?b.lastElementChild:tray).append(c);pilih(null);cek.disabled=!!tray.children.length};
 acak(q.isi).forEach(([t,b])=>{const c=document.createElement('button');c.className='chip';c.textContent=t;c.dataset.j=b;let x0,y0,fly=null,geser=false,ov=null;
  c.onpointerdown=e=>{if(kunci)return;x0=e.clientX;y0=e.clientY;geser=false;try{c.setPointerCapture(e.pointerId)}catch(_){}};
  c.onpointermove=e=>{if(kunci||x0==null)return;if(!fly&&Math.hypot(e.clientX-x0,e.clientY-y0)>7){geser=true;fly=c.cloneNode(true);fly.classList.add('fly');fly.style.width=c.offsetWidth+'px';document.body.append(fly);c.style.opacity=.3}
   if(fly){fly.style.left=e.clientX-c.offsetWidth/2+'px';fly.style.top=e.clientY-24+'px';const n=document.elementFromPoint(e.clientX,e.clientY),k=n&&n.closest('.bin');if(ov&&ov!==k)ov.classList.remove('over');ov=k;if(k)k.classList.add('over')}};
  const usai=()=>{x0=null;if(fly){fly.remove();fly=null;c.style.opacity='';if(ov){ov.classList.remove('over');if(bins.contains(ov))taruh(c,ov);ov=null}}};
  c.onpointerup=usai;c.onpointercancel=()=>{ov&&ov.classList.remove('over');ov=null;usai()};
  c.onclick=e=>{e.stopPropagation();if(kunci)return;if(geser){geser=false;return}pilih(sel===c?null:c)};tray.append(c)});
 bins.querySelectorAll('.bin').forEach(b=>{b.onclick=()=>sel&&taruh(sel,b);b.onkeydown=e=>{if(e.target===b&&(e.key==='Enter'||e.key===' ')){e.preventDefault();if(sel)taruh(sel,b)}}});
 cek.onclick=()=>{kunci=true;cek.remove();pilih(null);let n=0;bins.querySelectorAll('.chip').forEach(c=>{const ok=c.closest('.bin').dataset.b===c.dataset.j;if(ok)n++;c.classList.add(ok?'good':'bad')});jawab(n/q.isi.length)}};
SOAL.urut=(el,q,jawab)=>{let a;do a=acak(q.isi);while(a.join()===q.isi.join());const ol=buat('<ol class="ord"></ol>'),cek=buat('<button class="btn">Periksa urutan</button>');el.append(ol,cek);
 const g=()=>{ol.innerHTML=a.map((t,i)=>`<li><span>${t}</span><button data-i="${i}" data-d="-1" aria-label="Naikkan: ${t}" ${i?'':'disabled'}>↑</button><button data-i="${i}" data-d="1" aria-label="Turunkan: ${t}" ${i<a.length-1?'':'disabled'}>↓</button></li>`).join('')};g();
 ol.onclick=e=>{const b=e.target.closest('button');if(!b)return;const i=+b.dataset.i,j=i+ +b.dataset.d;[a[i],a[j]]=[a[j],a[i]];g();const f=ol.querySelector(`[data-i="${j}"][data-d="${b.dataset.d}"]:not(:disabled)`)||ol.children[j].querySelector('button:not(:disabled)');f&&f.focus()};
 cek.onclick=()=>{cek.remove();ol.onclick=null;let n=0;[...ol.children].forEach((l,i)=>{const ok=a[i]===q.isi[i];if(ok)n++;l.className=ok?'good':'bad';l.querySelectorAll('button').forEach(b=>b.remove())});jawab(n/a.length)}};
SOAL.risiko=(el,q,jawab)=>{const v={p:4,r:4,k:1},aw={...v},d={p:['Keterpaparan','Pindahkan permukiman dari jalur bahaya',-1],r:['Kerentanan','Perkuat bangunan dan lindungi kelompok rentan',-1],k:['Kapasitas','Peringatan dini dan latihan evakuasi',1]};
 const box=document.createElement('div'),cek=buat('<button class="btn">Kunci rencana</button>');el.append(box,cek);const pakai=()=>Math.abs(v.p-4)+Math.abs(v.r-4)+(v.k-1),ris=()=>5*v.p*v.r/v.k;let fok='';
 const g=()=>{box.innerHTML=`<div class="stepr"><div><b>Bahaya</b><small>Letusan gunung. Sudah dibujuk Tobi, gunungnya tetap nggak mau.</small></div><output>5</output></div>`+Object.keys(d).map(k=>`<div class="stepr"><div><b>${d[k][0]}</b><small>${d[k][1]}</small></div><button data-k="${k}" data-s="-1" aria-label="Batalkan aksi ${d[k][0]}" ${v[k]===aw[k]?'disabled':''}>−</button><output>${v[k]}</output><button data-k="${k}" data-s="1" aria-label="Tambah aksi ${d[k][0]}" ${pakai()>=5||(d[k][2]<0&&v[k]<=1)?'disabled':''}>+</button></div>`).join('')+`<div class="read">Sisa poin aksi: <b>${5-pakai()}</b><br>Risiko = 5 × ${v.p} × ${v.r} ÷ ${v.k} = <b>${nf(ris(),1)}</b> (target ≤ 10)</div><p class="note">Tombol + memakai 1 poin aksi, tombol − membatalkannya.</p>`;if(fok){const f=box.querySelector(fok);f&&!f.disabled&&f.focus()}};g();
 box.onclick=e=>{const b=e.target.closest('button');if(!b)return;v[b.dataset.k]+=d[b.dataset.k][2]*+b.dataset.s;fok=`[data-k="${b.dataset.k}"][data-s="${b.dataset.s}"]`;g()};
 cek.onclick=()=>{cek.remove();box.onclick=null;box.querySelectorAll('button').forEach(b=>b.disabled=true);const r=ris();jawab(r<=10?1:r<=20?.5:0)}};

const PUJI=['Mantap!','Betul sekali!','Keren, lanjut!','Otakmu sekeras kuarsa!'],SEMANGAT=['Belum tepat, tapi dekat.','Nggak apa-apa, fosil saja butuh proses.','Ups! Yuk lihat alasannya.'];
function rangkaian(el,soal,selesai,tiap){let i=0,n=0;const f=()=>{const q=soal[i];el.innerHTML=`<p class="note" style="margin:0 0 6px">Soal ${i+1} dari ${soal.length}</p><h2 style="font-size:21px;line-height:1.35">${q.q}</h2><div></div>`;
  SOAL[q.k](el.lastElementChild,q,v=>{n+=v;tiap&&tiap(n,i+1);const p=v===1?PUJI:SEMANGAT;const x=buat(`<div class="exp ${v===1?'':'no'}" role="status"><p><b>${v>0&&v<1?`Sebagian benar (${Math.round(v*100)}%).`:p[Math.random()*p.length|0]}</b> ${q.e}</p></div>`),b=buat(`<div class="row"><button class="btn">${i<soal.length-1?'Soal berikutnya':'Lihat hasil'}</button></div>`);el.append(x,b);b.firstElementChild.onclick=()=>{i++;i<soal.length?f():selesai(n/soal.length)};b.firstElementChild.focus({preventScroll:true});b.scrollIntoView({block:'nearest',behavior:'smooth'})})};f()}

/* ===== 10. HALAMAN ===== */
const ikonKunci='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.600"><rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V8a4 4 0 018 0v3"/></svg>';
const terbuka=i=>i===0||lv(LEVEL[i-1][0]).selesai;
const HIAS={S:'<path d="M0 100V62L18 40l14 18 16-26 20 30 14-14 18 20v32z" fill="#6ea877" opacity=".55"/>',G:'<g fill="none" stroke="#fff" stroke-width=".7" opacity=".22"><circle cx="12" cy="20" r="4"/><circle cx="12" cy="20" r="2"/><circle cx="88" cy="46" r="5"/><circle cx="88" cy="46" r="2.500"/><circle cx="10" cy="78" r="4"/></g>',M:'<g fill="#fff" opacity=".5"><ellipse cx="12" cy="22" rx="14" ry="4"/><ellipse cx="90" cy="48" rx="16" ry="5"/><ellipse cx="14" cy="80" rx="15" ry="4"/></g>',A:'<g fill="#fff">'+Array.from({length:46},(_,i)=>`<circle cx="${(i*37.3)%100}" cy="${(i*61.7)%100}" r="${.15+(i%3)*.1}"/>`).join('')+'</g>',O:'<g fill="#fff" opacity=".2">'+Array.from({length:20},(_,i)=>`<circle cx="${(i*43.1)%100}" cy="${(i*29.9)%100}" r="${.5+(i%3)*.4}"/>`).join('')+'</g>'};
function hPeta(){const n=LEVEL.filter(l=>lv(l[0]).selesai).length,st=LEVEL.reduce((a,l)=>a+lv(l[0]).bintang,0);
 const sapa=n===LEVEL.length?`Tamat${S.nama?', '+aman(S.nama):''}! Semua ${n} level selesai dengan ${st} bintang${st<n*3?'. Kalau mau, ulangi level yang belum 3 bintang, ya.':'. Sempurna! Tobi resmi jadi penggemarmu.'}`:n?`Hebat${S.nama?', '+aman(S.nama):''}! Sudah ${n} level selesai dan ${st} bintang terkumpul. Lanjut ke lingkaran kuning, ya.`:`Halo${S.nama?', '+aman(S.nama):', Penjelajah'}! Kita berangkat dari Pos Pantau, turun ke lapisan batuan, naik ke langit, mampir ke angkasa, lalu menyelam. Ketuk lingkaran kuning untuk mulai.`;
 let y=0,html='',pts=[];const H=136,K=84;Object.keys(WILAYAH).forEach(w=>{const g=LEVEL.map((l,i)=>[...l,i]).filter(l=>l[0][0]===w),h=K+g.length*H;html+=`<section class="region r${w}" style="top:${y}px;height:${h}px"><svg class="dec" viewBox="0 0 100 100" preserveAspectRatio="${'SM'.includes(w)?'none':'xMidYMid slice'}" aria-hidden="true">${HIAS[w]}</svg><h2>${WILAYAH[w]}</h2></section>`;
  g.forEach(([id,t,i],j)=>{const x=50+Math.sin(i*1.25+.4)*21,py=y+K+j*H+H/2-12,L=lv(id),bk=terbuka(i),ada=!!CHAPTER[id],kn=x<50;pts.push([x,py]);const warna=w==='S'||w==='M'?'#14302e':'#fff';
   html+=`<button class="node ${L.selesai?'done':bk?'open':''}" style="left:${x}%;top:${py}px" data-l="${id}" aria-label="Level ${i+1}: ${t}${bk?'':' (terkunci)'}">${bk?i+1:ikonKunci}</button><div class="nl ${kn?'':'kiri'}" style="top:${py}px;color:${warna};${kn?`left:calc(${x}% + 48px)`:`right:calc(${100-x}% + 48px)`}">${t}<small>${L.selesai?bintang(L.bintang):bk?(ada?(L.maks?'Sedang dijelajahi':'Siap dimainkan'):'Segera hadir'):'Terkunci'}</small></div>`});y+=h});
 let d=`M${pts[0]}`;for(let i=1;i<pts.length;i++){const a=pts[i-1],b=pts[i],m=(a[1]+b[1])/2;d+=`C${a[0]} ${m} ${b[0]} ${m} ${b[0]} ${b[1]}`}
 app.innerHTML=`<div class="intro"><div class="in"><h1>Jelajah Bumi</h1><p>Petualangan ${LEVEL.length} level dari Buku Belajar Kebumian. ${n} level selesai, ${st} bintang.</p>${tobi(sapa)}</div></div><div id="map" style="height:${y}px">${html}<svg class="path" viewBox="0 0 100 ${y}" preserveAspectRatio="none" aria-hidden="true"><path d="${d}" fill="none" stroke="#fff" stroke-width="7" stroke-dasharray="2 15" stroke-linecap="round" vector-effect="non-scaling-stroke"/></svg></div>`;
 app.querySelectorAll('.node').forEach(b=>b.onclick=()=>{const i=LEVEL.findIndex(l=>l[0]===b.dataset.l);if(!terbuka(i))toast(`Terkunci. Selesaikan dulu level ${i}: ${LEVEL[i-1][1]}`);else location.hash='#level-'+b.dataset.l})}

const LANGKAH=['Cerita','Materi','Simulasi','Kuis','Boss','Fakta Kilat'];
function hLevel(id){const i=LEVEL.findIndex(l=>l[0]===id);if(i<0||!terbuka(i)){location.hash='#peta';return}
 const C=CHAPTER[id],L=lv(id);
 if(!C){app.innerHTML=`<div class="wrap"><h1>Level ${i+1}: ${LEVEL[i][1]}</h1>${tobi('Level ini sudah terbuka untukmu, tapi isinya masih disiapkan. Sambil menunggu, kejar 3 bintang di level sebelumnya, yuk!')}<button class="btn" data-go="peta">Kembali ke peta</button></div>`;return}
 const ke=n=>{L.langkah=n;L.maks=Math.max(L.maks,n);simpan();hLevel(id);scrollTo(0,0)};
 bersih.forEach(f=>f());bersih=[];pop.hidden=true;
 app.innerHTML=`<div class="wrap"><div class="lh"><h1>Level ${i+1}: ${C.judul}</h1></div><ol class="steps">${LANGKAH.map((t,n)=>`<li><button class="${n===L.langkah?'now':n<L.maks||L.selesai?'ok':''}" ${n>L.maks?'disabled':''} ${n===L.langkah?'aria-current="step"':''} aria-label="${t}">${t}</button></li>`).join('')}</ol><div id="isi"></div></div>`;
 app.querySelectorAll('.steps button').forEach((b,n)=>b.onclick=()=>ke(n));
 const isi=$('#isi');
 [()=>{isi.innerHTML=`${tobi(C.cerita.m)}<div class="panel"><h2>${C.cerita.j}</h2>${C.cerita.t.map(t=>`<p>${teks(t)}</p>`).join('')}<div class="row"><button class="btn">Terima misi</button></div></div>`;isi.querySelector('.btn').onclick=()=>{beriXP(id+'.cerita',10);beriLencana('mulai');ke(1)}},
  ()=>{const g=()=>{const n=Math.min(L.kartu,C.kartu.length-1),k=C.kartu[n],ak=n===C.kartu.length-1;pop.hidden=true;isi.innerHTML=`${k.m?tobi(k.m):''}<article class="panel"><div class="fig">${k.g||''}</div><h2>${k.j}</h2><p>${teks(k.t)}</p><div class="row sp"><button class="btn alt" ${n?'':'disabled'}>Sebelumnya</button><div class="dots" role="img" aria-label="Kartu ${n+1} dari ${C.kartu.length}">${C.kartu.map((_,z)=>`<i class="${z<=n?'on':''}"></i>`).join('')}</div><button class="btn">${ak?'Ke simulasi':'Paham, lanjut'}</button></div></article>${n===0?'<p class="note">Kata bergaris titik-titik bisa diketuk untuk melihat artinya.</p>':''}`;
    const [a,,b]=isi.querySelector('.row').children;a.onclick=()=>{L.kartu=n-1;simpan();g()};b.onclick=()=>{beriXP(id+'.kartu'+n,5);if(ak){L.kartu=0;ke(2)}else{L.kartu=n+1;simpan();g();scrollTo(0,0)}}};g()},
  ()=>{isi.innerHTML=tobi('Waktunya mengutak-atik Bumi! Tenang, yang ini boleh rusak. Selesaikan misinya untuk XP tambahan.')+C.sim.map((s,n)=>`<section class="panel sim"><h2>${SIM[s].j}</h2><p>${SIM[s].t}</p><div class="badan"></div><ul class="mis">${SIM[s].misi.map((m,z)=>`<li class="${S.xp[`${id}.sim${n}.${z}`]?'ok':''}">${m}</li>`).join('')}</ul><p class="note">${SIM[s].ket||''}</p></section>`).join('')+'<div class="row"><button class="btn" id="lj">Lanjut ke kuis</button></div>';
   isi.querySelectorAll('.sim').forEach((e,n)=>SIM[C.sim[n]].buat(e.querySelector('.badan'),z=>{const k=`${id}.sim${n}.${z}`;if(S.xp[k])return;beriXP(k,15);e.querySelectorAll('.mis li')[z].classList.add('ok')}));$('#lj').onclick=()=>ke(3)},
  ()=>{isi.innerHTML='<div class="panel"></div>';const p=isi.firstChild;rangkaian(p,C.kuis,v=>{L.kuis=Math.max(L.kuis,v);L.maks=Math.max(L.maks,4);simpan();beriXP(id+'.kuis',Math.round(v*50));if(v===1)beriLencana('kuis');
    p.innerHTML=`<h2>Nilai kuis: ${Math.round(v*100)}</h2><p>${v>=.8?'Bekalmu sudah cukup untuk melawan boss!':'Masih ada yang bolong. Boleh ulangi kuis atau baca lagi materinya sebelum ke boss.'}</p><div class="row"><button class="btn">Hadapi boss</button><button class="btn alt">Ulangi kuis</button></div>`;const b=p.querySelectorAll('.btn');b[0].onclick=()=>ke(4);b[1].onclick=()=>ke(3)})},
  ()=>{isi.innerHTML=`${tobi('Tarik napas. Semua yang kamu butuhkan sudah kamu pelajari di level ini.')}<div class="panel"><h2>Misi akhir: ${C.boss.j}</h2><p>${C.boss.t}</p><button class="btn">Mulai misi akhir</button></div>`;const p=isi.querySelector('.panel');p.querySelector('.btn').onclick=()=>{isi.querySelector('.guide').remove();p.innerHTML='<b id="hpT">Tingkat kekacauan: 100%</b><div class="hp"><i style="width:100%"></i></div><div></div>';
    const N=C.boss.soal.length;rangkaian(p.lastElementChild,C.boss.soal,v=>{const lulus=v>=.6;if(!lulus){p.innerHTML=`<h2>Nilai: ${Math.round(v*100)}. ${C.boss.kalah||"Misinya belum berhasil."}</h2><p>Butuh minimal 60. Coba baca lagi kartu yang berkaitan, lalu kembali ke sini. Boss-nya nggak ke mana-mana.</p><div class="row"><button class="btn">Coba lagi</button><button class="btn alt">Baca materi</button></div>`;const b=p.querySelectorAll('.btn');b[0].onclick=()=>ke(4);b[1].onclick=()=>ke(1);return}
     const r=(L.kuis+v)/2,s=r>=.9?3:r>=.75?2:1;L.boss=Math.max(L.boss,v);L.bintang=Math.max(L.bintang,s);L.selesai=true;S.log.unshift({t:Date.now(),id,n:Math.round(r*100),b:s});S.log=S.log.slice(0,30);simpan();beriXP(id+'.boss',Math.round(v*100));beriLencana('ch'+id);if(s===3)beriLencana('bintang');konfeti();L.baru=s;ke(5)},
     (n,k)=>{const w=Math.round(100-n/N*100);p.querySelector('.hp i').style.width=w+'%';p.querySelector('#hpT').textContent=`Tingkat kekacauan: ${w}%`})}},
  ()=>{const s=L.baru;delete L.baru;simpan();isi.innerHTML=(s?`<div class="panel big" style="margin-bottom:20px"><h2>${C.boss.menang}</h2>${bintang(s)}<p>${s<3?'Mau 3 bintang? Rata-rata kuis dan boss perlu 90 ke atas.':'Sempurna! Tobi sampai mau bertepuk tangan, sayang kakinya kebanyakan.'}</p></div>`:'')+`<div class="panel"><h2>Fakta Kilat</h2><ul class="facts">${C.fakta.map(f=>`<li>${teks(f)}</li>`).join('')}</ul><div class="row"><button class="btn" data-go="peta">Kembali ke peta</button><button class="btn alt" id="ul">Ulangi boss</button></div></div>`;$('#ul').onclick=()=>ke(4)}
 ][L.langkah]()}

function hSkor(){const b=semuaLencana(),x=totalXP(),st=LEVEL.reduce((a,l)=>a+lv(l[0]).bintang,0);
 app.innerHTML=`<div class="wrap"><h1>Papan skor pribadi</h1><p><label>Nama penjelajah<br><input class="name" id="nm" maxlength="20" value="${aman(S.nama)}" placeholder="Tulis namamu"></label></p><p>Pangkat <b>${PANGKAT[pangkat()][1]}</b>, ${x} XP, ${st} dari ${LEVEL.length*3} bintang, ${S.istilah.length} istilah dibuka. Pangkatmu mengikuti ukuran butir sedimen: dari Lempung sampai Bongkah.</p>
 <h2>Lencana</h2><div class="bdg">${Object.keys(b).map(k=>`<div class="${S.lencana[k]?'':'off'}">${gbLencana(b[k])}<b>${b[k].n}</b>${b[k].d}</div>`).join('')}</div>
 <h2>Riwayat permainan</h2>${S.log.length?`<div class="tw"><table><tr><th>Tanggal</th><th>Level</th><th>Nilai</th><th>Bintang</th></tr>${S.log.slice().sort((a,b)=>b.n-a.n).map(l=>`<tr><td>${new Date(l.t).toLocaleDateString('id-ID')}</td><td>${(LEVEL.find(z=>z[0]===l.id)||[,l.id])[1]}</td><td>${l.n}</td><td>${bintang(l.b)}</td></tr>`).join('')}</table></div>`:'<p>Belum ada catatan. Kalahkan boss pertama untuk mengisi papan ini.</p>'}
 <div class="row" style="margin-top:34px"><button class="btn alt" id="rs">Hapus semua progres</button></div></div>`;
 $('#nm').oninput=e=>{S.nama=e.target.value.trim();simpan()};$('#rs').onclick=()=>{const b=$('#rs');if(!b.dataset.yakin){b.dataset.yakin=1;b.textContent='Yakin? Ketuk lagi untuk menghapus';setTimeout(()=>{delete b.dataset.yakin;b.textContent='Hapus semua progres'},5000)}else{try{localStorage.removeItem(KUNCI)}catch(e){}S={nama:'',lv:{},xp:{},istilah:[],lencana:{},log:[]};header();hSkor()}}}

function rute(){bersih.forEach(f=>f());bersih=[];pop.hidden=true;const h=['',...location.hash.slice(1).split(/[\/-]/).filter(Boolean)];const s=h[1]==='skor';$('#nPeta').toggleAttribute('aria-current',false);$('#nSkor').toggleAttribute('aria-current',false);if(s)$('#nSkor').setAttribute('aria-current','page');else if(h[1]!=='level')$('#nPeta').setAttribute('aria-current','page');
 s?hSkor():h[1]==='level'?hLevel(h[2]):hPeta();scrollTo(0,0)}
addEventListener('hashchange',rute);header();rute();
