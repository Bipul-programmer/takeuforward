import { getHoliday } from '@/lib/holidays';
import { cn } from '@/lib/utils';
import { 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  isToday,
  isBefore,
  isAfter
} from 'date-fns';

interface CalendarGridProps {
  currentDate: Date;
  startDate: Date | null;
  endDate: Date | null;
  hoverDate: Date | null;
  onSelectDate: (date: Date) => void;
  onHoverDate: (date: Date | null) => void;
  notes: Record<string, string>;
}

export function CalendarGrid({ 
  currentDate, 
  startDate, 
  endDate, 
  hoverDate,
  onSelectDate, 
  onHoverDate,
  notes
}: CalendarGridProps) {
  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const calendarStart = startOfWeek(monthStart);
  const calendarEnd = endOfWeek(monthEnd);
  
  const dateRange = eachDayOfInterval({ start: calendarStart, end: calendarEnd });
  const weekDays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  return (
    <div className="p-6 sm:p-8 bg-card-bg backdrop-blur-xl transition-colors duration-300">
      {/* Weekday headers */}
      <div className="grid grid-cols-7 gap-1 sm:gap-2 mb-4">
        {weekDays.map(day => (
          <div key={day} className="text-center text-xs sm:text-sm font-semibold text-foreground/60 tracking-wider">
            {day}
          </div>
        ))}
      </div>

      {/* Grid */}
      <div className="grid grid-cols-7 gap-y-2 gap-x-1 sm:gap-2">
        {dateRange.map((date, i) => {
          const isCurrentMonth = isSameMonth(date, monthStart);
          const isCurrentDay = isToday(date);
          const isStart = startDate && isSameDay(date, startDate);
          const isEnd = endDate && isSameDay(date, endDate);
          
          let isInRange = false;
          if (startDate && endDate) {
            isInRange = (isAfter(date, startDate) && isBefore(date, endDate)) || isStart || isEnd;
          } else if (startDate && hoverDate && isAfter(hoverDate, startDate)) {
            isInRange = (isAfter(date, startDate) && isBefore(date, hoverDate)) || isStart || isSameDay(date, hoverDate);
          }
          
          const holiday = getHoliday(date.getFullYear(), date.getMonth(), date.getDate());
          const dateStr = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}-${String(date.getDate()).padStart(2, '0')}`;
          const hasNote = !!notes[dateStr];

          return (
            <div 
              key={date.toString()}
              className="relative aspect-square sm:aspect-auto sm:h-16 flex items-center justify-center p-1"
              onMouseEnter={() => onHoverDate(date)}
              onMouseLeave={() => onHoverDate(null)}
            >
              {/* Highlight Background (connects selected dates) */}
              {isInRange && (
                <div className={cn(
                  "absolute inset-y-1 bg-[var(--selection)] transition-all",
                  isStart ? "left-1/2 right-0 rounded-l-full" : 
                  isEnd ? "left-0 right-1/2 rounded-r-full" : 
                  "left-0 right-0",
                  (!isStart && !isEnd && date.getDay() === 0) ? "rounded-l-full" : "",
                  (!isStart && !isEnd && date.getDay() === 6) ? "rounded-r-full" : ""
                )} />
              )}
              
              {/* Date Button */}
              <button
                onClick={() => onSelectDate(date)}
                disabled={!isCurrentMonth}
                className={cn(
                  "relative z-10 w-9 h-9 sm:w-10 sm:h-10 rounded-full flex items-center justify-center text-sm font-medium transition-all duration-200",
                  !isCurrentMonth ? "text-foreground/20 cursor-not-allowed" : "text-foreground hover:bg-foreground/5 cursor-pointer",
                  (isStart || isEnd) && "bg-[var(--accent)] text-[var(--accent-foreground)] shadow-md shadow-[var(--ring)] hover:bg-[var(--accent)]",
                  isCurrentDay && !isStart && !isEnd && "text-[var(--accent)] font-bold today-ring"
                )}
              >
                {date.getDate()}
              </button>

              {/* Badges/Indicators */}
              {(holiday || hasNote) && isCurrentMonth && (
                <div className="absolute bottom-0 sm:bottom-1 flex gap-1 z-10">
                  {holiday && (
                    <div 
                      className="w-1.5 h-1.5 rounded-full bg-red-400" 
                      title={holiday.name}
                    />
                  )}
                  {hasNote && (
                    <div 
                      className="w-1.5 h-1.5 rounded-full bg-[var(--accent)]" 
                      title="Has note"
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
