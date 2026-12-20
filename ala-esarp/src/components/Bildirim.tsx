import { View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { useDurum } from '../game/store';
import { renk } from '../theme';
import { Baklava } from './Ikonlar';
import { Metin } from './Ortak';

const SURE_MS = 2500;

/** Ekranın üstünde kısa süre görünen bildirim (yeni tasarım keşfi gibi). */
export function Bildirim() {
  const { bildirim, simdi } = useDurum();
  const ust = useSafeAreaInsets().top;
  if (!bildirim || simdi - bildirim.zaman > SURE_MS) return null;
  return (
    <View
      accessibilityLiveRegion="polite"
      pointerEvents="none"
      style={{
        position: 'absolute',
        top: ust + 8,
        alignSelf: 'center',
        flexDirection: 'row',
        alignItems: 'center',
        gap: 8,
        backgroundColor: renk.murekkep,
        borderRadius: 999,
        paddingVertical: 10,
        paddingHorizontal: 16,
      }}
    >
      <Baklava renk={renk.gul} />
      <Metin tur="yariKalin" renkKodu="#FFFFFF">
        {bildirim.metin}
      </Metin>
    </View>
  );
}
