import { Gift } from 'lucide-react';
import { calendar } from '../data';
import { CALENDAR_CONFIG } from '../config/calendar';

export const Header = () => {
  return (
    <header className="relative z-10 pt-10 pb-8 px-6 text-center">
      <div className="mx-auto mb-4 w-14 h-14 rounded-full bg-gradient-to-br from-red-500 to-emerald-500 flex items-center justify-center shadow-lg">
        <Gift className="w-7 h-7 text-white" />
      </div>
      <h1 className="text-3xl sm:text-4xl font-extrabold bg-gradient-to-r from-red-400 via-amber-300 to-emerald-400 bg-clip-text text-transparent">
        {calendar.title}
      </h1>
      <p className="mt-3 max-w-2xl mx-auto text-sm sm:text-base text-gray-300">{calendar.description}</p>
      <p className="mt-3 text-sm text-gray-400">
        記事 {calendar.entries.length} / {CALENDAR_CONFIG.totalDays}
      </p>
      <p className="mt-2 text-sm space-x-4">
        <a
          href="https://zenn.dev/p/nislab"
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-300 hover:text-indigo-200 underline"
        >
          Zenn（NISLab）
        </a>
        <a
          href="https://nisk.doshisha.ac.jp/"
          target="_blank"
          rel="noopener noreferrer"
          className="text-indigo-300 hover:text-indigo-200 underline"
        >
          研究室ホームページ
        </a>
      </p>
    </header>
  );
};
