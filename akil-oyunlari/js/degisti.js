// Ne Değişti?: şekilleri ezberle; kapanıp açılınca değişen kareye dokun
{
const $=id=>document.getElementById(id);
const {SFX,best,shuffle}=Hub;
const root=$('g-degisti');
root.innerHTML=`<div id="nd-intro"></div>
<div id="nd-play" class="hide">
  <div class="hud"><div><b id="nd-r">0</b>tur</div><div><b id="nd-life">3</b>hak</div><div><b id="nd-best">0</b>rekor</div></div>
  <div class="rule" id="nd-state">Ezberle!</div>
  <div class="timer"><i id="nd-bar"></i></div>
  <div id="nd-grid"></div>
  <div class="row"><button type="button" class="alt" id="nd-ready">Hazırım</button></div>
</div>`;
const SH={daire:'<circle cx="50" cy="50" r="30"/>',kare:'<rect x="22" y="22" width="56" height="56" rx="8"/>',üçgen:'<path d="M50 16L84 80H16Z"/>',
  yıldız:'<path d="M50 14l10 22 24 3-18 16 5 24-21-12-21 12 5-24-18-16 24-3z"/>',kalp:'<path d="M50 82C14 58 18 24 38 24c8 0 12 6 12 10 0-4 4-10 12-10 20 0 24 34-12 58Z"/>',elmas:'<path d="M50 14L82 50 50 86 18 50Z"/>'};
const SN=Object.keys(SH);
const COL=[['kırmızı','#e03131'],['mavi','#1c7ed6'],['yeşil','#2f9e44'],['sarı','#f2b800'],['mor','#8e44ad']];
let lvl='yetiskin',D=null,timer=null;
const rnd=n=>Math.floor(Math.random()*n);
function intro(){
  Hub.intro($('nd-intro'),{id:'degisti',title:'Ne Değişti?',text:'Karelerdeki şekillere iyi bak ve ezberle. Kısa bir süre sonra kapanacaklar. Tekrar açıldıklarında bir şey değişmiş olacak: bir şeklin rengi ya da biçimi değişmiş, yeni bir şekil gelmiş ya da biri kaybolmuş olabilir. Değişen kareye dokun!',best:Hub.getBest('nd-'+lvl)!=null?Hub.getBest('nd-'+lvl)+' tur':null,start});
  $('nd-intro').classList.remove('hide');$('nd-play').classList.add('hide');
}
function start(){
  const kid=lvl==='cocuk';
  D={g:kid?3:4,round:0,life:3,over:false,items:null,change:-1,phase:'show'};
  $('nd-intro').classList.add('hide');$('nd-play').classList.remove('hide');
  $('nd-best').textContent=Hub.getBest('nd-'+lvl)||0;
  next();
}
function count(){const kid=lvl==='cocuk',cells=D.g*D.g;return Math.min(cells-2,(kid?3:4)+Math.floor(D.round/2))}
function rndItem(){return {s:SN[rnd(lvl==='cocuk'?4:SN.length)],c:rnd(lvl==='cocuk'?4:COL.length)}}
function next(){
  const cells=D.g*D.g,k=count();
  if(D.round>=6&&D.g<5&&lvl!=='cocuk'&&D.round%6===0)D.g++;
  const n=D.g*D.g;
  D.items=Array(n).fill(null);
  for(const i of shuffle([...Array(n).keys()]).slice(0,k))D.items[i]=rndItem();
  D.phase='show';render(D.items,false);
  $('nd-r').textContent=D.round;$('nd-life').textContent=D.life;
  state('Ezberle!',false);$('nd-ready').classList.remove('hide');
  const ms=Math.max(1800,(lvl==='cocuk'?5200:4200)-D.round*120);
  bar(ms);clearTimeout(timer);timer=setTimeout(hide,ms);
}
function bar(ms){const b=$('nd-bar');b.style.transition='none';b.style.width='100%';void b.offsetWidth;b.style.transition=`width ${ms}ms linear`;b.style.width='0%'}
function hide(){
  if(!D||D.phase!=='show')return;clearTimeout(timer);
  D.phase='blank';$('nd-ready').classList.add('hide');state('…',false);
  for(const el of $('nd-grid').children)el.classList.add('cover');
  SFX.flip();
  // değişiklik: renk, şekil, ekleme ya da çıkarma
  const full=D.items.map((v,i)=>v?i:-1).filter(i=>i>=0),empty=D.items.map((v,i)=>v?-1:i).filter(i=>i>=0);
  const kinds=['renk','şekil','renk','şekil'];if(empty.length)kinds.push('ekle');if(full.length>2)kinds.push('çıkar');
  const kind=kinds[rnd(kinds.length)],after=D.items.map(x=>x&&{...x});let at;
  if(kind==='ekle'){at=empty[rnd(empty.length)];after[at]=rndItem()}
  else if(kind==='çıkar'){at=full[rnd(full.length)];after[at]=null}
  else{at=full[rnd(full.length)];const it=after[at];
    if(kind==='renk'){let c;do c=rnd(lvl==='cocuk'?4:COL.length);while(c===it.c);it.c=c}
    else{let s;do s=SN[rnd(lvl==='cocuk'?4:SN.length)];while(s===it.s);it.s=s}}
  D.change=at;D.after=after;
  setTimeout(()=>{if(!D||D.phase!=='blank')return;D.phase='guess';render(after,true);state('Ne değişti? Değişen kareye dokun.',true)},700);
}
function render(items,guess){
  const g=$('nd-grid');g.style.setProperty('--n',D.g);
  g.innerHTML=items.map((it,i)=>`<button type="button" class="ndc" data-i="${i}" aria-label="${it?COL[it.c][0]+' '+it.s:'boş kare'}"${guess?'':' tabindex="-1"'}>${it?`<svg viewBox="0 0 100 100" fill="${COL[it.c][1]}">${SH[it.s]}</svg>`:''}</button>`).join('');
}
function state(t,on){const el=$('nd-state');el.textContent=t;el.className='rule'+(on?' mean':'')}
function pick(i){
  if(!D||D.phase!=='guess')return;
  D.phase='done';const els=$('nd-grid').children;
  els[D.change].classList.add('hit');
  if(i===D.change){D.round++;SFX.ok();state('Doğru!',false);setTimeout(()=>{if(D&&!D.over)next()},900)}
  else{D.life--;SFX.bad();els[i].classList.add('miss');state('Bu değil! Değişen kare yeşil.',false);$('nd-life').textContent=D.life;
    setTimeout(()=>{if(!D||D.over)return;if(D.life<=0)end();else next()},1400)}
}
function end(){
  D.over=true;clearTimeout(timer);
  const {better,old}=best('nd-'+lvl,D.round,false);
  Hub.finish('degisti',{win:D.round>=(lvl==='cocuk'?4:6),score:D.round,xp:D.round*4+5,label:`${D.round} tur`,flags:[],
    title:better&&old!=null&&D.round?'Yeni rekor!':'Oyun bitti',sub:old!=null&&!better?`Rekorun: ${old} tur`:'Görsel hafızan çalıştı!',
    stats:[[D.round,'tur'],[Math.max(D.round,old||0),'rekor']],again:start});
}
$('nd-grid').addEventListener('click',e=>{const b=e.target.closest('.ndc');if(b)pick(+b.dataset.i)});
$('nd-ready').addEventListener('click',()=>{SFX.click();hide()});
Hub.register('degisti',{enter(level){const ch=lvl!==level;lvl=level;if(!D||D.over||ch){clearTimeout(timer);D=null;intro()}},leave(){clearTimeout(timer);D=null}});
}
