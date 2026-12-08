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

// --- oyunlar için ortak yardımcılar
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function intro(el,o){
  el.innerHTML=`<div class="intro">${icon(o.id,'gi gbig')}<h2>${esc(o.title)}</h2><p>${o.text}</p>${o.best!=null?`<p class="note">Rekorun: ${esc(o.best)}</p>`:''}<button type="button" class="alt" data-start>${esc(o.btn||'Başla')}</button></div>`;
  el.querySelector('[data-start]').onclick=()=>{audio();o.start()};
}
// --- profil
let prof=store.get('ak-profile',null);
const mode=()=>(prof&&prof.mode)||'yetiskin';

// --- XP ve seviye
const xpAt=n=>50*n*(n-1); // seviye n için gereken toplam XP
const lvOf=x=>{let n=1;while(xpAt(n+1)<=x)n++;return n};
const RANKS=[[1,'Çaylak'],[3,'Meraklı'],[5,'Zeki'],[7,'Usta'],[10,'Dahi'],[15,'Efsane']];
const rank=n=>RANKS.filter(r=>n>=r[0]).pop()[1];
// --- joker: seviye atlayınca 3, günlük sandıktan 1, ödüllü reklamdan 1
const jokers=()=>store.get('ak-joker',3);
function addJoker(n){store.set('ak-joker',jokers()+n);drawJk()}
function drawJk(){const e=$('jkn');if(e)e.textContent=jokers()}
let jkCb=null;
function useJoker(cb){
  const n=jokers();
  if(n>0){store.set('ak-joker',n-1);drawJk();SFX.coin();return true}
  jkCb=cb||null;$('jk-ad').classList.toggle('hide',!(window.Gelir&&Gelir.odulVar()));$('jkr').classList.remove('hide');return false;
}
// --- renk temaları: seviyeyle açılır
const RENK=[['bordo','Bordo',1,'#5b1640','#7a1f55'],['gece','Gece mavisi',3,'#1c3d6e','#2f5fa8'],['orman','Orman',5,'#1f5a3c','#2e8b57'],
  ['gunbatimi','Gün batımı',8,'#8a3414','#c0541f'],['lavanta','Lavanta',12,'#4b2f7a','#7048e8'],['gece-yarisi','Gece yarısı',16,'#1d232c','#3b4a5e']];
const renk=()=>RENK.find(r=>r[0]===store.get('ak-renk','bordo'))||RENK[0];
function applyRenk(){const r=renk();document.documentElement.style.setProperty('--stage',r[3]);const m=document.querySelector('meta[name=theme-color]');if(m)m.content=r[3]}
// --- haftanın teması: her hafta bir kategori; paket sunucusu elle de seçebilir
const TEMA=[['M','Müzik','Çalgılar, besteciler, türküler'],['C','Coğrafya','Şehirler, dağlar, başkentler'],['B','Bilim','Gezegenler, elementler, mucitler'],['T','Tarih','Savaşlar, devletler, devrimler'],
  ['D','Doğa ve hayvanlar','Hayvanlar ve bitkiler'],['E','Sanat ve edebiyat','Yazarlar, ressamlar, masallar'],['S','Spor','Kurallar, takımlar, yarışlar'],['Y','Yemek','Yöresel lezzetler, mutfaklar'],
  ['V','Vücut ve sağlık','Organlar, vitaminler, sağlık'],['A','Atasözü ve deyimler','Sözün kısası'],['N','Teknoloji ve icatlar','Mucitler ve aletler'],['G','Genel kültür','Her şeyden biraz'],['H','Günlük hayat','Evde, sokakta, okulda']];
const weekNo=()=>Math.floor((dayNo()+3)/7); // pazartesi başlar
function tema(){
  const w=weekNo(),o=store.get('akd-tema',null);
  if(o&&o.w===w&&o.k){const t=TEMA.find(x=>x[0]===o.k);return {w,k:o.k,n:o.n||(t&&t[1])||'',d:o.aciklama||(t&&t[2])||''}}
  const t=TEMA[w%TEMA.length];return {w,k:t[0],n:t[1],d:t[2]};
}
let temaAct=null; // {id,k}: tema turu oynanıyor
const TEMA_GAMES=[['passaparola','Passaparola'],['bilgi','Bil Bakalım']];
function playTema(id){const t=tema();temaAct={id,k:t.k};stageAct=null;location.hash=id;if(cur===id)route()}
const temaFor=id=>temaAct&&temaAct.id===id?temaAct.k:null;
function drawTema(){
  const t=tema(),done=store.get('ak-tema-oyna',{})[t.w]||[];
  $('tema').innerHTML=`<div class="tema" style="--tc:${SK.kelime[1]}"><div><small>Haftanın teması</small><b>${esc(t.n)}</b><small>${esc(t.d)} · tema turlarında +%50 XP</small></div>
  <div class="row">${TEMA_GAMES.map(([id,n])=>`<button type="button" data-tema="${id}">${esc(n)}${done.includes(id)?' ✓':''}</button>`).join('')}</div></div>`;
}
// --- paylaş
async function share(text){
  const P=window.Capacitor&&Capacitor.Plugins;
  try{if(P&&P.Share&&Capacitor.isNativePlatform()){await P.Share.share({text,dialogTitle:'Sonucunu paylaş'});return}}catch(e){return}
  try{if(navigator.share){await navigator.share({text});return}}catch(e){if(e&&e.name==='AbortError')return}
  try{await navigator.clipboard.writeText(text);toast('Sonuç kopyalandı, istediğin yere yapıştırabilirsin.')}catch(e){toast('Paylaşma bu cihazda desteklenmiyor.')}
}
// --- aile profilleri: her profilin ilerlemesi ayrı saklanır; geçişte localStorage'daki ilerleme takası yapılır
const KEYRE=/^(ak-|pp-best|pp-seen|sd-|mm-|wa-|bh-|cg-|hd-|hz-|rk-|tr-|kb-|sr-|is-|br-|rs-|nd-|dd-|an-|bb-|hb-|ds-)/;
function profiles(){
  let L=store.get('akp-list',null);
  if(!L){L=[{id:'p1',name:(prof&&prof.name)||'Oyuncu'}];store.set('akp-list',L);store.set('akp-cur','p1')}
  return L;
}
const curProf=()=>store.get('akp-cur','p1');
function switchProfile(id){
  const c=curProf();if(id===c)return;
  const snap={};for(const k of Object.keys(localStorage))if(KEYRE.test(k))snap[k]=localStorage.getItem(k);
  try{localStorage.setItem('akp:'+c,JSON.stringify(snap))}catch(e){toast('Telefonda yer kalmadı, profil değiştirilemedi.');return}
  for(const k of Object.keys(snap))localStorage.removeItem(k);
  const nx=store.get('akp:'+id,{});for(const [k,v] of Object.entries(nx))localStorage.setItem(k,v);
  localStorage.removeItem('akp:'+id);store.set('akp-cur',id);
  location.hash='home';location.reload();
}
function renameProf(name){const L=profiles(),p=L.find(x=>x.id===curProf());if(p){p.name=name;store.set('akp-list',L)}}

