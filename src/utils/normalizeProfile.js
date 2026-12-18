const trimString = (value) => typeof value === 'string' ? value.trim() : '';

function normalizeLevel(value) {
  const number = typeof value === 'number' || (typeof value === 'string' && value.trim())
    ? Number(value)
    : NaN;
  return Number.isFinite(number) ? Math.min(100, Math.max(0, number)) : 0;
}

export function normalizeProfile(profile) {
  const source = profile ?? {};
  const skills = Array.isArray(source.skills) ? source.skills : [];
  const links = Array.isArray(source.links) ? source.links : [];

  return {
    name: trimString(source.name),
    role: trimString(source.role),
    bio: trimString(source.bio),
    location: trimString(source.location),
    timezone: trimString(source.timezone),
    email: trimString(source.email),
    avatarUrl: trimString(source.avatarUrl),
    skills: skills.map((skill) => ({
      id: trimString(skill?.id),
      name: trimString(skill?.name),
      level: normalizeLevel(skill?.level),
    })),
    links: links.map((link) => ({
      id: trimString(link?.id),
      label: trimString(link?.label),
      url: trimString(link?.url),
    })).filter((link) => link.url !== ''),
    workingHours: {
      days: Array.isArray(source.workingHours?.days) ? [...source.workingHours.days] : [],
      start: source.workingHours?.start,
      end: source.workingHours?.end,
    },
  };
}
