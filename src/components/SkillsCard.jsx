import { Icon } from './Icon';

export function SkillsCard({ skills }) {
  return <section id="skills" className="card" aria-labelledby="skills-heading">
    <div className="card-heading"><span className="section-icon"><Icon name="code"/></span><div><h2 id="skills-heading">Skills</h2><p>Core technical strengths</p></div></div>
    <div className="skill-list">
      {skills.map(({ id, name, level }) => <div className="skill" key={id}>
        <div className="skill-label"><span>{name}</span><span>{level}%</span></div>
        <div className="skill-track" role="progressbar" aria-label={name} aria-valuenow={level} aria-valuemin={0} aria-valuemax={100}><span style={{ width: `${level}%` }}/></div>
      </div>)}
    </div>
  </section>;
}