// --- oyunlar
// beş beceri: her oyun birini çalıştırır
const SK={kelime:['Kelime','#1f8a70'],mantik:['Mantık','#2f6fd0'],hafiza:['Hafıza','#d6336c'],sayi:['Sayı','#e67700'],dikkat:['Dikkat','#7048e8']};
const SKO=Object.keys(SK);
const GAMES=[
  {id:'passaparola',name:'Passaparola',c:'#7a1f55',sk:'kelime',d:'Her harfe bir soru. Sesli okuma, sesle cevap.'},
  {id:'bes-harf',name:'Beş Harf',c:'#1f8a70',sk:'kelime',d:'Gizli kelimeyi 6 denemede bul. Her gün yeni bir kelime.'},
  {id:'turet',name:'Kelime Türet',c:'#0e7490',sk:'kelime',d:'Harfler arasında parmağını kaydır, kelime üret.'},
  {id:'cengel',name:'Çengel Bulmaca',c:'#3a5a9a',sk:'kelime',d:'İpuçlarını çöz, kelimeleri kesiştir.'},
  {id:'anagram',name:'Anagram',c:'#1864ab',sk:'kelime',d:'Karışık harflerden kelimeyi bul, süreye karşı.'},
  {id:'bilgi',name:'Bil Bakalım',c:'#862e9c',sk:'kelime',d:'Dört şıklı bilgi yarışması. Jokerini akıllı kullan.'},
  {id:'sudoku',name:'Sudoku',c:'#2f6fd0',sk:'mantik',d:'Rakamları satır, sütun ve kutulara yerleştir.'},
  {id:'kayan',name:'Kayan Blok',c:'#8b5a2b',sk:'mantik',d:'Blokları kaydır, kırmızı bloğu çıkışa ulaştır.'},
  {id:'isik',name:'Işıkları Söndür',c:'#f08c00',sk:'mantik',d:'Dokunduğun ışık ve komşuları değişir. Hepsini söndür.'},
  {id:'boru',name:'Boru Döşeme',c:'#364fc7',sk:'mantik',d:'Boruları döndür, suyu her eve ulaştır.'},
  {id:'resim',name:'Resimli Bulmaca',c:'#a61e4d',sk:'mantik',d:'Sayı ipuçlarıyla kareleri boya, gizli resmi bul.'},
  {id:'hafiza',name:'Hafıza Kartları',c:'#2e8b57',sk:'hafiza',d:'Kartları çevir, eşleri bul.'},
  {id:'sira',name:'Sıra Hatırla',c:'#d6336c',sk:'hafiza',d:'Yanan düğmeleri aynı sırayla tekrarla.'},
  {id:'degisti',name:'Ne Değişti?',c:'#0ca678',sk:'hafiza',d:'Şekilleri ezberle, neyin değiştiğini bul.'},
  {id:'hedef',name:'Hedef Sayı',c:'#8a5a9e',sk:'sayi',d:'Sayıları işlemlerle birleştirip hedefe ulaş.'},
  {id:'hizli',name:'Hızlı Hesap',c:'#c0392b',sk:'sayi',d:'60 saniyede çözebildiğin kadar işlem çöz.'},
  {id:'buyuk',name:'Hangisi Büyük?',c:'#74b816',sk:'sayi',d:'İki işlemden büyük olanı hızla seç.'},
  {id:'dizi',name:'Sayı Dizisi',c:'#d9480f',sk:'sayi',d:'Dizinin kuralını bul, sıradaki sayıyı seç.'},
  {id:'kelime-avi',name:'Kelime Avı',c:'#d0602f',sk:'dikkat',d:'Harflerin arasına gizlenmiş kelimeleri bul.'},
  {id:'renk',name:'Renk Karmaşası',c:'#b8860b',sk:'dikkat',d:'Yazıya değil renge bak! Beynini şaşırtma oyunu.'},
  {id:'dondur',name:'Döndür Bul',c:'#5f3dc4',sk:'dikkat',d:'Şeklin döndürülmüş hâlini bul.'}
];
for(const g of GAMES)g.skill=SK[g.sk][0];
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
  'isik':'<g fill="#fff3bf"><circle cx="30" cy="30" r="11"/><circle cx="70" cy="70" r="11"/></g><g fill="#ffffff55"><circle cx="70" cy="30" r="11"/><circle cx="30" cy="70" r="11"/></g><circle cx="30" cy="30" r="16" fill="#fff3bf" opacity=".35"/>',
  'boru':'<path d="M18 50h32v32M50 50V18h32" fill="none" stroke="#fff" stroke-width="12" stroke-linecap="round"/><path d="M18 50h32v32" fill="none" stroke="#74c0fc" stroke-width="5" stroke-linecap="round"/>',
  'resim':'<g fill="#fff"><rect x="20" y="20" width="14" height="14" rx="2"/><rect x="52" y="20" width="14" height="14" rx="2"/><rect x="20" y="36" width="14" height="14" rx="2"/><rect x="36" y="36" width="14" height="14" rx="2"/><rect x="52" y="36" width="14" height="14" rx="2"/><rect x="36" y="52" width="14" height="14" rx="2"/></g><g fill="#ffffff44"><rect x="36" y="20" width="14" height="14" rx="2"/><rect x="20" y="52" width="14" height="14" rx="2"/><rect x="52" y="52" width="14" height="14" rx="2"/></g><text x="76" y="31" font-family="Fredoka" font-weight="700" font-size="11" fill="#ffc93c">1</text><text x="76" y="47" font-family="Fredoka" font-weight="700" font-size="11" fill="#ffc93c">3</text><text x="76" y="63" font-family="Fredoka" font-weight="700" font-size="11" fill="#ffc93c">1</text>',
  'degisti':'<rect x="16" y="22" width="30" height="56" rx="8" fill="#fff"/><rect x="54" y="22" width="30" height="56" rx="8" fill="#fff"/><circle cx="31" cy="40" r="8" fill="#e03131"/><path d="M31 56l8 14H23z" fill="#1c7ed6"/><circle cx="69" cy="40" r="8" fill="#e03131"/><rect x="61" y="56" width="16" height="14" rx="2" fill="#f08c00"/><circle cx="69" cy="63" r="13" fill="none" stroke="#ffc93c" stroke-width="3"/>',
  'dondur':'<path d="M22 30h20v20H22zM42 30h20v20H42zM42 50h20v20H42z" fill="#fff"/><path d="M70 22a26 26 0 0 1 6 30" fill="none" stroke="#ffc93c" stroke-width="5" stroke-linecap="round"/><path d="M80 48l-4 8-6-6z" fill="#ffc93c"/>',
  'anagram':'<rect x="12" y="38" width="22" height="24" rx="4" fill="#fff" transform="rotate(-8 23 50)"/><rect x="39" y="38" width="22" height="24" rx="4" fill="#ffc93c" transform="rotate(6 50 50)"/><rect x="66" y="38" width="22" height="24" rx="4" fill="#fff" transform="rotate(-4 77 50)"/><text x="23" y="56" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="15" fill="#1864ab" transform="rotate(-8 23 50)">Z</text><text x="50" y="56" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="15" fill="#1864ab" transform="rotate(6 50 50)">E</text><text x="77" y="56" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="15" fill="#1864ab" transform="rotate(-4 77 50)">K</text>',
  'bilgi':'<circle cx="50" cy="44" r="26" fill="#fff"/>'+T({t:'?',f:'#862e9c',s:34,y:56})+'<g fill="#ffc93c"><rect x="18" y="76" width="14" height="8" rx="4"/><rect x="36" y="76" width="14" height="8" rx="4"/><rect x="54" y="76" width="14" height="8" rx="4" fill="#fff"/><rect x="72" y="76" width="10" height="8" rx="4"/></g>',
  'buyuk':'<rect x="12" y="30" width="30" height="40" rx="8" fill="#fff"/><rect x="58" y="30" width="30" height="40" rx="8" fill="#fff"/><text x="27" y="57" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="18" fill="#4a7a0a">7</text><text x="73" y="57" text-anchor="middle" font-family="Fredoka" font-weight="700" font-size="18" fill="#4a7a0a">9</text>'+T({t:'&lt;',f:'#ffc93c',s:26,y:59}),
  'dizi':'<g font-family="Fredoka" font-weight="700" font-size="15" fill="#fff" text-anchor="middle"><text x="20" y="56">2</text><text x="38" y="56">4</text><text x="58" y="56">8</text></g><rect x="68" y="38" width="22" height="24" rx="5" fill="#ffc93c"/>'+T({t:'?',f:'#8a2e06',s:16,y:56}).replace('x="50"','x="79"'),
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
  {id:'sr',t:k=>`Sıra Hatırla'da ${k?5:8} adıma ulaş`,n:1,f:(g,d,k)=>g==='sira'&&d.score>=(k?5:8)?1:0},
  {id:'is',t:'Işıkları Söndür\'de bir bulmaca çöz',n:1,f:(g,d)=>g==='isik'&&d.win?1:0},
  {id:'br',t:'Boru Döşeme\'de bir bölüm bitir',n:1,f:(g,d)=>g==='boru'&&d.win?1:0},
  {id:'rs',t:'Bir Resimli Bulmaca çöz',n:1,f:(g,d)=>g==='resim'&&d.win?1:0},
  {id:'nd',t:k=>`Ne Değişti?'de ${k?3:5} tur bil`,n:1,f:(g,d,k)=>g==='degisti'&&d.score>=(k?3:5)?1:0},
  {id:'dd',t:k=>`Döndür Bul'da ${k?6:10} doğru yap`,n:1,f:(g,d,k)=>g==='dondur'&&d.score>=(k?6:10)?1:0},
  {id:'an',t:k=>`Anagram'da ${k?4:6} kelime bul`,n:1,f:(g,d,k)=>g==='anagram'&&d.score>=(k?4:6)?1:0},
  {id:'bb',t:k=>`Bil Bakalım'da ${k?6:7} doğru yap`,n:1,f:(g,d,k)=>g==='bilgi'&&d.score>=(k?6:7)?1:0},
  {id:'hb',t:k=>`Hangisi Büyük?'te ${k?10:18} puan yap`,n:1,f:(g,d,k)=>g==='buyuk'&&d.score>=(k?10:18)?1:0},
  {id:'ds',t:k=>`Sayı Dizisi'nde ${k?6:7} doğru yap`,n:1,f:(g,d,k)=>g==='dizi'&&d.score>=(k?6:7)?1:0},
  {id:'sk2',t:'Bugün iki farklı beceride oyna',n:2,f:null,sk:true},
  {id:'yol',t:'Yolculukta bir aşama geç',n:1,f:(g,d)=>d.stageDone?1:0}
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
  {id:'yol10',n:'Yolcu',d:'Yolculukta 10. aşamayı geç',t:(s,x)=>x.jr>=10},
  {id:'yol30',n:'Gezgin',d:'Yolculukta 30. aşamayı geç',t:(s,x)=>x.jr>=30},
  {id:'denge',n:'Dengeli oyuncu',d:'Beş becerinin hepsinde 3. seviyeye ulaş',t:(s,x)=>x.skmin>=3},
  {id:'is-tam',n:'Elektrikçi',d:'Işıkları Söndür\'ü en az hamlede çöz',t:s=>s.count['is-tam']>=1},
  {id:'rs5',n:'Ressam',d:'5 Resimli Bulmaca çöz',t:s=>s.count['rs-win']>=5},
  {id:'bb10',n:'Ansiklopedi',d:'Bil Bakalım\'da 10 soruyu da bil',t:s=>s.count['bb10']>=1},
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
  // beceri puanı: oyunun kendi XP'si o oyunun becerisine yazılır
  const sk=G[id]?G[id].sk:null,skGain=gain;
  if(sk){const a=store.get('ak-skill',{});a[sk]=(a[sk]||0)+skGain;store.set('ak-skill',a);
    const w=store.get('ak-skday',{}),t=dkey();w[t]=w[t]||{};w[t][sk]=(w[t][sk]||0)+skGain;store.set('ak-skday',Object.fromEntries(Object.entries(w).slice(-60)))}
  // yolculuk aşaması
  let stage=null;
  if(stageAct&&stageAct.id===id){
    const S=stageAct;stage={n:S.n,ok:S.goal.ok(d),txt:S.goal.txt};
    if(stage.ok){const j=store.get('ak-journey',{});j[mode()]=Math.max(j[mode()]||0,S.n);store.set('ak-journey',j);gain+=S.xp;d.stageDone=true;
      notes.push(['aşama',`Aşama ${S.n} tamamlandı!`,S.xp]);stageAct=null}
  }
  // görevler
  if(!dl.games.includes(id))dl.games.push(id);
  for(const mid of dl.pick){
    if(dl.done[mid])continue;const m=MISSIONS.find(x=>x.id===mid);
    dl.prog[mid]=m.f?Math.min(m.n,(dl.prog[mid]||0)+m.f(id,d,k)):Math.min(m.n,m.sk?new Set(dl.games.map(x=>G[x]&&G[x].sk)).size:dl.games.length);
    if(dl.prog[mid]>=m.n){dl.done[mid]=true;gain+=MXP;notes.push(['görev',`Görev tamam: ${mText(m)}`,MXP])}
  }
  if(!dl.chest&&dl.pick.every(m=>dl.done[m])){dl.chest=true;gain+=CHEST;addCount(st,'chest');notes.push(['sandık','Günlük sandık açıldı!',CHEST]);addJoker(1);notes.push(['joker','Sandıktan 1 joker',0])}
  if(temaAct&&temaAct.id===id){const b=Math.round(gain*.5);gain+=b;notes.push(['tema','Haftanın teması bonusu',b]);
    const tw=store.get('ak-tema-oyna',{}),w=weekNo();tw[w]=[...new Set([...(tw[w]||[]),id])];store.set('ak-tema-oyna',Object.fromEntries(Object.entries(tw).slice(-8)));temaAct=null}
  store.set('ak-daily',dl);
  const before=store.get('ak-xp',0),after=before+gain;store.set('ak-xp',after);
  const lvUp=lvOf(after)>lvOf(before);
  if(lvUp){const n=3*(lvOf(after)-lvOf(before));addJoker(n);notes.push(['joker',`Seviye ödülü: ${n} joker`,0]);
    const yeni=RENK.find(r=>r[2]>lvOf(before)&&r[2]<=lvOf(after));if(yeni)notes.push(['renk',`Yeni renk teması açıldı: ${yeni[1]} (Profil)`,0])}
  store.set('ak-stats',st);
  // rozetler
  const skx=store.get('ak-skill',{}),have=store.get('ak-badges',{}),x={streak:streak(),lv:lvOf(after),jr:jdone(),skmin:Math.min(...SKO.map(k=>skLv(skx[k]||0)))},nb=[];
  for(const b of BADGES)if(!have[b.id]&&b.t(st,x)){have[b.id]=dkey();nb.push(b)}
  store.set('ak-badges',have);
  return {gain,notes,lvUp,lv:lvOf(after),badges:nb,sk,skGain,stage};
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
let sheetAgain=null,sheetMenu='oyunlar',shareText='';
function finish(id,o){
  const r=done(id,o);
  $('sh-ic').innerHTML=icon(id,'shi');
  $('sh-t').textContent=o.title;$('sh-s').textContent=o.sub||'';
  $('sh-stats').innerHTML=(o.stats||[]).map(([v,l])=>`<div><b>${esc(v)}</b><span>${esc(l)}</span></div>`).join('');
  $('sh-xp').textContent=`+${r.gain} XP`;
  $('sh-notes').innerHTML=(r.sk?`<li><span class="sktag" style="--c:${SK[r.sk][1]}">${SK[r.sk][0]}</span> beceri puanı <b>+${r.skGain}</b></li>`:'')+(r.stage&&!r.stage.ok?`<li>Aşama ${r.stage.n} hedefi tutmadı: ${esc(r.stage.txt)}. Tekrar dene!</li>`:'')+r.notes.map(n=>`<li>${esc(n[1])}${n[2]?` <b>+${n[2]}</b>`:''}</li>`).join('')+r.badges.map(b=>`<li>Yeni rozet: ${esc(b.n)}</li>`).join('')+(r.lvUp?`<li>Seviye atladın! Artık ${r.lv}. seviye: ${rank(r.lv)}</li>`:'');
  sheetAgain=o.again||null;$('sh-again').textContent=o.againLabel||'Tekrar oyna';
  const sr=streak();shareText=`Akıl Oyunları · ${G[id]?G[id].name:''}\n${o.title}${o.label?` (${o.label})`:''}${r.stage&&r.stage.ok?`\nYolculuk: ${r.stage.n}. aşama geçildi`:''}${sr>1?`\n${sr} gündür üst üste oynuyorum!`:''}`;
  sheetMenu=r.stage?'yolculuk':'oyunlar';$('sh-menu').textContent=r.stage?'Yolculuğa dön':'Diğer oyunlar';
  if(r.stage&&r.stage.ok){$('sh-again').textContent='Sonraki aşama';sheetAgain=()=>openStage(jdone()+1)}
  $('sheet').classList.remove('hide');$('sh-again').focus();
  if(o.win)SFX.win();setTimeout(()=>{SFX.coin();if(r.lvUp)SFX.level()},o.win?700:100);
  drawTop();
  return r;
}
// sonuç ekranı olmayan oyunlar (Passaparola kendi listesini gösterir)
function award(id,o){
  const r=done(id,o);
  toast(`<b>+${r.gain} XP</b>${r.sk?` · ${SK[r.sk][0]} +${r.skGain}`:''}${r.notes.map(n=>' · '+esc(n[1])).join('')}`,'xp');
  if(r.stage&&!r.stage.ok)setTimeout(()=>toast(`Aşama ${r.stage.n} hedefi tutmadı. Tekrar dene!`),400);
  for(const b of r.badges)setTimeout(()=>toast(`Yeni rozet: <b>${esc(b.n)}</b>`,'badge'),600);
  if(r.lvUp)setTimeout(()=>{toast(`Seviye atladın: <b>${r.lv}. seviye, ${rank(r.lv)}</b>`,'lv');SFX.level()},1000);else SFX.coin();
  drawTop();return r;
}
const adAfter=()=>{try{window.Gelir&&Gelir.oyunBitti()}catch(e){}};
$('sh-again').addEventListener('click',()=>{$('sheet').classList.add('hide');SFX.click();sheetAgain&&sheetAgain();adAfter()});
$('sh-menu').addEventListener('click',()=>{$('sheet').classList.add('hide');location.hash=sheetMenu;adAfter()});
$('sh-share').addEventListener('click',()=>share(shareText));
$('jk-no').addEventListener('click',()=>$('jkr').classList.add('hide'));
$('jk-ad').addEventListener('click',async()=>{$('jkr').classList.add('hide');const ok=await Gelir.odulIzle();if(ok){addJoker(1);toast('<b>+1 joker</b> kazandın','xp');const cb=jkCb;jkCb=null;if(cb)cb()}});
$('jkpill').addEventListener('click',()=>{location.hash='profil'});
document.addEventListener('click',e=>{const b=e.target.closest('[data-tema]');if(b){audio();SFX.click();playTema(b.dataset.tema)}});

