// Akıl Oyunları: ana menü, oyun seçimi, ortak ses ve skor kaydı
window.Hub=(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,ch=>'&#'+ch.charCodeAt(0)+';');
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const today=()=>{const d=new Date();return `${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`};

// --- ses
let ac=null,soundOn=store.get('pp-sound',true);
function audio(){if(!soundOn)return null;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){ac=null}return ac}
function tone(f,start,dur,type='sine',vol=.18,slide){
  const c=audio();if(!c)return;const t=c.currentTime+start,o=c.createOscillator(),g=c.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g).connect(c.destination);o.start(t);o.stop(t+dur+.05);
}
const SFX={
  click(){tone(660,0,.05,'triangle',.08)},
  flip(){tone(520,0,.07,'sine',.1,700)},
  ok(){tone(880,0,.12,'triangle',.2);tone(1320,.09,.22,'triangle',.18)},
  bad(){tone(220,0,.28,'sawtooth',.1,140)},
  win(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.11,.28,'triangle',.16))}
};
function setSound(on){soundOn=on;store.set('pp-sound',on);$('snd').setAttribute('aria-pressed',on);$('snd').textContent='Ses: '+(on?'açık':'kapalı')}
$('snd').addEventListener('click',()=>{setSound(!soundOn);if(soundOn)SFX.ok()});
setSound(soundOn);

// --- seviye
let level=store.get('ak-level','yetiskin');
function setLevel(l){level=l;store.set('ak-level',l);for(const b of document.querySelectorAll('#lvl button'))b.setAttribute('aria-pressed',b.dataset.l===l)}
$('lvl').addEventListener('click',e=>{const b=e.target.closest('button');if(b){setLevel(b.dataset.l);SFX.click();drawCards()}});
setLevel(level);

// --- oyunlar
const GAMES=[
  {id:'passaparola',name:'Passaparola',c:'#5b1640',d:'Her harfe bir soru: kelime ve genel kültür. Sesli okuma ve sesle cevap.',skill:'Kelime'},
  {id:'sudoku',name:'Sudoku',c:'#2f6fd0',d:'Her satır, sütun ve kutuda rakamlar bir kez. Çocuklar için 4×4 ve 6×6.',skill:'Mantık'},
  {id:'hafiza',name:'Hafıza kartları',c:'#2e8b57',d:'Kartları çevir, eşleri bul. Ne kadar az hamle, o kadar iyi.',skill:'Hafıza'},
  {id:'kelime-avi',name:'Kelime avı',c:'#d0602f',d:'Harf tablosunda gizlenmiş kelimeleri bul ve işaretle.',skill:'Dikkat'}
];
const ICON={
  'passaparola':'<circle cx="50" cy="50" r="34" fill="none" stroke="#ffc93c" stroke-width="10" stroke-dasharray="6 7"/><circle cx="50" cy="50" r="18" fill="#fffaf3"/><text x="50" y="57" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="20" fill="#5b1640">A</text>',
  'sudoku':'<rect x="18" y="18" width="64" height="64" rx="6" fill="#fffaf3"/><path d="M39 18v64M61 18v64M18 39h64M18 61h64" stroke="#2f6fd0" stroke-width="3"/><text x="28" y="35" font-family="Fredoka" font-weight="700" font-size="14" fill="#2f6fd0">3</text><text x="66" y="56" font-family="Fredoka" font-weight="700" font-size="14" fill="#2f6fd0">7</text><text x="45" y="78" font-family="Fredoka" font-weight="700" font-size="14" fill="#2f6fd0">1</text>',
  'hafiza':'<rect x="14" y="22" width="32" height="44" rx="6" fill="#fffaf3" transform="rotate(-10 30 44)"/><rect x="52" y="28" width="32" height="44" rx="6" fill="#ffc93c" transform="rotate(8 68 50)"/><path d="M30 38l5 10h-10z" fill="#2e8b57" transform="rotate(-10 30 44)"/>',
  'kelime-avi':'<rect x="16" y="16" width="68" height="68" rx="8" fill="#fffaf3"/><rect x="22" y="40" width="56" height="16" rx="8" fill="#ffc93c"/><text x="50" y="53" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="13" fill="#7a2e10" letter-spacing="2">KEDİ</text><text x="30" y="32" font-family="Fredoka" font-size="11" fill="#d0602f">M A</text><text x="30" y="75" font-family="Fredoka" font-size="11" fill="#d0602f">Z R</text>'
};
const api={};
function register(id,a){api[id]=a}

