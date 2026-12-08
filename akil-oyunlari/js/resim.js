// Resimli Bulmaca: satır ve sütun ipuçlarına göre kareleri boya, gizli resmi ortaya çıkar
{
const $=id=>document.getElementById(id);
const {store,SFX,esc}=Hub;
const root=$('g-resim');
root.innerHTML=`<div class="hud"><div><b id="rs-no">1</b>resim</div><div><b id="rs-t">0:00</b>süre</div><div><b id="rs-h">0</b>ipucu</div></div>
<div id="rs-wrap"><div id="rs-board"></div></div>
<div class="seg2" id="rs-tool" style="margin-top:12px"><button type="button" data-t="1" aria-pressed="true">Boya</button><button type="button" data-t="2" aria-pressed="false">Çarpı koy</button></div>
<p class="msg" id="rs-msg" aria-live="polite"></p>
<div class="row"><button class="ghost" id="rs-hint" type="button">İpucu</button><button class="ghost" id="rs-clear" type="button">Temizle</button><button class="ghost" id="rs-skip" type="button">Sonraki</button></div>
<p class="note">Satırın solundaki ve sütunun üstündeki sayılar, o çizgide art arda kaç kare boyalı olduğunu sırayla söyler. Boş olduğunu bildiğin karelere çarpı koyabilirsin. Parmağını sürükleyerek birden çok kareyi boyayabilirsin.</p>`;
let lvl='yetiskin',P=null,tool=1,timer=null;
const clue=s=>{const r=s.split('.').filter(Boolean).map(x=>x.length);return r.length?r:[0]};
const fmt=Hub.fmt;
function make(idx){
  const L=window.RESIMLER[lvl],prog=store.get('rs-'+lvl,0),i=idx!=null?idx:prog%L.length;
  const [name,str]=L[i],n=Math.round(Math.sqrt(str.length));
  const rows=[...Array(n)].map((_,r)=>str.slice(r*n,r*n+n)),cols=[...Array(n)].map((_,c)=>rows.map(r=>r[c]).join(''));
  P={i,name,n,sol:[...str].map(ch=>ch==='#'?1:0),cell:Array(n*n).fill(0),rc:rows.map(clue),cc:cols.map(clue),hints:0,sec:0,won:false,started:false,no:prog+1};
  clearInterval(timer);timer=setInterval(()=>{if(P&&P.started&&!P.won&&Hub.active('resim')){P.sec++;$('rs-t').textContent=fmt(P.sec)}},1000);
  draw();msg('');
}
function draw(){
  const n=P.n,b=$('rs-board');
  const mx=Math.max(...P.rc.map(c=>c.length)),my=Math.max(...P.cc.map(c=>c.length));
  b.style.setProperty('--n',n);b.style.setProperty('--cw',mx);b.className=n>5?'big':'';
  let h=`<div class="rsc corner" style="grid-row:1;grid-column:1"></div>`;
  P.cc.forEach((c,j)=>{h+=`<div class="rsc top" data-c="${j}" style="grid-row:1;grid-column:${j+2}">${c.map(v=>`<span>${v}</span>`).join('')}</div>`});
  P.rc.forEach((c,r)=>{h+=`<div class="rsc left" data-r="${r}" style="grid-row:${r+2};grid-column:1">${c.map(v=>`<span>${v}</span>`).join('')}</div>`;
    for(let j=0;j<n;j++)h+=`<div class="rq${j%5===4&&j<n-1?' br':''}${r%5===4&&r<n-1?' bb':''}" data-i="${r*n+j}" style="grid-row:${r+2};grid-column:${j+2}"></div>`});
  b.innerHTML=h;
  $('rs-no').textContent=P.no;$('rs-h').textContent=P.hints;$('rs-t').textContent=fmt(P.sec);
  for(const x of $('rs-tool').children)x.setAttribute('aria-pressed',+x.dataset.t===tool);
  paint();
}
function paint(){
  const n=P.n;
  for(const el of $('rs-board').querySelectorAll('.rq')){const v=P.cell[+el.dataset.i];el.className=el.className.replace(/ ?(f|x)\b/g,'')+(v===1?' f':v===2?' x':'')}
  // tamamlanan satır/sütun ipuçlarını soluklaştır
  for(let r=0;r<n;r++){const s=P.cell.slice(r*n,r*n+n).map(v=>v===1?'#':'.').join('');$('rs-board').querySelector(`[data-r="${r}"]`).classList.toggle('ok',clue(s).join()===P.rc[r].join())}
  for(let c=0;c<n;c++){let s='';for(let r=0;r<n;r++)s+=P.cell[r*n+c]===1?'#':'.';$('rs-board').querySelector(`[data-c="${c}"]`).classList.toggle('ok',clue(s).join()===P.cc[c].join())}
}
function msg(t,c){$('rs-msg').textContent=t;$('rs-msg').className='msg'+(c?' '+c:'')}
function check(){
  if(P.sol.every((v,i)=>(P.cell[i]===1)===!!v)){
    P.won=true;clearInterval(timer);
    const prog=store.get('rs-'+lvl,0);if(P.i===prog%window.RESIMLER[lvl].length)store.set('rs-'+lvl,prog+1);
    for(let i=0;i<P.cell.length;i++)if(P.cell[i]===2)P.cell[i]=0;paint();
    $('rs-board').classList.add('done');msg(`Resim: ${P.name}!`,'ok');SFX.ok();
    const xp=P.n*P.n/3+15-P.hints*3;
    setTimeout(()=>Hub.finish('resim',{win:true,score:P.n,xp,label:P.name,flags:['rs-win'],title:`${P.name}!`,sub:P.hints?`${P.hints} ipucu kullandın.`:'Hiç ipucu kullanmadan çözdün!',
      stats:[[fmt(P.sec),'süre'],[P.hints,'ipucu']],again:()=>make(),againLabel:'Sonraki resim'}),900);
  }
}
// boyama: dokun ya da sürükle; ilk karenin yeni durumu bütün sürükleme boyunca uygulanır
let drag=null;
function cellAt(e){const el=document.elementFromPoint(e.clientX,e.clientY);return el&&el.classList.contains('rq')?+el.dataset.i:-1}
function apply(i){if(i<0||P.cell[i]===drag.v)return;P.cell[i]=drag.v;SFX.click();Hub.buzz(5);paint()}
$('rs-board').addEventListener('pointerdown',e=>{
  if(!P||P.won)return;const i=cellAt(e);if(i<0)return;e.preventDefault();P.started=true;Hub.audio();
  drag={v:P.cell[i]===tool?0:tool};$('rs-board').setPointerCapture(e.pointerId);apply(i);
});
$('rs-board').addEventListener('pointermove',e=>{if(drag)apply(cellAt(e))});
const up=()=>{if(drag){drag=null;check()}};
$('rs-board').addEventListener('pointerup',up);$('rs-board').addEventListener('pointercancel',up);
$('rs-tool').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tool=+b.dataset.t;SFX.click();for(const x of $('rs-tool').children)x.setAttribute('aria-pressed',x===b)});
$('rs-hint').addEventListener('click',()=>{
  if(!P||P.won)return;
  const wrong=P.sol.map((v,i)=>i).filter(i=>(P.cell[i]===1)!==!!P.sol[i]&&!(P.cell[i]===2&&!P.sol[i])&&!(P.cell[i]===0&&!P.sol[i]));
  const i=wrong[Math.floor(Math.random()*wrong.length)];if(i==null)return;
  P.cell[i]=P.sol[i]?1:2;P.hints++;P.started=true;$('rs-h').textContent=P.hints;SFX.flip();paint();
  const el=$('rs-board').querySelector(`[data-i="${i}"]`);el.classList.add('pop');setTimeout(()=>el.classList.remove('pop'),500);check();
});
$('rs-clear').addEventListener('click',()=>{if(!P||P.won)return;P.cell.fill(0);paint();msg('')});
$('rs-skip').addEventListener('click',()=>{if(!P)return;const L=window.RESIMLER[lvl];make((P.i+1)%L.length)});
Hub.register('resim',{enter(level){const ch=lvl!==level;lvl=level;if(!P||ch||P.won)make()},leave(){drag=null}});
}
