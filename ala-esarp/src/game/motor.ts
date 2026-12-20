/**
 * Oyun motoru: saf fonksiyonlar. Hiçbiri React veya cihaz API'si kullanmaz,
 * bu yüzden testlerle doğrudan denenebilir.
 */
import {
  BASLANGIC_PARASI,
  CEVRIMDISI_ALT_SINIR_SN,
  CEVRIMDISI_SINIR_SN,
  HALKALAR,
  HIZ_ESIKLERI,
  KUMASLAR,
  MALIYET_ARTISI,
  MOTIFLER,
  NADIRLER,
  RENKLER,
  SERI_BONUSU,
  SIPARIS,
  SIPARIS_MUSTERILERI,
  UN_SEVIYELERI,
  type HalkaId,
  type KumasId,
  type MotifId,
  type RenkId,
} from './veri';

export type Tasarim = { renk: RenkId; motif: MotifId; kumas: KumasId };

export type Siparis = {
  id: string;
  musteri: string;
  tasarim: Tasarim;
  adet: number;
  odul: number;
  bitis: number;
};

export type Oyun = {
  surum: 1;
  para: number;
  iplik: number;
  seviyeler: Record<HalkaId, number>;
  aktif: Tasarim;
  stok: Record<string, number>;
  dokumaKismi: number;
  satisKismi: number;
  kesfedilen: string[];
  acikRenkler: RenkId[];
  acikMotifler: MotifId[];
  acikKumaslar: KumasId[];
  toplamSatis: number;
  toplamKazanc: number;
  siparisler: Siparis[];
  sonrakiSiparis: number;
  siparisSayaci: number;
  sonGorulme: number;
};

export const anahtar = (t: Tasarim) => `${t.renk}-${t.motif}-${t.kumas}`;

export function anahtarCoz(k: string): Tasarim {
  const [renk, motif, kumas] = k.split('-') as [RenkId, MotifId, KumasId];
  return { renk, motif, kumas };
}

export function yeniOyun(simdi: number): Oyun {
  return {
    surum: 1,
    para: BASLANGIC_PARASI,
    iplik: 0,
    seviyeler: { iplik: 1, dokuma: 1, satis: 1 },
    aktif: { renk: 'bordo', motif: 'cizgi', kumas: 'pamuk' },
    stok: {},
    dokumaKismi: 0,
    satisKismi: 0,
    kesfedilen: [],
    acikRenkler: RENKLER.filter((r) => r.fiyat === 0).map((r) => r.id),
    acikMotifler: MOTIFLER.filter((m) => m.fiyat === 0).map((m) => m.id),
    acikKumaslar: KUMASLAR.filter((k) => k.fiyat === 0).map((k) => k.id),
    toplamSatis: 0,
    toplamKazanc: 0,
    siparisler: [],
    sonrakiSiparis: simdi + SIPARIS.ilkSn * 1000,
    siparisSayaci: 0,
    sonGorulme: simdi,
  };
}

// ---------- Hesaplar ----------

export function hizCarpani(seviye: number) {
  return HIZ_ESIKLERI.reduce((c, esik) => (seviye >= esik ? c * 2 : c), 1);
}

export function halkaHizi(halka: HalkaId, seviye: number) {
  return HALKALAR[halka].hiz * seviye * hizCarpani(seviye);
}

export function gelistirmeMaliyeti(halka: HalkaId, seviye: number) {
  return Math.ceil(HALKALAR[halka].taban * Math.pow(MALIYET_ARTISI, seviye - 1));
}

export function asamaAdi(halka: HalkaId, seviye: number) {
  let ad = HALKALAR[halka].asamalar[0][1];
  for (const [esik, a] of HALKALAR[halka].asamalar) if (seviye >= esik) ad = a;
  return ad;
}

