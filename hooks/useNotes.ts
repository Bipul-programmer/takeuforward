import { useState, useEffect, useCallback } from 'react';

export function useNotes() {
  const [notes, setNotes] = useState<Record<string, string>>({});
  const [globalNote, setGlobalNote] = useState('');

  // Load notes from localStorage on mount
  useEffect(() => {
    try {
      const storedNotes = localStorage.getItem('calendar_notes');
      if (storedNotes) {
        setNotes(JSON.parse(storedNotes));
      }
      
      const storedGlobal = localStorage.getItem('calendar_global_note');
      if (storedGlobal) {
        setGlobalNote(storedGlobal);
      }
    } catch (e) {
      console.error('Error loading notes from localStorage:', e);
    }
  }, []);

  const saveNote = useCallback((dateStr: string, text: string) => {
    setNotes(prev => {
      const newNotes = { ...prev };
      if (!text.trim()) {
        delete newNotes[dateStr];
      } else {
        newNotes[dateStr] = text;
      }
      localStorage.setItem('calendar_notes', JSON.stringify(newNotes));
      return newNotes;
    });
  }, []);

  const getNote = useCallback((dateStr: string) => {
    return notes[dateStr] || '';
  }, [notes]);

  const saveGlobalNote = useCallback((text: string) => {
    setGlobalNote(text);
    localStorage.setItem('calendar_global_note', text);
  }, []);

  return {
    notes,
    globalNote,
    saveNote,
    getNote,
    saveGlobalNote,
  };
}
