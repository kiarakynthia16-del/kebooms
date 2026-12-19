/* --- simulasi Level 20 (A6) --- */
{const b=s=>10*Math.cos(s.i*Math.PI/180),penuh=s=>b(s)<=1-s.r,kena=s=>b(s)<1+s.r;
SIM.transit=simu({n:'tr',j:'Simulasi 1: Kedipan Bintang',t:'Atur ukuran planet dan kemiringan orbitnya. Grafik di bawah menunjukkan terang bintang.',h:270,
 geser:[['r','Jari-jari planet',.01,.2,.01,.05,v=>nf(v,2)+' R bintang'],['i','Inklinasi orbit',75,90,1,86,v=>v+'°']],
 gambar(x,W,H,s,t){langit(x,W,H);const X=W/2,Y=76,R=56,f=t%5/5*2-1,px=X+f*W*.5,py=Y-b(s)*R;bulat(x,X,Y,R,'#f0ad2c');garis(x,'rgba(255,255,255,.35)',1,[[0,py],[W,py]],[4,4]);bulat(x,px,py,Math.max(2,s.r*R),'#0b1a20','#fff');
  const g=165,K=1100,cahaya=q=>{const d=Math.hypot(q-X,py-Y)/R;return d<=1-s.r?s.r*s.r:d>=1+s.r?0:s.r*s.r*(1+s.r-d)/(2*s.r)};tulis(x,'terang bintang',10,g-8,'#fff','left');const a=[];for(let q=0;q<=W;q+=2)a.push([q,g+14+cahaya(q)*K]);garis(x,'#7fb7c9',3,a);bulat(x,px,g+14+cahaya(px)*K,6,'#d9763f','#fff')},
 baca:s=>penuh(s)?`Redup = ${nf(s.r,2)}² = **${nf(s.r*s.r*100,2)}%**.`+(Math.abs(s.r-.1)<.001?' Ini kira-kira Jupiter di depan bintang mirip Matahari.':Math.abs(s.r-.01)<.001?' Ini kira-kira Bumi di depan Matahari, sangat sulit diukur.':''):kena(s)?'Planet hanya menyerempet tepi bintang, jadi redupnya tidak penuh.':'**Tidak ada transit.** Planetnya ada, tetapi lewat di luar piringan bintang.',
 capai:[['Buat bintang meredup tepat 1%',s=>penuh(s)&&Math.abs(s.r-.1)<.001],['Buat bintang meredup tepat 4%',s=>penuh(s)&&Math.abs(s.r-.2)<.001],['Sembunyikan planetnya dari metode transit',s=>!kena(s)]],
 ket:'Jarak orbit dianggap 10 kali jari-jari bintang. Turunnya kurva sangat diperbesar.'})}

{const L={mat:1,redup:.04,terang:9},A=s=>Math.sqrt(L[s.b]),di=s=>{const q=s.d/A(s);return q<.95?-1:q>1.4?1:0};
SIM.huni=simu({n:'huni',j:'Simulasi 2: Mencari Tempat Piknik',t:'Pilih bintangnya, lalu geser planet sampai airnya bisa cair. Pita hijau adalah zona layak huni.',h:200,
 pil:[['b','Bintang',[['mat','Matahari'],['redup','0,04 L☉'],['terang','9 L☉']]]],geser:[['d','Jarak planet',.1,5,.1,.5,v=>nf(v)+' SA']],
 gambar(x,W,H,s,t){langit(x,W,H);const Y=H/2,p=d=>34+Math.sqrt(d/5)*(W-60),a=p(.95*A(s)),c=p(1.4*A(s));kotak(x,a,34,c-a,H-68,'rgba(60,160,110,.65)');bulat(x,0,Y,{mat:26,redup:15,terang:34}[s.b],{mat:'#f5cf55',redup:'#e2603f',terang:'#ffffff'}[s.b]);const k=di(s),X=p(s.d);bulat(x,X,Y,11,k<0?'#b23a2e':k>0?'#dbe9ef':'#14708c','#fff');if(k===0)for(let i=0;i<3;i++)bulat(x,X-4+i*4,Y-3+i%2*5,2.5,'#24704f');tulis(x,'panas',48,24,'#fff','left');tulis(x,'beku',W-10,24,'#fff','right')},
 baca:s=>`Pusat zona ≈ √${nf(L[s.b],s.b==='redup'?2:0)} = ${nf(A(s))} SA. `+[`**Terlalu panas**, airnya menguap.`,`**Pas!** Air bisa cair di permukaannya.`,`**Terlalu dingin**, airnya membeku.`][di(s)+1],
 capai:[['Temukan zona layak huni di bintang redup 0,04 L☉',s=>s.b==='redup'&&di(s)===0],['Temukan zona layak huni di bintang terang 9 L☉',s=>s.b==='terang'&&di(s)===0]],
 ket:'Batas zona memakai 0,95–1,4 kali √L. Jarak digambar dengan skala akar.'})}
