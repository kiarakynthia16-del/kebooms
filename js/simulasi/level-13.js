/* --- simulasi Level 13 (M4) --- */
{const B=['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'],dk=s=>s.m*Math.sin((s.b-2)/6*Math.PI),
 siang=(f,d)=>{const r=Math.PI/180;return 2/15*Math.acos(jepit(-Math.tan(f*r)*Math.tan(d*r),-1,1))/r};
SIM.musim=simu({n:'musim',j:'Simulasi 1: Memiringkan Bumi',t:'Sinar Matahari datang dari kiri. Geser bulannya, lalu coba tegakkan sumbu Bumi.',h:250,
 geser:[['b','Sekitar tanggal 21',0,11,1,2,v=>B[v]],['m','Kemiringan sumbu',0,30,.5,23.5,v=>nf(v)+'°']],
 gambar(x,W,H,s,t){kotak(x,0,0,W,H,'#14302e');s.k=(s.k===undefined?dk(s):s.k)+(dk(s)-(s.k||0))*.12;const X=W*.6,Y=H/2,R=78,a=-s.k*Math.PI/180;for(let i=0;i<5;i++){const y=Y-60+i*30;panah(x,10,y,W*.6-R-12-Math.abs(i-2)*-9,y,'#f0ad2c',2)}
  bulat(x,X,Y,R,'#14708c');x.save();x.beginPath();x.arc(X,Y,R,-Math.PI/2,Math.PI/2);x.fillStyle='rgba(0,0,0,.5)';x.fill();x.restore();
  const g=(f,c,l)=>{const h=R*Math.sin(f),w=R*Math.cos(f),p=q=>[X+q*Math.cos(a)+h*Math.sin(a),Y+q*Math.sin(a)-h*Math.cos(a)];garis(x,c,l,[p(-w),p(w)])};g(0,'#f0ad2c',3);g(.698,'#fff',1.5);g(-.698,'#fff',1.5);
  const p=q=>[X+q*Math.sin(a),Y-q*Math.cos(a)];garis(x,'#fff',3,[p(-R-16),p(R+16)]);bulat(x,...p(R+16),4,'#b23a2e');tulis(x,'U',p(R+16)[0]+14,p(R+16)[1]+9,'#fff')},
 baca(s){const d=dk(s),n=Math.abs(d)<.5?'di atas ekuator':`di atas ${nf(Math.abs(d))}° ${d>0?'LU':'LS'}`;return `Matahari ${n}. Siang di 40° LU ${nf(siang(40,d))} jam, di 40° LS ${nf(siang(-40,d))} jam. `+(s.m===0?'**Sumbunya tegak, jadi tidak ada musim.**':d>5?'**Utara musim panas, selatan musim dingin.**':d<-5?'**Utara musim dingin, selatan musim panas.**':'Kedua belahan mendapat sinar hampir sama.')},
 capai:[['Buat belahan utara mengalami puncak musim panas',s=>s.b===5&&s.m>=20],['Buat belahan selatan mengalami puncak musim panas',s=>s.b===11&&s.m>=20],['Hapus semua musim',s=>s.m===0]],
 ket:'Garis kuning = ekuator, garis putih = lintang 40°. Posisi Matahari dihitung dengan pendekatan sinus.'})}

{const N=[[14.3,'A','sangat basah'],[33.3,'B','basah'],[60,'C','agak basah'],[100,'D','sedang'],[167,'E','agak kering'],[300,'F','kering'],[700,'G','sangat kering'],[1e9,'H','luar biasa kering']],Q=s=>s.k/s.b*100,tp=s=>N.find(a=>Q(s)<a[0]),sah=s=>s.k+s.b<=12;
SIM.schmidt=simu({n:'sf',j:'Simulasi 2: Kalender Hujan',t:'Atur rata-rata jumlah bulan kering dan bulan basah, lalu lihat tipe iklimnya.',h:210,
 geser:[['k','Bulan kering',0,11,1,5],['b','Bulan basah',1,12,1,6]],
 gambar(x,W,H,s){kotak(x,0,0,W,H,'#e8f1f4');const w=(W-20)/12;for(let i=0;i<12;i++){const c=i<s.b?'#14708c':i>=12-s.k?'#f0ad2c':'#b9c8c2',h=i<s.b?84:i>=12-s.k?26:54;kotak(x,10+i*w+2,110-h,w-4,h,c)}
  const u=(W-20)/8,i=N.indexOf(tp(s));N.forEach((a,j)=>{const on=sah(s)&&j===i;kotak(x,10+j*u+2,150,u-4,38,on?'#b23a2e':'#d5e6ea');tulis(x,a[1],10+j*u+u/2,174,on?'#fff':'#14302e')});tulis(x,'biru basah, abu lembap, kuning kering',W/2,134)},
 baca(s){if(!sah(s))return 'Jumlahnya lebih dari 12 bulan. Kurangi salah satunya.';const a=tp(s);return `Q = ${s.k} ÷ ${s.b} = **${nf(Q(s))}%**, tipe **${a[1]}** (${a[2]}).`},
 capai:[['Buat iklim tipe C',s=>sah(s)&&tp(s)[1]==='C'],['Buat iklim tipe A',s=>sah(s)&&tp(s)[1]==='A'],['Buat iklim tipe H',s=>sah(s)&&tp(s)[1]==='H']],
 ket:'Bulan kering di bawah 60 mm, bulan basah di atas 100 mm. Di antaranya disebut bulan lembap dan tidak ikut dihitung.'})}
