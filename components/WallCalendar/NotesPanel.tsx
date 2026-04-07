'use client';

import React, { useState, useRef, useMemo } from 'react';
import { Note } from '@/hooks/useNotes';
import { DateRange } from '@/hooks/useCalendar';
import { formatDateDisplay, formatDateKey } from '@/utils/dateUtils';
import './NotesPanel.css';

interface NotesPanelProps {
  notes: Note[];
  selectedRange: DateRange;
  currentMonth: number;
  currentYear: number;
  onAddNote: (date: Date, text: string, endDate?: Date) => void;
  onDeleteNote: (noteId: string) => void;
  getNotesForMonth: (month: number, year: number) => Note[];
  getNotesForDate: (date: Date) => Note[];
  getNotesForRange: (start: Date, end: Date) => Note[];
}

export default function NotesPanel({
  selectedRange,
  currentMonth,
  currentYear,
  onAddNote,
  onDeleteNote,
  getNotesForMonth,
  getNotesForDate,
  getNotesForRange,
}: NotesPanelProps) {
  const [inputText, setInputText] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const listRef = useRef<HTMLDivElement>(null);

  // Determine which notes to display based on selection
  const displayNotes: Note[] = useMemo(() => {
    if (selectedRange.start && selectedRange.end) {
      return getNotesForRange(selectedRange.start, selectedRange.end);
    } else if (selectedRange.start) {
      return getNotesForDate(selectedRange.start);
    }
    return getNotesForMonth(currentMonth, currentYear);
  }, [selectedRange, currentMonth, currentYear, getNotesForMonth, getNotesForDate, getNotesForRange]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;

    // If range selected → attach note to full range; single date → attach to that date
    if (selectedRange.start && selectedRange.end) {
      onAddNote(selectedRange.start, inputText, selectedRange.end);
    } else if (selectedRange.start) {
      onAddNote(selectedRange.start, inputText);
    } else {
      // No selection → attach to today
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      onAddNote(today, inputText);
    }

    setInputText('');
    setTimeout(() => {
      if (listRef.current) {
        listRef.current.scrollTop = listRef.current.scrollHeight;
      }
    }, 100);
  };

  // Note display label
  const noteLabel = (note: Note) => {
    const startDisplay = formatDateDisplay(
      new Date(
        parseInt(note.dateKey.split('-')[0]),
        parseInt(note.dateKey.split('-')[1]) - 1,
        parseInt(note.dateKey.split('-')[2])
      )
    );
    if (note.endDateKey && note.endDateKey !== note.dateKey) {
      const endDisplay = formatDateDisplay(
        new Date(
          parseInt(note.endDateKey.split('-')[0]),
          parseInt(note.endDateKey.split('-')[1]) - 1,
          parseInt(note.endDateKey.split('-')[2])
        )
      );
      return `${startDisplay} — ${endDisplay}`;
    }
    return startDisplay;
  };

  // Label for the notes section
  const sectionLabel = useMemo(() => {
    if (selectedRange.start && selectedRange.end) {
      if (formatDateKey(selectedRange.start) === formatDateKey(selectedRange.end)) {
        return `${formatDateDisplay(selectedRange.start)}`;
      }
      return `${formatDateDisplay(selectedRange.start)} — ${formatDateDisplay(selectedRange.end)}`;
    } else if (selectedRange.start) {
      return `${formatDateDisplay(selectedRange.start)}`;
    }
    return 'Notes';
  }, [selectedRange]);

  // Placeholder text for input
  const placeholderText = useMemo(() => {
    if (selectedRange.start && selectedRange.end) {
      return `Add note for range...`;
    } else if (selectedRange.start) {
      return `Add note for ${formatDateDisplay(selectedRange.start)}...`;
    }
    return 'Select a date first...';
  }, [selectedRange]);

  return (
    <div className="notes-panel">
      {/* Lined paper effect */}
      <div className="notes-panel__lines" aria-hidden="true" />

      <div className="notes-panel__header">
        <h3 className="notes-panel__title">{sectionLabel}</h3>
        {displayNotes.length > 0 && (
          <span className="notes-panel__count">{displayNotes.length}</span>
        )}
      </div>

      <div className="notes-panel__list" ref={listRef}>
        {displayNotes.length === 0 ? (
          <div className="notes-panel__empty">
            <p className="notes-panel__empty-hint">
              {selectedRange.start
                ? 'No notes yet — write one below'
                : 'Select a date to view or add notes'}
            </p>
          </div>
        ) : (
          displayNotes.map((note) => (
            <div
              key={note.id}
              className="notes-panel__item"
              style={{ '--note-color': note.color } as React.CSSProperties}
            >
              <div className="notes-panel__item-content">
                <span className="notes-panel__item-date">
                  {noteLabel(note)}
                </span>
                <p className="notes-panel__item-text">{note.text}</p>
              </div>
              <button
                className="notes-panel__item-delete"
                onClick={() => onDeleteNote(note.id)}
                title="Delete note"
                aria-label="Delete note"
              >
                ×
              </button>
            </div>
          ))
        )}
      </div>

      <form className="notes-panel__form" onSubmit={handleSubmit}>
        <div className="notes-panel__input-wrapper">
          <input
            ref={inputRef}
            type="text"
            className="notes-panel__input"
            placeholder={placeholderText}
            value={inputText}
            onChange={(e) => setInputText(e.target.value)}
            maxLength={200}
          />
          <button
            type="submit"
            className="notes-panel__submit"
            disabled={!inputText.trim()}
            aria-label="Add note"
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
          </button>
        </div>
      </form>
    </div>
  );
}
