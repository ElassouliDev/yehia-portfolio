"use client";

import { createContext, use, useState, type ReactNode } from "react";
import type { Copy, Layer, LayerId } from "../content";
import { count } from "../content/count";

// The provider is the only place that knows how the selected layer is stored.
// LineMap, LineFilter and WorkList read and change it through useLine().

type LineContextValue = {
  state: { active: LayerId | null };
  actions: { select: (id: LayerId | null) => void };
};

const LineContext = createContext<LineContextValue | null>(null);

export function LineProvider({ children }: { children: ReactNode }) {
  const [active, setActive] = useState<LayerId | null>(null);
  return (
    <LineContext value={{ state: { active }, actions: { select: setActive } }}>{children}</LineContext>
  );
}

export function useLine() {
  const ctx = use(LineContext);
  if (!ctx) throw new Error("useLine must be used inside <LineProvider>");
  return ctx;
}

/** Hero variant: every station with its tools. Choosing one jumps to the matching work. */
export function LineMap({ layers, ui }: { layers: Layer[]; ui: Copy["ui"] }) {
  const {
    actions: { select },
  } = useLine();

  function go(id: LayerId) {
    select(id);
    document.getElementById("work")?.scrollIntoView({ block: "start" });
  }

  return (
    <div className="linemap">
      <p className="linemap-title" id="linemap-title">
        {ui.lineTitle}
      </p>
      <ol className="stations" aria-labelledby="linemap-title">
        {layers.map((layer) => (
          <li key={layer.id} className="station">
            <button type="button" className="station-btn" onClick={() => go(layer.id)}>
              <span className="station-name">{layer.name}</span>
              <span className="station-note">{layer.note}</span>
              <span className="station-go">{ui.seeLayer}</span>
            </button>
            <ul className="chips" aria-label={ui.toolsOf.replace("{name}", layer.name)}>
              {layer.tools.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </li>
        ))}
      </ol>
    </div>
  );
}

/** Work variant: compact stations that filter the project list in place. */
type LineFilterProps = Pick<Copy, "locale" | "ui"> & { layers: Layer[]; counts: Record<LayerId, number> };

export function LineFilter({ locale, ui, layers, counts }: LineFilterProps) {
  const {
    state: { active },
    actions: { select },
  } = useLine();

  return (
    <div className="linefilter" role="group" aria-label={ui.filterLabel}>
      <button type="button" className="lf-btn" aria-pressed={active === null} onClick={() => select(null)}>
        <span>{ui.allLayers}</span>
      </button>
      {layers.map((layer) => (
        <button
          key={layer.id}
          type="button"
          className="lf-btn"
          aria-pressed={active === layer.id}
          onClick={() => select(layer.id)}
        >
          <span>{layer.name}</span>
          <span className="lf-count" aria-label={count(locale, ui.projects, counts[layer.id])}>
            {counts[layer.id]}
          </span>
        </button>
      ))}
    </div>
  );
}
