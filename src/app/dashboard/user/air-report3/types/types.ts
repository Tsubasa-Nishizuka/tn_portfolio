/** -------------------
 * 型定義
 -----------------*/
export interface PaperSize {
  key: string;
  label: string;
  widthMm: number;
  heightMm: number;
}

/** -------------------
 * 定数定義
 -----------------*/
export const PRESET_SIZES: PaperSize[] = [
  { key: 'A4', label: 'A4', widthMm: 210, heightMm: 297 },
  { key: 'A3', label: 'A3', widthMm: 297, heightMm: 420 },
  { key: 'A5', label: 'A5', widthMm: 148, heightMm: 210 },
  { key: 'A6', label: 'A6', widthMm: 105, heightMm: 148 },
  { key: 'B4', label: 'B4', widthMm: 250, heightMm: 353 },
  { key: 'B5', label: 'B5', widthMm: 176, heightMm: 250 },
  { key: 'LETTER', label: 'Letter', widthMm: 216, heightMm: 279 },
  { key: 'LEGAL', label: 'Legal', widthMm: 216, heightMm: 356 },
  { key: 'TABLOID', label: 'Tabloid', widthMm: 279, heightMm: 432 },
  { key: 'EXECUTIVE', label: 'Executive', widthMm: 184, heightMm: 267 },
];
