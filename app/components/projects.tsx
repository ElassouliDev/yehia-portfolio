import Image from "next/image";
import type { CSSProperties, ReactNode } from "react";
import type { ClientProject, Content, Shot } from "../content";
import { ExternalLink } from "./links";

export function Chips({ items, label }: { items: string[]; label: string }) {
  return (
    <ul className="chips" aria-label={label}>
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

/** The captures repeat the text link below them, so they stay out of the tab order. */
function Mat({ href, shot, newTab, className, children }: { href: string; shot: Shot; newTab: string; className: string; children: ReactNode }) {
  return (
    <a
      className={`mat ${className}`}
      style={{ "--tone": shot.tone } as CSSProperties}
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      tabIndex={-1}
    >
      {children}
      <span className="sr-only"> {newTab}</span>
    </a>
  );
}

export function FeaturedProject({ content }: { content: Content }) {
  const { featured, ui } = content;
  const { shot, link } = featured;
  return (
    <article className="featured" aria-labelledby="featured-name">
      <Mat href={link.href} shot={shot} newTab={ui.newTab} className="mat-duo">
        <Image className="screen" src={shot.desktop} alt={shot.alt} sizes="(max-width: 900px) 90vw, 960px" />
        <Image className="phone" src={shot.phone} alt="" sizes="220px" />
      </Mat>
      <div className="featured-copy">
        <div>
          <h3 id="featured-name">{featured.name}</h3>
          <p className="kind">{featured.kind}</p>
          <p className="featured-summary">{featured.summary}</p>
          <ExternalLink newTab={ui.newTab} href={link.href}>
            {link.label}
          </ExternalLink>
        </div>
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
      </div>
    </article>
  );
}

type ClientProps = { content: Content; project: ClientProject };

function ClientCopy({ content: { ui }, project }: ClientProps) {
  return (
    <div className="client-copy">
      <h3>
        <bdi>{project.name}</bdi>
      </h3>
      <p className="kind">{project.kind}</p>
      <p className="client-summary">{project.summary}</p>
      <Chips items={project.stack} label={ui.stackOf.replace("{name}", project.name)} />
      <ExternalLink newTab={ui.newTab} href={project.link.href}>
        {project.link.label}
      </ExternalLink>
    </div>
  );
}

/** Wide card: the desktop capture. */
export function WideProject({ content, project }: ClientProps) {
  const { shot, link } = project;
  return (
    <article className="client client-wide">
      <Mat href={link.href} shot={shot} newTab={content.ui.newTab} className="mat-screen">
        <Image className="screen" src={shot.desktop} alt={shot.alt} sizes="(max-width: 900px) 90vw, 720px" />
      </Mat>
      <ClientCopy content={content} project={project} />
    </article>
  );
}

/** Narrow card: the phone capture. */
export function NarrowProject({ content, project }: ClientProps) {
  const { shot, link } = project;
  return (
    <article className="client client-narrow">
      <Mat href={link.href} shot={shot} newTab={content.ui.newTab} className="mat-phone">
        <Image className="phone" src={shot.phone} alt={shot.alt} sizes="280px" />
      </Mat>
      <ClientCopy content={content} project={project} />
    </article>
  );
}

export function LatestProject({ content }: { content: Content }) {
  const { latest, ui } = content;
  return (
    <article className="latest" aria-labelledby="latest-name">
      <div className="latest-copy">
        <p className="badge">{ui.latestBadge}</p>
        <h3 id="latest-name">{latest.name}</h3>
        <p className="kind">{latest.kind}</p>
        <p className="latest-summary">{latest.summary}</p>
        <Chips items={latest.stack} label={ui.stackOf.replace("{name}", latest.name)} />
        <div className="latest-actions">
          {latest.links.map((l, i) => (
            <ExternalLink key={l.href} newTab={ui.newTab} href={l.href} className={i === 0 ? "btn btn-main" : "link"}>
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

export function AlsoBuilt({ content: { alsoBuilt } }: { content: Content }) {
  return (
    <p className="also">
      <strong>{alsoBuilt.lead}</strong> {alsoBuilt.summary}
    </p>
  );
}
