import { Calendar } from 'lucide-react';
import { calendar } from '../data';
import { CALENDAR_CONFIG } from '../config/calendar';

export const Header = () => {
  return (
    <header className="bg-gray-900 border-b border-gray-800">
      <div className="max-w-6xl mx-auto px-6 py-4">
        <div className="flex items-center space-x-4">
          <Calendar className="w-8 h-8 text-indigo-400" />
          <div>
            <h1 className="text-xl font-bold text-white">{calendar.title}</h1>
            <p className="text-sm text-gray-400">
              記事 {calendar.entries.length} / {CALENDAR_CONFIG.totalDays}
            </p>
          </div>
        </div>
        <p className="mt-2 text-gray-300 text-sm">{calendar.description}</p>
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
      </div>
    </header>
  );
};
