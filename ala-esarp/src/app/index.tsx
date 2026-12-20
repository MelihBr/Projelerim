import { router } from 'expo-router';
import { Image, Pressable, StyleSheet, useWindowDimensions, View } from 'react-native';

import { AtolyeSahnesi } from '../components/AtolyeSahnesi';
import { Ekran } from '../components/Ekran';
import { DukkanIkon, SiparisIkon, TezgahIkon, YumakIkon } from '../components/Ikonlar';
import { Baslik, Buton, Cubuk, Metin } from '../components/Ortak';
import {
  anahtar,
  asamaAdi,
  birimFiyat,
  darbogaz,
  gelistir,
  gelistirmeMaliyeti,
  halkaHizi,
  saniyelikGelir,
  unSeviyesi,
} from '../game/motor';
import { oyunuDegistir, useDurum } from '../game/store';
import { HALKALAR, KUMASLAR, MOTIFLER, RENKLER, type HalkaId } from '../game/veri';
import { tasarimAdi } from '../lib/ad';
import { kalanSure, oran, para, sayi } from '../lib/bicim';
import { renk } from '../theme';

const HALKA_IKON: Record<HalkaId, typeof YumakIkon> = { iplik: YumakIkon, dokuma: TezgahIkon, satis: DukkanIkon };

export default function Atolye() {
  const { oyun: o, simdi } = useDurum();
  const { width } = useWindowDimensions();
  const sahneGenisligi = Math.min(width, 520) - 40;
  const un = unSeviyesi(o.toplamSatis);
  const dar = darbogaz(o);
  const stok = o.stok[anahtar(o.aktif)] ?? 0;
  const siparis = o.siparisler[0];

  return (
    <Ekran>
      <View style={s.ustSatir}>
        <Image source={require('../../assets/logo.png')} accessibilityLabel="A'la Eşarp logosu" style={s.logo} />
        <Baslik>A&apos;la Eşarp</Baslik>
      </View>

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
        <View accessible accessibilityLabel={`Kasa ${para(o.para)}, saniyede ${oran(saniyelikGelir(o))} ₺`}>
          <Metin tur="kalin" boyut={22}>
            {para(o.para)}
          </Metin>
          <Metin tur="yariKalin" boyut={13} renkKodu={renk.yesil}>
            +{oran(saniyelikGelir(o))} ₺/sn
          </Metin>
        </View>
        <View style={{ flex: 1, gap: 4 }}>
          <Metin boyut={12} renkKodu={renk.soluk}>
            Ün · <Metin boyut={12} tur="kalin">{un.ad}</Metin>
          </Metin>
          <Cubuk oran={un.ilerleme} yukseklik={5} />
        </View>
      </View>

      <AtolyeSahnesi
        genislik={sahneGenisligi}
        aktif={o.aktif}
        ilerleme={o.dokumaKismi}
        fiyat={para(birimFiyat(o, o.aktif))}
        raf={o.kesfedilen}
      />
      <View style={{ gap: 6 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'space-between', gap: 8 }}>
          <Metin stil={{ flex: 1 }} satir={1}>
            <Metin tur="kalin">Tezgâhta: </Metin>
            {tasarimAdi(o.aktif)}
          </Metin>
          <Metin renkKodu={renk.soluk}>Stok {sayi(stok)}</Metin>
        </View>
        <Cubuk oran={o.dokumaKismi} />
      </View>

      {siparis && (
        <Pressable accessibilityRole="button" onPress={() => router.navigate('/siparisler')} style={s.etiket}>
          <SiparisIkon boyut={26} renk={renk.gulKoyu} />
          <View style={{ flex: 1 }}>
            <Metin tur="yariKalin" satir={1}>
              {siparis.musteri}: {tasarimAdi(siparis.tasarim, true)}
            </Metin>
            <Metin boyut={12} renkKodu={renk.soluk}>
              Ödül {para(siparis.odul)} · {kalanSure(siparis.bitis - simdi)} kaldı
            </Metin>
          </View>
          <Metin tur="yariKalin" boyut={13} renkKodu={renk.gulKoyu}>
            Gör
          </Metin>
        </Pressable>
      )}

      <View>
        <Baslik boyut={22} stil={{ marginBottom: 6 }}>
          Üretim zinciri
        </Baslik>
        {(['iplik', 'dokuma', 'satis'] as HalkaId[]).map((h, i) => {
          const sv = o.seviyeler[h];
          const maliyet = gelistirmeMaliyeti(h, sv);
          const Ikon = HALKA_IKON[h];
          return (
            <View key={h}>
              {i > 0 && <View style={s.bag} />}
              <View style={s.halka}>
                <View style={s.ikonKutu}>
                  <Ikon />
                </View>
                <View style={s.halkaMetin}>
                  <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6 }}>
                    <Metin tur="yariKalin" boyut={15}>
                      {HALKALAR[h].ad}
                    </Metin>
                    <Metin boyut={13} renkKodu={renk.soluk}>
                      Sv. {sv}
                    </Metin>
                    {dar === h && (
                      <View style={s.darbogaz}>
                        <Metin boyut={11} tur="yariKalin" renkKodu={renk.acil}>
                          Darboğaz
                        </Metin>
                      </View>
                    )}
                  </View>
                  <Metin boyut={12} renkKodu={renk.soluk} satir={1}>
                    {asamaAdi(h, sv)} · {oran(halkaHizi(h, sv))} {HALKALAR[h].birim}
                  </Metin>
                </View>
                <Buton
                  baslik="Geliştir"
                  altBaslik={para(maliyet)}
                  erisimEtiketi={`${HALKALAR[h].ad} geliştir, ${para(maliyet)}`}
                  devreDisi={o.para < maliyet}
                  onPress={() => oyunuDegistir((x) => gelistir(x, h))}
                  stil={{ minWidth: 92 }}
                />
              </View>
            </View>
          );
        })}
      </View>

      <Pressable accessibilityRole="button" onPress={() => router.navigate('/tasarim')} style={s.kilitSatiri}>
        <Metin boyut={13} renkKodu={renk.soluk} stil={{ flex: 1 }}>
          <Metin boyut={13} tur="kalin">
            Boyahane ve desenler
          </Metin>
          {'  '}Renk {o.acikRenkler.length}/{RENKLER.length} · Motif {o.acikMotifler.length}/{MOTIFLER.length} · Kumaş{' '}
          {o.acikKumaslar.length}/{KUMASLAR.length}
        </Metin>
        <Metin tur="yariKalin" boyut={13} renkKodu={renk.gulKoyu}>
          Aç
        </Metin>
      </Pressable>
    </Ekran>
  );
}

