import Link from "next/link";
import { getContent, type Content, type LayerId, type Locale } from "../content";
import { LineFilter, LineMap, LineProvider } from "./line";
import { AlsoBuilt, ClientProjectCard, ExternalLink, FeaturedProject, LatestProject, LeadClientProject } from "./projects";
import ThemeToggle from "./theme-toggle";
import { WorkItem, WorkStatus } from "./work";

function mailto({ contact, owner }: Content) {
  return `mailto:${contact.email}?subject=${encodeURIComponent(owner.mailSubject)}`;
}

function WhatsAppIcon() {
  return (
    <svg className="wa" viewBox="0 0 24 24" aria-hidden="true">
      <path
        fill="currentColor"
        d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2Zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2Zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8-.2-.1-.4-.1-.6.1l-.8 1c-.1.2-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.7 11.8 11.8 0 0 0 4.5 4c1.7.7 2.3.8 3.2.6.5-.1 1.5-.6 1.7-1.2.2-.6.2-1.1.2-1.2-.1-.1-.3-.2-.5-.3Z"
      />
    </svg>
  );
}

function ContactActions({ content, tone }: { content: Content; tone: "light" | "dark" }) {
  const { contact, ui } = content;
  return (
    <div className={`actions actions-${tone}`}>
      <a className="btn btn-signal" href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        {ui.whatsapp}
        <span className="sr-only"> {ui.newTab}</span>
      </a>
      <a className="btn btn-outline" href={mailto(content)}>
        {ui.email}
      </a>
    </div>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const { owner, contact, facts, layers, clients, catalog, featured, latest, alsoBuilt, ways, toolbox, companies, ui } = content;
  const [leadClient, ...otherClients] = clients;
  const counts = Object.fromEntries(
    layers.map((l) => [l.id, catalog.filter((c) => c.includes(l.id)).length]),
  ) as Record<LayerId, number>;

  return (
    <LineProvider>
      <a className="skip" href="#main">
        {ui.skip}
      </a>

      <header className="masthead">
        <div className="wrap bar">
          <a className="mark" href="#top">
            <span className="mark-dot" aria-hidden="true" />
            {owner.name}
          </a>
          <nav aria-label={ui.nav.label}>
            <ul>
              <li>
                <a href="#work">{ui.nav.work}</a>
              </li>
              <li>
                <a href="#how">{ui.nav.how}</a>
              </li>
              <li>
                <a href="#experience">{ui.nav.experience}</a>
              </li>
              <li>
                <a href="#contact">{ui.nav.contact}</a>
              </li>
            </ul>
          </nav>
          <Link className="lang" prefetch={false} href={ui.otherLanguage.href} lang={ui.otherLanguage.lang} hrefLang={ui.otherLanguage.lang}>
            {ui.otherLanguage.label}
          </Link>
          <ThemeToggle label={ui.theme} />
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hero-role">
                {owner.byline}
              </p>
              <h1 id="hero-title">{owner.headline}</h1>
              <p className="hero-pitch">{owner.pitch}</p>
              <ContactActions content={content} tone="light" />
              <dl className="facts">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>
                      <bdi dir="ltr">{f.value}</bdi>
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
            <LineMap layers={layers} ui={ui} />
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-title">
          <div className="wrap">
            <header className="section-head">
              <h2 id="work-title">{ui.work.title}</h2>
              <p>{ui.work.intro}</p>
            </header>
            <div className="work-filter">
              <LineFilter locale={locale} ui={ui} layers={layers} counts={counts} />
            </div>
            <div className="work-list">
              <WorkStatus locale={locale} ui={ui} layers={layers} catalog={catalog} />
              <WorkItem layers={featured.layers}>
                <FeaturedProject content={content} />
              </WorkItem>
              <WorkItem layers={leadClient.layers}>
                <LeadClientProject content={content} project={leadClient} />
              </WorkItem>
              <div className="clients">
                {otherClients.map((c) => (
                  <WorkItem key={c.id} layers={c.layers}>
                    <ClientProjectCard content={content} project={c} />
                  </WorkItem>
                ))}
              </div>
              <WorkItem layers={latest.layers}>
                <LatestProject content={content} />
              </WorkItem>
              <WorkItem layers={alsoBuilt.layers}>
                <AlsoBuilt content={content} />
              </WorkItem>
            </div>
          </div>
        </section>

        <section className="section section-surface" id="how" aria-labelledby="how-title">
          <div className="wrap">
            <header className="section-head">
              <h2 id="how-title">{ui.how.title}</h2>
              <p>{ui.how.intro}</p>
            </header>
            <div className="ways">
              {ways.map((w) => (
                <div key={w.title} className="way">
                  <h3>{w.title}</h3>
                  <p>{w.body}</p>
                </div>
              ))}
            </div>
            <div className="toolbox">
              <h3>{ui.how.toolbox}</h3>
              <ul className="chips">
                {toolbox.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="section" id="experience" aria-labelledby="exp-title">
          <div className="wrap">
            <header className="section-head">
              <h2 id="exp-title">{ui.experience.title}</h2>
              <p>{ui.experience.intro}</p>
            </header>
            <ul className="companies">
              {companies.map((c) => (
                <li key={c.name}>
                  <h3>{c.name}</h3>
                  <p>{c.role}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="contact" id="contact" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="contact-grid">
            <div>
              <h2 id="contact-title">{ui.contact.title}</h2>
              <p className="contact-copy">{ui.contact.body}</p>
              <ContactActions content={content} tone="dark" />
            </div>
            <ul className="contact-list">
              <li>
                <span className="contact-label">{ui.contact.whatsapp}</span>
                <a href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer">
                  <bdi dir="ltr">{contact.whatsapp.label}</bdi>
                </a>
              </li>
              <li>
                <span className="contact-label">{ui.contact.email}</span>
                <a href={mailto(content)}>{contact.email}</a>
              </li>
              <li>
                <span className="contact-label">{ui.contact.github}</span>
                <ExternalLink newTab={ui.newTab} href={contact.github.href}>{contact.github.label}</ExternalLink>
              </li>
            </ul>
          </div>
          <p className="colophon">
            {owner.byline}
          </p>
        </div>
      </footer>
    </LineProvider>
  );
}
