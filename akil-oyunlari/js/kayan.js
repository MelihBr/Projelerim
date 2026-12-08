// Kayan Blok: blokları kaydırıp kırmızı bloğu sağdaki çıkışa ulaştır
{
const $=id=>document.getElementById(id);
const {store,SFX}=Hub;
const N=6,EXIT_ROW=2;
// bölümler kayan-bolumler.js içinde: [dizilim (36 harf), en az hamle]
const LIST=window.KAYAN_BOLUMLER||{cocuk:[],yetiskin:[]};
let lvl='yetiskin',K=null,sel=null;
const prog=()=>store.get('kb-'+lvl,{stars:{}});
const starsFor=(mv,opt)=>mv<=opt?3:mv<=Math.ceil(opt*1.5)+1?2:1;
function parse(str){
  const bl={};
  [...str].forEach((ch,i)=>{if(ch==='.')return;const r=Math.floor(i/N),c=i%N;(bl[ch]=bl[ch]||[]).push([r,c])});
  return Object.entries(bl).sort((a,b)=>a[0]==='A'?-1:b[0]==='A'?1:a[0].localeCompare(b[0])).map(([id,cells])=>{
    const h=cells.every(x=>x[0]===cells[0][0]);return {id,r:cells[0][0],c:cells[0][1],len:cells.length,h}});
}
function menu(){
  K=null;sel=null;
  const p=prog(),L=LIST[lvl],next=L.findIndex((_,i)=>!p.stars[i]);
  const tot=Object.values(p.stars).reduce((a,b)=>a+b,0);
  $('kb-menu').classList.remove('hide');$('kb-play').classList.add('hide');
  $('kb-sum').textContent=`${Object.keys(p.stars).length}/${L.length} bölüm · ${tot} yıldız`;
  $('kb-levels').innerHTML=L.map((l,i)=>{const s=p.stars[i]||0,open=i<=Math.max(next,0)||s||i<=Object.keys(p.stars).length;
    return `<button type="button" class="kbl${s?' done':''}${i===next?' next':''}" data-i="${i}"${open?'':' disabled'} aria-label="Bölüm ${i+1}${s?`, ${s} yıldız`:''}"><b>${i+1}</b><span>${'★'.repeat(s)}${'☆'.repeat(s?3-s:0)}</span></button>`}).join('');
  const nb=$('kb-levels').querySelector('.next');nb&&nb.scrollIntoView&&nb.scrollIntoView({block:'nearest'});
}
function play(i){
  const L=LIST[lvl][i];if(!L)return menu();
  K={i,opt:L[1],blocks:parse(L[0]),moves:0,hist:[],won:false};sel=null;
  $('kb-menu').classList.add('hide');$('kb-play').classList.remove('hide');
  $('kb-lv').textContent=i+1;$('kb-opt').textContent=L[1];
  const b=$('kb-board');
  b.innerHTML='<div class="kbexit" aria-hidden="true"></div>'+K.blocks.map((x,j)=>`<div class="kbb${j===0?' key':''}${x.h?' h':' v'}" data-j="${j}" role="button" tabindex="0" aria-label="${j===0?'Kırmızı blok':(x.h?'Yatay':'Dikey')+' blok'}"></div>`).join('');
  place();SFX.click();
}
function place(){
  for(const el of $('kb-board').querySelectorAll('.kbb')){const x=K.blocks[+el.dataset.j];
    el.style.setProperty('--r',x.r);el.style.setProperty('--c',x.c);el.style.setProperty('--l',x.len);el.classList.toggle('sel',sel===+el.dataset.j)}
  $('kb-mv').textContent=K.moves;
}
function occ(skip){const g=Array.from({length:N},()=>Array(N).fill(false));K.blocks.forEach((x,j)=>{if(j===skip)return;for(let k=0;k<x.len;k++)g[x.h?x.r:x.r+k][x.h?x.c+k:x.c]=true});return g}
function range(j){
  const x=K.blocks[j],g=occ(j);let lo=x.h?x.c:x.r,hi=lo;
  const free=p=>x.h?!g[x.r][p]:!g[p][x.c];
  while(lo-1>=0&&free(lo-1))lo--;
  while(hi+x.len<N&&free(hi+x.len))hi++;
  return [lo,hi];
}
function moveTo(j,pos){
  const x=K.blocks[j],from=x.h?x.c:x.r;if(pos===from)return;
  K.hist.push([j,from]);if(x.h)x.c=pos;else x.r=pos;K.moves++;SFX.flip();place();
  if(j===0&&x.c===N-2)win();
}
function win(){
  K.won=true;const el=$('kb-board').querySelector('.key');el.classList.add('out');
  const p=prog(),s=starsFor(K.moves,K.opt),old=p.stars[K.i]||0;p.stars[K.i]=Math.max(old,s);store.set('kb-'+lvl,p);
  const done=Object.keys(p.stars).length,i=K.i;
  setTimeout(()=>Hub.finish('kayan',{win:true,score:i+1,xp:8+Math.min(K.opt,30)+s*4,label:`${i+1}. bölüm`,flags:done>=20?['kb20']:[],
    title:`${i+1}. bölüm geçildi!`,sub:`${'★'.repeat(s)}${'☆'.repeat(3-s)}  ${K.moves<=K.opt?'En kısa yoldan çözdün!':`En az ${K.opt} hamlede çözülebilir.`}`,
    stats:[[K.moves,'hamle'],[K.opt,'en az'],[s,'yıldız']],again:()=>play(i+1<LIST[lvl].length?i+1:i),againLabel:i+1<LIST[lvl].length?'Sonraki bölüm':'Tekrar oyna'}),550);
}
// sürükleme
let drag=null;
$('kb-board').addEventListener('pointerdown',e=>{
  const el=e.target.closest('.kbb');if(!el||!K||K.won)return;
  const j=+el.dataset.j,x=K.blocks[j],cs=$('kb-board').clientWidth/N;
  sel=j;place();el.setPointerCapture(e.pointerId);
  drag={j,el,cs,start:x.h?e.clientX:e.clientY,from:x.h?x.c:x.r,rg:range(j)};Hub.audio();
});
$('kb-board').addEventListener('pointermove',e=>{
  if(!drag)return;const x=K.blocks[drag.j];
  let d=((x.h?e.clientX:e.clientY)-drag.start)/drag.cs;
  d=Math.max(drag.rg[0]-drag.from,Math.min(drag.rg[1]-drag.from,d));
  drag.el.style.setProperty(x.h?'--c':'--r',drag.from+d);drag.el.classList.add('drag');
});
const drop=()=>{
  if(!drag)return;const x=K.blocks[drag.j],el=drag.el;el.classList.remove('drag');
  const v=parseFloat(el.style.getPropertyValue(x.h?'--c':'--r'));const pos=Math.round(v);
  const j=drag.j;drag=null;
  if(pos!==(x.h?x.c:x.r))moveTo(j,pos);else place();
};
$('kb-board').addEventListener('pointerup',drop);$('kb-board').addEventListener('pointercancel',drop);
// klavye: blok seç, ok tuşlarıyla kaydır
$('kb-board').addEventListener('focusin',e=>{const el=e.target.closest('.kbb');if(el&&K){sel=+el.dataset.j;place()}});
document.addEventListener('keydown',e=>{
  if(!Hub.active('kayan')||!K||K.won||sel==null)return;
  const x=K.blocks[sel],d={ArrowLeft:[-1,1],ArrowRight:[1,1],ArrowUp:[-1,0],ArrowDown:[1,0]}[e.key];
  if(!d||(d[1]===1)!==x.h)return;e.preventDefault();
  const [lo,hi]=range(sel),pos=(x.h?x.c:x.r)+d[0];if(pos>=lo&&pos<=hi)moveTo(sel,pos);
});
$('kb-undo').addEventListener('click',()=>{if(!K||K.won||!K.hist.length)return;const [j,f]=K.hist.pop(),x=K.blocks[j];if(x.h)x.c=f;else x.r=f;K.moves=Math.max(0,K.moves-1);SFX.click();place()});
$('kb-reset').addEventListener('click',()=>{if(K)play(K.i)});
$('kb-list').addEventListener('click',()=>{SFX.click();menu()});
$('kb-levels').addEventListener('click',e=>{const b=e.target.closest('button');if(b&&!b.disabled)play(+b.dataset.i)});
$('kb-cont').addEventListener('click',()=>{const p=prog(),L=LIST[lvl];const n=L.findIndex((_,i)=>!p.stars[i]);play(n<0?0:n)});
Hub.register('kayan',{enter(level){const ch=lvl!==level;lvl=level;if(!K||ch||K.won)menu()},leave(){drag=null}});
}
