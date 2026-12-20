import Svg, { Circle, Ellipse, Path, Rect } from 'react-native-svg';

type P = { boyut?: number; renk?: string };

const cizgi = (renk: string, kalinlik = 1.5) => ({
  fill: 'none',
  stroke: renk,
  strokeWidth: kalinlik,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
});

export const AtolyeIkon = ({ boyut = 24, renk = '#1C1719' }: P) => (
  <Svg width={boyut} height={boyut} viewBox="0 0 24 24" {...cizgi(renk)}>
    <Path d="M4 21V11a8 8 0 0 1 16 0v10" />
    <Path d="M3 21h18" />
    <Path d="M9 21v-5a3 3 0 0 1 6 0v5" />
  </Svg>
);

export const TasarimIkon = ({ boyut = 24, renk = '#1C1719' }: P) => (
  <Svg width={boyut} height={boyut} viewBox="0 0 24 24" {...cizgi(renk)}>
    <Path d="M4 20L17 7" />
    <Ellipse cx={18.6} cy={5.4} rx={1.4} ry={2.4} transform="rotate(45 18.6 5.4)" />
    <Path d="M16.5 9.5c2.5 3.5-1 6.5-4.5 5.5s-6.5 1.5-5 5" />
  </Svg>
);

export const KoleksiyonIkon = ({ boyut = 24, renk = '#1C1719' }: P) => (
  <Svg width={boyut} height={boyut} viewBox="0 0 24 24" {...cizgi(renk)}>
    <Path d="M4 7h16v4H4z" />
    <Path d="M5 11h14v4H5z" />
    <Path d="M6 15h12v4H6z" />
    <Path d="M8 19v2M11 19v2M14 19v2M17 19v2" strokeWidth={1.2} />
  </Svg>
);

export const SiparisIkon = ({ boyut = 24, renk = '#1C1719' }: P) => (
  <Svg width={boyut} height={boyut} viewBox="0 0 24 24" {...cizgi(renk)}>
    <Path d="M3 12l9-9h8a1 1 0 0 1 1 1v8l-9 9z" />
    <Circle cx={16.5} cy={7.5} r={1.5} />
    <Path d="M9 13l2 2M12 10l2 2" strokeWidth={1.2} />
  </Svg>
);

export const MagazaIkon = ({ boyut = 24, renk = '#1C1719' }: P) => (
  <Svg width={boyut} height={boyut} viewBox="0 0 24 24" {...cizgi(renk)}>
    <Path d="M5 8h14l-1.2 13H6.2z" />
    <Path d="M9 8V6a3 3 0 0 1 6 0v2" />
    <Path d="M12 12l1.6 1.6L12 15.2l-1.6-1.6z" />
  </Svg>
);

export const YumakIkon = ({ boyut = 28, renk = '#9C4A5A' }: P) => (
  <Svg width={boyut} height={boyut} viewBox="0 0 30 30" {...cizgi(renk, 1.6)}>
    <Circle cx={15} cy={15} r={10} />
    <Path d="M7 11c5 1 11 6 13 13M6 17c4-1 10 1 13 6M10 6c3 4 9 7 14 7M15 5c0 6 4 11 10 13" />
    <Path d="M24 22c2 2 3 3 4 3" />
  </Svg>
);

export const TezgahIkon = ({ boyut = 28, renk = '#9C4A5A' }: P) => (
  <Svg width={boyut} height={boyut} viewBox="0 0 30 30" {...cizgi(renk, 1.6)}>
    <Path d="M4 5h22M4 25h22M6 5v20M24 5v20" />
    <Path d="M10 5v20M14 5v20M18 5v20M22 5v20" strokeWidth={0.9} />
    <Path d="M6 12h18M6 16h18" strokeWidth={2.2} />
  </Svg>
);

export const DukkanIkon = ({ boyut = 28, renk = '#9C4A5A' }: P) => (
  <Svg width={boyut} height={boyut} viewBox="0 0 30 30" {...cizgi(renk, 1.6)}>
    <Path d="M4 11l3-6h16l3 6" />
    <Path d="M4 11c0 2 1.5 3 3.7 3s3.6-1 3.6-3c0 2 1.5 3 3.7 3s3.7-1 3.7-3c0 2 1.4 3 3.6 3S26 13 26 11" />
    <Path d="M6 14v11h18V14" />
    <Path d="M12 25v-6h6v6" />
  </Svg>
);

export const KilitIkon = ({ boyut = 18, renk = '#6E6266' }: P) => (
  <Svg width={boyut} height={boyut} viewBox="0 0 24 24" {...cizgi(renk, 1.6)}>
    <Rect x={5} y={11} width={14} height={10} rx={2} />
    <Path d="M8 11V8a4 4 0 0 1 8 0v3" />
  </Svg>
);

export const SaatIkon = ({ boyut = 14, renk = '#1C1719' }: P) => (
  <Svg width={boyut} height={boyut} viewBox="0 0 24 24" {...cizgi(renk, 2)}>
    <Circle cx={12} cy={13} r={8} />
    <Path d="M12 9v4l2.5 2M10 2h4" />
  </Svg>
);

export const VideoIkon = ({ boyut = 20, renk = '#FFFFFF' }: P) => (
  <Svg width={boyut} height={boyut} viewBox="0 0 24 24" {...cizgi(renk, 1.8)}>
    <Rect x={3} y={5} width={18} height={14} rx={3} />
    <Path d="M10 9l5 3-5 3z" />
  </Svg>
);

export const Baklava = ({ boyut = 8, renk = '#9C4A5A' }: P) => (
  <Svg width={boyut} height={boyut} viewBox="0 0 8 8">
    <Path d="M4 0l4 4-4 4-4-4z" fill={renk} />
  </Svg>
);
