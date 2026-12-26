import type { Copy } from "./types";

export const en: Copy = {
  locale: "en",
  dir: "ltr",
  meta: {
    title: "Yehia Al-Asouli, Full-Stack Engineer",
    description:
      "Full-Stack Engineer building complete web products with Laravel, React and Vue, from the interface down to the server. Live work in real estate, telecom, automotive, beauty and logistics.",
    ogLocale: "en_US",
    imageAlt: "Portfolio of Yehia Al-Asouli, Full-Stack Engineer, with screenshots of recent projects",
  },
  owner: {
    name: "Yehia Al-Asouli",
    role: "Full-Stack Engineer",
    headline: "I build web platforms from the interface down to the server.",
    pitch:
      "I design, build and run complete products: Laravel APIs, React and Vue interfaces, SQL databases and the servers behind them. My work is live in real estate, telecom, automotive, beauty and logistics.",
    mailSubject: "Project inquiry",
  },
  facts: [
    { value: "5+", label: "years building for clients" },
    { value: "3", label: "markets: US, Saudi Arabia, Palestine" },
    { value: "6", label: "companies worked with" },
  ],
  layers: {
    interface: { name: "Interface", note: "Fast, responsive front ends and dashboards" },
    app: { name: "Application & APIs", note: "Business logic, REST APIs, auth, integrations" },
    ai: { name: "AI integrations", note: "Connecting a product to AI services when it needs them" },
    data: { name: "Data & real time", note: "SQL and Postgres schemas, queries, live updates" },
    infra: { name: "Infrastructure", note: "Servers, hosting, deployment, domains, mail, DNS" },
  },
  featured: {
    kind: "Platform for car dealerships",
    summary: "AI agents that answer dealership leads by SMS and voice.",
    problem: "Dealership leads come in by text and phone, and each one needs an answer.",
    built: "A monorepo with a Next.js front end, a Laravel API and a Python FastAPI gateway for the AI services.",
    linkLabel: "Visit automotiveai.com",
    alt: "AutomotiveAI homepage with the headline The intelligence layer for the modern dealership",
  },
  latest: {
    kind: "Open-source desktop app for Mac and Windows, formerly Chat Manager",
    summary:
      "Runs several accounts of your messaging apps side by side. Each account lives in its own isolated session, so logins never mix. An Android hub opens all your chat apps from one list.",
    download: "Download",
    source: "Source code",
    caption: "Some of the accounts InboxHub runs side by side",
  },
  projects: {
    harwil: {
      name: "Harwil & Co.",
      kind: "Private real estate advisory, Marbella",
      summary:
        "A bilingual property site on a custom CMS. The team manages listings, neighbourhood guides, the journal and SEO from one admin. Built with BPlan Creatives.",
      alt: "Harwil & Co. homepage with an aerial view of the Marbella coastline",
    },
    raya: {
      name: "Al Raya",
      kind: "Import and customs service",
      summary:
        "Customers request a product from the catalogue or any link, then follow the order through purchase, shipping and customs. Arabic and English, with customer and admin panels.",
      alt: "Al Raya homepage in Arabic with a cargo ship and a globe",
    },
    tamhair: {
      name: "TAMHAIR",
      kind: "Salon and beauty center, Irvine",
      summary:
        "Clients pick a service and an artist and book a time that is really open. The salon edits every text, price and schedule itself. Built with BPlan Creatives.",
      alt: "TAMHAIR homepage with the headline Hair is where we started",
    },
    sawa: {
      name: "Sawa Mobile",
      kind: "Mobile operator",
      summary:
        "The API behind the operator's customer website, covering accounts, packages and service requests, plus the internal platform its customer service team works in.",
      alt: "Sawa Mobile homepage in Arabic, in black and green",
    },
    jamil: {
      name: "Jamil Ashkar",
      kind: "AI operator and author",
      summary:
        "Personal site with a paid course and playbook behind a login, and an admin for leads, testimonials and SEO.",
      alt: "Jamil Ashkar homepage with the headline The operating system for AI in business",
    },
    dealersgear: {
      name: "DealersGear",
      kind: "Dealership marketing platform",
      summary:
        "Marketing site with a blog, lead capture and an instant website audit for car dealers.",
      alt: "DealersGear homepage with a live inventory event stream",
    },
    cordspec: {
      name: "CORDspec",
      kind: "Open specification for AI data",
      summary:
        "The home of the CORD protocol: the spec, an interactive tester and the CMS that keeps both up to date.",
      alt: "CORDspec documentation comparing data with and without CORD",
    },
    bplan: {
      name: "BPlan Creatives",
      kind: "AI product studio, Irvine",
      summary:
        "The studio's website and the custom CMS behind its case files, services and blog.",
      alt: "BPlan Creatives homepage with the headline We build AI products and run our own",
    },
  },
  alsoBuilt: { lead: "Also built: SimSim Recipes.", summary: "Recipe browsing app with a clean, mobile-first interface." },
  ways: [
    {
      title: "One engineer, every layer",
      body: "The same person designs the screen, writes the API and sets up the server, so nothing gets lost between hand-offs.",
    },
    {
      title: "You run it yourself",
      body: "Clients change their own text, prices and listings from an admin made for their business, without calling a developer.",
    },
    {
      title: "English and Arabic",
      body: "I work with clients in the US, Saudi Arabia and Palestine, from a single fix to a full product.",
    },
  ],
  toolbox: ["Livewire", "Filament", "Alpine.js", "Tailwind CSS", "Electron", "Claude Code", "Cursor", "Network management", "Systems integration"],
  // TBD: dates for every role, and titles where only "Web development" is known.
  companies: [
    { name: "DG Company", role: "Full-stack engineering" },
    { name: "SMA Cellular", role: "Customer API and service platform for Sawa Mobile" },
    { name: "Blue Company", role: "Web development" },
    { name: "Share TEC", role: "Web development" },
    { name: "Hexa Company", role: "Web development" },
    { name: "Decode Company", role: "Web development" },
  ],
  ui: {
    skip: "Skip to content",
    nav: { label: "Sections", work: "Work", skills: "Expertise", experience: "Experience", contact: "Contact" },
    theme: "Toggle light and dark theme",
    otherLanguage: { label: "العربية", lang: "ar", href: "/ar" },
    newTab: "(opens in a new tab)",
    whatsapp: "Message me on WhatsApp",
    email: "Email me",
    stageLabel: "Pick a project to preview it",
    visit: "Visit the site",
    toolsOf: "{name} tools",
    stackOf: "{name} stack",
    latestBadge: "Latest release",
    problem: "The problem",
    built: "What I built",
    stack: "Stack",
    work: {
      title: "Selected work",
      intro: "Products and client sites that are live now, with what I built in each one.",
    },
    skills: { title: "Expertise", intro: "One engineer for every part of the product." },
    how: {
      title: "How I work",
      intro: "What you get when you hire me for a build, a fix or a feature.",
      toolbox: "Also in my toolbox",
    },
    experience: { title: "Experience", intro: "Full-stack roles across companies and freelance clients." },
    contact: {
      title: "Have a project in mind?",
      body: "I take on Laravel builds, API integrations, dashboards and full products, from a single fix to a long-term build. Message me in English or Arabic.",
      whatsapp: "WhatsApp",
      email: "Email",
      github: "GitHub",
      linkedin: "LinkedIn",
    },
  },
};
