// Sayı Dizisi: dizinin kuralını bul, sıradaki sayıyı seç; 10 soru, sorular giderek zorlaşır
{
const $=id=>document.getElementById(id);
const {SFX,best,shuffle}=Hub;
const root=$('g-dizi');
root.innerHTML=`<div id="ds-intro"></div>
<div id="ds-play" class="hide">
  <div class="hud"><div><b id="ds-n">1/10</b>soru</div><div><b id="ds-s">0</b>doğru</div><div><b id="ds-p">0</b>puan</div></div>
  <div class="timer"><i id="ds-bar"></i></div>
  <div id="ds-seq"></div>
  <div id="ds-opts"></div>
  <p class="msg" id="ds-msg" aria-live="polite"></p>
</div>`;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
// her kural: [zorluk, üretici] — üretici 6 terim ve kuralın açıklamasını döndürür
const RULES=[
  [0,()=>{const a=R(1,15),d=R(2,6);return [[0,1,2,3,4,5].map(i=>a+i*d),`Her sayı ${d} artıyor.`]}],
  [0,()=>{const d=R(2,5),a=R(5*d+5,60);return [[0,1,2,3,4,5].map(i=>a-i*d),`Her sayı ${d} azalıyor.`]}],
  [1,()=>{const a=R(1,4);return [[0,1,2,3,4,5].map(i=>a*2**i),'Her sayı 2 ile çarpılıyor.']}],
  [1,()=>{const a=R(2,12),d=R(6,15);return [[0,1,2,3,4,5].map(i=>a+i*d),`Her sayı ${d} artıyor.`]}],
  [2,()=>{const a=R(1,10);const o=[a];for(let i=1;i<6;i++)o.push(o[i-1]+i);return [o,'Artış her adımda bir fazla: +1, +2, +3…']}],
  [2,()=>{const a=R(1,3);return [[0,1,2,3,4,5].map(i=>a*3**i),'Her sayı 3 ile çarpılıyor.']}],
  [2,()=>{const s=R(1,4);return [[0,1,2,3,4,5].map(i=>(s+i)**2),'Ardışık sayıların kareleri.']}],
  [3,()=>{const a=R(1,5),b=R(2,6);const o=[a,b];for(let i=2;i<6;i++)o.push(o[i-1]+o[i-2]);return [o,'Her sayı önceki iki sayının toplamı.']}],
  [3,()=>{const a=R(2,6),x=R(2,4),y=R(1,6);const o=[a];for(let i=1;i<6;i++)o.push(i%2?o[i-1]*x:o[i-1]+y);return [o,`Sırayla ×${x} ve +${y}.`]}],
  [3,()=>{const a=R(1,9),b=R(20,40),d=R(2,5),e=R(2,5);return [[a,b,a+d,b-e,a+2*d,b-2*e],`İki dizi iç içe: biri ${d} artıyor, diğeri ${e} azalıyor.`]}],
  [4,()=>{const a=R(2,5),d=R(1,3);const o=[a];for(let i=1;i<6;i++)o.push(o[i-1]*2+d);return [o,`Her sayı 2 ile çarpılıp ${d} ekleniyor.`]}],
  [4,()=>{const s=R(1,3);return [[0,1,2,3,4,5].map(i=>(s+i)**3),'Ardışık sayıların küpleri.']}]
];
let lvl='yetiskin',Z=null,timer=null;
function intro(){
  Hub.intro($('ds-intro'),{id:'dizi',title:'Sayı Dizisi',text:'Sayılar bir kurala göre dizilmiş. Kuralı bul ve soru işaretinin yerine gelecek sayıyı seç. 10 soru, hızlı cevap daha çok puan getirir.',best:Hub.getBest('ds-'+lvl)!=null?Hub.getBest('ds-'+lvl)+' puan':null,start});
  $('ds-intro').classList.remove('hide');$('ds-play').classList.add('hide');
}
function start(){
  Z={i:0,s:0,p:0,over:false,lock:false};
  $('ds-intro').classList.add('hide');$('ds-play').classList.remove('hide');
  ask();
}
function ask(){
  const kid=lvl==='cocuk',maxD=kid?Math.min(2,Math.floor(Z.i/3)):Math.min(4,Math.floor(Z.i/2));
  const pool=RULES.filter(r=>r[0]<=maxD&&(kid?r[0]<=2:r[0]>=Math.max(0,maxD-2)));
  const [seq,why]=pool[Math.floor(Math.random()*pool.length)][1]();
  const show=seq.slice(0,5),ans=seq[5];
  const opts=new Set([ans]);const spread=Math.max(2,Math.round(Math.abs(ans)*.15));
  while(opts.size<4){const v=ans+(Math.random()<.5?-1:1)*R(1,spread);if(v>=0)opts.add(v)}
  Z.ans=ans;Z.why=why;Z.opts=shuffle([...opts]);Z.lock=false;
  $('ds-n').textContent=`${Z.i+1}/10`;$('ds-s').textContent=Z.s;$('ds-p').textContent=Z.p;
  $('ds-seq').innerHTML=show.map(v=>`<span>${v}</span>`).join('')+'<span class="q">?</span>';
  $('ds-opts').innerHTML=Z.opts.map((v,i)=>`<button type="button" class="dso" data-i="${i}">${v}</button>`).join('');
  $('ds-msg').textContent='';$('ds-msg').className='msg';
  const T=kid?40:30;Z.T=T;Z.t0=Date.now();
  const bar=$('ds-bar');bar.style.transition='none';bar.style.width='100%';void bar.offsetWidth;bar.style.transition=`width ${T}s linear`;bar.style.width='0%';
  clearTimeout(timer);timer=setTimeout(()=>pick(-1),T*1000);
}
function pick(i){
  if(!Z||Z.lock||Z.over)return;Z.lock=true;clearTimeout(timer);$('ds-bar').style.transition='none';
  const els=$('ds-opts').children,ai=Z.opts.indexOf(Z.ans),ok=i===ai;
  els[ai].classList.add('hit');$('ds-seq').querySelector('.q').textContent=Z.ans;
  if(ok){const left=Math.max(0,Z.T-(Date.now()-Z.t0)/1000);Z.s++;Z.p+=5+Math.round(left/Z.T*5);SFX.ok();$('ds-msg').textContent='Doğru! '+Z.why;$('ds-msg').className='msg ok'}
  else{if(i>=0)els[i].classList.add('miss');SFX.bad();$('ds-msg').textContent=(i<0?'Süre doldu. ':'')+Z.why;$('ds-msg').className='msg bad'}
  $('ds-s').textContent=Z.s;$('ds-p').textContent=Z.p;
  setTimeout(()=>{if(!Z)return;Z.i++;if(Z.i>=10)end();else ask()},ok?1300:2400);
}
function end(){
  Z.over=true;clearTimeout(timer);
  const {better,old}=best('ds-'+lvl,Z.p,false);
  Hub.finish('dizi',{win:Z.s>=(lvl==='cocuk'?6:7),score:Z.s,xp:Z.s*4+Z.p/5,label:`${Z.s}/10 doğru`,flags:[],
    title:Z.s===10?'Kusursuz!':Z.s>=7?'Çok iyi!':'Bitti',sub:better&&old!=null?'Yeni rekor!':old!=null?`Rekorun: ${old} puan`:'Örüntüleri görmeye başladın!',
    stats:[[`${Z.s}/10`,'doğru'],[Z.p,'puan']],again:start});
}
$('ds-opts').addEventListener('click',e=>{const b=e.target.closest('.dso');if(b)pick(+b.dataset.i)});
Hub.register('dizi',{enter(level){const ch=lvl!==level;lvl=level;if(!Z||Z.over||ch){clearTimeout(timer);Z=null;intro()}},leave(){clearTimeout(timer);Z=null}});
}
