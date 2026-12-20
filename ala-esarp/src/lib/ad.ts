import type { Tasarim } from '../game/motor';
import { KUMASLAR, MOTIFLER, RENKLER } from '../game/veri';

const kucuk = (s: string) => s.toLocaleLowerCase('tr-TR');

export const renkAdi = (id: Tasarim['renk']) => RENKLER.find((r) => r.id === id)!.ad;
export const motifAdi = (id: Tasarim['motif']) => MOTIFLER.find((m) => m.id === id)!.ad;
export const kumasAdi = (id: Tasarim['kumas']) => KUMASLAR.find((k) => k.id === id)!.ad;

/** "Bordo kilim, pamuk eşarp" ya da kısa hali "bordo · kilim · pamuk" */
export function tasarimAdi(t: Tasarim, kisa = false) {
  if (kisa) return [renkAdi(t.renk), motifAdi(t.motif), kumasAdi(t.kumas)].map(kucuk).join(' · ');
  return `${renkAdi(t.renk)} ${kucuk(motifAdi(t.motif))}, ${kucuk(kumasAdi(t.kumas))} eşarp`;
}
