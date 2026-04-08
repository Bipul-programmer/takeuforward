import { StickyNote, Calendar as CalendarIcon, X } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';

interface NotesPanelProps {
  startDate: Date | null;
  endDate: Date | null;
  notes: Record<string, string>;
  globalNote: string;
  onSaveNote: (dateStr: string, text: string) => void;
  onSaveGlobalNote: (text: string) => void;
  onClearSelection: () => void;
}

export function NotesPanel({
  startDate,
  endDate,
  notes,
  globalNote,
  onSaveNote,
  onSaveGlobalNote,
  onClearSelection
}: NotesPanelProps) {
  const isRange = startDate && endDate;
  const activeDate = startDate;
  const dateStr = activeDate ? format(activeDate, 'yyyy-MM-dd') : null;
  const currentNote = dateStr ? notes[dateStr] || '' : '';

  return (
    <div className="flex flex-col h-full bg-white/50 backdrop-blur-md border-l border-border transition-all duration-300">
      <div className="p-6 border-b border-border flex items-center justify-between bg-white/30">
        <div className="flex items-center gap-2">
          <StickyNote className="text-[var(--accent)]" size={20} />
          <h3 className="font-bold text-lg text-foreground">Notes & Memos</h3>
        </div>
        {startDate && (
          <button 
            onClick={onClearSelection}
            className="p-1 hover:bg-black/5 rounded-full transition-colors"
            title="Clear selection"
          >
            <X size={18} />
          </button>
        )}
      </div>

      <div className="flex-1 overflow-y-auto p-6 space-y-8">
        {/* Contextual Note Section */}
        <section className="space-y-3">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground/60 uppercase tracking-wider">
            <CalendarIcon size={14} />
            <span>{startDate ? (isRange ? 'Range Selection' : 'Selected Date') : 'Select a date'}</span>
          </div>

          {startDate ? (
            <div className="space-y-4 animate-in fade-in slide-in-from-top-2 duration-300">
              <div className="p-3 bg-[var(--selection)] rounded-xl border border-[var(--accent)]/10">
                <p className="text-sm font-medium text-[var(--accent)]">
                  {isRange 
                    ? `${format(startDate, 'MMM d')} - ${format(endDate, 'MMM d, yyyy')}`
                    : format(startDate, 'MMMM d, yyyy')
                  }
                </p>
              </div>
              
              {!isRange && dateStr && (
                <textarea
                  value={currentNote}
                  onChange={(e) => onSaveNote(dateStr, e.target.value)}
                  placeholder="Write a note for this day..."
                  className="w-full h-32 p-4 bg-white/80 border border-border rounded-xl focus:ring-2 focus:ring-[var(--ring)] focus:border-[var(--accent)] outline-none transition-all resize-none text-sm placeholder:text-foreground/30 shadow-sm"
                />
              )}
              
              {isRange && (
                <p className="text-xs text-foreground/50 italic">
                  Note editing is available for single date selections.
                </p>
              )}
            </div>
          ) : (
            <div className="p-12 border-2 border-dashed border-border rounded-2xl flex flex-col items-center justify-center text-center space-y-2 opacity-50">
              <div className="w-12 h-12 bg-black/5 rounded-full flex items-center justify-center mb-2">
                <CalendarIcon size={24} className="text-foreground/40" />
              </div>
              <p className="text-sm font-medium">No date selected</p>
              <p className="text-xs">Click a date in the grid to add special notes or reminders.</p>
            </div>
          )}
        </section>

        {/* Global Monthly Memo */}
        <section className="space-y-3 pt-4">
          <div className="flex items-center gap-2 text-sm font-semibold text-foreground/60 uppercase tracking-wider">
            <StickyNote size={14} />
            <span>Monthly Memo</span>
          </div>
          <textarea
            value={globalNote}
            onChange={(e) => onSaveGlobalNote(e.target.value)}
            placeholder="Important general notes for this month..."
            className="w-full h-40 p-4 bg-white/80 border border-border rounded-xl focus:ring-2 focus:ring-[var(--ring)] focus:border-[var(--accent)] outline-none transition-all resize-none text-sm placeholder:text-foreground/30 shadow-sm"
          />
        </section>
      </div>

      <div className="p-4 text-[10px] text-center text-foreground/40 border-t border-border bg-white/20">
        All notes are saved locally to your browser.
      </div>
    </div>
  );
}
