"use client";

import { useState } from "react";
import Notes from "./Notes";
import Calendar from "./Calendar";
import { Temporal } from "temporal-polyfill";

const PropsManager = () => {
  const [month, setMonth] = useState(Temporal.Now.plainDateISO().month);
  const [year, setYear] = useState(Temporal.Now.plainDateISO().year);
  const [startDate, setStartDate] = useState(null);
  const [endDate, setEndDate] = useState(null);
  

  return (
    <div
      className="grid h-screen overflow-hidden"
      style={{ gridTemplateColumns: "28% 72%" }}
    >
      <Notes
        month={month}
        year={year}
        startDate={startDate}
        endDate={endDate}
      />
      <Calendar
        month={month}
        setMonth={setMonth}
        year={year}
        setYear={setYear}
        startDate={startDate}
        setStartDate={setStartDate}
        endDate={endDate}
        setEndDate={setEndDate}
        
      />
    </div>
  );
};

export default PropsManager;
