"use client";

import { useState, useEffect } from "react";

const useLocalStorage = (key, initial = "") => {
  const [value, setValue] = useState(initial);

  useEffect(() => {
    if (!key) { setValue(initial); return; }
    try { setValue(localStorage.getItem(key) ?? initial); } catch { setValue(initial); }
  }, [key]);

  const set = (val) => {
    setValue(val);
    if (!key) return;
    try { localStorage.setItem(key, val); } catch {}
  };

  return [value, set];
};

const Notes = ({ month, year, startDate, endDate }) => {
  const monthKey = month && year ? `monthly-notes-${year}-${month}` : null;

  const specificKey = (() => {
    if (!startDate) return null;
    if (endDate) return `range-notes-${startDate.toString()}-${endDate.toString()}`;
    return `date-notes-${startDate.toString()}`;
  })();

  const [monthlyNotes, setMonthlyNotes] = useLocalStorage(monthKey);
  const [specificNotes, setSpecificNotes] = useLocalStorage(specificKey);

  const isSingleDate = startDate && !endDate;
  const isRange = startDate && endDate;

  const monthLabel = month && year
    ? `${new Date(year, month - 1).toLocaleString("default", { month: "long" })} ${year}`
    : "this month";

  const formatDate = (d) => d?.toLocaleString("en", { month: "short", day: "numeric", year: "numeric" });
  const formatShort = (d) => d?.toLocaleString("en", { month: "short", day: "numeric" });

  return (
    <div className="flex flex-col h-screen bg-white border-r border-slate-100 overflow-hidden">
      <div className="h-1 w-full bg-gradient-to-r from-sky-400 to-sky-600" />

      <div className="flex-1 overflow-y-auto px-6 py-8 flex flex-col gap-8">
        <div>
          <p className="text-[10px] font-bold tracking-[0.25em] uppercase text-sky-400 mb-1">Planner</p>
          <h2 className="text-xl font-black text-slate-800 tracking-tight">Notes</h2>
        </div>

        {/* Monthly notes */}
        <div className="flex flex-col gap-2">
          <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-slate-400">
            {monthLabel}
          </label>
          <p className="text-[11px] text-slate-400">General memo for the whole month</p>
          <textarea
            value={monthlyNotes}
            onChange={(e) => setMonthlyNotes(e.target.value)}
            placeholder="Write anything for this month..."
            rows={5}
            className="w-full resize-none bg-slate-50 border-0 border-b-2 border-slate-200 focus:border-sky-400 focus:outline-none px-2 py-2 text-sm text-slate-700 placeholder-slate-300 transition-colors rounded-sm"
          />
        </div>

        {/* Divider */}
        <div className="border-t border-dashed border-slate-200" />

        {/* Date / range notes — shown only when a date is selected */}
        {(isSingleDate || isRange) ? (
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <div className="w-2 h-2 rounded-full bg-sky-500" />
              <label className="text-[10px] font-bold tracking-[0.2em] uppercase text-sky-500">
                {isSingleDate ? "Selected Date" : "Date Range"}
              </label>
            </div>
            <p className="text-xs text-slate-500 font-medium">
              {isSingleDate
                ? formatDate(startDate)
                : `${formatShort(startDate)} — ${formatDate(endDate)}`}
            </p>
            <textarea
              value={specificNotes}
              onChange={(e) => setSpecificNotes(e.target.value)}
              placeholder={isSingleDate ? "Notes for this date..." : "Notes for this range..."}
              rows={5}
              className="w-full resize-none bg-sky-50 border-0 border-b-2 border-sky-200 focus:border-sky-500 focus:outline-none px-2 py-2 text-sm text-slate-700 placeholder-slate-300 rounded-sm transition-colors"
            />
          </div>
        ) : (
          <div className="flex flex-col items-center justify-center gap-2 py-6 text-center">
            <span className="text-2xl">📅</span>
            <p className="text-xs text-slate-400 leading-relaxed">
              Click a date on the calendar<br />to add a note for that day or range
            </p>
          </div>
        )}
      </div>

      <div className="px-6 py-3 border-t border-slate-100">
        <p className="text-[9px] text-slate-300 text-center tracking-widest uppercase">Auto-saved locally</p>
      </div>
    </div>
  );
};

export default Notes;