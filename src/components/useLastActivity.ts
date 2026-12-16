'use client';
// When the person last touched the page (mouse, keys, touch, scroll). Auto-refresh and the live dashboard stop
// asking the server for fresh data once nobody has used the page for a while, so a forgotten tab costs nothing.
import { useEffect, useRef } from 'react';

const EVENTS = ['pointerdown', 'pointermove', 'keydown', 'wheel', 'touchstart', 'scroll'] as const;

export function useLastActivity() {
  const last = useRef(Date.now());
  useEffect(() => {
    const mark = () => { last.current = Date.now(); };
    EVENTS.forEach((e) => window.addEventListener(e, mark, { passive: true }));
    document.addEventListener('visibilitychange', mark);
    return () => {
      EVENTS.forEach((e) => window.removeEventListener(e, mark));
      document.removeEventListener('visibilitychange', mark);
    };
  }, []);
  return last;
}
