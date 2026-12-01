import { CalendarEntry } from './CalendarEntry';
import type { Calendar } from '../data';
import { CALENDAR_CONFIG } from '../config/calendar';

// 2025年版と同じく、1〜25日をカードで並べる（PCは5列×5行）
export const CalendarGrid = ({ calendar }: { calendar: Calendar }) => {
  const days = Array.from({ length: CALENDAR_CONFIG.totalDays }, (_, i) => i + 1);

  return (
    <div className="w-full max-w-6xl mx-auto px-4 sm:px-6">
      <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-5 auto-rows-fr gap-3 sm:gap-4">
        {days.map((day) => (
          <CalendarEntry
            key={day}
            year={calendar.year}
            day={day}
            entry={calendar.entries.find((e) => e.day === day)}
          />
        ))}
      </div>
    </div>
  );
};
