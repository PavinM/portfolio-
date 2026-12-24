import type { ThemeMode } from '../../hooks/useTheme';
import type { ChapterId } from '../../hooks/useScrollProgress';

export interface ChapterMeta {
  index: number;
  id: ChapterId;
  number: string;
  label: string;
  keycap: string;
}

export const CHAPTERS: ChapterMeta[] = [
  { index: 0, id: 'introduction', number: '01', label: 'Intro', keycap: 'P' },
  { index: 1, id: 'about', number: '02', label: 'About', keycap: 'A' },
  { index: 2, id: 'craft', number: '03', label: 'Craft', keycap: 'JS' },
  { index: 3, id: 'ai-world', number: '04', label: 'AI Lab', keycap: 'AI' },
  { index: 4, id: 'work', number: '05', label: 'Work', keycap: '</>' },
  { index: 5, id: 'journey', number: '06', label: 'Path', keycap: 'V' },
  { index: 6, id: 'contact', number: '07', label: 'Contact', keycap: 'ENTER' },
];

export interface ThemeScenePalette {
  bg: string;
  fog: string;
  ambientIntensity: number;
  hemiSky: string;
  hemiGround: string;
  hemiIntensity: number;
  keyColor: string;
  keyIntensity: number;
  keyPos: [number, number, number];
  rimColor: string;
  rimIntensity: number;
  fillColor: string;
  fillIntensity: number;
  keycapBase: string;
  keycapTop: string;
  keycapLegend: string;
  keycapAccent: string;
  keycapAccentLegend: string;
  shadowColor: string;
  shadowOpacity: number;
  accentHex: string;
  secondaryHex: string;
}

export const THEME_PALETTES: Record<ThemeMode, ThemeScenePalette> = {
  day: {
    bg: '#faf9f6',
    fog: '#faf9f6',
    ambientIntensity: 0.72,
    hemiSky: '#ffffff',
    hemiGround: '#e6e1d6',
    hemiIntensity: 0.75,
    keyColor: '#fff8ee',
    keyIntensity: 1.45,
    keyPos: [4.2, 5.4, 5.0],
    rimColor: '#93c5fd',
    rimIntensity: 0.95,
    fillColor: '#dbeafe',
    fillIntensity: 0.55,
    keycapBase: '#e8e4dc',
    keycapTop: '#fdfcfa',
    keycapLegend: '#1d1d21',
    keycapAccent: '#2563eb',
    keycapAccentLegend: '#ffffff',
    shadowColor: '#2c2924',
    shadowOpacity: 0.22,
    accentHex: '#2563eb',
    secondaryHex: '#059669',
  },
  dusk: {
    bg: '#eee4d5',
    fog: '#eee4d5',
    ambientIntensity: 0.62,
    hemiSky: '#ffebd2',
    hemiGround: '#b89f82',
    hemiIntensity: 0.68,
    keyColor: '#ffd199',
    keyIntensity: 1.65,
    keyPos: [6.0, 3.2, 4.2],
    rimColor: '#f59e0b',
    rimIntensity: 0.75,
    fillColor: '#f3e1c9',
    fillIntensity: 0.5,
    keycapBase: '#d4c3ab',
    keycapTop: '#f6eee2',
    keycapLegend: '#261e16',
    keycapAccent: '#b85c1f',
    keycapAccentLegend: '#fffaf4',
    shadowColor: '#4a3520',
    shadowOpacity: 0.28,
    accentHex: '#b85c1f',
    secondaryHex: '#2f6f55',
  },
  night: {
    bg: '#111317',
    fog: '#111317',
    ambientIntensity: 0.36,
    hemiSky: '#3b4a66',
    hemiGround: '#0d0f14',
    hemiIntensity: 0.48,
    keyColor: '#dbeafe',
    keyIntensity: 1.35,
    keyPos: [3.8, 4.8, 4.8],
    rimColor: '#60a5fa',
    rimIntensity: 1.85,
    fillColor: '#1e3a5f',
    fillIntensity: 0.65,
    keycapBase: '#1b1f27',
    keycapTop: '#262c36',
    keycapLegend: '#f2f1ec',
    keycapAccent: '#3b82f6',
    keycapAccentLegend: '#ffffff',
    shadowColor: '#000000',
    shadowOpacity: 0.52,
    accentHex: '#60a5fa',
    secondaryHex: '#34d399',
  },
};

export interface KeycapSpec {
  id: string;
  label: string;
  group: 'brand' | 'tech';
  accent?: boolean;
  wide?: boolean;
  targetChapter: number;
}

export const KEYCAP_SPECS: KeycapSpec[] = [
  { id: 'k-p', label: 'P', group: 'brand', targetChapter: 0 },
  { id: 'k-a', label: 'A', group: 'brand', targetChapter: 1 },
  { id: 'k-v', label: 'V', group: 'brand', targetChapter: 5 },
  { id: 'k-i', label: 'I', group: 'brand', targetChapter: 0 },
  { id: 'k-n', label: 'N', group: 'brand', targetChapter: 6 },
  { id: 'k-js', label: 'JS', group: 'tech', targetChapter: 2 },
  { id: 'k-py', label: 'PY', group: 'tech', targetChapter: 2 },
  { id: 'k-ai', label: 'AI', group: 'tech', accent: true, targetChapter: 3 },
  { id: 'k-ml', label: 'ML', group: 'tech', targetChapter: 3 },
  { id: 'k-brace', label: '{ }', group: 'tech', targetChapter: 4 },
  { id: 'k-code', label: '</>', group: 'tech', targetChapter: 4 },
  { id: 'k-enter', label: 'ENTER', group: 'tech', accent: true, wide: true, targetChapter: 6 },
];
