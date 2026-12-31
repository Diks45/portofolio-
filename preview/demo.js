'use strict';
const $=selector=>document.querySelector(selector);
const names={tasik:'TasikTour',mandani:'Mandani Fotocopy',umkm:'Kasir UMKM',keuangan:'Keuangan'};
const key=new URLSearchParams(location.search).get('p');
const app=Object.hasOwn(names,key)?key:'tasik';
const tour=app==='tasik';
const rupiah=new Intl.NumberFormat('id-ID',{maximumFractionDigits:0});
const rp=n=>'Rp'+rupiah.format(n);
const sum=rows=>rows.reduce((n,row)=>n+row,0);
const dialog=$('dialog'), body=$('.body'), foot=$('footer');
let opener;
function openPanel(title,html,actions=''){
  opener=document.activeElement;
  $('#title').textContent=title;
  body.innerHTML=html;
  foot.innerHTML=actions;
  dialog.showModal();
  body.scrollTop=0;
}
$('#close').onclick=()=>dialog.close();
dialog.onclick=e=>{if(e.target===dialog){
  const r=dialog.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)dialog.close();
}};
dialog.onclose=()=>{if(!dialog.open)opener?.focus({preventScroll:true})};
document.documentElement.dataset.demo=app;
document.title=names[app]+' · Preview proyek';
$('h1').textContent=names[app];
$('#overline').textContent={tasik:'Jelajah Tasikmalaya',mandani:'Kasir / Cetak & alat tulis',umkm:'Kedai / Menu hari ini',keuangan:'Proyek tim / Frontend · Flutter & Dart'}[app];

function finance(){
  $('#back').href='/#mobile';
  const area=$('#finance');
  area.hidden=false;
  const records=[['Uang saku',1500000],['Transportasi',-125000],['Makan',-210000],['Desain',350000],['Internet',-95000]];
  const income=sum(records.map(([,v])=>Math.max(v,0)));
  const spend=()=>-sum(records.map(([,v])=>Math.min(v,0)));
  area.innerHTML=`<section class="balance"><p>Saldo bulan ini</p><h2 id="balance" role="status"></h2><div class="line"><span>Pemasukan</span><b>${rp(income)}</b></div><div class="line"><span>Pengeluaran</span><b id="spent"></b></div></section>
  <section class="panel ledger"><h2>Catatan transaksi</h2><div id="entries"></div><button class="primary shine" id="add">+ Catat pengeluaran</button> <button id="reset">Atur ulang</button></section>
  <section class="panel"><h2>Chatbot · Simulasi</h2><p>Pilih pertanyaan untuk melihat jawaban dari data contoh di layar ini. Tanpa koneksi AI.</p><button id="big">Pengeluaran terbesar?</button> <button id="left">Berapa sisa saldo?</button><p id="reply" role="status" hidden></p></section>`;
  function refresh(){
    $('#balance').textContent=rp(income-spend());
    $('#spent').textContent=rp(spend());
    $('#entries').innerHTML=records.map(([name,v])=>`<div class="line"><span>${name}</span><b class="${v>0?'up':''}">${v>0?'+':'−'} ${rp(Math.abs(v))}</b></div>`).join('');
    $('#reply').hidden=true;
    $('#reset').disabled=records.length===5;
  }
  $('#reset').onclick=()=>{records.splice(5);refresh()};
  $('#add').onclick=()=>{
    openPanel('Catat pengeluaran',`<p>Data contoh hanya berlaku selama halaman ini terbuka.</p><label>Kategori<select id="kind"><option>Makan</option><option>Transportasi</option><option>Internet</option><option>Buku</option></select></label><label>Nominal (Rp)<input type="number" inputmode="numeric" id="amount" required min="1" max="1000000000" step="1" value="25000"></label>`,'<button id="save" class="primary">Simpan contoh</button>');
    $('#save').onclick=()=>{
      if(!$('#amount').reportValidity())return;
      records.push([$('#kind').value,-$('#amount').valueAsNumber]);
      refresh();dialog.close();
    };
  };
  function answer(s){$('#reply').hidden=false;$('#reply').textContent=s}
  $('#big').onclick=()=>{
    const [label,v]=records.reduce((a,b)=>a[1]<b[1]?a:b);
    answer('Transaksi pengeluaran terbesar adalah '+label+' sebesar '+rp(-v)+'.');
  };
  $('#left').onclick=()=>answer('Saldo '+rp(income-spend())+' dari pemasukan '+rp(income)+' dikurangi pengeluaran '+rp(spend())+'.');
  refresh();
}

