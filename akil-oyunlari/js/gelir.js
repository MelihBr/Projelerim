// Gelir: reklamlar (AdMob) ve "reklamları kaldır" satın alımı. Yalnızca telefon uygulamasında çalışır;
// tarayıcıda hiçbir reklam gösterilmez. Eklentiler: @capacitor-community/admob, @capgo/native-purchases
window.Gelir=(()=>{
const AYAR={
  test:true,               // mağazaya göndermeden önce false yap ve aşağıya kendi reklam birimi kimliklerini yaz
  urun:'reklamsiz',        // Play Console ve App Store Connect'te açılacak tek seferlik ürünün kimliği
  her:3,                   // kaç oyun sonunda bir geçiş reklamı
  araDk:3,                 // iki geçiş reklamı arasında en az kaç dakika
  birim:{                  // şimdilik Google'ın resmî test kimlikleri
    android:{gecis:'ca-app-pub-3940256099942544/1033173712',odul:'ca-app-pub-3940256099942544/5224354917'},
    ios:{gecis:'ca-app-pub-3940256099942544/4411468910',odul:'ca-app-pub-3940256099942544/1712485313'}
  }
};
const C=window.Capacitor,yerel=!!(C&&C.isNativePlatform&&C.isNativePlatform()),P=yerel?(C.Plugins||{}):{};
const AD=P.AdMob,IAP=P.NativePurchases;
const plat=yerel&&C.getPlatform?C.getPlatform():'web';
const ls={get:(k,d)=>{try{const v=localStorage.getItem(k);return v==null?d:JSON.parse(v)}catch(e){return d}},set:(k,v)=>{try{localStorage.setItem(k,JSON.stringify(v))}catch(e){}}};
// cihaza bağlı (profillerden bağımsız) anahtarlar "akd-" ile başlar
const reklamsiz=()=>ls.get('akd-reklamsiz',false);
const cocuk=()=>{const p=ls.get('ak-profile',null);return !!(p&&p.mode==='cocuk')};
let hazir=false,gecisHazir=false,odulHazir=false,sayac=0,son=0;
const birim=t=>(AYAR.birim[plat]||AYAR.birim.android)[t];
const secenek=t=>({adId:birim(t),isTesting:AYAR.test,npa:cocuk()}); // çocuk modunda kişiselleştirilmemiş reklam

async function baslat(){
  if(!AD||hazir||reklamsiz())return;
  try{
    await AD.initialize({initializeForTesting:AYAR.test,tagForChildDirectedTreatment:cocuk(),tagForUnderAgeOfConsent:cocuk()});
    // AB/KVKK onayı: gerekiyorsa Google'ın onay formu gösterilir
    try{const c=await AD.requestConsentInfo();if(c&&c.isConsentFormAvailable&&c.status==='REQUIRED')await AD.showConsentForm()}catch(e){}
    hazir=true;hazirla();
  }catch(e){}
}
function hazirla(){
  if(!hazir||reklamsiz())return;
  if(!gecisHazir)AD.prepareInterstitial(secenek('gecis')).then(()=>{gecisHazir=true},()=>{});
  if(!odulHazir)AD.prepareRewardVideoAd(secenek('odul')).then(()=>{odulHazir=true},()=>{});
}
// her oyunun sonuç ekranından çıkarken çağrılır
async function oyunBitti(){
  if(!AD||reklamsiz())return;
  sayac++;
  if(sayac%AYAR.her||Date.now()-son<AYAR.araDk*6e4||!gecisHazir){hazirla();return}
  try{gecisHazir=false;await AD.showInterstitial();son=Date.now()}catch(e){}
  hazirla();
}
const odulVar=()=>!!AD&&hazir&&odulHazir;
async function odulIzle(){
  if(!odulVar())return false;
  try{odulHazir=false;const r=await AD.showRewardVideoAd();hazirla();return !!r}catch(e){hazirla();return false}
}
// --- satın alma
const satinVar=()=>!!IAP;
async function fiyat(){
  if(!IAP)return null;
  try{const {products}=await IAP.getProducts({productIdentifiers:[AYAR.urun],productType:'inapp'});return products&&products[0]?products[0].priceString:null}catch(e){return null}
}
function acildi(){ls.set('akd-reklamsiz',true);gecisHazir=odulHazir=false}
async function satinAl(){
  if(!IAP)return false;
  try{const t=await IAP.purchaseProduct({productIdentifier:AYAR.urun,productType:'inapp'});if(t){acildi();return true}}catch(e){}
  return false;
}
async function geriYukle(sessiz){
  if(!IAP)return false;
  try{if(!sessiz)await IAP.restorePurchases(); // iOS'ta Apple hesabı sorabilir; açılışta sorulmaz
    const {purchases}=await IAP.getPurchases({productType:'inapp'});
    if((purchases||[]).some(p=>p.productIdentifier===AYAR.urun)){acildi();return true}}catch(e){}
  return false;
}
if(yerel){setTimeout(baslat,1500);if(IAP)setTimeout(()=>{if(!reklamsiz())geriYukle(true)},4000)}
return {oyunBitti,odulVar,odulIzle,satinVar,satinAl,geriYukle,fiyat,reklamsiz,yerel};
})();
