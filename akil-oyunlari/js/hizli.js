// Hızlı Hesap: 60 saniyede olabildiğince çok işlem; arka arkaya doğrular kombo puanı verir
{
const $=id=>document.getElementById(id);
const {SFX,best}=Hub;
const TIME=60;
let Z=null,timer=null,lvl='yetiskin';
const rnd=(a,b)=>a+Math.floor(Math.random()*(b-a+1));
function q(){
  const s=Z.ok,kid=lvl==='cocuk';
  const hard=Math.min(3,Math.floor(s/6)); // doğru sayısı arttıkça zorlaşır
  const ops=kid?(s<5?['+']:['+','-']):(s<4?['+','-']:['+','-','×','÷']);
  const o=ops[rnd(0,ops.length-1)];let a,b,r;
  if(o==='+'){const m=kid?[10,15,20,30][hard]:[20,50,99,150][hard];a=rnd(1,m);b=rnd(1,m);r=a+b}
  else if(o==='-'){const m=kid?[10,15,20,30][hard]:[30,60,99,200][hard];a=rnd(2,m);b=rnd(1,a-1);r=a-b}
  else if(o==='×'){const m=[6,9,12,15][hard];a=rnd(2,m);b=rnd(2,m);r=a*b}
  else{const m=[6,9,12,15][hard];b=rnd(2,m);r=rnd(2,m);a=b*r}
  return {t:`${a} ${o} ${b}`,r};
}
function intro(){
  $('hz-intro').innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="24" fill="#c0392b"/><circle cx="50" cy="54" r="30" fill="#fff"/><rect x="44" y="16" width="12" height="10" rx="3" fill="#fff"/><path d="M50 54V34M50 54l12 8" stroke="#c0392b" stroke-width="6" stroke-linecap="round"/></svg>
  <h2>Hızlı Hesap</h2><p>60 saniyede çözebildiğin kadar işlem çöz. Arka arkaya bildikçe kombo artar ve daha çok puan alırsın. Doğru cevabı yazınca kendiliğinden geçer.</p>
  <p class="note">${Hub.getBest('hz-'+lvl)!=null?`Rekorun: ${Hub.getBest('hz-'+lvl)} puan`:''}</p><button type="button" class="alt" id="hz-go">Başla</button>`;
  $('hz-go').addEventListener('click',start);
  $('hz-intro').classList.remove('hide');$('hz-play').classList.add('hide');
}
function start(){
  Z={ok:0,score:0,combo:0,left:TIME,in:'',cur:null,over:false};
  $('hz-intro').classList.add('hide');$('hz-play').classList.remove('hide');
  $('hz-pad').innerHTML=[1,2,3,4,5,6,7,8,9,'Geç',0,'Sil'].map(k=>`<button type="button" data-k="${k}"${typeof k==='string'?' style="font-size:17px"':''}>${k}</button>`).join('');
  next();hud();clearInterval(timer);timer=setInterval(tick,1000);SFX.click();
}
function next(){Z.cur=q();Z.in='';$('hz-q').textContent=Z.cur.t+' = ?';$('hz-a').textContent='';$('hz-a').className=''}
function hud(){$('hz-score').textContent=Z.score;$('hz-ok').textContent=Z.ok;$('hz-time').textContent=Z.left;
  $('hz-combo').textContent=Z.combo>=3?`${Z.combo} kombo! Her doğru ${1+Math.floor(Z.combo/3)} puan`:''}
function tick(){if(!Z||Z.over||!Hub.active('hizli'))return;Z.left--;hud();if(Z.left<=5&&Z.left>0)Hub.tone(1100,0,.04,'square',.05);if(Z.left<=0)end()}
function key(k){
  if(!Z||Z.over)return;
  if(k==='Sil'){Z.in=Z.in.slice(0,-1)}
  else if(k==='Geç'){Z.combo=0;SFX.bad();next();hud();return}
  else if(Z.in.length<5)Z.in+=k;
  $('hz-a').textContent=Z.in;
  if(+Z.in===Z.cur.r&&Z.in!==''){
    Z.ok++;Z.combo++;Z.score+=1+Math.floor((Z.combo-1)/3);$('hz-a').className='ok';SFX.ok();
    setTimeout(()=>{if(!Z.over){next();hud()}},160);hud();
  }else if(Z.in.length>=String(Z.cur.r).length&&+Z.in!==Z.cur.r){
    Z.combo=0;SFX.bad();const a=$('hz-a');a.classList.remove('shake');void a.offsetWidth;a.classList.add('shake');Z.in='';setTimeout(()=>{a.textContent=''},250);hud();
  }
}
function end(){
  Z.over=true;clearInterval(timer);
  const {better,old}=best('hz-'+lvl,Z.score,false);
  Hub.finish('hizli',{win:Z.ok>=(lvl==='cocuk'?10:20),score:Z.ok,xp:Z.score*1.5,label:`${Z.score} puan`,flags:Z.ok>=30?['hz30']:[],
    title:better&&old!=null?'Yeni rekor!':'Süre doldu!',sub:old!=null&&!better?`Rekorun: ${old} puan`:'Beynin ısındı!',
    stats:[[Z.score,'puan'],[Z.ok,'doğru']],again:start});
}
$('hz-pad').addEventListener('click',e=>{const b=e.target.closest('button');if(b)key(isNaN(+b.dataset.k)?b.dataset.k:b.dataset.k)});
document.addEventListener('keydown',e=>{if(!Hub.active('hizli')||!Z||Z.over)return;
  if(/^[0-9]$/.test(e.key)){e.preventDefault();key(e.key)}else if(e.key==='Backspace'){e.preventDefault();key('Sil')}else if(e.key===' '){e.preventDefault();key('Geç')}});
Hub.register('hizli',{enter(level){lvl=level;if(!Z||Z.over)intro()},leave(){clearInterval(timer);Z=null}});
}
