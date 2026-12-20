import { describe, expect, it } from 'vitest';

import {
  adim,
  anahtar,
  birimFiyat,
  cevrimdisiIkiKat,
  cevrimdisiIlerlet,
  darbogaz,
  gelistir,
  gelistirmeMaliyeti,
  halkaHizi,
  motifAc,
  siparisTeslim,
  siparisUret,
  tamamlananSeriler,
  tasarimSec,
  TOPLAM_TASARIM,
  unSeviyesi,
  yeniOyun,
  type Oyun,
} from './motor';
import { CEVRIMDISI_SINIR_SN, KUMASLAR, MOTIFLER, RENKLER, UN_SEVIYELERI } from './veri';

const T0 = 1_700_000_000_000;

function sure(o: Oyun, saniye: number, baslangic = T0) {
  let n = o;
  for (let i = 1; i <= saniye; i++) n = adim(n, 1, baslangic + i * 1000).oyun;
  return n;
}

describe('başlangıç', () => {
  it('48 tasarımlık albüm, açık seçenekler ve başlangıç parası', () => {
    const o = yeniOyun(T0);
    expect(TOPLAM_TASARIM).toBe(48);
    expect(o.acikRenkler).toEqual(['bordo', 'kum']);
    expect(o.acikMotifler).toEqual(['cizgi', 'kilim']);
    expect(o.acikKumaslar).toEqual(['pamuk']);
    expect(o.para).toBe(20);
  });
});

describe('üretim zinciri', () => {
  it('iplik → dokuma → satış akar ve para kazandırır', () => {
    const o = sure(yeniOyun(T0), 60);
    expect(o.toplamSatis).toBeGreaterThan(0);
    expect(o.para).toBeGreaterThan(20);
    expect(o.kesfedilen).toContain('bordo-cizgi-pamuk');
  });

  it('iplik yoksa dokuma yapılmaz', () => {
    const o = { ...yeniOyun(T0), seviyeler: { iplik: 0, dokuma: 5, satis: 5 } };
    const n = sure(o, 30);
    expect(n.toplamSatis).toBe(0);
  });

  it('satılan eşarp sayısı stoğu aşmaz', () => {
    const o = { ...yeniOyun(T0), seviyeler: { iplik: 1, dokuma: 1, satis: 50 } };
    const n = sure(o, 120);
    const k = anahtar(n.aktif);
    expect(n.stok[k]).toBeGreaterThanOrEqual(0);
    expect(n.toplamSatis).toBeLessThanOrEqual(Math.ceil(halkaHizi('dokuma', 1) * 120));
  });

  it('darboğazı doğru bulur', () => {
    const o = { ...yeniOyun(T0), seviyeler: { iplik: 10, dokuma: 1, satis: 10 } };
    expect(darbogaz(o)).toBe('dokuma');
  });
});

describe('geliştirme ve kilitler', () => {
  it('para yetmezse geliştirme yapılmaz, yeterse seviye artar', () => {
    const o = { ...yeniOyun(T0), para: 0 };
    expect(gelistir(o, 'iplik')).toBeNull();
    const zengin = { ...o, para: 1000 };
    const n = gelistir(zengin, 'iplik')!;
    expect(n.seviyeler.iplik).toBe(2);
    expect(n.para).toBe(1000 - gelistirmeMaliyeti('iplik', 1));
  });

  it('maliyet seviyeyle artar, 10. seviyede hız ayrıca 2 kat olur', () => {
    expect(gelistirmeMaliyeti('dokuma', 5)).toBeGreaterThan(gelistirmeMaliyeti('dokuma', 4));
    expect(halkaHizi('iplik', 10) / halkaHizi('iplik', 9)).toBeCloseTo((10 / 9) * 2);
  });

  it('kilitli motif seçilemez, açınca seçilir', () => {
    const ciniFiyat = MOTIFLER.find((m) => m.id === 'cini')!.fiyat;
    const o = { ...yeniOyun(T0), para: ciniFiyat + 500 };
    expect(tasarimSec(o, { renk: 'bordo', motif: 'cini', kumas: 'pamuk' })).toBeNull();
    const acik = motifAc(o, 'cini')!;
    expect(acik.para).toBe(500);
    expect(tasarimSec(acik, { renk: 'bordo', motif: 'cini', kumas: 'pamuk' })?.aktif.motif).toBe('cini');
  });
});

