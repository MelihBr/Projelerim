import { useState } from 'react';
import { Modal, StyleSheet, View } from 'react-native';
import Svg, { Defs, Rect } from 'react-native-svg';

import { cevrimdisiTopla, useDurum } from '../game/store';
import { para, sayi, uzunSure } from '../lib/bicim';
import { reklamIzle } from '../lib/reklam';
import { renk } from '../theme';
import { DesenKarosu } from './Desen';
import { VideoIkon } from './Ikonlar';
import { Baslik, Buton, Doku, Metin } from './Ortak';

/** Oyuncu döndüğünde "sen yokken" kazancını gösteren pencere. */
export function CevrimdisiPencere() {
  const { cevrimdisi: ozet, oyun } = useDurum();
  const [bekliyor, setBekliyor] = useState(false);
  if (!ozet) return null;

  async function ikiKat() {
    setBekliyor(true);
    const izlendi = await reklamIzle();
    setBekliyor(false);
    cevrimdisiTopla(izlendi);
  }

  return (
    <Modal transparent animationType="fade" visible onRequestClose={() => cevrimdisiTopla(false)}>
      <View style={s.perde}>
        <View accessibilityViewIsModal style={s.pencere}>
          <Doku />
          <Svg width={120} height={84} viewBox="0 0 120 84" style={{ alignSelf: 'center' }} accessible accessibilityLabel="Katlanmış eşarplar">
            <Defs>
              <DesenKarosu id="syAktif" tasarim={oyun.aktif} olcek={0.6} />
            </Defs>
            <Rect x={10} y={52} width={100} height={22} rx={4} fill="#1F5E4E" />
            <Rect x={16} y={32} width={88} height={22} rx={4} fill="#E3B9B3" />
            <Rect x={22} y={12} width={76} height={22} rx={4} fill="url(#syAktif)" />
          </Svg>
          <View style={{ alignItems: 'center', gap: 4 }}>
            <Baslik boyut={28} stil={{ textAlign: 'center' }}>
              Sen yokken atölye çalıştı
            </Baslik>
            <Metin renkKodu={renk.soluk}>{uzunSure(ozet.sureSn)} uzaktaydın</Metin>
          </View>
          <Metin tur="kalin" boyut={34} renkKodu={renk.yesil} stil={{ textAlign: 'center' }}>
            +{para(ozet.kazanc)}
          </Metin>
          <View style={s.liste}>
            <Satir ad="Dokunan eşarp" deger={sayi(ozet.dokunan)} />
            <Satir ad="Satılan eşarp" deger={sayi(ozet.satilan)} />
            <Satir ad="Yeni sipariş" deger={sayi(ozet.yeniSiparis)} />
          </View>
          <Buton
            baslik={bekliyor ? 'Video oynatılıyor…' : 'Kısa video izle, 2 katını al'}
            onPress={ikiKat}
            devreDisi={bekliyor}
            sol={<VideoIkon />}
            stil={{ minHeight: 54, borderRadius: 14 }}
          />
          <Buton
            tur="cerceve"
            baslik={`${para(ozet.kazanc)} topla`}
            onPress={() => cevrimdisiTopla(false)}
            devreDisi={bekliyor}
            stil={{ borderRadius: 14 }}
          />
          <Metin boyut={12} renkKodu={renk.soluk} stil={{ textAlign: 'center', lineHeight: 17 }}>
            Atölye en fazla 4 saat kendi kendine çalışır.
          </Metin>
        </View>
      </View>
    </Modal>
  );
}

function Satir({ ad, deger }: { ad: string; deger: string }) {
  return (
    <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}>
      <Metin renkKodu={renk.soluk}>{ad}</Metin>
      <Metin tur="kalin">{deger}</Metin>
    </View>
  );
}

const s = StyleSheet.create({
  perde: { flex: 1, backgroundColor: 'rgba(28,23,25,0.7)', alignItems: 'center', justifyContent: 'center', padding: 20 },
  pencere: {
    width: '100%',
    maxWidth: 380,
    backgroundColor: renk.zemin,
    borderRadius: 24,
    padding: 20,
    paddingTop: 24,
    gap: 14,
    overflow: 'hidden',
  },
  liste: {
    backgroundColor: '#FFFFFF',
    borderWidth: 1,
    borderColor: renk.cizgi,
    borderRadius: 14,
    padding: 12,
    gap: 8,
  },
});
