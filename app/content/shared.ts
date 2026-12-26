import automotiveaiShot from "../images/automotiveai.webp";
import bplanShot from "../images/bplan.webp";
import cordspecShot from "../images/cordspec.webp";
import dealersgearShot from "../images/dealersgear.webp";
import harwilShot from "../images/harwil.webp";
import jamilShot from "../images/jamil.webp";
import rayaShot from "../images/raya.webp";
import sawaShot from "../images/sawa.webp";
import tamhairShot from "../images/tamhair.webp";
import type { ClientProject, LayerId, Link, ProjectId } from "./types";

// Facts that read the same in every language.

export const contact = {
  email: "elassoulidev@gmail.com",
  github: { label: "github.com/ElassouliDev", href: "https://github.com/ElassouliDev" },
  whatsapp: { label: "+972 59-504-2668", href: "https://wa.me/972595042668" },
};

// The line, top to bottom: from what people see to what keeps it running.
export const layerTools: { id: LayerId; tools: string[] }[] = [
  { id: "interface", tools: ["Vue.js", "React", "Next.js", "TypeScript"] },
  { id: "app", tools: ["Laravel", "PHP", "REST"] },
  { id: "ai", tools: ["Python", "FastAPI", "LLM APIs"] },
  { id: "data", tools: ["MySQL", "PostgreSQL", "Supabase", "Firebase", "Pusher"] },
  { id: "infra", tools: ["Linux", "DigitalOcean", "Hostinger", "GoDaddy", "SiteGround", "Self-hosted mail"] },
];

export const featured = {
  name: "AutomotiveAI",
  stack: ["Next.js", "Laravel", "Python", "FastAPI", "LLM APIs"],
  layers: ["interface", "app", "ai"] as LayerId[],
  href: "https://automotiveai.com",
  src: automotiveaiShot,
};

export const latest = {
  name: "InboxHub",
  services: ["WhatsApp", "Telegram", "Teams", "Slack", "Messenger", "Instagram", "LinkedIn", "Discord", "Gmail", "Outlook", "Upwork", "Mostaql"],
  stack: ["Electron", "JavaScript"],
  layers: ["interface"] as LayerId[],
  downloadHref: "https://github.com/ElassouliDev/InboxHub/releases/latest",
  sourceHref: "https://github.com/ElassouliDev/InboxHub",
};

export const alsoBuiltLayers: LayerId[] = ["interface"];

// Screenshots are 1280x800 captures of the live sites, stored in app/images.
// Newest and strongest first. The first project gets the full-width treatment.
export const projects: {
  id: ProjectId;
  stack: ClientProject["stack"];
  layers: LayerId[];
  link: Link;
  src: ClientProject["shot"]["src"];
}[] = [
  {
    id: "harwil",
    stack: ["Laravel 11", "Blade", "Tailwind CSS", "MySQL"],
    layers: ["interface", "app", "data"],
    link: { label: "harwilandco.com", href: "https://harwilandco.com" },
    src: harwilShot,
  },
  {
    id: "raya",
    stack: ["Laravel 13", "PHP", "Arabic RTL"],
    layers: ["interface", "app", "data"],
    link: { label: "View the website", href: "https://raya-website-six.vercel.app" },
    src: rayaShot,
  },
  {
    id: "tamhair",
    stack: ["Laravel 13", "Filament 5", "MySQL"],
    layers: ["interface", "app", "data"],
    link: { label: "tamhair.com", href: "https://tamhair.com" },
    src: tamhairShot,
  },
  {
    id: "sawa",
    stack: ["Laravel 12", "Livewire", "REST", "MySQL"],
    layers: ["interface", "app", "data"],
    link: { label: "sawamobile.com", href: "https://sawamobile.com" },
    src: sawaShot,
  },
  {
    id: "jamil",
    stack: ["Laravel 11", "Tailwind CSS", "MySQL"],
    layers: ["interface", "app", "data"],
    link: { label: "jamilashkar.com", href: "https://jamilashkar.com" },
    src: jamilShot,
  },
  {
    id: "dealersgear",
    stack: ["Laravel 11", "Alpine.js", "Blade"],
    layers: ["interface", "app"],
    link: { label: "dealersgear.com", href: "https://dealersgear.com" },
    src: dealersgearShot,
  },
  {
    id: "cordspec",
    stack: ["Laravel 13", "Filament 5", "MySQL"],
    layers: ["interface", "app", "data"],
    link: { label: "cordspec.org", href: "https://cordspec.org" },
    src: cordspecShot,
  },
  {
    id: "bplan",
    stack: ["Laravel 12", "Blade", "MySQL"],
    layers: ["interface", "app", "data"],
    link: { label: "bplancreatives.com", href: "https://www.bplancreatives.com" },
    src: bplanShot,
  },
];
