// Gambar lampu dibuat dari kode, jadi tajam di semua ukuran layar.
const BENTUK={
 kubah:'<path d="M20 80a80 80 0 0 1 160 0z" fill="W"/><path d="M52 52a56 56 0 0 1 30-34" fill="none" stroke="#fff" stroke-opacity=".45" stroke-width="7" stroke-linecap="round"/>',
 kerucut:'<path d="M84 0h32l64 104H20z" fill="W"/><path d="M84 0h13L60 104H20z" fill="#fff" fill-opacity=".2"/>',
 bola:'<circle cx="100" cy="72" r="72" fill="W"/><circle cx="74" cy="46" r="17" fill="#fff" fill-opacity=".5"/>',
 silinder:'<rect x="58" width="84" height="138" fill="W"/><rect x="68" width="14" height="138" fill="#fff" fill-opacity=".28"/>',
 lonceng:'<path d="M78 0h44c4 58 18 76 52 112H26C60 76 74 58 78 0z" fill="W"/><path d="M84 8c-3 46-12 66-32 92" fill="none" stroke="#fff" stroke-opacity=".4" stroke-width="7" stroke-linecap="round"/>',
 piring:'<path d="M74 0h52v18l70 42H4l70-42z" fill="W"/><path d="M74 18h18L46 60H4z" fill="#fff" fill-opacity=".22"/>',
 anyam:'<path d="M70 0h60c44 20 58 62 40 118H30C12 62 26 20 70 0z" fill="W"/><g fill="none" stroke="#16263a" stroke-opacity=".38" stroke-width="3"><path d="M70 0C40 40 40 80 56 118M100 0v118M130 0c30 40 30 80 14 118M46 18h108M30 44h140M24 70h152M25 96h150"/></g>',
 lipit:'<path d="M66 0h68l44 110H22z" fill="W"/><g stroke="#16263a" stroke-opacity=".28" stroke-width="3"><path d="M74 0 40 110M83 0 60 110M92 0 80 110M100 0v110M108 0l12 110M117 0l23 110M126 0l34 110"/></g>'};
const TINGGI={kubah:80,kerucut:104,bola:144,silinder:138,lonceng:112,piring:60,anyam:118,lipit:110};
let urut=0;
function lampu(bentuk,warna,tali){
 const t=TINGGI[bentuk],id='c'+(++urut),y=tali+t;
 const bola=bentuk==='bola';
 return `<svg viewBox="0 0 200 ${y+30}" aria-hidden="true"><defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#ffe08a" stop-opacity=".8"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></linearGradient><radialGradient id="${id}r"><stop offset=".3" stop-color="#ffe08a" stop-opacity=".85"/><stop offset="1" stop-color="#ffe08a" stop-opacity="0"/></radialGradient></defs>
 ${bola?`<circle class="cahaya" cx="100" cy="${tali+72}" r="170" fill="url(#${id}r)"/>`:`<path class="cahaya" d="M34 ${y}h132l130 420H-96z" fill="url(#${id})"/>`}
 <path d="M100 0V${tali}" stroke="currentColor" stroke-width="3"/><rect x="91" y="${tali-16}" width="18" height="18" fill="currentColor"/>
 ${bola?'':`<ellipse cx="100" cy="${y}" rx="20" ry="13" fill="#fff"/><ellipse class="cahaya" cx="100" cy="${y}" rx="24" ry="17" fill="#ffd34d"/>`}
 <g transform="translate(0 ${tali})">${BENTUK[bentuk].replaceAll('W',warna)}${bola?'<circle class="cahaya" cx="100" cy="72" r="72" fill="#ffe9ab"/>':''}</g></svg>`}
const PRODUK=[
 {n:'Kubah Senja',b:'kubah',w:'#cf4229',a:'#f3d9cf',h:385000,r:'Ruang makan',d:'32 cm',l:'800 lumen',m:'Aluminium cat bubuk'},
 {n:'Lonceng Pagi',b:'lonceng',w:'#f0b323',a:'#cfdde0',h:420000,r:'Ruang makan',d:'30 cm',l:'800 lumen',m:'Aluminium cat bubuk'},
 {n:'Piring Dapur',b:'piring',w:'#1f6a57',a:'#e3e8d3',h:310000,r:'Dapur',d:'38 cm',l:'1.000 lumen',m:'Baja berlapis enamel'},
 {n:'Bola Susu',b:'bola',w:'#fdfdf8',a:'#b9cdd3',h:465000,r:'Kamar tidur',d:'25 cm',l:'470 lumen',m:'Kaca buram'},
 {n:'Anyam Teras',b:'anyam',w:'#d9a45b',a:'#dfe6d6',h:275000,r:'Teras',d:'35 cm',l:'470 lumen',m:'Rotan anyam'},
 {n:'Tabung Meja Bar',b:'silinder',w:'#8a3a5e',a:'#f6dfa0',h:295000,r:'Dapur',d:'12 cm',l:'600 lumen',m:'Aluminium cat bubuk'},
 {n:'Lipit Kertas',b:'lipit',w:'#f7f3e6',a:'#d9b8ad',h:240000,r:'Kamar tidur',d:'34 cm',l:'470 lumen',m:'Kertas tebal berlapis'},
 {n:'Kerucut Baca',b:'kerucut',w:'#3b6ea5',a:'#f0e3c4',h:335000,r:'Kamar tidur',d:'28 cm',l:'600 lumen',m:'Baja cat bubuk'}];
const rp=x=>'Rp'+x.toLocaleString('id-ID');
const kartu=p=>`<button class="produk" data-n="${p.n}"><span class="alas" style="background:${p.a}">${lampu(p.b,p.w,90)}</span><span class="nama">${p.n}<span>${rp(p.h)}</span></span><small>${p.r}, ${p.d}</small></button>`;
function rincian(n){
 const p=PRODUK.find(x=>x.n===n),d=document.querySelector('dialog');
 d.innerHTML=`<div class="rinci"><div class="alas nyala">${lampu(p.b,p.w,110)}</div><div class="teks"><button class="tutup">Tutup</button><h2>${p.n}</h2><span class="harga">${rp(p.h)}</span><dl><dt>Cocok untuk</dt><dd>${p.r}</dd><dt>Diameter</dt><dd>${p.d}</dd><dt>Terang</dt><dd>${p.l}</dd><dt>Bahan</dt><dd>${p.m}</dd><dt>Kabel</dt><dd>150 cm, bisa dipendekkan</dd></dl><button class="tombol tanya">Tanya stok lewat WhatsApp</button><p class="pesan" role="status"></p></div></div>`;
 d.querySelector('.tutup').onclick=()=>d.close();
 d.querySelector('.tanya').onclick=()=>d.querySelector('.pesan').textContent='Ini contoh desain. Di website jadi, tombol ini membuka WhatsApp toko dengan nama produk yang sudah terisi.';
 d.showModal()}
document.addEventListener('click',e=>{const k=e.target.closest('.produk');if(k)rincian(k.dataset.n);if(e.target.tagName==='DIALOG')e.target.close()});
