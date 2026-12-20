import { ActivityIndicator, Pressable, StyleSheet, Text } from 'react-native';

import { renk, yaricap } from '../theme';

type Props = {
  baslik: string;
  onPress: () => void;
  tur?: 'birincil' | 'ikincil';
  devreDisi?: boolean;
  yukleniyor?: boolean;
};

export function Buton({ baslik, onPress, tur = 'birincil', devreDisi, yukleniyor }: Props) {
  const birincil = tur === 'birincil';
  return (
    <Pressable
      accessibilityRole="button"
      accessibilityState={{ disabled: !!devreDisi }}
      onPress={onPress}
      disabled={devreDisi || yukleniyor}
      style={({ pressed }) => [
        stil.buton,
        birincil ? stil.birincil : stil.ikincil,
        (devreDisi || pressed) && { opacity: devreDisi ? 0.45 : 0.8 },
      ]}
    >
      {yukleniyor ? (
        <ActivityIndicator color={birincil ? '#fff' : renk.kahve} />
      ) : (
        <Text style={[stil.metin, { color: birincil ? '#fff' : renk.kahve }]}>{baslik}</Text>
      )}
    </Pressable>
  );
}

const stil = StyleSheet.create({
  buton: {
    minHeight: 52,
    borderRadius: yaricap.m,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 20,
  },
  birincil: { backgroundColor: renk.kahve },
  ikincil: { backgroundColor: 'transparent', borderWidth: 1.5, borderColor: renk.kahve },
  metin: { fontSize: 17, fontWeight: '600' },
});
