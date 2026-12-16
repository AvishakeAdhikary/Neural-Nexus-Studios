import Link from 'next/link';
import NnsMark from './NnsMark';

export default function NavBar() {
  const items = [
    { href: '/', label: 'Home' },
    { href: '/about', label: 'About' },
    { href: '/projects', label: 'Projects' },
    { href: '/focus', label: 'Focus' },
    { href: '/contact', label: 'Contact' },
  ];

  return (
    <header className="sticky top-0 z-40 border-b border-border bg-background/70 backdrop-blur-md">
      <nav className="container flex h-14 items-center justify-between">
        <Link href="/" aria-label="Neural Nexus Studios, home" className="group inline-flex shrink-0 items-center gap-2 font-mono text-sm font-semibold">
          <NnsMark className="h-7 w-7 text-foreground" />
          <span className="hidden text-foreground transition-colors group-hover:text-signal sm:inline">Neural Nexus Studios</span>
        </Link>
        {/* Narrow phones: the links scroll inside the bar instead of widening the page. */}
        <div className="-mr-1 flex min-w-0 items-center gap-4 overflow-x-auto pr-1 text-sm sm:gap-6">
          {items.map((it) => (
            <Link key={it.href} href={it.href} className="shrink-0 font-mono text-muted-foreground transition-colors hover:text-signal-pale">
              {it.label}
            </Link>
          ))}
        </div>
      </nav>
    </header>
  );
}
