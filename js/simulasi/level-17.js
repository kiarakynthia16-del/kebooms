/* --- simulasi Level 17 (A3) --- */
{const de=v=>v===0?'0°':Math.abs(v)+(v>0?'° LU':'° LS'),jen=s=>{const b=90-Math.abs(s.f),sama=s.f*s.d>0;return Math.abs(s.d)>b?sama?1:-1:0};
SIM.kubah=simu({n:'kubah',j:'Simulasi 1: Kubah Langit',t:'Atur lintang tempatmu dan deklinasi bintang, lalu ikuti bintangnya berputar mengelilingi sumbu langit.',h:270,
 geser:[['f','Lintang pengamat',-90,90,1,40,de],['d','Deklinasi bintang',-90,90,1,0,v=>(v>0?'+':v<0?'−':'')+Math.abs(v)+'°']],
 gambar(x,W,H,s,t){const X=W/2,Y=H/2,R=102,r=Math.PI/180,f=s.f*r,d=s.d*r,P=[Math.cos(f),-Math.sin(f)],Q=[-Math.sin(f),-Math.cos(f)];kotak(x,0,0,W,H,'#e8f1f4');bulat(x,X,Y,R,'#14506e');x.beginPath();x.arc(X,Y,R,0,Math.PI);x.fillStyle='#24704f';x.fill();garis(x,'#fff',2,[[X-R,Y],[X+R,Y]]);
  garis(x,'#f3b0a8',2,[[X-P[0]*R,Y-P[1]*R],[X+P[0]*R,Y+P[1]*R]],[6,4]);bulat(x,X+P[0]*R,Y+P[1]*R,6,'#b23a2e','#fff');
  const ti=c=>[X+(P[0]*Math.sin(d)+Q[0]*Math.cos(d)*c)*R,Y+(P[1]*Math.sin(d)+Q[1]*Math.cos(d)*c)*R];garis(x,'#f0ad2c',2.5,[ti(1),ti(-1)]);const S=ti(Math.cos(t*1.2));bulat(x,...S,8,S[1]<=Y+1?'#f0ad2c':'#7d7a55','#fff');tulis(x,'U',X+R+14,Y+5);tulis(x,'S',X-R-14,Y+5);tulis(x,'zenit',X,Y-R-8)},
 baca(s){const h=90-Math.abs(s.f-s.d),j=jen(s);return `Tinggi saat kulminasi 90° − |${String(s.f).replace('-','−')} − (${String(s.d).replace('-','−')})| = **${h}°**. `+(j>0?'Bintang ini **sirkumpolar**, tidak pernah terbenam.':j<0?'Bintang ini tidak pernah terbit di tempatmu.':h===90?'Lewat tepat di **zenit**!':'Bintang ini terbit dan terbenam.')},
 capai:[['Di Jakarta (6° LS), buat bintang lewat tepat di zenit',s=>s.f===-6&&s.d===-6],['Di 30° LU, buat bintang yang tidak pernah terbenam',s=>s.f===30&&jen(s)>0]],
 ket:'Bola langit dilihat dari samping (dari timur atau barat). Titik merah = kutub langit utara. Hijau = di bawah horizon.'})}

{const ha=s=>((s.l-5+36)%24)-12;
SIM.sudutjam=simu({n:'sj',j:'Simulasi 2: Jam Bintang',t:'Bintang ini punya RA 5 jam. Putar waktu siderisnya dan lihat posisinya di langit.',h:230,
 geser:[['l','LST',0,23.5,.5,11.5,v=>nf(v)+' jam']],
 gambar(x,W,H,s){const X=W/2,Y=H-34,R=Math.min(W/2-24,H-64),a=ha(s)*15*Math.PI/180;kotak(x,0,0,W,H,'#14506e');for(let i=0;i<40;i++)bulat(x,i*83.7%W,i*47.3%(H-40),1,'rgba(255,255,255,.6)');garis(x,'#f3b0a8',2,[[X,Y],[X,Y-R-6]],[6,4]);tulis(x,'meridian',X,Y-R-12,'#fff');x.beginPath();x.arc(X,Y,R,Math.PI,0);x.strokeStyle='rgba(255,255,255,.4)';x.lineWidth=1.5;x.stroke();const P=[X+R*Math.sin(a),Y-R*Math.cos(a)];if(P[1]<=Y+1){garis(x,'#f0ad2c',2,[[X,Y],P]);bulat(x,...P,9,'#f0ad2c','#fff')}kotak(x,0,Y,W,H,'#24704f');tulis(x,'timur',10,H-12,'#fff','left');tulis(x,'selatan',X,H-12,'#fff');tulis(x,'barat',W-10,H-12,'#fff','right')},
 baca(s){const h=ha(s),n=nf(Math.abs(h));return `HA = ${nf(s.l)} − 5 = **${h<0?'−':''}${n} jam**. `+(h===0?'Bintang tepat di **meridian**, sedang kulminasi.':Math.abs(h)>6?'Bintang di bawah horizon.':h>0?`Sudah lewat, ${nf(h*15)}° di **barat** meridian.`:`Masih di **timur**, ${n} jam lagi kulminasi.`)},
 capai:[['Buat bintang tepat berkulminasi',s=>ha(s)===0],['Letakkan bintang 45° di barat meridian',s=>ha(s)===3],['Buat bintang yang akan kulminasi 2 jam lagi',s=>ha(s)===-2]],
 ket:'Pengamat menghadap selatan, dan bintangnya dianggap berada di ekuator langit sehingga terbit 6 jam sebelum kulminasi.'})}
