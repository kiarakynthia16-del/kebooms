/* --- simulasi Level 18 (A4) --- */
{const L=s=>s.R*s.R*Math.pow(s.T/5772,4),K=T=>[[3700,'M','#e2603f'],[5200,'K','#f09a4a'],[6000,'G','#f5cf55'],[7500,'F','#f7ecc0'],[10000,'A','#ffffff'],[1e9,'B','#a9cdf0']].find(a=>T<a[0]);
SIM.bintang=simu({n:'btg',j:'Simulasi 1: Merakit Bintang',t:'Atur jari-jari dan suhu bintang, lalu lihat posisinya di diagram HR. Garis tebal adalah deret utama.',h:270,
 geser:[['R','Jari-jari',1,100,1,1,v=>v+' R☉'],['T','Suhu',2500,20000,500,6000,v=>nf(v,0)+' K']],
 gambar(x,W,H,s){langit(x,W,H,30);const px=T=>30+(Math.log10(26000)-Math.log10(T))/(Math.log10(26000)-Math.log10(2300))*(W-50),py=l=>H-36-(Math.log10(l)+2)/8.2*(H-60);garis(x,'rgba(255,255,255,.6)',1.5,[[22,14],[22,H-26],[W-10,H-26]]);garis(x,'rgba(127,183,201,.45)',13,[[25000,9000],[15000,700],[10000,50],[7500,9],[5772,1],[4500,.2],[3500,.03]].map(a=>[px(a[0]),py(a[1])]));
  tulis(x,'panas',30,H-9,'#fff','left');tulis(x,'dingin',W-10,H-9,'#fff','right');tulis(x,'terang',30,22,'#fff','left');bulat(x,px(5772),py(1),4,null,'#fff');const c=K(s.T);bulat(x,px(s.T),py(L(s)),5+Math.log10(s.R)*8,c[2],'#14302e')},
 baca(s){const l=L(s);return `L = ${s.R}² × (${nf(s.T,0)} ÷ 5.772)⁴ = **${nf(l,l<10?1:0)} L☉**, kelas **${K(s.T)[1]}**. `+(s.R>=10?s.T<=5000?'Bintang raksasa dingin, di kanan atas.':'Raksasa yang sangat terang.':'Matahari ditandai lingkaran putih kecil.')},
 capai:[['Rakit raksasa merah: minimal 20 R☉ dan di bawah 3.700 K',s=>s.R>=20&&s.T<3700],['Buat bintang yang lebih terang dari 10.000 Matahari',s=>L(s)>1e4],['Buat bintang 2 R☉ yang suhunya kira-kira 2 kali Matahari',s=>s.R===2&&s.T===11500]],
 ket:'R☉ dan L☉ artinya jari-jari dan luminositas Matahari. Ukuran bintang di gambar memakai skala logaritma.'})}

{const T=s=>279*Math.pow(1-s.A,.25)/Math.sqrt(s.a)*(s.g==='ada'?1.19:1),bumi=s=>s.a===1&&Math.abs(s.A-.3)<.01;
SIM.suhuplanet=simu({n:'sp',j:'Simulasi 2: Termostat Planet',t:'Atur jarak, albedo, dan atmosfernya. Berapa suhu planetmu?',h:210,
 pil:[['g','Gas rumah kaca',[['tidak','Tidak ada'],['ada','Ada']]]],geser:[['a','Jarak',.4,6,.1,2,v=>nf(v)+' SA'],['A','Albedo',0,.9,.05,.5,v=>nf(v,2)]],
 gambar(x,W,H,s,t){langit(x,W,H);const Y=H/2,X=70+Math.sqrt((s.a-.4)/5.6)*(W-125);bulat(x,0,Y,38,'#f0ad2c');const k=T(s),c=k>373?'#b23a2e':k>=273?'#24704f':k>200?'#7fb7c9':'#dbe9ef';for(let i=0;i<3;i++){const q=(t*.6+i/3)%1;bulat(x,40+q*Math.max(0,X-66),Y-6+i*6,2.5,'#f0ad2c');if(i/3<s.A+.05&&s.A>0)bulat(x,X-20-q*34,Y-22-q*34+i*5,2.5,'#fff')}if(s.g==='ada')bulat(x,X,Y,29,'rgba(240,173,44,.35)');bulat(x,X,Y,20,c,'#fff');tulis(x,nf(k-273,0).replace('-','−')+' °C',X,Y+50,'#fff')},
 baca(s){const k=T(s);return `Suhunya ±**${nf(k,0)} K** (${nf(k-273,0).replace('-','−')} °C). `+(k>373?'Air mendidih.':k>=273?'Air bisa cair di sini.':'Air membeku.')},
 capai:[['Hitung suhu Bumi tanpa atmosfer (1 SA, albedo 0,30)',s=>bumi(s)&&s.g==='tidak'],['Buat planet berjarak 4 SA dengan albedo nol',s=>s.a===4&&s.A===0],['Beri Bumi selimut gas rumah kaca',s=>bumi(s)&&s.g==='ada']],
 ket:'Dengan gas rumah kaca dipakai model satu lapisan (1,19 kali), hasilnya ±304 K. Suhu rata-rata Bumi sebenarnya 288 K.'})}
