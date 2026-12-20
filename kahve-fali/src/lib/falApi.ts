import { ImageManipulator, SaveFormat } from 'expo-image-manipulator';

import { FALCILAR, KONULAR } from './secenekler';
import type { FalBilgileri, FalSonucu, Fotograf } from './types';

/**
 * Fal yorumu sunucudan gelir. Yapay zekâ API anahtarı ASLA uygulamanın içinde durmaz;
 * uygulama fotoğrafları kendi sunucumuza yollar, sunucu modeli çağırır.
 *
 * EXPO_PUBLIC_FAL_API_URL tanımlı değilse (sunucu henüz yokken) örnek bir fal döner,
 * böylece arayüz uçtan uca denenebilir.
 *
 * Sunucu sözleşmesi:
 *   POST {EXPO_PUBLIC_FAL_API_URL}/fal
 *   { bilgiler: FalBilgileri, fotograflar: { tur, mediaType: 'image/jpeg', base64 }[] }
 *   -> 200 FalSonucu
 */
const API_URL = process.env.EXPO_PUBLIC_FAL_API_URL;

/** Yükleme boyutunu ve model maliyetini düşük tutmak için fotoğrafı küçültür. */
async function hazirla(foto: Fotograf) {
  const ref = await ImageManipulator.manipulate(foto.uri).resize({ width: 1024 }).renderAsync();
  const sonuc = await ref.saveAsync({ format: SaveFormat.JPEG, compress: 0.8, base64: true });
  if (!sonuc.base64) throw new Error('Fotoğraf hazırlanamadı');
  return { tur: foto.tur, mediaType: 'image/jpeg' as const, base64: sonuc.base64 };
}

export async function falBak(fotograflar: Fotograf[], bilgiler: FalBilgileri): Promise<FalSonucu> {
  if (!API_URL) {
    await new Promise((r) => setTimeout(r, 2500));
    return ornekFal(bilgiler);
  }

  const hazir = await Promise.all(fotograflar.map(hazirla));
  const yanit = await fetch(`${API_URL}/fal`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ bilgiler, fotograflar: hazir }),
  });
  if (!yanit.ok) {
    throw new Error(`Sunucu hatası (${yanit.status})`);
  }
  return (await yanit.json()) as FalSonucu;
}

function ornekFal(b: FalBilgileri): FalSonucu {
  const falci = FALCILAR.find((f) => f.id === b.falci) ?? FALCILAR[0];
  const konu = KONULAR.find((k) => k.id === b.konu)?.etiket ?? 'Genel';
  const hitap = b.isim.trim() || (b.falci === 'teyze' ? 'kuzum' : 'canım');

  return {
    gecerli: true,
    acilis: `${falci.emoji} ${hitap}, fincanını elime aldım. Telvelerin konuşuyor, dinle bakalım…`,
    semboller: [
      { ad: 'Kuş', anlam: 'Yakında güzel bir haber geliyor.' },
      { ad: 'Yol', anlam: 'Önünde açık bir yol var; kısa bir yolculuk ya da yeni bir başlangıç.' },
      { ad: 'Yüzük', anlam: 'Bir söz, bir anlaşma ya da gönül işi kapıda.' },
    ],
    bolumler: [
      {
        baslik: `${konu} hakkında`,
        metin:
          'Fincanın sağ tarafı ferah, bu da içindeki sıkıntının hafifleyeceğini gösteriyor. Bir süredir kafanı kurcalayan konu üç vakte kadar netleşiyor.',
      },
      {
        baslik: 'Yakın gelecek',
        metin:
          'Tabağında bir damla var, dilek tutmuşsun belli. Dileğinin önünde küçük bir engel görünüyor ama aşılmayacak gibi değil.',
      },
    ],
    kapanis: 'Bu örnek bir faldır; sunucu bağlandığında fincanına özel yorum gelecek. Eğlence amaçlıdır.',
  };
}
