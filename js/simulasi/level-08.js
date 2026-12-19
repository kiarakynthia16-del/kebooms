/* --- simulasi Level 8 (G6) --- */
SIM.luruh=simu({n:'luruh',j:'Simulasi 1: Jam Atom',t:'Pilih isotop dan putar waktunya. Titik merah adalah induk, titik biru adalah anak.',
 pil:[['i','Isotop',[['c','C-14'],['u','U-235'],['k','K-40']]]],geser:[['t','Waktu berlalu',0,5,.5,.5,v=>nf(v)+' waktu paruh']],
 gambar(x,W,H,s){kotak(x,0,0,W,H,'#e8f1f4');const n=Math.round(128*Math.pow(.5,s.t)),k=Math.min(W/18,24),X=(W-k*15)/2,Y=(H-k*7)/2;for(let i=0;i<128;i++){const u=i*53%128;bulat(x,X+i%16*k,Y+(i/16|0)*k,k*.34,u<n?'#b23a2e':'#14708c')}},
 baca(s){const T={c:5730,u:.704,k:1.25}[s.i],p=100*Math.pow(.5,s.t),r=Math.pow(2,s.t)-1;return `Sisa induk **${nf(p,p<10?2:1)}%**, anak : induk = ${nf(r,s.t%1?1:0)} : 1. Umurnya ${s.i==='c'?nf(T*s.t,0)+' tahun':nf(T*s.t,2)+' miliar tahun'}.`},
 capai:[['Cari umur arang yang C-14-nya tersisa 12,5%',s=>s.i==='c'&&s.t===3],['Cari umur zirkon U-235 dengan rasio anak : induk 3 : 1',s=>s.i==='u'&&s.t===2]],
 ket:'Tiap titik mewakili banyak atom. Di alam, atom mana yang meluruh duluan terjadi secara acak.'});

{const Z=['Kambrium','Ordovisium','Silur','Devon','Karbon','Perm','Trias','Jura','Kapur','Paleogen','Neogen','Kuarter'],F={a:[['Fosil P',2,4],['Fosil Q',3,5],['Fosil R',1,3]],b:[['Conodont',0,6],['Scleractinia',6,11]],c:[['Graptolit',1,2],['Trilobit',0,5],['Tumbuhan darat',2,11]]};
SIM.irisan=simu({n:'irisan',j:'Simulasi 2: Detektif Irisan Waktu',t:'Geser garis waktu sampai menyentuh semua rentang fosil pada lapisan yang kamu pilih.',
 pil:[['l','Lapisan',[['a','Lapisan 1'],['b','Lapisan 2'],['c','Lapisan 3']]]],geser:[['p','Periode',0,11,1,9,v=>Z[v]]],
 gambar(x,W,H,s,t){kotak(x,0,0,W,H,'#e8f1f4');const X=14,w=(W-28)/12;[['#c99a6b',0,6,'Paleozoikum'],['#8fa9a3',6,9,'Mesozoikum'],['#e3c39c',9,12,'Kenozoikum']].forEach(a=>{kotak(x,X+a[1]*w,10,(a[2]-a[1])*w,24,a[0]);x.font='600 11px sans-serif';x.textAlign='center';x.fillStyle='#14302e';x.fillText(a[3],X+(a[1]+a[2])/2*w,26)});
  F[s.l].forEach((f,i)=>{const y=66+i*54,ok=s.p>=f[1]&&s.p<=f[2];tulis(x,f[0],X,y,'#14302e','left');kotak(x,X+f[1]*w,y+8,(f[2]-f[1]+1)*w,18,ok?'#24704f':'#9fb1aa')});kotak(x,X+s.p*w,38,w,H-50,`rgba(240,173,44,${.4+.1*Math.sin(t*4)})`)},
 baca(s){const k=F[s.l].filter(f=>s.p<f[1]||s.p>f[2]).map(f=>f[0]);return k.length?`Pada ${Z[s.p]}, ${k.join(' dan ')} tidak ada. Geser lagi.`:`**${Z[s.p]}!** Semua fosil hidup pada masa ini, jadi itulah umur lapisannya.`},
 capai:[['Tentukan umur Lapisan 1',s=>s.l==='a'&&s.p===3],['Tentukan umur Lapisan 2',s=>s.l==='b'&&s.p===6],['Tentukan umur Lapisan 3',s=>s.l==='c'&&s.p===2]],
 ket:'Lebar kotak periode dibuat sama, jadi tidak sebanding dengan lamanya.'})}
