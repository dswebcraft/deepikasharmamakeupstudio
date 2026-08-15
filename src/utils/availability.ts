export interface DaySlotInfo {
  dateStr: string; // YYYY-MM-DD
  dayName: string; // "Thu", "Fri", "Sat", etc.
  dayNumber: number; // 13
  monthName: string; // "Aug"
  formattedDate: string; // "13 Aug"
  isWeekend: boolean;
  slotsRemaining: number;
  totalSlots: number;
  status: 'booked' | 'critical' | 'limited' | 'available';
}

export interface ServiceAvailability {
  serviceId: string;
  serviceName: string;
  isHighDemand: boolean;
  totalWeeklySlotsLeft: number;
  maxWeeklySlots: number;
  percentBooked: number;
  nextAvailableDate: string;
  nextAvailableFormatted: string;
  days: DaySlotInfo[];
}

/**
 * Calculates deterministic, realistic dynamic availability for the upcoming 7 days
 * relative to the current date.
 */
export function getUpcomingWeekAvailability(serviceId: string, serviceName: string): ServiceAvailability {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const isHighDemand = ['hd-bridal', 'airbrush-bridal', 'engagement-glam', 'reception-glam'].includes(serviceId);
  const maxWeeklySlots = isHighDemand ? 14 : 28; // Max slots studio takes per week for this service

  const days: DaySlotInfo[] = [];
  let totalWeeklySlotsLeft = 0;
  let nextAvailableDate = '';
  let nextAvailableFormatted = '';

  const dayNamesShort = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
  const monthNamesShort = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

  for (let i = 0; i < 7; i++) {
    const d = new Date(today);
    d.setDate(today.getDate() + i);

    const year = d.getFullYear();
    const month = String(d.getMonth() + 1).padStart(2, '0');
    const dayNum = String(d.getDate()).padStart(2, '0');
    const dateStr = `${year}-${month}-${dayNum}`;

    const dayName = dayNamesShort[d.getDay()];
    const dayNumber = d.getDate();
    const monthName = monthNamesShort[d.getMonth()];
    const formattedDate = `${dayNumber} ${monthName}`;
    const isWeekend = d.getDay() === 0 || d.getDay() === 6;

    // Deterministic realistic remaining slots generator based on date seed
    const seed = (d.getFullYear() * 1000) + (d.getMonth() * 50) + d.getDate() + (serviceId.length * 7);
    let slots = 0;
    const totalForDay = isHighDemand ? 2 : 4;

    if (isHighDemand) {
      if (isWeekend) {
        // Weekends for high demand bridal are almost booked
        slots = (seed % 2 === 0) ? 1 : 0;
      } else if (d.getDay() === 5 || d.getDay() === 1) {
        // Friday / Monday
        slots = (seed % 3 === 0) ? 1 : 2;
      } else {
        // Midweek
        slots = (seed % 2 === 0) ? 2 : 1;
      }
    } else {
      if (isWeekend) {
        slots = (seed % 2 === 0) ? 2 : 1;
      } else {
        slots = (seed % 2 === 0) ? 3 : 2;
      }
    }

    let status: 'booked' | 'critical' | 'limited' | 'available' = 'available';
    if (slots === 0) {
      status = 'booked';
    } else if (slots === 1) {
      status = 'critical';
    } else if (slots === 2) {
      status = 'limited';
    }

    totalWeeklySlotsLeft += slots;

    if (!nextAvailableDate && slots > 0) {
      nextAvailableDate = dateStr;
      nextAvailableFormatted = i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : `${dayName}, ${formattedDate}`;
    }

    days.push({
      dateStr,
      dayName,
      dayNumber,
      monthName,
      formattedDate,
      isWeekend,
      slotsRemaining: slots,
      totalSlots: totalForDay,
      status,
    });
  }

  const percentBooked = Math.min(
    95,
    Math.max(50, Math.round(((maxWeeklySlots - totalWeeklySlotsLeft) / maxWeeklySlots) * 100))
  );

  return {
    serviceId,
    serviceName,
    isHighDemand,
    totalWeeklySlotsLeft,
    maxWeeklySlots,
    percentBooked,
    nextAvailableDate,
    nextAvailableFormatted,
    days,
  };
}

/**
 * Returns available time slots for a specific date and service
 */
export function getTimeSlotsForDate(dateStr: string, serviceId: string): string[] {
  const d = new Date(dateStr + 'T00:00:00');
  const isWeekend = d.getDay() === 0 || d.getDay() === 6;
  const isHighDemand = ['hd-bridal', 'airbrush-bridal', 'engagement-glam', 'reception-glam'].includes(serviceId);

  if (isHighDemand) {
    if (isWeekend) {
      return ['08:00 AM (Bridal Slot)', '02:30 PM (Evening Muhurat)'];
    }
    return ['09:00 AM (Morning)', '01:00 PM (Afternoon)', '05:00 PM (Evening)'];
  }

  return [
    '09:30 AM',
    '11:30 AM',
    '02:00 PM',
    '04:00 PM',
    '06:30 PM'
  ];
}
