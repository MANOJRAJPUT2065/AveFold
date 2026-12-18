import { Icon } from './Icon';

export function LinksCard({ links }) {
  return <section id="links" className="card links-card" aria-labelledby="links-heading">
    <div className="card-heading"><span className="section-icon peach"><Icon name="link"/></span><div><h2 id="links-heading">Links</h2><p>Find me across the web</p></div></div>
    <div className="link-list">{links.map(({ id, label, url }) => <a key={id} href={url} target="_blank" rel="noreferrer" className="external-link"><span>{label}<span className="sr-only"> (opens in a new tab)</span></span><Icon name="arrow" size={17}/></a>)}</div>
  </section>;
}
