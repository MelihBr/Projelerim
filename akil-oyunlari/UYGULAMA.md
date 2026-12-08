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
