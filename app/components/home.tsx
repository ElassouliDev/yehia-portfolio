import Link from "next/link";
import { getContent, type Content, type Locale } from "../content";
import { ExternalLink } from "./links";
import { AlsoBuilt, Chips, FeaturedProject, LatestProject, NarrowProject, WideProject } from "./projects";
import { Stage, type StageProject } from "./stage";
import ThemeToggle from "./theme-toggle";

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

function ContactActions({ content }: { content: Content }) {
  const { contact, ui } = content;
  return (
    <div className="actions">
      <a className="btn btn-main" href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        {ui.whatsapp}
        <span className="sr-only"> {ui.newTab}</span>
      </a>
      <a className="btn btn-line" href={mailto(content)}>
        {ui.email}
      </a>
    </div>
  );
}

export function HomePage({ locale }: { locale: Locale }) {
  const content = getContent(locale);
  const { owner, contact, facts, layers, clients, featured, ways, toolbox, companies, ui } = content;
  const [lead, ...rest] = clients;
  const stage: StageProject[] = [
    lead,
    { id: "automotiveai", name: featured.name, kind: featured.kind, link: featured.link, shot: featured.shot },
    ...rest,
  ];

  return (
    <>
      <a className="skip" href="#main">
        {ui.skip}
      </a>

      <header className="masthead">
        <div className="wrap bar">
          <a className="mark" href="#top">
            {owner.name}
          </a>
          <nav aria-label={ui.nav.label}>
            <ul>
              <li>
                <a href="#work">{ui.nav.work}</a>
              </li>
              <li>
                <a href="#skills">{ui.nav.skills}</a>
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
          <div className="wrap">
            <p className="hero-role">{owner.role}</p>
            <h1 id="hero-title">{owner.headline}</h1>
            <div className="hero-row">
              <p className="hero-pitch">{owner.pitch}</p>
              <ContactActions content={content} />
            </div>
          </div>
          <div className="wrap wrap-wide">
            <Stage projects={stage} label={ui.stageLabel} visit={ui.visit} newTab={ui.newTab} />
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-title">
          <div className="wrap">
            <header className="section-head">
              <h2 id="work-title">{ui.work.title}</h2>
              <p>{ui.work.intro}</p>
            </header>
            <FeaturedProject content={content} />
            <div className="clients">
              {clients.map((c, i) => {
                const Card = i % 4 === 0 || i % 4 === 3 ? WideProject : NarrowProject;
                return <Card key={c.id} content={content} project={c} />;
              })}
            </div>
            <LatestProject content={content} />
            <AlsoBuilt content={content} />
          </div>
        </section>

        <section className="section section-surface" id="skills" aria-labelledby="skills-title">
          <div className="wrap split">
            <header>
              <h2 id="skills-title">{ui.skills.title}</h2>
              <p>{ui.skills.intro}</p>
            </header>
            <ul className="skills">
              {layers.map((l) => (
                <li key={l.id}>
                  <h3>{l.name}</h3>
                  <p>{l.note}</p>
                  <Chips items={l.tools} label={ui.toolsOf.replace("{name}", l.name)} />
                </li>
              ))}
              <li>
                <h3>{ui.how.toolbox}</h3>
                <Chips items={toolbox} label={ui.how.toolbox} />
              </li>
            </ul>
          </div>
        </section>

        <section className="section" id="how" aria-labelledby="how-title">
          <div className="wrap">
            <header className="section-head">
              <h2 id="how-title">{ui.how.title}</h2>
              <p>{ui.how.intro}</p>
            </header>
            <div className="ways">
              {ways.map((w) => (
                <div key={w.title}>
                  <h3>{w.title}</h3>
                  <p>{w.body}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="section section-last" id="experience" aria-labelledby="exp-title">
          <div className="wrap split">
            <header>
              <h2 id="exp-title">{ui.experience.title}</h2>
              <p>{ui.experience.intro}</p>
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
          <h2 id="contact-title">{ui.contact.title}</h2>
          <div className="contact-grid">
            <div>
              <p className="contact-copy">{ui.contact.body}</p>
              <ContactActions content={content} />
            </div>
            <ul className="contact-list">
              <li>
                <span>{ui.contact.whatsapp}</span>
                <a className="link" href={contact.whatsapp.href} target="_blank" rel="noopener noreferrer">
                  <bdi dir="ltr">{contact.whatsapp.label}</bdi>
                </a>
              </li>
              <li>
                <span>{ui.contact.email}</span>
                <a className="link" href={mailto(content)}>
                  {contact.email}
                </a>
              </li>
              <li>
                <span>{ui.contact.github}</span>
                <ExternalLink newTab={ui.newTab} href={contact.github.href}>
                  {contact.github.label}
                </ExternalLink>
              </li>
              {contact.linkedin && (
                <li>
                  <span>{ui.contact.linkedin}</span>
                  <ExternalLink newTab={ui.newTab} href={contact.linkedin.href}>
                    {contact.linkedin.label}
                  </ExternalLink>
                </li>
              )}
            </ul>
          </div>
          <p className="colophon">
            {owner.name} <span>{owner.role}</span>
          </p>
        </div>
      </footer>
    </>
  );
}
