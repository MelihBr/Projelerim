import { createContext, useContext, useMemo, useState, type ReactNode } from 'react';

import type { FalBilgileri, FalSonucu, Fotograf, FotografTuru } from '../lib/types';

const VARSAYILAN_BILGILER: FalBilgileri = {
  isim: '',
  iliskiDurumu: 'belirtmek-istemiyorum',
  konu: 'genel',
  falci: 'teyze',
};

type FalDurumu = {
  fotograflar: Partial<Record<FotografTuru, Fotograf>>;
  fotografEkle: (f: Fotograf) => void;
  fotografSil: (tur: FotografTuru) => void;
  bilgiler: FalBilgileri;
  bilgileriGuncelle: (b: Partial<FalBilgileri>) => void;
  sonuc: FalSonucu | null;
  sonucAyarla: (s: FalSonucu | null) => void;
  sifirla: () => void;
};

const FalContext = createContext<FalDurumu | null>(null);

export function FalProvider({ children }: { children: ReactNode }) {
  const [fotograflar, setFotograflar] = useState<FalDurumu['fotograflar']>({});
  const [bilgiler, setBilgiler] = useState<FalBilgileri>(VARSAYILAN_BILGILER);
  const [sonuc, setSonuc] = useState<FalSonucu | null>(null);

  const deger = useMemo<FalDurumu>(
    () => ({
      fotograflar,
      fotografEkle: (f) => setFotograflar((onceki) => ({ ...onceki, [f.tur]: f })),
      fotografSil: (tur) =>
        setFotograflar((onceki) => {
          const kopya = { ...onceki };
          delete kopya[tur];
          return kopya;
        }),
      bilgiler,
      bilgileriGuncelle: (b) => setBilgiler((onceki) => ({ ...onceki, ...b })),
      sonuc,
      sonucAyarla: setSonuc,
      sifirla: () => {
        setFotograflar({});
        setSonuc(null);
      },
    }),
    [fotograflar, bilgiler, sonuc],
  );

  return <FalContext.Provider value={deger}>{children}</FalContext.Provider>;
}

export function useFal() {
  const ctx = useContext(FalContext);
  if (!ctx) throw new Error('useFal, FalProvider içinde kullanılmalı');
  return ctx;
}