// --- beceriler
const skAt=n=>25*n*(n-1);
const skLv=x=>{let n=1;while(skAt(n+1)<=x)n++;return n};
function weekOf(back){ // back=0: son 7 gün, 1: önceki 7 gün
  const w=store.get('ak-skday',{}),o={},d=new Date();d.setDate(d.getDate()-7*back);
  for(let i=0;i<7;i++){const k=dkey(d);for(const [s,v] of Object.entries(w[k]||{}))o[s]=(o[s]||0)+v;d.setDate(d.getDate()-1)}
  return o;
}
function advice(){
  const a=store.get('ak-skill',{}),dl=daily(),st=stats();
  const tot=SKO.reduce((t,k)=>t+(a[k]||0),0);
  // en az çalışılan beceri; eşitlikte rastgele değil, sabit sıra
  const weak=SKO.slice().sort((x,y)=>(a[x]||0)-(a[y]||0))[0];
  const pool=GAMES.filter(g=>g.sk===weak);
  const g=pool.filter(g=>!dl.games.includes(g.id)).sort((x,y)=>((st.games[x.id]||{}).plays||0)-((st.games[y.id]||{}).plays||0))[0]||pool[0];
  const strong=SKO.slice().sort((x,y)=>(a[y]||0)-(a[x]||0))[0];
  let t,sub;
  if(!tot){t='Beş beceriyi de keşfet';sub=`Kelime, Mantık, Hafıza, Sayı ve Dikkat. ${g.name} ile başlamaya ne dersin?`}
  else if((a[weak]||0)<(a[strong]||0)*.6){t=`${SK[weak][0]} becerin geride kaldı`;sub=`${SK[strong][0]} çok iyi gidiyor. Dengeyi kurmak için ${g.name} oyna.`}
  else{t=`Bugün ${SK[weak][0]} çalış`;sub=`Becerilerin dengeli. ${g.name} ile ${SK[weak][0].toLocaleLowerCase('tr')} becerini bir adım öne taşı.`}
  return {g,t,sub,sk:weak};
}
function drawAdvice(){
  const v=advice();
  $('advice').innerHTML=`<button type="button" class="advice" data-g="${v.g.id}" style="--c:${SK[v.sk][1]}">${icon(v.g.id)}<span><span class="sktag" style="--c:${SK[v.sk][1]}">Önerimiz</span><b>${esc(v.t)}</b><small>${esc(v.sub)}</small></span></button>`;
}
function drawSkills(){
  const a=store.get('ak-skill',{}),max=Math.max(1,...SKO.map(k=>a[k]||0)),R=88;
  const pt=(i,v)=>{const an=-Math.PI/2+i*2*Math.PI/5;return [(R*v*Math.cos(an)).toFixed(1),(R*v*Math.sin(an)).toFixed(1)]};
  let svg='';
  for(const r of [1/3,2/3,1])svg+=`<polygon points="${SKO.map((_,i)=>pt(i,r).join(',')).join(' ')}" fill="none" stroke="var(--line)" stroke-width="1.5"/>`;
  SKO.forEach((k,i)=>{const [x,y]=pt(i,1);svg+=`<line x1="0" y1="0" x2="${x}" y2="${y}" stroke="var(--line)" stroke-width="1.5"/>`;const [lx,ly]=pt(i,1.16);svg+=`<text x="${lx}" y="${+ly+(ly<-50?-2:ly>50?12:4)}" text-anchor="${lx<-10?'end':lx>10?'start':'middle'}">${SK[k][0]}</text>`});
  const vals=SKO.map(k=>.12+.88*(a[k]||0)/max);
  svg+=`<polygon points="${vals.map((v,i)=>pt(i,v).join(',')).join(' ')}" fill="#7048e833" stroke="#7048e8" stroke-width="3" stroke-linejoin="round"/>`;
  svg+=vals.map((v,i)=>{const [x,y]=pt(i,v);return `<circle cx="${x}" cy="${y}" r="6" fill="${SK[SKO[i]][1]}" stroke="#fff" stroke-width="2"/>`}).join('');
  $('radar').innerHTML=svg;
  $('sklist').innerHTML=SKO.map(k=>{const x=a[k]||0,l=skLv(x),lo=skAt(l),hi=skAt(l+1);
    return `<li style="--c:${SK[k][1]}"><span class="dot"></span><b>${SK[k][0]}</b><em>${l}. seviye · ${x} puan</em><div class="mbar"><i style="width:${Math.round((x-lo)/(hi-lo)*100)}%"></i></div></li>`}).join('');
  const total=SKO.reduce((t,k)=>t+(a[k]||0),0);
  $('sk-sum').textContent=total?`toplam ${total} puan`:'';
  // haftalık gelişim
  const w0=weekOf(0),w1=weekOf(1),lines=[];
  const best=SKO.filter(k=>w0[k]).sort((x,y)=>(w0[y]/Math.max(1,(a[y]||0)-w0[y]))-(w0[x]/Math.max(1,(a[x]||0)-w0[x])));
  for(const k of best.slice(0,3)){const prev=(a[k]||0)-w0[k];
    lines.push(prev>0?`<p><b>${SK[k][0]}</b> puanın bu hafta <span class="up">%${Math.round(w0[k]/prev*100)}</span> arttı.</p>`:`<p><b>${SK[k][0]}</b> becerine bu hafta başladın: <span class="up">+${w0[k]} puan</span>.</p>`)}
  const s0=SKO.reduce((t,k)=>t+(w0[k]||0),0),s1=SKO.reduce((t,k)=>t+(w1[k]||0),0);
  if(s0&&s1)lines.push(`<p>Geçen haftaya göre ${s0>=s1?`<span class="up">%${Math.round((s0-s1)/s1*100)} daha çok</span>`:`%${Math.round((s1-s0)/s1*100)} daha az`} çalıştın.</p>`);
  const v=advice();lines.push(`<p class="note">Önerimiz: ${esc(v.t)}. ${esc(v.sub)}</p>`);
  $('week').innerHTML=lines.length>1?lines.join(''):'<p>Bu hafta henüz oynamadın. Bir oyun bitirdiğinde hangi becerileri ne kadar çalıştığını burada göreceksin.</p>'+lines.join('');
}

