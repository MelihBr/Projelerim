import { useState } from 'react';
import { Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { Esarp } from '../components/Desen';
import { Ekran } from '../components/Ekran';
import { Baslik, Cubuk, Metin } from '../components/Ortak';
import { anahtar, nadirMi, seriIlerlemesi, tamamlananSeriler, TOPLAM_TASARIM, type Tasarim } from '../game/motor';
import { useOyun } from '../game/store';
import { KUMASLAR, MOTIFLER, RENKLER, SERI_BONUSU, type MotifId } from '../game/veri';
import { tasarimAdi } from '../lib/ad';
import { renk } from '../theme';

const SUTUN = 3;

export default function Koleksiyon() {
  const o = useOyun();
  const [motif, setMotif] = useState<MotifId>('cizgi');
  const { width } = useWindowDimensions();
  const kart = (Math.min(width, 520) - 40 - (SUTUN - 1) * 10) / SUTUN;
  const tamam = tamamlananSeriler(o.kesfedilen);
  const seri = seriIlerlemesi(o.kesfedilen, motif);
  const bulunan = new Set(o.kesfedilen);

  return (
    <Ekran>
      <View style={{ paddingTop: 8, gap: 6 }}>
        <Baslik>Koleksiyon</Baslik>
        <Metin renkKodu={renk.soluk}>
          {o.kesfedilen.length} / {TOPLAM_TASARIM} tasarım · tamamlanan her seri tüm satışlara +%{SERI_BONUSU * 100}
        </Metin>
        <Cubuk oran={o.kesfedilen.length / TOPLAM_TASARIM} />
      </View>

      <View accessibilityRole="tablist" style={s.sekmeler}>
        {MOTIFLER.map((m) => {
          const secili = m.id === motif;
          return (
            <Pressable
              key={m.id}
              accessibilityRole="tab"
              accessibilityState={{ selected: secili }}
              onPress={() => setMotif(m.id)}
              style={[s.sekme, secili && s.seciliSekme]}
            >
              <Metin boyut={13} tur={secili ? 'yariKalin' : 'orta'} renkKodu={secili ? '#FFFFFF' : renk.murekkep}>
                {m.ad}
                {tamam.includes(m.id) ? ' ✓' : ''}
              </Metin>
            </Pressable>
          );
        })}
      </View>

      <Metin boyut={13} renkKodu={renk.soluk}>
        {MOTIFLER.find((m) => m.id === motif)!.ad} serisi: {seri.bulunan}/{seri.toplam}
        {tamam.includes(motif) ? ' · tamamlandı' : ''}
      </Metin>

      {KUMASLAR.map((k) => (
        <View key={k.id} style={{ gap: 8 }}>
          <Metin tur="yariKalin">{k.ad}</Metin>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 10 }}>
            {RENKLER.map((r) => {
              const t: Tasarim = { renk: r.id, motif, kumas: k.id };
              const var_ = bulunan.has(anahtar(t));
              return (
                <View key={r.id} style={{ width: kart, alignItems: 'center', gap: 4 }}>
                  {var_ ? (
                    <Esarp tasarim={t} genislik={kart - 8} yukseklik={(kart - 8) * 1.25} erisimEtiketi={tasarimAdi(t)} />
                  ) : (
                    <View
                      accessible
                      accessibilityLabel="Henüz bulunmadı"
                      style={[s.bos, { width: kart - 8, height: (kart - 8) * 1.25 }]}
                    >
                      <Baslik boyut={24} stil={{ color: renk.kilitCizgi }}>
                        ?
                      </Baslik>
                    </View>
                  )}
                  <Metin boyut={11} renkKodu={var_ ? renk.murekkep : renk.soluk} satir={1}>
                    {var_ ? r.ad : '—'}
                    {var_ && nadirMi(t) ? ' ★' : ''}
                  </Metin>
                </View>
              );
            })}
          </View>
        </View>
      ))}
      <Metin boyut={12} renkKodu={renk.soluk}>
        ★ nadir ikili: 2 kat fiyata satılır.
      </Metin>
    </Ekran>
  );
}

const s = StyleSheet.create({
  sekmeler: { flexDirection: 'row', gap: 8 },
  sekme: {
    flex: 1,
    minHeight: 40,
    alignItems: 'center',
    justifyContent: 'center',
    borderRadius: 999,
    borderWidth: 1.5,
    borderColor: renk.cizgi,
    backgroundColor: '#FFFFFF',
  },
  seciliSekme: { backgroundColor: renk.murekkep, borderColor: renk.murekkep },
  bos: {
    borderRadius: 8,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: renk.kilitCizgi,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
