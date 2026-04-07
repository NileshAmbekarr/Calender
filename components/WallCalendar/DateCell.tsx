'use client';

import React, { memo } from 'react';
import { CalendarDay } from '@/utils/dateUtils';
import { Holiday, getHolidaysForDate } from '@/utils/holidays';
import './DateCell.css';

interface DateCellProps {
  day: CalendarDay;
  isRangeStart: boolean;
  isRangeEnd: boolean;
  isInRange: boolean;
  hasNotes: boolean;
  onClick: (date: Date) => void;
}

const DateCell: React.FC<DateCellProps> = memo(function DateCell({
  day,
  isRangeStart,
  isRangeEnd,
  isInRange,
  hasNotes,
  onClick,
}) {
  const holidays: Holiday[] = day.isCurrentMonth
    ? getHolidaysForDate(day.date.getMonth(), day.dayOfMonth)
    : [];

  const classNames = [
    'date-cell',
    !day.isCurrentMonth && 'date-cell--other-month',
    day.isToday && 'date-cell--today',
    day.isWeekend && day.isCurrentMonth && 'date-cell--weekend',
    isRangeStart && 'date-cell--range-start',
    isRangeEnd && 'date-cell--range-end',
    isInRange && 'date-cell--in-range',
    holidays.length > 0 && 'date-cell--holiday',
    hasNotes && 'date-cell--has-notes',
  ]
    .filter(Boolean)
    .join(' ');

  return (
    <button
      className={classNames}
      onClick={() => onClick(day.date)}
      aria-label={`${day.date.toDateString()}${holidays.length ? `, ${holidays[0].name}` : ''}`}
      title={holidays.length ? holidays.map((h) => `${h.emoji} ${h.name}`).join(', ') : undefined}
    >
      <span className="date-cell__number">{day.dayOfMonth}</span>
      {holidays.length > 0 && (
        <span className="date-cell__holiday-dot" title={holidays[0].name}>
          {holidays[0].emoji}
        </span>
      )}
      {hasNotes && !holidays.length && (
        <span className="date-cell__note-dot" />
      )}
    </button>
  );
});

export default DateCell;
