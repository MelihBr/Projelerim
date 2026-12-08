{
const LET="ABCÇDEFGHIİJKLMNOÖPRSŞTUÜVYZ".split('');
const CATS=[["H","Günlük hayat","#4f6b8a"],["G","Genel kültür","#8a5a9e"],["C","Coğrafya","#1f8a8a"],["T","Tarih","#b5651d"],["B","Bilim","#2f6fd0"],["S","Spor","#d0402f"],["E","Sanat ve edebiyat","#c03a7a"],["Y","Yemek","#c07c00"],["D","Doğa ve hayvanlar","#3c8f3c"],["M","Müzik","#0f8b8d"],["V","Vücut ve sağlık","#d6336c"],["A","Atasözü ve deyimler","#7048e8"],["P","Meslekler","#9c5b2e"],["N","Teknoloji ve icatlar","#364fc7"],["L","Kelime bilgisi","#2b8a3e"],["K","Senin soruların","#5b1640"]];
const CAT=Object.fromEntries(CATS.map(c=>[c[0],{n:c[1],c:c[2]}]));
const $=id=>document.getElementById(id);
const up=s=>s.trim().toLocaleUpperCase('tr').replace(/\s+/g,' ');
const norm=s=>up(s).replace(/Â/g,'A').replace(/Î/g,'İ').replace(/Û/g,'U').replace(/[^A-ZÇĞIİÖŞÜ]/g,'');
const flat=s=>s.replace(/Ç/g,'C').replace(/Ğ/g,'G').replace(/[Iİ]/g,'I').replace(/Ö/g,'O').replace(/Ş/g,'S').replace(/Ü/g,'U');
function lev(a,b){const d=Array.from({length:b.length+1},(_,i)=>i);for(let i=1;i<=a.length;i++){let p=d[0];d[0]=i;for(let j=1;j<=b.length;j++){const t=d[j];d[j]=Math.min(d[j]+1,d[j-1]+1,p+(a[i-1]===b[j-1]?0:1));p=t}}return d[b.length]}
function matches(ans,v){const A=flat(norm(ans)),V=flat(v);if(norm(ans)===v||A===V)return true;const tol=A.length>=10?2:A.length>=6?1:0;return tol>0&&lev(A,V)<=tol}
const esc=s=>String(s).replace(/[&<>"']/g,ch=>'&#'+ch.charCodeAt(0)+';');
const store={get(k,d){try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set(k,v){try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};

// soru bankası (sorular.js)
const BANK=(window.SORULAR||'').split('\n').map(l=>l.split('|').map(s=>s.trim())).filter(p=>p.length===4&&LET.includes(p[1]))
  .map(([k,L,q,a])=>({k,L,q,a:a.split('/').map(up),id:L+'|'+q}));
let custom=[];

// --- ses efektleri: Web Audio ile üretilir, dosya gerekmez
// ses açma/kapama ve AudioContext ana menüde (Hub) tutulur
const audio=()=>Hub.audio();
function tone(f,start,dur,type='sine',vol=.18,slide){
  const c=audio();if(!c)return;const t=c.currentTime+start,o=c.createOscillator(),g=c.createGain();
  o.type=type;o.frequency.setValueAtTime(f,t);if(slide)o.frequency.exponentialRampToValueAtTime(slide,t+dur);
  g.gain.setValueAtTime(0.0001,t);g.gain.exponentialRampToValueAtTime(vol,t+.015);g.gain.exponentialRampToValueAtTime(0.0001,t+dur);
  o.connect(g).connect(c.destination);o.start(t);o.stop(t+dur+.05);
}
const SFX={
  start(){[523,659,784,1047].forEach((f,i)=>tone(f,i*.09,.18,'triangle',.16))},
  ok(){tone(880,0,.12,'triangle',.2);tone(1320,.09,.22,'triangle',.18)},
  bad(){tone(220,0,.32,'sawtooth',.12,140);tone(160,.05,.3,'square',.06,110)},
  pas(){tone(600,0,.16,'sine',.14,320)},
  tick(){tone(1200,0,.05,'square',.06)},
  end(win){(win?[523,659,784,1047,1319]:[392,349,330,262]).forEach((f,i)=>tone(f,i*.13,.3,'triangle',.16))}
};

// --- kategoriler
let sel=new Set(store.get('pp-cats',CATS.filter(c=>c[0]!=='K').map(c=>c[0])));
if(!store.get('pp-cats-v2',false)){'MVAPNL'.split('').forEach(k=>sel.add(k));store.set('pp-cats-v2',true);store.set('pp-cats',[...sel])}
if(!store.get('pp-cats-h',false)){sel.add('H');store.set('pp-cats-h',true);store.set('pp-cats',[...sel])}
function drawCats(){
  $('cats').innerHTML=CATS.filter(c=>c[0]!=='K'||custom.length).map(([k,n,c])=>{
    return `<button type="button" class="chip" data-k="${k}" style="--c:${c}" aria-pressed="${sel.has(k)}"><i></i>${n}</button>`}).join('');
  const pool=BANK.filter(x=>sel.has(x.k));
  const missing=LET.filter(L=>!pool.some(x=>x.L===L)&&!(sel.has('K')&&custom.some(x=>x.L===L)));
  $('catN').textContent=!sel.size?'Kategori seçmezsen bütün sorular karışık gelir.'
    :missing.length?`${missing.join(', ')} harfleri için seçtiğin kategorilerde soru olmadığından diğer kategorilerden sorulacak.`:'';
}
const saveCats=()=>{store.set('pp-cats',[...sel]);drawCats()};
$('cats').addEventListener('click',e=>{const b=e.target.closest('.chip');if(!b)return;const k=b.dataset.k;sel.has(k)?sel.delete(k):sel.add(k);saveCats()});
$('all').addEventListener('click',()=>{sel=new Set(CATS.map(c=>c[0]));saveCats()});
$('none').addEventListener('click',()=>{sel=new Set();saveCats()});

let hadCustom=false;
function readCustom(){
  custom=[];let bad=0;
  for(const line of $('custom').value.split('\n')){
    if(!line.trim())continue;
    const p=line.split('|').map(s=>s.trim()),L=up(p[0]||'');
    if(p.length<3||!LET.includes(L)||!p[1]||!p[2]){bad++;continue}
    custom.push({k:'K',L,q:p[1],a:p[2].split('/').map(up),id:'K|'+L+'|'+p[1]});
  }
  $('cmsg').textContent=custom.length||bad?`${custom.length} soru okundu${bad?`, ${bad} satır anlaşılamadı`:''}.`:'';
  store.set('pp-custom',$('custom').value);
  if(custom.length&&!hadCustom)sel.add('K');
  hadCustom=custom.length>0;drawCats();
}
$('custom').addEventListener('input',readCustom);

// --- soru seçimi: son oyunlarda sorulanları mümkün olduğunca tekrar sorma
let force=null; // haftanın teması turunda tek kategori
function choose(L,seen){
  const mine=!force&&sel.has('K')?custom.filter(x=>x.L===L):[];
  let pool=mine.length?mine:BANK.filter(x=>x.L===L&&(force?x.k===force:(sel.size===0||sel.has(x.k))));
  if(!pool.length)pool=BANK.filter(x=>x.L===L);
  const fresh=pool.filter(x=>!seen.has(x.id));
  const from=fresh.length?fresh:pool;
  return from[Math.floor(Math.random()*from.length)];
}
function remember(ids){
  const seen=store.get('pp-seen',[]).filter(id=>!ids.includes(id)).concat(ids);
  store.set('pp-seen',seen.slice(-400));
}

let st=null,timer=null;
// --- sesli okuma ve sesle cevap
// Claude sanat eserinin içinde mikrofon yalnızca "dictation" yeteneğiyle açılır; tarayıcının kendi
// konuşma tanıması orada engellidir. Doğal (Claude) ses konuşurken mikrofon dinleyemez, bu yüzden
// doğal seste "bas-konuş" kullanılır: Boşluk tuşu ya da Konuş düğmesi, cevaptan sonra mikrofon kapanır.
const NAMES={A:'a',B:'be',C:'ce',Ç:'çe',D:'de',E:'e',F:'fe',G:'ge',H:'he',I:'ı',İ:'i',J:'je',K:'ke',L:'le',M:'me',N:'ne',O:'o',Ö:'ö',P:'pe',R:'re',S:'se',Ş:'şe',T:'te',U:'u',Ü:'ü',V:'ve',Y:'ye',Z:'ze'};
const CVOICES=[['buttery','Yumuşak'],['airy','Hafif'],['glassy','Berrak'],['rounded','Tok']];
let tts=null,dic=null,ready=false,speaking=false,lastSpoke=0,wantMic=false,rec=null,micOn=false,taken=false;
const inFrame=(()=>{try{return window.top!==window}catch(e){return true}})()||!!window.claude;
const SR=inFrame?null:(window.SpeechRecognition||window.webkitSpeechRecognition);
const synth=window.speechSynthesis,NV=window.NativeVoice||null;
function devVoices(){
  try{const q=v=>/natural|neural|online|premium|enhanced|google/i.test(v.name)?0:1;
    const seen=new Set();
    return (synth?synth.getVoices():[]).filter(v=>/^tr/i.test(v.lang)).sort((a,b)=>q(a)-q(b)).filter(v=>!seen.has(v.name)&&seen.add(v.name))}catch(e){return []}
}
function fillVoices(){
  const keep=store.get('pp-voice',''),opts=[];
  if(tts)CVOICES.forEach(([k,n])=>opts.push([`c:${k}`,`Doğal ses: ${n}`]));
  devVoices().forEach(v=>opts.push([`d:${v.voiceURI}`,`Cihaz sesi: ${v.name}`]));
  if(!opts.length)opts.push(['d:','Cihaz sesi']);
  $('optVoice').innerHTML=opts.map(([v,n])=>`<option value="${esc(v)}">${esc(n)}</option>`).join('');
  $('optVoice').value=opts.some(o=>o[0]===keep)?keep:opts[0][0];
}
if(synth&&synth.addEventListener)synth.addEventListener('voiceschanged',fillVoices);
$('optRead').checked=store.get('pp-read',true);
$('optRate').value=String(store.get('pp-rate',1.3));
$('optMic').checked=store.get('pp-mic',false);
$('optRead').addEventListener('change',()=>{store.set('pp-read',$('optRead').checked);if(!$('optRead').checked)hush();micUI()});
$('optRate').addEventListener('change',()=>store.set('pp-rate',+$('optRate').value));
$('optVoice').addEventListener('change',()=>{store.set('pp-voice',$('optVoice').value);micUI()});
$('optMic').addEventListener('change',()=>{store.set('pp-mic',$('optMic').checked);if(!$('optMic').checked)micStop();micUI()});
$('try').addEventListener('click',()=>say('Merhaba! Be ile başlar. Yufka katları arasında cevizle yapılan şerbetli tatlı.',true));

const natural=()=>$('optRead').checked&&$('optVoice').value.startsWith('c:')&&!!tts;
const ptt=()=>natural()&&!!dic; // bas-konuş
function micAvailable(){return !!(dic||SR)}
function micUI(){
  const ok=micAvailable();
  $('optMic').disabled=!ok;$('micOpt').style.opacity=ok?'':'.5';
  $('micNote').textContent=!ok&&inFrame&&!ready?'Mikrofon hazırlanıyor…'
    :!ok?'Sesle cevap bu görünümde kullanılamıyor. Claude içinde Chrome ya da Edge sekmesinde veya Claude masaüstü uygulamasının ana penceresinde çalışır; yazarak oynamaya devam edebilirsin.'
    :ptt()?'Doğal ses okurken mikrofon dinleyemez: cevap vermek için Boşluk tuşuna bas ya da Konuş düğmesine tıkla, sonra söyle. “Pas” ve “tekrar” da diyebilirsin.'
    :'Mikrofon oyun boyunca açık kalır; cevabını söyle, “pas” deyince pas geçer, “tekrar” deyince soru yeniden okunur.';
  $('mic').classList.toggle('hide',!ok||!st||!$('optMic').checked);
  micState(micOn);
}
function hush(){try{NV&&NV.stopSpeak&&NV.stopSpeak()}catch(e){}try{synth&&synth.cancel()}catch(e){}try{tts&&speaking&&tts.stop()}catch(e){}speaking=false}
function sayDevice(text,done){
  if(NV&&NV.speak){speaking=true;NV.speak(text,+$('optRate').value).then(done,done);return}
  try{const uri=$('optVoice').value.slice(2),vs=devVoices(),v=vs.find(x=>x.voiceURI===uri)||vs[0];
    const u=new SpeechSynthesisUtterance(text);u.lang='tr-TR';if(v)u.voice=v;u.rate=+$('optRate').value;u.onend=u.onerror=done;speaking=true;synth.speak(u)}catch(e){done()}
}
function say(text,force){
  hush();if(!$('optRead').checked&&!force)return;
  const done=()=>{speaking=false;lastSpoke=Date.now()};
  if(natural()&&!micOn){
    speaking=true;
    tts.speak(text,{voice:$('optVoice').value.slice(2),rate:Math.min(+$('optRate').value,1.5),language:'tr'})
      .then(done,e=>{const c=e&&e.code;if(c==='not_granted'){tts=null;fillVoices();micUI()}if(c!=='viewer_stopped'&&synth)sayDevice(text,done);else done()});
  }else if(synth||(NV&&NV.speak))sayDevice(text,done);
}
function readQ(){
  if(!st)return;const x=st.qs[st.i],n=NAMES[x.L]||x.L;
  say((x.a[0].startsWith(x.L)?`${n} ile başlar. `:`İçinde ${n} var. `)+x.q.replace(/\.\.\./g,', ,'));
}
function micState(on){micOn=on;$('mic').setAttribute('aria-pressed',on);$('mic').querySelector('span').textContent=on?'Dinliyorum':ptt()?'Konuş':'Mikrofon'}
async function heard(text){
  if(!st||!text)return;
  if(ptt()){if(taken)return;taken=true;try{await dic.stop()}catch(e){}}
  else if(speaking||Date.now()-lastSpoke<700)return;
  if(!st)return;
  const v=norm(text);$('heard').textContent='Duyulan: '+up(text);
  if(/^(DEVAM|DEVAMET)$/.test(v)){if(st.paused)pause();return}
  if(st.paused)return;
  if(/^(PAS|PASGEÇ|GEÇ|PASS|BAS)$/.test(v)){answer('');return}
  if(/^(TEKRAR|TEKRARLA|TEKRAROKU|BİRDAHA)$/.test(v)){readQ();return}
  if(/^(DURAKLAT|DUR|BEKLE)$/.test(v)){pause();return}
  answer(text);
}
function partial(text){if(st&&!st.paused&&(ptt()||!speaking&&Date.now()-lastSpoke>=700))$('ans').value=up(text)}
function micFail(c){
  micState(false);wantMic=false;
  if(c==='not_granted'){$('optMic').checked=false;store.set('pp-mic',false);micUI();flash(NV?'Mikrofon izni kapalı. Telefon ayarlarından bu uygulamaya mikrofon izni verebilirsin.':'Mikrofon izni kapalı. Tarayıcının adres çubuğundaki kilit simgesinden claude.ai için mikrofona izin verip sayfayı yenile.','bad')}
  else if(c!=='dismissed')flash(`Mikrofon açılamadı (${c||'bilinmeyen hata'}). Yazarak devam edebilirsin.`,'bad');
}
function micStart(){ // tıklama ya da tuş olayının içinden, hiçbir şey beklemeden çağrılır
  wantMic=true;taken=false;
  if(dic){
    if(speaking)hush();
    dic.start().catch(e=>micFail(e&&(e.code||e.message)));
    return;
  }
  if(!SR){flash(inFrame&&!ready?'Mikrofon hazırlanıyor, birkaç saniye sonra tekrar dene.':'Bu görünümde mikrofon kullanılamıyor.','bad');return}
  try{
    rec=new SR();rec.lang='tr-TR';rec.continuous=true;rec.interimResults=true;
    rec.onresult=e=>{for(let i=e.resultIndex;i<e.results.length;i++){const r=e.results[i];r.isFinal?heard(r[0].transcript):partial(r[0].transcript)}};
    rec.onstart=()=>micState(true);
    rec.onerror=e=>{if(e.error==='not-allowed'||e.error==='service-not-allowed')micFail('not_granted')};
    rec.onend=()=>{micState(false);if(wantMic&&st)try{rec.start()}catch(e){}};
    rec.start();
  }catch(e){micFail(e.message)}
}
function micStop(){wantMic=false;try{dic&&micOn&&dic.stop()}catch(e){}try{rec&&rec.stop()}catch(e){}micState(false)}
$('mic').addEventListener('click',()=>{micOn?micStop():micStart();$('ans').focus()});
$('again2').addEventListener('click',()=>{if(micOn&&ptt())micStop();readQ();$('ans').focus()});
document.addEventListener('keydown',e=>{
  if(e.code==='Space'&&st&&!st.paused&&$('optMic').checked&&micAvailable()&&!micOn&&!$('ans').value.trim()){e.preventDefault();micStart()}
});
(async()=>{
  if(window.claude&&claude.use){
    const [t,d]=await Promise.all([claude.use('tts').catch(()=>null),claude.use('dictation').catch(()=>null)]);
    tts=t;dic=d;
    if(dic){
      dic.onPartial(({text})=>partial(text));
      dic.onFinal(({text})=>heard(text));
      dic.onState(({state,reason})=>{micState(state==='listening');if(state!=='listening'&&reason&&!/stopped|completed|hidden/.test(reason)&&wantMic&&st)flash(`Mikrofon kapandı (${reason}).`,'bad')});
    }
  }else if(NV&&NV.dic){dic=NV.dic;dic.onPartial(({text})=>partial(text));dic.onFinal(({text})=>heard(text));dic.onState(({state})=>micState(state==='listening'))}
  ready=true;fillVoices();micUI();
})();
fillVoices();micUI();

// --- oyun
const wheel=$('wheel');
wheel.insertAdjacentHTML('beforeend',LET.map((l,i)=>`<div class="t" id="t${i}" style="--a:${i/LET.length*360-90}deg">${l}</div>`).join(''));
const tiles=LET.map((_,i)=>$('t'+i));

function show(id){for(const s of['setup','play','end'])$(s).classList.toggle('hide',s!==id)}
function start(){
  readCustom();force=Hub.temaFor('passaparola');
  const seen=new Set(store.get('pp-seen',[]));
  const qs=LET.map(L=>({...choose(L,seen),s:'wait',given:''}));
  remember(qs.map(x=>x.id));
  st={qs,i:0,left:+$('dur').value,paused:false};
  show('play');$('flash').textContent='';$('flash').className='flash';
  $('pause').textContent='Duraklat';$('q').style.visibility='';$('ans').disabled=$('send').disabled=$('pas').disabled=false;
  $('heard').textContent='';micUI();
  SFX.start();render();showTime();setTimeout(readQ,450);clearInterval(timer);timer=setInterval(tick,1000);
  $('ans').focus();
}
function counts(){const c={ok:0,bad:0,rest:0};for(const x of st.qs)x.s==='ok'?c.ok++:x.s==='bad'?c.bad++:c.rest++;return c}
function render(){
  const x=st.qs[st.i];
  tiles.forEach((t,i)=>{const s=st.qs[i].s;t.className='t'+(s==='ok'?' ok':s==='bad'?' bad':s==='pas'?' pas':'')+(i===st.i?' cur':'')});
  $('L').textContent=x.L;
  $('kind').textContent=x.a[0].startsWith(x.L)?'ile başlar':'harfini içerir';
  const c=CAT[x.k]||CAT.G;$('tag').textContent=c.n;$('tag').style.background=c.c;
  $('q').textContent=x.q;
  const n=counts();$('cOk').textContent=n.ok;$('cBad').textContent=n.bad;$('cPas').textContent=n.rest;
  $('ans').value='';x.hint=x.hint||0;$('hintpp').disabled=x.hint>=2;
}
function showTime(){$('time').textContent=st.left;$('time').classList.toggle('low',st.left<=15)}
function tick(){
  if(!st||st.paused)return;
  st.left--;showTime();
  if(st.left<=10&&st.left>0)SFX.tick();
  if(st.left<=0)finish('Süre doldu');
}
function next(){
  const n=st.qs.length;
  for(let k=1;k<=n;k++){const j=(st.i+k)%n;if(st.qs[j].s==='wait'||st.qs[j].s==='pas'){st.i=j;render();setTimeout(readQ,350);return}}
  render();finish('Tüm harfler bitti');
}
function flash(msg,cls){const f=$('flash');f.textContent=msg;f.className='flash '+cls}
function pop(i){const t=tiles[i];t.classList.remove('pop');void t.offsetWidth;t.classList.add('pop')}
function answer(raw){
  const i=st.i,x=st.qs[i],v=norm(raw);
  if(!v||v==='PAS'){x.s='pas';SFX.pas();flash(`${x.L} harfi pas geçildi.`,'');next();return}
  x.given=up(raw);
  const right=x.a.some(a=>matches(a,v));
  if(right){x.s='ok';SFX.ok();flash(`Doğru! ${x.a[0]}`,'ok')}
  else{x.s='bad';SFX.bad();flash(`Yanlış. Doğru cevap: ${x.a[0]}`,'bad');const a=$('ans');a.classList.remove('shake');void a.offsetWidth;a.classList.add('shake')}
  next();pop(i);
}
function finish(why){
  clearInterval(timer);if(!st)return;
  hush();micStop();$('mic').classList.add('hide');
  const c=counts();
  tiles.forEach(t=>t.classList.remove('cur'));
  $('endT').textContent=why;
  $('score').textContent=`${c.ok} / ${LET.length}`;
  $('endS').textContent=`${c.ok} doğru, ${c.bad} yanlış, ${c.rest} cevapsız.`;
  $('res').innerHTML=st.qs.map(x=>{
    const col=x.s==='ok'?'var(--ok)':x.s==='bad'?'var(--bad)':'#9a7a88';
    return `<div><i style="background:${col}">${esc(x.L)}</i><span>${esc(x.q)}${x.s==='bad'?` · senin cevabın: ${esc(x.given)}`:''}</span><em>${esc(x.a[0])}</em></div>`}).join('');
  const b=store.get('pp-best',null);
  if(!b||c.ok>b.ok||(c.ok===b.ok&&c.bad<b.bad))store.set('pp-best',{ok:c.ok,bad:c.bad});
  SFX.end(c.ok>=LET.length/2);
  Hub.award('passaparola',{win:c.ok>=LET.length/2,score:c.ok,xp:c.ok*2+(c.ok===LET.length?20:0),label:`${c.ok} doğru`,flags:c.ok>=20?['pp20']:[]});
  showBest();st=null;show('end');$('again').focus();
}
function showBest(){const b=store.get('pp-best',null);$('best').textContent=b?`En iyi skorun: ${b.ok} doğru, ${b.bad} yanlış.`:''}
function pause(){
  if(!st)return;st.paused=!st.paused;
  $('pause').textContent=st.paused?'Devam et':'Duraklat';
  $('q').style.visibility=st.paused?'hidden':'';$('ans').disabled=$('send').disabled=$('pas').disabled=st.paused;
  if(st.paused)hush();else{$('ans').focus();readQ()}
}

const go=()=>{if($('optMic').checked&&micAvailable()&&!micOn&&!ptt())micStart();start()};
$('start').addEventListener('click',go);
$('again').addEventListener('click',go);
$('back').addEventListener('click',()=>{show('setup');tiles.forEach(t=>t.className='t');$('time').textContent=$('dur').value;$('start').focus()});
$('f').addEventListener('submit',e=>{e.preventDefault();if(st&&!st.paused){answer($('ans').value);$('ans').focus()}});
$('hintpp').addEventListener('click',()=>{
  if(!st||st.paused)return;const x=st.qs[st.i];if((x.hint||0)>=2)return;
  if(!Hub.useJoker())return;
  x.hint=(x.hint||0)+1;const a=[...x.a[0]],k=x.hint+(a[0]===x.L?1:0);
  flash(`İpucu: ${a.map((ch,i)=>ch===' '?' ':i<k?ch:'_').join(' ')} (${a.filter(c=>c!==' ').length} harf)`,'');$('hintpp').disabled=x.hint>=2;$('ans').focus();
});
$('pas').addEventListener('click',()=>{if(st&&!st.paused){answer('');$('ans').focus()}});
$('pause').addEventListener('click',pause);
$('quit').addEventListener('click',()=>finish('Oyunu bitirdin'));
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&st)pause()});
$('dur').addEventListener('change',()=>{if(!st)$('time').textContent=$('dur').value});

$('custom').value=store.get('pp-custom','');
hadCustom=$('custom').value.trim()!=='';
readCustom();showBest();
$('time').textContent=$('dur').value;

// --- ana menüyle bağlantı
const PRESET={cocuk:{cats:['H','D','Y','G'],dur:'300'},yetiskin:{cats:['H','G','C','T','B','S','E','Y','D'],dur:'180'}};
Hub.register('passaparola',{
  enter(level){
    if(store.get('pp-lvl','')!==level){
      const p=PRESET[level];store.set('pp-lvl',level);
      sel=new Set(p.cats);if(custom.length)sel.add('K');store.set('pp-cats',[...sel]);
      $('dur').value=p.dur;
    }
    drawCats();if(!st)$('time').textContent=$('dur').value;
    $('lvlNote').textContent=level==='cocuk'?'Çocuk seviyesi: günlük hayat, doğa, yemek ve genel kültür soruları, 5 dakika süre. İstersen değiştirebilirsin.':'';
  },
  leave(){
    clearInterval(timer);hush();micStop();$('mic').classList.add('hide');
    st=null;show('setup');tiles.forEach(t=>t.className='t');$('time').textContent=$('dur').value;
  }
});
}
