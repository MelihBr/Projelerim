import { router } from 'expo-router';
import { StyleSheet, View } from 'react-native';
import Svg, { Circle, Path } from 'react-native-svg';

import { Esarp } from '../components/Desen';
import { Ekran } from '../components/Ekran';
import { SaatIkon } from '../components/Ikonlar';
import { Baslik, Buton, Cubuk, Metin } from '../components/Ortak';
import { anahtar, siparisTeslim, tasarimSec, type Siparis } from '../game/motor';
import { oyunuDegistir, useDurum } from '../game/store';
import { SIPARIS } from '../game/veri';
import { tasarimAdi } from '../lib/ad';
import { kalanSure, para } from '../lib/bicim';
import { renk } from '../theme';

export default function Siparisler() {
  const { oyun: o, simdi } = useDurum();
  const sonraki = Math.max(0, o.sonrakiSiparis - simdi);

  return (
    <Ekran>
      <View style={{ paddingTop: 8 }}>
        <Baslik>Siparişler</Baslik>
        <Metin renkKodu={renk.soluk}>Süresi bitmeden teslim et, {SIPARIS.odulCarpani} kat kazan.</Metin>
      </View>

      {/* Etiketlerin asıldığı çubuk */}
      <View style={s.cubuk} />

      {o.siparisler.length === 0 && (
        <View style={s.bos}>
          <Metin renkKodu={renk.soluk}>Şu an bekleyen sipariş yok.</Metin>
        </View>
      )}

      {o.siparisler.map((sp) => (
        <Etiket key={sp.id} sp={sp} stok={o.stok[anahtar(sp.tasarim)] ?? 0} aktifMi={anahtar(o.aktif) === anahtar(sp.tasarim)} simdi={simdi} />
      ))}

      <View style={{ flexDirection: 'row', alignItems: 'center', gap: 6, justifyContent: 'center' }}>
        <SaatIkon renk={renk.soluk} />
        <Metin boyut={13} renkKodu={renk.soluk}>
          {o.siparisler.length >= SIPARIS.enFazla
            ? `En fazla ${SIPARIS.enFazla} sipariş birikir`
            : `Yeni sipariş ${kalanSure(sonraki)} içinde`}
        </Metin>
      </View>
    </Ekran>
  );
}

function Etiket({ sp, stok, aktifMi, simdi }: { sp: Siparis; stok: number; aktifMi: boolean; simdi: number }) {
  const kalan = sp.bitis - simdi;
  const hazir = stok >= sp.adet;
  const acil = kalan < 3 * 60 * 1000;
  return (
    <View style={s.etiketKap}>
      {/* İp */}
      <Svg width={20} height={18} style={{ alignSelf: 'center' }}>
        <Path d="M10 0v12" stroke={renk.ahsapAcik} strokeWidth={1.5} />
        <Circle cx={10} cy={14} r={3} fill="none" stroke={renk.ahsap} strokeWidth={1.5} />
      </Svg>
      <View style={[s.etiket, hazir && { borderColor: renk.yesil }]}>
        <Esarp tasarim={sp.tasarim} genislik={64} yukseklik={80} erisimEtiketi={tasarimAdi(sp.tasarim)} />
        <View style={{ flex: 1, gap: 4 }}>
          <Metin tur="yariKalin" boyut={15}>
            {sp.musteri}
          </Metin>
          <Metin boyut={13} renkKodu={renk.soluk}>
            {sp.adet} × {tasarimAdi(sp.tasarim, true)}
          </Metin>
          <Cubuk oran={stok / sp.adet} yukseklik={5} />
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
            <Metin boyut={12}>
              Stok {Math.min(stok, sp.adet)}/{sp.adet}
            </Metin>
            <Metin boyut={12} tur="yariKalin" renkKodu={acil ? renk.acil : renk.soluk}>
              {kalanSure(kalan)}
            </Metin>
          </View>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 8, marginTop: 4 }}>
            <Metin tur="kalin" stil={{ flex: 1 }}>
              {para(sp.odul)}
            </Metin>
            {hazir ? (
              <Buton baslik="Teslim et" onPress={() => oyunuDegistir((x) => siparisTeslim(x, sp.id))} />
            ) : (
              <Buton
                tur="cerceve"
                baslik={aktifMi ? 'Dokunuyor' : 'Üret'}
                devreDisi={aktifMi}
                onPress={() => {
                  if (oyunuDegistir((x) => tasarimSec(x, sp.tasarim))) router.navigate('/');
                }}
              />
            )}
          </View>
        </View>
      </View>
    </View>
  );
}

const s = StyleSheet.create({
  cubuk: { height: 8, borderRadius: 4, backgroundColor: renk.ahsap, marginBottom: -12, marginHorizontal: -4 },
  bos: { alignItems: 'center', paddingVertical: 24 },
  etiketKap: { gap: 0 },
  etiket: {
    flexDirection: 'row',
    gap: 14,
    padding: 12,
    backgroundColor: '#FFFFFF',
    borderRadius: 14,
    borderTopLeftRadius: 28,
    borderTopRightRadius: 28,
    borderWidth: 1.5,
    borderColor: renk.pudra,
  },
});
