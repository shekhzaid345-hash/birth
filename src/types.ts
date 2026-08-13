export type AppStep = 'PASSWORD' | 'INTRO' | 'CONTENT';

export interface PhotoData {
  id: number;
  title: string;
  defaultSrc: string;
  customSrc: string | null;
  caption: string;
}
