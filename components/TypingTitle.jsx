// The title is server-rendered whole (screen readers and crawlers read one heading); its letters
// rise in with a CSS stagger once html.js is set, and the caret blinks with the design's timing.
// Letters are grouped per word so a narrow screen breaks the line only between words.
export default function TypingTitle({ text, className }) {
  let i = 0;
  const words = text.split(' ').map((word) => Array.from(word).map((ch) => ({ ch, i: i++ })));
  return (
    <h1 className={className} aria-label={text}>
      <span className="type-in" aria-hidden>
        {words.map((letters, w) => (
          <span key={w}>
            {w > 0 && ' '}
            <span className="word">
              {letters.map(({ ch, i }) => (
                <span key={i} style={{ '--i': i }}>{ch}</span>
              ))}
            </span>
          </span>
        ))}
      </span>
      <span className="caret" aria-hidden />
    </h1>
  );
}