export function unSeviyesi(toplamSatis: number) {
  let i = 0;
  UN_SEVIYELERI.forEach((u, j) => {
    if (toplamSatis >= u.esik) i = j;
  });
  const simdiki = UN_SEVIYELERI[i];
  const sonraki = UN_SEVIYELERI[i + 1];
  const ilerleme = sonraki ? (toplamSatis - simdiki.esik) / (sonraki.esik - simdiki.esik) : 1;
  return { ...simdiki, sonraki, ilerleme };
}

export function nadirMi(t: Tasarim) {
  return NADIRLER.some(([r, m]) => r === t.renk && m === t.motif);
}

/** Tamamlanan motif serisi sayısı (bir motifin 6 renk × 2 kumaş = 12 tasarımı). */
export function tamamlananSeriler(kesfedilen: string[]): MotifId[] {
  const set = new Set(kesfedilen);
  return MOTIFLER.filter((m) =>
    RENKLER.every((r) => KUMASLAR.every((k) => set.has(anahtar({ renk: r.id, motif: m.id, kumas: k.id })))),
  ).map((m) => m.id);
}

export function seriIlerlemesi(kesfedilen: string[], motif: MotifId) {
  const set = new Set(kesfedilen);
  let n = 0;
  for (const r of RENKLER) for (const k of KUMASLAR) if (set.has(anahtar({ renk: r.id, motif, kumas: k.id }))) n++;
  return { bulunan: n, toplam: RENKLER.length * KUMASLAR.length };
}

export const TOPLAM_TASARIM = RENKLER.length * MOTIFLER.length * KUMASLAR.length;

export function birimFiyat(o: Pick<Oyun, 'toplamSatis' | 'kesfedilen'>, t: Tasarim) {
  const kumas = KUMASLAR.find((k) => k.id === t.kumas)!;
  const motif = MOTIFLER.find((m) => m.id === t.motif)!;
  const un = unSeviyesi(o.toplamSatis).bonus;
  const seri = tamamlananSeriler(o.kesfedilen).length * SERI_BONUSU;
  return kumas.taban * motif.carpan * (nadirMi(t) ? 2 : 1) * (1 + un) * (1 + seri);
}

export function cileMaliyeti(t: Tasarim) {
  return KUMASLAR.find((k) => k.id === t.kumas)!.cile;
}

/** Saniyedeki gerçek gelir tahmini (darboğazı hesaba katar). */
export function saniyelikGelir(o: Oyun) {
  const cile = cileMaliyeti(o.aktif);
  const uretim = Math.min(halkaHizi('dokuma', o.seviyeler.dokuma), halkaHizi('iplik', o.seviyeler.iplik) / cile);
  const satis = Math.min(uretim, halkaHizi('satis', o.seviyeler.satis));
  return satis * birimFiyat(o, o.aktif);
}

/** Üretimi en çok yavaşlatan halka. */
export function darbogaz(o: Oyun): HalkaId {
  const cile = cileMaliyeti(o.aktif);
  const hizlar: [HalkaId, number][] = [
    ['iplik', halkaHizi('iplik', o.seviyeler.iplik) / cile],
    ['dokuma', halkaHizi('dokuma', o.seviyeler.dokuma)],
    ['satis', halkaHizi('satis', o.seviyeler.satis)],
  ];
  return hizlar.reduce((a, b) => (b[1] < a[1] ? b : a))[0];
}

// ---------- Zaman akışı ----------

export type AdimSonucu = { oyun: Oyun; dokunan: number; satilan: number; kazanc: number; yeniKesifler: string[] };

/** Oyunu dt saniye ilerletir. */
/** Açık siparişler için ayrılan (dükkânda satılmayan) adet. */
export function ayrilan(o: Pick<Oyun, 'siparisler'>, k: string) {
  return o.siparisler.filter((s) => anahtar(s.tasarim) === k).reduce((t, s) => t + s.adet, 0);
}

