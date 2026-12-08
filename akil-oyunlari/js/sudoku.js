// Sudoku: her seferinde yeni bulmaca üretir, tek çözümlü olduğunu kontrol eder
{
const $=id=>document.getElementById(id);
const {store,SFX,best}=Hub;
const LEVELS={
  cocuk:[{k:'4',n:4,br:2,bc:2,holes:8,name:'4×4 · Çok kolay'},{k:'6',n:6,br:2,bc:3,holes:18,name:'6×6 · Kolay'}],
  yetiskin:[{k:'9k',n:9,br:3,bc:3,holes:38,name:'9×9 · Kolay'},{k:'9o',n:9,br:3,bc:3,holes:46,name:'9×9 · Orta'},{k:'9z',n:9,br:3,bc:3,holes:53,name:'9×9 · Zor'}]
};
let S=null,timer=null,lvl='yetiskin',choice=store.get('sd-choice',{});

const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
function peers(n,br,bc){
  const P=[];
  for(let i=0;i<n*n;i++){
    const r=Math.floor(i/n),c=i%n,set=new Set();
    for(let k=0;k<n;k++){set.add(r*n+k);set.add(k*n+c)}
    const r0=r-r%br,c0=c-c%bc;
    for(let a=0;a<br;a++)for(let b=0;b<bc;b++)set.add((r0+a)*n+c0+b);
    set.delete(i);P.push([...set]);
  }
  return P;
}
// geri izlemeli çözücü: limit kadar çözüm sayar (benzersizlik için 2)
function solve(g,n,P,limit,randomize){
  let count=0,first=null;
  const rec=()=>{
    let bi=-1,bc=null;
    for(let i=0;i<g.length;i++)if(!g[i]){
      const used=new Set(P[i].map(j=>g[j]));const c=[];for(let v=1;v<=n;v++)if(!used.has(v))c.push(v);
      if(!c.length)return false;
      if(!bc||c.length<bc.length){bi=i;bc=c;if(c.length===1)break}
    }
    if(bi<0){count++;if(!first)first=g.slice();return count>=limit}
    if(randomize)shuffle(bc);
    for(const v of bc){g[bi]=v;if(rec()){g[bi]=0;return true}g[bi]=0}
    return false;
  };
  rec();return {count,first};
}
function make(L){
  const {n,br,bc}=L,P=peers(n,br,bc);
  const sol=solve(new Array(n*n).fill(0),n,P,1,true).first;
  const g=sol.slice();let removed=0;
  for(const i of shuffle([...Array(n*n).keys()])){
    if(removed>=L.holes)break;
    const keep=g[i];g[i]=0;
    if(solve(g.slice(),n,P,2,false).count!==1)g[i]=keep;else removed++;
  }
  return {sol,g,P};
}

function start(){
  const L=LEVELS[lvl].find(x=>x.k===choice[lvl])||LEVELS[lvl][0];
  const {sol,g,P}=make(L);
  S={L,n:L.n,sol,P,v:g.slice(),given:g.map(x=>x>0),notes:g.map(()=>new Set()),sel:g.findIndex(x=>!x),hist:[],mist:0,sec:0,done:false,note:false,hints:0};
  clearInterval(timer);timer=setInterval(()=>{if(S&&!S.done&&Hub.active('sudoku')){S.sec++;$('sd-time').textContent=fmt(S.sec)}},1000);
  $('sd-time').textContent='0:00';$('sd-msg').textContent='';$('sd-msg').className='msg';
  $('sd-note').setAttribute('aria-pressed',false);
  drawPad();draw();
}
const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;
function drawLevels(){
  $('sd-lv').innerHTML=LEVELS[lvl].map(L=>`<button type="button" class="seg" data-k="${L.k}" aria-pressed="${(choice[lvl]||LEVELS[lvl][0].k)===L.k}">${L.name}</button>`).join('');
}
function drawPad(){
  const n=S.n;
  $('sd-pad').style.setProperty('--m',n);
  $('sd-pad').innerHTML=Array.from({length:n},(_,i)=>`<button type="button" class="num" data-v="${i+1}">${i+1}<small></small></button>`).join('');
}
function draw(){
  const {n,L}=S,grid=$('sd-grid');
  grid.style.setProperty('--n',n);
  const sv=S.sel>=0?S.v[S.sel]:0,sr=Math.floor(S.sel/n),sc=S.sel%n,sb=Math.floor(sr/L.br)*100+Math.floor(sc/L.bc);
  let h='';
  for(let i=0;i<n*n;i++){
    const r=Math.floor(i/n),c=i%n,b=Math.floor(r/L.br)*100+Math.floor(c/L.bc),v=S.v[i];
    const cls=['cell'];
    if(S.given[i])cls.push('giv');
    if(v&&v!==S.sol[i])cls.push('err');
    if(i===S.sel)cls.push('sel');else if(S.sel>=0&&(r===sr||c===sc||b===sb))cls.push('rel');
    if(v&&v===sv&&i!==S.sel)cls.push('same');
    if((c+1)%L.bc===0&&c<n-1)cls.push('br');
    if((r+1)%L.br===0&&r<n-1)cls.push('bb');
    let inner='';
    if(v)inner=v;
    else if(S.notes[i].size)inner=`<span class="notes" style="--bc:${L.bc}">${Array.from({length:n},(_,k)=>`<i>${S.notes[i].has(k+1)?k+1:''}</i>`).join('')}</span>`;
    h+=`<button type="button" class="${cls.join(' ')}" data-i="${i}" aria-label="Satır ${r+1}, sütun ${c+1}${v?', '+v:', boş'}">${inner}</button>`;
  }
  grid.innerHTML=h;
  // her rakamdan kaç tane kaldı
  for(const b of $('sd-pad').children){const d=+b.dataset.v;const left=n-S.v.filter((x,i)=>x===d&&x===S.sol[i]).length;b.querySelector('small').textContent=left||'';b.disabled=!left}
  $('sd-mist').textContent=S.mist;
}
function put(v){
  if(!S||S.done||S.sel<0||S.given[S.sel])return;
  const i=S.sel;
  if(S.note&&v){
    S.hist.push([i,S.v[i],new Set(S.notes[i])]);
    S.notes[i].has(v)?S.notes[i].delete(v):S.notes[i].add(v);SFX.click();draw();return;
  }
  if(S.v[i]===v)return;
  S.hist.push([i,S.v[i],new Set(S.notes[i])]);
  S.v[i]=v;S.notes[i].clear();
  if(v){
    if(v!==S.sol[i]){S.mist++;SFX.bad()}
    else{for(const j of S.P[i])S.notes[j].delete(v);SFX.click()}
  }
  draw();check();
}
function check(){
  if(S.v.every((x,i)=>x===S.sol[i])){
    S.done=true;
    const key='sd-'+S.L.k,{better,old}=best(key,S.sec,true);
    $('sd-msg').className='msg ok';$('sd-msg').textContent='Çözüldü!';
    const xp={'4':15,'6':25,'9k':35,'9o':50,'9z':70}[S.L.k]-S.hints*3;
    const flags=[];if(S.L.k==='9z')flags.push('sd-zor');if(!S.mist&&!S.hints&&S.n===9)flags.push('sd-temiz');
    Hub.finish('sudoku',{win:true,xp,label:fmt(S.sec),flags,title:'Bulmaca çözüldü!',
      sub:better&&old!=null?'Yeni rekor!':old!=null?`En iyi süren: ${fmt(old)}`:S.L.name,
      stats:[[fmt(S.sec),'süre'],[S.mist,'hata'],[S.hints,'ipucu']],again:start});
  }
}
$('sd-grid').addEventListener('click',e=>{const c=e.target.closest('.cell');if(c){S.sel=+c.dataset.i;draw()}});
$('sd-pad').addEventListener('click',e=>{const b=e.target.closest('.num');if(b)put(+b.dataset.v)});
$('sd-erase').addEventListener('click',()=>put(0));
$('sd-note').addEventListener('click',()=>{S.note=!S.note;$('sd-note').setAttribute('aria-pressed',S.note)});
$('sd-undo').addEventListener('click',()=>{const h=S&&S.hist.pop();if(!h||S.done)return;S.v[h[0]]=h[1];S.notes[h[0]]=h[2];S.sel=h[0];draw()});
$('sd-hint').addEventListener('click',()=>{
  if(!S||S.done)return;
  let i=S.sel>=0&&!S.given[S.sel]&&S.v[S.sel]!==S.sol[S.sel]?S.sel:S.v.findIndex((x,k)=>x!==S.sol[k]);
  if(i<0)return;S.sel=i;S.hints++;
  $('sd-msg').className='msg';$('sd-msg').textContent=`İpucu: ${Math.floor(i/S.n)+1}. satır, ${i%S.n+1}. sütun ${S.sol[i]}.`;
  const note=S.note;S.note=false;put(S.sol[i]);S.note=note;
});
$('sd-new').addEventListener('click',start);
$('sd-lv').addEventListener('click',e=>{const b=e.target.closest('.seg');if(!b)return;choice[lvl]=b.dataset.k;store.set('sd-choice',choice);drawLevels();start()});
document.addEventListener('keydown',e=>{
  if(!S||!Hub.active('sudoku')||e.target.matches('input,textarea,select'))return;
  const n=S.n;
  if(/^[1-9]$/.test(e.key)&&+e.key<=n){put(+e.key);e.preventDefault()}
  else if(['Backspace','Delete','0'].includes(e.key)){put(0);e.preventDefault()}
  else if(e.key==='n'||e.key==='N'){$('sd-note').click()}
  else{
    const mv={ArrowUp:-n,ArrowDown:n,ArrowLeft:-1,ArrowRight:1}[e.key];
    if(mv!=null){e.preventDefault();const r=S.sel<0?0:S.sel;let j=r+mv;
      if(e.key==='ArrowLeft'&&r%n===0)j=r+n-1;if(e.key==='ArrowRight'&&r%n===n-1)j=r-n+1;
      S.sel=(j+n*n)%(n*n);draw()}
  }
});
Hub.register('sudoku',{
  enter(level){lvl=level;drawLevels();if(!S||S.done||!LEVELS[lvl].some(L=>L===S.L))start()},
  leave(){}
});
}
