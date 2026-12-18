import { Icon } from './Icon';
import { ThemeToggle } from './ThemeToggle';

const sections = [
  { id: 'overview', label: 'Overview', icon: 'grid' },
  { id: 'skills', label: 'Skills', icon: 'layers' },
  { id: 'availability', label: 'Availability', icon: 'clock' },
  { id: 'links', label: 'Links', icon: 'link' },
];

export function ProfileHeader({ active, onNavigate }) {
  return <header className="profile-header">
    <div className="header-row">
      <a className="brand" href="#overview" onClick={() => onNavigate('overview')}>
        <span className="brand-mark"><Icon name="layers" size={19}/></span>
        <span>Profile<span className="brand-light">Space</span></span>
      </a>
      <ThemeToggle/>
    </div>
    <nav aria-label="Profile sections" className="section-nav">
      {sections.map(({ id, label, icon }) => <a key={id} href={`#${id}`} className={active === id ? 'nav-active' : ''} aria-current={active === id ? 'location' : undefined} onClick={() => onNavigate(id)}>
        <Icon name={icon} size={16}/><span>{label}</span>
      </a>)}
    </nav>
  </header>;
}
