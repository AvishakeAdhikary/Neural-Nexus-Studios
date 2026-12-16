export function MicrosoftStoreButton({ href }) {
  return (
    <a href={href} target="_blank" rel="noreferrer noopener" className="btn no-underline">
      <span aria-hidden="true" className="mr-1 inline-block h-3 w-3 bg-[color:var(--signal)]"></span>
      Get it from Microsoft Store
    </a>
  );
}

export function GithubReleasesButton({ href, label = 'Downloads (GitHub Releases)' }) {
  return (
    <a href={href} target="_blank" rel="noreferrer noopener" className="btn no-underline">
      {label}
    </a>
  );
}

export function LinkButton({ href, children }) {
  return (
    <a href={href} target="_blank" rel="noreferrer noopener" className="btn no-underline">
      {children}
    </a>
  );
}
