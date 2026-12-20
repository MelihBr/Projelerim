import { Alert, Platform, StyleSheet, View } from 'react-native';

import { Ekran } from '../components/Ekran';
import { Baslik, Buton, Metin } from '../components/Ortak';
import { sifirla } from '../game/store';
import { renk } from '../theme';

const YAKINDA = [
  { ad: 'Reklamsız sürüm', aciklama: 'Reklamlar kalkar, çevrimdışı kazanç her zaman 2 kat.' },
  { ad: 'Desen paketleri', aciklama: 'Yeni motifler ve sezonluk koleksiyonlar.' },
  { ad: 'Atölye süsleri', aciklama: 'Raflar, tezgâh ve vitrin için görünüm.' },
];

export default function Magaza() {
  const sifirlaSor = () => {
    const yap = () => void sifirla();
    if (Platform.OS === 'web') {
      if (globalThis.confirm?.('Tüm ilerleme silinsin mi?')) yap();
      return;
    }
    Alert.alert('Oyunu sıfırla', 'Tüm ilerleme silinsin mi?', [
      { text: 'Vazgeç', style: 'cancel' },
      { text: 'Sıfırla', style: 'destructive', onPress: yap },
    ]);
  };

  return (
    <Ekran>
      <View style={{ paddingTop: 8 }}>
        <Baslik>Mağaza</Baslik>
        <Metin renkKodu={renk.soluk}>Yakında açılıyor.</Metin>
      </View>
      {YAKINDA.map((u) => (
        <View key={u.ad} style={s.kart}>
          <Metin tur="yariKalin" boyut={15}>
            {u.ad}
          </Metin>
          <Metin boyut={13} renkKodu={renk.soluk}>
            {u.aciklama}
          </Metin>
        </View>
      ))}
      <View style={{ marginTop: 24 }}>
        <Buton tur="cerceve" baslik="Oyunu sıfırla" onPress={sifirlaSor} />
      </View>
    </Ekran>
  );
}

const s = StyleSheet.create({
  kart: {
    gap: 4,
    padding: 14,
    borderRadius: 16,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: renk.kilitCizgi,
  },
});
