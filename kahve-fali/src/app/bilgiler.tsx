import { router } from 'expo-router';
import { Pressable, ScrollView, StyleSheet, Text, TextInput, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Buton } from '../components/Buton';
import { Secim } from '../components/Secim';
import { FALCILAR, ILISKI_DURUMLARI, KONULAR } from '../lib/secenekler';
import { useFal } from '../state/FalContext';
import { bosluk, renk, yaricap } from '../theme';

export default function BilgilerEkrani() {
  const { bilgiler, bilgileriGuncelle } = useFal();

  return (
    <SafeAreaView style={stil.ekran} edges={['bottom']}>
      <ScrollView contentContainerStyle={stil.icerik} keyboardShouldPersistTaps="handled">
        <Bolum baslik="Adın (isteğe bağlı)">
          <TextInput
            value={bilgiler.isim}
            onChangeText={(isim) => bilgileriGuncelle({ isim })}
            placeholder="Falcın sana nasıl hitap etsin?"
            placeholderTextColor={renk.metinSoluk}
            style={stil.girdi}
            maxLength={30}
            autoCapitalize="words"
            returnKeyType="done"
          />
        </Bolum>

        <Bolum baslik="İlişki durumun">
          <Secim
            secenekler={ILISKI_DURUMLARI}
            secili={bilgiler.iliskiDurumu}
            onSec={(iliskiDurumu) => bilgileriGuncelle({ iliskiDurumu })}
          />
        </Bolum>

        <Bolum baslik="En çok neyi merak ediyorsun?">
          <Secim secenekler={KONULAR} secili={bilgiler.konu} onSec={(konu) => bilgileriGuncelle({ konu })} />
        </Bolum>

        <Bolum baslik="Falcını seç">
          <View style={{ gap: bosluk.s }}>
            {FALCILAR.map((f) => {
              const aktif = f.id === bilgiler.falci;
              return (
                <Pressable
                  key={f.id}
                  accessibilityRole="radio"
                  accessibilityState={{ selected: aktif }}
                  onPress={() => bilgileriGuncelle({ falci: f.id })}
                  style={[stil.falci, aktif && stil.falciAktif]}
                >
                  <Text style={stil.falciEmoji}>{f.emoji}</Text>
                  <View style={{ flex: 1 }}>
                    <Text style={stil.falciAd}>{f.ad}</Text>
                    <Text style={stil.falciAciklama}>{f.aciklama}</Text>
                  </View>
                </Pressable>
              );
            })}
          </View>
        </Bolum>
      </ScrollView>

      <View style={stil.alt}>
        <Buton baslik="Falıma Bak" onPress={() => router.push('/yorum')} />
      </View>
    </SafeAreaView>
  );
}

function Bolum({ baslik, children }: { baslik: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: bosluk.s }}>
      <Text style={stil.bolumBaslik}>{baslik}</Text>
      {children}
    </View>
  );
}

const stil = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: renk.arkaPlan },
  icerik: { padding: bosluk.m, gap: bosluk.l },
  bolumBaslik: { fontSize: 16, fontWeight: '600', color: renk.kahve },
  girdi: {
    backgroundColor: renk.kart,
    borderWidth: 1,
    borderColor: renk.cizgi,
    borderRadius: yaricap.m,
    paddingHorizontal: bosluk.m,
    paddingVertical: 12,
    fontSize: 16,
    color: renk.metin,
  },
  falci: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: bosluk.m,
    padding: bosluk.m,
    borderRadius: yaricap.m,
    borderWidth: 1.5,
    borderColor: renk.cizgi,
    backgroundColor: renk.kart,
  },
  falciAktif: { borderColor: renk.altin, backgroundColor: '#FFF8EA' },
  falciEmoji: { fontSize: 32 },
  falciAd: { fontSize: 16, fontWeight: '600', color: renk.metin },
  falciAciklama: { fontSize: 14, color: renk.metinSoluk, lineHeight: 19, marginTop: 2 },
  alt: { padding: bosluk.m },
});
