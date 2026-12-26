import type { Copy } from "./types";

export const en: Copy = {
  locale: "en",
  dir: "ltr",
  meta: {
    title: "Yehia Al-Asouli, full-stack developer",
    description:
      "Full-stack developer (Laravel & PHP) building web platforms from the interface down to the server, including AI products for car dealerships.",
    ogLocale: "en_US",
    imageAlt: "Portfolio of Yehia Al-Asouli, full-stack developer, with screenshots of recent projects",
  },
  owner: {
    name: "Yehia Al-Asouli",
    byline: "Yehia Al-Asouli, full-stack developer, Laravel & PHP",
    headline: "I build web platforms from the interface down to the server.",
    pitch:
      "Laravel APIs, Vue and React front ends, MySQL databases, real-time features and the servers they run on. Lately that includes AI products for car dealerships, built with AI-assisted development to ship faster without cutting corners.",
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
    ai: { name: "AI services", note: "AI agents for sales and service conversations" },
    data: { name: "Data & real time", note: "SQL and Postgres schemas, queries, live updates" },
    infra: { name: "Infrastructure", note: "Servers, hosting, deployment, domains, mail, DNS" },
  },
  featured: {
    kind: "AI platform for car dealers",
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
  ],
  toolbox: ["Claude & Claude Code", "Cursor", "ChatGPT", "GitHub Copilot", "Network management", "Systems integration"],
  // TBD: dates for every role, and titles where only "Web development" is known.
  companies: [
    { name: "DG Company", role: "Full-stack development" },
    { name: "SMA Cellular", role: "Web development for sawamobile.com" },
    { name: "Blue Company", role: "Web development" },
    { name: "Share TEC", role: "Web development" },
    { name: "Hexa Company", role: "Web development" },
    { name: "Decode Company", role: "Web development" },
  ],
  ui: {
    skip: "Skip to content",
    nav: { label: "Sections", work: "Work", how: "How I work", experience: "Experience", contact: "Contact" },
    theme: "Toggle light and dark theme",
    otherLanguage: { label: "العربية", lang: "ar", href: "/ar" },
    newTab: "(opens in a new tab)",
    whatsapp: "Message me on WhatsApp",
    email: "Email me",
    lineTitle: "One line, every layer",
    seeLayer: "See work at this layer",
    toolsOf: "{name} tools",
    stackOf: "{name} stack",
    filterLabel: "Filter work by layer",
    allLayers: "All layers",
    showAll: "Show all",
    countAll: { other: "{n} projects across the whole stack." },
    countLayer: { one: "{n} project at the {layer} layer.", other: "{n} projects at the {layer} layer." },
    projects: { one: "{n} project", other: "{n} projects" },
    emptyTitle: "No public case study for this layer yet.",
    emptyBody: "{note} are part of the work I take on.",
    emptyLink: "Ask me about it",
    featuredBadge: "Featured project",
    latestBadge: "Latest release",
    problem: "The problem",
    built: "What I built",
    stack: "Stack",
    work: {
      title: "Selected work",
      intro: "Live products and client sites. Pick a layer to see the projects built at it.",
    },
    how: {
      title: "How I work",
      intro: "What you get when you hire me for a build, a fix or a feature.",
      toolbox: "Also in my toolbox",
    },
    experience: { title: "Experience", intro: "Full-stack roles across companies and freelance clients." },
    contact: {
      title: "Have a project in mind?",
      body: "I take on Laravel builds, API integrations, dashboards and AI features, from a single fix to a full product. Message me in English or Arabic.",
      whatsapp: "WhatsApp",
      email: "Email",
      github: "GitHub",
    },
  },
};
