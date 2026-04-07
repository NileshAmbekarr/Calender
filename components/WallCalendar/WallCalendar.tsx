'use client';

import React, { useState, useRef } from 'react';
import { useCalendar } from '@/hooks/useCalendar';
import { useNotes } from '@/hooks/useNotes';
import { useTheme } from '@/hooks/useTheme';
import { getMonthTheme } from '@/constants/themes';
import CalendarHeader from './CalendarHeader';
import HeroImage from './HeroImage';
import MonthGrid from './MonthGrid';
import NotesPanel from './NotesPanel';
import ThemeToggle from '../UI/ThemeToggle';
import './WallCalendar.css';

export default function WallCalendar() {
  const {
    currentMonth,
    currentYear,
    calendarDays,
    selectedRange,
    isSelectingEnd,
    navigateMonth,
    goToToday,
    handleDateClick,
    clearSelection,
    isStart,
    isEnd,
    isInRange,
  } = useCalendar();

  const {
    notes,
    addNote,
    deleteNote,
    getNotesForDate,
    getNotesForRange,
    getNotesForMonth,
    dateHasNotes,
  } = useNotes();

  const { theme, toggleTheme, isLoaded } = useTheme();

  const [flipDirection, setFlipDirection] = useState(0);
  const [isFlipping, setIsFlipping] = useState(false);
  const calendarRef = useRef<HTMLDivElement>(null);

  const monthTheme = getMonthTheme(currentMonth);

  const handleNavigate = (direction: 1 | -1) => {
    if (isFlipping) return;
    setFlipDirection(direction);
    setIsFlipping(true);

    // Swap content at animation midpoint (400ms into 800ms animation)
    setTimeout(() => {
      navigateMonth(direction);
    }, 380);

    // Remove flipping class after full animation
    setTimeout(() => {
      setIsFlipping(false);
    }, 850);
  };

  // Set CSS custom properties for the current month theme
  const themeVars = {
    '--accent-primary': monthTheme.accentColor,
    '--accent-dark': monthTheme.accentDark,
  } as React.CSSProperties;

  if (!isLoaded) {
    return null; // Prevent flash of wrong theme
  }

  return (
    <>
      <ThemeToggle theme={theme} onToggle={toggleTheme} />

      <div className="wall-calendar-wrapper">
        {/* Selection hint */}
        {isSelectingEnd && (
          <div className="wall-calendar__hint">
            <span className="wall-calendar__hint-dot" />
            Click another date to complete range
          </div>
        )}

        <div
          ref={calendarRef}
          className={`wall-calendar ${isFlipping ? 'wall-calendar--flipping' : ''}`}
          style={themeVars}
          data-flip-direction={flipDirection}
        >
          {/* Spiral binding at top */}
          <CalendarHeader
            month={currentMonth}
            year={currentYear}
            onPrevMonth={() => handleNavigate(-1)}
            onNextMonth={() => handleNavigate(1)}
            onToday={goToToday}
            onClearSelection={clearSelection}
            hasSelection={!!selectedRange.start}
          />

          {/* Hero image area */}
          <HeroImage
            month={currentMonth}
            year={currentYear}
            theme={monthTheme}
            direction={flipDirection}
          />

          {/* Calendar body: notes + grid */}
          <div className="wall-calendar__body">
            <NotesPanel
              notes={notes}
              selectedRange={selectedRange}
              currentMonth={currentMonth}
              currentYear={currentYear}
              onAddNote={addNote}
              onDeleteNote={deleteNote}
              getNotesForMonth={getNotesForMonth}
              getNotesForDate={getNotesForDate}
              getNotesForRange={getNotesForRange}
            />
            <div className="wall-calendar__grid-area">
              <MonthGrid
                days={calendarDays}
                isStart={isStart}
                isEnd={isEnd}
                isInRange={isInRange}
                onDateClick={handleDateClick}
                dateHasNotes={dateHasNotes}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
