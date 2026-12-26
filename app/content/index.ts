import { ar } from "./ar";
import { en } from "./en";
import { contact, featured, latest, layerTools, projects } from "./shared";
import type { ClientProject, Copy, Layer, Locale } from "./types";

export type * from "./types";

const copies: Record<Locale, Copy> = { en, ar };

/** Joins one language's words with the shared links, images and stacks. */
export function getContent(locale: Locale) {
  const copy = copies[locale];
  const { featured: f, latest: l } = copy;

  const layers: Layer[] = layerTools.map(({ id, tools }) => ({ id, tools, ...copy.layers[id] }));

  const clients: ClientProject[] = projects.map(({ id, shot, link, ...rest }) => {
    const { alt, linkLabel, ...words } = copy.projects[id];
    return { id, ...rest, ...words, link: { href: link.href, label: linkLabel ?? link.label }, shot: { ...shot, alt } };
  });

  return {
    ...copy,
    contact,
    layers,
    clients,
    featured: {
      ...featured,
      ...f,
      link: { label: f.linkLabel, href: featured.href },
      shot: { ...featured.shot, alt: f.alt },
    },
    latest: {
      ...latest,
      ...l,
      links: [
        { label: l.download, href: latest.downloadHref },
        { label: l.source, href: latest.sourceHref },
      ],
    },
  };
}

export type Content = ReturnType<typeof getContent>;
