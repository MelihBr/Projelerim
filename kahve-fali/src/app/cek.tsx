import * as ImagePicker from 'expo-image-picker';
import { router } from 'expo-router';
import { Alert, Image, Pressable, ScrollView, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Buton } from '../components/Buton';
import { FOTOGRAF_ADIMLARI } from '../lib/secenekler';
import type { FotografTuru } from '../lib/types';
import { useFal } from '../state/FalContext';
import { bosluk, renk, yaricap } from '../theme';

const SECENEKLER: ImagePicker.ImagePickerOptions = {
  mediaTypes: ['images'],
  quality: 0.9,
  allowsEditing: true,
  aspect: [1, 1],
};

export default function CekEkrani() {
  const { fotograflar, fotografEkle, fotografSil } = useFal();
  const tamam = FOTOGRAF_ADIMLARI.every((a) => fotograflar[a.tur]);

  async function kameradan(tur: FotografTuru) {
    const izin = await ImagePicker.requestCameraPermissionsAsync();
    if (!izin.granted) {
      Alert.alert('Kamera izni gerekli', 'Ayarlardan kamera iznini açabilir ya da galeriden seçebilirsin.');
      return;
    }
    const sonuc = await ImagePicker.launchCameraAsync(SECENEKLER);
    if (!sonuc.canceled) fotografEkle({ tur, uri: sonuc.assets[0].uri });
  }

  async function galeriden(tur: FotografTuru) {
    const sonuc = await ImagePicker.launchImageLibraryAsync(SECENEKLER);
    if (!sonuc.canceled) fotografEkle({ tur, uri: sonuc.assets[0].uri });
  }

  function sec(tur: FotografTuru) {
    Alert.alert('Fotoğraf ekle', undefined, [
      { text: 'Kamerayla çek', onPress: () => kameradan(tur) },
      { text: 'Galeriden seç', onPress: () => galeriden(tur) },
      { text: 'Vazgeç', style: 'cancel' },
    ]);
  }

  return (
    <SafeAreaView style={stil.ekran} edges={['bottom']}>
      <ScrollView contentContainerStyle={stil.icerik}>
        <Text style={stil.aciklama}>
          Telvelerin iyi görünmesi için aydınlık bir yerde, flaş kullanmadan ve tepeden çek.
        </Text>

        {FOTOGRAF_ADIMLARI.map((adim) => {
          const foto = fotograflar[adim.tur];
          return (
            <View key={adim.tur} style={stil.kart}>
              <Pressable
                onPress={() => sec(adim.tur)}
                accessibilityRole="button"
                accessibilityLabel={`${adim.baslik} fotoğrafı ${foto ? 'değiştir' : 'ekle'}`}
                style={stil.kutu}
              >
                {foto ? (
                  <Image source={{ uri: foto.uri }} style={stil.resim} />
                ) : (
                  <Text style={stil.arti}>＋</Text>
                )}
              </Pressable>
              <View style={stil.kartMetin}>
                <Text style={stil.kartBaslik}>{adim.baslik}</Text>
                <Text style={stil.ipucu}>{adim.ipucu}</Text>
                {foto && (
                  <Pressable onPress={() => fotografSil(adim.tur)} hitSlop={8}>
                    <Text style={stil.sil}>Kaldır</Text>
                  </Pressable>
                )}
              </View>
            </View>
          );
        })}
      </ScrollView>

      <View style={stil.alt}>
        <Buton baslik="Devam" devreDisi={!tamam} onPress={() => router.push('/bilgiler')} />
      </View>
    </SafeAreaView>
  );
}

const KUTU = 96;

const stil = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: renk.arkaPlan },
  icerik: { padding: bosluk.m, gap: bosluk.m },
  aciklama: { color: renk.metinSoluk, fontSize: 15, lineHeight: 21 },
  kart: {
    flexDirection: 'row',
    gap: bosluk.m,
    backgroundColor: renk.kart,
    borderRadius: yaricap.l,
    padding: bosluk.m,
    borderWidth: 1,
    borderColor: renk.cizgi,
  },
  kutu: {
    width: KUTU,
    height: KUTU,
    borderRadius: KUTU / 2,
    backgroundColor: renk.arkaPlan,
    borderWidth: 2,
    borderStyle: 'dashed',
    borderColor: renk.kahveAcik,
    alignItems: 'center',
    justifyContent: 'center',
    overflow: 'hidden',
  },
  resim: { width: KUTU, height: KUTU },
  arti: { fontSize: 32, color: renk.kahveAcik },
  kartMetin: { flex: 1, justifyContent: 'center', gap: 4 },
  kartBaslik: { fontSize: 16, fontWeight: '600', color: renk.metin },
  ipucu: { fontSize: 14, color: renk.metinSoluk, lineHeight: 19 },
  sil: { color: renk.hata, fontSize: 14, marginTop: 4 },
  alt: { padding: bosluk.m },
});
