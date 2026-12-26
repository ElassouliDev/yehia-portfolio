import type { StaticImageData } from "next/image";

export type Locale = "en" | "ar";
export type LayerId = "interface" | "app" | "ai" | "data" | "infra";
export type ProjectId = "harwil" | "raya" | "tamhair" | "sawa" | "jamil" | "dealersgear" | "cordspec" | "bplan";

export type Layer = { id: LayerId; name: string; note: string; tools: string[] };
export type Link = { label: string; href: string };
/** Desktop and phone captures of the same site, on a mat in a colour from its brand. */
export type Shot = { desktop: StaticImageData; phone: StaticImageData; alt: string; tone: string };

export type ClientProject = {
  id: ProjectId;
  name: string;
  kind: string;
  summary: string;
  stack: string[];
  link: Link;
  shot: Shot;
};

/** Everything a translator writes. Links, images, tools and layers live in shared.ts. */
export type Copy = {
  locale: Locale;
  dir: "ltr" | "rtl";
  meta: { title: string; description: string; ogLocale: string; imageAlt: string };
  owner: { name: string; role: string; headline: string; pitch: string; mailSubject: string };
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
    nav: { label: string; work: string; skills: string; experience: string; contact: string };
    theme: string;
    otherLanguage: { label: string; lang: Locale; href: string };
    newTab: string;
    whatsapp: string;
    email: string;
    /** Names the hero list, where picking a project shows it. */
    stageLabel: string;
    visit: string;
    toolsOf: string;
    stackOf: string;
        latestBadge: string;
    problem: string;
    built: string;
    stack: string;
    work: { title: string; intro: string };
    skills: { title: string; intro: string };
    how: { title: string; intro: string; toolbox: string };
    experience: { title: string; intro: string };
    contact: { title: string; body: string; whatsapp: string; email: string; github: string; linkedin: string };
  };
};
