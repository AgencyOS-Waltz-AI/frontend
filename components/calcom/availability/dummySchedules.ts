export interface DayAvailability {
  name: string;
  available: boolean;
  start?: string;
  end?: string;
  ranges?: { start: string; end: string }[];
}

export interface Schedule {
  id: number;
  name: string;
  isDefault: boolean;
  time: string;
  location: string;
  days: DayAvailability[];
}

export const dummySchedules: Schedule[] = [
  {
    id: 1,
    name: 'Event name',
    isDefault: true,
    time: 'Mon - Fri, 9:00 AM - 5:00 PM',
    location: 'USA / New York',
    days: [
      { name: 'Monday', available: true, start: '9:00am', end: '5:00pm', ranges: [{ start: '09:00', end: '17:00' }] },
      { name: 'Tuesday', available: true, start: '9:00am', end: '5:00pm', ranges: [{ start: '09:00', end: '17:00' }] },
      { name: 'Wednesday', available: true, start: '9:00am', end: '5:00pm', ranges: [{ start: '09:00', end: '17:00' }] },
      { name: 'Thursday', available: true, start: '9:00am', end: '5:00pm', ranges: [{ start: '09:00', end: '17:00' }] },
      { name: 'Friday', available: true, start: '9:00am', end: '5:00pm', ranges: [{ start: '09:00', end: '17:00' }] },
      { name: 'Saturday', available: false, ranges: [] },
      { name: 'Sunday', available: false, ranges: [] },
    ],
  },
  {
    id: 2,
    name: 'Test',
    isDefault: false,
    time: 'Mon - Fri, 9:00 AM - 5:00 PM',
    location: 'USA / New York',
    days: [
      { name: 'Monday', available: true, start: '9:00am', end: '9:00am', ranges: [{ start: '09:00', end: '09:00' }] },
      { name: 'Tuesday', available: true, start: '9:00am', end: '9:00am', ranges: [{ start: '09:00', end: '09:00' }] },
      { name: 'Wednesday', available: true, start: '9:00am', end: '9:00am', ranges: [{ start: '09:00', end: '09:00' }] },
      { name: 'Thursday', available: true, start: '9:00am', end: '9:00am', ranges: [{ start: '09:00', end: '09:00' }] },
      { name: 'Friday', available: true, start: '9:00am', end: '9:00am', ranges: [{ start: '09:00', end: '09:00' }] },
      { name: 'Saturday', available: false, ranges: [] },
      { name: 'Sunday', available: false, ranges: [] },
    ],
  },
]; 