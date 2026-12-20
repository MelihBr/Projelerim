import type { FalciId, FotografTuru, IliskiDurumu, Konu } from './types';

export const FOTOGRAF_ADIMLARI: { tur: FotografTuru; baslik: string; ipucu: string }[] = [
  {
    tur: 'fincan1',
    baslik: 'Fincanın içi (kulp tarafı)',
    ipucu: 'Kulp sağda olacak şekilde, fincanın içini tepeden çek.',
  },
  {
    tur: 'fincan2',
    baslik: 'Fincanın içi (karşı taraf)',
    ipucu: 'Fincanı çevir, kulp solda kalsın. Yine tepeden çek.',
  },
  {
    tur: 'tabak',
    baslik: 'Tabak',
    ipucu: 'Fincanı kaldır, tabağı tepeden ve gölgesiz çek.',
  },
];

export const ILISKI_DURUMLARI: { id: IliskiDurumu; etiket: string }[] = [
  { id: 'belirtmek-istemiyorum', etiket: 'Belirtmeyeyim' },
  { id: 'bekar', etiket: 'Bekar' },
  { id: 'iliskisi-var', etiket: 'İlişkim var' },
  { id: 'evli', etiket: 'Evli' },
  { id: 'karisik', etiket: 'Karışık' },
];

export const KONULAR: { id: Konu; etiket: string }[] = [
  { id: 'genel', etiket: 'Genel' },
  { id: 'ask', etiket: 'Aşk' },
  { id: 'kariyer', etiket: 'İş / Okul' },
  { id: 'para', etiket: 'Para' },
  { id: 'saglik', etiket: 'Sağlık' },
  { id: 'aile', etiket: 'Aile' },
];

export const FALCILAR: { id: FalciId; ad: string; aciklama: string; emoji: string }[] = [
  {
    id: 'teyze',
    ad: 'Nazmiye Teyze',
    aciklama: 'Samimi, "kuzum" diye başlayan, mahallenin bilge falcısı.',
    emoji: '🧕',
  },
  {
    id: 'mistik',
    ad: 'Madam Selin',
    aciklama: 'Gizemli, şiirsel ve sembollere derinlemesine bakan.',
    emoji: '🔮',
  },
  {
    id: 'arkadas',
    ad: 'Kanka Ece',
    aciklama: 'Esprili, lafı dolandırmayan, arkadaş sohbeti tadında.',
    emoji: '😄',
  },
];
