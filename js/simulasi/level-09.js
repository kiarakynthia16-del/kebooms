/* --- simulasi Level 9 (G7) --- */
{const D=[84,126,168],pas=(s,i)=>s['abc'[i]]===D[i];
SIM.episentrum=simu({n:'epi',j:'Simulasi 1: Pemburu Episentrum',t:'Selisih S–P tercatat: stasiun A 10 detik, B 15 detik, C 20 detik. Jarak = 8,4 km/s × selisih S–P. Atur jari-jari ketiga lingkaran!',h:290,
 geser:[['a','Jarak dari A',42,210,42,42,v=>v+' km'],['b','Jarak dari B',42,210,42,42,v=>v+' km'],['c','Jarak dari C',42,210,42,42,v=>v+' km']],
 gambar(x,W,H,s,t){kotak(x,0,0,W,H,'#dfe9d8');const k=.6,E=[W*.5,H*.5],S=[[-2.5,'A','#b23a2e'],[-.35,'B','#14708c'],[1.45,'C','#8a5430']].map((a,i)=>[E[0]+Math.cos(a[0])*D[i]*k,E[1]+Math.sin(a[0])*D[i]*k,a[1],a[2]]);
  S.forEach((a,i)=>{x.beginPath();x.arc(a[0],a[1],s['abc'[i]]*k,0,7);x.strokeStyle=a[3];x.lineWidth=pas(s,i)?4:2;x.stroke();poli(x,a[3],[[a[0]-8,a[1]+7],[a[0]+8,a[1]+7],[a[0],a[1]-8]]);tulis(x,a[2],a[0]+16,a[1]+5)});if([0,1,2].every(i=>pas(s,i))){bulat(x,E[0],E[1],8+3*Math.sin(t*6),'#f0ad2c','#14302e');tulis(x,'episentrum',E[0],E[1]+26)}},
 baca(s){const n=[0,1,2].filter(i=>pas(s,i)).length;return n===3?'**Ketemu!** Tiga lingkaran berpotongan di satu titik. Itulah episentrumnya.':`${n} dari 3 lingkaran sudah pas. Kalikan selisih S–P dengan 8,4 km/s.`},
 capai:[['Atur lingkaran A dengan tepat',s=>pas(s,0)],['Temukan episentrum dari tiga stasiun',s=>[0,1,2].every(i=>pas(s,i))]],
 ket:'Memakai Vp = 6 dan Vs = 3,5 km/s. Gempanya dianggap sangat dangkal, jadi jarak ke sumber ≈ jarak ke episentrum.'})}

{const h=[5000,4000,2500,1000,200,50,10],v=s=>Math.sqrt(9.8*h[s.d]),T=s=>Math.pow(4000/h[s.d],.25);
SIM.tsunami=simu({n:'tsu',j:'Simulasi 2: Mengejar Tsunami',t:'Ubah kedalaman laut. Perhatikan kecepatan dan tinggi gelombangnya.',
 geser:[['d','Kedalaman laut',0,6,1,3,i=>nf(h[i],0)+' m']],
 gambar(x,W,H,s,t,dt){kotak(x,0,0,W,H,'#cfe6ee');s.p=((s.p||0)+dt*v(s)*.9)%(W+160);s.q=(s.q||40)+(([176,160,136,106,76,60,48][s.d])-(s.q||40))*Math.min(1,dt*4);const Y=86,A=T(s)*13,P=s.p-80;x.beginPath();x.moveTo(0,H);for(let i=0;i<=W;i+=4)x.lineTo(i,Y-A*Math.exp(-Math.pow((i-P)/(20+v(s)*.22),2)));x.lineTo(W,H);x.fillStyle='#14708c';x.fill();kotak(x,0,Y+s.q*.8,W,H,'#e3c39c');tulis(x,nf(h[s.d],0)+' m',W/2,Y+Math.min(26,s.q*.5),'#fff')},
 baca:s=>`Kecepatan √(9,8 × ${nf(h[s.d],0)}) = ${nf(v(s),0)} m/s = **${nf(v(s)*3.6,0)} km/jam**. Gelombang 1 m di kedalaman 4.000 m menjadi **${nf(T(s))} m** di sini.`,
 capai:[['Buat tsunami melaju di atas 700 km/jam',s=>v(s)*3.6>700],['Buat tsunami meninggi lebih dari 4 kali',s=>T(s)>4]],
 ket:'Tinggi dihitung dengan hukum Green. Kedalaman di gambar tidak sesuai skala.'})}
