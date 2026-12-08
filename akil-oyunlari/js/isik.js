// Işıkları Söndür: dokunulan kare ve dört komşusu yanar/söner; amaç hepsini söndürmek
{
const $=id=>document.getElementById(id);
const {store,SFX,shuffle}=Hub;
const root=$('g-isik');
root.innerHTML=`<div class="segs" id="is-lv"></div>
<div class="hud"><div><b id="is-no">1</b>bulmaca</div><div><b id="is-mv">0</b>hamle</div><div><b id="is-par">0</b>hedef</div></div>
<div id="is-grid"></div>
<p class="msg" id="is-msg" aria-live="polite"></p>
<div class="row"><button class="ghost" id="is-reset" type="button">Baştan</button><button class="ghost" id="is-new" type="button">Yeni bulmaca</button></div>
<p class="note">Bir kareye dokununca kendisi ve yanındaki dört kare açılıp kapanır. Hedef hamle sayısında bütün ışıkları söndürürsen üç yıldız alırsın.</p>`;
const LV={cocuk:[3,4],yetiskin:[4,5]};
let lvl='yetiskin',P=null;const choice=store.get('is-choice',{});
const size=()=>choice[lvl]||LV[lvl][0];
function press(b,n,i){const r=Math.floor(i/n),c=i%n;for(const [dr,dc] of [[0,0],[1,0],[-1,0],[0,1],[0,-1]]){const y=r+dr,x=c+dc;if(y>=0&&y<n&&x>=0&&x<n)b[y*n+x]^=1}}
function make(){
  const n=size(),solved=(store.get('is-n',{})[lvl+n]||0);
  const k=Math.min(n*n-2,(n===3?2:n===4?3:4)+Math.floor(solved/2));
  let b;do{b=Array(n*n).fill(0);for(const i of shuffle([...Array(n*n).keys()]).slice(0,k))press(b,n,i)}while(!b.some(Boolean));
  P={n,b,start:b.slice(),par:k,mv:0,won:false,no:solved+1};draw();msg('');
}
function msg(t,c){$('is-msg').textContent=t;$('is-msg').className='msg'+(c?' '+c:'')}
function draw(){
  $('is-lv').innerHTML=LV[lvl].map(n=>`<button type="button" class="seg" data-n="${n}" aria-pressed="${n===P.n}">${n}×${n}</button>`).join('');
  $('is-no').textContent=P.no;$('is-mv').textContent=P.mv;$('is-par').textContent=P.par;
  const g=$('is-grid');g.style.setProperty('--n',P.n);
  g.innerHTML=P.b.map((v,i)=>`<button type="button" class="lt${v?' on':''}" data-i="${i}" aria-label="${v?'yanık':'sönük'} ışık"></button>`).join('');
}
function tap(i){
  if(!P||P.won)return;
  press(P.b,P.n,i);P.mv++;SFX.flip();Hub.buzz(8);
  [...$('is-grid').children].forEach((el,j)=>{el.classList.toggle('on',!!P.b[j]);el.setAttribute('aria-label',(P.b[j]?'yanık':'sönük')+' ışık')});
  $('is-mv').textContent=P.mv;
  if(!P.b.some(Boolean))win();
}
function win(){
  P.won=true;const s=P.mv<=P.par?3:P.mv<=P.par*2?2:1;
  const sv=store.get('is-n',{});sv[lvl+P.n]=(sv[lvl+P.n]||0)+1;store.set('is-n',sv);
  msg('Bütün ışıklar söndü!','ok');
  setTimeout(()=>Hub.finish('isik',{win:true,score:P.n,xp:8+P.par*3+s*3,label:`${P.n}×${P.n} · ${P.mv} hamle`,flags:s===3?['is-tam']:[],
    title:'Karanlık!',sub:`${'★'.repeat(s)}${'☆'.repeat(3-s)}  ${s===3?'Hedef hamlede çözdün!':`Hedef: ${P.par} hamle`}`,
    stats:[[P.mv,'hamle'],[P.par,'hedef'],[s,'yıldız']],again:make,againLabel:'Sonraki bulmaca'}),400);
}
$('is-grid').addEventListener('click',e=>{const b=e.target.closest('.lt');if(b)tap(+b.dataset.i)});
$('is-lv').addEventListener('click',e=>{const b=e.target.closest('.seg');if(!b)return;choice[lvl]=+b.dataset.n;store.set('is-choice',choice);SFX.click();make()});
$('is-reset').addEventListener('click',()=>{if(!P)return;P.b=P.start.slice();P.mv=0;P.won=false;draw();msg('')});
$('is-new').addEventListener('click',make);
Hub.register('isik',{enter(level){const ch=lvl!==level;lvl=level;if(!P||ch||P.won)make()},leave(){}});
}
