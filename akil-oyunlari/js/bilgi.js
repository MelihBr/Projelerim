// Bil Bakalım: dört şıklı bilgi yarışması; Passaparola soru bankasından 10 soru
{
const $=id=>document.getElementById(id);
const {SFX,best,shuffle,esc}=Hub;
const root=$('g-bilgi');
root.innerHTML=`<div id="bb-intro"></div>
<div id="bb-play" class="hide">
  <div class="hud"><div><b id="bb-n">1/10</b>soru</div><div><b id="bb-s">0</b>doğru</div><div><b id="bb-p">0</b>puan</div></div>
  <div class="timer"><i id="bb-bar"></i></div>
  <div class="bbq"><span class="sktag" id="bb-cat"></span><p id="bb-q"></p></div>
  <div id="bb-opts"></div>
  <div class="row"><button type="button" class="ghost" id="bb-joker">Yarı yarıya joker</button></div>
</div>`;
const CAT={H:'Günlük hayat',G:'Genel kültür',C:'Coğrafya',T:'Tarih',B:'Bilim',S:'Spor',E:'Sanat ve edebiyat',Y:'Yemek',D:'Doğa ve hayvanlar'};
const nice=s=>s.toLocaleLowerCase('tr').split(' ').map(w=>w?w[0].toLocaleUpperCase('tr')+w.slice(1):w).join(' ');
const ALL=window.SORULAR.split('\n').map(l=>l.split('|')).filter(p=>p.length===4&&CAT[p[0]]).map(([c,,q,a])=>({c,q:q.trim(),a:nice(a.split('/')[0].trim())}));
let lvl='yetiskin',B=null,timer=null;
function intro(){
  Hub.intro($('bb-intro'),{id:'bilgi',title:'Bil Bakalım',text:`10 soru, her birinde dört şık. Ne kadar hızlı bilirsen o kadar çok puan! Bir kez yarı yarıya jokerin var. ${lvl==='cocuk'?'Sorular günlük hayat, doğa, yemek ve genel kültürden.':'Sorular bütün kategorilerden.'}`,best:Hub.getBest('bb-'+lvl)!=null?Hub.getBest('bb-'+lvl)+' puan':null,start});
  $('bb-intro').classList.remove('hide');$('bb-play').classList.add('hide');
}
function start(){
  const cats=lvl==='cocuk'?['H','D','Y','G']:Object.keys(CAT);
  const pool=shuffle(ALL.filter(x=>cats.includes(x.c)));
  const qs=[];const seen=new Set();
  for(const x of pool){if(seen.has(x.a))continue;seen.add(x.a);qs.push(x);if(qs.length===10)break}
  B={qs,i:0,s:0,p:0,joker:true,over:false,lock:false};
  $('bb-intro').classList.add('hide');$('bb-play').classList.remove('hide');
  ask();
}
function ask(){
  const x=B.qs[B.i],same=ALL.filter(y=>y.c===x.c&&y.a!==x.a);
  // benzer uzunlukta yanlış şıklar
  const near=shuffle(same.filter(y=>Math.abs(y.a.length-x.a.length)<=4));
  const wrong=[];for(const y of [...near,...shuffle(same)])if(!wrong.includes(y.a)&&y.a!==x.a){wrong.push(y.a);if(wrong.length===3)break}
  B.opts=shuffle([x.a,...wrong]);B.ans=B.opts.indexOf(x.a);B.lock=false;
  $('bb-n').textContent=`${B.i+1}/10`;$('bb-s').textContent=B.s;$('bb-p').textContent=B.p;
  $('bb-cat').textContent=CAT[x.c];$('bb-cat').style.setProperty('--c','var(--game)');
  $('bb-q').textContent=x.q;
  $('bb-opts').innerHTML=B.opts.map((o,i)=>`<button type="button" class="bbo" data-i="${i}"><b>${'ABCD'[i]}</b>${esc(o)}</button>`).join('');
  $('bb-joker').disabled=!B.joker;
  const T=lvl==='cocuk'?30:20;B.t0=Date.now();B.T=T;
  const bar=$('bb-bar');bar.style.transition='none';bar.style.width='100%';void bar.offsetWidth;bar.style.transition=`width ${T}s linear`;bar.style.width='0%';
  clearTimeout(timer);timer=setTimeout(()=>pick(-1),T*1000);
}
function pick(i){
  if(!B||B.lock||B.over)return;B.lock=true;clearTimeout(timer);
  const els=$('bb-opts').children,ok=i===B.ans;
  $('bb-bar').style.transition='none';
  els[B.ans].classList.add('hit');
  if(ok){const left=Math.max(0,B.T-(Date.now()-B.t0)/1000);const g=5+Math.round(left/B.T*5);B.s++;B.p+=g;SFX.ok()}
  else{if(i>=0)els[i].classList.add('miss');SFX.bad()}
  $('bb-s').textContent=B.s;$('bb-p').textContent=B.p;
  setTimeout(()=>{if(!B)return;B.i++;if(B.i>=B.qs.length)end();else ask()},ok?900:1600);
}
function end(){
  B.over=true;clearTimeout(timer);
  const {better,old}=best('bb-'+lvl,B.p,false);
  Hub.finish('bilgi',{win:B.s>=(lvl==='cocuk'?6:7),score:B.s,xp:B.s*4+B.p/5,label:`${B.s}/10 doğru`,flags:B.s===10?['bb10']:[],
    title:B.s===10?'Hepsini bildin!':B.s>=7?'Çok iyi!':B.s>=5?'Fena değil!':'Bir dahaki sefere!',sub:better&&old!=null?'Yeni rekor!':old!=null?`Rekorun: ${old} puan`:'',
    stats:[[`${B.s}/10`,'doğru'],[B.p,'puan']],again:start});
}
$('bb-opts').addEventListener('click',e=>{const b=e.target.closest('.bbo');if(b)pick(+b.dataset.i)});
$('bb-joker').addEventListener('click',()=>{
  if(!B||B.lock||!B.joker)return;B.joker=false;$('bb-joker').disabled=true;SFX.flip();
  const els=$('bb-opts').children,w=shuffle([0,1,2,3].filter(i=>i!==B.ans)).slice(0,2);
  for(const i of w){els[i].disabled=true;els[i].classList.add('gone')}
});
Hub.register('bilgi',{enter(level){const ch=lvl!==level;lvl=level;if(!B||B.over||ch){clearTimeout(timer);B=null;intro()}},leave(){clearTimeout(timer);B=null}});
}
