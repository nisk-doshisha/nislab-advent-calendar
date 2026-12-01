// 年ごとのデータは src/data/years/<年>.json に置く。ファイルを足すだけで新しい年のページができる。

// 書いた人の記事1本分（npm run add が Zenn から取得して書き込む）
export interface Entry {
  day: number; // 何日目か
  author: string; // Zennでのユーザー名
  icon_url: string; // Zennのアイコン画像URL
  title: string; // 記事のタイトル
  url: string; // 記事のURL
}

interface YearFile {
  title: string;
  description: string;
  entries: Entry[];
}

export interface Calendar extends YearFile {
  year: number;
}

const files = import.meta.glob<YearFile>('./years/*.json', { eager: true, import: 'default' });

const byYear = new Map<number, YearFile>(
  Object.entries(files).map(([path, data]) => [Number(path.match(/(\d{4})\.json$/)![1]), data]),
);

// 新しい年が先頭
export const years = [...byYear.keys()].sort((a, b) => b - a);
export const latestYear = years[0];

// URL の /2026/ のような部分から年を決める。なければ最新の年。
export const resolveYear = (pathname: string) => {
  const m = pathname.match(/\/(\d{4})\/?(?:index\.html)?$/);
  const y = m ? Number(m[1]) : NaN;
  return byYear.has(y) ? y : latestYear;
};

export const getCalendar = (year: number): Calendar => {
  const data = byYear.get(year)!;
  return {
    year,
    title: data.title,
    description: data.description,
    entries: [...data.entries].sort((a, b) => a.day - b.day),
  };
};
