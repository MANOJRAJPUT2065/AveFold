import { useClipboard } from '../hooks/useClipboard';
import { downloadVCard } from '../utils/createVCard';
import { Icon } from './Icon';

export function ContactActions({ profile }) {
  const { copy, status, reset } = useClipboard();
  const hasEmail = Boolean(profile.email);
  const hasContact = Boolean(profile.name || profile.email);
  if (!hasContact) return null;

  return <div className="contact-section">
    <div className="contact-actions">
      {hasEmail && <a className="contact-button" href={`mailto:${profile.email}`}><Icon name="mail" size={17}/> Contact</a>}
      {hasEmail && <button className="copy-button" type="button" onClick={() => copy(profile.email)} aria-label="Copy email address" title="Copy email address"><Icon name="copy" size={17}/></button>}
      <button className="save-button" type="button" onClick={() => downloadVCard(profile)}><Icon name="download" size={17}/> Save contact</button>
    </div>
    {status === 'copied' && <div className="toast" role="status"><Icon name="check" size={17}/> Email copied</div>}
    {status === 'manual' && <div className="manual-copy" role="status">
      <label htmlFor="manual-email">Copy this email manually</label>
      <input id="manual-email" readOnly value={profile.email} onFocus={(event) => event.target.select()}/>
      <button type="button" onClick={reset}>Dismiss</button>
    </div>}
  </div>;
}