// --- yolculuk: sırayla açılan aşamalar; her aşama bir oyun ve bir hedef
const cap=(v,m)=>Math.min(v,m);
const GW=txt=>({txt,ok:d=>!!d.win});
const GS=(f,v)=>({txt:f(v),ok:d=>(d.score||0)>=v});
const GOALS={
  passaparola:(t,k)=>GS(v=>`Passaparola'da ${v} doğru yap`,cap((k?5:8)+2*t,24)),
  'bes-harf':()=>GW('Beş Harf\'te gizli kelimeyi bul'),
  turet:(t,k)=>GS(v=>`Kelime Türet'te ${v} kelime bul`,cap((k?3:5)+t,14)),
  cengel:()=>GW('Bir Çengel Bulmaca çöz'),
  anagram:(t,k)=>GS(v=>`Anagram'da ${v} kelime bul`,cap((k?3:5)+t,20)),
  bilgi:(t,k)=>GS(v=>`Bil Bakalım'da 10 sorudan ${v} doğru yap`,cap((k?4:5)+t,10)),
  sudoku:()=>GW('Bir Sudoku çöz'),
  kayan:()=>GW('Kayan Blok\'ta bir bölüm geç'),
  isik:()=>GW('Işıkları Söndür\'de bütün ışıkları söndür'),
  boru:()=>GW('Boru Döşeme\'de suyu her yere ulaştır'),
  resim:()=>GW('Bir Resimli Bulmaca çöz'),
  hafiza:()=>GW('Hafıza Kartları\'nda bütün eşleri bul'),
  sira:(t,k)=>GS(v=>`Sıra Hatırla'da ${v} adıma ulaş`,cap((k?3:5)+t,14)),
  degisti:(t,k)=>GS(v=>`Ne Değişti?'de ${v} tur bil`,cap((k?2:3)+t,15)),
  hedef:(t,k)=>GS(v=>v>=10?'Hedef Sayı\'da hedefi tam tuttur':`Hedef Sayı'da en az ${v} puan al`,cap(3+2*t,10)),
  hizli:(t,k)=>GS(v=>`Hızlı Hesap'ta ${v} doğru yap`,cap((k?5:9)+2*t,35)),
  buyuk:(t,k)=>GS(v=>`Hangisi Büyük?'te ${v} puan yap`,cap((k?6:10)+2*t,40)),
  dizi:(t,k)=>GS(v=>`Sayı Dizisi'nde 10 sorudan ${v} doğru yap`,cap((k?4:5)+t,10)),
  'kelime-avi':()=>GW('Bir Kelime Avı tablosunu bitir'),
  renk:(t,k)=>GS(v=>`Renk Karmaşası'nda ${v} puan yap`,cap((k?7:11)+2*t,40)),
  dondur:(t,k)=>GS(v=>`Döndür Bul'da ${v} doğru yap`,cap((k?4:7)+2*t,30))
};
let stageAct=null;
const jdone=()=>store.get('ak-journey',{})[mode()]||0;
function stageInfo(n){
  const ids=GAMES.map(g=>g.id),L=ids.length,cyc=Math.floor((n-1)/L);
  const r=rng(cyc*977+31),ord=ids.slice();
  for(let i=L-1;i>0;i--){const j=Math.floor(r()*(i+1));[ord[i],ord[j]]=[ord[j],ord[i]]}
  const id=ord[(n-1)%L],boss=n%10===0,t=1+Math.floor((n-1)/8)+(boss?1:0),k=mode()==='cocuk';
  return {n,id,boss,t,goal:GOALS[id](t,k),xp:(15+5*t)*(boss?2:1)};
}
function openStage(n){
  const S=stageInfo(n),g=G[S.id];
  $('st-ic').innerHTML=icon(S.id,'shi');
  $('st-t').textContent=`Aşama ${n}${S.boss?' · Büyük aşama':''}`;$('st-s').textContent=g.name+' · '+g.skill;
  $('st-goal').innerHTML=`${esc(S.goal.txt)}<small>Ödül: +${S.xp} XP${S.boss?' (büyük aşama, iki kat)':''}</small>`;
  $('st-go').onclick=()=>{audio();SFX.click();stageAct=S;$('stage').classList.add('hide');location.hash=S.id};
  $('sheet').classList.add('hide');$('stage').classList.remove('hide');SFX.flip();
}
$('st-no').addEventListener('click',()=>$('stage').classList.add('hide'));
function drawJourney(){
  const done=jdone(),cur=done+1,from=Math.max(1,cur-14),to=cur+10;
  const nb=Math.ceil(cur/10)*10;
  $('jhead').innerHTML=`<small>Yolculuk</small><b>Aşama ${cur}</b><small>${nb===cur?'Bu bir büyük aşama: iki kat ödül!':`${nb-cur} aşama sonra büyük aşama`}</small><div class="xpline"><span style="width:${((cur-1)%10)*10}%"></span></div>`;
  const X=n=>50+30*Math.sin(n*0.85);
  let h='';
  for(let n=to;n>=from;n--){const S=stageInfo(n),g=G[S.id],st=n<=done?'done':n===cur?'cur':'lock';
    h+=`<div class="jrow"><button type="button" class="jnode ${st}${S.boss?' boss':''}" data-stage="${n}" style="left:${X(n)}%;--c:${g.c}" aria-label="Aşama ${n}, ${esc(g.name)}${st==='done'?', geçildi':st==='lock'?', kilitli':''}">${st==='done'?'<svg viewBox="0 0 24 24"><path d="M5 12l5 5 9-10" fill="none" stroke="#4a1538" stroke-width="3.5" stroke-linecap="round" stroke-linejoin="round"/></svg>':st==='cur'?icon(S.id):n}<i>${st==='lock'?esc(g.name):n}</i></button></div>`}
  const m=$('jmap');m.innerHTML=h;
  // yol çizgisi
  const W=m.clientWidth,rows=to-from+1,pts=[];
  for(let k=0;k<rows;k++){const n=to-k;pts.push(`${(X(n)/100*W).toFixed(1)},${k*92+46}`)}
  m.insertAdjacentHTML('afterbegin',`<svg class="jpath" viewBox="0 0 ${W} ${rows*92}" aria-hidden="true"><polyline points="${pts.join(' ')}" fill="none" stroke="var(--line)" stroke-width="10" stroke-linecap="round" stroke-linejoin="round"/><polyline points="${pts.slice(to-done>=0?to-done:0).join(' ')}" fill="none" stroke="#ffc93c" stroke-width="10" stroke-linecap="round" stroke-linejoin="round" stroke-dasharray="1 16"/></svg>`);
  const c=m.querySelector('.jnode.cur');c&&setTimeout(()=>c.scrollIntoView({block:'center'}),30);
}
$('jmap').addEventListener('click',e=>{const b=e.target.closest('.jnode');if(!b)return;const n=+b.dataset.stage,done=jdone();
  if(n===done+1)openStage(n);else if(n<=done){SFX.click();toast(`Aşama ${n} geçildi.`)}else{SFX.bad();toast('Önce önceki aşamaları geç.')}});
