import { useState } from 'react';

import { ScrollWheel, ScrollWheelColumn } from '@slotted/react/scroll-wheel';

const MONTHS = Array.from({ length: 12 }, (_, at) => ({
  label: new Intl.DateTimeFormat('en-US', { month: 'long' }).format(new Date(2026, at, 1)),
  value: String(at + 1),
}));
const YEARS = Array.from({ length: 11 }, (_, at) => ({
  label: String(2020 + at),
  value: String(2020 + at),
}));

function lengthOf(month: string, year: string) {
  return new Date(Number(year), Number(month), 0).getDate();
}

/** The days a month does not have stay drawn, and the wheel steps over them. */
function daysOf(month: string, year: string) {
  const length = lengthOf(month, year);

  return Array.from({ length: 31 }, (_, at) => ({
    disabled: at >= length,
    label: String(at + 1),
    value: String(at + 1),
  }));
}

export default function ScrollWheelDate() {
  const [day, setDay] = useState('29');
  const [month, setMonth] = useState('1');
  const [year, setYear] = useState('2026');

  /* A day the new month does not have moves to its last day. */
  function handleMonth(next: string) {
    setMonth(next);
    setDay(String(Math.min(Number(day), lengthOf(next, year))));
  }

  function handleYear(next: string) {
    setYear(next);
    setDay(String(Math.min(Number(day), lengthOf(month, next))));
  }

  return (
    <ScrollWheel aria-label="Invoice date">
      <ScrollWheelColumn
        aria-label="Month"
        loop
        options={MONTHS}
        value={month}
        onValueChange={handleMonth}
      />
      <ScrollWheelColumn
        aria-label="Day"
        loop
        options={daysOf(month, year)}
        value={day}
        onValueChange={setDay}
      />
      <ScrollWheelColumn
        aria-label="Year"
        options={YEARS}
        value={year}
        onValueChange={handleYear}
      />
    </ScrollWheel>
  );
}
