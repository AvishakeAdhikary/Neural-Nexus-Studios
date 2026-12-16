'use client';

import { useState } from 'react';
import { mailtoHref } from '@/lib/mailto.mjs';

const field =
  'w-full rounded-md border border-border bg-card p-2 text-sm text-foreground outline-none transition-colors focus:border-signal';

/**
 * The message is written into the visitor's own email app through a mailto: link, so nothing
 * passes through a third party and the studio needs no server. The link works without
 * JavaScript too (it then opens an empty message to the studio address).
 */
export default function ContactForm({ email }) {
  const [form, setForm] = useState({ name: '', subject: '', message: '' });
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));
  return (
    <div className="mt-8 max-w-xl space-y-4">
      <div>
        <label htmlFor="c-name" className="mb-1 block text-xs text-muted-foreground">Your name</label>
        <input id="c-name" autoComplete="name" value={form.name} onChange={set('name')} className={field} />
      </div>
      <div>
        <label htmlFor="c-subject" className="mb-1 block text-xs text-muted-foreground">Subject</label>
        <input id="c-subject" value={form.subject} onChange={set('subject')} className={field} />
      </div>
      <div>
        <label htmlFor="c-message" className="mb-1 block text-xs text-muted-foreground">Message</label>
        <textarea id="c-message" rows={5} value={form.message} onChange={set('message')} className={`${field} resize-y`} />
      </div>
      <a className="btn no-underline" href={mailtoHref(email, form)}>Open in my email app</a>
    </div>
  );
}
