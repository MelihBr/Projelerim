import { CormorantGaramond_700Bold } from '@expo-google-fonts/cormorant-garamond';
import { Inter_400Regular, Inter_500Medium, Inter_600SemiBold, Inter_700Bold } from '@expo-google-fonts/inter';
import { useFonts } from 'expo-font';
import { Tabs } from 'expo-router/js-tabs';
import { StatusBar } from 'expo-status-bar';
import { useEffect } from 'react';
import { ActivityIndicator, View } from 'react-native';

import { AltMenu } from '../components/AltMenu';
import { Bildirim } from '../components/Bildirim';
import { CevrimdisiPencere } from '../components/CevrimdisiPencere';
import { anahtar } from '../game/motor';
import { baslat, useDurum } from '../game/store';
import { renk } from '../theme';

export default function KokDuzen() {
  const [fontlar] = useFonts({
    CormorantGaramond_700Bold,
    Inter_400Regular,
    Inter_500Medium,
    Inter_600SemiBold,
    Inter_700Bold,
  });
  const { hazir, oyun } = useDurum();

  useEffect(() => {
    baslat();
  }, []);

  if (!fontlar || !hazir) {
    return (
      <View style={{ flex: 1, alignItems: 'center', justifyContent: 'center', backgroundColor: renk.zemin }}>
        <ActivityIndicator color={renk.gulKoyu} />
      </View>
    );
  }

  const hazirSiparis = oyun.siparisler.filter((s) => (oyun.stok[anahtar(s.tasarim)] ?? 0) >= s.adet).length;

  return (
    <>
      <StatusBar style="dark" />
      <Tabs
        screenOptions={{ headerShown: false, sceneStyle: { backgroundColor: renk.zemin } }}
        tabBar={(p) => <AltMenu {...p} rozetler={{ siparisler: hazirSiparis }} />}
      >
        <Tabs.Screen name="index" />
        <Tabs.Screen name="tasarim" />
        <Tabs.Screen name="koleksiyon" />
        <Tabs.Screen name="siparisler" />
        <Tabs.Screen name="magaza" />
      </Tabs>
      <Bildirim />
      <CevrimdisiPencere />
    </>
  );
}
