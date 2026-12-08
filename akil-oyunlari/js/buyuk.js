// Hangisi Büyük?: iki işlemden sonucu büyük olanı seç; eşitse ortadaki düğmeye bas
{
const $=id=>document.getElementById(id);
const {SFX,best}=Hub;
const root=$('g-buyuk');
root.innerHTML=`<div id="hb-intro"></div>
<div id="hb-play" class="hide">
  <div class="hud"><div><b id="hb-s">0</b>puan</div><div><b id="hb-t">60</b>saniye</div></div>
  <div class="hbrow"><button type="button" class="hbc" data-k="L" id="hb-l"></button><button type="button" class="hbc" data-k="R" id="hb-r"></button></div>
  <div class="row"><button type="button" class="ghost" data-k="E" id="hb-eq">Eşit</button></div>
  <p class="combo" id="hb-c"></p>
</div>`;
const TIME=60;
let lvl='yetiskin',H=null,timer=null;
const R=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
// zorluk arttıkça işlem türleri çeşitlenir
function expr(lv,kid){
  const t=R(0,kid?Math.min(2,lv):Math.min(5,lv+1));
  let a,b,c;
  switch(t){
    case 0:a=R(1,kid?20:50);return [String(a),a];
    case 1:a=R(1,kid?10:40);b=R(1,kid?10:40);return [`${a} + ${b}`,a+b];
    case 2:a=R(5,kid?20:60);b=R(1,a-1);return [`${a} − ${b}`,a-b];
    case 3:a=R(2,12);b=R(2,12);return [`${a} × ${b}`,a*b];
    case 4:b=R(2,9);c=R(2,12);return [`${b*c} ÷ ${b}`,c];
    default:a=R(2,9);b=R(2,9);c=R(1,20);return [`${a} × ${b} − ${c}`,a*b-c];
  }
}
function intro(){
  Hub.intro($('hb-intro'),{id:'buyuk',title:'Hangisi Büyük?',text:`İki kartta iki işlem çıkacak. Sonucu büyük olan karta dokun; sonuçlar eşitse "Eşit" düğmesine bas. ${TIME} saniye! Arka arkaya doğrular daha çok puan getirir, yanlışlar 2 saniye götürür.`,best:Hub.getBest('hb-'+lvl)!=null?Hub.getBest('hb-'+lvl)+' puan':null,start});
  $('hb-intro').classList.remove('hide');$('hb-play').classList.add('hide');
}
function start(){
  H={s:0,ok:0,combo:0,left:TIME,over:false};
  $('hb-intro').classList.add('hide');$('hb-play').classList.remove('hide');
  next();hud();clearInterval(timer);timer=setInterval(tick,1000);
}
function hud(){$('hb-s').textContent=H.s;$('hb-t').textContent=Math.max(0,H.left);$('hb-c').textContent=H.combo>=4?`${H.combo} seri! Her doğru ${1+Math.floor(H.combo/4)} puan`:''}
function tick(){if(!H||H.over||!Hub.active('buyuk'))return;H.left--;hud();if(H.left<=5&&H.left>0)Hub.tone(1100,0,.04,'square',.05);if(H.left<=0)end()}
function next(){
  const kid=lvl==='cocuk',lv=Math.floor(H.ok/4);
  let L=expr(lv,kid),Rr=expr(lv,kid);
  if(Math.random()<.12){ // eşit sonuçlu bir çift
    let tries=0;while(Rr[1]!==L[1]&&tries++<200)Rr=expr(lv,kid);
  }else{let tries=0;while(Rr[1]===L[1]&&tries++<50)Rr=expr(lv,kid)}
  H.L=L;H.R=Rr;
  $('hb-l').textContent=L[0];$('hb-r').textContent=Rr[0];
  for(const el of [$('hb-l'),$('hb-r')]){el.classList.remove('hit','miss','pop');void el.offsetWidth;el.classList.add('pop')}
}
function pick(k){
  if(!H||H.over)return;
  const want=H.L[1]>H.R[1]?'L':H.L[1]<H.R[1]?'R':'E';
  if(k===want){H.ok++;H.combo++;H.s+=1+Math.floor((H.combo-1)/4);SFX.ok()}
  else{H.combo=0;H.s=Math.max(0,H.s-1);H.left-=2;SFX.bad();
    const el=k==='L'?$('hb-l'):k==='R'?$('hb-r'):$('hb-eq');el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake')}
  hud();if(H.left<=0)return end();next();
}
function end(){
  if(H.over)return;H.over=true;clearInterval(timer);
  const {better,old}=best('hb-'+lvl,H.s,false);
  Hub.finish('buyuk',{win:H.s>=(lvl==='cocuk'?10:18),score:H.s,xp:H.s*1.4+5,label:`${H.s} puan`,flags:[],
    title:better&&old!=null&&H.s?'Yeni rekor!':'Süre doldu!',sub:old!=null&&!better?`Rekorun: ${old} puan`:'Sayı hissin keskinleşiyor!',
    stats:[[H.s,'puan'],[H.ok,'doğru']],again:start});
}
root.addEventListener('click',e=>{const b=e.target.closest('[data-k]');if(b)pick(b.dataset.k)});
document.addEventListener('keydown',e=>{if(!Hub.active('buyuk')||!H||H.over)return;const k={ArrowLeft:'L',ArrowRight:'R',ArrowDown:'E','=':'E'}[e.key];if(k){e.preventDefault();pick(k)}});
Hub.register('buyuk',{enter(level){const ch=lvl!==level;lvl=level;if(!H||H.over||ch){clearInterval(timer);H=null;intro()}},leave(){clearInterval(timer);H=null}});
}
