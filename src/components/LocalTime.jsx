import { useLocalTime } from '../hooks/useLocalTime';

export function LocalTime({ timezone, workingHours }) {
  const { time, available } = useLocalTime(timezone, workingHours);
  return <div className="time-panel">
    <div><span className="eyebrow">LOCAL TIME</span><strong>{time}</strong></div>
    <span className={`availability-badge ${available ? 'is-open' : ''}`}>
      <i className={`status-dot ${available ? 'online' : ''}`}/>{available ? 'Available now' : 'Away'}
    </span>
  </div>;
}
