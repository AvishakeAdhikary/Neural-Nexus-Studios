import { Bot, Send } from 'lucide-react';

const messages = [
  { role: 'user', text: 'The model hallucinates on edge cases. Where do I start?' },
  { role: 'assistant', text: 'Start with evals: define failure modes, seed adversarial sets, measure.' },
  { role: 'user', text: 'Training from scratch or fine‑tune?' },
  { role: 'assistant', text: 'Prototype both: small baseline from scratch; targeted LoRA to compare.' }
];

// Each bubble reveals as it scrolls in (data-reveal, staggered by --i); visible without JS.
export default function ChatBubbles() {
  return (
    <div className="mx-auto mt-10 max-w-2xl space-y-3">
      {messages.map((m, i) => (
        <div
          key={i}
          data-reveal
          style={{ '--i': i * 2 }}
          className={m.role === 'assistant' ? 'flex items-start gap-3' : 'flex items-start justify-end gap-3'}
        >
          {m.role === 'assistant' && (
            <div className="mt-1 rounded-full border border-border bg-card p-2 text-signal">
              <Bot size={16} aria-hidden />
            </div>
          )}
          <div
            className={
              'card max-w-[80%] text-sm ' +
              (m.role === 'assistant' ? 'rounded-tl-sm border-signal/25' : 'rounded-tr-sm')
            }
          >
            {m.text}
          </div>
          {m.role === 'user' && (
            <div className="mt-1 rounded-full border border-border bg-card p-2 text-muted-foreground">
              <Send size={16} aria-hidden />
            </div>
          )}
        </div>
      ))}
    </div>
  );
}
