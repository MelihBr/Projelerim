# Kahve Falı

Yapay zekâ destekli kahve falı uygulaması (Expo / React Native, iOS + Android).

## Çalıştırma

```bash
cd kahve-fali
npm install
npx expo start        # telefonda Expo Go ile QR kodu okut
```

Kontroller: `npm run typecheck`, `npm run lint`.

## Yapı

```
src/
  app/            Ekranlar (Expo Router)
    index.tsx     Ana sayfa
    cek.tsx       Fincan (2 açı) + tabak fotoğrafı
    bilgiler.tsx  İsim, ilişki durumu, konu, falcı karakteri
    yorum.tsx     Bekleme, fal sonucu, paylaşım
  lib/
    falApi.ts     Sunucuya istek; sunucu yoksa örnek fal döner
    secenekler.ts Fotoğraf adımları, konular, falcı karakterleri
    types.ts      Ortak tipler (FalSonucu sunucu sözleşmesidir)
  state/          Akış boyunca fotoğraf/bilgi/sonuç durumu
  components/     Buton, seçim çipleri
```

## Sunucu bağlantısı

Yapay zekâ API anahtarı uygulamaya **konmaz**. Uygulama fotoğrafları 1024 px'e küçültüp
`EXPO_PUBLIC_FAL_API_URL/fal` adresine gönderir; modeli sunucu çağırır. Bu değişken
tanımlı değilse uygulama örnek bir fal gösterir. Sözleşme `src/lib/falApi.ts` içinde.

## Yol haritası

1. ✅ Uygulama iskeleti: fotoğraf çekme, bilgi formu, sonuç ekranı
2. Sunucu + yapay zekâ ile fal üretimi (fincan doğrulama dahil)
3. Hesaplar, fal geçmişi, kredi bakiyesi
4. Ödeme: kredi paketleri + aylık abonelik (RevenueCat), mağaza yayını
