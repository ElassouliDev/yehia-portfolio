import type { StaticImageData } from "next/image";

export type Locale = "en" | "ar";
export type LayerId = "interface" | "app" | "ai" | "data" | "infra";
export type ProjectId = "harwil" | "raya" | "tamhair" | "sawa" | "jamil" | "dealersgear" | "cordspec" | "bplan";

export type Layer = { id: LayerId; name: string; note: string; tools: string[] };
export type Link = { label: string; href: string };
export type Shot = { src: StaticImageData; alt: string };

/** Counted text by plural category. Arabic uses all of them, English only one and other. */
export type Plural = { other: string } & Partial<Record<Intl.LDMLPluralRule, string>>;

export type ClientProject = {
  id: ProjectId;
  name: string;
  kind: string;
  summary: string;
  stack: string[];
  layers: LayerId[];
  link: Link;
  shot: Shot;
};

/** Everything a translator writes. Links, images, tools and layers live in shared.ts. */
export type Copy = {
  locale: Locale;
  dir: "ltr" | "rtl";
  meta: { title: string; description: string; ogLocale: string; imageAlt: string };
  owner: { name: string; byline: string; headline: string; pitch: string; mailSubject: string };
  facts: { value: string; label: string }[];
  layers: Record<LayerId, { name: string; note: string; tools?: string[] }>;
  featured: { kind: string; summary: string; problem: string; built: string; linkLabel: string; alt: string };
  latest: { kind: string; summary: string; download: string; source: string; caption: string };
  projects: Record<ProjectId, { name: string; kind: string; summary: string; alt: string; linkLabel?: string }>;
  alsoBuilt: { lead: string; summary: string };
  ways: { title: string; body: string }[];
  toolbox: string[];
  companies: { name: string; role: string }[];
  ui: {
    skip: string;
    nav: { label: string; work: string; how: string; experience: string; contact: string };
    theme: string;
    otherLanguage: { label: string; lang: Locale; href: string };
    newTab: string;
    whatsapp: string;
    email: string;
    lineTitle: string;
    seeLayer: string;
    toolsOf: string;
    stackOf: string;
    filterLabel: string;
    allLayers: string;
    showAll: string;
    /** {n} is the number of projects, {layer} the selected layer. */
    countAll: Plural;
    countLayer: Plural;
    projects: Plural;
    emptyTitle: string;
    emptyBody: string;
    emptyLink: string;
    featuredBadge: string;
    latestBadge: string;
    problem: string;
    built: string;
    stack: string;
    work: { title: string; intro: string };
    how: { title: string; intro: string; toolbox: string };
    experience: { title: string; intro: string };
    contact: { title: string; body: string; whatsapp: string; email: string; github: string };
  };
};