export function adim(o: Oyun, dt: number, simdi: number): AdimSonucu {
  const n: Oyun = { ...o, stok: { ...o.stok }, kesfedilen: o.kesfedilen };
  const k = anahtar(n.aktif);
  const cile = cileMaliyeti(n.aktif);

  // 1) İplik
  n.iplik += halkaHizi('iplik', n.seviyeler.iplik) * dt;

  // 2) Dokuma: çile yettiği kadar
  const dokumaKapasitesi = halkaHizi('dokuma', n.seviyeler.dokuma) * dt;
  const dokunabilir = Math.min(dokumaKapasitesi, n.iplik / cile);
  n.iplik -= dokunabilir * cile;
  n.dokumaKismi += dokunabilir;
  const dokunan = Math.floor(n.dokumaKismi);
  const yeniKesifler: string[] = [];
  if (dokunan > 0) {
    n.dokumaKismi -= dokunan;
    n.stok[k] = (n.stok[k] ?? 0) + dokunan;
    if (!n.kesfedilen.includes(k)) {
      n.kesfedilen = [...n.kesfedilen, k];
      yeniKesifler.push(k);
    }
  }

  // 3) Satış: yalnızca tezgâhtaki tasarımdan. Açık siparişler için gereken
  // adet ayrılır, böylece sipariş stoğu dükkânda satılıp erimez.
  n.satisKismi += halkaHizi('satis', n.seviyeler.satis) * dt;
  const stokta = Math.max(0, (n.stok[k] ?? 0) - ayrilan(n, k));
  const satilan = Math.min(Math.floor(n.satisKismi), stokta);
  n.satisKismi -= satilan;
  // Stok yokken müşteri kapasitesi birikmesin (en fazla bir müşteri bekler).
  if (stokta - satilan === 0) n.satisKismi = Math.min(n.satisKismi, 1);
  let kazanc = 0;
  if (satilan > 0) {
    kazanc = satilan * birimFiyat(n, n.aktif);
    n.stok[k] = (n.stok[k] ?? 0) - satilan;
    n.para += kazanc;
    n.toplamSatis += satilan;
    n.toplamKazanc += kazanc;
  }

  // 4) Siparişler
  n.siparisler = n.siparisler.filter((s) => s.bitis > simdi);
  if (simdi >= n.sonrakiSiparis) {
    if (n.siparisler.length < SIPARIS.enFazla) {
      n.siparisler = [...n.siparisler, siparisUret(n, simdi, Math.random)];
      n.siparisSayaci += 1;
    }
    n.sonrakiSiparis = simdi + SIPARIS.araliktSn * 1000;
  }

  return { oyun: n, dokunan, satilan, kazanc, yeniKesifler };
}

export function siparisUret(o: Oyun, simdi: number, rnd: () => number): Siparis {
  const sec = <T,>(dizi: T[]) => dizi[Math.floor(rnd() * dizi.length)];
  const tasarim: Tasarim = {
    renk: sec(o.acikRenkler),
    motif: sec(o.acikMotifler),
    kumas: sec(o.acikKumaslar),
  };
  const unIndex = UN_SEVIYELERI.findIndex((u) => u.ad === unSeviyesi(o.toplamSatis).ad);
  const adet = 2 + Math.floor(rnd() * (3 + unIndex * 2));
  const sureDk = SIPARIS.sureMinDk + Math.floor(rnd() * (SIPARIS.sureMaxDk - SIPARIS.sureMinDk + 1));
  return {
    id: `s${o.siparisSayaci + 1}-${simdi}`,
    musteri: sec(SIPARIS_MUSTERILERI),
    tasarim,
    adet,
    odul: Math.round(birimFiyat(o, tasarim) * adet * SIPARIS.odulCarpani),
    bitis: simdi + sureDk * 60 * 1000,
  };
}

// ---------- Oyuncu eylemleri ----------

