// Telefon uygulaması (Capacitor) köprüsü. Tarayıcıda hiçbir şey yapmaz.
// - Android geri tuşu: açık pencereyi kapatır, oyundan listeye, sekmeden ana sayfaya döner, ana sayfada uygulamadan çıkar.
// - Passaparola sesleri: WebView'de tarayıcı konuşma tanıması/okuması olmadığı için
//   @capacitor-community/speech-recognition ve @capacitor-community/text-to-speech eklentileri kullanılır.
(function(){
const C=window.Capacitor;
if(!C||!C.isNativePlatform||!C.isNativePlatform())return;
const P=C.Plugins||{};
document.documentElement.classList.add('native');

// --- geri tuşu
if(P.App&&P.App.addListener){
  P.App.addListener('backButton',()=>{
    const open=[...document.querySelectorAll('.overlay:not(.hide)')].filter(o=>o.id!=='welcome');
    if(open.length){const o=open[open.length-1];const no=o.querySelector('#st-no,#cf-no,#sh-menu');no?no.click():o.classList.add('hide');return}
    if(document.body.classList.contains('ingame')){document.getElementById('gbarBack').click();return}
    const h=location.hash.slice(1);
    if(h&&h!=='home'){location.hash='home';return}
    P.App.exitApp();
  });
}

// --- sesli okuma
const T=P.TextToSpeech;
const speak=T?(text,rate)=>T.speak({text,lang:'tr-TR',rate:Math.min(Math.max(rate||1,.5),2),category:'playback'}):null;
const stopSpeak=T?()=>T.stop().catch(()=>{}):null;

// --- konuşma tanıma: Claude "dictation" nesnesiyle aynı biçimde (start/stop/onPartial/onFinal/onState)
let dic=null;const R=P.SpeechRecognition;
if(R){
  const cb={p:()=>{},f:()=>{},s:()=>{}};let on=false,last='',perm=false;
  R.addListener('partialResults',d=>{const t=(d&&d.matches&&d.matches[0])||'';if(t){last=t;cb.p({text:t})}});
  R.addListener('listeningState',d=>{
    if(!d||d.status!=='stopped')return;
    if(last){const t=last;last='';cb.f({text:t})}
    if(on)setTimeout(()=>{if(on)R.start({language:'tr-TR',partialResults:true,popup:false}).catch(()=>{})},150); // sürekli dinleme
    else cb.s({state:'idle',reason:'stopped'});
  });
  dic={
    async start(){
      if(!perm){const a=await R.available().catch(()=>({available:false}));if(!a.available)throw{code:'unavailable'};
        const p=await R.requestPermissions().catch(()=>({speechRecognition:'denied'}));
        if(p.speechRecognition!=='granted')throw{code:'not_granted'};perm=true}
      on=true;last='';cb.s({state:'listening'});
      await R.start({language:'tr-TR',partialResults:true,popup:false});
    },
    async stop(){on=false;await R.stop().catch(()=>{});cb.s({state:'idle',reason:'stopped'})},
    onPartial(f){cb.p=f},onFinal(f){cb.f=f},onState(f){cb.s=f}
  };
}
window.NativeVoice={speak,stopSpeak,dic};
})();