function drawJcard(){
  const n=jdone()+1,S=stageInfo(n);
  $('jgo').style.background=`linear-gradient(135deg,${G[S.id].c},#1c2f8a)`;
  $('jgo').innerHTML=`<span class="jn">${n}</span><span><b>Yolculuk · Aşama ${n}${S.boss?' 👑':''}</b><small>${esc(S.goal.txt)}</small></span><span class="go">Oyna</span>`;
}
$('jgo').addEventListener('click',()=>{audio();openStage(jdone()+1)});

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
  drawJk();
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
  drawJcard();drawAdvice();drawTema();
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
  $('gcount').textContent=`${GAMES.length} oyun`;
  $('allgames').innerHTML=SKO.map(k=>`<h3 class="skh" style="--c:${SK[k][1]}">${SK[k][0]}</h3>`+GAMES.filter(g=>g.sk===k).map(g=>`<button type="button" class="grow" data-g="${g.id}" style="--c:${g.c}">${icon(g.id)}<span><b>${esc(g.name)}</b><small>${esc(g.d)}</small></span></button>`).join('')).join('');
}
function drawGelisim(){drawSkills();drawBadges()}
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
  const st=stats();$('pf-sum').textContent=`Toplam ${st.plays} oyun · ${store.get('ak-xp',0)} XP · ${jokers()} joker · hafta ${weekNo()}`;
  const L=profiles(),c=curProf();
  $('pf-list').innerHTML=L.map(p=>`<li><button type="button" class="pfb" data-pf="${esc(p.id)}" aria-current="${p.id===c}">${esc(p.name)}${p.id===c?' (şu an)':''}</button>${p.id!==c?`<button type="button" class="pfx" data-pfdel="${esc(p.id)}" aria-label="${esc(p.name)} profilini sil">Sil</button>`:''}</li>`).join('');
  $('pf-add').classList.toggle('hide',L.length>=6);
  const lv=lvOf(store.get('ak-xp',0)),cr=renk()[0];
  $('pf-renk').innerHTML=RENK.map(r=>`<button type="button" style="--rc:${r[3]}" data-renk="${r[0]}" aria-pressed="${r[0]===cr}" ${lv<r[2]?'disabled':''}>${esc(r[1])}<small>${lv<r[2]?`${r[2]}. seviyede`:r[0]===cr?'seçili':'açık'}</small></button>`).join('');
  const G2=window.Gelir;$('pf-shop').classList.toggle('hide',!(G2&&G2.satinVar()));
  if(G2&&G2.satinVar()){
    if(G2.reklamsiz()){$('pf-shop-t').textContent='Reklamsız sürüm açık. Teşekkürler!';$('pf-buy').classList.add('hide')}
    else G2.fiyat().then(f=>{if(f)$('pf-buy').textContent=`Reklamları kaldır (${f})`});
  }
}
$('pf-renk').addEventListener('click',e=>{const b=e.target.closest('[data-renk]');if(!b||b.disabled)return;store.set('ak-renk',b.dataset.renk);applyRenk();SFX.click();drawProfile()});
$('pf-list').addEventListener('click',e=>{
  const s=e.target.closest('[data-pf]'),d=e.target.closest('[data-pfdel]');
  if(s){switchProfile(s.dataset.pf);return}
  if(d){const L=profiles(),p=L.find(x=>x.id===d.dataset.pfdel);if(!p||!confirm(`${p.name} profili ve bütün ilerlemesi silinsin mi?`))return;
    store.set('akp-list',L.filter(x=>x.id!==p.id));localStorage.removeItem('akp:'+p.id);drawProfile()}
});
$('pf-add').addEventListener('submit',e=>{e.preventDefault();const name=$('pf-new').value.trim().slice(0,20);if(!name)return;
  const L=profiles(),id='p'+Date.now().toString(36);L.push({id,name});store.set('akp-list',L);
  store.set('akp:'+id,{'ak-profile':JSON.stringify({name,mode:'yetiskin',since:dkey(),ask:true})});$('pf-new').value='';switchProfile(id)});