export function gelistir(o: Oyun, halka: HalkaId): Oyun | null {
  const maliyet = gelistirmeMaliyeti(halka, o.seviyeler[halka]);
  if (o.para < maliyet) return null;
  return { ...o, para: o.para - maliyet, seviyeler: { ...o.seviyeler, [halka]: o.seviyeler[halka] + 1 } };
}

export function tasarimSec(o: Oyun, t: Tasarim): Oyun | null {
  if (!o.acikRenkler.includes(t.renk) || !o.acikMotifler.includes(t.motif) || !o.acikKumaslar.includes(t.kumas)) {
    return null;
  }
  return { ...o, aktif: t, dokumaKismi: 0 };
}

export function renkAc(o: Oyun, id: RenkId): Oyun | null {
  const r = RENKLER.find((x) => x.id === id)!;
  if (o.acikRenkler.includes(id) || o.para < r.fiyat) return null;
  return { ...o, para: o.para - r.fiyat, acikRenkler: [...o.acikRenkler, id] };
}

export function motifAc(o: Oyun, id: MotifId): Oyun | null {
  const m = MOTIFLER.find((x) => x.id === id)!;
  if (o.acikMotifler.includes(id) || o.para < m.fiyat) return null;
  return { ...o, para: o.para - m.fiyat, acikMotifler: [...o.acikMotifler, id] };
}

export function kumasAc(o: Oyun, id: KumasId): Oyun | null {
  const k = KUMASLAR.find((x) => x.id === id)!;
  if (o.acikKumaslar.includes(id) || o.para < k.fiyat) return null;
  return { ...o, para: o.para - k.fiyat, acikKumaslar: [...o.acikKumaslar, id] };
}

export function siparisTeslim(o: Oyun, id: string): Oyun | null {
  const s = o.siparisler.find((x) => x.id === id);
  if (!s) return null;
  const k = anahtar(s.tasarim);
  if ((o.stok[k] ?? 0) < s.adet) return null;
  return {
    ...o,
    stok: { ...o.stok, [k]: o.stok[k] - s.adet },
    para: o.para + s.odul,
    toplamKazanc: o.toplamKazanc + s.odul,
    toplamSatis: o.toplamSatis + s.adet,
    siparisler: o.siparisler.filter((x) => x.id !== id),
  };
}

// ---------- Çevrimdışı ----------

export type CevrimdisiOzet = { sureSn: number; kazanc: number; dokunan: number; satilan: number; yeniSiparis: number };

/** Oyuncu yokken geçen süreyi (en fazla 4 saat) saniye saniye işletir. */
export function cevrimdisiIlerlet(o: Oyun, simdi: number): { oyun: Oyun; ozet: CevrimdisiOzet | null } {
  const gecen = Math.floor((simdi - o.sonGorulme) / 1000);
  if (gecen < CEVRIMDISI_ALT_SINIR_SN) return { oyun: { ...o, sonGorulme: simdi }, ozet: null };
  const sure = Math.min(gecen, CEVRIMDISI_SINIR_SN);
  const baslangic = simdi - sure * 1000;
  let n = o;
  const ozet: CevrimdisiOzet = { sureSn: sure, kazanc: 0, dokunan: 0, satilan: 0, yeniSiparis: 0 };
  const onceSiparis = o.siparisSayaci;
  for (let i = 1; i <= sure; i++) {
    const r = adim(n, 1, baslangic + i * 1000);
    n = r.oyun;
    ozet.kazanc += r.kazanc;
    ozet.dokunan += r.dokunan;
    ozet.satilan += r.satilan;
  }
  ozet.yeniSiparis = n.siparisSayaci - onceSiparis;
  return { oyun: { ...n, sonGorulme: simdi }, ozet };
}

/** "2 katını al" seçilirse kazancın bir katı daha eklenir. */
export function cevrimdisiIkiKat(o: Oyun, ozet: CevrimdisiOzet): Oyun {
  return { ...o, para: o.para + ozet.kazanc, toplamKazanc: o.toplamKazanc + ozet.kazanc };
}
