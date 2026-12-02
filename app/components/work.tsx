"use client";

import type { ReactNode } from "react";
import { layers, type LayerId } from "../data";
import { useLine } from "./line";

/** Shows or hides one project depending on the selected layer. The card inside stays a plain component. */
export function WorkItem({ layers: itemLayers, children }: { layers: LayerId[]; children: ReactNode }) {
  const {
    state: { active },
  } = useLine();
  const visible = active === null || itemLayers.includes(active);
  return (
    <div className="work-item" hidden={!visible}>
      {children}
    </div>
  );
}

/** Live summary of the filter, plus an empty state that points to contact. */
export function WorkStatus({ catalog }: { catalog: LayerId[][] }) {
  const {
    state: { active },
    actions: { select },
  } = useLine();
  const layer = layers.find((l) => l.id === active);
  const shown = active === null ? catalog.length : catalog.filter((c) => c.includes(active)).length;

  return (
    <>
      <p className="work-status" aria-live="polite">
        {layer ? (
          <>
            {shown} {shown === 1 ? "project" : "projects"} at the {layer.name} layer.{" "}
            <button type="button" className="textbtn" onClick={() => select(null)}>
              Show all
            </button>
          </>
        ) : (
          <>{shown} projects across the whole stack.</>
        )}
      </p>
      {layer && shown === 0 && (
        <div className="work-empty">
          <p>No public case study for this layer yet.</p>
          <p>
            {layer.note} are part of the work I take on. <a href="#contact">Ask me about it</a>
          </p>
        </div>
      )}
    </>
  );
}
