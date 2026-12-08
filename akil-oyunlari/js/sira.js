// Sıra Hatırla: yanan düğmeleri aynı sırayla tekrarla; her turda sıra bir adım uzar
{
const $=id=>document.getElementById(id);
const {SFX,best,tone}=Hub;
const PADS=[
  {c:'#e03131',f:330,s:'<circle cx="50" cy="50" r="22"/>',n:'kırmızı daire'},
  {c:'#1c7ed6',f:392,s:'<rect x="28" y="28" width="44" height="44" rx="6"/>',n:'mavi kare'},
  {c:'#2f9e44',f:440,s:'<path d="M50 24L76 72H24Z"/>',n:'yeşil üçgen'},
  {c:'#f2b800',f:523,s:'<path d="M50 22l8 18 19 2-14 13 4 19-17-10-17 10 4-19-14-13 19-2z"/>',n:'sarı yıldız'},
  {c:'#8e44ad',f:587,s:'<path d="M50 22L78 50 50 78 22 50Z"/>',n:'mor elmas'},
  {c:'#e8590c',f:659,s:'<path d="M50 76C22 58 24 30 40 30c6 0 10 5 10 8 0-3 4-8 10-8 16 0 18 28-10 46Z"/>',n:'turuncu kalp'}
];
let S=null,lvl='yetiskin',busy=false,GEN=0;
const wait=ms=>new Promise(r=>setTimeout(r,ms));
function intro(){
  const kid=lvl==='cocuk';
  $('sr-intro').innerHTML=`<svg viewBox="0 0 100 100" aria-hidden="true"><rect width="100" height="100" rx="24" fill="#d6336c"/><rect x="18" y="18" width="30" height="30" rx="8" fill="#ffc93c"/><rect x="52" y="18" width="30" height="30" rx="8" fill="#fff"/><rect x="18" y="52" width="30" height="30" rx="8" fill="#fff"/><rect x="52" y="52" width="30" height="30" rx="8" fill="#fff"/></svg>
  <h2>Sıra Hatırla</h2><p>Düğmeler sırayla yanacak. İzle, sonra aynı sırayla dokun. Her turda sıra bir adım uzar${kid?'. Bir kez yanılma hakkın var.':' ve hızlanır.'}</p>
  <p class="note">${Hub.getBest('sr-'+lvl)!=null?`Rekorun: ${Hub.getBest('sr-'+lvl)} adım`:''}</p><button type="button" class="alt" id="sr-go">Başla</button>`;
  $('sr-go').addEventListener('click',start);
  $('sr-intro').classList.remove('hide');$('sr-play').classList.add('hide');
}
function start(){
  const kid=lvl==='cocuk',n=kid?4:6;
  S={n,seq:[],at:0,life:kid?1:0,over:false,gen:++GEN};
  $('sr-intro').classList.add('hide');$('sr-play').classList.remove('hide');
  $('sr-pads').style.setProperty('--cols',n===4?2:3);
  $('sr-pads').innerHTML=PADS.slice(0,n).map((p,i)=>`<button type="button" class="pad" data-i="${i}" style="--pc:${p.c}" aria-label="${p.n}"><svg viewBox="0 0 100 100" fill="#fff" aria-hidden="true">${p.s}</svg></button>`).join('');
  $('sr-best').textContent=Hub.getBest('sr-'+lvl)||0;
  SFX.click();setTimeout(()=>round(true),500);
}
function hud(){$('sr-len').textContent=S.seq.length;$('sr-life').textContent=lvl==='cocuk'?(S.life?'1':'0'):'–'}
function state(t,on){const el=$('sr-state');el.textContent=t;el.className='rule'+(on?' mean':'')}
function light(i,ms){
  const b=$('sr-pads').children[i];if(!b)return;
  b.classList.add('lit');tone(PADS[i].f,0,Math.min(.45,ms/1000),'triangle',.2);
  setTimeout(()=>b.classList.remove('lit'),ms);
}
async function round(add){
  const g=S.gen;
  if(add)S.seq.push(Math.floor(Math.random()*S.n));
  S.at=0;busy=true;hud();state('İzle…',false);
  $('sr-pads').classList.add('watch');
  const len=S.seq.length,on=Math.max(260,620-len*28),gap=Math.max(110,240-len*10);
  await wait(450);
  for(const i of S.seq){if(!S||S.gen!==g||!Hub.active('sira'))return;light(i,on);await wait(on+gap)}
  if(!S||S.gen!==g)return;
  busy=false;$('sr-pads').classList.remove('watch');state('Sıra sende!',true);
}
function press(i){
  if(!S||S.over||busy)return;
  light(i,220);
  if(i===S.seq[S.at]){
    S.at++;
    if(S.at===S.seq.length){busy=true;state('Harika!',false);setTimeout(()=>{if(S&&!S.over)round(true)},650)}
    return;
  }
  SFX.bad();const b=$('sr-pads').children[i];b.classList.remove('shake');void b.offsetWidth;b.classList.add('shake');
  if(S.life>0){S.life--;busy=true;hud();state('Yanlış! Bir daha izle.',false);setTimeout(()=>{if(S&&!S.over)round(false)},900);return}
  end();
}
function end(){
  S.over=true;busy=true;
  const reached=S.seq.length-1,{better,old}=best('sr-'+lvl,reached,false),kid=lvl==='cocuk';
  Hub.finish('sira',{win:reached>=(kid?5:8),score:reached,xp:reached*reached*0.6+5,label:`${reached} adım`,flags:reached>=12?['sr12']:[],
    title:better&&old!=null&&reached>0?'Yeni rekor!':'Oyun bitti',sub:old!=null&&!better?`Rekorun: ${old} adım`:reached>=8?'Müthiş bir hafıza!':'Her denemede daha iyi olacaksın.',
    stats:[[reached,'adım'],[Math.max(reached,old||0),'rekor']],again:start});
}
$('sr-pads').addEventListener('pointerdown',e=>{const b=e.target.closest('.pad');if(b){e.preventDefault();Hub.audio();press(+b.dataset.i)}});
$('sr-pads').addEventListener('keydown',e=>{if((e.key==='Enter'||e.key===' ')&&e.target.closest('.pad')){e.preventDefault();press(+e.target.dataset.i)}});
document.addEventListener('keydown',e=>{if(!Hub.active('sira')||!S||S.over)return;const n=+e.key;if(n>=1&&n<=S.n){e.preventDefault();press(n-1)}});
Hub.register('sira',{enter(level){const ch=lvl!==level;lvl=level;if(!S||S.over||ch){GEN++;S=null;intro()}},leave(){GEN++;S=null;busy=false}});
}
