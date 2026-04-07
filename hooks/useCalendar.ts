'use client';

import { useState, useCallback, useMemo } from 'react';
import {
  CalendarDay,
  getCalendarGrid,
  isSameDay,
  isDateBefore,
} from '@/utils/dateUtils';

export interface DateRange {
  start: Date | null;
  end: Date | null;
}

export function useCalendar(initialDate?: Date) {
  const now = initialDate || new Date();
  const [currentMonth, setCurrentMonth] = useState(now.getMonth());
  const [currentYear, setCurrentYear] = useState(now.getFullYear());
  const [selectedRange, setSelectedRange] = useState<DateRange>({
    start: null,
    end: null,
  });
  const [isSelectingEnd, setIsSelectingEnd] = useState(false);

  const navigateMonth = useCallback(
    (direction: 1 | -1) => {
      setCurrentMonth((prev) => {
        const newMonth = prev + direction;
        if (newMonth < 0) {
          setCurrentYear((y) => y - 1);
          return 11;
        }
        if (newMonth > 11) {
          setCurrentYear((y) => y + 1);
          return 0;
        }
        return newMonth;
      });
    },
    []
  );

  const goToToday = useCallback(() => {
    const today = new Date();
    setCurrentMonth(today.getMonth());
    setCurrentYear(today.getFullYear());
  }, []);

  const handleDateClick = useCallback(
    (date: Date) => {
      if (!isSelectingEnd) {
        // First click: set start
        setSelectedRange({ start: date, end: null });
        setIsSelectingEnd(true);
      } else {
        // Second click: set end
        const start = selectedRange.start!;
        if (isSameDay(date, start)) {
          // Clicked same date - just select single day
          setSelectedRange({ start: date, end: date });
          setIsSelectingEnd(false);
        } else if (isDateBefore(date, start)) {
          // Clicked before start - swap
          setSelectedRange({ start: date, end: start });
          setIsSelectingEnd(false);
        } else {
          setSelectedRange({ start, end: date });
          setIsSelectingEnd(false);
        }
      }
    },
    [isSelectingEnd, selectedRange.start]
  );

  const clearSelection = useCallback(() => {
    setSelectedRange({ start: null, end: null });
    setIsSelectingEnd(false);
  }, []);

  const calendarDays: CalendarDay[] = useMemo(
    () => getCalendarGrid(currentYear, currentMonth),
    [currentYear, currentMonth]
  );

  const isStart = useCallback(
    (date: Date) =>
      selectedRange.start ? isSameDay(date, selectedRange.start) : false,
    [selectedRange.start]
  );

  const isEnd = useCallback(
    (date: Date) =>
      selectedRange.end ? isSameDay(date, selectedRange.end) : false,
    [selectedRange.end]
  );

  const isInRange = useCallback(
    (date: Date) => {
      if (!selectedRange.start || !selectedRange.end) return false;
      const d = date.getTime();
      const s = selectedRange.start.getTime();
      const e = selectedRange.end.getTime();
      return d > Math.min(s, e) && d < Math.max(s, e);
    },
    [selectedRange.start, selectedRange.end]
  );

  return {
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
  };
}
