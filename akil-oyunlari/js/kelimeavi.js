// Kelime avı: harf tablosuna gizlenmiş kelimeleri bul
{
const $=id=>document.getElementById(id);
const {store,SFX,best,esc}=Hub;
const THEMES={
  'Hayvanlar':['ASLAN','KEDİ','KÖPEK','TAVŞAN','ZEBRA','ZÜRAFA','PANDA','KARTAL','YUNUS','TİLKİ','KURT','AYI','FİL','MAYMUN','PENGUEN','KAPLAN','BALİNA','SİNCAP','KARINCA','KAPLUMBAĞA'],
  'Meyveler':['ELMA','ARMUT','KİRAZ','ÇİLEK','MUZ','KARPUZ','KAVUN','ÜZÜM','İNCİR','ERİK','NAR','PORTAKAL','MANDALİNA','ŞEFTALİ','KAYISI','VİŞNE','DUT','AYVA','LİMON','ANANAS'],
  'Şehirler':['ANKARA','İZMİR','BURSA','ADANA','KONYA','ANTALYA','TRABZON','SAMSUN','MARDİN','RİZE','VAN','SİNOP','EDİRNE','MUĞLA','HATAY','ORDU','KARS','BOLU','AYDIN','MALATYA'],
  'Meslekler':['DOKTOR','ÖĞRETMEN','AŞÇI','PİLOT','POLİS','HEMŞİRE','AVUKAT','MÜHENDİS','BERBER','TERZİ','ÇİFTÇİ','FIRINCI','ŞOFÖR','RESSAM','MİMAR','KASAP','DİŞÇİ','HAKİM','GARSON','YAZAR'],
  'Spor':['FUTBOL','TENİS','GÜREŞ','BOKS','YÜZME','GOLF','JUDO','KAYAK','HALTER','OKÇULUK','KOŞU','VOLEYBOL','HENTBOL','SÖRF','ESKRİM','DART','SATRANÇ','RAKET','KALECİ','HAKEM'],
  'Ev eşyaları':['MASA','SANDALYE','KOLTUK','YATAK','DOLAP','LAMBA','HALI','PERDE','AYNA','YASTIK','TABAK','BARDAK','KAŞIK','ÇATAL','TENCERE','VAZO','SAAT','RAF','KAPI','PENCERE'],
  'Renkler':['KIRMIZI','MAVİ','YEŞİL','SARI','MOR','TURUNCU','PEMBE','BEYAZ','SİYAH','GRİ','KAHVE','LACİVERT','BORDO','TURKUAZ','BEJ','EFLATUN','KREM','ALTIN','GÜMÜŞ','LİLA'],
  'Doğa':['DAĞ','DENİZ','GÖL','NEHİR','ORMAN','ÇÖL','ADA','VADİ','ŞELALE','YAYLA','OVA','TEPE','KAYA','BULUT','YAĞMUR','KAR','RÜZGAR','GÜNEŞ','YILDIZ','TOPRAK']
};
const LEVELS={
  cocuk:{size:8,count:6,max:7,dirs:[[0,1],[1,0]],name:'8×8, yatay ve dikey'},
  yetiskin:{size:12,count:10,max:11,dirs:[[0,1],[1,0],[1,1],[-1,1],[0,-1],[-1,0],[-1,-1],[1,-1]],name:'12×12, her yönde, tersten de'}
};
const FILL='AAAAAEEEEİİİIIKKKLLLRRRNNNMMDDYYTTSSUUOOBBŞÜZÇGHPCVÖFĞJ';
const HUES=['#ffc93c','#7fd1ae','#9cc3ff','#ffa8b8','#c9b0ff','#ffb27a','#a6e3e9','#d7e98a','#f7b2f0','#b8d8a0'];
let W=null,timer=null,lvl='yetiskin',theme=store.get('wa-theme','Karışık');
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;

function build(L,words){
  const n=L.size,g=Array(n*n).fill(''),placed=[];
  for(const w of words){
    let ok=false;
    for(let t=0;t<300&&!ok;t++){
      const [dr,dc]=L.dirs[Math.floor(Math.random()*L.dirs.length)];
      const r=Math.floor(Math.random()*n),c=Math.floor(Math.random()*n);
      const er=r+dr*(w.length-1),ec=c+dc*(w.length-1);
      if(er<0||er>=n||ec<0||ec>=n)continue;
      let fit=true;for(let k=0;k<w.length;k++){const x=g[(r+dr*k)*n+c+dc*k];if(x&&x!==w[k]){fit=false;break}}
      if(!fit)continue;
      const cells=[];for(let k=0;k<w.length;k++){const i=(r+dr*k)*n+c+dc*k;g[i]=w[k];cells.push(i)}
      placed.push({w,cells,found:false});ok=true;
    }
  }
  for(let i=0;i<g.length;i++)if(!g[i])g[i]=FILL[Math.floor(Math.random()*FILL.length)];
  return {g,placed};
}
function start(){
  const L=LEVELS[lvl];
  const pool=theme==='Karışık'?Object.values(THEMES).flat():THEMES[theme];
  const words=shuffle(pool.filter(w=>w.length<=L.max&&w.length>=3)).slice(0,L.count).sort((a,b)=>b.length-a.length);
  let b;for(let t=0;t<20;t++){b=build(L,words);if(b.placed.length===words.length)break}
  W={L,n:L.size,g:b.g,words:b.placed.sort((a,b)=>a.w.localeCompare(b.w,'tr')),sel:null,pend:null,sec:0,found:0,marks:[]};
  clearInterval(timer);timer=setInterval(()=>{if(W&&W.found<W.words.length&&Hub.active('kelime-avi')){W.sec++;$('wa-time').textContent=fmt(W.sec)}},1000);
  $('wa-time').textContent='0:00';$('wa-msg').textContent='';$('wa-msg').className='msg';
  const grid=$('wa-grid');grid.style.setProperty('--n',W.n);
  grid.innerHTML=W.g.map((ch,i)=>`<span class="wc" data-i="${i}">${ch}</span>`).join('');
  drawWords();
}
function drawWords(){
  $('wa-words').innerHTML=W.words.map((x,k)=>`<li class="${x.found?'got':''}" style="--h:${x.found?HUES[x.hue%HUES.length]:'transparent'}">${esc(x.w)}</li>`).join('');
  $('wa-count').textContent=`${W.found}/${W.words.length}`;
}
function line(a,b){
  const n=W.n,ar=Math.floor(a/n),ac=a%n,br=Math.floor(b/n),bc=b%n,dr=Math.sign(br-ar),dc=Math.sign(bc-ac);
  const len=Math.max(Math.abs(br-ar),Math.abs(bc-ac));
  if(!(ar===br||ac===bc||Math.abs(br-ar)===Math.abs(bc-ac)))return null;
  return Array.from({length:len+1},(_,k)=>(ar+dr*k)*n+ac+dc*k);
}
function paint(cells){for(const el of $('wa-grid').children)el.classList.remove('cur');if(cells)for(const i of cells)$('wa-grid').children[i].classList.add('cur')}
function tryWord(cells){
  if(!cells||cells.length<2)return false;
  const s=cells.map(i=>W.g[i]).join(''),r=[...s].reverse().join('');
  const hit=W.words.find(x=>!x.found&&(x.w===s||x.w===r)&&x.cells.length===cells.length&&(x.cells.every((c,k)=>c===cells[k])||x.cells.every((c,k)=>c===cells[cells.length-1-k])));
  // aynı kelime başka bir yerde de oluştuysa onu da kabul et
  const any=hit||W.words.find(x=>!x.found&&(x.w===s||x.w===r));
  if(!any)return false;
  any.found=true;any.hue=W.found;W.found++;
  for(const i of cells){const el=$('wa-grid').children[i];el.classList.add('got');el.style.setProperty('--h',HUES[any.hue%HUES.length])}
  SFX.ok();drawWords();
  if(W.found===W.words.length){
    const {better,old}=best('wa-'+lvl,W.sec,true);
    $('wa-msg').className='msg ok';$('wa-msg').textContent='Hepsini buldun!';
    Hub.finish('kelime-avi',{win:true,xp:W.words.length*3+Math.max(0,180-W.sec)/10,label:fmt(W.sec),flags:W.sec<120&&lvl==='yetiskin'?['wa-hiz']:[],
      title:'Hepsini buldun!',sub:better&&old!=null?'Yeni rekor!':old!=null?`En iyi süren: ${fmt(old)}`:'',
      stats:[[W.words.length,'kelime'],[fmt(W.sec),'süre']],again:start});
  }
  return true;
}
// sürükleyerek ya da iki dokunuşla (başlangıç ve bitiş harfi) seçim
const grid=$('wa-grid');
const cellAt=(x,y)=>{const el=document.elementFromPoint(x,y);return el&&el.classList.contains('wc')&&grid.contains(el)?+el.dataset.i:null};
grid.addEventListener('pointerdown',e=>{
  const i=cellAt(e.clientX,e.clientY);if(i==null||!W)return;
  e.preventDefault();W.sel={a:i,b:i};grid.setPointerCapture(e.pointerId);
  paint(W.pend!=null?line(W.pend,i)||[i]:[i]);
});
grid.addEventListener('pointermove',e=>{
  if(!W||!W.sel)return;const i=cellAt(e.clientX,e.clientY);if(i==null||i===W.sel.b)return;
  W.sel.b=i;const l=line(W.sel.a,i);if(l)paint(l);
});
grid.addEventListener('pointerup',()=>{
  if(!W||!W.sel)return;const {a,b}=W.sel;W.sel=null;
  if(a!==b){W.pend=null;const l=line(a,b);if(!tryWord(l)&&l)SFX.bad();paint(null);return}
  if(W.pend==null){W.pend=a;paint([a]);return}
  const l=line(W.pend,a);W.pend=null;
  if(!tryWord(l)&&l&&l.length>1)SFX.bad();
  paint(null);
});
grid.addEventListener('pointercancel',()=>{if(W){W.sel=null;paint(null)}});
function drawThemes(){$('wa-theme').innerHTML=['Karışık',...Object.keys(THEMES)].map(t=>`<option${t===theme?' selected':''}>${esc(t)}</option>`).join('')}
$('wa-theme').addEventListener('change',()=>{theme=$('wa-theme').value;store.set('wa-theme',theme);start()});
$('wa-new').addEventListener('click',start);
Hub.register('kelime-avi',{
  enter(level){const changed=lvl!==level;lvl=level;drawThemes();$('wa-lvn').textContent=LEVELS[lvl].name;if(!W||changed||W.found===W.words.length)start()},
  leave(){}
});
}
