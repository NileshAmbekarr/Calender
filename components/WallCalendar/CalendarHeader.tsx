'use client';

import React from 'react';
import { MONTH_NAMES } from '@/utils/dateUtils';
import './CalendarHeader.css';

interface CalendarHeaderProps {
  month: number;
  year: number;
  onPrevMonth: () => void;
  onNextMonth: () => void;
  onToday: () => void;
  onClearSelection: () => void;
  hasSelection: boolean;
}

export default function CalendarHeader({
  month,
  year,
  onPrevMonth,
  onNextMonth,
  onToday,
  onClearSelection,
  hasSelection,
}: CalendarHeaderProps) {
  return (
    <div className="calendar-header">
      {/* Spiral binding */}
      <div className="calendar-header__spirals" aria-hidden="true">
        {Array.from({ length: 14 }).map((_, i) => (
          <div key={i} className="calendar-header__spiral-ring" />
        ))}
      </div>

      {/* Navigation bar */}
      <div className="calendar-header__nav">
        <button
          className="calendar-header__nav-btn"
          onClick={onPrevMonth}
          aria-label="Previous month"
          title="Previous month"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polyline points="15 18 9 12 15 6" />
          </svg>
        </button>

        <div className="calendar-header__nav-center">
          <button
            className="calendar-header__today-btn"
            onClick={onToday}
            title="Go to today"
          >
            Today
          </button>
          {hasSelection && (
            <button
              className="calendar-header__clear-btn"
              onClick={onClearSelection}
              title="Clear selection"
            >
              Clear
            </button>
          )}
        </div>

        <button
          className="calendar-header__nav-btn"
          onClick={onNextMonth}
          aria-label="Next month"
          title="Next month"
        >
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
            <polyline points="9 18 15 12 9 6" />
          </svg>
        </button>
      </div>
    </div>
  );
}
