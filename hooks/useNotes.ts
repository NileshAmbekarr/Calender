'use client';

import { useState, useCallback, useEffect } from 'react';
import { formatDateKey } from '@/utils/dateUtils';

export interface Note {
  id: string;
  dateKey: string; // YYYY-MM-DD (start date)
  endDateKey?: string; // YYYY-MM-DD (end date for range notes)
  text: string;
  createdAt: number;
  color: string;
}

const NOTE_COLORS = [
  '#FFE082', // amber
  '#A5D6A7', // green
  '#90CAF9', // blue
  '#CE93D8', // purple
  '#EF9A9A', // red
  '#80CBC4', // teal
  '#FFAB91', // deep orange
];

const STORAGE_KEY = 'wall-calendar-notes';

function getRandomColor(): string {
  return NOTE_COLORS[Math.floor(Math.random() * NOTE_COLORS.length)];
}

function generateId(): string {
  return Date.now().toString(36) + Math.random().toString(36).substr(2, 5);
}

function parseDateKey(key: string): Date {
  const parts = key.split('-');
  const d = new Date(parseInt(parts[0]), parseInt(parts[1]) - 1, parseInt(parts[2]));
  d.setHours(0, 0, 0, 0);
  return d;
}

export function useNotes() {
  const [notes, setNotes] = useState<Note[]>([]);
  const [isLoaded, setIsLoaded] = useState(false);

  // Load from localStorage on mount
  useEffect(() => {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        setNotes(JSON.parse(stored));
      }
    } catch {
      console.warn('Failed to load notes from localStorage');
    }
    setIsLoaded(true);
  }, []);

  // Persist to localStorage on change
  useEffect(() => {
    if (isLoaded) {
      try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(notes));
      } catch {
        console.warn('Failed to save notes to localStorage');
      }
    }
  }, [notes, isLoaded]);

  const addNote = useCallback((date: Date, text: string, endDate?: Date) => {
    if (!text.trim()) return;
    const note: Note = {
      id: generateId(),
      dateKey: formatDateKey(date),
      endDateKey: endDate ? formatDateKey(endDate) : undefined,
      text: text.trim(),
      createdAt: Date.now(),
      color: getRandomColor(),
    };
    setNotes((prev) => [...prev, note]);
  }, []);

  const deleteNote = useCallback((noteId: string) => {
    setNotes((prev) => prev.filter((n) => n.id !== noteId));
  }, []);

  const editNote = useCallback((noteId: string, newText: string) => {
    setNotes((prev) =>
      prev.map((n) => (n.id === noteId ? { ...n, text: newText } : n))
    );
  }, []);

  // Check if a note covers a specific date (handles both single-date and range notes)
  const noteCoversDate = useCallback((note: Note, date: Date): boolean => {
    const dateTime = date.getTime();
    const noteStart = parseDateKey(note.dateKey).getTime();

    if (note.endDateKey) {
      const noteEnd = parseDateKey(note.endDateKey).getTime();
      const min = Math.min(noteStart, noteEnd);
      const max = Math.max(noteStart, noteEnd);
      return dateTime >= min && dateTime <= max;
    }

    return dateTime === noteStart;
  }, []);

  const getNotesForDate = useCallback(
    (date: Date): Note[] => {
      return notes.filter((n) => noteCoversDate(n, date));
    },
    [notes, noteCoversDate]
  );

  const getNotesForRange = useCallback(
    (start: Date, end: Date): Note[] => {
      const startTime = Math.min(start.getTime(), end.getTime());
      const endTime = Math.max(start.getTime(), end.getTime());
      return notes.filter((n) => {
        const noteStart = parseDateKey(n.dateKey).getTime();
        const noteEnd = n.endDateKey
          ? parseDateKey(n.endDateKey).getTime()
          : noteStart;
        const nMin = Math.min(noteStart, noteEnd);
        const nMax = Math.max(noteStart, noteEnd);
        // Overlap check: note range and selection range overlap
        return nMin <= endTime && nMax >= startTime;
      });
    },
    [notes]
  );

  const getNotesForMonth = useCallback(
    (month: number, year: number): Note[] => {
      const monthStart = new Date(year, month, 1).getTime();
      const monthEnd = new Date(year, month + 1, 0).getTime();
      return notes
        .filter((n) => {
          const noteStart = parseDateKey(n.dateKey).getTime();
          const noteEnd = n.endDateKey
            ? parseDateKey(n.endDateKey).getTime()
            : noteStart;
          const nMin = Math.min(noteStart, noteEnd);
          const nMax = Math.max(noteStart, noteEnd);
          return nMin <= monthEnd && nMax >= monthStart;
        })
        .sort((a, b) => {
          if (a.dateKey !== b.dateKey) return a.dateKey.localeCompare(b.dateKey);
          return a.createdAt - b.createdAt;
        });
    },
    [notes]
  );

  // Check if any note covers this date (for the dot indicator on grid)
  const dateHasNotes = useCallback(
    (date: Date): boolean => {
      return notes.some((n) => noteCoversDate(n, date));
    },
    [notes, noteCoversDate]
  );

  return {
    notes,
    isLoaded,
    addNote,
    deleteNote,
    editNote,
    getNotesForDate,
    getNotesForRange,
    getNotesForMonth,
    dateHasNotes,
  };
}
