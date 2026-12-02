import type { ReactNode } from "react";
import { featured, latest, layers, type ClientProject, type LayerId } from "../data";

/** A small copy of the line: one stop per layer, filled where this project has work. */
export function Route({ layers: touched }: { layers: LayerId[] }) {
  const names = layers.filter((l) => touched.includes(l.id)).map((l) => l.name);
  return (
    <p className="route">
      <span className="route-stops" aria-hidden="true">
        {layers.map((l) => (
          <i key={l.id} className={touched.includes(l.id) ? "on" : undefined} />
        ))}
      </span>
      <span className="route-text">{names.join(", ")}</span>
    </p>
  );
}

export function ExternalIcon() {
  return (
    <svg className="ext" viewBox="0 0 16 16" aria-hidden="true">
      <path d="M5 11 11 5M6.5 5H11v4.5" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" />
    </svg>
  );
}

export function ExternalLink({ href, children, className = "link" }: { href: string; children: ReactNode; className?: string }) {
  return (
    <a className={className} href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ExternalIcon />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}

function Chips({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="chips" aria-label={label}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export function FeaturedProject() {
  return (
    <article className="featured" aria-labelledby="featured-name">
      <div className="featured-head">
        <p className="badge">Featured project</p>
        <h3 id="featured-name">{featured.name}</h3>
        <p className="featured-kind">{featured.kind}</p>
        <p className="featured-summary">{featured.summary}</p>
        <Route layers={featured.layers} />
        <ExternalLink href={featured.link.href} className="btn btn-light">
          {featured.link.label}
        </ExternalLink>
      </div>
      <dl className="case">
        <div>
          <dt>The problem</dt>
          <dd>{featured.problem}</dd>
        </div>
        <div>
          <dt>What I built</dt>
          <dd>{featured.built}</dd>
        </div>
        <div>
          <dt>Stack</dt>
          <dd>
            <Chips items={featured.stack} label="AutomotiveAI stack" />
          </dd>
        </div>
        {featured.outcome && (
          <div>
            <dt>Outcome</dt>
            <dd>{featured.outcome}</dd>
          </div>
        )}
      </dl>
    </article>
  );
}

export function LatestProject() {
  return (
    <article className="latest" aria-labelledby="latest-name">
      <div className="latest-copy">
        <p className="badge badge-quiet">Latest release</p>
        <h3 id="latest-name">{latest.name}</h3>
        <p className="kind">
          {latest.kind}, formerly {latest.formerly}
        </p>
        <p className="latest-summary">{latest.summary}</p>
        <Chips items={latest.stack} label="InboxHub stack" />
        <Route layers={latest.layers} />
        <div className="latest-actions">
          {latest.links.map((l, i) => (
            <ExternalLink key={l.href} href={l.href} className={i === 0 ? "btn btn-ink" : "link"}>
              {l.label}
            </ExternalLink>
          ))}
        </div>
      </div>
      <figure className="window">
        <div className="window-bar" aria-hidden="true">
          <i />
          <i />
          <i />
        </div>
        <ul className="window-list">
          {latest.services.map((s, i) => (
            <li key={s} className={i === 0 ? "is-open" : undefined}>
              {s}
            </li>
          ))}
        </ul>
        <figcaption>Some of the accounts InboxHub runs side by side</figcaption>
      </figure>
    </article>
  );
}

export function ClientProjectRow({ project }: { project: ClientProject }) {
  return (
    <article className="client">
      <div>
        <h3>{project.name}</h3>
        <p className="kind">{project.kind}</p>
        <Route layers={project.layers} />
      </div>
      <p className="client-summary">{project.summary}</p>
      <div className="client-link">
        {project.link ? (
          <ExternalLink href={project.link.href}>{project.link.label}</ExternalLink>
        ) : (
          <span className="muted">Client project</span>
        )}
      </div>
    </article>
  );
}
