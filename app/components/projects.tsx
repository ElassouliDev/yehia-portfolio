import Image from "next/image";
import type { ReactNode } from "react";
import type { ClientProject, Content, LayerId, Shot } from "../content";

/** A small copy of the line: one stop per layer, filled where this project has work. */
export function Route({ content: { layers, locale }, layers: touched }: { content: Content; layers: LayerId[] }) {
  const names = layers.filter((l) => touched.includes(l.id)).map((l) => l.name);
  return (
    <p className="route">
      <span className="route-stops" aria-hidden="true">
        {layers.map((l) => (
          <i key={l.id} className={touched.includes(l.id) ? "on" : undefined} />
        ))}
      </span>
      <span className="route-text">{names.join(locale === "ar" ? "، " : ", ")}</span>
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

function Chips({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="chips" aria-label={label}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

/** The screenshot repeats the text link next to it, so it stays out of the tab order. */
function ShotLink({ href, shot, sizes, newTab }: { href: string; shot: Shot; sizes: string; newTab: string }) {
  return (
    <a className="shot" href={href} target="_blank" rel="noopener noreferrer" tabIndex={-1}>
      <Image src={shot.src} alt={shot.alt} sizes={sizes} />
      <span className="sr-only"> {newTab}</span>
    </a>
  );
}

export function FeaturedProject({ content }: { content: Content }) {
  const { featured, ui } = content;
  return (
    <article className="featured" aria-labelledby="featured-name">
      <div className="featured-head">
        <p className="badge">{ui.featuredBadge}</p>
        <h3 id="featured-name">{featured.name}</h3>
        <p className="featured-kind">{featured.kind}</p>
        <p className="featured-summary">{featured.summary}</p>
        <Route content={content} layers={featured.layers} />
        <ExternalLink newTab={ui.newTab} href={featured.link.href} className="btn btn-light">
          {featured.link.label}
        </ExternalLink>
      </div>
      <ShotLink href={featured.link.href} shot={featured.shot} newTab={ui.newTab} sizes="(max-width: 1024px) 90vw, 660px" />
      <dl className="case">
        <div>
          <dt>{ui.problem}</dt>
          <dd>{featured.problem}</dd>
        </div>
        <div>
          <dt>{ui.built}</dt>
          <dd>{featured.built}</dd>
        </div>
        <div>
          <dt>{ui.stack}</dt>
          <dd>
            <Chips items={featured.stack} label={ui.stackOf.replace("{name}", featured.name)} />
          </dd>
        </div>
      </dl>
    </article>
  );
}

export function LatestProject({ content }: { content: Content }) {
  const { latest, ui } = content;
  return (
    <article className="latest" aria-labelledby="latest-name">
      <div className="latest-copy">
        <p className="badge badge-quiet">{ui.latestBadge}</p>
        <h3 id="latest-name">{latest.name}</h3>
        <p className="kind">{latest.kind}</p>
        <p className="latest-summary">{latest.summary}</p>
        <Chips items={latest.stack} label={ui.stackOf.replace("{name}", latest.name)} />
        <Route content={content} layers={latest.layers} />
        <div className="latest-actions">
          {latest.links.map((l, i) => (
            <ExternalLink key={l.href} newTab={ui.newTab} href={l.href} className={i === 0 ? "btn btn-ink" : "link"}>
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
        <figcaption>{latest.caption}</figcaption>
      </figure>
    </article>
  );
}

type ClientProps = { content: Content; project: ClientProject };

function ClientCopy({ content, project }: ClientProps) {
  const { ui } = content;
  return (
    <div className="client-copy">
      <h3>
        <bdi>{project.name}</bdi>
      </h3>
      <p className="kind">{project.kind}</p>
      <p className="client-summary">{project.summary}</p>
      <Chips items={project.stack} label={ui.stackOf.replace("{name}", project.name)} />
      <Route content={content} layers={project.layers} />
      <ExternalLink newTab={ui.newTab} href={project.link.href}>{project.link.label}</ExternalLink>
    </div>
  );
}

/** Full-width variant for the lead client project. */
export function LeadClientProject({ content, project }: ClientProps) {
  const { ui } = content;
  return (
    <article className="client client-lead">
      <ShotLink href={project.link.href} shot={project.shot} newTab={ui.newTab} sizes="(max-width: 1024px) 90vw, 760px" />
      <ClientCopy content={content} project={project} />
    </article>
  );
}

export function ClientProjectCard({ content, project }: ClientProps) {
  const { ui } = content;
  return (
    <article className="client">
      <ShotLink href={project.link.href} shot={project.shot} newTab={ui.newTab} sizes="(max-width: 760px) 90vw, 600px" />
      <ClientCopy content={content} project={project} />
    </article>
  );
}

export function AlsoBuilt({ content: { alsoBuilt } }: { content: Content }) {
  return (
    <p className="also">
      <strong>{alsoBuilt.lead}</strong> {alsoBuilt.summary}
    </p>
  );
}
