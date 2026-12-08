// Çengel bulmaca: soru bankasından kesişen kelimelerle her seferinde yeni bulmaca kurar
{
const $=id=>document.getElementById(id);
const {store,SFX,esc,fmt}=Hub;
const up=s=>s.trim().toLocaleUpperCase('tr');
const POOL=(window.SORULAR||'').split('\n').map(l=>l.split('|').map(s=>s.trim())).filter(p=>p.length===4)
  .map(([k,L,q,a])=>({k,q,w:up(a.split('/')[0])})).filter(x=>/^[A-ZÇĞIİÖŞÜ]+$/.test(x.w)&&!/\.\.\./.test(x.q));
const LV={cocuk:{cats:'HDYG',min:3,max:6,count:7,dim:10},yetiskin:{cats:'HGCTBSEYD',min:3,max:9,count:12,dim:13}};
let C=null,kb=null,lvl='yetiskin',timer=null;
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};

function build(L){
  const words=shuffle(POOL.filter(x=>L.cats.includes(x.k)&&[...x.w].length>=L.min&&[...x.w].length<=L.max));
  const seen=new Set(),pool=words.filter(x=>!seen.has(x.w)&&seen.add(x.w));
  const g=new Map(),placed=[],K=(r,c)=>r+','+c;
  let minR=0,maxR=0,minC=0,maxC=0;
  const fits=(w,r,c,dr,dc)=>{
    const ch=[...w];let cross=0;
    if(g.has(K(r-dr,c-dc))||g.has(K(r+dr*ch.length,c+dc*ch.length)))return -1;
    for(let i=0;i<ch.length;i++){
      const rr=r+dr*i,cc=c+dc*i,x=g.get(K(rr,cc));
      if(x){if(x.ch!==ch[i]||x[dr?'d':'a'])return -1;cross++}
      else if(g.has(K(rr+dc,cc+dr))||g.has(K(rr-dc,cc-dr)))return -1;
    }
    const r2=r+dr*(ch.length-1),c2=c+dc*(ch.length-1);
    if(Math.max(maxR,r2)-Math.min(minR,r)+1>L.dim||Math.max(maxC,c2)-Math.min(minC,c)+1>L.dim)return -1;
    return cross;
  };
  const put=(x,r,c,dr,dc)=>{
    const ch=[...x.w];
    ch.forEach((t,i)=>{const k=K(r+dr*i,c+dc*i),o=g.get(k)||{ch:t};o[dr?'d':'a']=true;g.set(k,o)});
    placed.push({...x,r,c,dir:dr?'d':'a',len:ch.length});
    minR=Math.min(minR,r);minC=Math.min(minC,c);maxR=Math.max(maxR,r+dr*(ch.length-1));maxC=Math.max(maxC,c+dc*(ch.length-1));
  };
  const first=pool.find(x=>[...x.w].length>=5)||pool[0];put(first,0,0,0,1);
  for(const x of pool){
    if(placed.length>=L.count)break;if(x===first)continue;
    const ch=[...x.w];let bestP=null;
    for(const [k,cell] of g){
      const [r,c]=k.split(',').map(Number);
      ch.forEach((t,i)=>{
        if(t!==cell.ch)return;
        for(const [dr,dc] of [[0,1],[1,0]]){
          const sc=fits(x.w,r-dr*i,c-dc*i,dr,dc);
          if(sc>0&&(!bestP||sc>bestP.sc||Math.random()<.3&&sc===bestP.sc))bestP={r:r-dr*i,c:c-dc*i,dr,dc,sc};
        }
      });
    }
    if(bestP)put(x,bestP.r,bestP.c,bestP.dr,bestP.dc);
  }
  // koordinatları sıfırdan başlat, numaraları ver
  for(const p of placed){p.r-=minR;p.c-=minC}
  const H=maxR-minR+1,W=maxC-minC+1,cells=Array(H*W).fill(null);
  for(const p of placed)[...p.w].forEach((t,i)=>{const r=p.r+(p.dir==='d'?i:0),c=p.c+(p.dir==='a'?i:0);cells[r*W+c]={ch:t,v:'',n:0,a:-1,d:-1}});
  const starts=[...new Set(placed.map(p=>p.r*W+p.c))].sort((a,b)=>a-b);
  placed.forEach((p,pi)=>{p.n=starts.indexOf(p.r*W+p.c)+1;p.cells=[...p.w].map((_,i)=>(p.r+(p.dir==='d'?i:0))*W+p.c+(p.dir==='a'?i:0));p.cells.forEach(ci=>cells[ci][p.dir]=pi);cells[p.cells[0]].n=p.n});
  return {placed,cells,W,H};
}
function start(){
  const L=LV[lvl];let b;
  for(let t=0;t<30;t++){b=build(L);if(b.placed.length>=L.count-1)break}
  C={...b,sel:b.placed[0].cells[0],dir:b.placed[0].dir,hints:0,sec:0,done:false};
  clearInterval(timer);timer=setInterval(()=>{if(C&&!C.done&&Hub.active('cengel')){C.sec++;$('cg-time').textContent=fmt(C.sec)}},1000);
  $('cg-time').textContent='0:00';
  const cs=Math.max(26,Math.min(44,Math.floor((Math.min(window.innerWidth,520)-56)/C.W)-2));
  $('cg-grid').style.setProperty('--w',C.W);$('cg-grid').style.setProperty('--cs',cs+'px');
  $('cg-grid').innerHTML=C.cells.map((x,i)=>x?`<button type="button" class="cg" data-i="${i}">${x.n?`<sup>${x.n}</sup>`:''}<span></span></button>`:'<span class="cg blank"></span>').join('');
  kb.reset();draw();
}
const word=()=>{const x=C.cells[C.sel];const pi=x[C.dir]>=0?x[C.dir]:x[C.dir==='a'?'d':'a'];return C.placed[pi]};
function draw(){
  const w=word();C.dir=w.dir;
  const els=$('cg-grid').children;
  C.cells.forEach((x,i)=>{if(!x)return;const e=els[i];e.querySelector('span').textContent=x.v;
    e.className='cg'+(i===C.sel?' sel':w.cells.includes(i)?' word':'')+(x.bad?' bad':'')+(x.rev?' rev':'')+(C.placed.some(p=>p.cells.includes(i)&&p.cells.every(k=>C.cells[k].v===C.cells[k].ch))?' okw':'')});
  $('cg-clue').innerHTML=`<b>${w.n} ${w.dir==='a'?'Soldan':'Aşağı'}</b><span>${esc(w.q)} (${w.len})</span>`;
  const li=(p,pi)=>`<li data-p="${pi}" class="${p===w?'on':''}${p.cells.every(k=>C.cells[k].v===C.cells[k].ch)?' done':''}"><b>${p.n}.</b> ${esc(p.q)} (${p.len})</li>`;
  const list=d=>C.placed.map((p,pi)=>[p,pi]).filter(([p])=>p.dir===d).sort((a,b)=>a[0].n-b[0].n).map(([p,pi])=>li(p,pi)).join('');
  $('cg-a').innerHTML=list('a');$('cg-d').innerHTML=list('d');
  const solved=C.placed.filter(p=>p.cells.every(k=>C.cells[k].v===C.cells[k].ch)).length;
  $('cg-n').textContent=`${solved}/${C.placed.length}`;$('cg-h').textContent=C.hints;
  els[C.sel].scrollIntoView({block:'nearest',inline:'nearest'});
}
function move(step){
  const w=word(),k=w.cells.indexOf(C.sel)+step;
  if(k>=0&&k<w.cells.length)C.sel=w.cells[k];
  else if(step>0){ // sonraki boş kelimeye geç
    const order=C.placed.slice().sort((a,b)=>a.n-b.n||(a.dir<b.dir?-1:1)),i=order.indexOf(w);
    for(let t=1;t<=order.length;t++){const p=order[(i+t)%order.length];const e=p.cells.find(c=>C.cells[c].v!==C.cells[c].ch&&!C.cells[c].v);if(e!=null){C.sel=e;C.dir=p.dir;return}}
  }
}
function key(k){
  if(!C||C.done)return;const x=C.cells[C.sel];
  if(k==='DEL'){if(x.v&&!x.rev){x.v='';x.bad=false}else{move(-1);const y=C.cells[C.sel];if(!y.rev){y.v='';y.bad=false}}draw();return}
  if(k==='ENTER'){move(1);draw();return}
  if(!x.rev){x.v=k;x.bad=false}SFX.click();move(1);draw();check();
}
function check(){
  if(C.cells.every(x=>!x||x.v===x.ch)){
    C.done=true;
    Hub.finish('cengel',{win:true,xp:C.placed.length*4-C.hints*2+(lvl==='yetiskin'?10:0),label:fmt(C.sec),flags:['cg-win'],
      title:'Bulmaca tamam!',sub:`${C.placed.length} kelimenin hepsini buldun.`,stats:[[fmt(C.sec),'süre'],[C.hints,'ipucu']],again:start});
  }
}
$('cg-grid').addEventListener('click',e=>{const b=e.target.closest('.cg');if(!b||!C)return;const i=+b.dataset.i,x=C.cells[i];
  if(i===C.sel&&x.a>=0&&x.d>=0)C.dir=C.dir==='a'?'d':'a';else{C.sel=i;if(x[C.dir]<0)C.dir=C.dir==='a'?'d':'a'}draw()});
