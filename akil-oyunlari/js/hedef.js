// Hedef Sayı: verilen sayılarla dört işlem yaparak hedefe ulaş
{
const $=id=>document.getElementById(id);
const {SFX,esc,best}=Hub;
const LV={
  cocuk:{small:4,large:0,min:10,max:50,steps:[2,3],time:120,ops:'+-*'},
  yetiskin:{small:4,large:2,min:101,max:999,steps:[3,5],time:90,ops:'+-*/'}
};
const SYM={'+':'+','-':'−','*':'×','/':'÷'};
let H=null,timer=null,lvl='yetiskin';
const rnd=n=>Math.floor(Math.random()*n);
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=rnd(i+1);[a[i],a[j]]=[a[j],a[i]]}return a};
const calc=(a,o,b)=>o==='+'?a+b:o==='-'?(a>b?a-b:null):o==='*'?a*b:(b>1&&a%b===0?a/b:null);

function gen(L){
  for(let t=0;t<2000;t++){
    const nums=[...Array(L.small)].map(()=>1+rnd(10)).concat(shuffle([25,50,75,100]).slice(0,L.large));
    const idx=shuffle([...nums.keys()]),k=L.steps[0]+rnd(L.steps[1]-L.steps[0]+1);
    let v=nums[idx[0]],ex=String(v),ok=true;
    for(let s=1;s<k&&s<idx.length;s++){
      const n=nums[idx[s]],cand=[...L.ops].filter(o=>{const r=calc(v,o,n);return r!=null&&r!==v&&r<=L.max*3&&!(o==='*'&&(n===1||v===1))});
      if(!cand.length){ok=false;break}
      const o=cand[rnd(cand.length)];v=calc(v,o,n);ex=`(${ex} ${SYM[o]} ${n})`;
    }
    if(ok&&v>=L.min&&v<=L.max&&!nums.includes(v))return {nums,target:v,sol:ex.replace(/^\((.*)\)$/,'$1')};
  }
}
function intro(){
  $('hd-intro').innerHTML=`${Hub.esc('')}<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="24" fill="#8a5a9e"/><circle cx="50" cy="50" r="32" fill="#fff"/><circle cx="50" cy="50" r="22" fill="#e9dcf2"/><circle cx="50" cy="50" r="12" fill="#ffc93c"/></svg>
  <h2>Hedef Sayı</h2><p>${lvl==='cocuk'?'4 sayıyı toplayıp çıkararak ve çarparak hedefe ulaş. 2 dakikan var.':'6 sayıyı dört işlemle birleştirip hedefe ulaş. 90 saniyen var. Her sayıyı bir kez kullanabilirsin.'}</p>
  <p class="note">${Hub.getBest('hd-'+lvl)!=null?`En iyi puanın: ${Hub.getBest('hd-'+lvl)}`:''}</p><button type="button" class="alt" id="hd-go">Başla</button>`;
  $('hd-go').addEventListener('click',start);
  $('hd-intro').classList.remove('hide');$('hd-play').classList.add('hide');
}
function start(){
  const L=LV[lvl],g=gen(L);
  H={L,...g,tiles:g.nums.map((v,i)=>({v,id:i})),sel:null,op:null,hist:[],left:L.time,over:false,nid:g.nums.length};
  $('hd-intro').classList.add('hide');$('hd-play').classList.remove('hide');
  $('hd-t').textContent=H.target;$('hd-log').textContent='';
  for(const b of $('hd-ops').children)b.classList.toggle('hide',!L.ops.includes(b.dataset.o));
  clearInterval(timer);timer=setInterval(tick,1000);bar();draw();SFX.click();
}
function tick(){if(!H||H.over||!Hub.active('hedef'))return;H.left--;bar();if(H.left<=10&&H.left>0)Hub.tone(1100,0,.04,'square',.05);if(H.left<=0)end()}
function bar(){$('hd-bar').style.width=(H.left/H.L.time*100)+'%'}
function draw(){
  $('hd-nums').innerHTML=H.tiles.map((t,i)=>`<button type="button" class="nt${H.sel===i?' on':''}${t.fresh?' new':''}" data-i="${i}">${t.v}</button>`).join('');
  for(const b of $('hd-ops').children)b.classList.toggle('on',b.dataset.o===H.op);
  $('hd-undo').disabled=!H.hist.length;
}
const closest=()=>H.tiles.reduce((b,t)=>Math.abs(t.v-H.target)<Math.abs(b-H.target)?t.v:b,H.tiles[0].v);
function pick(i){
  if(H.over)return;
  if(H.sel==null||H.op==null){H.sel=H.sel===i?null:i;SFX.click();draw();return}
  if(i===H.sel){H.sel=null;H.op=null;draw();return}
  const a=H.tiles[H.sel],b=H.tiles[i],r=calc(a.v,H.op,b.v);
  if(r==null){SFX.bad();$('hd-log').textContent=H.op==='/'?'Bu bölme tam çıkmıyor.':'Sonuç sıfırın altına inemez.';const e=$('hd-nums').children[i];e.classList.remove('shake');void e.offsetWidth;e.classList.add('shake');return}
  H.hist.push(H.tiles.map(t=>({...t,fresh:false})));
  $('hd-log').textContent=`${a.v} ${SYM[H.op]} ${b.v} = ${r}`;
  const nt={v:r,id:H.nid++,fresh:true};
  H.tiles=H.tiles.filter((_,k)=>k!==H.sel&&k!==i).map(t=>({...t,fresh:false}));H.tiles.push(nt);
  H.sel=H.tiles.length-1;H.op=null;SFX.ok();draw();
  if(r===H.target)setTimeout(end,450);
}
function end(){
  if(H.over)return;H.over=true;clearInterval(timer);
  const c=closest(),d=Math.abs(c-H.target),pts=d===0?10:d<=5?7:d<=10?5:d<=25?2:0;
  const {better,old}=best('hd-'+lvl,pts,false);
  Hub.finish('hedef',{win:d===0,score:pts,xp:pts*4+(d===0?Math.round(H.left/5):0),label:d===0?'Tam isabet':`${d} uzak`,flags:d===0?['hd-win']:[],
    title:d===0?'Tam isabet!':d<=10?'Çok yaklaştın!':'Süre doldu',sub:`Hedef ${H.target}, sen ${c} buldun. Bir çözüm: ${H.sol} = ${H.target}`,
    stats:[[pts,'puan'],[d,'fark']],again:start});
}
$('hd-nums').addEventListener('click',e=>{const b=e.target.closest('.nt');if(b)pick(+b.dataset.i)});
$('hd-ops').addEventListener('click',e=>{const b=e.target.closest('.op');if(!b||H.over)return;if(H.sel==null){$('hd-log').textContent='Önce bir sayı seç.';return}H.op=H.op===b.dataset.o?null:b.dataset.o;SFX.click();draw()});
$('hd-undo').addEventListener('click',()=>{if(!H.hist.length||H.over)return;H.tiles=H.hist.pop();H.sel=null;H.op=null;$('hd-log').textContent='';draw()});
$('hd-done').addEventListener('click',()=>{if(H&&!H.over)end()});
Hub.register('hedef',{enter(level){lvl=level;if(!H||H.over||H.L!==LV[lvl])intro()},leave(){clearInterval(timer);if(H&&!H.over)H.over=true;H=null}});
}
