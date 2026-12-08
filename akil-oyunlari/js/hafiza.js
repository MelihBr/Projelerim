// Hafıza kartları: şekil ve renk eşleri
{
const $=id=>document.getElementById(id);
const {store,SFX,best}=Hub;
const LEVELS={
  cocuk:[{k:'6',pairs:6,cols:4,name:'12 kart'},{k:'8',pairs:8,cols:4,name:'16 kart'}],
  yetiskin:[{k:'10',pairs:10,cols:5,name:'20 kart'},{k:'15',pairs:15,cols:6,name:'30 kart'},{k:'18',pairs:18,cols:6,name:'36 kart'}]
};
const star=(()=>{let d='';for(let i=0;i<10;i++){const r=i%2?16:36,a=Math.PI/5*i-Math.PI/2;d+=(i?'L':'M')+(50+r*Math.cos(a)).toFixed(1)+' '+(52+r*Math.sin(a)).toFixed(1)}return d+'Z'})();
const hex=(()=>{let d='';for(let i=0;i<6;i++){const a=Math.PI/3*i;d+=(i?'L':'M')+(50+34*Math.cos(a)).toFixed(1)+' '+(50+34*Math.sin(a)).toFixed(1)}return d+'Z'})();
const SHAPES=[
  ['daire','<circle cx="50" cy="50" r="32"/>'],
  ['kare','<rect x="20" y="20" width="60" height="60" rx="8"/>'],
  ['üçgen','<path d="M50 14L86 80H14Z"/>'],
  ['yıldız',`<path d="${star}"/>`],
  ['kalp','<path d="M50 84C10 58 14 22 36 22c10 0 14 8 14 12 0-4 4-12 14-12 22 0 26 36-14 62Z"/>'],
  ['elmas','<path d="M50 12L84 50 50 88 16 50Z"/>'],
  ['hilal','<path d="M64 14A38 38 0 1 0 64 86 30 30 0 1 1 64 14Z"/>'],
  ['altıgen',`<path d="${hex}"/>`],
  ['artı','<path d="M40 16h20v24h24v20H60v24H40V60H16V40h24Z"/>'],
  ['damla','<path d="M50 12C70 40 78 52 78 64a28 28 0 0 1-56 0c0-12 8-24 28-52Z"/>']
];
const COLORS=[['kırmızı','#e4572e'],['mavi','#2f6fd0'],['yeşil','#2e8b57'],['sarı','#e8a400'],['mor','#8a5a9e'],['turkuaz','#17a2a2']];
let G=null,timer=null,lvl='yetiskin',choice=store.get('mm-choice',{});
const shuffle=a=>{for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a};
const fmt=s=>`${Math.floor(s/60)}:${String(s%60).padStart(2,'0')}`;

function start(){
  const L=LEVELS[lvl].find(x=>x.k===choice[lvl])||LEVELS[lvl][0];
  // önce farklı şekiller, sonra farklı renkler: çocuk seviyesinde her şekil tek
  const sh=shuffle([...SHAPES.keys()]),co=shuffle([...COLORS.keys()]),picks=[];
  for(let k=0;picks.length<L.pairs;k++)picks.push([sh[k%sh.length],co[(k+Math.floor(k/sh.length))%co.length]]);
  G={L,cards:shuffle(picks.flatMap((p,i)=>[{id:i,p},{id:i,p}])).map(c=>({...c,up:false,done:false})),open:[],moves:0,found:0,sec:0,lock:false,started:false};
  clearInterval(timer);timer=setInterval(()=>{if(G&&G.started&&G.found<G.L.pairs&&Hub.active('hafiza')){G.sec++;$('mm-time').textContent=fmt(G.sec)}},1000);
  $('mm-time').textContent='0:00';$('mm-msg').textContent='';$('mm-msg').className='msg';
  const grid=$('mm-grid');grid.style.setProperty('--cols',L.cols);
  grid.innerHTML=G.cards.map((c,i)=>{const [s,col]=c.p;return `<button type="button" class="card" data-i="${i}" aria-label="Kapalı kart">
    <span class="face back"></span><span class="face front"><svg viewBox="0 0 100 100" fill="${COLORS[col][1]}">${SHAPES[s][1]}</svg></span></button>`}).join('');
  stats();
}
function stats(){$('mm-moves').textContent=G.moves;$('mm-pairs').textContent=`${G.found}/${G.L.pairs}`}
function flip(i){
  const c=G.cards[i],el=$('mm-grid').children[i];
  if(G.lock||c.up||c.done)return;
  G.started=true;c.up=true;el.classList.add('up');el.setAttribute('aria-label',`${COLORS[c.p[1]][0]} ${SHAPES[c.p[0]][0]}`);SFX.flip();
  G.open.push(i);
  if(G.open.length<2)return;
  G.moves++;const [a,b]=G.open;G.open=[];
  if(G.cards[a].id===G.cards[b].id){
    G.cards[a].done=G.cards[b].done=true;G.found++;
    setTimeout(()=>{SFX.ok();for(const k of[a,b])$('mm-grid').children[k].classList.add('done')},250);
    if(G.found===G.L.pairs)setTimeout(win,600);
  }else{
    G.lock=true;
    setTimeout(()=>{for(const k of[a,b]){G.cards[k].up=false;const e=$('mm-grid').children[k];e.classList.remove('up');e.setAttribute('aria-label','Kapalı kart')}G.lock=false},850);
  }
  stats();
}
function win(){
  const {better,old}=best('mm-'+G.L.k,G.moves,true);
  $('mm-msg').className='msg ok';$('mm-msg').textContent='Hepsini buldun!';
  const perfect=G.L.pairs,xp=Math.round(G.L.pairs*3+Math.max(0,perfect*2-G.moves)*2);
  Hub.finish('hafiza',{win:true,xp,label:`${G.moves} hamle`,flags:G.L.pairs===18?['mm36']:[],title:'Hepsini buldun!',
    sub:better&&old!=null?'Yeni rekor!':old!=null?`En az hamle rekorun: ${old}`:G.L.name,
    stats:[[G.moves,'hamle'],[fmt(G.sec),'süre']],again:start});
}
function drawLevels(){$('mm-lv').innerHTML=LEVELS[lvl].map(L=>`<button type="button" class="seg" data-k="${L.k}" aria-pressed="${(choice[lvl]||LEVELS[lvl][0].k)===L.k}">${L.name}</button>`).join('')}
$('mm-grid').addEventListener('click',e=>{const c=e.target.closest('.card');if(c)flip(+c.dataset.i)});
$('mm-new').addEventListener('click',start);
$('mm-lv').addEventListener('click',e=>{const b=e.target.closest('.seg');if(!b)return;choice[lvl]=b.dataset.k;store.set('mm-choice',choice);drawLevels();start()});
Hub.register('hafiza',{
  enter(level){const changed=lvl!==level;lvl=level;drawLevels();if(!G||changed||G.found===G.L.pairs)start()},
  leave(){}
});
}
