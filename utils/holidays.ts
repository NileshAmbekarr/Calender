export interface Holiday {
  name: string;
  month: number; // 0-indexed
  day: number;
  country: 'US' | 'IN' | 'BOTH';
  emoji: string;
}

// Major US and India holidays (fixed-date only for simplicity)
export const HOLIDAYS: Holiday[] = [
  // January
  { name: "New Year's Day", month: 0, day: 1, country: 'BOTH', emoji: '🎆' },
  { name: 'Republic Day', month: 0, day: 26, country: 'IN', emoji: '🇮🇳' },

  // February
  { name: "Valentine's Day", month: 1, day: 14, country: 'BOTH', emoji: '❤️' },

  // March
  { name: 'Holi', month: 2, day: 14, country: 'IN', emoji: '🎨' },

  // April
  { name: 'Ambedkar Jayanti', month: 3, day: 14, country: 'IN', emoji: '📘' },

  // May
  { name: "Mother's Day", month: 4, day: 11, country: 'BOTH', emoji: '💐' },

  // June
  { name: "Father's Day", month: 5, day: 15, country: 'US', emoji: '👔' },

  // July
  { name: 'Independence Day (US)', month: 6, day: 4, country: 'US', emoji: '🇺🇸' },

  // August
  { name: 'Independence Day (India)', month: 7, day: 15, country: 'IN', emoji: '🇮🇳' },

  // September
  { name: 'Labor Day', month: 8, day: 1, country: 'US', emoji: '⚒️' },

  // October
  { name: 'Gandhi Jayanti', month: 9, day: 2, country: 'IN', emoji: '🕊️' },
  { name: 'Halloween', month: 9, day: 31, country: 'US', emoji: '🎃' },
  { name: 'Dussehra', month: 9, day: 12, country: 'IN', emoji: '🏹' },

  // November
  { name: 'Diwali', month: 10, day: 1, country: 'IN', emoji: '🪔' },
  { name: 'Thanksgiving', month: 10, day: 27, country: 'US', emoji: '🦃' },

  // December
  { name: 'Christmas', month: 11, day: 25, country: 'BOTH', emoji: '🎄' },
  { name: "New Year's Eve", month: 11, day: 31, country: 'BOTH', emoji: '🥂' },
];

export function getHolidaysForDate(month: number, day: number): Holiday[] {
  return HOLIDAYS.filter((h) => h.month === month && h.day === day);
}

export function getHolidaysForMonth(month: number): Holiday[] {
  return HOLIDAYS.filter((h) => h.month === month);
}
