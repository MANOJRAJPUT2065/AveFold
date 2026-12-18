import { useCallback, useEffect, useRef, useState } from 'react';

function copyWithSelection(text) {
  const active = document.activeElement;
  const selection = document.getSelection();
  const ranges = [];
  if (selection) {
    for (let i = 0; i < selection.rangeCount; i++) ranges.push(selection.getRangeAt(i).cloneRange());
  }
  const field = document.createElement('textarea');
  field.value = text;
  field.setAttribute('readonly', '');
  field.style.position = 'fixed';
  field.style.opacity = '0';
  field.style.pointerEvents = 'none';
  document.body.appendChild(field);
  try {
    field.select();
    return Boolean(document.execCommand?.('copy'));
  } finally {
    field.remove();
    active?.focus?.({ preventScroll: true });
    if (selection && ranges.length) {
      selection.removeAllRanges();
      ranges.forEach((range) => selection.addRange(range));
    }
  }
}

export function useClipboard() {
  const [status, setStatus] = useState('idle');
  const mounted = useRef(false);
  const pending = useRef(false);

  useEffect(() => {
    mounted.current = true;
    return () => { mounted.current = false; };
  }, []);

  useEffect(() => {
    if (status !== 'copied') return;
    const timer = window.setTimeout(() => setStatus('idle'), 3000);
    return () => window.clearTimeout(timer);
  }, [status]);

  const copy = useCallback(async (text) => {
    if (!text || pending.current) return;
    pending.current = true;
    try {
      let copied = false;
      try {
        if (navigator.clipboard?.writeText) {
          await navigator.clipboard.writeText(text);
          copied = true;
        }
      } catch {
        // Try the selection-based fallback below.
      }
      if (!mounted.current) return;
      if (!copied) {
        try { copied = copyWithSelection(text); } catch { copied = false; }
      }
      setStatus(copied ? 'copied' : 'manual');
    } finally {
      pending.current = false;
    }
  }, []);

  const reset = useCallback(() => setStatus('idle'), []);
  return { copy, status, reset };
}
