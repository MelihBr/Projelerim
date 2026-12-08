// Uzaktan soru paketleri: uygulama güncellemesi gerekmeden yeni sorular ve haftalık tema.
// İndirilen paketler telefonda saklanır, internetsiz de kullanılır. Yeni paketler bir sonraki açılışta oyunlara girer.
// Paket sunucusu: GitHub'daki paketler/ klasörü (bkz. paketler/BENIOKU.md)
(()=>{
const ADRES='https://raw.githubusercontent.com/melihbr/projelerim/main/akil-oyunlari/paketler/';
const KONTROL_SAAT=6;
const ls={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
const temiz=s=>String(s).replace(/[\r`]/g,'').replace(/\$\{/g,'');
const okSoru=l=>{const p=l.split('|');return p.length===4&&p.every(x=>x.trim())};
const okBilgi=l=>{const p=l.split('|');return p.length===7&&p.every(x=>x.trim())};

// 1) daha önce indirilenleri hemen ekle (internet gerekmez)
const P=ls.get('akd-paket',{surum:0,ids:[],sorular:'',bilgi:''});
if(P.sorular)window.SORULAR=(window.SORULAR||'')+'\n'+P.sorular;
if(P.bilgi)window.BILGI=(window.BILGI||'')+'\n'+P.bilgi;

// 2) arka planda yeni paket var mı bak
async function kontrol(){
  if(navigator.onLine===false||Date.now()-(ls.get('akd-paket-t',0))<KONTROL_SAAT*36e5)return;
  try{
    const r=await fetch(ADRES+'manifest.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;
    const m=await r.json();ls.set('akd-paket-t',Date.now());
    if(m.tema&&m.tema.hafta&&m.tema.k)ls.set('akd-tema',{w:+m.tema.hafta,k:String(m.tema.k),n:temiz(m.tema.ad||''),aciklama:temiz(m.tema.aciklama||'')});
    if(!(m.surum>P.surum))return;
    const yeni=[];let eksik=false;
    for(const pk of (m.paketler||[]).slice(0,50)){
      if(P.ids.includes(pk.id))continue;
      try{const d=await(await fetch(ADRES+encodeURIComponent(pk.dosya),{cache:'no-store'})).json();
        const s=(d.sorular||[]).map(temiz).filter(okSoru),b=(d.bilgi||[]).map(temiz).filter(okBilgi);
        if(s.length)P.sorular+=(P.sorular?'\n':'')+s.join('\n');
        if(b.length)P.bilgi+=(P.bilgi?'\n':'')+b.join('\n');
        P.ids.push(pk.id);yeni.push({ad:temiz(pk.ad||pk.id),n:s.length+b.length});
      }catch(e){eksik=true}
    }
    if(!eksik)P.surum=m.surum; // inemeyen paket olursa sonraki kontrolde yeniden denenir
    ls.set('akd-paket',P);
    const n=yeni.reduce((t,x)=>t+x.n,0);
    if(n&&window.Hub)Hub.toast(`<b>${n} yeni soru indirildi</b> · ${yeni.map(x=>Hub.esc(x.ad)).join(', ')}. Uygulamayı yeniden açınca oyunlarda.`,'badge');
  }catch(e){}
}
window.addEventListener('load',()=>setTimeout(kontrol,3000));
window.addEventListener('online',()=>setTimeout(kontrol,2000));
})();