$('cg-list').addEventListener('click',e=>{const li=e.target.closest('li');if(!li)return;const p=C.placed[+li.dataset.p];C.dir=p.dir;C.sel=p.cells.find(c=>C.cells[c].v!==C.cells[c].ch)??p.cells[0];draw()});
$('cg-check').addEventListener('click',()=>{let n=0;for(const x of C.cells)if(x&&x.v&&x.v!==x.ch){x.bad=true;n++}draw();Hub.toast(n?`${n} harf yanlış, kırmızıyla işaretlendi.`:'Şimdiye kadar yazdıkların doğru!');n?SFX.bad():SFX.ok()});
$('cg-hint').addEventListener('click',()=>{const x=C.cells[C.sel];if(x.v===x.ch){move(1);draw();return}x.v=x.ch;x.rev=true;x.bad=false;C.hints++;SFX.ok();move(1);draw();check()});
$('cg-new').addEventListener('click',start);
kb=Hub.keyboard($('cg-kb'),key,{enter:'Sonraki'});
document.addEventListener('keydown',e=>{
  if(!Hub.active('cengel')||!C||e.target.matches('input,textarea,select'))return;
  const n={ArrowRight:[0,1],ArrowLeft:[0,-1],ArrowDown:[1,0],ArrowUp:[-1,0]}[e.key];
  if(n){e.preventDefault();let r=Math.floor(C.sel/C.W)+n[0],c=C.sel%C.W+n[1];
    while(r>=0&&r<C.H&&c>=0&&c<C.W){if(C.cells[r*C.W+c]){C.sel=r*C.W+c;C.dir=n[0]?'d':'a';if(C.cells[C.sel][C.dir]<0)C.dir=C.dir==='a'?'d':'a';break}r+=n[0];c+=n[1]}draw();return}
  const k=Hub.keyOf(e);if(k){e.preventDefault();key(k)}
});
Hub.register('cengel',{
  enter(level){const ch=lvl!==level;lvl=level;if(!C||ch||C.done)start();else draw()},
  leave(){}
});
}
