import React, { useEffect, useMemo, useState } from 'react';
import { createRoot } from 'react-dom/client';
import { profile as rawProfile } from './data/profile';
import { normalizeProfile } from './utils/normalizeProfile';
import { ProfileHeader } from './components/ProfileHeader';
import { ProfileHero } from './components/ProfileHero';
import { SkillsCard } from './components/SkillsCard';
import { AvailabilityCard } from './components/AvailabilityCard';
import { LinksCard } from './components/LinksCard';
import { ContactActions } from './components/ContactActions';
import { ThemeProvider } from './context/ThemeContext';
import { ErrorBoundary } from './components/ErrorBoundary';

const sectionIds = ['overview', 'skills', 'availability', 'links'];
function currentSection() {
  const hash = window.location.hash.slice(1);
  return sectionIds.includes(hash) ? hash : 'overview';
}

function App() {
  const profile = useMemo(() => normalizeProfile(rawProfile), []);
  const [active, setActive] = useState(currentSection);
  useEffect(() => {
    const onHashChange = () => setActive(currentSection());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);
  return <div className="app-shell">
    <a className="skip-link" href="#main-content">Skip to main content</a>
    <ProfileHeader active={active} onNavigate={setActive}/>
    <main className="main-area" id="main-content" tabIndex={-1}>
      <div className="content">
        <div className="page-title"><div><div className="eyebrow">PERSONAL WORKSPACE</div><h1>Profile dashboard</h1></div><ContactActions profile={profile}/></div>
        <ProfileHero profile={profile}/>
        <div className="dashboard-grid"><SkillsCard skills={profile.skills}/><AvailabilityCard profile={profile}/></div>
        <LinksCard links={profile.links}/>
      </div>
    </main>
  </div>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><ErrorBoundary><ThemeProvider><App/></ThemeProvider></ErrorBoundary></React.StrictMode>);
