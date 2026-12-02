import { clients, companies, facts, featured, latest, layers, owner, toolbox, ways, type LayerId } from "./data";
import { LineFilter, LineMap, LineProvider } from "./components/line";
import { ClientProjectRow, ExternalLink, FeaturedProject, LatestProject } from "./components/projects";
import { WorkItem, WorkStatus } from "./components/work";
import ThemeToggle from "./theme-toggle";

const mailto = `mailto:${owner.email}?subject=${encodeURIComponent("Project inquiry")}`;

const catalog: LayerId[][] = [featured.layers, latest.layers, ...clients.map((c) => c.layers)];
const counts = Object.fromEntries(
  layers.map((l) => [l.id, catalog.filter((c) => c.includes(l.id)).length]),
) as Record<LayerId, number>;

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

function ContactActions({ tone }: { tone: "light" | "dark" }) {
  return (
    <div className={`actions actions-${tone}`}>
      <a className="btn btn-signal" href={owner.whatsapp.href} target="_blank" rel="noopener noreferrer">
        <WhatsAppIcon />
        Message me on WhatsApp
        <span className="sr-only"> (opens in a new tab)</span>
      </a>
      <a className="btn btn-outline" href={mailto}>
        Email me
      </a>
    </div>
  );
}

export default function Home() {
  return (
    <LineProvider>
      <a className="skip" href="#main">
        Skip to content
      </a>

      <header className="masthead">
        <div className="wrap bar">
          <a className="mark" href="#top">
            <span className="mark-dot" aria-hidden="true" />
            {owner.name}
          </a>
          <nav aria-label="Sections">
            <ul>
              <li>
                <a href="#work">Work</a>
              </li>
              <li>
                <a href="#how">How I work</a>
              </li>
              <li>
                <a href="#experience">Experience</a>
              </li>
              <li>
                <a href="#contact">Contact</a>
              </li>
            </ul>
          </nav>
          <ThemeToggle />
        </div>
      </header>

      <main id="main">
        <section className="hero" id="top" aria-labelledby="hero-title">
          <div className="wrap hero-grid">
            <div className="hero-copy">
              <p className="hero-role">
                {owner.name}, {owner.role.charAt(0).toLowerCase() + owner.role.slice(1)}
              </p>
              <h1 id="hero-title">{owner.headline}</h1>
              <p className="hero-pitch">{owner.pitch}</p>
              <ContactActions tone="light" />
              <dl className="facts">
                {facts.map((f) => (
                  <div key={f.label}>
                    <dt>{f.label}</dt>
                    <dd>{f.value}</dd>
                  </div>
                ))}
              </dl>
            </div>
            <LineMap />
          </div>
        </section>

        <section className="section" id="work" aria-labelledby="work-title">
          <div className="wrap">
            <header className="section-head">
              <h2 id="work-title">Selected work</h2>
              <p>From AI platforms to company websites. Pick a layer to see the projects built at it.</p>
            </header>
            <div className="work-grid">
              <aside className="work-aside">
                <LineFilter counts={counts} />
              </aside>
              <div className="work-list">
                <WorkStatus catalog={catalog} />
                <WorkItem layers={featured.layers}>
                  <FeaturedProject />
                </WorkItem>
                <WorkItem layers={latest.layers}>
                  <LatestProject />
                </WorkItem>
                <div className="clients">
                  {clients.map((c) => (
                    <WorkItem key={c.name} layers={c.layers}>
                      <ClientProjectRow project={c} />
                    </WorkItem>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="section section-surface" id="how" aria-labelledby="how-title">
          <div className="wrap">
            <header className="section-head">
              <h2 id="how-title">How I work</h2>
              <p>What you get when you hire me for a build, a fix or a feature.</p>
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
              <h3>Also in my toolbox</h3>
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
              <h2 id="exp-title">Experience</h2>
              <p>Full-stack roles across companies and freelance clients.</p>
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
              <h2 id="contact-title">Have a project in mind?</h2>
              <p className="contact-copy">
                I take on Laravel builds, API integrations, dashboards and AI features, from a single fix to a full
                product. Message me in English or <span lang="ar">العربية</span>.
              </p>
              <ContactActions tone="dark" />
            </div>
            <ul className="contact-list">
              <li>
                <span className="contact-label">WhatsApp</span>
                <a href={owner.whatsapp.href} target="_blank" rel="noopener noreferrer" dir="ltr">
                  {owner.whatsapp.label}
                </a>
              </li>
              <li>
                <span className="contact-label">Email</span>
                <a href={mailto}>{owner.email}</a>
              </li>
              <li>
                <span className="contact-label">GitHub</span>
                <ExternalLink href={owner.github.href}>{owner.github.label}</ExternalLink>
              </li>
            </ul>
          </div>
          <p className="colophon">
            {owner.name}, {owner.role.charAt(0).toLowerCase() + owner.role.slice(1)}
          </p>
        </div>
      </footer>
    </LineProvider>
  );
}
