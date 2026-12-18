function escapeText(value = '') {
  return String(value).replace(/\\/g, '\\\\').replace(/\r\n|\r|\n/g, '\\n').replace(/;/g, '\\;').replace(/,/g, '\\,');
}

function foldLine(line) {
  const encoder = new TextEncoder();
  let result = '';
  let length = 0;
  for (const character of line) {
    const size = encoder.encode(character).length;
    if (length + size > 75) {
      result += '\r\n ';
      length = 1;
    }
    result += character;
    length += size;
  }
  return result;
}

export function safeContactFilename(name) {
  let stem = String(name || '').normalize('NFKD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-zA-Z0-9_-]+/g, '-').replace(/^-+|-+$/g, '').slice(0, 80);
  if (!stem) stem = 'contact';
  if (/^(con|prn|aux|nul|com[1-9]|lpt[1-9])$/i.test(stem)) stem = `contact-${stem}`;
  return `${stem}.vcf`;
}

export function createVCard(profile) {
  const name = profile.name || profile.email;
  const lines = ['BEGIN:VCARD', 'VERSION:3.0', `FN:${escapeText(name)}`, `N:;${escapeText(name)};;;`];
  if (profile.role) lines.push(`TITLE:${escapeText(profile.role)}`);
  if (profile.email) lines.push(`EMAIL:${escapeText(profile.email)}`);
  if (profile.location) lines.push(`ADR:;;${escapeText(profile.location)};;;;`);
  if (profile.bio) lines.push(`NOTE:${escapeText(profile.bio)}`);
  for (const link of profile.links || []) {
    if (link.url) lines.push(`URL:${link.url.replace(/[\r\n]/g, '')}`);
  }
  lines.push('END:VCARD');
  return lines.map(foldLine).join('\r\n') + '\r\n';
}

export function downloadVCard(profile) {
  const blob = new Blob([createVCard(profile)], { type: 'text/vcard;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = safeContactFilename(profile.name || 'contact');
  document.body.appendChild(anchor);
  try {
    anchor.click();
  } finally {
    anchor.remove();
    // Allow the browser to start the download before releasing the URL.
    window.setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
}
