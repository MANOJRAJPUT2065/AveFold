import { Icon } from './Icon';
import { formatHour, isValidWorkingHours } from '../utils/time';
import { LocalTime } from './LocalTime';

const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function AvailabilityCard({ profile }) {
  const hasHours = isValidWorkingHours(profile.workingHours);
  return <section id="availability" className="card" aria-labelledby="availability-heading">
    <div className="card-heading"><span className="section-icon mint"><Icon name="clock"/></span><div><h2 id="availability-heading">Availability</h2><p>Local time and schedule</p></div></div>
    <LocalTime timezone={profile.timezone} workingHours={profile.workingHours}/>
    {hasHours && <>
    <div className="schedule"><span className="eyebrow">WORKING DAYS</span><div className="day-list">{weekdays.map((day, index) => <span key={day} className={profile.workingHours.days.includes(index) ? 'day-on' : ''}>{day}</span>)}</div></div>
    <div className="hours"><Icon name="calendar" size={16}/>{formatHour(profile.workingHours.start)} – {formatHour(profile.workingHours.end)}</div>
    </>}
  </section>;
}
