import { router } from 'expo-router';
import { useEffect, useRef, useState } from 'react';
import { ActivityIndicator, ScrollView, Share, StyleSheet, Text, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { Buton } from '../components/Buton';
import { falBak } from '../lib/falApi';
import { FALCILAR, FOTOGRAF_ADIMLARI } from '../lib/secenekler';
import type { FalSonucu, Fotograf } from '../lib/types';
import { useFal } from '../state/FalContext';
import { bosluk, renk, yaricap } from '../theme';

const BEKLEME_MESAJLARI = [
  'Fincan soğuyor…',
  'Telveler okunuyor…',
  'Şekiller yorumlanıyor…',
  'Falcın kelimelerini seçiyor…',
];

export default function YorumEkrani() {
  const { fotograflar, bilgiler, sonuc, sonucAyarla } = useFal();
  const [hata, setHata] = useState<string | null>(null);
  const [mesaj, setMesaj] = useState(0);

  const basladi = useRef(false);

  async function baslat() {
    setHata(null);
    sonucAyarla(null);
    const liste = FOTOGRAF_ADIMLARI.map((a) => fotograflar[a.tur]).filter((f): f is Fotograf => !!f);
    try {
      sonucAyarla(await falBak(liste, bilgiler));
    } catch (e) {
      setHata(e instanceof Error ? e.message : 'Bilinmeyen bir hata oluştu');
    }
  }

  // Ekran her açıldığında yeni fal istenir (geliştirme modundaki çift çalıştırmaya karşı ref ile korunur).
  useEffect(() => {
    if (basladi.current) return;
    basladi.current = true;
    baslat();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (sonuc || hata) return;
    const t = setInterval(() => setMesaj((m) => (m + 1) % BEKLEME_MESAJLARI.length), 1800);
    return () => clearInterval(t);
  }, [sonuc, hata]);

  if (hata) {
    return (
      <SafeAreaView style={[stil.ekran, stil.orta]}>
        <Text style={stil.buyukEmoji}>😕</Text>
        <Text style={stil.hataBaslik}>Falına bakamadık</Text>
        <Text style={stil.hataMetin}>{hata}</Text>
        <View style={stil.butonlar}>
          <Buton baslik="Tekrar dene" onPress={baslat} />
          <Buton baslik="Ana sayfa" tur="ikincil" onPress={() => router.dismissAll()} />
        </View>
      </SafeAreaView>
    );
  }

  if (!sonuc) {
    return (
      <SafeAreaView style={[stil.ekran, stil.orta]}>
        <Text style={stil.buyukEmoji}>☕</Text>
        <ActivityIndicator size="large" color={renk.kahve} />
        <Text style={stil.bekleme}>{BEKLEME_MESAJLARI[mesaj]}</Text>
      </SafeAreaView>
    );
  }

  if (!sonuc.gecerli) {
    return (
      <SafeAreaView style={[stil.ekran, stil.orta]}>
        <Text style={stil.buyukEmoji}>🤔</Text>
        <Text style={stil.hataBaslik}>Bu fincana bakamıyorum</Text>
        <Text style={stil.hataMetin}>{sonuc.sebep}</Text>
        <View style={stil.butonlar}>
          <Buton baslik="Fotoğrafları değiştir" onPress={() => router.dismissTo('/cek')} />
        </View>
      </SafeAreaView>
    );
  }

  return <FalGorunumu sonuc={sonuc} falciId={bilgiler.falci} />;
}

function FalGorunumu({
  sonuc,
  falciId,
}: {
  sonuc: Extract<FalSonucu, { gecerli: true }>;
  falciId: string;
}) {
  const falci = FALCILAR.find((f) => f.id === falciId) ?? FALCILAR[0];

  function paylas() {
    const metin = [
      `${falci.emoji} ${falci.ad} falıma baktı:`,
      '',
      sonuc.acilis,
      '',
      ...sonuc.bolumler.map((b) => `${b.baslik}: ${b.metin}`),
    ].join('\n');
    Share.share({ message: metin });
  }

  return (
    <SafeAreaView style={stil.ekran} edges={['bottom']}>
      <ScrollView contentContainerStyle={stil.icerik}>
        <View style={stil.falciSatir}>
          <Text style={stil.falciEmoji}>{falci.emoji}</Text>
          <Text style={stil.falciAd}>{falci.ad}</Text>
        </View>
        <Text style={stil.acilis}>{sonuc.acilis}</Text>

        <View style={stil.kart}>
          <Text style={stil.kartBaslik}>Fincanında gördüklerim</Text>
          {sonuc.semboller.map((s) => (
            <View key={s.ad} style={stil.sembol}>
              <Text style={stil.sembolAd}>{s.ad}</Text>
              <Text style={stil.sembolAnlam}>{s.anlam}</Text>
            </View>
          ))}
        </View>

        {sonuc.bolumler.map((b) => (
          <View key={b.baslik} style={stil.kart}>
            <Text style={stil.kartBaslik}>{b.baslik}</Text>
            <Text style={stil.paragraf}>{b.metin}</Text>
          </View>
        ))}

        <Text style={stil.kapanis}>{sonuc.kapanis}</Text>
      </ScrollView>
      <View style={stil.butonlar}>
        <Buton baslik="Paylaş" tur="ikincil" onPress={paylas} />
        <Buton baslik="Yeni fal" onPress={() => router.dismissAll()} />
      </View>
    </SafeAreaView>
  );
}

const stil = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: renk.arkaPlan },
  orta: { alignItems: 'center', justifyContent: 'center', padding: bosluk.l, gap: bosluk.m },
  buyukEmoji: { fontSize: 56 },
  bekleme: { fontSize: 17, color: renk.kahveAcik, fontStyle: 'italic' },
  hataBaslik: { fontSize: 20, fontWeight: '700', color: renk.kahve },
  hataMetin: { fontSize: 15, color: renk.metinSoluk, textAlign: 'center', lineHeight: 21 },
  butonlar: { alignSelf: 'stretch', gap: bosluk.s, padding: bosluk.m },
  icerik: { padding: bosluk.m, gap: bosluk.m },
  falciSatir: { flexDirection: 'row', alignItems: 'center', gap: bosluk.s },
  falciEmoji: { fontSize: 28 },
  falciAd: { fontSize: 18, fontWeight: '700', color: renk.kahve },
  acilis: { fontSize: 17, lineHeight: 25, color: renk.metin, fontStyle: 'italic' },
  kart: {
    backgroundColor: renk.kart,
    borderRadius: yaricap.l,
    padding: bosluk.m,
    gap: bosluk.s,
    borderWidth: 1,
    borderColor: renk.cizgi,
  },
  kartBaslik: { fontSize: 16, fontWeight: '700', color: renk.kahve },
  paragraf: { fontSize: 16, lineHeight: 24, color: renk.metin },
  sembol: { gap: 2 },
  sembolAd: { fontSize: 15, fontWeight: '600', color: renk.altin },
  sembolAnlam: { fontSize: 15, lineHeight: 21, color: renk.metin },
  kapanis: { fontSize: 13, color: renk.metinSoluk, textAlign: 'center', marginTop: bosluk.s },
});
