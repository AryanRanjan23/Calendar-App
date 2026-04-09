"use client";

import { Temporal } from "temporal-polyfill";
import { useState, useEffect } from "react";
import CalendarImage from "./CalendarImage";
import AnimatedMonths from "./AnimatedMonths";
import CalendarGridWithRange from "./CalendarGridWithRange";
import { useMonthTheme } from "@/hooks/useMonthTheme";

const Calendar = ({ month, setMonth, year, setYear, startDate, setStartDate, endDate, setEndDate}) => {
  const [monthCalendar, setMonthCalendar] = useState([]);
  const theme = useMonthTheme(month);

  

  const navigate = (delta) => {
    const { month: m, year: y } = Temporal.PlainYearMonth.from({ month, year }).add({ months: delta });
    setMonth(m); setYear(y);
  };

  useEffect(() => {
    const startOfMonth = Temporal.PlainDate.from({ year, month, day: 1 });
    const monthLength  = startOfMonth.daysInMonth;
    const offset       = startOfMonth.dayOfWeek - 1;
    const length       = offset + monthLength > 35 ? 42 : 35;

    setMonthCalendar(
      Array.from({ length }, (_, i) => ({
        isInMonth: !(i < offset || i - offset >= monthLength),
        date: startOfMonth.add({ days: i - offset }),
      }))
    );
  }, [year, month]);

  const handleDayClick = (d) => {
    if (!startDate) { setStartDate(d); setEndDate(null); }
    else if (!endDate) {
      Temporal.PlainDate.compare(d, startDate) >= 0
        ? setEndDate(d)
        : (setEndDate(startDate), setStartDate(d));
    } else { setStartDate(d); setEndDate(null); }
  };

  const formatRange = () => {
    if (!startDate) return "";
    const o = { month: "short", day: "numeric", year: "numeric" };
    return endDate
      ? `${startDate.toLocaleString("en", o)} — ${endDate.toLocaleString("en", o)}`
      : startDate.toLocaleString("en", o);
  };

  const monthName = Temporal.PlainDate.from({ year, month, day: 1 })
    .toLocaleString("en", { month: "long" });

  return (
    <div className="flex flex-col h-screen bg-white overflow-hidden" style={{ transition: "background 0.8s ease" }}>
      {/* Hero */}
      <div className="relative w-full flex-shrink-0" style={{ height: "40%" }}>
        <AnimatedMonths month={month} />

        <div className="absolute bottom-0 right-0 z-10" style={{ width: "45%", height: "100%" }}>
          <svg viewBox="0 0 300 200" preserveAspectRatio="none" className="w-full h-full" style={{ transition: "all 0.8s ease" }}>
            <polygon points="120,0 300,0 300,200 0,200" fill={theme.chevron1} opacity="0.92" />
            <polygon points="80,0 180,0 60,200 -40,200" fill={theme.chevron2} opacity="0.75" />
          </svg>
          <div className="absolute inset-0 flex flex-col items-end justify-end p-5 pb-7">
            <span className="text-white/70 font-light tracking-[0.3em] text-xl">{year}</span>
            <span
              className="text-white font-black tracking-tight uppercase leading-none"
              style={{ fontSize: "clamp(1.6rem,3.5vw,2.8rem)" }}
            >
              {monthName}
            </span>
          </div>
        </div>
      </div>

      {/* Nav */}
      <div className="flex items-center gap-3 px-5 py-2.5 border-b border-slate-100 flex-shrink-0">
        <button
          onClick={() => navigate(-1)}
          className="px-3 py-1 text-xs font-bold rounded-full border transition-all hover:scale-105 active:scale-95"
          style={{ color: theme.accentDark, borderColor: theme.accent + "66", backgroundColor: theme.bg }}
        >
          ← Prev
        </button>
        <button
          onClick={() => { setMonth(Temporal.Now.plainDateISO().month); setYear(Temporal.Now.plainDateISO().year); }}
          className="px-3 py-1 text-xs font-bold text-slate-500 border border-slate-200 rounded-full hover:bg-slate-50 transition-all hover:scale-105"
        >
          Today
        </button>
        <button
          onClick={() => navigate(1)}
          className="px-3 py-1 text-xs font-bold rounded-full border transition-all hover:scale-105 active:scale-95"
          style={{ color: theme.accentDark, borderColor: theme.accent + "66", backgroundColor: theme.bg }}
        >
          Next →
        </button>

        <div className="ml-auto flex items-center gap-2">
          <div
            className="w-3 h-3 rounded-full border border-white shadow-sm transition-all duration-700"
            style={{ backgroundColor: theme.accent }}
          />
          <span className="text-[9px] font-bold tracking-widest uppercase text-slate-400">
            hue {theme.hue}°
          </span>
        </div>
      </div>

      {/* Grid */}
      <div className="flex-1 overflow-hidden px-5 py-1 min-h-0">
        <CalendarGridWithRange
          monthCalendar={monthCalendar}
          startDate={startDate}
          endDate={endDate}
          onDayClick={handleDayClick}
          theme={theme}
        />
      </div>

      {/* Footer */}
      <div className="px-5 py-2.5 border-t border-slate-100 flex-shrink-0 min-h-[2.5rem] flex items-center justify-between">
        {startDate ? (
          <>
            <span className="text-xs font-semibold transition-colors duration-700" style={{ color: theme.accentDark }}>
              {formatRange()}
            </span>
            <button
              onClick={() => { setStartDate(null); setEndDate(null); }}
              className="text-[10px] font-bold text-red-400 hover:text-red-600 transition-colors tracking-wide uppercase"
            >
              Clear
            </button>
          </>
        ) : (
          <p className="text-[10px] text-slate-300 w-full text-center tracking-widest uppercase">
            Click any date to select
          </p>
        )}
      </div>
    </div>
  );
};

export default Calendar;