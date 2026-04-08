'use client';

import { useState, useEffect } from 'react';
import { CalendarHeader } from '@/components/CalendarHeader';
import { CalendarGrid } from '@/components/CalendarGrid';
import { NotesPanel } from '@/components/NotesPanel';
import { ThemeSwitcher } from '@/components/ThemeSwitcher';
import { useCalendar } from '@/hooks/useCalendar';
import { useNotes } from '@/hooks/useNotes';
import { useTheme } from '@/hooks/useTheme';
import { cn } from '@/lib/utils';

export default function CalendarPage() {
  const {
    currentDate,
    startDate,
    endDate,
    hoverDate,
    setHoverDate,
    nextMonth,
    prevMonth,
    selectDate,
    clearSelection
  } = useCalendar();

  const {
    notes,
    globalNote,
    saveNote,
    saveGlobalNote
  } = useNotes();

  const {
    activeTheme,
    changeTheme,
    themes
  } = useTheme();

  // Animation state for the flip effect
  const [isFlipping, setIsFlipping] = useState(false);
  const [displayDate, setDisplayDate] = useState(currentDate);

  const handleMonthChange = (direction: 'next' | 'prev') => {
    setIsFlipping(true);
    setTimeout(() => {
      if (direction === 'next') nextMonth();
      else prevMonth();
      setIsFlipping(false);
    }, 300); // Halfway through the flip
  };

  // Sync display date for smooth animation
  useEffect(() => {
    setDisplayDate(currentDate);
  }, [currentDate]);

  return (
    <main className="min-h-screen p-4 sm:p-8 md:p-12 lg:p-24 bg-gradient-to-br from-slate-50 to-slate-200 dark:from-slate-900 dark:to-slate-800 flex flex-col items-center justify-center">
      
      {/* Top Bar with Theme Switcher */}
      <div className="w-full max-w-6xl mb-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <h1 className="text-2xl font-black tracking-tighter text-foreground uppercase">
            Interactive <span className="text-[var(--accent)]">Wall</span> Calendar
          </h1>
          <p className="text-xs text-foreground/40 font-medium">EST. 2026 • DESIGNED FOR PRODUCTIVITY</p>
        </div>
        <ThemeSwitcher 
          themes={themes} 
          activeTheme={activeTheme} 
          onChangeTheme={changeTheme} 
        />
      </div>

      {/* Main Calendar Container */}
      <div className="w-full max-w-6xl grid grid-cols-1 lg:grid-cols-12 rounded-3xl overflow-hidden shadow-2xl bg-white/20 backdrop-blur-xl border border-white/30">
        
        {/* Left Section: CalendarGrid + Header (8 columns) */}
        <div className="lg:col-span-8 flex flex-col border-r border-border/50">
          <div className={cn(
            "transition-all duration-500 ease-in-out transform-gpu",
            isFlipping ? "opacity-0 scale-95 rotate-x-12" : "opacity-100 scale-100 rotate-x-0"
          )}>
            <CalendarHeader 
              currentDate={displayDate} 
              onNextMonth={() => handleMonthChange('next')} 
              onPrevMonth={() => handleMonthChange('prev')} 
            />
            <CalendarGrid 
              currentDate={displayDate}
              startDate={startDate}
              endDate={endDate}
              hoverDate={hoverDate}
              onSelectDate={selectDate}
              onHoverDate={setHoverDate}
              notes={notes}
            />
          </div>
          
          {/* Footer Info */}
          <div className="p-4 bg-white/10 border-t border-border/50 flex items-center justify-between">
            <div className="flex gap-4">
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-red-400" />
                <span className="text-[10px] font-bold uppercase text-foreground/40">Holidays</span>
              </div>
              <div className="flex items-center gap-1.5">
                <div className="w-2 h-2 rounded-full bg-[var(--accent)]" />
                <span className="text-[10px] font-bold uppercase text-foreground/40">Reminders</span>
              </div>
            </div>
            <p className="text-[10px] font-bold text-foreground/20 italic">Select range to block dates</p>
          </div>
        </div>

        {/* Right Section: Notes Panel (4 columns) */}
        <div className="lg:col-span-4 h-[500px] lg:h-auto">
          <NotesPanel 
            startDate={startDate}
            endDate={endDate}
            notes={notes}
            globalNote={globalNote}
            onSaveNote={saveNote}
            onSaveGlobalNote={saveGlobalNote}
            onClearSelection={clearSelection}
          />
        </div>
      </div>
      
      {/* Decorative Shadow/Depth Elements */}
      <div className="mt-12 text-center opacity-20 hover:opacity-100 transition-opacity">
        <p className="text-xs font-mono">NEXT.JS • REACT 19 • TAILWIND 4 • PREMIUM UI</p>
      </div>
    </main>
  );
}
