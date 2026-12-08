# Akıl Oyunları – telefon uygulaması

Oyun tek bir web sayfasıdır (`index.html` + `js/`). Capacitor bu sayfayı Android ve iOS uygulamasına sarar.

## İlk kurulum (bir kez)

Gerekenler: Node.js 20+, Android için Android Studio, iOS için bir Mac ve Xcode.

```bash
npm install
npm run build
npx cap add android
npx cap add ios
```

## Her değişiklikten sonra

```bash
npm run android   # Android Studio açılır: Run ile telefonda dene
npm run ios       # Xcode açılır
```

## İzinler

Passaparola'da sesle cevap için mikrofon ve konuşma tanıma izni gerekir.

- **iOS**: `ios/App/App/Info.plist` dosyasına ekle:
  - `NSMicrophoneUsageDescription` → "Passaparola'da cevabını sesle söyleyebilmen için."
  - `NSSpeechRecognitionUsageDescription` → "Söylediğin cevabı yazıya çevirmek için."
- **Android**: `RECORD_AUDIO` izni eklenti ile gelir. Android 11+ için `android/app/src/main/AndroidManifest.xml` içine
  `<queries><intent><action android:name="android.speech.RecognitionService"/></intent></queries>` ekle.

## Uygulamada ne farklı

- `js/native.js` yalnızca uygulamanın içinde çalışır:
  - Android geri tuşu açık pencereyi kapatır, oyundan listeye, sekmeden ana sayfaya döner, ana sayfada uygulamadan çıkar.
  - Passaparola soruları cihazın Türkçe sesiyle okunur, cevaplar cihazın konuşma tanımasıyla alınır.
- Claude'daki "doğal ses" yalnızca web önizlemesinde vardır; uygulamada cihaz sesi kullanılır.
- İlerleme telefonun yerel hafızasında tutulur (localStorage).

## Mağaza öncesi yapılacaklar

- Uygulama simgesi ve açılış ekranı: `npx @capacitor/assets generate` ile `icon.svg`'den üretilebilir.
- `appId` (`com.akiloyunlari.app`) mağazada benzersiz olmalı; kendi alan adına göre değiştir.
- Gizlilik metni: uygulama veri toplamaz, ses tanıma cihazın kendi hizmetini kullanır.

## Reklamlar ve "reklamları kaldır" satın alımı

Kod `js/gelir.js` dosyasında. Tarayıcıda reklam gösterilmez; yalnızca telefon uygulamasında çalışır.

- **Geçiş reklamı**: 3 oyunda bir, en az 3 dakika arayla, sonuç ekranından çıkarken. Oyunun ortasında reklam çıkmaz.
- **Ödüllü reklam**: Joker bitince "Reklam izle, +1 joker" seçeneği.
- **Çocuk modu**: Reklamlar "çocuklara yönelik" ve kişiselleştirilmemiş olarak istenir. Google Play'de uygulamanın hedef kitlesine çocukları da eklersen Aile Politikası'na uyman gerekir. AdMob panelinde de "çocuklara yönelik içerik" ayarını yap.
- **AB/KVKK onayı**: Gerekiyorsa Google'ın onay formu ilk açılışta kendiliğinden gösterilir. Formu AdMob panelinden (Gizlilik ve mesajlaşma) oluşturman gerekir.

Mağazaya göndermeden önce:

1. AdMob'da uygulamayı oluştur. Bir **geçiş** ve bir **ödüllü** reklam birimi aç.
2. `js/gelir.js` içinde `test:false` yap. `birim` bölümüne kendi kimliklerini yaz.
3. AdMob uygulama kimliğini ekle:
   - Android: `android/app/src/main/AndroidManifest.xml` içinde `<application>` altına
     `<meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="ca-app-pub-XXXX~YYYY"/>`
   - iOS: `Info.plist` içine `GADApplicationIdentifier`. Reklam takibi izni için `NSUserTrackingUsageDescription` → "Sana daha ilgili reklamlar gösterebilmek için."
4. Play Console ve App Store Connect'te **tek seferlik (tüketilmeyen) ürün** aç: kimliği `reklamsiz`, fiyatı 25 TL.
5. Uygulamanın Profil ekranında "Reklamları kaldır" ve "Satın alımı geri yükle" düğmeleri bu ürünü kullanır.

## Soru paketleri

Yeni sorular, uygulama güncellemesi gerekmeden `paketler/` klasöründen iner. Adımlar `paketler/BENIOKU.md` dosyasında.
