// 年が変わったら year を変えるだけでOK
export const CALENDAR_CONFIG = {
  // 0: Sunday, 1: Monday, ..., 6: Saturday
  startDay: 0,
  year: 2026,
  month: 12, // December
  totalDays: 25,
} as const;

export const DAYS_OF_WEEK = ['SUN', 'MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT'];

export const getCalendarDays = () => {
  const firstDay = new Date(CALENDAR_CONFIG.year, CALENDAR_CONFIG.month - 1, 1).getDay();
  const offset = (firstDay - CALENDAR_CONFIG.startDay + 7) % 7;

  return Array.from({ length: offset + CALENDAR_CONFIG.totalDays }, (_, i) => {
    if (i < offset) return null;
    return i - offset + 1;
  });
};

// その日の0時（閲覧者のローカル時刻）
export const getEntryDate = (day: number) =>
  new Date(CALENDAR_CONFIG.year, CALENDAR_CONFIG.month - 1, day);

export const isToday = (day: number, now: Date = new Date()) =>
  now.getFullYear() === CALENDAR_CONFIG.year &&
  now.getMonth() === CALENDAR_CONFIG.month - 1 &&
  now.getDate() === day;

// その日の0時より前なら未公開（鍵マーク）。年明け以降はすべて公開のまま。
export const isFuture = (day: number, now: Date = new Date()) => now < getEntryDate(day);