$('pf-buy').addEventListener('click',async()=>{if(await Gelir.satinAl()){toast('<b>Reklamlar kaldırıldı.</b> Teşekkürler!','badge');drawProfile()}});
$('pf-restore').addEventListener('click',async()=>{toast(await Gelir.geriYukle()?'Satın alımın geri yüklendi.':'Bu hesapta satın alım bulunamadı.');drawProfile()});

let cur=null;
const TABS=['home','yolculuk','oyunlar','gelisim','profil'];
function route(){
  let h=location.hash.slice(1)||'home';if(h==='rozetler')h='gelisim';
  const g=G[h],tab=TABS.includes(h)?h:'home';
  if(cur&&cur!==h&&api[cur]&&api[cur].leave)api[cur].leave();
  cur=g?h:null;
  $('sheet').classList.add('hide');
  $('stage').classList.add('hide');
  if(!g){stageAct=null;temaAct=null}
  if(g&&temaAct&&temaAct.id!==h)temaAct=null;
  const band=$('goalband');
  if(g&&stageAct&&stageAct.id===h){band.innerHTML=`<b>Aşama ${stageAct.n}</b><span>${esc(stageAct.goal.txt)}</span>`;band.classList.remove('hide')}
  else if(g&&temaAct&&temaAct.id===h){band.innerHTML=`<b>Haftanın teması</b><span>${esc(tema().n)} soruları · +%50 XP</span>`;band.classList.remove('hide')}else band.classList.add('hide');
  for(const s of document.querySelectorAll('.screen')){const on=s.id===(g?'g-'+h:'t-'+tab);s.classList.toggle('hide',!on);
    if(on){s.classList.remove('in','slide');void s.offsetWidth;s.classList.add(g?'slide':'in')}}
  document.body.classList.toggle('ingame',!!g);
  for(const a of document.querySelectorAll('.tabbar a'))a.setAttribute('aria-current',!g&&a.dataset.t===tab?'page':'false');
  if(g){
    $('gbarT').textContent=g.name;$('gbarL').textContent=mode()==='cocuk'?'Çocuk':'Yetişkin';
    document.documentElement.style.setProperty('--game',g.c);
    api[h]&&api[h].enter(mode());
  }else{
    document.documentElement.style.setProperty('--game',renk()[4]);
    ({home:drawHome,yolculuk:drawJourney,oyunlar:drawGames,gelisim:drawGelisim,profil:drawProfile})[tab]();
  }
  document.querySelector('.app').scrollTo?.(0,0);window.scrollTo(0,0);
}
document.addEventListener('click',e=>{const b=e.target.closest('[data-g]');if(b&&!b.closest('.screen.hide')){audio();SFX.click();location.hash=b.dataset.g}});
$('gbarBack').addEventListener('click',()=>{SFX.click();location.hash=stageAct?'yolculuk':'oyunlar'});
$('daily-go').addEventListener('click',()=>{audio();store.set('bh-want-daily',true);location.hash='bes-harf'});
window.addEventListener('hashchange',route);

