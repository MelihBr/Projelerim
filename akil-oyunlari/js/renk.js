// Renk Karmaşası: yazının anlamı ile rengi çelişir; kurala göre doğru renge dokun
{
const $=id=>document.getElementById(id);
const {SFX,best}=Hub;
const TIME=45;
const COLS=[['KIRMIZI','#e03131'],['MAVİ','#1c7ed6'],['YEŞİL','#2f9e44'],['SARI','#f2c200'],['MOR','#8e44ad']];
let R=null,timer=null,lvl='yetiskin';
const rnd=n=>Math.floor(Math.random()*n);
function intro(){
  const kid=lvl==='cocuk';
  $('rk-intro').innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="24" fill="#b8860b"/><text x="50" y="62" text-anchor="middle" font-family="Fredoka,sans-serif" font-weight="700" font-size="30" fill="#1c7ed6">SARI</text></svg>
  <h2>Renk Karmaşası</h2><p>${kid?'Ekranda bir renk adı çıkacak ama başka renkle yazılmış olacak. Yazının <b>rengine</b> dokun, okuduğuna değil!':'Kurala dikkat: <b>RENK</b> derse yazının rengine, <b>ANLAM</b> derse yazan kelimeye dokun. Kural oyun içinde değişir!'} Yanlışlar puan ve süre götürür.</p>
  <p class="note">${Hub.getBest('rk-'+lvl)!=null?`Rekorun: ${Hub.getBest('rk-'+lvl)} puan`:''}</p><button type="button" class="alt" id="rk-go">Başla</button>`;
  $('rk-go').addEventListener('click',start);
  $('rk-intro').classList.remove('hide');$('rk-play').classList.add('hide');
}
function start(){
  const kid=lvl==='cocuk';
  R={score:0,ok:0,bad:0,left:TIME,n:kid?3:4,rule:'renk',over:false,cur:null};
  $('rk-intro').classList.add('hide');$('rk-play').classList.remove('hide');
  round();hud();clearInterval(timer);timer=setInterval(tick,1000);SFX.click();
}
function round(){
  const kid=lvl==='cocuk';
  if(!kid&&R.ok>=12)R.n=5;
  const set=COLS.slice(0,R.n);
  if(!kid&&R.ok>=4&&Math.random()<.3)R.rule=R.rule==='renk'?'anlam':'renk';
  const w=rnd(R.n);let c=rnd(R.n);while(c===w)c=rnd(R.n);
  R.cur={w,c};
  const rl=$('rk-rule');rl.textContent=R.rule==='renk'?'Yazının RENGİNE dokun':'Yazan KELİMEYE (anlama) dokun';rl.className='rule'+(R.rule==='anlam'?' mean':'');
  const wd=$('rk-word');wd.textContent=set[w][0];wd.style.color=set[c][1];
  // butonlar: renk kutusu; yetişkinde etiketsiz, karışık sıra
  const order=[...set.keys()].sort(()=>Math.random()-.5);
  $('rk-btns').innerHTML=order.map(i=>`<button type="button" data-i="${i}" aria-label="${set[i][0]}" style="background:${set[i][1]};color:${i===3?'#3a2c00':'#fff'}">${kid?set[i][0]:''}</button>`).join('');
}
function hud(){$('rk-score').textContent=R.score;$('rk-time').textContent=Math.max(0,R.left)}
function tick(){if(!R||R.over||!Hub.active('renk'))return;R.left--;hud();if(R.left<=5&&R.left>0)Hub.tone(1100,0,.04,'square',.05);if(R.left<=0)end()}
function pick(i){
  if(!R||R.over)return;
  const want=R.rule==='renk'?R.cur.c:R.cur.w;
  if(i===want){R.score++;R.ok++;SFX.ok()}
  else{R.score=Math.max(0,R.score-1);R.bad++;R.left-=2;SFX.bad();const wd=$('rk-word');wd.classList.remove('shake');void wd.offsetWidth;wd.classList.add('shake')}
  hud();if(R.left<=0)return end();round();
}
function end(){
  if(R.over)return;R.over=true;clearInterval(timer);
  const {better,old}=best('rk-'+lvl,R.score,false);
  Hub.finish('renk',{win:R.score>=(lvl==='cocuk'?12:20),score:R.score,xp:R.score*1.5,label:`${R.score} puan`,flags:R.score>=40?['rk40']:[],
    title:better&&old!=null?'Yeni rekor!':'Süre doldu!',sub:old!=null&&!better?`Rekorun: ${old} puan`:'Odaklanman harika!',
    stats:[[R.score,'puan'],[R.ok,'doğru'],[R.bad,'yanlış']],again:start});
}
$('rk-btns').addEventListener('click',e=>{const b=e.target.closest('button');if(b)pick(+b.dataset.i)});
Hub.register('renk',{enter(level){lvl=level;if(!R||R.over)intro()},leave(){clearInterval(timer);R=null}});
}
