const weekdays = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

export function resolveTimeZone(timezone) {
  try {
    return new Intl.DateTimeFormat('en-US', { timeZone: timezone || undefined }).resolvedOptions().timeZone;
  } catch {
    return new Intl.DateTimeFormat().resolvedOptions().timeZone;
  }
}

export function getZonedParts(date, timezone) {
  const parts = new Intl.DateTimeFormat('en-GB', {
    timeZone: resolveTimeZone(timezone), weekday: 'short', hour: '2-digit', minute: '2-digit', hourCycle: 'h23',
  }).formatToParts(date);
  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));
  return { day: weekdays.indexOf(values.weekday), hour: Number(values.hour), minute: Number(values.minute) };
}

export function isValidWorkingHours(hours) {
  return Boolean(hours && Array.isArray(hours.days) &&
    hours.days.every((day) => Number.isInteger(day) && day >= 0 && day <= 6) &&
    Number.isFinite(hours.start) && hours.start >= 0 && hours.start < 24 &&
    Number.isFinite(hours.end) && hours.end >= 0 && hours.end <= 24);
}

export function isWorkingTime(date, timezone, hours) {
  if (!isValidWorkingHours(hours) || hours.start === hours.end) return false;
  const { day, hour, minute } = getZonedParts(date, timezone);
  const time = hour + minute / 60;
  if (hours.end < hours.start) {
    return (hours.days.includes(day) && time >= hours.start) ||
      (hours.days.includes((day + 6) % 7) && time < hours.end);
  }
  return hours.days.includes(day) && time >= hours.start && time < hours.end;
}

export function formatHour(hour) {
  const minutes = Math.round((hour % 24) * 60) % 1440;
  const wholeHour = Math.floor(minutes / 60);
  return `${wholeHour % 12 || 12}:${String(minutes % 60).padStart(2, '0')} ${wholeHour < 12 ? 'AM' : 'PM'}`;
}

export function getInitials(name) {
  return name.trim().split(/\s+/).slice(0, 2).map((part) => part[0]).join('').toUpperCase();
}