// profil ayarları
$('pf-name').addEventListener('change',()=>{prof={...(prof||{}),name:$('pf-name').value.trim().slice(0,20)||'Oyuncu'};store.set('ak-profile',prof);renameProf(prof.name);drawTop()});
$('pf-mode').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;prof={...(prof||{}),mode:b.dataset.l};store.set('ak-profile',prof);SFX.click();drawProfile()});
$('pf-snd').addEventListener('change',()=>{soundOn=$('pf-snd').checked;store.set('pp-sound',soundOn);if(soundOn)SFX.ok()});
$('pf-buzz').addEventListener('change',()=>{buzzOn=$('pf-buzz').checked;store.set('ak-buzz',buzzOn);buzz(40)});
$('pf-reset').addEventListener('click',()=>{$('confirm').classList.remove('hide')});
$('cf-no').addEventListener('click',()=>$('confirm').classList.add('hide'));
$('cf-yes').addEventListener('click',()=>{try{for(const k of Object.keys(localStorage))if(KEYRE.test(k))localStorage.removeItem(k)}catch(e){}$('confirm').classList.add('hide');location.hash='home';route()});

// ilk açılış: isim ve mod
function onboard(){
  $('welcome').classList.remove('hide');
  let m='yetiskin';
  $('wl-mode').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;m=b.dataset.l;for(const x of $('wl-mode').children)x.setAttribute('aria-pressed',x===b)});
  $('wl-form').addEventListener('submit',e=>{e.preventDefault();audio();prof={name:$('wl-name').value.trim().slice(0,20)||'Oyuncu',mode:m,since:dkey()};store.set('ak-profile',prof);renameProf(prof.name);$('welcome').classList.add('hide');SFX.win();route()});
}
if(!prof||prof.ask){if(prof&&prof.name)$('wl-name').value=prof.name;onboard()}
profiles();applyRenk();
setTimeout(()=>{route();setTimeout(()=>{const s=$('splash');s.classList.add('out');setTimeout(()=>s.remove(),450)},500)},0);

return {jokers,useJoker,addJoker,temaFor,tema,share,shuffle,intro,icon:(id,c)=>icon(id,c),SK,G,stage:()=>stageAct,openStage,jdone,store,audio,tone,SFX,register,done,finish,award,best,getBest,esc,fmt,rng,dkey,dayNo,keyboard,keyOf,toast,buzz,level:mode,active:id=>cur===id,played:(id,label)=>award(id,{label,xp:10})};
})();