// --- skorlar
function played(id,result){
  const p=store.get('ak-played',{});const d=today();p[d]=(p[d]||0)+1;
  const keys=Object.keys(p).sort().slice(-60);store.set('ak-played',Object.fromEntries(keys.map(k=>[k,p[k]])));
  const last=store.get('ak-last',{});last[id]=result;store.set('ak-last',last);
}
// en iyi skor: lower=true ise küçük olan daha iyi (süre, hamle)
function best(key,val,lower){
  const b=store.get('ak-best',{});const old=b[key];
  const better=old==null||(lower?val<old:val>old);
  if(better){b[key]=val;store.set('ak-best',b)}
  return {better,old};
}
function getBest(key){return store.get('ak-best',{})[key]}
function streak(){
  const p=store.get('ak-played',{});let n=0;const d=new Date();
  for(;;){const k=`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;if(p[k]){n++;d.setDate(d.getDate()-1)}else break}
  return n;
}
function drawStats(){
  const p=store.get('ak-played',{}),t=p[today()]||0,s=streak(),last=store.get('ak-last',{});
  $('stats').innerHTML=`<div class="stat"><b>${t}</b><span>bugün oynanan oyun</span></div><div class="stat"><b>${s}</b><span>gün üst üste</span></div>`+
    GAMES.map(g=>`<div class="stat"><b style="color:${g.c}">${last[g.id]?esc(last[g.id]):'–'}</b><span>${esc(g.name)}: son sonuç</span></div>`).join('');
}
function drawCards(){
  $('gcards').innerHTML=GAMES.map(g=>`<button class="gcard" data-g="${g.id}" style="--c:${g.c}">
    <svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="18" fill="${g.c}"/>${ICON[g.id]}</svg>
    <span class="gname">${esc(g.name)}</span><span class="gskill">${esc(g.skill)}</span><span class="gdesc">${esc(g.d)}</span></button>`).join('');
}
$('gcards').addEventListener('click',e=>{const b=e.target.closest('.gcard');if(b){SFX.click();location.hash=b.dataset.g}});

// --- ekranlar ve adres (#oyunlar, #sudoku ...)
let cur=null;
function route(){
  const h=location.hash.slice(1);
  const g=GAMES.find(x=>x.id===h);
  if(cur&&cur!==h&&api[cur]&&api[cur].leave)api[cur].leave();
  cur=g?h:null;
  for(const s of document.querySelectorAll('.screen'))s.classList.toggle('hide',s.id!==(g?'g-'+h:h==='oyunlar'?'scr-pick':'scr-menu'));
  if(g){
    $('bar').classList.remove('hide');$('barT').textContent=g.name;$('barL').textContent=level==='cocuk'?'Çocuk':'Yetişkin';
    document.documentElement.style.setProperty('--game',g.c);
    api[h]&&api[h].enter(level);
  }else{$('bar').classList.add('hide');drawStats();drawCards()}
  window.scrollTo(0,0);
}
$('go-play').addEventListener('click',()=>{audio();SFX.click();location.hash='oyunlar'});
$('home').addEventListener('click',e=>{e.preventDefault();location.hash=''});
$('barBack').addEventListener('click',()=>{location.hash='oyunlar'});
window.addEventListener('hashchange',route);
// diğer dosyalar kaydolduktan sonra ilk ekranı çiz
setTimeout(route,0);

return {store,audio,tone,SFX,register,played,best,getBest,esc,level:()=>level,active:id=>cur===id};
})();
