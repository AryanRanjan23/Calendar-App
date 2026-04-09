"use client";

import { useState, useEffect, useRef } from "react";

const CalendarGridWithRange = ({
  monthCalendar,
  startDate,
  endDate,
  onDayClick,
  theme,
  className = "",
}) => {
  const isStartDate = (d) => startDate && d.equals(startDate);
  const isEndDate = (d) => endDate && d.equals(endDate);
  const isInRange = (d) => {
    if (!startDate || !endDate) return false;
    return (
      Temporal.PlainDate.compare(d, startDate) >= 0 &&
      Temporal.PlainDate.compare(d, endDate) <= 0
    );
  };

  const accent = theme?.accent ?? "#38bdf8";
  const bgTint = theme?.bg ?? "#f0f9ff";

  const weekdays = ["MON", "TUE", "WED", "THU", "FRI", "SAT", "SUN"];

  const [flipping, setFlipping] = useState(false);
  const [visible, setVisible] = useState(true);
  const prevMonth = useRef(monthCalendar);

  useEffect(() => {
    if (prevMonth.current === monthCalendar) return;
    setFlipping(true);
    setVisible(false);
    const t = setTimeout(() => {
      setVisible(true);
      setFlipping(false);
      prevMonth.current = monthCalendar;
    }, 320);
    return () => clearTimeout(t);
  }, [monthCalendar]);

  return (
    <div
      className={`flex flex-col h-full relative ${className}`}
      style={{ perspective: "1200px" }}
    >
      <div className="grid grid-cols-7 mb-1">
        {weekdays.map((name, i) => (
          <div
            key={i}
            className="text-center text-[10px] font-bold tracking-widest py-1"
            style={{ color: i >= 5 ? accent : "#94a3b8" }}
          >
            {name}
          </div>
        ))}
      </div>

      <div
        className="flex-1 grid grid-cols-7"
        style={{
          transformOrigin: "top center",
          transform: flipping
            ? "rotateX(-90deg) scaleY(0.6)"
            : "rotateX(0deg) scaleY(1)",
          opacity: visible ? 1 : 0,
          transition:
            "transform 0.32s cubic-bezier(0.4,0,0.2,1), opacity 0.18s ease",
        }}
      >
        {monthCalendar.map((day, index) => {
          const isStart = isStartDate(day.date);
          const isEnd = isEndDate(day.date);
          const inRange = isInRange(day.date);
          const isWeekend = index % 7 >= 5;
          const now = Temporal.Now.plainDateISO();
          const isToday = day.date.equals(now);

          const cellBg =
            isStart || isEnd
              ? accent
              : inRange
                ? bgTint
                : isToday
                  ? `${accent}22`
                  : "white";
          const textColor =
            isStart || isEnd
              ? "white"
              : !day.isInMonth
                ? "#cbd5e1"
                : isWeekend
                  ? accent
                  : "#334155";

          return (
            <div
              key={index}
              onClick={() => onDayClick(day.date)}
              className="relative flex flex-col items-center justify-center cursor-pointer select-none border-b border-r border-slate-100 transition-transform hover:scale-105 active:scale-95"
              style={{
                backgroundColor: cellBg,
                color: textColor,
                borderLeft: index % 7 === 0 ? "1px solid #f1f5f9" : undefined,
                borderTop: index < 7 ? "1px solid #f1f5f9" : undefined,
                outline: isToday ? `2px solid ${accent}` : undefined,
                outlineOffset: "-2px",
                borderRadius: isToday ? "4px" : undefined,
                fontWeight: isStart || isEnd ? 700 : 400,
                fontSize: "0.85rem",
              }}
            >
              <span>{day.date.day}</span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGridWithRange;
