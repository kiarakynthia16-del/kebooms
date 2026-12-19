/* --- simulasi Level 22 (O2) --- */
{const suhu=s=>s.T>=23&&s.T<=29,asin=s=>s.S>=32&&s.S<=42,dangkal=s=>s.z<50,sehat=s=>suhu(s)&&asin(s)&&dangkal(s),putih=s=>s.T>=30&&asin(s)&&dangkal(s);
SIM.karang=simu({n:'kar',j:'Simulasi 1: Merawat Terumbu',t:'Atur suhu, salinitas, dan kedalamannya supaya karang tumbuh sehat.',h:240,
 geser:[['T','Suhu',18,34,1,21,v=>v+' °C'],['S','Salinitas',15,45,1,28,v=>v+' psu'],['z','Kedalaman',1,80,1,60,v=>v+' m']],
 gambar(x,W,H,s,t,dt){const g=jepit(1-s.z/95,.12,1),c=q=>Math.round(q*g);kotak(x,0,0,W,H,`rgb(${c(90)},${c(180)},${c(205)})`);for(let i=0;i<4;i++)poli(x,`rgba(255,255,255,${.12*g})`,[[W*(.1+i*.25),0],[W*(.18+i*.25),0],[W*(.1+i*.25)+50,H],[W*(.1+i*.25)+10,H]]);kotak(x,0,H-28,W,28,'#b79a73');
  const k=sehat(s)?1:putih(s)?.85:.5;s.k=(s.k||.5)+(k-(s.k||.5))*Math.min(1,dt*2.5);const w=sehat(s)?['#e2603f','#f0ad2c','#c2548a']:putih(s)?['#f6f3ec','#ece8de','#f6f3ec']:['#8c8a7a','#7d7a6b','#8c8a7a'];
  [.14,.32,.5,.68,.86].forEach((f,i)=>{const X=W*f,h=(62+i%2*22)*s.k,Y=H-26;[[0,-1],[-.5,-.8],[.5,-.8]].forEach(a=>{garis(x,w[i%3],9,[[X,Y],[X,Y-h*.4],[X+a[0]*h*.6,Y+a[1]*h]]);bulat(x,X+a[0]*h*.6,Y+a[1]*h,6,w[i%3])})});
  if(sehat(s))for(let i=0;i<5;i++){const X=(t*(26+i*6)+i*90)%(W+40)-20,Y=40+i*19;x.beginPath();x.ellipse(X,Y,10,5,0,0,7);x.fillStyle=i%2?'#f0ad2c':'#fff';x.fill();poli(x,i%2?'#f0ad2c':'#fff',[[X-8,Y],[X-16,Y-6],[X-16,Y+6]])}},
 baca(s){if(sehat(s))return '**Terumbu sehat!** Alga simbionnya berfotosintesis dan ikan pun datang.';if(putih(s))return '**Pemutihan!** Terlalu panas, sehingga karang kehilangan zooxanthellae.';const a=[];if(!suhu(s))a.push(s.T<23?'terlalu dingin':'terlalu panas');if(!asin(s))a.push(s.S<32?'terlalu tawar':'terlalu asin');if(!dangkal(s))a.push('terlalu dalam dan gelap');return 'Karang sulit tumbuh: '+a.join(', ')+'.'},
 capai:[['Buat terumbu yang sehat',sehat],['Lihat terjadinya pemutihan karang',putih],['Tunjukkan karang rusak hanya karena air terlalu tawar',s=>suhu(s)&&dangkal(s)&&s.S<32]],
 ket:'Di alam, pemutihan mulai terjadi saat suhu ±1 °C di atas maksimum musim panas setempat, jadi batasnya berbeda di tiap tempat.'})}

{const malam=s=>s.j>=20||s.j<=3,siang=s=>s.j>=9&&s.j<=15;
SIM.migrasi=simu({n:'mig',j:'Simulasi 2: Mudik Harian Zooplankton',t:'Putar jamnya. Kapan zooplankton naik ke permukaan?',h:260,
 geser:[['j','Jam',0,23,1,6,v=>String(v).padStart(2,'0')+'.00']],
 gambar(x,W,H,s,t,dt){const c=Math.max(0,Math.sin((s.j-6)/12*Math.PI)),m=.15+.85*c,q=a=>Math.round(a*m);kotak(x,0,0,W,48,`rgb(${q(190)},${q(222)},${q(235)})`);const a=((s.j-6)/12)*Math.PI;if(c>0)bulat(x,W/2-Math.cos(a)*W*.42,44-Math.sin(a)*26,10,'#f0ad2c');else bulat(x,W*.8,22,9,'#f0dcc4');const g=x.createLinearGradient(0,48,0,H);g.addColorStop(0,`rgb(${q(70)},${q(160)},${q(185)})`);g.addColorStop(1,'#06141c');kotak(x,0,48,W,H,g);
  const y=66+c*(H-120);s.y=(s.y===undefined?y:s.y)+(y-(s.y===undefined?y:s.y))*Math.min(1,dt*2);for(let i=0;i<46;i++){const X=(i*73.3+Math.sin(t+i)*6)%W,Y=s.y+(i*37%40)-12+Math.sin(t*2+i)*3;bulat(x,X,Y,2.6,'#f3b0a8')}for(let i=0;i<30;i++)bulat(x,(i*.5698%1)*W,54+(i*.7549%1)*16,1.8,'#7fd08a');tulis(x,'0 m',8,64,'#fff','left');tulis(x,'dalam',8,H-8,'#fff','left')},
 baca:s=>malam(s)?'**Malam.** Zooplankton naik memakan fitoplankton, terlindung dari pemangsa yang berburu dengan mata.':siang(s)?'**Siang.** Zooplankton bersembunyi di air yang gelap.':'Cahaya sedang berubah, zooplankton ikut bergerak.',
 capai:[['Temukan waktu zooplankton berkumpul di permukaan',malam],['Temukan waktu zooplankton bersembunyi di bawah',siang]],
 ket:'Hijau = fitoplankton, merah muda = zooplankton. Kedalamannya tidak sesuai skala.'})}
