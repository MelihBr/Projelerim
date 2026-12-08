// Kelime Türet: verilen harflerden kelimeler üret; her gün herkese aynı harfler
{
const $=id=>document.getElementById(id);
const {store,SFX,esc}=Hub;
const tr=s=>s.toLocaleUpperCase('tr');
// sözlük: Kelime Türet sözlüğü + Beş Harf listeleri
const DICT=new Set([...window.SOZLUK,...Object.values(window.KELIMELER).flatMap(s=>s.split(/\s+/))].map(tr).filter(w=>w.length>=3&&/^[A-ZÇĞIİÖŞÜ]+$/.test(w)));
const WORDS=[...DICT];
const cnt=w=>{const c={};for(const ch of w)c[ch]=(c[ch]||0)+1;return c};
const fits=(w,c)=>{const d={};for(const ch of w){d[ch]=(d[ch]||0)+1;if(d[ch]>(c[ch]||0))return false}return true};
const subs=b=>{const c=cnt(b);return WORDS.filter(w=>w.length<=b.length&&fits(w,c))};
// seviye: çocukta 5 harf, yetişkinde 6-7 harf; en az bu kadar kelime çıkan kökler seçilir
const LV={cocuk:{lens:[5],min:5,max:12},yetiskin:{lens:[6,7],min:8,max:16}};
const pools={};
function pool(l){
  if(!pools[l]){const L=LV[l];pools[l]=WORDS.filter(w=>L.lens.includes(w.length)).map(b=>[b,subs(b)]).filter(([,s])=>s.length>=L.min).sort((a,b)=>a[0].localeCompare(b[0],'tr'))}
  return pools[l];
}
let P=null,lvl='yetiskin',mode='gun';
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

function make(daily){
  const pl=pool(lvl);
  const [base,all]=daily?pl[Math.floor(Hub.rng(Hub.dayNo()*131+(lvl==='cocuk'?7:0))()*pl.length)]:pl[Math.floor(Math.random()*pl.length)];
  // en uzunlar öncelikli, en fazla max kelime; kök kelime mutlaka listede
  const targets=all.slice().sort((a,b)=>b.length-a.length||a.localeCompare(b,'tr')).slice(0,LV[lvl].max).sort((a,b)=>a.length-b.length||a.localeCompare(b,'tr'));
  let letters=shuffle([...base]);
  if(letters.join('')===base)letters=shuffle(letters);
  return {base,targets,letters,found:[],extra:[],shown:{},hints:0,pts:0,pick:[],daily,over:false};
}
function saveDaily(){if(P&&P.daily)store.set('tr-daily',{date:Hub.dkey(),lvl,base:P.base,letters:P.letters,found:P.found,extra:P.extra,shown:P.shown,hints:P.hints,pts:P.pts,over:P.over})}
function start(){
  if(mode==='gun'){
    P=make(true);
    const s=store.get('tr-daily',null);
    if(s&&s.date===Hub.dkey()&&s.lvl===lvl&&s.base===P.base)Object.assign(P,{letters:s.letters,found:s.found,extra:s.extra||[],shown:s.shown||{},hints:s.hints,pts:s.pts,over:s.over});
  }else P=make(false);
  draw();
  msg(P.over?'Bugünkü bulmacayı bitirdin. Yarın yeni harfler gelir; istersen serbest oyna.':mode==='gun'?'Günün bulmacası: herkes aynı harflerle oynuyor.':'Harflere dokunarak kelime kur.','');
}
function msg(t,c){$('tr-msg').textContent=t;$('tr-msg').className='msg'+(c?' '+c:'')}
function draw(){
  for(const b of $('tr-modes').children)b.setAttribute('aria-pressed',b.dataset.m===mode);
  $('tr-n').textContent=`${P.found.length}/${P.targets.length}`;$('tr-p').textContent=P.pts;$('tr-h').textContent=P.hints;
  $('tr-slots').innerHTML=P.targets.map(w=>{const f=P.found.includes(w),sh=P.shown[w]||0;
    return `<span class="trw${f?' got':''}" aria-label="${f?w:w.length+' harfli kelime'}">${[...w].map((ch,i)=>`<i>${f||i<sh?ch:''}</i>`).join('')}</span>`}).join('');
  const n=P.letters.length,R=38;
  $('tr-wheel').innerHTML='<svg id="tr-line" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><polyline points=""/></svg>'+P.letters.map((ch,i)=>{const a=Math.PI*2*i/n-Math.PI/2;
    return `<button type="button" class="trl${P.pick.includes(i)?' on':''}" data-i="${i}" style="left:${50+R*Math.cos(a)}%;top:${50+R*Math.sin(a)}%">${ch}</button>`}).join('')+`<button type="button" id="tr-mix" class="trmix" aria-label="Harfleri karıştır"><svg viewBox="0 0 24 24" width="26" height="26"><path d="M4 7h11l-3-3M20 17H9l3 3" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
  cur();
  $('tr-ex').textContent=P.extra.length?`Bonus kelimeler: ${P.extra.join(', ')}`:'';
}
// harf merkezleri (çemberin yüzdesi olarak)
const pos=i=>{const a=Math.PI*2*i/P.letters.length-Math.PI/2;return [50+38*Math.cos(a),50+38*Math.sin(a)]};
function line(fx,fy){
  const pl=$('tr-wheel').querySelector('#tr-line polyline');if(!pl)return;
  const pts=P.pick.map(pos);if(fx!=null&&pts.length)pts.push([fx,fy]);
  pl.setAttribute('points',pts.map(p=>p.join(',')).join(' '));
}
function cur(){const w=P.pick.map(i=>P.letters[i]).join('');$('tr-cur').textContent=w||' ';for(const b of $('tr-wheel').querySelectorAll('.trl'))b.classList.toggle('on',P.pick.includes(+b.dataset.i));line()}
function tap(i){if(!P||P.over)return;if(P.pick.includes(i)){if(P.pick[P.pick.length-1]===i)P.pick.pop();else return}else P.pick.push(i);SFX.click();cur()}
function del(){if(!P||P.over)return;P.pick.pop();cur()}
function send(){
  if(!P||P.over)return;
  const w=P.pick.map(i=>P.letters[i]).join('');P.pick=[];cur();
  if(w.length<3){if(w)msg('En az 3 harf olmalı.','bad');return}
  const el=$('tr-cur');
  if(P.found.includes(w)||P.extra.includes(w)){msg(`${w} zaten bulundu.`,'');return}
  if(P.targets.includes(w)){
    P.found.push(w);const g=w.length*(w.length>=6?3:2);P.pts+=g;SFX.ok();msg(`${w}: +${g} puan`,'ok');draw();
    const sp=[...$('tr-slots').children][P.targets.indexOf(w)];sp&&sp.classList.add('pop');
    saveDaily();if(P.found.length===P.targets.length)setTimeout(()=>end(true),500);return;
  }
  if(DICT.has(w)){P.extra.push(w);P.pts+=1;SFX.coin();msg(`${w}: bonus kelime, +1 puan`,'ok');draw();saveDaily();return}
  SFX.bad();msg(`${w} listemizde yok.`,'bad');el.textContent=w;el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');setTimeout(cur,450);
}
function hint(){
  if(!P||P.over)return;
  const left=P.targets.filter(w=>!P.found.includes(w));if(!left.length)return;
  // en kısa açılmamış kelimenin bir harfini daha göster
  const w=left.sort((a,b)=>(a.length-(P.shown[a]||0))-(b.length-(P.shown[b]||0)))[0];
  P.shown[w]=(P.shown[w]||0)+1;P.hints++;SFX.flip();
  if(P.shown[w]>=w.length){P.found.push(w);msg(`${w} açıldı.`,'')}else msg('Bir harf açıldı.','');
  draw();saveDaily();
  if(P.found.length===P.targets.length)setTimeout(()=>end(true),500);
}
function end(all){
  if(P.over)return;P.over=true;saveDaily();
  const k=lvl==='cocuk',n=P.found.length,tot=P.targets.length;
  const xp=Math.round(P.pts*1.2+(all?20:0)+(P.daily?10:0)-P.hints*2);
  Hub.finish('turet',{win:n>=Math.ceil(tot/2),score:n,xp,label:`${n}/${tot} kelime`,flags:all&&!P.hints?['tr-tam']:[],
    title:all?'Hepsini buldun!':n>=tot/2?'Güzel iş!':'Bitti',sub:`Kök kelime: ${P.base}${P.extra.length?` · ${P.extra.length} bonus`:''}`,
    stats:[[`${n}/${tot}`,'kelime'],[P.pts,'puan'],[P.hints,'ipucu']],
    again:()=>{mode='serbest';start()},againLabel:'Yeni harfler'});
  draw();
}
// parmağı harfler arasında kaydırarak yazma; tek dokunuş da çalışır
let sw=null;
function hit(e){
  const r=$('tr-wheel').getBoundingClientRect(),x=(e.clientX-r.left)/r.width*100,y=(e.clientY-r.top)/r.height*100;
  let best=-1,bd=13; // harf yarıçapı ~11.5; biraz cömert davran
  for(let i=0;i<P.letters.length;i++){const [px,py]=pos(i),d=Math.hypot(px-x,py-y);if(d<bd){bd=d;best=i}}
  return {i:best,x,y};
}
$('tr-wheel').addEventListener('pointerdown',e=>{
  if(!P||P.over||e.target.closest('#tr-mix'))return;
  const h=hit(e);if(h.i<0)return;
  e.preventDefault();Hub.audio();$('tr-wheel').setPointerCapture(e.pointerId);
  const last=P.pick[P.pick.length-1]===h.i;
  sw={id:e.pointerId,moved:false,undo:last};
  if(!P.pick.includes(h.i)){P.pick.push(h.i);SFX.click()}
  cur();
});
$('tr-wheel').addEventListener('pointermove',e=>{
  if(!sw||e.pointerId!==sw.id)return;
  const h=hit(e);
  if(h.i>=0){
    const n=P.pick.length;
    if(!P.pick.includes(h.i)){P.pick.push(h.i);sw.moved=true;sw.undo=false;Hub.tone(520+P.pick.length*60,0,.06,'triangle',.08);cur()}
    else if(n>=2&&P.pick[n-2]===h.i){P.pick.pop();sw.moved=true;sw.undo=false;cur()} // geri dönünce son harf silinir
  }
  line(h.x,h.y);
});
const swEnd=e=>{
  if(!sw||e.pointerId!==sw.id)return;
  const s=sw;sw=null;line();
  if(s.moved){if(P.pick.length>=2)send()}
  else if(s.undo){P.pick.pop();cur()}
};
$('tr-wheel').addEventListener('pointerup',swEnd);$('tr-wheel').addEventListener('pointercancel',swEnd);
$('tr-wheel').addEventListener('click',e=>{
  const b=e.target.closest('button');if(!b)return;
  if(b.id==='tr-mix'){if(P&&!P.over){P.pick=[];shuffle(P.letters);SFX.flip();draw();saveDaily()}return}
  if(e.detail===0)tap(+b.dataset.i); // klavyeyle (Enter/boşluk) seçim
});
$('tr-del').addEventListener('click',del);$('tr-go').addEventListener('click',send);$('tr-hint').addEventListener('click',hint);
$('tr-end').addEventListener('click',()=>{if(P&&!P.over)end(P.found.length===P.targets.length)});
$('tr-modes').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;mode=b.dataset.m;SFX.click();start()});
document.addEventListener('keydown',e=>{
  if(!Hub.active('turet')||!P||P.over||e.ctrlKey||e.metaKey||e.altKey||e.target.closest('input'))return;
  const k=Hub.keyOf(e);if(!k)return;e.preventDefault();
  if(k==='ENTER')send();else if(k==='DEL')del();
  else{const i=P.letters.findIndex((ch,j)=>ch===k&&!P.pick.includes(j));if(i>=0)tap(i)}
});
Hub.register('turet',{enter(level){const ch=lvl!==level;lvl=level;if(!P||ch||(P.over&&mode==='gun'&&!P.daily))start();else draw()},leave(){if(P)P.pick=[]}});
}