describe('fiyat', () => {
  it('nadir kombinasyon 2 kat, ün ve seri bonusu fiyatı artırır', () => {
    const o = yeniOyun(T0);
    const normal = birimFiyat(o, { renk: 'kum', motif: 'kilim', kumas: 'pamuk' });
    const nadir = birimFiyat(o, { renk: 'bordo', motif: 'kilim', kumas: 'pamuk' });
    expect(nadir).toBeCloseTo(normal * 2);

    const unlu = birimFiyat({ ...o, toplamSatis: UN_SEVIYELERI[2].esik }, { renk: 'kum', motif: 'kilim', kumas: 'pamuk' });
    expect(unlu).toBeCloseTo(normal * 1.25);

    const kilimSerisi = RENKLER.flatMap((r) => KUMASLAR.map((k) => anahtar({ renk: r.id, motif: 'kilim', kumas: k.id })));
    expect(tamamlananSeriler(kilimSerisi)).toEqual(['kilim']);
    const seriIle = birimFiyat({ ...o, kesfedilen: kilimSerisi }, { renk: 'kum', motif: 'kilim', kumas: 'pamuk' });
    expect(seriIle).toBeCloseTo(normal * 1.1);
  });

  it('ün seviyesi eşiklere göre ilerler', () => {
    expect(unSeviyesi(0).ad).toBe('Çırak');
    const [, mahalle, carsi] = UN_SEVIYELERI;
    const orta = (mahalle.esik + carsi.esik) / 2;
    expect(unSeviyesi(orta).ad).toBe('Mahalle Ustası');
    expect(unSeviyesi(orta).ilerleme).toBeCloseTo(0.5);
  });
});

describe('siparişler', () => {
  it('ilk sipariş 30 sn sonra gelir, en fazla 3 sipariş birikir', () => {
    let o = sure(yeniOyun(T0), 29);
    expect(o.siparisler).toHaveLength(0);
    o = sure(o, 2, T0 + 29_000);
    expect(o.siparisler).toHaveLength(1);
    o = { ...o, siparisler: [o.siparisler[0], o.siparisler[0], o.siparisler[0]], sonrakiSiparis: T0 }; // dolu
    const n = adim(o, 1, T0 + 31_000).oyun;
    expect(n.siparisler).toHaveLength(3);
  });

  it('sipariş yalnızca açık seçeneklerden üretilir', () => {
    const o = yeniOyun(T0);
    for (let i = 0; i < 50; i++) {
      const s = siparisUret(o, T0, Math.random);
      expect(o.acikRenkler).toContain(s.tasarim.renk);
      expect(o.acikMotifler).toContain(s.tasarim.motif);
      expect(s.adet).toBeGreaterThanOrEqual(2);
      expect(s.odul).toBeGreaterThan(0);
    }
  });

  it('stok yeterliyse teslim edilir ve ödül verilir', () => {
    const o = yeniOyun(T0);
    const s = siparisUret(o, T0, () => 0);
    const k = anahtar(s.tasarim);
    const eksik = { ...o, siparisler: [s], stok: { [k]: s.adet - 1 } };
    expect(siparisTeslim(eksik, s.id)).toBeNull();
    const tam = { ...eksik, stok: { [k]: s.adet } };
    const n = siparisTeslim(tam, s.id)!;
    expect(n.para).toBe(o.para + s.odul);
    expect(n.stok[k]).toBe(0);
    expect(n.siparisler).toHaveLength(0);
  });

  it('sipariş için gereken stok dükkânda satılmaz', () => {
    const o = yeniOyun(T0);
    const s = { ...siparisUret(o, T0, () => 0), bitis: T0 + 3_600_000 };
    const k = anahtar(s.tasarim);
    const basla = { ...o, aktif: s.tasarim, siparisler: [s], stok: { [k]: s.adet + 2 }, satisKismi: 10 };
    const n = adim(basla, 1, T0 + 1000).oyun;
    expect(n.stok[k]).toBe(s.adet);
    expect(siparisTeslim(n, s.id)).not.toBeNull();
  });

  it('süresi dolan sipariş kalkar', () => {
    const o = yeniOyun(T0);
    const s = { ...siparisUret(o, T0, () => 0), bitis: T0 + 5000 };
    const n = adim({ ...o, siparisler: [s] }, 1, T0 + 6000).oyun;
    expect(n.siparisler).toHaveLength(0);
  });
});

describe('çevrimdışı', () => {
  it('1 dakikadan kısa yokluk özet çıkarmaz', () => {
    const o = yeniOyun(T0);
    expect(cevrimdisiIlerlet(o, T0 + 30_000).ozet).toBeNull();
  });

  it('en fazla 4 saat sayılır ve kazanç eklenir', () => {
    const o = { ...yeniOyun(T0), seviyeler: { iplik: 10, dokuma: 10, satis: 10 } };
    const { oyun, ozet } = cevrimdisiIlerlet(o, T0 + 10 * 3600 * 1000);
    expect(ozet!.sureSn).toBe(CEVRIMDISI_SINIR_SN);
    expect(ozet!.kazanc).toBeGreaterThan(0);
    expect(oyun.para).toBeCloseTo(o.para + ozet!.kazanc);
    expect(oyun.sonGorulme).toBe(T0 + 10 * 3600 * 1000);
    const iki = cevrimdisiIkiKat(oyun, ozet!);
    expect(iki.para).toBeCloseTo(o.para + ozet!.kazanc * 2);
  });
});

it('veri tutarlı: motif sayısı × renk × kumaş', () => {
  expect(MOTIFLER.length * RENKLER.length * KUMASLAR.length).toBe(TOPLAM_TASARIM);
});
