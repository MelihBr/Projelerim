/** Binlik ayırıcılı Türkçe sayı (Intl'e güvenmeden; Hermes'te her dil desteği yok). */
function binlik(n: number) {
  return Math.floor(n)
    .toString()
    .replace(/\B(?=(\d{3})+(?!\d))/g, '.');
}

const BUYUK: [number, string][] = [
  [1e12, 'Tn'],
  [1e9, 'Mr'],
  [1e6, 'Mn'],
];

/** 12.480 · 1,25 Mn · 3,4 Mr */
export function sayi(n: number) {
  if (!Number.isFinite(n)) return '0';
  for (const [esik, ek] of BUYUK) {
    if (Math.abs(n) >= esik) {
      const v = n / esik;
      const s = v >= 100 ? v.toFixed(0) : v >= 10 ? v.toFixed(1) : v.toFixed(2);
      return `${s.replace('.', ',')} ${ek}`;
    }
  }
  return binlik(n);
}

export const para = (n: number) => `${sayi(n)} ₺`;

/** Küçük oranlar için ondalıklı (0,15 gibi). */
export function oran(n: number) {
  if (n >= 100) return sayi(n);
  const s = n >= 10 ? n.toFixed(1) : n.toFixed(2);
  return s.replace(/\.?0+$/, '').replace('.', ',');
}

/** 04:12 · 1 sa 20 dk */
export function kalanSure(ms: number) {
  const sn = Math.max(0, Math.floor(ms / 1000));
  const sa = Math.floor(sn / 3600);
  const dk = Math.floor((sn % 3600) / 60);
  if (sa > 0) return `${sa} sa ${dk} dk`;
  const s = sn % 60;
  return `${String(dk).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

/** 3 saat 42 dakika */
export function uzunSure(sn: number) {
  const sa = Math.floor(sn / 3600);
  const dk = Math.floor((sn % 3600) / 60);
  if (sa > 0 && dk > 0) return `${sa} saat ${dk} dakika`;
  if (sa > 0) return `${sa} saat`;
  return `${dk} dakika`;
}
