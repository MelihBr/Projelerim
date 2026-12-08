// Akıl Oyunları: uygulama kabuğu, gezinme, ses, profil, XP/seviye, günlük görevler, rozetler
window.Hub=(()=>{
const $=id=>document.getElementById(id);
const esc=s=>String(s).replace(/[&<>"']/g,ch=>'&#'+ch.charCodeAt(0)+';');
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const dkey=(d=new Date())=>`${d.getFullYear()}-${String(d.getMonth()+1).padStart(2,'0')}-${String(d.getDate()).padStart(2,'0')}`;
const dayNo=()=>{const d=new Date();return Math.floor(Date.UTC(d.getFullYear(),d.getMonth(),d.getDate())/864e5)};
// tarihe bağlı, herkes için aynı sonucu veren rastgele sayı üreteci
function rng(seed){let s=seed>>>0;return()=>{s=(s+0x6D2B79F5)>>>0;let t=s;t=Math.imul(t^t>>>15,t|1);t^=t+Math.imul(t^t>>>7,t|61);return((t^t>>>14)>>>0)/4294967296}}
const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;

// --- ses ve titreşim
let ac=null,soundOn=store.get('pp-sound',true),buzzOn=store.get('ak-buzz',true);
function audio(){if(!soundOn)return null;try{ac=ac||new (window.AudioContext||window.webkitAudioContext)();if(ac.state==='suspended')ac.resume()}catch(e){ac=null}return ac}
function tone(f,start,dur,type='sine',vol=.18,slide){
  const c=audio();if(!c)return;const t=c.currentTime+start,o=c.createOscillator(),g=c.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g).connect(c.destination);o.start(t);o.stop(t+dur+.05);
}
const buzz=ms=>{if(buzzOn)try{navigator.vibrate&&navigator.vibrate(ms)}catch(e){}};
const SFX={
  click(){tone(660,0,.05,'triangle',.08)},
  flip(){tone(520,0,.07,'sine',.1,700)},
  ok(){tone(880,0,.12,'triangle',.2);tone(1320,.09,.22,'triangle',.18)},
  bad(){tone(220,0,.28,'sawtooth',.1,140);buzz(60)},
  win(){[523,659,784,1047,1319].forEach((f,i)=>tone(f,i*.11,.28,'triangle',.16));buzz([30,40,30])},
  coin(){tone(988,0,.08,'square',.07);tone(1319,.07,.2,'square',.07)},
  level(){[392,523,659,784,1047,1319,1568].forEach((f,i)=>tone(f,i*.08,.3,'triangle',.15))}
};

// --- profil
let prof=store.get('ak-profile',null);
const mode=()=>(prof&&prof.mode)||'yetiskin';

// --- XP ve seviye
const xpAt=n=>50*n*(n-1); // seviye n için gereken toplam XP
const lvOf=x=>{let n=1;while(xpAt(n+1)<=x)n++;return n};
const RANKS=[[1,'Çaylak'],[3,'Meraklı'],[5,'Zeki'],[7,'Usta'],[10,'Dahi'],[15,'Efsane']];
const rank=n=>RANKS.filter(r=>n>=r[0]).pop()[1];

// --- oyunlar
const GAMES=[
  {id:'passaparola',name:'Passaparola',c:'#7a1f55',skill:'Kelime',d:'Her harfe bir soru. Sesli okuma, sesle cevap.'},
  {id:'bes-harf',name:'Beş Harf',c:'#1f8a70',skill:'Kelime',d:'Gizli kelimeyi 6 denemede bul. Her gün yeni bir kelime.'},
  {id:'turet',name:'Kelime Türet',c:'#0e7490',skill:'Kelime',d:'Verilen harflerden kelimeler üret. Her gün yeni harfler.'},
  {id:'cengel',name:'Çengel Bulmaca',c:'#3a5a9a',skill:'Kelime',d:'İpuçlarını çöz, kelimeleri kesiştir.'},
  {id:'kelime-avi',name:'Kelime Avı',c:'#d0602f',skill:'Dikkat',d:'Harflerin arasına gizlenmiş kelimeleri bul.'},
  {id:'sudoku',name:'Sudoku',c:'#2f6fd0',skill:'Mantık',d:'Rakamları satır, sütun ve kutulara yerleştir.'},
  {id:'kayan',name:'Kayan Blok',c:'#8b5a2b',skill:'Mantık',d:'Blokları kaydır, kırmızı bloğu çıkışa ulaştır. Bölüm bölüm zorlaşır.'},
  {id:'hedef',name:'Hedef Sayı',c:'#8a5a9e',skill:'Matematik',d:'Sayıları işlemlerle birleştirip hedefe ulaş.'},
  {id:'hizli',name:'Hızlı Hesap',c:'#c0392b',skill:'Hız',d:'60 saniyede çözebildiğin kadar işlem çöz.'},
  {id:'renk',name:'Renk Karmaşası',c:'#b8860b',skill:'Odak',d:'Yazıya değil renge bak! Beynini şaşırtma oyunu.'},
  {id:'hafiza',name:'Hafıza Kartları',c:'#2e8b57',skill:'Hafıza',d:'Kartları çevir, eşleri bul.'},
  {id:'sira',name:'Sıra Hatırla',c:'#d6336c',skill:'Hafıza',d:'Yanan düğmeleri aynı sırayla tekrarla. Sıra her turda uzar.'}
];
const G=Object.fromEntries(GAMES.map(g=>[g.id,g]));
const T=(x)=>`<text x="50" y="${x.y||58}" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="${x.s||22}" fill="${x.f||'#fff'}">${x.t}</text>`;
const ICON={
  'passaparola':'<circle cx="50" cy="50" r="30" fill="none" stroke="#ffc93c" stroke-width="9" stroke-dasharray="6 6"/><circle cx="50" cy="50" r="16" fill="#fff"/>'+T({t:'A',f:'#7a1f55',s:18,y:57}),
  'bes-harf':'<rect x="14" y="36" width="22" height="26" rx="4" fill="#ffc93c"/><rect x="39" y="36" width="22" height="26" rx="4" fill="#fff"/><rect x="64" y="36" width="22" height="26" rx="4" fill="#7fd1ae"/><text x="25" y="55" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="16" fill="#1f5a4a">K</text><text x="50" y="55" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="16" fill="#1f5a4a">A</text><text x="75" y="55" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="16" fill="#1f5a4a">L</text>',
  'cengel':'<g fill="#fff"><rect x="18" y="38" width="16" height="16" rx="2"/><rect x="36" y="38" width="16" height="16" rx="2"/><rect x="54" y="38" width="16" height="16" rx="2"/><rect x="72" y="38" width="16" height="16" rx="2"/><rect x="54" y="20" width="16" height="16" rx="2"/><rect x="54" y="56" width="16" height="16" rx="2"/><rect x="54" y="74" width="16" height="16" rx="2"/></g><rect x="54" y="38" width="16" height="16" rx="2" fill="#ffc93c"/>',
  'kelime-avi':'<rect x="16" y="16" width="68" height="68" rx="10" fill="#fff"/><rect x="22" y="42" width="56" height="16" rx="8" fill="#ffc93c"/><text x="50" y="55" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="12" fill="#7a2e10" letter-spacing="2">KEDİ</text>',
  'sudoku':'<rect x="18" y="18" width="64" height="64" rx="8" fill="#fff"/><path d="M39 18v64M61 18v64M18 39h64M18 61h64" stroke="#2f6fd0" stroke-width="3"/><text x="28" y="35" font-family="Fredoka" font-weight="700" font-size="14" fill="#2f6fd0">3</text><text x="66" y="56" font-family="Fredoka" font-weight="700" font-size="14" fill="#2f6fd0">7</text><text x="45" y="78" font-family="Fredoka" font-weight="700" font-size="14" fill="#2f6fd0">1</text>',
  'hedef':'<circle cx="50" cy="50" r="32" fill="#fff"/><circle cx="50" cy="50" r="22" fill="#e9dcf2"/><circle cx="50" cy="50" r="12" fill="#ffc93c"/>'+T({t:'24',f:'#4a2a5e',s:13,y:55}),
  'hizli':'<circle cx="50" cy="54" r="30" fill="#fff"/><rect x="44" y="16" width="12" height="10" rx="3" fill="#fff"/><path d="M50 54V34" stroke="#c0392b" stroke-width="6" stroke-linecap="round"/><path d="M50 54l12 8" stroke="#c0392b" stroke-width="6" stroke-linecap="round"/>',
  'renk':'<rect x="12" y="34" width="76" height="32" rx="16" fill="#fff"/><text x="50" y="57" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="17" fill="#2f6fd0">SARI</text>',
  'turet':'<circle cx="50" cy="52" r="32" fill="#fff"/>'+T({t:'K',f:'#0e7490',s:18,y:36})+T({t:'E',f:'#0e7490',s:18,y:80})+'<text x="26" y="58" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="18" fill="#0e7490">L</text><text x="74" y="58" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="18" fill="#0e7490">İ</text><circle cx="50" cy="52" r="7" fill="#ffc93c"/>',
  'kayan':'<rect x="16" y="16" width="68" height="68" rx="8" fill="#f3dfc1"/><rect x="20" y="40" width="28" height="13" rx="4" fill="#e03131"/><rect x="54" y="20" width="13" height="28" rx="4" fill="#fff"/><rect x="22" y="58" width="40" height="13" rx="4" fill="#fff"/><rect x="69" y="52" width="13" height="28" rx="4" fill="#fff"/><path d="M84 40v13" stroke="#ffc93c" stroke-width="5"/>',
  'sira':'<rect x="18" y="18" width="30" height="30" rx="8" fill="#ffc93c"/><rect x="52" y="18" width="30" height="30" rx="8" fill="#fff"/><rect x="18" y="52" width="30" height="30" rx="8" fill="#fff"/><rect x="52" y="52" width="30" height="30" rx="8" fill="#fff" opacity=".55"/><circle cx="33" cy="33" r="7" fill="#d6336c"/>',
  'hafiza':'<rect x="16" y="24" width="30" height="42" rx="6" fill="#fff" transform="rotate(-10 31 45)"/><rect x="54" y="30" width="30" height="42" rx="6" fill="#ffc93c" transform="rotate(8 69 51)"/><path d="M31 38l6 11h-12z" fill="#2e8b57" transform="rotate(-10 31 45)"/>'
};
const icon=(id,cls='gi')=>`<svg class="${cls}" viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="24" fill="${G[id].c}"/>${ICON[id]}</svg>`;
const api={};
function register(id,a){api[id]=a}

// --- istatistik
function stats(){return store.get('ak-stats',{plays:0,games:{},count:{}})}
function addCount(st,k,n=1){st.count[k]=(st.count[k]||0)+n}

// --- günlük görevler
const MISSIONS=[
  {id:'any3',t:'3 oyun bitir',n:3,f:(g,d)=>1},
  {id:'diff3',t:'3 farklı oyun oyna',n:3,f:null},
  {id:'sudoku',t:'Bir Sudoku çöz',n:1,f:(g,d)=>g==='sudoku'&&d.win?1:0},
  {id:'hafiza',t:'Hafıza Kartları oyununu bitir',n:1,f:(g,d)=>g==='hafiza'&&d.win?1:0},
  {id:'pp',t:k=>`Passaparola'da ${k?10:15} doğru yap`,n:1,f:(g,d,k)=>g==='passaparola'&&d.score>=(k?10:15)?1:0},
  {id:'wa',t:'Bir Kelime Avı tablosunu tamamla',n:1,f:(g,d)=>g==='kelime-avi'&&d.win?1:0},
  {id:'bh',t:'Beş Harf\'te kelimeyi bul',n:1,f:(g,d)=>g==='bes-harf'&&d.win?1:0},
  {id:'cg',t:'Bir Çengel Bulmaca çöz',n:1,f:(g,d)=>g==='cengel'&&d.win?1:0},
  {id:'hd',t:'Hedef Sayı\'da tam hedefi tuttur',n:1,f:(g,d)=>g==='hedef'&&d.win?1:0},
  {id:'hz',t:k=>`Hızlı Hesap'ta ${k?10:20} doğru yap`,n:1,f:(g,d,k)=>g==='hizli'&&d.score>=(k?10:20)?1:0},
  {id:'rk',t:k=>`Renk Karmaşası'nda ${k?15:25} puan yap`,n:1,f:(g,d,k)=>g==='renk'&&d.score>=(k?15:25)?1:0},
  {id:'tr',t:k=>`Kelime Türet'te ${k?5:10} kelime bul`,n:1,f:(g,d,k)=>g==='turet'&&d.score>=(k?5:10)?1:0},
  {id:'kb',t:'Kayan Blok\'ta 2 bölüm geç',n:2,f:(g,d)=>g==='kayan'&&d.win?1:0},
  {id:'sr',t:k=>`Sıra Hatırla'da ${k?5:8} adıma ulaş`,n:1,f:(g,d,k)=>g==='sira'&&d.score>=(k?5:8)?1:0}
];
const MXP=30,CHEST=60;
function daily(){
  let d=store.get('ak-daily',null);
  if(!d||d.date!==dkey()){
    const r=rng(dayNo()*7919),pool=MISSIONS.slice(2).map(m=>m.id),pick=[];
    while(pick.length<2){const id=pool[Math.floor(r()*pool.length)];if(!pick.includes(id))pick.push(id)}
    pick.unshift(r()<.5?'any3':'diff3');
    d={date:dkey(),pick,prog:{},done:{},games:[],chest:false};store.set('ak-daily',d);
  }
  return d;
}
const mText=m=>typeof m.t==='function'?m.t(mode()==='cocuk'):m.t;

// --- rozetler
const BADGES=[
  {id:'ilk',n:'İlk adım',d:'İlk oyununu bitir',t:s=>s.plays>=1},
  {id:'azim',n:'Azimli',d:'50 oyun bitir',t:s=>s.plays>=50},
  {id:'kasif',n:'Kaşif',d:'Bütün oyunları en az bir kez oyna',t:s=>GAMES.every(g=>s.games[g.id])},
  {id:'seri3',n:'Isınıyor',d:'3 gün üst üste oyna',t:(s,x)=>x.streak>=3},
  {id:'seri7',n:'Alev aldı',d:'7 gün üst üste oyna',t:(s,x)=>x.streak>=7},
  {id:'lv5',n:'Zeki',d:'5. seviyeye ulaş',t:(s,x)=>x.lv>=5},
  {id:'lv10',n:'Dahi',d:'10. seviyeye ulaş',t:(s,x)=>x.lv>=10},
  {id:'gorev',n:'Görev avcısı',d:'Günün bütün görevlerini tamamla',t:s=>(s.count.chest||0)>=1},
  {id:'sd-zor',n:'Mantık ustası',d:'Zor bir Sudoku çöz',t:s=>s.count['sd-zor']>=1},
  {id:'sd-temiz',n:'Kusursuz',d:'Bir Sudoku\'yu hiç hata yapmadan çöz',t:s=>s.count['sd-temiz']>=1},
  {id:'pp20',n:'Kelime kurdu',d:'Passaparola\'da 20 doğru yap',t:s=>s.count['pp20']>=1},
  {id:'bh2',n:'Müneccim',d:'Beş Harf\'i 2 denemede bil',t:s=>s.count['bh2']>=1},
  {id:'cg3',n:'Bulmaca sever',d:'3 Çengel Bulmaca çöz',t:s=>s.count['cg-win']>=3},
  {id:'hd5',n:'Sayı sihirbazı',d:'Hedef Sayı\'yı 5 kez tam tuttur',t:s=>s.count['hd-win']>=5},
  {id:'hz30',n:'Hesap makinesi',d:'Hızlı Hesap\'ta 30 doğru yap',t:s=>s.count['hz30']>=1},
  {id:'rk40',n:'Lazer odak',d:'Renk Karmaşası\'nda 40 puan yap',t:s=>s.count['rk40']>=1},
  {id:'mm36',n:'Fil hafızası',d:'36 kartlık Hafıza oyununu bitir',t:s=>s.count['mm36']>=1},
  {id:'tr-tam',n:'Söz ustası',d:'Bir Kelime Türet bulmacasını ipucusuz bitir',t:s=>s.count['tr-tam']>=1},
  {id:'kb20',n:'Yol açıcı',d:'Kayan Blok\'ta 20 bölüm geç',t:s=>s.count['kb20']>=1},
  {id:'sr12',n:'Hafıza şampiyonu',d:'Sıra Hatırla\'da 12 adıma ulaş',t:s=>s.count['sr12']>=1},
  {id:'wa-hiz',n:'Kartal göz',d:'Bir Kelime Avı tablosunu 2 dakikadan kısa sürede bitir',t:s=>s.count['wa-hiz']>=1}
];
const BADGE_ICON='<path d="M32 8h36l-8 26H40z" fill="#c03a7a"/><path d="M40 8h20l-4 22H44z" fill="#e7548f"/><circle cx="50" cy="60" r="30" fill="var(--b)"/><circle cx="50" cy="60" r="22" fill="none" stroke="#fff8" stroke-width="3"/>';

// --- kayıt: her oyun bittiğinde çağrılır
// d: {win, score, xp, label, flags:[...]}
function done(id,d){
  const st=stats(),dl=daily(),k=mode()==='cocuk';
  st.plays++;st.games[id]=st.games[id]||{plays:0,wins:0};st.games[id].plays++;if(d.win)st.games[id].wins++;
  for(const f of d.flags||[])addCount(st,f);
  const p=store.get('ak-played',{});p[dkey()]=(p[dkey()]||0)+1;store.set('ak-played',Object.fromEntries(Object.entries(p).slice(-90)));
  const last=store.get('ak-last',{});last[id]=d.label||'';store.set('ak-last',last);
  let gain=Math.max(5,Math.round(d.xp||0));const notes=[];
  // görevler
  if(!dl.games.includes(id))dl.games.push(id);
  for(const mid of dl.pick){
    if(dl.done[mid])continue;const m=MISSIONS.find(x=>x.id===mid);
    dl.prog[mid]=m.f?Math.min(m.n,(dl.prog[mid]||0)+m.f(id,d,k)):Math.min(m.n,dl.games.length);
    if(dl.prog[mid]>=m.n){dl.done[mid]=true;gain+=MXP;notes.push(['görev',`Görev tamam: ${mText(m)}`,MXP])}
  }
  if(!dl.chest&&dl.pick.every(m=>dl.done[m])){dl.chest=true;gain+=CHEST;addCount(st,'chest');notes.push(['sandık','Günlük sandık açıldı!',CHEST])}
  store.set('ak-daily',dl);
  const before=store.get('ak-xp',0),after=before+gain;store.set('ak-xp',after);
  const lvUp=lvOf(after)>lvOf(before);
  store.set('ak-stats',st);
  // rozetler
  const have=store.get('ak-badges',{}),x={streak:streak(),lv:lvOf(after)},nb=[];
  for(const b of BADGES)if(!have[b.id]&&b.t(st,x)){have[b.id]=dkey();nb.push(b)}
  store.set('ak-badges',have);
  return {gain,notes,lvUp,lv:lvOf(after),badges:nb};
}
function streak(){
  const p=store.get('ak-played',{});let n=0;const d=new Date();
  if(!p[dkey(d)])d.setDate(d.getDate()-1); // bugün henüz oynamadıysa seri dünden sayılır
  while(p[dkey(d)]){n++;d.setDate(d.getDate()-1)}
  return n;
}
function best(key,val,lower){
  const b=store.get('ak-best',{});const old=b[key];
  const better=old==null||(lower?val<old:val>old);
  if(better){b[key]=val;store.set('ak-best',b)}
  return {better,old};
}
const getBest=key=>store.get('ak-best',{})[key];

// --- bildirimler
function toast(html,cls=''){
  const t=document.createElement('div');t.className='toast '+cls;t.innerHTML=html;$('toasts').appendChild(t);
  setTimeout(()=>t.classList.add('out'),2600);setTimeout(()=>t.remove(),3100);
}
// oyun sonu ekranı
let sheetAgain=null;
function finish(id,o){
  const r=done(id,o);
  $('sh-ic').innerHTML=icon(id,'shi');
  $('sh-t').textContent=o.title;$('sh-s').textContent=o.sub||'';
  $('sh-stats').innerHTML=(o.stats||[]).map(([v,l])=>`<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
  $('sh-xp').textContent=`+${r.gain} XP`;
  $('sh-notes').innerHTML=r.notes.map(n=>`<li>${esc(n[1])} <b>+${n[2]}</b></li>`).join('')+r.badges.map(b=>`<li>Yeni rozet: ${esc(b.n)}</li>`).join('')+(r.lvUp?`<li>Seviye atladın! Artık ${r.lv}. seviye: ${rank(r.lv)}</li>`:'');
  sheetAgain=o.again||null;$('sh-again').textContent=o.againLabel||'Tekrar oyna';
  $('sheet').classList.remove('hide');$('sh-again').focus();
  if(o.win)SFX.win();setTimeout(()=>{SFX.coin();if(r.lvUp)SFX.level()},o.win?700:100);
  drawTop();
  return r;
}
// sonuç ekranı olmayan oyunlar (Passaparola kendi listesini gösterir)
function award(id,o){
  const r=done(id,o);
  toast(`<b>+${r.gain} XP</b>${r.notes.map(n=>' · '+esc(n[1])).join('')}`,'xp');
  for(const b of r.badges)setTimeout(()=>toast(`Yeni rozet: <b>${esc(b.n)}</b>`,'badge'),600);
  if(r.lvUp)setTimeout(()=>{toast(`Seviye atladın: <b>${r.lv}. seviye, ${rank(r.lv)}</b>`,'lv');SFX.level()},1000);else SFX.coin();
  drawTop();return r;
}
$('sh-again').addEventListener('click',()=>{$('sheet').classList.add('hide');SFX.click();sheetAgain&&sheetAgain()});
$('sh-menu').addEventListener('click',()=>{$('sheet').classList.add('hide');location.hash='oyunlar'});

// --- Türkçe klavye (Beş Harf ve Çengel için)
function keyboard(el,onKey,{enter='Tamam'}={}){
  const rows=['ERTYUIOPĞÜ','ASDFGHJKLŞİ','<ZCVBNMÖÇ>'];
  el.innerHTML=rows.map(r=>`<div class="kr">${[...r].map(ch=>ch==='<'?`<button type="button" class="k wide" data-k="ENTER">${enter}</button>`:ch==='>'?`<button type="button" class="k wide" data-k="DEL" aria-label="Sil"><svg viewBox="0 0 24 24" width="22" height="22"><path d="M9 5h11v14H9l-6-7z" fill="none" stroke="currentColor" stroke-width="2" stroke-linejoin="round"/><path d="M12 9l5 6m0-6l-5 6" stroke="currentColor" stroke-width="2"/></svg></button>`:`<button type="button" class="k" data-k="${ch}">${ch}</button>`).join('')}</div>`).join('');
  el.addEventListener('click',e=>{const b=e.target.closest('.k');if(b){onKey(b.dataset.k)}});
  return {mark(ch,cls){const b=el.querySelector(`[data-k="${ch}"]`);if(b){b.classList.remove('g','y','x');if(cls)b.classList.add(cls)}},reset(){for(const b of el.querySelectorAll('.k'))b.classList.remove('g','y','x')}};
}
const keyOf=e=>{if(e.ctrlKey||e.metaKey||e.altKey)return null;if(e.key==='Enter')return 'ENTER';if(e.key==='Backspace')return 'DEL';
  if(e.key.length===1){const u=e.key.toLocaleUpperCase('tr');if(/^[A-ZÇĞIİÖŞÜ]$/.test(u))return u}return null};

// --- ekranlar
function drawTop(){
  const xp=store.get('ak-xp',0),lv=lvOf(xp),a=xpAt(lv),b=xpAt(lv+1),pct=Math.round((xp-a)/(b-a)*100);
  const name=(prof&&prof.name)||'Oyuncu';
  $('hello').textContent=`Merhaba, ${name}`;
  $('rank').textContent=`${lv}. seviye · ${rank(lv)}`;
  $('xpbar').style.width=pct+'%';$('xptxt').textContent=`${xp-a} / ${b-a} XP`;
  $('lvnum').textContent=lv;$('avatar').textContent=name.slice(0,1).toLocaleUpperCase('tr');
  $('streak').textContent=$('streak2').textContent=streak();
}
function drawHome(){
  drawTop();
  const dl=daily(),k=mode()==='cocuk';
  $('missions').innerHTML=dl.pick.map(id=>{const m=MISSIONS.find(x=>x.id===id),p=dl.prog[id]||0;
    return `<li class="${dl.done[id]?'ok':''}"><span class="mchk" aria-hidden="true"></span><div><b>${esc(mText(m))}</b><div class="mbar"><i style="width:${p/m.n*100}%"></i></div></div><em>${dl.done[id]?'Tamam':`${p}/${m.n}`}</em></li>`}).join('');
  const n=dl.pick.filter(i=>dl.done[i]).length;
  $('chest').className='chest'+(dl.chest?' open':'');
  $('chestT').textContent=dl.chest?'Sandık açıldı, yarın yeni görevler!':`Üç görevi bitir, sandığı aç: +${CHEST} XP (${n}/3)`;
  // günün kelimesi kartı
  const bh=store.get('bh-daily',{});
  $('daily-sub').textContent=bh.date===dkey()&&bh.done?(bh.win?`Bugünkü kelimeyi ${bh.tries} denemede buldun!`:'Bugünkü kelime bitti, yarın yenisi gelir.'):bh.date===dkey()&&bh.guesses&&bh.guesses.length?`${bh.guesses.length}/6 deneme yaptın, devam et!`:'Herkes için aynı kelime. Sen kaç denemede bulacaksın?';
  // öneriler: bugün oynanmayan oyunlar
  const played=dl.games,rec=GAMES.filter(g=>!played.includes(g.id));
  const pick=(rec.length?rec:GAMES).slice().sort(()=>.5-Math.random()).slice(0,4);
  $('recs').innerHTML=pick.map(g=>card(g)).join('');
}
function card(g){
  const last=store.get('ak-last',{})[g.id];
  return `<button type="button" class="gtile" data-g="${g.id}" style="--c:${g.c}">${icon(g.id)}<span class="gn">${esc(g.name)}</span><span class="gs">${esc(g.skill)}${last?' · '+esc(last):''}</span></button>`;
}
function drawGames(){
  const groups=[...new Set(GAMES.map(g=>g.skill))];
  $('allgames').innerHTML=GAMES.map(g=>`<button type="button" class="grow" data-g="${g.id}" style="--c:${g.c}">${icon(g.id)}<span><b>${esc(g.name)}</b><small>${esc(g.d)}</small></span><em>${esc(g.skill)}</em></button>`).join('');
}
function drawBadges(){
  const have=store.get('ak-badges',{}),cols=['#e8a400','#2f6fd0','#2e8b57','#c03a7a','#8a5a9e','#d0602f'];
  $('bcount').textContent=`${Object.keys(have).length} / ${BADGES.length} rozet`;
  $('badges').innerHTML=BADGES.map((b,i)=>`<li class="${have[b.id]?'got':''}"><svg viewBox="0 0 100 100" style="--b:${have[b.id]?cols[i%cols.length]:'#bba9b3'}" aria-hidden="true">${BADGE_ICON}</svg><b>${esc(b.n)}</b><span>${esc(b.d)}</span></li>`).join('');
  const st=stats();
  $('gstats').innerHTML=GAMES.map(g=>{const x=st.games[g.id];return `<tr><td>${esc(g.name)}</td><td>${x?x.plays:0}</td><td>${x?x.wins:0}</td><td>${esc(store.get('ak-last',{})[g.id]||'–')}</td></tr>`}).join('');
}
function drawProfile(){
  $('pf-name').value=(prof&&prof.name)||'';
  for(const b of document.querySelectorAll('#pf-mode button'))b.setAttribute('aria-pressed',b.dataset.l===mode());
  $('pf-snd').checked=soundOn;$('pf-buzz').checked=buzzOn;
  const st=stats();$('pf-sum').textContent=`Toplam ${st.plays} oyun · ${store.get('ak-xp',0)} XP · en uzun seri için her gün oyna!`;
}

let cur=null;
const TABS=['home','oyunlar','rozetler','profil'];
function route(){
  const h=location.hash.slice(1)||'home';
  const g=G[h],tab=TABS.includes(h)?h:'home';
  if(cur&&cur!==h&&api[cur]&&api[cur].leave)api[cur].leave();
  cur=g?h:null;
  $('sheet').classList.add('hide');
  for(const s of document.querySelectorAll('.screen'))s.classList.toggle('hide',s.id!==(g?'g-'+h:'t-'+tab));
  document.body.classList.toggle('ingame',!!g);
  for(const a of document.querySelectorAll('.tabbar a'))a.setAttribute('aria-current',!g&&a.dataset.t===tab?'page':'false');
  if(g){
    $('gbarT').textContent=g.name;$('gbarL').textContent=mode()==='cocuk'?'Çocuk':'Yetişkin';
    document.documentElement.style.setProperty('--game',g.c);
    api[h]&&api[h].enter(mode());
  }else{
    document.documentElement.style.setProperty('--game','#7a1f55');
    ({home:drawHome,oyunlar:drawGames,rozetler:drawBadges,profil:drawProfile})[tab]();
  }
  document.querySelector('.app').scrollTo?.(0,0);window.scrollTo(0,0);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b&&!b.closest('.screen.hide')){audio();SFX.click();location.hash=b.dataset.g}});
$('gbarBack').addEventListener('click',()=>{SFX.click();history.length>1&&cur?location.hash='oyunlar':location.hash='oyunlar'});
$('daily-go').addEventListener('click',()=>{audio();store.set('bh-want-daily',true);location.hash='bes-harf'});
window.addEventListener('hashchange',route);

// profil ayarları
$('pf-name').addEventListener('change',()=>{prof={...(prof||{}),name:$('pf-name').value.trim().slice(0,20)||'Oyuncu'};store.set('ak-profile',prof);drawTop()});
$('pf-mode').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;prof={...(prof||{}),mode:b.dataset.l};store.set('ak-profile',prof);SFX.click();drawProfile()});
$('pf-snd').addEventListener('change',()=>{soundOn=$('pf-snd').checked;store.set('pp-sound',soundOn);if(soundOn)SFX.ok()});
$('pf-buzz').addEventListener('change',()=>{buzzOn=$('pf-buzz').checked;store.set('ak-buzz',buzzOn);buzz(40)});
$('pf-reset').addEventListener('click',()=>{$('confirm').classList.remove('hide')});
$('cf-no').addEventListener('click',()=>$('confirm').classList.add('hide'));
$('cf-yes').addEventListener('click',()=>{try{for(const k of Object.keys(localStorage))if(/^(ak-|pp-best|pp-seen|sd-|mm-|wa-|bh-|cg-|hd-|hz-|rk-|tr-|kb-|sr-)/.test(k))localStorage.removeItem(k)}catch(e){}$('confirm').classList.add('hide');location.hash='home';route()});

// ilk açılış: isim ve mod
function onboard(){
  $('welcome').classList.remove('hide');
  let m='yetiskin';
  $('wl-mode').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;m=b.dataset.l;for(const x of $('wl-mode').children)x.setAttribute('aria-pressed',x===b)});
  $('wl-form').addEventListener('submit',e=>{e.preventDefault();audio();prof={name:$('wl-name').value.trim().slice(0,20)||'Oyuncu',mode:m,since:dkey()};store.set('ak-profile',prof);$('welcome').classList.add('hide');SFX.win();route()});
}
if(!prof)onboard();
setTimeout(route,0);

return {store,audio,tone,SFX,register,done,finish,award,best,getBest,esc,fmt,rng,dkey,dayNo,keyboard,keyOf,toast,buzz,level:mode,active:id=>cur===id,played:(id,label)=>award(id,{label,xp:10})};
})();
