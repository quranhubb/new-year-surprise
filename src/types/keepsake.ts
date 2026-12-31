export type LanguageMode = 'hinglish' | 'english';

export type LanternTone = 'rose' | 'pearl' | 'champagne';

export interface MonthlyEnvelope {
  id: number;
  monthShort: string;
  monthFull: string;
  tag: {
    hinglish: string;
    english: string;
  };
  title: {
    hinglish: string;
    english: string;
  };
  note: {
    hinglish: string;
    english: string;
  };
  coupon: {
    hinglish: string;
    english: string;
  };
}

export interface PolaroidMemory {
  id: string;
  indexLabel: string;
  dateLabel: string;
  image?: string;
  imageAlt?: string;
  motif?: 'ribbon' | 'stars' | 'tea';
  frontTitle: {
    hinglish: string;
    english: string;
  };
  frontCaption: {
    hinglish: string;
    english: string;
  };
  backNote: {
    hinglish: string;
    english: string;
  };
}

export interface JarNote {
  id: string;
  mood: {
    hinglish: string;
    english: string;
  };
  text: {
    hinglish: string;
    english: string;
  };
  custom?: boolean;
}

export interface SkyWish {
  id: string;
  text: string;
  author: string;
  tone: LanternTone;
  createdAt: number;
}

export interface KeepsakeConfig {
  bestieName: string;
  senderName: string;
  nickname: string;
  insideJoke: string;
  language: LanguageMode;
  goldenSurpriseTitle: string;
  goldenSurpriseDetail: string;
  customLetter: string;
  customJarNote: string;
}

export interface KeepsakeProgress {
  giftOpened: boolean;
  openedEnvelopes: number[];
  drawnNoteIds: string[];
  letterUnsealed: boolean;
  promisedForever: boolean;
  customNotes: JarNote[];
  wishes: SkyWish[];
}
