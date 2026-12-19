/* --- simulasi Level 21 (O1) --- */
{const rho=s=>{const T=s.T,S=s.S;return 999.84+.0679*T-.0091*T*T+1e-4*T*T*T-1.1e-6*Math.pow(T,4)+S*(.8245-.0041*T+7.6e-5*T*T)-.0057*Math.pow(S,1.5)+4.8e-4*S*S};
SIM.densitas=simu({n:'den',j:'Simulasi 1: Balapan ke Dasar',t:'Racik segumpal air, lalu lepaskan ke laut. Ia berhenti di lapisan yang densitasnya sama.',h:260,
 geser:[['T','Suhu',0,30,1,20,v=>v+' °C'],['S','Salinitas',0,42,1,30,v=>v+' psu']],
 gambar(x,W,H,s,t,dt){const g=x.createLinearGradient(0,30,0,H);g.addColorStop(0,'#7fc3d4');g.addColorStop(.5,'#14708c');g.addColorStop(1,'#0e3347');kotak(x,0,0,W,30,'#cfe6ee');kotak(x,0,30,W,H-30,g);kotak(x,0,H-16,W,16,'#8a5430');const p=rho(s),y=p<=1020?46:p>=1028.5?H-36:46+(p-1020)/8.5*(H-82);s.y=(s.y===undefined?46:s.y)+(y-(s.y||46))*Math.min(1,dt*2.2);
  [1022,1024,1026,1028].forEach(q=>{const Y=46+(q-1020)/8.5*(H-82);garis(x,'rgba(255,255,255,.35)',1,[[0,Y],[W,Y]],[5,5]);tulis(x,String(q).replace('1','1.'),W-8,Y-4,'#fff','right')});const c=s.T/30;bulat(x,W*.4,s.y+Math.sin(t*2)*2,20,`rgb(${Math.round(60+180*c)},${Math.round(130+20*c)},${Math.round(200-150*c)})`,'#fff');for(let i=0;i<Math.round(s.S/3);i++)bulat(x,W*.4-12+i*7%25,s.y-10+i*11%21,1.6,'#fff')},
 baca(s){const p=rho(s);return `Densitasnya ±**${nf(p,1)} kg/m³**. `+(p>=1028.5?'Lebih berat dari semua lapisan, jadi tenggelam sampai dasar.':p<=1020?'Sangat ringan, jadi mengapung di permukaan.':'Berhenti di tengah, di lapisan yang sama berat.')},
 capai:[['Tenggelamkan air yang dingin (maksimal 5 °C) sampai dasar',s=>s.T<=5&&rho(s)>=1028.5],['Buat air seringan air tawar: di bawah 1.002 kg/m³',s=>rho(s)<1002],['Tenggelamkan air bersuhu 15 °C atau lebih sampai dasar',s=>s.T>=15&&rho(s)>=1028.5]],
 ket:'Titik putih = garam. Pengaruh tekanan tidak dihitung, jadi angkanya berlaku untuk air di permukaan.'})}

SIM.sonar=simu({n:'son',j:'Simulasi 2: Juru Gema',t:'Atur lama gema bolak-balik. Dasar lautnya menyesuaikan dengan hitunganmu.',h:260,
 geser:[['t','Waktu gema',.4,8,.2,2,v=>nf(v)+' detik']],
 gambar(x,W,H,s,t,dt){const d=750*s.t,Y=44+d/6000*(H-74);s.y=(s.y||Y)+(Y-(s.y||Y))*Math.min(1,dt*5);kotak(x,0,0,W,36,'#cfe6ee');kotak(x,0,36,W,H,'#14708c');const a=[[0,H]];for(let i=0;i<=W+8;i+=8)a.push([i,s.y-Math.abs(i-W/2)*.04]);a.push([W,H]);poli(x,'#8a5430',a);const X=W/2;poli(x,'#b23a2e',[[X-42,24],[X+42,24],[X+28,42],[X-28,42]]);kotak(x,X-12,12,24,12,'#fff');
  const q=t%2.4/2.4,tu=q<.5,y=44+(s.y-50)*(tu?q*2:2-q*2);for(let i=0;i<3;i++){const u=y+(tu?-1:1)*i*9;if(u>44&&u<s.y){x.beginPath();x.arc(X,u-(tu?10:-10),14+i*2,tu?.6:Math.PI+.6,tu?Math.PI-.6:2*Math.PI-.6);x.strokeStyle=tu?'#fff':'#f0ad2c';x.lineWidth=3;x.stroke()}}tulis(x,nf(d,0)+' m',W-10,60,'#fff','right')},
 baca:s=>`d = 1.500 × ${nf(s.t)} ÷ 2 = **${nf(750*s.t,0)} m**. Dibagi dua karena suaranya pergi dan pulang.`,
 capai:[['Temukan dasar laut sedalam 3.000 m',s=>Math.abs(s.t-4)<.01],['Temukan dasar laut sedalam 900 m',s=>Math.abs(s.t-1.2)<.01]],
 ket:'Kecepatan suara dianggap tetap 1.500 m/s. Putih = suara pergi, kuning = gema pulang.'});
