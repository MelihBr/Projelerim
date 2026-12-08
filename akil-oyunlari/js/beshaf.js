// Beş Harf: gizli kelimeyi 6 denemede bul. Günün kelimesi herkes için aynıdır.
{
const $=id=>document.getElementById(id);
const {store,SFX,esc}=Hub;
const TRIES=6;
const LIST={};
for(const n of[4,5])LIST[n]=[...new Set(window.KELIMELER[n].split(/\s+/).filter(w=>[...w].length===n))];
let B=null,kb=null,modeSel=store.get('bh-mode','daily'),lvl='yetiskin';

const len=()=>lvl==='cocuk'?4:5;
function dailyWord(n){
  // listeyi tarihten bağımsız sabit bir sırayla karıştır, günü bu sıradan seç
  const r=Hub.rng(424242+n),a=LIST[n].slice();
  for(let i=a.length-1;i>0;i--){const j=Math.floor(r()*(i+1));[a[i],a[j]]=[a[j],a[i]]}
  return a[Hub.dayNo()%a.length];
}
function score(guess,ans){
  const g=[...guess],a=[...ans],res=Array(g.length).fill('x'),left={};
  g.forEach((ch,i)=>{if(ch===a[i])res[i]='g';else left[a[i]]=(left[a[i]]||0)+1});
  g.forEach((ch,i)=>{if(res[i]!=='g'&&left[ch]){res[i]='y';left[ch]--}});
  return res;
}
function start(m){
  modeSel=m||modeSel;store.set('bh-mode',modeSel);
  const n=len();
  for(const b of $('bh-modes').children)b.setAttribute('aria-pressed',b.dataset.m===modeSel);
  if(modeSel==='daily'){
    const word=dailyWord(n);let d=store.get('bh-daily',null);
    if(!d||d.date!==Hub.dkey()||d.len!==n)d={date:Hub.dkey(),len:n,guesses:[],done:false,win:false,tries:0};
    B={word,guesses:d.guesses.slice(),cur:'',done:d.done,daily:true,n};
  }else{
    B={word:LIST[n][Math.floor(Math.random()*LIST[n].length)],guesses:[],cur:'',done:false,daily:false,n};
  }
  $('bh-board').innerHTML=Array.from({length:TRIES},()=>`<div class="bhr" style="--len:${n}">${'<div class="bhc"></div>'.repeat(n)}</div>`).join('');
  kb.reset();B.open=[];$('bh-hint').disabled=B.done;
  B.guesses.forEach((g,i)=>paintRow(i,g,false));
  msg(B.done?(B.guesses.includes(B.word)?`Bugünkü kelimeyi buldun: ${B.word}. Yarın yeni kelime!`:`Bugünkü kelime ${B.word} idi. Yarın yeni kelime!`):modeSel==='daily'?'Günün kelimesi: herkes aynı kelimeyi arıyor.':'Serbest oyun: istediğin kadar oyna.','');
  drawCur();
}
function msg(t,c){$('bh-msg').textContent=t;$('bh-msg').className='msg '+(c||'')}
function paintRow(i,g,anim){
  const res=score(g,B.word),cells=$('bh-board').children[i].children;
  [...g].forEach((ch,k)=>{const c=cells[k];c.textContent=ch;c.className='bhc '+res[k];c.style.animationDelay=anim?`${k*.12}s`:'0s'});
  [...g].forEach((ch,k)=>{const b=document.querySelector(`#bh-kb [data-k="${ch}"]`);if(!b)return;
    const r=res[k],has=b.classList.contains('g')?'g':b.classList.contains('y')?'y':b.classList.contains('x')?'x':'';
    if(r==='g'||(r==='y'&&has!=='g')||(r==='x'&&!has))kb.mark(ch,r)});
}
function drawCur(){
  const i=B.guesses.length;if(i>=TRIES||B.done)return;
  const cells=$('bh-board').children[i].children,ch=[...B.cur];
  for(let k=0;k<B.n;k++){cells[k].textContent=ch[k]||'';cells[k].className='bhc'+(ch[k]?' f':'')}
}
function key(k){
  if(!B||B.done)return;
  if(k==='DEL'){B.cur=[...B.cur].slice(0,-1).join('');drawCur();return}
  if(k==='ENTER'){
    if([...B.cur].length<B.n){const r=$('bh-board').children[B.guesses.length];r.classList.remove('shake');void r.offsetWidth;r.classList.add('shake');msg(`${B.n} harf yazmalısın.`,'bad');SFX.bad();return}
    const g=B.cur;B.guesses.push(g);B.cur='';paintRow(B.guesses.length-1,g,true);SFX.flip();
    const win=g===B.word,over=win||B.guesses.length>=TRIES;
    if(B.daily)store.set('bh-daily',{date:Hub.dkey(),len:B.n,guesses:B.guesses,done:over,win,tries:B.guesses.length});
    if(over){B.done=true;$('bh-hint').disabled=true;setTimeout(()=>end(win),B.n*120+450)}else msg(B.open&&B.open.length?`İpucu: ${B.open.map(j=>`${j+1}. harf ${[...B.word][j]}`).join(', ')}`:'','');
    return;
  }
  if([...B.cur].length<B.n){B.cur+=k;SFX.click();drawCur()}
}
function end(win){
  const t=B.guesses.length;
  msg(win?['Dâhice!','Muhteşem!','Harika!','Çok iyi!','Güzel!','Son anda!'][t-1]:`Kelime: ${B.word}`,win?'ok':'bad');
  const share=`Akıl Oyunları · ${B.daily?'Günün kelimesi':'Beş Harf'} ${win?t:'X'}/${TRIES}\n`+B.guesses.map(g=>score(g,B.word).map(r=>r==='g'?'🟩':r==='y'?'🟨':'⬜').join('')).join('\n');
  Hub.finish('bes-harf',{win,xp:win?(TRIES+1-t)*8+10+(B.daily?15:0):5,label:win?`${t}/6`:'X/6',flags:win&&t<=2?['bh2']:[],
    title:win?`${t}. denemede buldun!`:'Bu sefer olmadı',sub:`Kelime: ${B.word}`,
    stats:[[win?t:'–','deneme'],[B.daily?'Günlük':'Serbest','mod']],
    again:()=>start('free')});
  // sonucu paylaşmak için panoya kopyala düğmesi
  const n=$('sh-notes');const li=document.createElement('li');const b=document.createElement('button');
  b.type='button';b.className='ghost';b.textContent='Sonucu kopyala';b.style.marginTop='8px';
  b.addEventListener('click',()=>{navigator.clipboard&&navigator.clipboard.writeText(share).then(()=>{b.textContent='Kopyalandı'},()=>{b.textContent='Kopyalanamadı'})});
  li.appendChild(b);n.appendChild(li);
}
kb=Hub.keyboard($('bh-kb'),key,{enter:'Tamam'});
$('bh-modes').addEventListener('click',e=>{const b=e.target.closest('.seg');if(b){SFX.click();start(b.dataset.m)}});
document.addEventListener('keydown',e=>{if(!Hub.active('bes-harf')||e.target.matches('input,textarea,select'))return;const k=Hub.keyOf(e);if(k){e.preventDefault();key(k)}});
// joker: henüz yeşil bulunmamış bir harfin yerini gösterir
$('bh-hint').addEventListener('click',()=>{
  if(!B||B.done)return;const a=[...B.word];
  const found=new Set();B.guesses.forEach(g=>[...g].forEach((ch,i)=>{if(ch===a[i])found.add(i)}));
  const left=a.map((_,i)=>i).filter(i=>!found.has(i)&&!B.open.includes(i));
  if(!left.length){msg('Bütün harflerin yerini zaten biliyorsun!','');return}
  if(!Hub.useJoker())return;
  const i=left[Math.floor(Math.random()*left.length)];B.open.push(i);
  msg(`İpucu: ${B.open.sort((x,y)=>x-y).map(j=>`${j+1}. harf ${a[j]}`).join(', ')}`,'');
});
Hub.register('bes-harf',{
  enter(level){lvl=level;if(store.get('bh-want-daily',false)){store.set('bh-want-daily',false);modeSel='daily'}start()},
  leave(){}
});
}
