"use client";

import Image from "next/image";
import { useState, type CSSProperties } from "react";
import type { Link, Shot } from "../content";
import { ExternalLink } from "./links";

export type StageProject = { id: string; name: string; kind: string; link: Link; shot: Shot };
type StageProps = { projects: StageProject[]; label: string; visit: string; newTab: string };

/** The hero: a list of real projects next to the one being previewed, on that project's own colour. */
export function Stage({ projects, label, visit, newTab }: StageProps) {
  const [active, setActive] = useState(projects[0].id);
  // The other captures load only once someone reaches for the list.
  const [warm, setWarm] = useState(false);
  const current = projects.find((p) => p.id === active) ?? projects[0];
  const warmUp = () => setWarm(true);

  return (
    <div className="stage" style={{ "--tone": current.shot.tone } as CSSProperties}>
      <div className="stage-side">
        <div className="stage-list" role="group" aria-label={label} onPointerEnter={warmUp} onFocus={warmUp}>
          {projects.map((p) => (
            <button key={p.id} type="button" aria-pressed={p.id === active} onClick={() => setActive(p.id)}>
              <bdi>{p.name}</bdi>
            </button>
          ))}
        </div>
        <div className="stage-note" aria-live="polite">
          <p>{current.kind}</p>
          <ExternalLink href={current.link.href} newTab={newTab} className="stage-link">
            {visit}
          </ExternalLink>
        </div>
      </div>
      <div className="stage-view">
        {projects.map((p) => {
          const on = p.id === active;
          if (!on && !warm) return null;
          return (
            <div key={p.id} className="stage-shot" data-on={on} aria-hidden={!on}>
              <Image
                className="screen"
                src={p.shot.desktop}
                alt={on ? p.shot.alt : ""}
                sizes="(max-width: 900px) 90vw, 860px"
                loading="eager"
                fetchPriority={p.id === projects[0].id ? "high" : "auto"}
              />
              <Image className="phone" src={p.shot.phone} alt="" sizes="200px" loading="eager" />
            </div>
          );
        })}
      </div>
    </div>
  );
}
