/**
 * Oyunun sabit verileri ve denge değerleri.
 * Ekonomiyi ayarlamak için çoğunlukla yalnızca bu dosyayı değiştirmek yeterli.
 */

export type RenkId = 'bordo' | 'kum' | 'lacivert' | 'zumrut' | 'hardal' | 'pudra';
export type MotifId = 'cizgi' | 'kilim' | 'cini' | 'ebru';
export type KumasId = 'pamuk' | 'ipek';
export type HalkaId = 'iplik' | 'dokuma' | 'satis';

export type Renk = { id: RenkId; ad: string; hex: string; acik: boolean; fiyat: number };
export type Motif = { id: MotifId; ad: string; carpan: number; fiyat: number };
export type Kumas = { id: KumasId; ad: string; taban: number; cile: number; fiyat: number };

/** fiyat 0 olanlar oyunun başında açıktır. */
export const RENKLER: Renk[] = [
  { id: 'bordo', ad: 'Bordo', hex: '#7B2D4F', acik: false, fiyat: 0 },
  { id: 'kum', ad: 'Kum', hex: '#D9C6A5', acik: true, fiyat: 0 },
  { id: 'lacivert', ad: 'Lacivert', hex: '#22335C', acik: false, fiyat: 400 },
  { id: 'zumrut', ad: 'Zümrüt', hex: '#1F5E4E', acik: false, fiyat: 2500 },
  { id: 'hardal', ad: 'Hardal', hex: '#C8922E', acik: false, fiyat: 12000 },
  { id: 'pudra', ad: 'Pudra', hex: '#E3B9B3', acik: true, fiyat: 40000 },
];

export const MOTIFLER: Motif[] = [
  { id: 'cizgi', ad: 'Çizgi', carpan: 1, fiyat: 0 },
  { id: 'kilim', ad: 'Kilim', carpan: 1.2, fiyat: 0 },
  { id: 'cini', ad: 'Çini', carpan: 1.5, fiyat: 8000 },
  { id: 'ebru', ad: 'Ebru', carpan: 1.4, fiyat: 60000 },
];

/** cile: bir eşarp için harcanan iplik çilesi. taban: satış fiyatının tabanı (₺). */
export const KUMASLAR: Kumas[] = [
  { id: 'pamuk', ad: 'Pamuk', taban: 6, cile: 4, fiyat: 0 },
  { id: 'ipek', ad: 'İpek', taban: 20, cile: 8, fiyat: 150000 },
];

/** Bu renk + motif ikilileri "nadir"dir ve 2 kat fiyata satılır. */
export const NADIRLER: [RenkId, MotifId][] = [
  ['lacivert', 'cini'],
  ['hardal', 'ebru'],
  ['bordo', 'kilim'],
  ['zumrut', 'cizgi'],
  ['pudra', 'ebru'],
  ['kum', 'cini'],
];

export const HALKALAR: Record<
  HalkaId,
  { ad: string; birim: string; taban: number; hiz: number; asamalar: [number, string][] }
> = {
  iplik: {
    ad: 'İplik',
    birim: 'çile / sn',
    taban: 10,
    hiz: 2,
    asamalar: [
      [1, 'El iği'],
      [10, 'Pamuk tarlası'],
      [25, 'İplik fabrikası'],
      [50, 'İplik holdingi'],
    ],
  },
  dokuma: {
    ad: 'Dokuma',
    birim: 'eşarp / sn',
    taban: 25,
    hiz: 0.15,
    asamalar: [
      [1, 'El tezgâhı'],
      [10, 'Makineli tezgâh'],
      [25, 'Dokuma fabrikası'],
      [50, 'Tekstil kampüsü'],
    ],
  },
  satis: {
    ad: 'Satış',
    birim: 'müşteri / sn',
    taban: 20,
    hiz: 0.2,
    asamalar: [
      [1, 'Pazar tezgâhı'],
      [10, 'Butik'],
      [25, 'AVM mağazası'],
      [50, 'Mağaza zinciri'],
    ],
  },
};

/** Her seviyede maliyet bu oranla artar. */
export const MALIYET_ARTISI = 1.21;
/** Bu seviyelere ulaşınca halkanın hızı ayrıca 2 katına çıkar. */
export const HIZ_ESIKLERI = [10, 25, 50, 100];

/** Toplam satılan eşarpa göre ün seviyeleri ve satış fiyatına bonusları. */
export const UN_SEVIYELERI: { esik: number; ad: string; bonus: number }[] = [
  { esik: 0, ad: 'Çırak', bonus: 0 },
  { esik: 300, ad: 'Mahalle Ustası', bonus: 0.1 },
  { esik: 5000, ad: 'Çarşı Ustası', bonus: 0.25 },
  { esik: 60000, ad: 'Şehir Markası', bonus: 0.5 },
  { esik: 800000, ad: 'Ülke Markası', bonus: 1 },
];

/** Bir motifin tüm renk × kumaş kombinasyonları keşfedilince satışlara eklenen bonus. */
export const SERI_BONUSU = 0.1;

export const BASLANGIC_PARASI = 20;
export const CEVRIMDISI_SINIR_SN = 4 * 60 * 60;
export const CEVRIMDISI_ALT_SINIR_SN = 60;

export const SIPARIS = {
  enFazla: 3,
  ilkSn: 30,
  araliktSn: 180,
  sureMinDk: 10,
  sureMaxDk: 30,
  odulCarpani: 3,
};

export const SIPARIS_MUSTERILERI = [
  'Butik Lale',
  'Düğün siparişi',
  'Otel hediyelik',
  'Kına gecesi',
  'Mezuniyet töreni',
  'Çarşı dükkânı',
  'Turist kafilesi',
  'Anneler günü',
];
