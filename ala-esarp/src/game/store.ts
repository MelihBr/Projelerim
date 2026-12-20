/**
 * Oyun durumunu tutan küçük bir depo: oyun döngüsü, kayıt ve React bağlantısı.
 */
import AsyncStorage from '@react-native-async-storage/async-storage';
import { useSyncExternalStore } from 'react';
import { AppState, type AppStateStatus } from 'react-native';

import {
  adim,
  cevrimdisiIkiKat,
  cevrimdisiIlerlet,
  yeniOyun,
  type CevrimdisiOzet,
  type Oyun,
} from './motor';

const KAYIT_ANAHTARI = 'ala-esarp/kayit/v1';
const TIK_MS = 200;
const KAYIT_MS = 5000;

type Durum = {
  oyun: Oyun;
  hazir: boolean;
  /** Son tikin zamanı; ekranlar geri sayımlarda Date.now() yerine bunu kullanır. */
  simdi: number;
  cevrimdisi: CevrimdisiOzet | null;
  /** Kısa bildirim (yeni tasarım keşfi gibi). */
  bildirim: { metin: string; zaman: number } | null;
};

let durum: Durum = { oyun: yeniOyun(Date.now()), hazir: false, simdi: Date.now(), cevrimdisi: null, bildirim: null };
const dinleyiciler = new Set<() => void>();

function yay() {
  dinleyiciler.forEach((d) => d());
}

function ayarla(parca: Partial<Durum>) {
  durum = { ...durum, ...parca };
  yay();
}

export function oyunuDegistir(fn: (o: Oyun) => Oyun | null): boolean {
  const yeni = fn(durum.oyun);
  if (!yeni) return false;
  ayarla({ oyun: yeni });
  return true;
}

export function useDurum() {
  return useSyncExternalStore(
    (d) => {
      dinleyiciler.add(d);
      return () => dinleyiciler.delete(d);
    },
    () => durum,
    () => durum,
  );
}

export const useOyun = () => useDurum().oyun;

// ---------- Kayıt ----------

async function kaydet() {
  if (!durum.hazir) return;
  try {
    const o = { ...durum.oyun, sonGorulme: Date.now() };
    await AsyncStorage.setItem(KAYIT_ANAHTARI, JSON.stringify(o));
  } catch {
    // Kayıt başarısız olursa oyun devam eder; bir sonraki denemede yeniden yazılır.
  }
}

async function yukle(): Promise<Oyun | null> {
  try {
    const ham = await AsyncStorage.getItem(KAYIT_ANAHTARI);
    if (!ham) return null;
    const o = JSON.parse(ham) as Oyun;
    return o.surum === 1 ? { ...yeniOyun(Date.now()), ...o } : null;
  } catch {
    return null;
  }
}

export async function sifirla() {
  await AsyncStorage.removeItem(KAYIT_ANAHTARI);
  ayarla({ oyun: yeniOyun(Date.now()), cevrimdisi: null });
}

// ---------- Çevrimdışı ----------

function cevrimdisiUygula(simdi: number) {
  const { oyun, ozet } = cevrimdisiIlerlet(durum.oyun, simdi);
  ayarla({ oyun, simdi, cevrimdisi: ozet && ozet.kazanc > 0 ? ozet : durum.cevrimdisi });
}

export function cevrimdisiTopla(ikiKat: boolean) {
  const ozet = durum.cevrimdisi;
  if (!ozet) return;
  ayarla({ oyun: ikiKat ? cevrimdisiIkiKat(durum.oyun, ozet) : durum.oyun, cevrimdisi: null });
  kaydet();
}

// ---------- Döngü ----------

let baslatildi = false;

export async function baslat() {
  if (baslatildi) return;
  baslatildi = true;

  const kayitli = await yukle();
  if (kayitli) durum = { ...durum, oyun: kayitli };
  durum = { ...durum, hazir: true };
  cevrimdisiUygula(Date.now());

  let son = Date.now();
  setInterval(() => {
    const simdi = Date.now();
    const dt = (simdi - son) / 1000;
    son = simdi;
    if (AppState.currentState !== 'active' && AppState.currentState !== 'unknown') return;
    // Uzun bir donma olduysa (ör. sekme arka planda kaldı) çevrimdışı hesabı yapılır.
    if (dt > 10) {
      cevrimdisiUygula(simdi);
      return;
    }
    const r = adim(durum.oyun, dt, simdi);
    const parca: Partial<Durum> = { oyun: { ...r.oyun, sonGorulme: simdi }, simdi };
    if (r.yeniKesifler.length) parca.bildirim = { metin: 'Yeni tasarım albüme eklendi', zaman: simdi };
    ayarla(parca);
  }, TIK_MS);

  setInterval(kaydet, KAYIT_MS);

  AppState.addEventListener('change', (s: AppStateStatus) => {
    if (s === 'active') cevrimdisiUygula(Date.now());
    else kaydet();
  });
}
