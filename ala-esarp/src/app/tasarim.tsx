import { router } from 'expo-router';
import { useState } from 'react';
import { Pressable, StyleSheet, View } from 'react-native';

import { Esarp } from '../components/Desen';
import { Ekran } from '../components/Ekran';
import { KilitIkon } from '../components/Ikonlar';
import { Baslik, Buton, Metin } from '../components/Ortak';
import { anahtar, birimFiyat, kumasAc, motifAc, nadirMi, renkAc, tasarimSec, type Tasarim } from '../game/motor';
import { oyunuDegistir, useOyun } from '../game/store';
import { KUMASLAR, MOTIFLER, RENKLER } from '../game/veri';
import { tasarimAdi } from '../lib/ad';
import { para } from '../lib/bicim';
import { renk } from '../theme';

export default function TasarimEkrani() {
  const o = useOyun();
  const [secim, setSecim] = useState<Tasarim>(o.aktif);
  const kesfedildi = o.kesfedilen.includes(anahtar(secim));
  const tezgahta = anahtar(secim) === anahtar(o.aktif);

  return (
    <Ekran>
      <View style={{ paddingTop: 8 }}>
        <Baslik>Tasarım</Baslik>
        <Metin renkKodu={renk.soluk}>Renk, motif ve kumaşı seç; tezgâha gönder.</Metin>
      </View>

      <View style={s.onizleme}>
        <Esarp tasarim={secim} genislik={150} yukseklik={190} erisimEtiketi={tasarimAdi(secim)} />
        <View style={{ flex: 1, gap: 6 }}>
          <Metin tur="yariKalin" boyut={16}>
            {tasarimAdi(secim)}
          </Metin>
          <Metin>
            Satış fiyatı <Metin tur="kalin">{para(birimFiyat(o, secim))}</Metin>
          </Metin>
          {nadirMi(secim) && (
            <View style={s.nadir}>
              <Metin boyut={12} tur="yariKalin" renkKodu={renk.gulKoyu}>
                Nadir ikili · 2 kat fiyat
              </Metin>
            </View>
          )}
          <Metin boyut={12} renkKodu={renk.soluk}>
            {kesfedildi ? 'Albümde var' : 'Yeni tasarım: ilk dokumada albüme girer'}
          </Metin>
        </View>
      </View>

      <Bolum baslik="Renk">
        {RENKLER.map((r) => (
          <Secenek
            key={r.id}
            ad={r.ad}
            secili={secim.renk === r.id}
            acik={o.acikRenkler.includes(r.id)}
            fiyat={r.fiyat}
            para={o.para}
            onSec={() => setSecim({ ...secim, renk: r.id })}
            onAc={() => oyunuDegistir((x) => renkAc(x, r.id))}
            ornek={<View style={[s.renkOrnek, { backgroundColor: r.hex }]} />}
          />
        ))}
      </Bolum>

      <Bolum baslik="Motif">
        {MOTIFLER.map((m) => (
          <Secenek
            key={m.id}
            ad={`${m.ad} ×${m.carpan}`}
            secili={secim.motif === m.id}
            acik={o.acikMotifler.includes(m.id)}
            fiyat={m.fiyat}
            para={o.para}
            onSec={() => setSecim({ ...secim, motif: m.id })}
            onAc={() => oyunuDegistir((x) => motifAc(x, m.id))}
          />
        ))}
      </Bolum>

      <Bolum baslik="Kumaş">
        {KUMASLAR.map((k) => (
          <Secenek
            key={k.id}
            ad={`${k.ad} · ${k.cile} çile`}
            secili={secim.kumas === k.id}
            acik={o.acikKumaslar.includes(k.id)}
            fiyat={k.fiyat}
            para={o.para}
            onSec={() => setSecim({ ...secim, kumas: k.id })}
            onAc={() => oyunuDegistir((x) => kumasAc(x, k.id))}
          />
        ))}
      </Bolum>

      <Buton
        baslik={tezgahta ? 'Tezgâhta dokunuyor' : 'Tezgâha gönder'}
        devreDisi={tezgahta}
        onPress={() => {
          if (oyunuDegistir((x) => tasarimSec(x, secim))) router.navigate('/');
        }}
      />
    </Ekran>
  );
}

function Bolum({ baslik, children }: { baslik: string; children: React.ReactNode }) {
  return (
    <View style={{ gap: 8 }}>
      <Baslik boyut={20}>{baslik}</Baslik>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 8 }}>{children}</View>
    </View>
  );
}

function Secenek(p: {
  ad: string;
  secili: boolean;
  acik: boolean;
  fiyat: number;
  para: number;
  onSec: () => void;
  onAc: () => void;
  ornek?: React.ReactNode;
}) {
  const alinabilir = p.para >= p.fiyat;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ selected: p.secili, disabled: !p.acik && !alinabilir }}
      accessibilityLabel={p.acik ? p.ad : `${p.ad}, kilitli, ${para(p.fiyat)} ile aç`}
      onPress={p.acik ? p.onSec : p.onAc}
      disabled={!p.acik && !alinabilir}
      style={({ pressed }) => [
        s.secenek,
        p.secili && s.secili,
        !p.acik && s.kilitli,
        !p.acik && !alinabilir && { opacity: 0.55 },
        pressed && { opacity: 0.7 },
      ]}
    >
      {p.ornek}
      {!p.acik && <KilitIkon boyut={14} />}
      <View>
        <Metin tur={p.secili ? 'yariKalin' : 'orta'} boyut={13}>
          {p.ad}
        </Metin>
        {!p.acik && (
          <Metin boyut={11} tur="yariKalin" renkKodu={alinabilir ? renk.yesil : renk.soluk}>
            {para(p.fiyat)} · Aç
          </Metin>
        )}
      </View>
    </Pressable>
  );
}

const s = StyleSheet.create({
  onizleme: {
    flexDirection: 'row',
    gap: 16,
    alignItems: 'center',
    backgroundColor: renk.pudraAcik,
    borderRadius: 20,
    padding: 14,
  },
  nadir: { alignSelf: 'flex-start', backgroundColor: '#FFFFFF', borderRadius: 999, paddingHorizontal: 8, paddingVertical: 2 },
  secenek: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
    minHeight: 44,
    paddingHorizontal: 12,
    paddingVertical: 6,
    borderRadius: 14,
    borderWidth: 1.5,
    borderColor: renk.cizgi,
    backgroundColor: '#FFFFFF',
  },
  secili: { borderColor: renk.murekkep },
  kilitli: { borderStyle: 'dashed', borderColor: renk.kilitCizgi, backgroundColor: 'transparent' },
  renkOrnek: { width: 18, height: 18, borderRadius: 9, borderWidth: 1, borderColor: 'rgba(0,0,0,0.12)' },
});
