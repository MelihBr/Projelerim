import { memo, type ReactNode } from 'react';
import { Pressable, StyleSheet, Text, View, type StyleProp, type TextStyle, type ViewStyle } from 'react-native';
import Svg, { Defs, Pattern, Rect } from 'react-native-svg';

import { renk, yazi } from '../theme';

export function Baslik({ children, boyut = 30, stil }: { children: ReactNode; boyut?: number; stil?: StyleProp<TextStyle> }) {
  return (
    <Text accessibilityRole="header" style={[{ fontFamily: yazi.baslik, fontSize: boyut, color: renk.murekkep }, stil]}>
      {children}
    </Text>
  );
}

export function Metin({
  children,
  stil,
  tur = 'normal',
  boyut = 14,
  renkKodu = renk.murekkep,
  satir,
}: {
  children: ReactNode;
  stil?: StyleProp<TextStyle>;
  tur?: keyof typeof yazi;
  boyut?: number;
  renkKodu?: string;
  satir?: number;
}) {
  return (
    <Text numberOfLines={satir} style={[{ fontFamily: yazi[tur], fontSize: boyut, color: renkKodu }, stil]}>
      {children}
    </Text>
  );
}

export function Cubuk({ oran, yukseklik = 6, stil }: { oran: number; yukseklik?: number; stil?: StyleProp<ViewStyle> }) {
  const yuzde = Math.max(0, Math.min(1, oran)) * 100;
  return (
    <View
      accessibilityRole="progressbar"
      accessibilityValue={{ min: 0, max: 100, now: Math.round(yuzde) }}
      style={[{ height: yukseklik, borderRadius: yukseklik / 2, backgroundColor: renk.cubukZemin }, stil]}
    >
      <View style={{ width: `${yuzde}%`, height: yukseklik, borderRadius: yukseklik / 2, backgroundColor: renk.gul }} />
    </View>
  );
}

type ButonProps = {
  baslik: string;
  altBaslik?: string;
  onPress: () => void;
  tur?: 'dolu' | 'cerceve';
  devreDisi?: boolean;
  stil?: StyleProp<ViewStyle>;
  sol?: ReactNode;
  erisimEtiketi?: string;
};

export function Buton({ baslik, altBaslik, onPress, tur = 'dolu', devreDisi, stil, sol, erisimEtiketi }: ButonProps) {
  const dolu = tur === 'dolu';
  const yaziRengi = dolu ? '#FFFFFF' : renk.murekkep;
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityLabel={erisimEtiketi}
      accessibilityState={{ disabled: !!devreDisi }}
      disabled={devreDisi}
      onPress={onPress}
      style={({ pressed }) => [
        s.buton,
        dolu ? { backgroundColor: renk.murekkep } : { backgroundColor: '#FFFFFF', borderWidth: 1.5, borderColor: renk.murekkep },
        devreDisi && { opacity: 0.4 },
        pressed && { opacity: 0.75 },
        stil,
      ]}
    >
      {sol}
      <View style={{ alignItems: 'center' }}>
        <Text style={{ fontFamily: yazi.yariKalin, fontSize: altBaslik ? 13 : 15, color: yaziRengi }}>{baslik}</Text>
        {altBaslik ? <Text style={{ fontFamily: yazi.yariKalin, fontSize: 13, color: yaziRengi }}>{altBaslik}</Text> : null}
      </View>
    </Pressable>
  );
}

/** Ekran zemini: hafif keten dokusu (yatay ve dikey ince iplikler). */
export const Doku = memo(function Doku() {
  return (
    <View pointerEvents="none" style={StyleSheet.absoluteFill}>
      <Svg width="100%" height="100%">
        <Defs>
          <Pattern id="keten" width={4} height={4} patternUnits="userSpaceOnUse">
            <Rect width={4} height={1} fill="rgba(156,74,90,0.035)" />
            <Rect width={1} height={4} fill="rgba(156,74,90,0.03)" />
          </Pattern>
        </Defs>
        <Rect width="100%" height="100%" fill="url(#keten)" />
      </Svg>
    </View>
  );
});

const s = StyleSheet.create({
  buton: {
    minHeight: 44,
    borderRadius: 22,
    paddingHorizontal: 16,
    alignItems: 'center',
    justifyContent: 'center',
    flexDirection: 'row',
    gap: 8,
  },
});
