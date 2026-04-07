'use client';

import React from 'react';
import { CalendarDay, DAY_HEADERS } from '@/utils/dateUtils';
import DateCell from './DateCell';
import './MonthGrid.css';

interface MonthGridProps {
  days: CalendarDay[];
  isStart: (date: Date) => boolean;
  isEnd: (date: Date) => boolean;
  isInRange: (date: Date) => boolean;
  onDateClick: (date: Date) => void;
  dateHasNotes: (date: Date) => boolean;
}

export default function MonthGrid({
  days,
  isStart,
  isEnd,
  isInRange,
  onDateClick,
  dateHasNotes,
}: MonthGridProps) {
  return (
    <div className="month-grid">
      <div className="month-grid__headers">
        {DAY_HEADERS.map((day, i) => (
          <div
            key={day}
            className={`month-grid__header ${i >= 5 ? 'month-grid__header--weekend' : ''}`}
          >
            {day}
          </div>
        ))}
      </div>
      <div className="month-grid__body">
        {days.map((day, index) => (
          <DateCell
            key={index}
            day={day}
            isRangeStart={isStart(day.date)}
            isRangeEnd={isEnd(day.date)}
            isInRange={isInRange(day.date)}
            hasNotes={dateHasNotes(day.date)}
            onClick={onDateClick}
          />
        ))}
      </div>
    </div>
  );
}
