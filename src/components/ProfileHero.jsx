import { Avatar } from './Avatar';
import { Icon } from './Icon';
import { OrbitArt } from './OrbitArt';
import { resolveTimeZone } from '../utils/time';

export function ProfileHero({ profile }) {
  return <section id="overview" className="hero" aria-labelledby="profile-name">
    <div className="hero-content">
      <div className="hero-kicker"><span className="kicker-line"/> PROFILE OVERVIEW</div>
      <div className="hero-identity"><Avatar profile={profile}/><div>
        <h2 id="profile-name">{profile.name}</h2>
        <div className="hero-role">{profile.role}</div>
      </div></div>
      <p className="hero-bio">{profile.bio}</p>
      <div className="hero-meta">
        <span><Icon name="pin" size={16}/>{profile.location}</span>
        <span><Icon name="globe" size={16}/>{resolveTimeZone(profile.timezone)}</span>
      </div>
    </div>
    <div className="hero-visual"><OrbitArt/></div>
  </section>;
}
