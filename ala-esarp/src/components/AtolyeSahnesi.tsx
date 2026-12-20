import Svg, { Defs, Path, Rect, Text as SvgText } from 'react-native-svg';

import { anahtarCoz, type Tasarim } from '../game/motor';
import { DesenKarosu, desenRenkleri } from './Desen';

type Props = {
  genislik: number;
  aktif: Tasarim;
  /** Tezgâhtaki eşarbın tamamlanma oranı (0–1). */
  ilerleme: number;
  fiyat: string;
  /** Raflarda gösterilecek tasarımlar (albümdeki anahtarlar). */
  raf: string[];
};

const RAF_YERLERI = [
  { x: 20, y: 40, w: 34, h: 14 },
  { x: 60, y: 42, w: 38, h: 12 },
  { x: 22, y: 28, w: 30, h: 12 },
  { x: 62, y: 31, w: 34, h: 11 },
  { x: 20, y: 90, w: 36, h: 14 },
  { x: 62, y: 92, w: 36, h: 12 },
  { x: 23, y: 79, w: 30, h: 11 },
];

const ASKI_YERLERI = ['M252 34v52l7 6 7-6V34z', 'M274 34v62l7 6 7-6V34z', 'M296 34v46l6 6 6-6V34z'];

/** Ana ekrandaki atölye çizimi. 350×178 tasarlandı, genişliğe göre ölçeklenir. */
export function AtolyeSahnesi({ genislik, aktif, ilerleme, fiyat, raf }: Props) {
  const yukseklik = (genislik * 178) / 350;
  const rafTasarimlari = raf.slice(-RAF_YERLERI.length).map(anahtarCoz);
  const askidakiler = raf.slice(0, ASKI_YERLERI.length).map(anahtarCoz);
  const dokunan = Math.max(0.04, Math.min(1, ilerleme)) * 46;
  return (
    <Svg
      width={genislik}
      height={yukseklik}
      viewBox="0 0 350 178"
      accessible
      accessibilityLabel="Atölye: raflarda katlanmış eşarplar, ortada dokuma tezgâhı, önde satış tezgâhı"
    >
      <Defs>
        <DesenKarosu id="sAktif" tasarim={aktif} olcek={0.5} />
        {rafTasarimlari.map((t, i) => (
          <DesenKarosu key={'r' + i} id={`sRaf${i}`} tasarim={t} olcek={0.4} />
        ))}
        {askidakiler.map((t, i) => (
          <DesenKarosu key={'a' + i} id={`sAski${i}`} tasarim={t} olcek={0.4} />
        ))}
      </Defs>
      <Rect width={350} height={178} rx={18} fill="#F6E3E2" />
      <Path d="M232 178V70a45 45 0 0 1 90 0v108z" fill="#FBF1F0" />
      <Path d="M244 178V74a33 33 0 0 1 66 0v104" fill="none" stroke="#EAD2D1" strokeWidth={1.5} />

      <Rect x={14} y={54} width={92} height={5} rx={2} fill="#B9927A" />
      <Rect x={14} y={104} width={92} height={5} rx={2} fill="#B9927A" />
      {rafTasarimlari.map((_, i) => {
        const y = RAF_YERLERI[i];
        return <Rect key={i} x={y.x} y={y.y} width={y.w} height={y.h} rx={2} fill={`url(#sRaf${i})`} />;
      })}

      <Rect x={128} y={22} width={6} height={122} rx={2} fill="#8A6A55" />
      <Rect x={214} y={22} width={6} height={122} rx={2} fill="#8A6A55" />
      <Rect x={122} y={20} width={104} height={7} rx={3} fill="#8A6A55" />
      <Path d="M142 27v80M150 27v80M158 27v80M166 27v80M174 27v80M182 27v80M190 27v80M198 27v80M206 27v80" stroke="#B9A79A" strokeWidth={0.8} />
      <Rect x={140} y={108 - dokunan} width={68} height={dokunan} fill="url(#sAktif)" />
      <Path d={`M140 ${108 - dokunan}h68`} stroke="#1C1719" strokeWidth={1} strokeDasharray="3 2" />
      <Rect x={136} y={106} width={76} height={6} rx={3} fill="#6F5443" />

      <Rect x={242} y={30} width={70} height={4} rx={2} fill="#8A6A55" />
      {askidakiler.map((t, i) => (
        <Path key={i} d={ASKI_YERLERI[i]} fill={`url(#sAski${i})`} stroke={desenRenkleri(t).zemin} strokeWidth={0.5} />
      ))}

      <Path d="M0 144h350v16a18 18 0 0 1-18 18H18a18 18 0 0 1-18-18z" fill="#CDB09C" />
      <Rect x={0} y={144} width={350} height={4} fill="#B9927A" />
      <Rect x={140} y={122} width={70} height={22} rx={4} fill="#FFFCFB" stroke="#1C1719" strokeWidth={1} />
      <SvgText x={175} y={137} textAnchor="middle" fontFamily="Inter_700Bold" fontSize={11} fill="#1C1719">
        {fiyat}
      </SvgText>
    </Svg>
  );
}
