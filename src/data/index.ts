import calendarData from './calendar.json';

// 書いた人から届くJSONと同じ形。calendar.json の entries にそのまま貼る。
export interface Entry {
  day: number; // 何日目か
  author: string; // Zennでのユーザー名
  icon_url: string; // Zennのアイコン画像URL
  title: string; // 記事のタイトル
  url: string; // 記事のURL
}

export const calendar = {
  title: calendarData.title,
  description: calendarData.description,
  entries: [...(calendarData.entries as Entry[])].sort((a, b) => a.day - b.day),
};

export const findEntry = (day: number) => calendar.entries.find((e) => e.day === day);
