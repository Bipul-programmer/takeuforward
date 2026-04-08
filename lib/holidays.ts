export interface Holiday {
  date: string; // YYYY-MM-DD
  name: string;
}

export const holidays: Holiday[] = [
  { date: '2026-01-01', name: 'New Year\'s Day' },
  { date: '2026-02-14', name: 'Valentine\'s Day' },
  { date: '2026-03-17', name: 'St. Patrick\'s Day' },
  { date: '2026-04-05', name: 'Easter Sunday' },
  { date: '2026-05-25', name: 'Memorial Day' },
  { date: '2026-07-04', name: 'Independence Day' },
  { date: '2026-09-07', name: 'Labor Day' },
  { date: '2026-10-31', name: 'Halloween' },
  { date: '2026-11-26', name: 'Thanksgiving' },
  { date: '2026-12-25', name: 'Christmas Day' },
];

export const getHoliday = (year: number, month: number, day: number) => {
  const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
  return holidays.find(h => h.date === dateStr);
};
