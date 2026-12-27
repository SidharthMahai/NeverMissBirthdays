import { useState } from 'react';
import { getRecordMonthDay, MONTH_NAMES } from '../utils/date';
import { BirthdayList, BirthdayListProps } from './BirthdayList';

export function BirthdayCalendar({ records, ...actions }: BirthdayListProps) {
  const today = new Date();
  const [cursor, setCursor] = useState(today);
  const [selected, setSelected] = useState<number | null>(null);
  const year = cursor.getFullYear();
  const month = cursor.getMonth();
  const label = MONTH_NAMES[month];
  const start = (new Date(year, month, 1).getDay() + 6) % 7;
  const length = new Date(year, month + 1, 0).getDate();
  const days = Array.from({ length }, () => [] as typeof records);
  for (const record of records) {
    const date = getRecordMonthDay(record);
    if (date?.month === month + 1) days[date.day - 1]?.push(record);
  }
  const visible = selected ? days[selected - 1] : days.flat();
  const navigate = (next: Date) => {
    setCursor(next);
    setSelected(null);
  };

  return (
    <>
      <div className="panel-header wrap">
        <h3 aria-live="polite">{label} {year}</h3>
        <div className="inline-options">
          <button className="ghost" aria-label="Previous month" onClick={() => navigate(new Date(year, month - 1, 1))}>&lsaquo;</button>
          <button className="ghost" onClick={() => { navigate(today); setSelected(today.getDate()); }}>Today</button>
          <button className="ghost" aria-label="Next month" onClick={() => navigate(new Date(year, month + 1, 1))}>&rsaquo;</button>
        </div>
      </div>
      <div className="calendar">
        {['Mon','Tue','Wed','Thu','Fri','Sat','Sun'].map(day => <small key={day}>{day}</small>)}
        {days.map((people, index) => {
          const day = index + 1;
          const current = today.toDateString() === new Date(year, month, day).toDateString();
          const names = people.map(person => person.name).join(', ');
          return (
            <button key={day} style={index === 0 ? { gridColumnStart: start + 1 } : undefined}
              aria-label={label + ' ' + day + ', ' + (names || 'no birthdays')}
              aria-current={current ? 'date' : undefined} aria-pressed={selected === day}
              onClick={() => setSelected(selected === day ? null : day)}>
              {day}
              {!!people.length && <span><b>{people[0].name}</b>
                <em>{people.length}</em>{people.length > 1 && <b>+{people.length - 1}</b>}</span>}
            </button>
          );
        })}
      </div>
      <div className="panel-header">
        <h4 aria-live="polite">{label} {selected} ({visible.length})</h4>
        {selected && <button className="ghost" onClick={() => setSelected(null)}>Show full month</button>}
      </div>
      {visible.length ? <BirthdayList records={visible} {...actions} /> :
        <div className="empty-state">No birthdays {selected ? 'on this day' : 'this month'}.</div>}
    </>
  );
}
