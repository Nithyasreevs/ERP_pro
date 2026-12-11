import { useMemo, useState } from 'react';
import RoleTable from './RoleTable.jsx';

const pad = (value) => String(value).padStart(2, '0');
const keyOf = (date) => `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
const prettyMonth = (date) => date.toLocaleDateString('en-IN', { month: 'long', year: 'numeric' });
const weekDays = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];

export default function RoleCalendar({ title, description, events, filters = true, people = [], defaultPerson = 'All staff' }) {
  const [month, setMonth] = useState(() => new Date(2026, 11, 1));
  const [selected, setSelected] = useState('2026-12-11');
  const [filter, setFilter] = useState('Everything');
  const [person, setPerson] = useState(defaultPerson);
  const visibleEvents = useMemo(() => events.filter((event) => {
    const personMatches = people.length > 0 && person === 'All staff' ? event.category === 'Classes' : person === 'All staff' || event.staff === person;
    return personMatches && (filter === 'Everything' || event.category === filter);
  }), [events, filter, people.length, person]);
  const byDate = visibleEvents.reduce((map, event) => {
    (map[event.date] ||= []).push(event);
    return map;
  }, {});
  const offset = (month.getDay() + 6) % 7;
  const days = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = Array.from({ length: Math.ceil((offset + days) / 7) * 7 }, (_, index) => {
    const day = index - offset + 1;
    return day > 0 && day <= days ? keyOf(new Date(month.getFullYear(), month.getMonth(), day)) : '';
  });
  const selectedDate = new Date(`${selected}T12:00:00`).toLocaleDateString('en-IN', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' });
  const selectedRows = byDate[selected] || [];
  const changeMonth = (direction) => { const next = new Date(month.getFullYear(), month.getMonth() + direction, 1); setMonth(next); setSelected(keyOf(next)); };

  return <>
    <div className="role-page-heading"><div><h1>{title}</h1><p>{description}</p></div><div className="role-page-actions">{people.length > 0 && <select aria-label="Choose a staff member" value={person} onChange={(event) => setPerson(event.target.value)}><option>All staff</option>{people.map((name) => <option key={name}>{name}</option>)}</select>}{filters && (people.length === 0 || person !== 'All staff') && <select aria-label="Filter calendar" value={filter} onChange={(event) => setFilter(event.target.value)}>{['Everything', 'Classes', 'Academic tasks', 'Administrative tasks', 'Marketing tasks'].map((option) => <option key={option}>{option}</option>)}</select>}<button className="role-action-button" onClick={() => { const today = new Date(); setMonth(new Date(today.getFullYear(), today.getMonth(), 1)); setSelected(keyOf(today)); }}>Today</button></div></div>
    <section className="role-content-card role-calendar-card">
      <div className="role-month-toolbar"><button onClick={() => changeMonth(-1)} aria-label="Previous month">‹ Prev</button><b>{prettyMonth(month)}</b><button onClick={() => changeMonth(1)} aria-label="Next month">Next ›</button></div>
      <div className="role-calendar-grid">{weekDays.map((day) => <b className="role-calendar-weekday" key={day}>{day}</b>)}{cells.map((date, index) => <button key={`${date || 'blank'}-${index}`} className={`role-calendar-day ${date ? '' : 'empty'} ${date === selected ? 'selected' : ''}`} disabled={!date} onClick={() => setSelected(date)}><span>{date ? Number(date.slice(-2)) : ''}</span>{date && (byDate[date] || []).slice(0, 2).map((event) => <i className={`role-calendar-event ${event.category.toLowerCase().replaceAll(' ', '-')}`} key={event.time + event.title}>{event.time} {event.title}</i>)}</button>)}</div>
      <div className="role-calendar-legend"><span><i className="class" /> Class</span><span><i className="academic" /> Academic task</span><span><i className="administrative" /> Administrative task</span><span><i className="marketing" /> Marketing task</span></div>
    </section>
    <section className="role-content-card"><h2>{selectedDate}</h2><RoleTable headings={['TIME', 'ACTIVITY', 'CATEGORY', 'STATUS']} rows={selectedRows.map((event) => [event.time, event.title, event.category, event.status])} /></section>
  </>;
}
