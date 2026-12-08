// Döndür Bul: üstteki şeklin döndürülmüş hâlini seçeneklerden bul (aynadaki hâli tuzak)
{
const $=id=>document.getElementById(id);
const {SFX,best,shuffle}=Hub;
const root=$('g-dondur');
root.innerHTML=`<div id="dd-intro"></div>
<div id="dd-play" class="hide">
  <div class="hud"><div><b id="dd-s">0</b>doğru</div><div><b id="dd-t">60</b>saniye</div></div>
  <div class="ddq"><div id="dd-target"></div><small id="dd-ask">Bu şeklin döndürülmüş hâli hangisi?</small></div>
  <div id="dd-opts"></div>
  <p class="combo" id="dd-c"></p>
</div>`;
const TIME=60;
let lvl='yetiskin',Q=null,timer=null;
const rnd=n=>Math.floor(Math.random()*n);
// desen: n×n ızgarada bağlı kareler; bir kare vurgulu renkte
function rotate(p,n){return p.map(([r,c,a])=>[c,n-1-r,a])}
function mirror(p,n){return p.map(([r,c,a])=>[r,n-1-c,a])}
const key=p=>p.map(x=>x.join(',')).sort().join(';');
function rots(p,n){const o=[p];for(let i=0;i<3;i++)o.push(rotate(o[o.length-1],n));return o}
function shape(n,k){
  for(;;){
    const cells=[[rnd(n),rnd(n)]],has=new Set([cells[0].join()]);
    while(cells.length<k){const [r,c]=cells[rnd(cells.length)],[dr,dc]=[[1,0],[-1,0],[0,1],[0,-1]][rnd(4)],y=r+dr,x=c+dc;
      if(y>=0&&y<n&&x>=0&&x<n&&!has.has(y+','+x)){has.add(y+','+x);cells.push([y,x])}}
    const p=cells.map(([r,c],i)=>[r,c,i===0?1:0]);
    // dönüşleri birbirinden farklı ve aynası hiçbir dönüşüne eşit olmayan desen
    const R=rots(p,n).map(key);if(new Set(R).size<4)continue;
    if(R.includes(key(mirror(p,n))))continue;
    return p;
  }
}
function svg(p,n){
  const s=100/n;
  return `<svg viewBox="0 0 100 100"><rect width="100" height="100" rx="10" class="ddbg"/>${p.map(([r,c,a])=>`<rect x="${c*s+2}" y="${r*s+2}" width="${s-4}" height="${s-4}" rx="5" fill="${a?'#ffc93c':'var(--game)'}"/>`).join('')}</svg>`;
}
function intro(){
  Hub.intro($('dd-intro'),{id:'dondur',title:'Döndür Bul',text:lvl==='cocuk'?'Üstteki şekle bak. Aşağıdakilerden hangisi aynı şeklin döndürülmüş hâli? Doğru olanı bul! 60 saniyen var.':'Üstteki şeklin döndürülmüş hâlini bul. Dikkat: seçeneklerden bazıları şeklin aynadaki hâli, onlar yanlış! Yanlış cevap 3 saniye götürür.',best:Hub.getBest('dd-'+lvl)!=null?Hub.getBest('dd-'+lvl)+' doğru':null,start});
  $('dd-intro').classList.remove('hide');$('dd-play').classList.add('hide');
}
function start(){
  Q={s:0,left:TIME,combo:0,over:false,cur:null};
  $('dd-intro').classList.add('hide');$('dd-play').classList.remove('hide');
  next();clearInterval(timer);timer=setInterval(tick,1000);$('dd-t').textContent=TIME;$('dd-s').textContent=0;
}
function tick(){if(!Q||Q.over||!Hub.active('dondur'))return;Q.left--;$('dd-t').textContent=Math.max(0,Q.left);if(Q.left<=5&&Q.left>0)Hub.tone(1100,0,.04,'square',.05);if(Q.left<=0)end()}
function next(){
  const kid=lvl==='cocuk',n=kid?3:4,k=kid?4:Math.min(7,5+Math.floor(Q.s/6));
  const p=shape(n,k),R=rots(p,n),ok=R[1+rnd(3)],opts=[ok],seen=new Set(R.map(key));
  if(kid){
    // çocuk: başka şekiller
    while(opts.length<4){const o=shape(n,k),ko=rots(o,n).map(key);if(ko.some(x=>seen.has(x)))continue;ko.forEach(x=>seen.add(x));opts.push(rots(o,n)[rnd(4)])}
  }else{
    // yetişkin: iki aynalanmış dönüş (yanıltıcı) + bir rastgele şekil
    const M=rots(mirror(p,n),n);for(const m of shuffle(M.slice()).slice(0,2))opts.push(m);
    while(opts.length<4){const o=shape(n,k),ko=rots(o,n).map(key);if(ko.some(x=>seen.has(x)))continue;ko.forEach(x=>seen.add(x));opts.push(o)}
  }
  const order=shuffle([0,1,2,3]);
  Q.cur={n,ans:order.indexOf(0)};
  $('dd-target').innerHTML=svg(p,n);
  $('dd-opts').innerHTML=order.map((j,i)=>`<button type="button" class="ddo" data-i="${i}" aria-label="Seçenek ${i+1}">${svg(opts[j],n)}</button>`).join('');
  $('dd-target').classList.remove('pop');void $('dd-target').offsetWidth;$('dd-target').classList.add('pop');
}
function pick(i){
  if(!Q||Q.over)return;
  const els=$('dd-opts').children;
  if(i===Q.cur.ans){Q.s++;Q.combo++;SFX.ok();$('dd-s').textContent=Q.s;$('dd-c').textContent=Q.combo>=3?`${Q.combo} seri doğru!`:'';next()}
  else{Q.combo=0;Q.left-=3;SFX.bad();$('dd-c').textContent='';$('dd-t').textContent=Math.max(0,Q.left);els[i].classList.add('shake','miss');els[Q.cur.ans].classList.add('hit');
    if(Q.left<=0)return end();Q.over=true;setTimeout(()=>{if(!Q)return;Q.over=false;next()},700)}
}
function end(){
  if(Q.over&&Q.left>0)return;Q.over=true;clearInterval(timer);
  const {better,old}=best('dd-'+lvl,Q.s,false);
  Hub.finish('dondur',{win:Q.s>=(lvl==='cocuk'?8:12),score:Q.s,xp:Q.s*2.5+5,label:`${Q.s} doğru`,flags:[],
    title:better&&old!=null&&Q.s?'Yeni rekor!':'Süre doldu!',sub:old!=null&&!better?`Rekorun: ${old} doğru`:'Uzamsal düşünmen gelişiyor!',
    stats:[[Q.s,'doğru']],again:start});
}
$('dd-opts').addEventListener('click',e=>{const b=e.target.closest('.ddo');if(b)pick(+b.dataset.i)});
Hub.register('dondur',{enter(level){const ch=lvl!==level;lvl=level;if(!Q||Q.over||ch){clearInterval(timer);Q=null;intro()}},leave(){clearInterval(timer);Q=null}});
}
