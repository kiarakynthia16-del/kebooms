/* --- simulasi Level 14 (M5) --- */
{const nino=s=>s.p<=25,nina=s=>s.p>=80;
SIM.enso=simu({n:'enso',j:'Simulasi 1: Tarik Ulur Pasifik',t:'Atur kuat angin pasat dan keadaan Samudra Hindia. Ke mana air hangat dan hujannya pindah?',h:250,
 pil:[['i','IOD',[['net','Netral'],['pos','Positif']]]],geser:[['p','Angin pasat',0,100,5,50,v=>v<=25?'lemah':v>=80?'kuat':'sedang']],
 gambar(x,W,H,s,t,dt){s.q=(s.q===undefined?50:s.q)+(s.p-(s.q===undefined?50:s.q))*Math.min(1,dt*3);const q=s.q/100,Y=110;kotak(x,0,0,W,Y,'#cfe6ee');kotak(x,0,Y,W,H,'#14708c');const a=Y+22+q*64,b=Y+64-q*58;poli(x,'#d9763f',[[0,Y],[W,Y],[W,b],[0,a]]);
  poli(x,'#24704f',[[0,Y-16],[26,Y-12],[34,Y+10],[0,Y+26]]);poli(x,'#8a5430',[[W,Y-34],[W-16,Y-20],[W-26,Y+14],[W,Y+40]]);const X=W*(.76-q*.58);[[-22,15],[0,22],[22,16]].forEach(c=>bulat(x,X+c[0],46,c[1],'#f6f8f8'));for(let i=0;i<8;i++){const f=(t*1.2+i*.3)%1;garis(x,'#14708c',2,[[X-26+i*7,62+f*36],[X-28+i*7,69+f*36]])}
  for(let i=0;i<3;i++){const c=W*.75-i*W*.17;panah(x,c,Y-8,c-8-q*40,Y-8,'#14302e',3)}tulis(x,'Indonesia',6,H-10,'#fff','left');tulis(x,'Peru',W-6,H-10,'#fff','right');tulis(x,'air dingin',W/2,H-32,'#fff')},
 baca(s){const n=nino(s)?'**El Niño.** Air hangat dan hujan bergeser ke timur. Indonesia kering, Peru kebanjiran.':nina(s)?'**La Niña.** Air hangat menumpuk di barat. Indonesia lebih basah dari biasanya.':'**Kondisi normal.** Air hangat dan hujan berada di Pasifik barat.';return n+(s.i==='pos'?nino(s)?' Ditambah IOD positif, kekeringannya **parah**, seperti tahun 1997.':' IOD positif mengurangi hujan di Indonesia bagian barat.':'')},
 capai:[['Buat kondisi El Niño',nino],['Buat kondisi La Niña',nina],['Buat kekeringan separah tahun 1997',s=>nino(s)&&s.i==='pos']],
 ket:'Jingga = air hangat. Batas bawahnya adalah termoklin, yang mendalam di Peru saat El Niño.'})}

{const jadi=s=>s.T>=26.5&&s.l>5&&s.g<=12;
SIM.siklon=simu({n:'siklon',j:'Simulasi 2: Dapur Siklon',t:'Racik suhu laut, lintang, dan geser angin. Kapan pusarannya terbentuk?',h:260,
 geser:[['T','Suhu laut',22,31,.5,25,v=>nf(v)+' °C'],['l','Lintang',0,30,1,10,v=>v?v+'° LU':'ekuator'],['g','Geser angin',0,30,1,20,v=>v+' m/s']],
 gambar(x,W,H,s,t,dt){kotak(x,0,0,W,H,s.T>=26.5?'#1b7f93':'#14506e');s.u=(s.u||0)+((jadi(s)?1:0)-(s.u||0))*Math.min(1,dt*2.5);const X=W/2,Y=H/2,u=s.u,R=H*.42;x.lineCap='round';for(let a=0;a<4;a++){for(let i=0;i<26;i++){const f=i/26,r=14+f*R,A=a*Math.PI/2+f*3.6+(-t*1.6)*u,ac=(1-u)*(i*37%50-25)+(1-u)*s.g*f*2.4;bulat(x,X+Math.cos(A)*r+ac,Y+Math.sin(A)*r*(.8+.2*u)+(1-u)*(i*53%36-18),3+f*9,`rgba(255,255,255,${.22+u*.45*(1-f*.6)})`)}}
  if(u>.6){bulat(x,X,Y,11,'#1b7f93','#fff');tulis(x,'lubang di tengah = mata',8,H-10,'#fff','left')}x.lineCap='butt'},
 baca(s){if(jadi(s))return '**Siklon tropis terbentuk!** Berputar berlawanan jarum jam karena berada di belahan utara.';const a=[];if(s.T<26.5)a.push('lautnya kurang hangat');if(s.l<=5)a.push('Coriolis terlalu lemah untuk memutar udara');if(s.g>12)a.push('geser anginnya merobek awan');return 'Belum terbentuk: '+a.join(', ')+'.'},
 capai:[['Buktikan siklon gagal di ekuator, walau laut hangat dan geser angin lemah',s=>s.l===0&&s.T>=26.5&&s.g<=12],['Buat siklon tropis di belahan utara',jadi]],
 ket:'Batas geser angin 12 m/s dipakai untuk menyederhanakan. Di alam, perubahannya bertahap dan butuh gangguan awal.'})}
