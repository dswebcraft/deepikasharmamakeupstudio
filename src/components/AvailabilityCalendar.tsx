import React, { useState } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  Calendar as CalendarIcon,
  CheckCircle2,
  Clock,
  Sparkles,
  Info
} from 'lucide-react';
import { playClickSound } from '../utils/soundEffects';

interface AvailabilityCalendarProps {
  selectedDate: string; // YYYY-MM-DD
  onSelectDate: (dateStr: string) => void;
  className?: string;
}

export const AvailabilityCalendar: React.FC<AvailabilityCalendarProps> = ({
  selectedDate,
  onSelectDate,
  className = ''
}) => {
  const today = new Date();
  today.setHours(0, 0, 0, 0);

  const [currentMonth, setCurrentMonth] = useState<Date>(() => {
    if (selectedDate) {
      const d = new Date(selectedDate + 'T00:00:00');
      if (!isNaN(d.getTime())) return new Date(d.getFullYear(), d.getMonth(), 1);
    }
    return new Date(today.getFullYear(), today.getMonth(), 1);
  });

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();

  const monthNames = [
    'January', 'February', 'March', 'April', 'May', 'June',
    'July', 'August', 'September', 'October', 'November', 'December'
  ];

  const dayNames = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const firstDayIndex = new Date(year, month, 1).getDay();

  const prevMonthDays = firstDayIndex;

  const handlePrevMonth = () => {
    playClickSound();
    setCurrentMonth(new Date(year, month - 1, 1));
  };

  const handleNextMonth = () => {
    playClickSound();
    setCurrentMonth(new Date(year, month + 1, 1));
  };

  // Helper to determine deterministic mock availability status for dates
  const getDateStatus = (dateObj: Date): 'past' | 'booked' | 'limited' | 'available' => {
    dateObj.setHours(0, 0, 0, 0);

    if (dateObj < today) {
      return 'past';
    }

    const dayNum = dateObj.getDate();
    const dayOfWeek = dateObj.getDay(); // 0 = Sun, 6 = Sat

    // Fully booked dates (e.g., specific peak weekend dates)
    if (dayNum === 15 || dayNum === 22) {
      return 'booked';
    }

    // Limited / Fast filling (Weekends & Muhurat days)
    if (dayOfWeek === 0 || dayOfWeek === 6 || dayNum === 7 || dayNum === 18 || dayNum === 27) {
      return 'limited';
    }

    return 'available';
  };

  const formatDateStr = (y: number, m: number, d: number): string => {
    const mm = String(m + 1).padStart(2, '0');
    const dd = String(d).padStart(2, '0');
    return `${y}-${mm}-${dd}`;
  };

  const selectedDateObj = selectedDate ? new Date(selectedDate + 'T00:00:00') : null;
  const isSelectedMonth = selectedDateObj && selectedDateObj.getFullYear() === year && selectedDateObj.getMonth() === month;
  const selectedDayNum = isSelectedMonth && selectedDateObj ? selectedDateObj.getDate() : null;

  // Selected date metadata
  let selectedStatus: 'past' | 'booked' | 'limited' | 'available' | null = null;
  if (selectedDateObj) {
    selectedStatus = getDateStatus(selectedDateObj);
  }

  return (
    <div className={`rounded-2xl bg-neutral-950 border border-amber-500/30 p-4 sm:p-5 text-neutral-100 shadow-xl ${className}`}>
      {/* Header Controls */}
      <div className="flex items-center justify-between mb-4">
        <div className="flex items-center gap-2">
          <CalendarIcon className="w-4 h-4 text-amber-400" />
          <h4 className="text-sm font-serif font-bold text-amber-200">
            {monthNames[month]} {year}
          </h4>
        </div>

        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={handlePrevMonth}
            disabled={year < today.getFullYear() || (year === today.getFullYear() && month <= today.getMonth())}
            className="p-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-amber-300 hover:border-amber-500/40 disabled:opacity-30 disabled:pointer-events-none transition-all"
            title="Previous Month"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNextMonth}
            className="p-1.5 rounded-lg bg-neutral-900 border border-neutral-800 text-neutral-300 hover:text-amber-300 hover:border-amber-500/40 transition-all"
            title="Next Month"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Legend Bar */}
      <div className="flex flex-wrap items-center justify-between gap-2 mb-3 pb-3 border-b border-neutral-800 text-[10px] sm:text-[11px] font-medium text-neutral-400">
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-emerald-400 shadow-[0_0_6px_rgba(52,211,153,0.8)]" />
          <span>Available</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-amber-400 shadow-[0_0_6px_rgba(251,191,36,0.8)]" />
          <span>Fast Filling</span>
        </div>
        <div className="flex items-center gap-1.5">
          <span className="w-2 h-2 rounded-full bg-rose-500/80" />
          <span>Fully Booked</span>
        </div>
      </div>

      {/* Days of Week Header */}
      <div className="grid grid-cols-7 gap-1 text-center mb-2">
        {dayNames.map((d, i) => (
          <span
            key={d}
            className={`text-[10px] font-semibold uppercase tracking-wider ${
              i === 0 || i === 6 ? 'text-amber-400/80' : 'text-neutral-500'
            }`}
          >
            {d}
          </span>
        ))}
      </div>

      {/* Days Grid */}
      <div className="grid grid-cols-7 gap-1 text-center">
        {/* Leading Empty Cells */}
        {Array.from({ length: prevMonthDays }).map((_, i) => (
          <div key={`empty-${i}`} className="h-8 sm:h-9" />
        ))}

        {/* Day Cells */}
        {Array.from({ length: daysInMonth }).map((_, i) => {
          const dayNum = i + 1;
          const dateObj = new Date(year, month, dayNum);
          const status = getDateStatus(dateObj);
          const dateStr = formatDateStr(year, month, dayNum);
          const isSelected = selectedDayNum === dayNum;
          const isToday =
            today.getFullYear() === year &&
            today.getMonth() === month &&
            today.getDate() === dayNum;

          return (
            <button
              key={dayNum}
              type="button"
              disabled={status === 'past' || status === 'booked'}
              onClick={() => {
                playClickSound();
                onSelectDate(dateStr);
              }}
              className={`relative h-8 sm:h-9 rounded-xl text-xs font-semibold transition-all flex flex-col items-center justify-center gap-0.5 group ${
                isSelected
                  ? 'bg-amber-400 text-neutral-950 font-extrabold shadow-lg scale-105 border border-amber-300 z-10'
                  : isToday
                  ? 'bg-neutral-800 text-amber-300 border border-amber-500/60 font-bold'
                  : status === 'past'
                  ? 'text-neutral-600 opacity-40 cursor-not-allowed'
                  : status === 'booked'
                  ? 'text-neutral-500 bg-neutral-900/40 line-through opacity-50 cursor-not-allowed'
                  : status === 'limited'
                  ? 'bg-neutral-900 text-amber-200 hover:bg-amber-950/60 hover:border-amber-500/60 border border-amber-500/20'
                  : 'bg-neutral-900 text-neutral-200 hover:bg-neutral-800 hover:text-amber-300 border border-neutral-800'
              }`}
              title={
                status === 'past'
                  ? 'Past date'
                  : status === 'booked'
                  ? 'Fully Booked'
                  : status === 'limited'
                  ? 'Limited Slots Available (Fast Filling)'
                  : 'Available'
              }
            >
              <span>{dayNum}</span>

              {/* Status Dot */}
              {!isSelected && status !== 'past' && status !== 'booked' && (
                <span
                  className={`w-1 h-1 rounded-full ${
                    status === 'limited' ? 'bg-amber-400' : 'bg-emerald-400'
                  }`}
                />
              )}

              {/* Today Indicator */}
              {isToday && !isSelected && (
                <span className="absolute bottom-0.5 w-1 h-1 rounded-full bg-amber-400" />
              )}
            </button>
          );
        })}
      </div>

      {/* Selected Date Summary Banner */}
      {selectedDate && selectedDateObj && (
        <div className="mt-4 pt-3 border-t border-neutral-800 flex items-center justify-between text-xs">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400 shrink-0" />
            <div>
              <p className="font-bold text-amber-100">
                {selectedDateObj.toLocaleDateString('en-US', {
                  weekday: 'short',
                  day: 'numeric',
                  month: 'short',
                  year: 'numeric'
                })}
              </p>
              <p className="text-[10px] text-neutral-400">
                {selectedStatus === 'limited'
                  ? '⚡ Limited slots available for this date'
                  : '✨ Slots open for Morning & Evening'}
              </p>
            </div>
          </div>

          <span
            className={`px-2.5 py-0.5 rounded-full text-[10px] font-bold uppercase tracking-wider ${
              selectedStatus === 'limited'
                ? 'bg-amber-400/20 text-amber-300 border border-amber-500/40'
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
            }`}
          >
            {selectedStatus === 'limited' ? 'Fast Filling' : 'Available'}
          </span>
        </div>
      )}
    </div>
  );
};
