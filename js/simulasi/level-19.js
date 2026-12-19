/* --- simulasi Level 19 (A5) --- */
{const M=s=>s.b/s.k;
SIM.teleskop=simu({n:'tel',j:'Simulasi 1: Merakit Teropong',t:'Pilih diameter, fokus objektif, dan okulernya. Lingkaran besar adalah yang kamu lihat saat mengarah ke Bulan.',h:290,
 geser:[['D','Diameter',50,300,10,70,v=>v+' mm'],['b','Fokus objektif',400,2000,100,700,v=>nf(v,0)+' mm'],['k','Fokus okuler',5,40,1,20,v=>v+' mm']],
 gambar(x,W,H,s){langit(x,W,H);const d=14+s.D*.13,L=40+s.b/2000*(W-90),X=16,Y=44;poli(x,'#b9c8c2',[[X,Y-d/2],[X+L,Y-d/2],[X+L,Y+d/2],[X,Y+d/2]],'#fff');kotak(x,X+L,Y-6,12+s.k*.4,12,'#8fa9a3');kotak(x,X-3,Y-d/2,6,d,'#7fb7c9');
  const R=88,C=[W/2,H-R-12],m=M(s),buram=m>2*s.D,r=R*.5*m/50,g=jepit(Math.pow(s.D/m,2)*.8,.18,1);x.save();x.beginPath();x.arc(C[0],C[1],R,0,7);x.clip();kotak(x,C[0]-R,C[1]-R,2*R,2*R,'#05090c');x.globalAlpha=g;const n=buram?7:1;for(let i=0;i<n;i++){const a=i*Math.PI*2/7,q=buram&&i?9:0,o=[C[0]+Math.cos(a)*q,C[1]+Math.sin(a)*q];x.globalAlpha=buram?g*.5:g;bulat(x,o[0],o[1],r,'#f0dcc4');[[-.35,-.3,.2],[.25,.3,.26],[.35,-.35,.12],[-.1,.5,.1],[.02,-.02,.09]].forEach(k=>bulat(x,o[0]+k[0]*r,o[1]+k[1]*r,k[2]*r,'#c9b596'))}x.restore();bulat(x,...C,R,null,'#fff')},
 baca(s){const m=M(s);return `Perbesaran **${nf(m,0)}×**, f/${nf(s.b/s.D)}, daya pisah ${nf(138/s.D)}″, exit pupil ${nf(s.D/m)} mm. `+(m>2*s.D?`Batas bergunanya hanya ${2*s.D}×, jadi gambarnya **gelap dan buram**.`:`Cahayanya ${nf(Math.pow(s.D/7,2),0)} kali mata telanjang.`)},
 capai:[['Rakit teropong f/10 dengan perbesaran 100×',s=>s.b/s.D===10&&M(s)===100],['Rakit teropong cepat f/5 berdiameter 200 mm',s=>s.D===200&&s.b===1000],['Buat perbesaran yang kebablasan',s=>M(s)>2*s.D]],
 ket:'Okuler dianggap punya medan tampak 50°. Di dunia nyata, udara yang bergolak juga membuat gambar buram.'})}

SIM.paralaks=simu({n:'par',j:'Simulasi 2: Pergeseran Bintang',t:'Bumi mengelilingi Matahari, dan bintang dekat tampak bergeser di antara bintang jauh. Ubah paralaksnya.',h:270,
 geser:[['p','Paralaks',.01,1,.01,.5,v=>nf(v,2)+'″']],
 gambar(x,W,H,s,t){langit(x,W,H,70);const X=W/2,Y=H-34,r=Math.min(80,W*.25),d=1/s.p,S=Y-52-Math.log10(d)/2*108,a=t*1.3,E=[X+r*Math.cos(a),Y+10*Math.sin(a)];x.beginPath();x.ellipse(X,Y,r,10,0,0,7);x.strokeStyle='rgba(255,255,255,.5)';x.lineWidth=1.5;x.stroke();bulat(x,X,Y,9,'#f0ad2c');
  const at=e=>{const k=(Y-24)/(Y-S);return [jepit(e+(X-e)*k,10,W-10),24]};garis(x,'rgba(240,173,44,.4)',1.5,[[X-r,Y],at(X-r)],[5,4]);garis(x,'rgba(240,173,44,.4)',1.5,[[X+r,Y],at(X+r)],[5,4]);garis(x,'#fff',1.5,[E,at(E[0])]);bulat(x,...at(E[0]),6,null,'#d9763f');bulat(x,X,S,7,'#d9763f','#fff');bulat(x,...E,6,'#7fb7c9','#fff')},
 baca:s=>{const d=1/s.p;return `d = 1 ÷ ${nf(s.p,2)} = **${nf(d,d<10?2:0)} pc** = ${nf(d*3.26,d<10?1:0)} tahun cahaya. Makin jauh bintangnya, makin kecil pergeserannya.`},
 capai:[['Cari bintang yang jaraknya tepat 1 parsek',s=>s.p===1],['Cari bintang yang jaraknya 50 parsek',s=>Math.abs(s.p-.02)<.001]],
 ket:'Sudutnya sangat diperbesar. Bintang terdekat, Proxima Centauri, paralaksnya pun masih kurang dari 1″.'});
