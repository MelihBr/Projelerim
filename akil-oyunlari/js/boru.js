// Boru Döşeme: boruları döndürerek musluktaki suyu bütün evlere ulaştır
{
const $=id=>document.getElementById(id);
const {store,SFX,shuffle}=Hub;
const root=$('g-boru');
root.innerHTML=`<div class="segs" id="br-lv"></div>
<div class="hud"><div><b id="br-no">1</b>bölüm</div><div><b id="br-mv">0</b>dokunuş</div><div><b id="br-wet">0</b>sulu ev</div></div>
<div id="br-grid"></div>
<p class="msg" id="br-msg" aria-live="polite"></p>
<div class="row"><button class="ghost" id="br-new" type="button">Yeni bölüm</button></div>
<p class="note">Bir boruya dokununca saat yönünde döner. Ortadaki musluktan çıkan su bütün borulara ve evlere ulaşınca bölüm biter.</p>`;
const LV={cocuk:[4,5],yetiskin:[5,6,7]};
const N=1,E=2,S=4,W=8,DIRS=[[N,-1,0,S],[E,0,1,W],[S,1,0,N],[W,0,-1,E]];
const rot=m=>((m<<1)|(m>>3))&15;
const rotK=(m,k)=>{for(let i=0;i<k;i++)m=rot(m);return m};
let lvl='yetiskin',P=null;const choice=store.get('br-choice',{});
const size=()=>choice[lvl]||LV[lvl][0];
function gen(n){
  // rastgele kapsayan ağaç: her kare musluğa tek bir yoldan bağlanır
  const m=Array(n*n).fill(0),seen=Array(n*n).fill(false),src=Math.floor(n/2)*n+Math.floor(n/2),st=[src];seen[src]=true;
  while(st.length){
    const i=st[Math.random()<.65?st.length-1:Math.floor(Math.random()*st.length)],r=Math.floor(i/n),c=i%n;
    const opts=DIRS.filter(([,dr,dc])=>{const y=r+dr,x=c+dc;return y>=0&&y<n&&x>=0&&x<n&&!seen[y*n+x]});
    if(!opts.length){st.splice(st.indexOf(i),1);continue}
    const [b,dr,dc,ob]=opts[Math.floor(Math.random()*opts.length)],j=(r+dr)*n+c+dc;
    m[i]|=b;m[j]|=ob;seen[j]=true;st.push(j);
  }
  return {m,src};
}
function make(){
  const n=size(),{m,src}=gen(n);
  const q=m.map(()=>Math.floor(Math.random()*4));
  // en az dokunuş: her karenin doğru yöne dönmesi için gereken adım
  const par=m.reduce((t,v,i)=>{let k=0;while(rotK(v,(q[i]+k)%4)!==v)k++;return t+k},0);
  if(par<n){return make()}
  const sv=store.get('br-n',{});
  P={n,m,q,src,mv:0,par,won:false,no:(sv[lvl+n]||0)+1};draw();
}
function shown(i){return rotK(P.m[i],P.q[i]%4)}
function flow(){
  const n=P.n,wet=new Set([P.src]),st=[P.src];
  while(st.length){const i=st.pop(),r=Math.floor(i/n),c=i%n,mi=shown(i);
    for(const [b,dr,dc,ob] of DIRS){if(!(mi&b))continue;const y=r+dr,x=c+dc;if(y<0||y>=n||x<0||x>=n)continue;const j=y*n+x;if(!wet.has(j)&&(shown(j)&ob)){wet.add(j);st.push(j)}}}
  return wet;
}
function pipe(m){
  const seg=[[N,'M50 50V-2'],[E,'M50 50H102'],[S,'M50 50V102'],[W,'M50 50H-2']].filter(([b])=>m&b).map(x=>x[1]).join('');
  return `<path class="pp" d="${seg}"/><path class="pw" d="${seg}"/><circle class="pc" cx="50" cy="50" r="13"/>`;
}
function draw(){
  $('br-lv').innerHTML=LV[lvl].map(n=>`<button type="button" class="seg" data-n="${n}" aria-pressed="${n===P.n}">${n}×${n}</button>`).join('');
  const g=$('br-grid');g.style.setProperty('--n',P.n);
  g.innerHTML=P.m.map((v,i)=>{const leaf=[1,2,4,8].includes(v),src=i===P.src;
    return `<button type="button" class="bc${src?' src':leaf?' leaf':''}" data-i="${i}" aria-label="${src?'Musluk':leaf?'Ev':'Boru'}"><svg viewBox="0 0 100 100" style="transform:rotate(${P.q[i]*90}deg)">${pipe(v)}${src?'<circle class="tap" cx="50" cy="50" r="22"/>':leaf?'<rect class="home" x="30" y="30" width="40" height="40" rx="8"/>':''}</svg></button>`}).join('');
  paint();msg('');
}
function paint(){
  const wet=flow(),els=$('br-grid').children,leaves=P.m.filter((v,i)=>[1,2,4,8].includes(v)&&i!==P.src).length;
  let lw=0;
  for(let i=0;i<els.length;i++){const w=wet.has(i);els[i].classList.toggle('wet',w);if(w&&[1,2,4,8].includes(P.m[i])&&i!==P.src)lw++}
  $('br-no').textContent=P.no;$('br-mv').textContent=P.mv;$('br-wet').textContent=`${lw}/${leaves}`;
  return wet.size===P.n*P.n;
}
function msg(t,c){$('br-msg').textContent=t;$('br-msg').className='msg'+(c?' '+c:'')}
function tap(i){
  if(!P||P.won)return;
  P.q[i]++;P.mv++;SFX.click();
  $('br-grid').children[i].querySelector('svg').style.transform=`rotate(${P.q[i]*90}deg)`;
  if(paint()){P.won=true;win()}
}
function win(){
  const s=P.mv<=P.par?3:P.mv<=P.par*1.6?2:1;
  const sv=store.get('br-n',{});sv[lvl+P.n]=(sv[lvl+P.n]||0)+1;store.set('br-n',sv);
  msg('Su her eve ulaştı!','ok');SFX.ok();
  setTimeout(()=>Hub.finish('boru',{win:true,score:P.n,xp:6+P.n*P.n+s*3,label:`${P.n}×${P.n} · ${P.mv} dokunuş`,flags:[],
    title:'Su akıyor!',sub:`${'★'.repeat(s)}${'☆'.repeat(3-s)}  En az ${P.par} dokunuşla çözülebilir.`,
    stats:[[P.mv,'dokunuş'],[P.par,'en az'],[s,'yıldız']],again:make,againLabel:'Sonraki bölüm'}),600);
}
$('br-grid').addEventListener('click',e=>{const b=e.target.closest('.bc');if(b)tap(+b.dataset.i)});
$('br-lv').addEventListener('click',e=>{const b=e.target.closest('.seg');if(!b)return;choice[lvl]=+b.dataset.n;store.set('br-choice',choice);SFX.click();make()});
$('br-new').addEventListener('click',make);
Hub.register('boru',{enter(level){const ch=lvl!==level;lvl=level;if(!P||ch||P.won)make()},leave(){}});
}
