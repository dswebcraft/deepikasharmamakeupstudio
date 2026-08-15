import React, { useState } from 'react';
import { Sparkles, Calendar, Clock, Flame, AlertTriangle, CheckCircle2, ChevronRight, ArrowRight } from 'lucide-react';
import { getUpcomingWeekAvailability, getTimeSlotsForDate, DaySlotInfo } from '../utils/availability';
import { playClickSound } from '../utils/soundEffects';

interface LiveSlotBadgeProps {
  serviceId: string;
  serviceName: string;
  onBookNow?: (serviceName: string, dateStr?: string) => void;
  className?: string;
}

/**
 * Compact Live Slot Badge displayed on high-demand service cards
 */
export const LiveSlotBadge: React.FC<LiveSlotBadgeProps> = ({
  serviceId,
  serviceName,
  onBookNow,
  className = ''
}) => {
  const availability = getUpcomingWeekAvailability(serviceId, serviceName);

  if (!availability.isHighDemand) return null;

  const isUrgent = availability.totalWeeklySlotsLeft <= 3;

  return (
    <div
      className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-[11px] font-bold shadow-md transition-all ${
        isUrgent
          ? 'bg-gradient-to-r from-rose-950/90 via-rose-900/90 to-amber-950/90 border border-rose-500/50 text-rose-200 animate-pulse'
          : 'bg-neutral-950/90 border border-amber-500/40 text-amber-300'
      } ${className}`}
    >
      <Flame className={`w-3.5 h-3.5 shrink-0 ${isUrgent ? 'text-rose-400 animate-bounce' : 'text-amber-400'}`} />
      <span>
        {availability.totalWeeklySlotsLeft <= 1
          ? '🔥 Only 1 slot left this week!'
          : `Only ${availability.totalWeeklySlotsLeft} slots left this week`}
      </span>
    </div>
  );
};

interface UpcomingWeekSlotStripProps {
  serviceId?: string;
  serviceName?: string;
  onSelectDateSlot?: (serviceName: string, dateStr: string, timeSlot?: string) => void;
  className?: string;
}

/**
 * Interactive 7-Day Live Availability Strip for upcoming week
 */
export const UpcomingWeekSlotStrip: React.FC<UpcomingWeekSlotStripProps> = ({
  serviceId = 'hd-bridal',
  serviceName = 'HD Bridal Makeup',
  onSelectDateSlot,
  className = ''
}) => {
  const availability = getUpcomingWeekAvailability(serviceId, serviceName);
  const [selectedDayIndex, setSelectedDayIndex] = useState<number>(0);
  const selectedDay = availability.days[selectedDayIndex] || availability.days[0];
  const timeSlots = getTimeSlotsForDate(selectedDay.dateStr, serviceId);
  const [selectedTimeSlot, setSelectedTimeSlot] = useState<string>(timeSlots[0] || '');

  const handleDayClick = (index: number) => {
    playClickSound();
    setSelectedDayIndex(index);
    const day = availability.days[index];
    const slots = getTimeSlotsForDate(day.dateStr, serviceId);
    setSelectedTimeSlot(slots[0] || '');
  };

  const handleBookSelectedSlot = () => {
    playClickSound();
    if (onSelectDateSlot) {
      onSelectDateSlot(serviceName, selectedDay.dateStr, selectedTimeSlot);
    } else {
      const bookingEl = document.getElementById('booking');
      if (bookingEl) {
        bookingEl.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  return (
    <div className={`p-4 sm:p-6 rounded-3xl bg-neutral-900/95 border border-amber-500/30 shadow-2xl backdrop-blur-xl space-y-4 ${className}`}>
      
      {/* Header Info */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-neutral-800 pb-4">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="relative flex h-2.5 w-2.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
              <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-emerald-500"></span>
            </span>
            <span className="text-[11px] font-extrabold uppercase tracking-widest text-amber-400 flex items-center gap-1">
              <Sparkles className="w-3.5 h-3.5" />
              Live Studio Availability • Upcoming 7 Days
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-serif font-bold text-neutral-100 flex items-center gap-2">
            <span>{serviceName}</span>
            <span className="text-xs px-2.5 py-0.5 rounded-full bg-amber-500/20 text-amber-300 font-sans font-medium border border-amber-500/30">
              {availability.totalWeeklySlotsLeft} slots left this week
            </span>
          </h3>
        </div>

        {/* Demand Progress Bar */}
        <div className="sm:text-right shrink-0">
          <div className="text-[11px] text-neutral-400 font-medium">Weekly Booking Density</div>
          <div className="flex items-center gap-2 mt-1">
            <div className="w-28 sm:w-36 h-2 rounded-full bg-neutral-800 overflow-hidden p-0.5 border border-neutral-700">
              <div
                className="h-full rounded-full bg-gradient-to-r from-amber-400 via-rose-500 to-red-500 transition-all duration-500"
                style={{ width: `${availability.percentBooked}%` }}
              />
            </div>
            <span className="text-xs font-bold text-rose-400 font-mono">
              {availability.percentBooked}% Booked
            </span>
          </div>
        </div>
      </div>

      {/* 7-Day Day Selector Strip */}
      <div className="space-y-2">
        <div className="text-xs font-semibold text-neutral-300 flex items-center justify-between">
          <span>Select Date in Upcoming Week:</span>
          <span className="text-[11px] text-amber-400 font-mono">
            Next Available: <strong className="text-neutral-100">{availability.nextAvailableFormatted}</strong>
          </span>
        </div>

        <div className="grid grid-cols-7 gap-1.5 sm:gap-2">
          {availability.days.map((day, idx) => {
            const isSelected = idx === selectedDayIndex;
            const isBooked = day.status === 'booked';
            const isCritical = day.status === 'critical';

            return (
              <button
                key={day.dateStr}
                onClick={() => !isBooked && handleDayClick(idx)}
                disabled={isBooked}
                className={`p-2 sm:p-2.5 rounded-2xl flex flex-col items-center justify-between transition-all duration-200 border text-center ${
                  isSelected
                    ? 'bg-amber-400 text-neutral-950 font-bold border-amber-300 shadow-lg shadow-amber-500/20 scale-105 z-10 ring-2 ring-amber-300'
                    : isBooked
                    ? 'bg-neutral-950/60 border-neutral-800 text-neutral-600 cursor-not-allowed opacity-50'
                    : isCritical
                    ? 'bg-neutral-900 border-rose-500/40 text-neutral-200 hover:border-rose-400 hover:bg-neutral-850'
                    : 'bg-neutral-900 border-neutral-800 text-neutral-300 hover:border-amber-500/40 hover:bg-neutral-800'
                }`}
              >
                <span className={`text-[10px] uppercase font-bold tracking-wider ${isSelected ? 'text-neutral-950' : 'text-neutral-400'}`}>
                  {day.dayName}
                </span>

                <span className={`text-sm sm:text-base font-extrabold my-0.5 ${isSelected ? 'text-neutral-950' : 'text-neutral-100'}`}>
                  {day.dayNumber}
                </span>

                <span
                  className={`text-[9px] px-1.5 py-0.5 rounded-full font-bold whitespace-nowrap mt-0.5 ${
                    isSelected
                      ? 'bg-neutral-950 text-amber-300'
                      : isBooked
                      ? 'bg-neutral-800 text-neutral-500 line-through'
                      : isCritical
                      ? 'bg-rose-950 text-rose-300 border border-rose-500/40'
                      : 'bg-emerald-950 text-emerald-300 border border-emerald-500/30'
                  }`}
                >
                  {isBooked ? 'Full' : `${day.slotsRemaining} left`}
                </span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Selected Day Time Slots & Direct Action */}
      <div className="pt-2 border-t border-neutral-800/80 flex flex-col sm:flex-row items-center justify-between gap-3">
        <div className="w-full sm:w-auto flex items-center gap-2 overflow-x-auto py-1">
          <Clock className="w-4 h-4 text-amber-400 shrink-0" />
          <span className="text-xs text-neutral-300 font-medium shrink-0">Available Times:</span>
          {timeSlots.map((slot) => (
            <button
              key={slot}
              onClick={() => {
                playClickSound();
                setSelectedTimeSlot(slot);
              }}
              className={`px-3 py-1 rounded-xl text-xs font-semibold shrink-0 transition-all border ${
                selectedTimeSlot === slot
                  ? 'bg-amber-400 text-neutral-950 border-amber-300 font-bold'
                  : 'bg-neutral-950 border-neutral-800 text-neutral-300 hover:border-amber-500/40'
              }`}
            >
              {slot}
            </button>
          ))}
        </div>

        <button
          onClick={handleBookSelectedSlot}
          className="w-full sm:w-auto px-5 py-2.5 rounded-2xl bg-gradient-to-r from-amber-400 via-yellow-400 to-amber-500 text-neutral-950 font-bold text-xs flex items-center justify-center gap-2 hover:brightness-110 active:scale-95 transition-all shadow-md shrink-0"
        >
          <Calendar className="w-4 h-4 fill-neutral-950" />
          <span>Reserve Slot for {selectedDay.formattedDate}</span>
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>

    </div>
  );
};
