import { Calendar, ExternalLink, Gift, Lock } from 'lucide-react';
import type { Entry } from '../data';
import { isFuture as isFutureDay, isToday as isTodayDay } from '../config/calendar';

interface CalendarEntryProps {
  year: number;
  day: number;
  entry?: Entry;
}

export const CalendarEntry = ({ year, day, entry }: CalendarEntryProps) => {
  const isToday = isTodayDay(year, day);
  const isFuture = isFutureDay(year, day);
  const isOpen = Boolean(entry) && !isFuture;
  // その年のカレンダーが終わった（12/26以降）なら、空いている日に「準備中」は出さない
  const isOver = new Date() >= new Date(year, 11, 26);

  const status = entry
    ? isFuture
      ? { label: '近日公開', className: 'bg-gray-600 text-gray-100' }
      : { label: '公開', className: 'bg-emerald-500 text-white' }
    : isFuture || isOver
      ? null
      : { label: '準備中', className: 'bg-gray-700 text-gray-300' };

  const card = (
    <div
      className={`relative h-full rounded-xl p-3 sm:p-4 flex flex-col gap-2 transition-all duration-300 group
        ${isToday ? 'ring-2 ring-yellow-400 ring-offset-2 ring-offset-gray-900' : ''}
        ${isOpen
          ? 'bg-gradient-to-br from-indigo-900/90 to-purple-900/90 hover:from-indigo-800 hover:to-purple-800 hover:-translate-y-0.5 cursor-pointer'
          : 'bg-gray-800/80'}
        backdrop-blur-sm border border-white/5`}
    >
      {/* 日付とステータス */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-1.5">
          <Calendar className="w-4 h-4 text-gray-400" />
          <span className={`text-xl sm:text-2xl font-bold ${isToday ? 'text-yellow-300' : 'text-white'}`}>{day}</span>
        </div>
        {status && (
          <span className={`text-[10px] sm:text-xs font-semibold px-2 py-0.5 rounded-full ${status.className}`}>
            {status.label}
          </span>
        )}
      </div>

      {/* タイトル */}
      <div className="flex-1 min-h-[2.5rem]">
        {entry && !isFuture ? (
          <p className="text-sm font-semibold text-gray-100 leading-snug line-clamp-2">{entry.title}</p>
        ) : entry && isFuture ? (
          <p className="text-sm text-gray-400 flex items-center gap-1">
            <Lock className="w-3.5 h-3.5" />
            {day}日の0時に公開
          </p>
        ) : (
          <div className="h-full flex items-center justify-center">
            <Gift className="w-6 h-6 text-gray-600" />
          </div>
        )}
      </div>

      {/* 著者 */}
      {entry && (
        <div className="flex items-center gap-2 min-w-0">
          <img
            src={entry.icon_url}
            alt={entry.author}
            className={`w-6 h-6 rounded-full flex-shrink-0 border ${isToday ? 'border-yellow-400' : 'border-indigo-400'} ${isFuture ? 'opacity-60' : ''}`}
          />
          <span className="text-xs text-gray-300 truncate">{entry.author}</span>
        </div>
      )}

      {/* 記事へのリンク */}
      {isOpen && (
        <span className="text-xs text-indigo-300 group-hover:text-indigo-200 flex items-center gap-1">
          記事を読む <ExternalLink className="w-3 h-3" />
        </span>
      )}
    </div>
  );

  return isOpen && entry ? (
    <a href={entry.url} target="_blank" rel="noopener noreferrer" title={entry.title} className="block h-full">
      {card}
    </a>
  ) : (
    card
  );
};
