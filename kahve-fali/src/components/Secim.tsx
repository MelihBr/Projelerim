import { Pressable, StyleSheet, Text, View } from 'react-native';

import { renk, yaricap } from '../theme';

type Props<T extends string> = {
  secenekler: { id: T; etiket: string }[];
  secili: T;
  onSec: (id: T) => void;
};

/** Yatayda sarılan seçim çipleri. */
export function Secim<T extends string>({ secenekler, secili, onSec }: Props<T>) {
  return (
    <View style={stil.sarmal}>
      {secenekler.map((s) => {
        const aktif = s.id === secili;
        return (
          <Pressable
            key={s.id}
            accessibilityRole="radio"
            accessibilityState={{ selected: aktif }}
            onPress={() => onSec(s.id)}
            style={[stil.cip, aktif && stil.cipAktif]}
          >
            <Text style={[stil.metin, aktif && stil.metinAktif]}>{s.etiket}</Text>
          </Pressable>
        );
      })}
    </View>
  );
}

const stil = StyleSheet.create({
  sarmal: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  cip: {
    paddingVertical: 9,
    paddingHorizontal: 14,
    borderRadius: yaricap.l,
    borderWidth: 1,
    borderColor: renk.cizgi,
    backgroundColor: renk.kart,
  },
  cipAktif: { backgroundColor: renk.kahve, borderColor: renk.kahve },
  metin: { color: renk.metin, fontSize: 15 },
  metinAktif: { color: '#fff', fontWeight: '600' },
});
