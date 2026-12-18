import { getInitials } from '../utils/time';

export function Avatar({ profile }) {
  return <span className="avatar">
    {profile.avatarUrl ? <img src={profile.avatarUrl} alt="" /> : getInitials(profile.name)}
  </span>;
}
