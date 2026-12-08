// Anagram: karışık harflerden kelimeyi bul; 90 saniye, kelimeler gittikçe uzar
{
const $=id=>document.getElementById(id);
const {SFX,best,shuffle}=Hub;
const root=$('g-anagram');
root.innerHTML=`<div id="an-intro"></div>
<div id="an-play" class="hide">
  <div class="hud"><div><b id="an-s">0</b>kelime</div><div><b id="an-p">0</b>puan</div><div><b id="an-t">90</b>saniye</div></div>
  <div id="an-ans" class="antiles"></div>
  <div id="an-pool" class="antiles"></div>
  <p class="msg" id="an-msg" aria-live="polite"></p>
  <div class="row"><button type="button" class="ghost" id="an-mix">Karıştır</button><button type="button" class="ghost" id="an-hint">İpucu</button><button type="button" class="ghost" id="an-skip">Pas</button></div>
  <p class="note">Harflere sırayla dokun. Yanlış harfi geri almak için üstteki harfe dokun. Pas 5 saniye, ipucu 1 puan götürür.</p>
</div>`;
const TIME=90;
const tr=s=>s.toLocaleUpperCase('tr');
const DICT=new Set([...window.SOZLUK,...Object.values(window.KELIMELER).flatMap(s=>s.split(/\s+/))].map(tr).filter(w=>/^[A-ZÇĞIİÖŞÜ]{3,}$/.test(w)));
// fiil kökleri yerine isimler: Beş Harf listeleri ve sözlükteki 4+ harfliler
const NOUNS=[...new Set([...Object.values(window.KELIMELER).flatMap(s=>s.split(/\s+/)),...window.SOZLUK.filter(w=>w.length>=4)].map(tr))].filter(w=>/^[A-ZÇĞIİÖŞÜ]+$/.test(w));
let lvl='yetiskin',A=null,timer=null;
const sorted=w=>[...w].sort().join('');
function intro(){
  Hub.intro($('an-intro'),{id:'anagram',title:'Anagram',text:`Harfleri karışık bir kelime gelecek. Doğru sıraya dizip kelimeyi bul! ${TIME} saniyede bulabildiğin kadar kelime bul; buldukça kelimeler uzar.`,best:Hub.getBest('an-'+lvl)!=null?Hub.getBest('an-'+lvl)+' puan':null,start});
  $('an-intro').classList.remove('hide');$('an-play').classList.add('hide');
}
function start(){
  A={s:0,p:0,left:TIME,over:false,used:new Set()};
  $('an-intro').classList.add('hide');$('an-play').classList.remove('hide');
  next();clearInterval(timer);timer=setInterval(tick,1000);hud();
}
function hud(){$('an-s').textContent=A.s;$('an-p').textContent=A.p;$('an-t').textContent=Math.max(0,A.left)}
function tick(){if(!A||A.over||!Hub.active('anagram'))return;A.left--;hud();if(A.left<=5&&A.left>0)Hub.tone(1100,0,.04,'square',.05);if(A.left<=0)end()}
function next(){
  const kid=lvl==='cocuk',len=kid?(A.s<6?4:5):Math.min(7,5+Math.floor(A.s/4));
  const pool=NOUNS.filter(w=>w.length===len&&!A.used.has(w));
  const w=pool[Math.floor(Math.random()*pool.length)]||NOUNS[0];A.used.add(w);
  let mix;do mix=shuffle([...w]);while(mix.join('')===w&&new Set(w).size>1);
  A.word=w;A.pool=mix.map((ch,i)=>({ch,i}));A.ans=[];A.fixed=0;draw();msg('','');
}
function draw(){
  $('an-ans').innerHTML=A.word.split('').map((_,i)=>{const t=A.ans[i];return `<button type="button" class="ant ans${t?'':' empty'}${i<A.fixed?' fix':''}" data-a="${i}">${t?t.ch:''}</button>`}).join('');
  $('an-pool').innerHTML=A.pool.map(t=>`<button type="button" class="ant${A.ans.includes(t)?' gone':''}" data-p="${t.i}">${t.ch}</button>`).join('');
}
function msg(t,c){$('an-msg').textContent=t;$('an-msg').className='msg'+(c?' '+c:'')}
function put(t){
  if(A.ans.includes(t)||A.ans.length>=A.word.length)return;
  A.ans.push(t);SFX.click();draw();
  if(A.ans.length===A.word.length)check();
}
function check(){
  const w=A.ans.map(t=>t.ch).join('');
  if(w===A.word||(DICT.has(w)&&sorted(w)===sorted(A.word))){
    A.s++;const g=w.length*2-1;A.p+=g;SFX.ok();msg(`${w}: +${g} puan`,'ok');hud();
    $('an-ans').classList.add('pop');setTimeout(()=>{$('an-ans').classList.remove('pop');if(!A.over)next()},450);
  }else{
    SFX.bad();msg('Olmadı, tekrar dene.','bad');const el=$('an-ans');el.classList.remove('shake');void el.offsetWidth;el.classList.add('shake');
    setTimeout(()=>{if(!A||A.over)return;A.ans=A.ans.slice(0,A.fixed);draw()},420);
  }
}
$('an-pool').addEventListener('click',e=>{const b=e.target.closest('[data-p]');if(!b||!A||A.over)return;put(A.pool.find(t=>t.i===+b.dataset.p))});
$('an-ans').addEventListener('click',e=>{const b=e.target.closest('[data-a]');if(!b||!A||A.over)return;const i=+b.dataset.a;if(i<A.fixed||i>=A.ans.length)return;A.ans.splice(i,1);SFX.click();draw()});
$('an-mix').addEventListener('click',()=>{if(!A||A.over)return;shuffle(A.pool);SFX.flip();draw()});
$('an-skip').addEventListener('click',()=>{if(!A||A.over)return;A.left-=5;hud();msg(`Kelime: ${A.word}`,'');SFX.bad();if(A.left<=0)return end();setTimeout(()=>{if(A&&!A.over)next()},700)});
$('an-hint').addEventListener('click',()=>{
  if(!A||A.over||A.fixed>=A.word.length-1)return;
  // doğru ilk harfleri yerine koy
  A.ans=A.ans.slice(0,A.fixed);const ch=A.word[A.fixed],t=A.pool.find(t=>t.ch===ch&&!A.ans.includes(t));
  A.ans.push(t);A.fixed++;A.p=Math.max(0,A.p-1);hud();SFX.flip();draw();
});
document.addEventListener('keydown',e=>{
  if(!Hub.active('anagram')||!A||A.over||e.ctrlKey||e.metaKey)return;const k=Hub.keyOf(e);if(!k)return;e.preventDefault();
  if(k==='DEL'){if(A.ans.length>A.fixed){A.ans.pop();draw()}return}
  if(k==='ENTER')return;
  const t=A.pool.find(t=>t.ch===k&&!A.ans.includes(t));if(t)put(t);
});
function end(){
  if(A.over)return;A.over=true;clearInterval(timer);
  const {better,old}=best('an-'+lvl,A.p,false);
  Hub.finish('anagram',{win:A.s>=(lvl==='cocuk'?5:8),score:A.s,xp:A.p*1.2+5,label:`${A.s} kelime`,flags:[],
    title:better&&old!=null&&A.p?'Yeni rekor!':'Süre doldu!',sub:old!=null&&!better?`Rekorun: ${old} puan`:`Son kelime: ${A.word}`,
    stats:[[A.s,'kelime'],[A.p,'puan']],again:start});
}
Hub.register('anagram',{enter(level){const ch=lvl!==level;lvl=level;if(!A||A.over||ch){clearInterval(timer);A=null;intro()}},leave(){clearInterval(timer);A=null}});
}
