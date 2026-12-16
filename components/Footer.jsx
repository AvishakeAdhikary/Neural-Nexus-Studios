import { CurrentYear } from './CurrentYear';

export default function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="container flex flex-col items-center justify-between gap-3 text-xs text-muted-foreground sm:flex-row">
        <p>© <CurrentYear built={new Date().getFullYear()} /> Neural Nexus Studios. All rights reserved.</p>
        <p>Built with Next.js · Deployed on GitHub Pages</p>
      </div>
    </footer>
  );
}
