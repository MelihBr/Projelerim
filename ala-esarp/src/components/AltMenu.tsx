import type { BottomTabBarProps } from 'expo-router/js-tabs';
import { Pressable, StyleSheet, Text, View } from 'react-native';
import { useSafeAreaInsets } from 'react-native-safe-area-context';

import { renk, yazi } from '../theme';
import { AtolyeIkon, Baklava, KoleksiyonIkon, MagazaIkon, SiparisIkon, TasarimIkon } from './Ikonlar';

const SEKMELER: Record<string, { ad: string; Ikon: typeof AtolyeIkon }> = {
  index: { ad: 'Atölye', Ikon: AtolyeIkon },
  tasarim: { ad: 'Tasarım', Ikon: TasarimIkon },
  koleksiyon: { ad: 'Koleksiyon', Ikon: KoleksiyonIkon },
  siparisler: { ad: 'Siparişler', Ikon: SiparisIkon },
  magaza: { ad: 'Mağaza', Ikon: MagazaIkon },
};

export function AltMenu({ state, emitter, navigateToTab, rozetler }: BottomTabBarProps & { rozetler?: Record<string, number> }) {
  const alt = useSafeAreaInsets().bottom;
  return (
    <View accessibilityRole="tablist" style={[s.kap, { paddingBottom: Math.max(alt, 10) }]}>
      {state.routes.map((route, i) => {
        const sekme = SEKMELER[route.name];
        if (!sekme) return null;
        const secili = state.index === i;
        const rozet = rozetler?.[route.name] ?? 0;
        const renkKodu = secili ? renk.murekkep : renk.soluk;
        return (
          <Pressable
            key={route.key}
            accessibilityRole="tab"
            accessibilityState={{ selected: secili }}
            accessibilityLabel={rozet ? `${sekme.ad}, ${rozet} hazır` : sekme.ad}
            onPress={() => {
              const olay = emitter.emit({ type: 'tabPress', target: route.key, canPreventDefault: true });
              if (!secili && !olay.defaultPrevented) navigateToTab(route.key);
            }}
            style={s.sekme}
          >
            <Baklava renk={secili ? renk.gulKoyu : 'transparent'} />
            <View>
              <sekme.Ikon renk={renkKodu} />
              {rozet > 0 && <View style={s.rozet} />}
            </View>
            <Text style={{ fontSize: 11, fontFamily: secili ? yazi.yariKalin : yazi.normal, color: renkKodu }}>{sekme.ad}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const s = StyleSheet.create({
  kap: {
    flexDirection: 'row',
    backgroundColor: renk.zemin,
    borderTopWidth: 1,
    borderTopColor: renk.cizgi,
    paddingTop: 2,
    paddingHorizontal: 4,
  },
  sekme: { flex: 1, alignItems: 'center', gap: 2, paddingVertical: 4, minHeight: 48 },
  rozet: {
    position: 'absolute',
    top: -1,
    right: -4,
    width: 9,
    height: 9,
    borderRadius: 5,
    backgroundColor: renk.gulKoyu,
    borderWidth: 1.5,
    borderColor: renk.zemin,
  },
});
