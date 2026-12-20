import type { ReactNode } from 'react';
import { ScrollView, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';

import { renk } from '../theme';
import { Doku } from './Ortak';

/** Her sekmenin ortak çerçevesi: keten dokulu zemin ve kaydırılabilir içerik. */
export function Ekran({ children, ust }: { children: ReactNode; ust?: ReactNode }) {
  return (
    <SafeAreaView edges={['top']} style={{ flex: 1, backgroundColor: renk.zemin }}>
      <Doku />
      {ust}
      <ScrollView contentContainerStyle={{ paddingHorizontal: 20, paddingBottom: 24, gap: 12 }}>
        <View style={{ gap: 12 }}>{children}</View>
      </ScrollView>
    </SafeAreaView>
  );
}
