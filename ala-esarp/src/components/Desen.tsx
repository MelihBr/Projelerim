import { useId } from 'react';
import Svg, { Circle, Defs, Path, Pattern, Rect } from 'react-native-svg';

import type { Tasarim } from '../game/motor';
import { RENKLER, type MotifId } from '../game/veri';

export function desenRenkleri(t: Tasarim) {
  const r = RENKLER.find((x) => x.id === t.renk)!;
  return {
    zemin: r.hex,
    motif: r.acik ? '#7B2D4F' : '#FFFCFB',
    aksan: r.acik ? '#C8922E' : r.id === 'hardal' ? '#1C1719' : '#D9B26A',
  };
}

/** Motifin tekrarlanan karosu; olcek ile küçültülüp büyütülebilir. */
export function DesenKarosu({ id, tasarim, olcek = 1 }: { id: string; tasarim: Tasarim; olcek?: number }) {
  const { zemin: Z, motif: M, aksan: A } = desenRenkleri(tasarim);
  const motif: MotifId = tasarim.motif;
  const boyut = { kilim: [24, 24], cini: [30, 34], ebru: [40, 24], cizgi: [20, 20] }[motif];
  return (
    <Pattern
      id={id}
      width={boyut[0] * olcek}
      height={boyut[1] * olcek}
      patternUnits="userSpaceOnUse"
      viewBox={`0 0 ${boyut[0]} ${boyut[1]}`}
    >
      <Rect width={boyut[0]} height={boyut[1]} fill={Z} />
      {motif === 'kilim' && (
        <>
          <Path d="M12 2l2 2v2h2v2h2v2h2l2 2-2 2h-2v2h-2v2h-2v2l-2 2-2-2v-2h-2v-2H8v-2H6v-2H4l-2-2 2-2h2V8h2V6h2V4z" fill={M} />
          <Path d="M12 8l4 4-4 4-4-4z" fill={Z} />
          <Path d="M12 10.5l1.5 1.5-1.5 1.5-1.5-1.5z" fill={A} />
          <Path d="M0 0h2.5v2.5H0zM21.5 0H24v2.5h-2.5zM0 21.5h2.5V24H0zM21.5 21.5H24V24h-2.5z" fill={A} />
        </>
      )}
      {motif === 'cini' && (
        <>
          <Path d="M15 25V14" stroke={M} strokeWidth={1.3} />
          <Path d="M15 5c-4 3-4.5 8-.2 9.5 4.5-1.5 4-6.5.2-9.5z" fill={M} />
          <Path d="M15 22c-3.5-.5-5.5-3-6-6.5M15 22c3.5-.5 5.5-3 6-6.5" stroke={M} strokeWidth={1.3} fill="none" strokeLinecap="round" />
          <Circle cx={0} cy={0} r={2} fill={A} />
          <Circle cx={30} cy={0} r={2} fill={A} />
          <Circle cx={0} cy={34} r={2} fill={A} />
          <Circle cx={30} cy={34} r={2} fill={A} />
          <Circle cx={15} cy={30} r={1.2} fill={A} />
        </>
      )}
      {motif === 'ebru' && (
        <>
          <Path d="M0 6c7-5 13-5 20 0s13 5 20 0M0 20c7-5 13-5 20 0s13 5 20 0" fill="none" stroke={M} strokeWidth={1.8} />
          <Path d="M0 13c7-5 13-5 20 0s13 5 20 0" fill="none" stroke={A} strokeWidth={1} />
          <Circle cx={10} cy={9.5} r={1.8} fill={M} />
          <Circle cx={30} cy={16.5} r={1.8} fill={M} />
        </>
      )}
      {motif === 'cizgi' && (
        <>
          <Rect width={6} height={20} fill={M} />
          <Rect x={9} width={1} height={20} fill={A} />
          <Rect x={12} width={1} height={20} fill={A} />
        </>
      )}
    </Pattern>
  );
}

type Props = { tasarim: Tasarim; genislik: number; yukseklik: number; erisimEtiketi?: string };

/** Püsküllü, bordürlü tek bir eşarp çizimi. */
export function Esarp({ tasarim, genislik, yukseklik, erisimEtiketi }: Props) {
  const id = 'd' + useId().replace(/[^a-zA-Z0-9]/g, '');
  const { zemin, aksan } = desenRenkleri(tasarim);
  const sacak = Math.max(8, yukseklik * 0.1);
  const govde = yukseklik - sacak;
  const adim = Math.max(6, genislik / 14);
  let puskul = '';
  for (let x = adim / 2 + 3; x < genislik - 3; x += adim) puskul += `M${x.toFixed(1)} ${govde}v${(sacak - 2).toFixed(1)}`;
  return (
    <Svg
      width={genislik}
      height={yukseklik}
      viewBox={`0 0 ${genislik} ${yukseklik}`}
      accessible={!!erisimEtiketi}
      accessibilityLabel={erisimEtiketi}
    >
      <Defs>
        <DesenKarosu id={id} tasarim={tasarim} olcek={genislik > 90 ? 1 : 0.8} />
      </Defs>
      <Rect x={2} y={2} width={genislik - 4} height={govde - 2} rx={3} fill={`url(#${id})`} />
      <Path d={`M2 6h${genislik - 4}M2 ${govde - 4}h${genislik - 4}`} stroke={aksan} strokeWidth={1.6} />
      <Path d={puskul} stroke={zemin} strokeWidth={1.6} strokeLinecap="round" />
    </Svg>
  );
}
