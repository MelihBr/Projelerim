import { router } from 'expo-router';
import { StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Buton } from '../components/Buton';
import { useFal } from '../state/FalContext';
import { bosluk, renk, yaricap } from '../theme';

const ADIMLAR = [
  'Kahveni iç, fincanı tabağa kapat ve soğumasını bekle.',
  'Fincanın içini iki açıdan, tabağı bir kez çek.',
  'Falcını seç, birkaç saniyede falın hazır.',
];

export default function AnaSayfa() {
  const { sifirla } = useFal();

  return (
    <SafeAreaView style={stil.ekran}>
      <View style={stil.ust}>
        <Text style={stil.fincan}>☕</Text>
        <Text style={stil.baslik}>Kahve Falı</Text>
        <Text style={stil.alt}>Fincanındaki şekilleri yapay zekâ okusun, falcın yorumlasın.</Text>
      </View>

      <View style={stil.kart}>
        {ADIMLAR.map((a, i) => (
          <View key={i} style={stil.adim}>
            <View style={stil.numara}>
              <Text style={stil.numaraMetin}>{i + 1}</Text>
            </View>
            <Text style={stil.adimMetin}>{a}</Text>
          </View>
        ))}
      </View>

      <View style={stil.alan}>
        <Buton
          baslik="Fal Baktır"
          onPress={() => {
            sifirla();
            router.push('/cek');
          }}
        />
        <Text style={stil.uyari}>Fal yorumları eğlence amaçlıdır.</Text>
      </View>
    </SafeAreaView>
  );
}

const stil = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: renk.arkaPlan, padding: bosluk.l, justifyContent: 'space-between' },
  ust: { alignItems: 'center', marginTop: bosluk.xl },
  fincan: { fontSize: 64 },
  baslik: { fontSize: 34, fontWeight: '700', color: renk.kahve, marginTop: bosluk.s },
  alt: { fontSize: 16, color: renk.metinSoluk, textAlign: 'center', marginTop: bosluk.s, lineHeight: 22 },
  kart: {
    backgroundColor: renk.kart,
    borderRadius: yaricap.l,
    padding: bosluk.m,
    gap: bosluk.m,
    borderWidth: 1,
    borderColor: renk.cizgi,
  },
  adim: { flexDirection: 'row', alignItems: 'center', gap: bosluk.m },
  numara: {
    width: 30,
    height: 30,
    borderRadius: 15,
    backgroundColor: renk.altin,
    alignItems: 'center',
    justifyContent: 'center',
  },
  numaraMetin: { color: '#fff', fontWeight: '700' },
  adimMetin: { flex: 1, fontSize: 15, color: renk.metin, lineHeight: 21 },
  alan: { gap: bosluk.s },
  uyari: { textAlign: 'center', color: renk.metinSoluk, fontSize: 13 },
});
