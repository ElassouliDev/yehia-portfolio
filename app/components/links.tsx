import type { ReactNode } from "react";

export function ExternalIcon() {
  return (
    <svg className="ext" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M4.5 11.5 11.5 4.5M6 4.5h5.5V10" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" />
    </svg>
  );
}

type ExternalLinkProps = { href: string; newTab: string; children: ReactNode; className?: string };

export function ExternalLink({ href, newTab, children, className = "link" }: ExternalLinkProps) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ExternalIcon />
      <span className="sr-only"> {newTab}</span>
    </a>
  );
}
