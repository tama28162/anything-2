export type ResolutionPoint = {
  nomor: string;
  lines: string[];
  caption: string;
  accent: string;
};

export type Konten = {
  tipe: string;
  platform: string;
  hookLines: string[];
  hookAccent: string;
  hookCaption: string;
  setupLines: string[];
  setupAccent: string;
  poin: ResolutionPoint[];
  ctaLines: string[];
  ctaAccent: string;
  ctaCaption: string;
  audio: {
    bgm: string;
  };
};
