import automotiveaiShot from "../images/automotiveai.webp";
import automotiveaiPhone from "../images/automotiveai-phone.webp";
import bplanShot from "../images/bplan.webp";
import bplanPhone from "../images/bplan-phone.webp";
import cordspecShot from "../images/cordspec.webp";
import cordspecPhone from "../images/cordspec-phone.webp";
import dealersgearShot from "../images/dealersgear.webp";
import dealersgearPhone from "../images/dealersgear-phone.webp";
import harwilShot from "../images/harwil.webp";
import harwilPhone from "../images/harwil-phone.webp";
import jamilShot from "../images/jamil.webp";
import jamilPhone from "../images/jamil-phone.webp";
import rayaShot from "../images/raya.webp";
import rayaPhone from "../images/raya-phone.webp";
import sawaShot from "../images/sawa.webp";
import sawaPhone from "../images/sawa-phone.webp";
import tamhairShot from "../images/tamhair.webp";
import tamhairPhone from "../images/tamhair-phone.webp";
import type { ClientProject, LayerId, Link, ProjectId, Shot } from "./types";

// Facts that read the same in every language.

export const contact = {
  email: "elassoulidev@gmail.com",
  github: { label: "github.com/ElassouliDev", href: "https://github.com/ElassouliDev" },
  linkedin: { label: "Yehia Al-Asouli", href: "https://www.linkedin.com/in/yehia-elassouli-a47177159/" },
  whatsapp: { label: "+972 59-504-2668", href: "https://wa.me/972595042668" },
};

// From what people see to what keeps it running.
export const layerTools: { id: LayerId; tools: string[] }[] = [
  { id: "interface", tools: ["Vue.js", "React", "Next.js", "TypeScript"] },
  { id: "app", tools: ["Laravel", "PHP", "REST"] },
  { id: "data", tools: ["MySQL", "PostgreSQL", "Supabase", "Firebase", "Pusher"] },
  { id: "infra", tools: ["Linux", "DigitalOcean", "Hostinger", "GoDaddy", "SiteGround", "Self-hosted mail"] },
  { id: "ai", tools: ["Python", "FastAPI", "LLM APIs"] },
];

export const featured = {
  name: "AutomotiveAI",
  stack: ["Next.js", "Laravel", "Python", "FastAPI", "LLM APIs"],
  href: "https://automotiveai.com",
  shot: { desktop: automotiveaiShot, phone: automotiveaiPhone, tone: "#9c4a35" },
};

export const latest = {
  name: "InboxHub",
  services: ["WhatsApp", "Telegram", "Teams", "Slack", "Messenger", "Instagram", "LinkedIn", "Discord", "Gmail", "Outlook", "Upwork", "Mostaql"],
  stack: ["Electron", "JavaScript"],
  downloadHref: "https://github.com/ElassouliDev/InboxHub/releases/latest",
  sourceHref: "https://github.com/ElassouliDev/InboxHub",
};

// Captures of the live sites: 1280x800 desktop and 560x1212 phone, stored in app/images.
// The grid alternates wide (desktop) and narrow (phone) cards in the order wide, narrow, narrow, wide.
// Every tone keeps white text above 4.5:1.
export const projects: {
  id: ProjectId;
  stack: ClientProject["stack"];
  link: Link;
  shot: Omit<Shot, "alt">;
}[] = [
  {
    id: "harwil",
    stack: ["Laravel 11", "Blade", "Tailwind CSS", "MySQL"],
    link: { label: "harwilandco.com", href: "https://harwilandco.com" },
    shot: { desktop: harwilShot, phone: harwilPhone, tone: "#2c4a5e" },
  },
  {
    id: "raya",
    stack: ["Laravel 13", "PHP", "Arabic RTL"],
    link: { label: "View the website", href: "https://raya-website-six.vercel.app" },
    shot: { desktop: rayaShot, phone: rayaPhone, tone: "#1b4a8f" },
  },
  {
    id: "tamhair",
    stack: ["Laravel 13", "Filament 5", "MySQL"],
    link: { label: "tamhair.com", href: "https://tamhair.com" },
    shot: { desktop: tamhairShot, phone: tamhairPhone, tone: "#8a4b1c" },
  },
  {
    id: "sawa",
    stack: ["Laravel 12", "Livewire", "REST", "MySQL"],
    link: { label: "sawamobile.com", href: "https://sawamobile.com" },
    shot: { desktop: sawaShot, phone: sawaPhone, tone: "#2e5c14" },
  },
  {
    id: "jamil",
    stack: ["Laravel 11", "Tailwind CSS", "MySQL"],
    link: { label: "jamilashkar.com", href: "https://jamilashkar.com" },
    shot: { desktop: jamilShot, phone: jamilPhone, tone: "#3a31a8" },
  },
  {
    id: "dealersgear",
    stack: ["Laravel 11", "Alpine.js", "Blade"],
    link: { label: "dealersgear.com", href: "https://dealersgear.com" },
    shot: { desktop: dealersgearShot, phone: dealersgearPhone, tone: "#14614f" },
  },
  {
    id: "cordspec",
    stack: ["Laravel 13", "Filament 5", "MySQL"],
    link: { label: "cordspec.org", href: "https://cordspec.org" },
    shot: { desktop: cordspecShot, phone: cordspecPhone, tone: "#28466f" },
  },
  {
    id: "bplan",
    stack: ["Laravel 12", "Blade", "MySQL"],
    link: { label: "bplancreatives.com", href: "https://www.bplancreatives.com" },
    shot: { desktop: bplanShot, phone: bplanPhone, tone: "#6d4a08" },
  },
];
