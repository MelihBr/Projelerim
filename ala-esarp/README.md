# A'la Eşarp

Şal ve eşarp atölyesi temalı idle (boşta ilerleyen) mobil oyun. Expo + Expo Router ile yazıldı.

## Oyun döngüsü

- **Üretim zinciri:** İplik → Dokuma → Satış. Her halka geliştirilebilir; 10/25/50/100. seviyelerde hız 2 katına çıkar. En yavaş halka "Darboğaz" olarak işaretlenir.
- **Tasarım:** Renk × motif × kumaş seçilip tezgâha gönderilir. Yeni renk, motif ve kumaşlar parayla açılır. Bazı renk + motif ikilileri nadirdir ve 2 kat fiyata satılır.
- **Koleksiyon:** 48 tasarımlık albüm. Bir motifin bütün tasarımları bulununca tüm satışlara +%10.
- **Siparişler:** Belirli bir tasarımdan belli adet ister, süre dolmadan teslim edilirse 3 kat ödül verir. Siparişin istediği adet dükkânda satılmaz, ayrılır.
- **Ün:** Toplam satışa göre Çırak → Ülke Markası; satış fiyatına bonus verir.
- **Çevrimdışı kazanç:** Oyun kapalıyken en fazla 4 saat çalışır; dönüşte özet çıkar (video ile 2 kat seçeneği şimdilik taklit).

## Komutlar

```bash
npm install
npm start          # Expo geliştirme sunucusu
npm run typecheck  # TypeScript
npm run lint       # ESLint
npm test           # Oyun motoru testleri (vitest)
```

## Yapı

- `src/game/veri.ts`: tüm denge değerleri (fiyatlar, hızlar, eşikler).
- `src/game/motor.ts`: saf oyun motoru (React'tan bağımsız, testli).
- `src/game/store.ts`: oyun döngüsü (200 ms), AsyncStorage kaydı, çevrimdışı hesap.
- `src/app/`: sekmeler (Atölye, Tasarım, Koleksiyon, Siparişler, Mağaza).
- `src/components/`: SVG desenler, atölye sahnesi, ikonlar, ortak bileşenler.

## Sonraki adımlar

- AdMob ödüllü reklam (`src/lib/reklam.ts` şimdilik taklit).
- Uygulama içi satın alma (reklamsız sürüm, desen paketleri).
- Yüksek çözünürlüklü logo ile uygulama ikonu ve açılış ekranı.
- Gerçek oyuncu testiyle denge ayarı.
