import { Stack } from 'expo-router';
import { StatusBar } from 'expo-status-bar';

import { FalProvider } from '../state/FalContext';
import { renk } from '../theme';

export default function RootLayout() {
  return (
    <FalProvider>
      <StatusBar style="dark" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: renk.arkaPlan },
          headerTintColor: renk.kahve,
          headerShadowVisible: false,
          headerBackTitle: 'Geri',
          contentStyle: { backgroundColor: renk.arkaPlan },
        }}
      >
        <Stack.Screen name="index" options={{ headerShown: false }} />
        <Stack.Screen name="cek" options={{ title: 'Fincanını Çek' }} />
        <Stack.Screen name="bilgiler" options={{ title: 'Biraz Senden Bahset' }} />
        <Stack.Screen name="yorum" options={{ title: 'Falın', headerBackVisible: false }} />
      </Stack>
    </FalProvider>
  );
}
