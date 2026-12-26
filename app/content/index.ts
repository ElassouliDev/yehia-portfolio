import { ar } from "./ar";
import { en } from "./en";
import { alsoBuiltLayers, contact, featured, latest, layerTools, projects } from "./shared";
import type { ClientProject, Copy, Layer, LayerId, Locale } from "./types";

export type * from "./types";

const copies: Record<Locale, Copy> = { en, ar };

/** Joins one language's words with the shared links, images and stacks. */
export function getContent(locale: Locale) {
  const copy = copies[locale];
  const { featured: f, latest: l } = copy;

  const layers: Layer[] = layerTools.map(({ id, tools }) => ({ id, tools, ...copy.layers[id] }));

  const clients: ClientProject[] = projects.map(({ id, src, link, ...rest }) => {
    const { alt, linkLabel, ...words } = copy.projects[id];
    return { id, ...rest, ...words, link: { href: link.href, label: linkLabel ?? link.label }, shot: { src, alt } };
  });

  const catalog: LayerId[][] = [featured.layers, latest.layers, ...clients.map((c) => c.layers), alsoBuiltLayers];

  return {
    ...copy,
    contact,
    layers,
    clients,
    catalog,
    featured: {
      ...featured,
      ...f,
      link: { label: f.linkLabel, href: featured.href },
      shot: { src: featured.src, alt: f.alt },
    },
    latest: {
      ...latest,
      ...l,
      links: [
        { label: l.download, href: latest.downloadHref },
        { label: l.source, href: latest.sourceHref },
      ],
    },
    alsoBuilt: { ...copy.alsoBuilt, layers: alsoBuiltLayers },
  };
}

export type Content = ReturnType<typeof getContent>;
