import { ChevronLeft, ChevronRight, Image as ImageIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface CalendarHeaderProps {
  currentDate: Date;
  onNextMonth: () => void;
  onPrevMonth: () => void;
}

export function CalendarHeader({ currentDate, onNextMonth, onPrevMonth }: CalendarHeaderProps) {
  // We'll use a placeholder image for now, and apply CSS to make section look good
  
  return (
    <div className="relative w-full h-[250px] sm:h-[300px] overflow-hidden rounded-t-2xl bg-slate-200">
      {/* Hero Image */}
      <div 
        className="absolute inset-0 bg-cover bg-center transition-transform duration-700 ease-in-out hover:scale-105"
        style={{
          backgroundImage: `url('https://images.unsplash.com/photo-1469854523086-cc02fe5d8800?q=80&w=2021&auto=format&fit=crop')` // Placeholder landscape image
        }}
        // Using an AI generation placeholder logic could go here later. 
        // For physical wall calendars, beautiful sceneries are standard.
      />
      
      {/* Gradient Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
      
      {/* Content */}
      <div className="absolute bottom-0 left-0 w-full p-6 sm:p-8 flex items-end justify-between">
        <div>
          <h2 className="text-4xl sm:text-5xl font-bold tracking-tight text-white drop-shadow-md">
            {format(currentDate, 'MMMM')}
          </h2>
          <p className="text-xl sm:text-2xl font-medium text-white/80 mt-1 drop-shadow">
            {format(currentDate, 'yyyy')}
          </p>
        </div>
        
        <div className="flex gap-2">
          <button 
            onClick={onPrevMonth}
            className="p-2 sm:p-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition-all shadow-sm"
            aria-label="Previous month"
          >
            <ChevronLeft size={24} />
          </button>
          <button 
            onClick={onNextMonth}
            className="p-2 sm:p-3 rounded-full bg-white/20 hover:bg-white/30 backdrop-blur-md text-white transition-all shadow-sm"
            aria-label="Next month"
          >
            <ChevronRight size={24} />
          </button>
        </div>
      </div>
      
      {/* Decorative diagonal styling common in some modern wall calendars */}
      <div className="absolute top-0 right-0 border-t-[80px] border-r-[80px] border-t-white/10 border-r-transparent pointer-events-none" />
      <div className="absolute bottom-0 text-white/50 left-[10%] opacity-50 text-[120px] font-black leading-none pointer-events-none translate-y-1/4 translate-x-4 mix-blend-overlay">
        {format(currentDate, 'MMM')}
      </div>
    </div>
  );
}
