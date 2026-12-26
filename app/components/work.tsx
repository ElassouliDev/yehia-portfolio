"use client";

import type { ReactNode } from "react";
import type { Copy, Layer, LayerId } from "../content";
import { count } from "../content/count";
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
type WorkStatusProps = Pick<Copy, "locale" | "ui"> & { layers: Layer[]; catalog: LayerId[][] };

export function WorkStatus({ locale, ui, layers, catalog }: WorkStatusProps) {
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
            {count(locale, ui.countLayer, shown).replace("{layer}", layer.name)}{" "}
            <button type="button" className="textbtn" onClick={() => select(null)}>
              {ui.showAll}
            </button>
          </>
        ) : (
          count(locale, ui.countAll, shown)
        )}
      </p>
      {layer && shown === 0 && (
        <div className="work-empty">
          <p>{ui.emptyTitle}</p>
          <p>
            {ui.emptyBody.replace("{note}", layer.note)} <a href="#contact">{ui.emptyLink}</a>
          </p>
        </div>
      )}
    </>
  );
}
