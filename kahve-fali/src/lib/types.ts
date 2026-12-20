export type FotografTuru = 'fincan1' | 'fincan2' | 'tabak';

export type Fotograf = {
  tur: FotografTuru;
  uri: string;
};

export type IliskiDurumu = 'belirtmek-istemiyorum' | 'bekar' | 'iliskisi-var' | 'evli' | 'karisik';

export type Konu = 'genel' | 'ask' | 'kariyer' | 'para' | 'saglik' | 'aile';

export type FalciId = 'teyze' | 'mistik' | 'arkadas';

export type FalBilgileri = {
  isim: string;
  iliskiDurumu: IliskiDurumu;
  konu: Konu;
  falci: FalciId;
};

export type Sembol = {
  ad: string;
  anlam: string;
};

export type FalBolumu = {
  baslik: string;
  metin: string;
};

export type FalSonucu =
  | {
      gecerli: true;
      acilis: string;
      semboller: Sembol[];
      bolumler: FalBolumu[];
      kapanis: string;
    }
  | {
      gecerli: false;
      sebep: string;
    };
