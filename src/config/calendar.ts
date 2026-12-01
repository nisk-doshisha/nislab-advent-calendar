// 毎年 12/1〜12/25。年はデータファイル（src/data/years/<年>.json）から決まる。
export const CALENDAR_CONFIG = {
  month: 12, // December
  totalDays: 25,
} as const;

// その日の0時（閲覧者のローカル時刻）
export const getEntryDate = (year: number, day: number) =>
  new Date(year, CALENDAR_CONFIG.month - 1, day);

export const isToday = (year: number, day: number, now: Date = new Date()) =>
  now.getFullYear() === year &&
  now.getMonth() === CALENDAR_CONFIG.month - 1 &&
  now.getDate() === day;

// その日の0時より前なら未公開（鍵マーク）。年明け以降はすべて公開のまま。
export const isFuture = (year: number, day: number, now: Date = new Date()) =>
  now < getEntryDate(year, day);
