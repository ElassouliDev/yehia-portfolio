// All site content lives here. Facts come from the old portfolio, the InboxHub
// README, or the owner's instructions. Unknown facts are null and marked TBD;
// empty fields are hidden on the page rather than shown as placeholders.

export const owner = {
  name: "Yehia Al-Asouli",
  role: "Full-stack developer, Laravel & PHP",
  headline: "I build web platforms from the interface down to the server.",
  pitch:
    "Laravel APIs, Vue and React front ends, MySQL databases, real-time features and the servers they run on. Lately that includes AI products for car dealerships, built with AI-assisted development to ship faster without cutting corners.",
  email: "elassoulidev@gmail.com",
  github: { label: "github.com/ElassouliDev", href: "https://github.com/ElassouliDev" },
  whatsapp: { label: "+972 59-504-2668", href: "https://wa.me/972595042668" },
};

export const facts = [
  { value: "5+", label: "years building for clients" },
  { value: "3", label: "markets: US, Saudi Arabia, Palestine" },
  { value: "6", label: "companies worked with" },
];

export type LayerId = "interface" | "app" | "ai" | "data" | "infra";

export type Layer = {
  id: LayerId;
  name: string;
  note: string;
  tools: string[];
};

// The line, top to bottom: from what people see to what keeps it running.
export const layers: Layer[] = [
  {
    id: "interface",
    name: "Interface",
    note: "Fast, responsive front ends and dashboards",
    tools: ["Vue.js", "React", "Next.js", "TypeScript"],
  },
  {
    id: "app",
    name: "Application & APIs",
    note: "Business logic, REST APIs, auth, integrations",
    tools: ["Laravel", "PHP", "REST"],
  },
  {
    id: "ai",
    name: "AI services",
    note: "AI agents for sales and service conversations",
    tools: ["Python", "FastAPI", "LLM APIs"],
  },
  {
    id: "data",
    name: "Data & real time",
    note: "SQL and Postgres schemas, queries, live updates",
    tools: ["MySQL", "PostgreSQL", "Supabase", "Firebase", "Pusher"],
  },
  {
    id: "infra",
    name: "Infrastructure",
    note: "Servers, hosting, deployment, domains, mail, DNS",
    tools: ["Linux", "DigitalOcean", "Hostinger", "GoDaddy", "SiteGround", "Self-hosted mail"],
  },
];

export type Link = { label: string; href: string };

export const featured = {
  name: "AutomotiveAI",
  kind: "AI platform for car dealers",
  summary: "AI agents that answer dealership leads by SMS and voice.",
  problem: "Dealership leads come in by text and phone, and each one needs an answer.",
  built: "A monorepo with a Next.js front end, a Laravel API and a Python FastAPI gateway for the AI services.",
  stack: ["Next.js", "Laravel", "Python", "FastAPI", "LLM APIs"],
  outcome: null as string | null, // TBD: a result or metric from the owner
  layers: ["interface", "app", "ai"] as LayerId[],
  link: { label: "Visit automotiveai.com", href: "https://automotiveai.com" } as Link,
};

export const latest = {
  name: "InboxHub",
  formerly: "Chat Manager",
  kind: "Open-source desktop app for Mac and Windows",
  summary:
    "Runs several accounts of your messaging apps side by side. Each account lives in its own isolated session, so logins never mix. An Android hub opens all your chat apps from one list.",
  services: ["WhatsApp", "Telegram", "Teams", "Slack", "Messenger", "Instagram", "LinkedIn", "Discord", "Gmail", "Outlook", "Upwork", "Mostaql"],
  stack: ["Electron", "JavaScript"],
  layers: ["interface"] as LayerId[],
  links: [
    { label: "Download", href: "https://github.com/ElassouliDev/chat-manager/releases/latest" },
    { label: "Source code", href: "https://github.com/ElassouliDev/chat-manager" },
  ] as Link[],
};

export type ClientProject = {
  name: string;
  kind: string;
  summary: string;
  layers: LayerId[];
  link: Link | null;
};

export const clients: ClientProject[] = [
  {
    name: "Sawa Mobile",
    kind: "Telecom operator website",
    summary: "Ongoing front-end work on the public website and customer-facing pages for a mobile operator.",
    layers: ["interface"],
    link: { label: "sawamobile.com", href: "https://sawamobile.com" },
  },
  {
    name: "Dealers Gear",
    kind: "Dealership products site",
    summary: "My own website, built and maintained end to end.",
    layers: ["interface", "app"],
    link: { label: "dealersgear.com", href: "https://dealersgear.com" },
  },
  {
    name: "CORDspec",
    kind: "Web platform",
    summary: "Full-stack build covering the back end, database and interface.",
    layers: ["interface", "app", "data"],
    link: null,
  },
  {
    name: "Jamil Ashkar AI Operator",
    kind: "Personal brand website",
    summary: "Website presenting an AI operator's services and work.",
    layers: ["interface"],
    link: null,
  },
  {
    name: "SimSim Recipes",
    kind: "Recipe app",
    summary: "Recipe browsing app with a clean, mobile-first interface.",
    layers: ["interface"],
    link: null,
  },
  {
    name: "BPlan Creatives",
    kind: "Creative agency website",
    summary: "Company website presenting the agency's services and portfolio.",
    layers: ["interface"],
    link: null,
  },
];

export const ways = [
  {
    title: "One developer, every layer",
    body: "The same person designs the screen, writes the API and sets up the server, so nothing gets lost between hand-offs.",
  },
  {
    title: "AI-assisted, still reviewed",
    body: "I use Claude Code, Cursor and Copilot to ship faster, without cutting corners on the code that goes live.",
  },
  {
    title: "English and Arabic",
    body: "I work with clients in the US, Saudi Arabia and Palestine, from a single fix to a full product.",
  },
];

export const toolbox = ["Claude & Claude Code", "Cursor", "ChatGPT", "GitHub Copilot", "Network management", "Systems integration"];

// TBD: dates for every role, and titles where only "Web development" is known.
export const companies = [
  { name: "DG Company", role: "Full-stack development" },
  { name: "SMA Cellular", role: "Web development for sawamobile.com" },
  { name: "Blue Company", role: "Web development" },
  { name: "Share TEC", role: "Web development" },
  { name: "Hexa Company", role: "Web development" },
  { name: "Decode Company", role: "Web development" },
];