const s = StyleSheet.create({
  ustSatir: { flexDirection: 'row', alignItems: 'center', gap: 10, paddingTop: 8 },
  logo: { width: 46, height: 46, borderRadius: 23, borderWidth: 1, borderColor: renk.cizgi },
  etiket: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 12,
    paddingVertical: 8,
    paddingLeft: 10,
    paddingRight: 14,
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: renk.pudra,
    borderTopLeftRadius: 6,
    borderBottomLeftRadius: 6,
    borderTopRightRadius: 22,
    borderBottomRightRadius: 22,
  },
  halka: { flexDirection: 'row', alignItems: 'center', gap: 12, paddingVertical: 4 },
  ikonKutu: {
    width: 44,
    height: 44,
    borderRadius: 22,
    backgroundColor: renk.pudraAcik,
    borderWidth: 1,
    borderColor: renk.pudra,
    alignItems: 'center',
    justifyContent: 'center',
  },
  halkaMetin: { flex: 1, minWidth: 0, paddingBottom: 6, borderBottomWidth: 1, borderBottomColor: renk.cizgi },
  bag: { marginLeft: 21, width: 0, height: 8, borderLeftWidth: 2, borderStyle: 'dotted', borderLeftColor: renk.gul },
  darbogaz: { backgroundColor: renk.acilZemin, borderRadius: 999, paddingHorizontal: 6, paddingVertical: 1 },
  kilitSatiri: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 10,
    borderWidth: 1.5,
    borderStyle: 'dashed',
    borderColor: renk.kilitCizgi,
    borderRadius: 16,
    padding: 12,
    minHeight: 44,
  },
});
