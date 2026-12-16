"use client";
import { useEffect } from 'react';
import { reveal } from '@/lib/reveal';
import { useKey as setSettingsKey } from '@/lib/settings';
import { SETTINGS_KEY } from '@/lib/site';

// The one client island for page motion: fail-safe reveal and the card spotlight (--x/--y).
export default function Effects() {
  useEffect(() => {
    setSettingsKey(SETTINGS_KEY);
    const stop = reveal();
    const onMove = (e) => {
      const card = e.target instanceof Element ? e.target.closest('.spotlight, .card') : null;
      if (!card) return;
      const r = card.getBoundingClientRect();
      card.style.setProperty('--x', `${e.clientX - r.left}px`);
      card.style.setProperty('--y', `${e.clientY - r.top}px`);
    };
    addEventListener('pointermove', onMove, { passive: true });
    return () => {
      stop();
      removeEventListener('pointermove', onMove);
    };
  }, []);
  return null;
}