function catalog(){
  const categories=['Danau','Bukit','Pantai','Budaya'];
  const reviews=['Airnya tenang saat pagi.','Pemandangan dari puncaknya luas.','Langit sore jadi bagian favorit saya.','Saya suka belajar langsung dari perajin.'];
  const places='Situ Arunika|Bukit Awan|Pantai Karang Biru|Kampung Tenun|Talaga Rimba|Puncak Mentari|Teluk Cendana|Galeri Anyaman|Situ Teratai|Bukit Pinus|Pantai Pasir Emas|Desa Gerabah|Danau Cemara|Pasir Hening|Pantai Lembayung|Kampung Batik|Situ Angsana|Bukit Pelangi|Tanjung Jingga|Saung Seni|Talaga Embun|Puncak Hijau|Teluk Senja'.split('|');
  const details=['Berjalan menyusuri tepian danau dan singgah di dermaga kayu.','Ikuti jalur pendek menuju gardu pandang di atas bukit.','Susuri garis pantai hingga ke tempat melihat matahari terbenam.','Kunjungi ruang lokakarya dan jelajahi koleksi kerajinan lokal.'];
  const data={
    tasik:places.map((name,i)=>[name,categories[i%4],0,details[i%4]]),
    mandani:[
      ['Fotokopi A4','Cetak',500,'Hitam putih, satu sisi per lembar.'],
      ['Cetak warna','Cetak',2500,'Cetak berwarna pada kertas A4, per lembar.'],
      ['Jilid spiral','Jilid',8000,'Sampul transparan dan spiral untuk satu dokumen.'],
      ['Laminasi','Jilid',4000,'Pelapis bening per lembar A4.'],
      ['Pulpen','ATK',3000,'Tinta hitam dengan ujung 0,5 mm.'],
      ['Buku catatan','ATK',12000,'Buku bergaris ukuran A5, 40 lembar.']
    ],
    umkm:[
      ['Kopi susu','Minuman',15000,'Kopi, susu segar, dan gula aren.'],
      ['Matcha','Minuman',18000,'Teh hijau dengan susu.'],
      ['Donat','Camilan',8000,'Donat stroberi dengan taburan cokelat.'],
      ['Roti bakar','Camilan',12000,'Dua potong roti panggang mentega.'],
      ['Teh manis','Minuman',6000,'Teh melati dengan gula.'],
      ['Kukis','Camilan',9000,'Kukis dengan keping cokelat.']
    ]
  };
  const items=data[app].map(([name,group,price,desc],id)=>({id,name,group,price,desc,image:artwork(id,app),rating:(4.3+(id*3%7)/10).toFixed(1)}));
  const grid=$('#grid'),query=$('#search'),cart=$('#cart'),report=$('#report');
  const rows=new Map(), sales=[], featured=new Set();
  let filter='Semua';
  $('#catalog').hidden=report.hidden=false;
  report.textContent=tour?'Dashboard':'Laporan';
  query.placeholder=tour?'Cari destinasi':'Cari produk';
  query.setAttribute('aria-label',query.placeholder);
  const filters=['Semua',...new Set(items.map(x=>x.group))];
  $('#filters').innerHTML=filters.map(f=>`<button aria-pressed="${f===filter}">${f}</button>`).join('');
  $('#filters').onclick=e=>{if(e.target.matches('button')){filter=e.target.textContent;render()}};
  query.oninput=render;
  function render(){
    document.querySelectorAll('#filters button').forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===filter)));
    const visible=items.filter(x=>(filter==='Semua'||x.group===filter)&&x.name.toLowerCase().includes(query.value.toLowerCase().trim()));
    if(tour)visible.sort((a,b)=>Number(featured.has(b.id))-Number(featured.has(a.id)));
    $('#results').textContent=tour?visible.length+' dari 23 destinasi · Nama dan ulasan rekaan':visible.length+' produk · Pilih gambar untuk detail';
    grid.innerHTML=visible.map(x=>`<article class="tile" data-id="${x.id}">
      <button class="swap" aria-label="Detail ${x.name}"><img src="${x.image}" alt=""><img src="${x.image}" alt=""><span class="glass"><b>${x.name}</b><span>${tour?(featured.has(x.id)?'Pilihan · ':'')+x.group+' · ★ '+x.rating:rp(x.price)}</span></span></button>
      <button class="crop" aria-pressed="false" aria-label="Perbesar gambar ${x.name}"><svg width="22" height="22" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" fill="none" aria-hidden="true"><circle cx="10" cy="10" r="7"/><path d="m15 15 6 6M7 10h6M10 7v6"/></svg></button>
      <button class="primary shine" style="--delay:${x.id*.12}s" aria-label="${tour?'Lihat':'Tambah'} ${x.name}">${tour?'Lihat ulasan':'＋ Tambah'}</button></article>`).join('');
    if(!visible.length){
      grid.innerHTML='<p>Tidak ditemukan.</p><button>Tampilkan semua</button>';
      grid.querySelector('button').onclick=()=>{query.value='';filter='Semua';render();query.focus()};
    }
  }
  grid.onclick=e=>{
    const tile=e.target.closest('.tile'),b=e.target.closest('button');
    if(!tile||!b)return;
    const x=items[+tile.dataset.id],image=tile.querySelector('.swap');
    if(b.matches('.crop'))b.setAttribute('aria-pressed',String(image.classList.toggle('is-detail')));
    else if(tour||b===image)detail(x);
    else add(x,1,image.getBoundingClientRect());
  };
  function step(n,label){
    return `<div class="step"><button data-delta="-1" aria-label="Kurangi ${label}">−</button><b>${n}</b><button data-delta="1" aria-label="Tambah satu ${label}">+</button></div>`;
  }
  function detail(x){
    const image=`<img class="art" src="${x.image}" alt=""><p>${x.desc}</p>`;
    if(tour){
      openPanel(x.name,image+`<h3>Ulasan contoh · ★ ${x.rating}</h3><p>“${reviews[x.id%4]}”</p>`,'<button class="primary">Kembali ke katalog</button>');
      foot.firstChild.onclick=()=>dialog.close();return;
    }
    let n=1;
    openPanel(x.name,image+`<b>${rp(x.price)} per unit</b>`,step(n,x.name)+'<button class="primary shine"></button>');
    const update=()=>{
      foot.querySelector('b').textContent=n;
      foot.querySelector('.primary').textContent='Tambah · '+rp(x.price*n);
      foot.querySelector('[data-delta="-1"]').disabled=n===1;
      foot.querySelector('[data-delta="1"]').disabled=n===999;
    };
    foot.querySelectorAll('[data-delta]').forEach(b=>b.onclick=()=>{n+=Number(b.dataset.delta);update()});
    foot.querySelector('.primary').onclick=()=>{
      const rect=$('.art').getBoundingClientRect();
      dialog.close();add(x,n,rect);
    };
    update();
  }

  const count=()=>sum([...rows.values()]);
  const total=()=>sum([...rows].map(([id,n])=>items[id].price*n));
  function sync(message){
    cart.firstChild.textContent='Keranjang ('+count()+')';
    cart.lastChild.textContent=rp(total())+' →';
    $('#notice').textContent=message+'. '+count()+' unit, total '+rp(total());
  }
  function add(x,n,rect){
    rows.set(x.id,(rows.get(x.id)||0)+n);
    sync(n+' '+x.name+' ditambahkan');
    if(matchMedia('(prefers-reduced-motion: reduce)').matches||!Element.prototype.animate)return;
    const dest=cart.getBoundingClientRect(),img=new Image();
    img.src=x.image;img.className='fly';img.alt='';
    img.style.left=rect.left+rect.width/2-33+'px';
    img.style.top=rect.top+rect.height/2-33+'px';
    document.body.append(img);
    const dx=dest.left+58-rect.x-rect.width/2,dy=dest.y+26-rect.y-rect.height/2;
    const flight=img.animate([{transform:'scale(1)'},{transform:`translate(${dx*.45}px,${dy*.25-56}px) rotate(14deg)`},{transform:`translate(${dx}px,${dy}px) scale(.18)`,opacity:0}],{duration:510,easing:'ease-in'});
    flight.onfinish=flight.oncancel=()=>img.remove();
  }
  function drawCart(){
    body.innerHTML=[...rows].map(([id,n])=>`<div class="row" data-id="${id}"><div class="line"><b>${items[id].name}</b>${rp(items[id].price*n)}</div><div class="line">${step(n,items[id].name)}<button data-delta="0" aria-label="Hapus ${items[id].name}">Hapus</button></div></div>`).join('')||'<p>Keranjang kosong.</p>';
    if(!rows.size){
      foot.innerHTML='<button class="primary">Pilih produk</button>';
      foot.firstChild.onclick=()=>dialog.close();return;
    }
    body.insertAdjacentHTML('beforeend',`<div class="line" role="status">Total <strong>${rp(total())}</strong></div><p>Tanpa biaya tambahan atau diskon. Tidak ada pembayaran nyata.</p><label>Uang tunai contoh (Rp)<input id="cash" inputmode="numeric" autocomplete="off" placeholder="0" maxlength="13"></label><p id="change" role="status"></p>`);
    foot.innerHTML='<button id="exact">Uang pas</button><button class="primary" id="finish" disabled>Selesaikan simulasi</button>';
    const cash=$('#cash'),finish=$('#finish');
    function recalc(){
      const valid=/^\d{1,13}$/.test(cash.value),diff=Number(cash.value)-total();
      finish.disabled=!valid||diff<0;
      $('#change').textContent=!valid?'Masukkan angka rupiah tanpa pemisah.':diff<0?'Kurang '+rp(-diff):'Kembalian '+rp(diff);
    }
    cash.oninput=recalc;
    $('#exact').onclick=()=>{cash.value=total();recalc()};
    finish.onclick=()=>{
      sales.push({amount:total(),units:count()});
      body.innerHTML=`<p>Simulasi #${sales.length} tercatat di laporan sesi ini.</p><h3>Total ${rp(total())}</h3><p>Kembalian ${rp(Number(cash.value)-total())}</p>`;
      rows.clear();sync('Simulasi selesai');
      foot.innerHTML='<button class="primary">Kembali ke kasir</button>';
      foot.firstChild.onclick=()=>dialog.close();foot.firstChild.focus();
    };
    body.querySelectorAll('[data-delta]').forEach(b=>b.onclick=()=>{
      const id=+b.closest('.row').dataset.id,d=+b.dataset.delta;
      const next=d?rows.get(id)+d:0,oldCash=cash.value;
      if(next)rows.set(id,next);else rows.delete(id);
      sync('Keranjang diperbarui');drawCart();
      if(oldCash&&rows.size){$('#cash').value=oldCash;$('#cash').oninput()}
      (body.querySelector(`[data-id="${id}"] [data-delta="${d}"]`)||body.querySelector('button')||foot.firstChild).focus();
    });
  }
  cart.onclick=()=>{openPanel('Keranjang','','');drawCart()};
  report.onclick=()=>{
    if(tour){
      openPanel('Dashboard destinasi','<p>Pilih destinasi untuk ditampilkan di urutan teratas selama sesi ini.</p>'+items.map(x=>`<div class="line">${x.name}<button aria-label="Unggulkan ${x.name}" aria-pressed="${featured.has(x.id)}" data-id="${x.id}">${featured.has(x.id)?'Pilihan':'Pilih'}</button></div>`).join(''),'<button class="primary">Lihat katalog</button>');
      body.querySelectorAll('button').forEach(b=>b.onclick=()=>{
        const id=Number(b.dataset.id);
        if(featured.has(id))featured.delete(id);else featured.add(id);
        b.textContent=featured.has(id)?'Pilihan':'Pilih';
        b.setAttribute('aria-pressed',String(featured.has(id)));
      });
      foot.firstChild.onclick=()=>{filter='Semua';query.value='';dialog.close()};
      dialog.addEventListener('close',render,{once:true});
    }else{
      openPanel('Laporan sesi ini',`<h3>${rp(sum(sales.map(s=>s.amount)))} · ${sales.length} transaksi</h3><p>Transaksi simulasi hilang saat halaman dimuat ulang.</p>`+sales.map((s,i)=>`<div class="line">#${i+1} · ${s.units} unit<b>${rp(s.amount)}</b></div>`).join(''));
    }
  };
  if(!tour){
    $('aside').hidden=$('.ticker').hidden=false;
    const offers=items.map(x=>`<b>${x.name} · ${rp(x.price)}</b>`).join('');
    $('.track').innerHTML=`<span>${offers}</span><span aria-hidden="true">${offers}</span>`;
    $('.clip').tabIndex=0;
    $('#pause').onclick=()=>{
      const paused=$('.track').classList.toggle('paused');
      $('#pause').textContent=paused?'Lanjut':'Jeda';
      $('.clip').scrollLeft=0;
    };
    sync('Kasir siap');
  }
  render();
}
if(app==='keuangan')finance();else catalog();
