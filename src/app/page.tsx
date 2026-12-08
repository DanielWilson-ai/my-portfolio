const projects = [
  {
    number: "01",
    category: "AI incident engineering",
    name: "Faultline",
    description:
      "A Rails incident workspace that gathers evidence from code, commits, and logs, then checks every citation before sharing a runbook through MCP.",
    stack: ["Rails", "PostgreSQL", "Hotwire", "MCP", "Claude API"],
    href: "https://faultline.codefrontlabs.com",
    art: "faultline",
  },
  {
    number: "02",
    category: "AI security engineering",
    name: "Mallace",
    description:
      "A repair workflow that turns security findings into regression tests, isolated fixes, an independent review, and a pull request.",
    stack: ["Python", "FastAPI", "Next.js", "PostgreSQL", "Docker"],
    href: "https://mallace.codefrontlabs.com",
    art: "mallace",
  },
  {
    number: "03",
    category: "Agent orchestration",
    name: "ForgeLoop",
    description:
      "A delivery system for coding agents, with bounded tasks, isolated runners, verification evidence, and a human review step.",
    stack: ["Java", "Spring Boot", "GraphQL", "React", "MCP"],
    href: "https://forgeloop.codefrontlabs.com",
    art: "forgeloop",
  },
  {
    number: "04",
    category: "Developer tools",
    name: "Truss",
    description:
      "A provider-neutral agent runtime that brings workspace context and visible tool controls to terminal, editor, and desktop clients.",
    stack: ["TypeScript", "MCP", "Ollama", "VS Code", "Electron"],
    href: "https://truss-agent.com",
    art: "truss",
  },
  {
    number: "05",
    category: "Developer tools",
    name: "Hive",
    description:
      "A keyboard-first Rust terminal for running multiple coding agents with persistent sessions, live status, and Git worktree isolation.",
    stack: ["Rust", "Tokio", "Ratatui", "PTY"],
    href: "https://hive.codefrontlabs.com",
    art: "hive",
  },
  {
    number: "06",
    category: "Production SaaS",
    name: "PinLeads",
    description:
      "A lead discovery product for turning public business data into searchable records, repeatable jobs, exports, and outreach workflows.",
    stack: ["Next.js", "TypeScript", "Express", "PostgreSQL"],
    href: "https://pinleads.org",
    art: "pinleads",
  },
  {
    number: "07",
    category: "Web & mobile products",
    name: "Puzzld",
    description:
      "A learning tool that creates printable, age-aware crosswords and word searches from topics chosen by teachers and families.",
    stack: ["Next.js", "React Native", "Expo", "Firebase"],
    href: "https://puzzld-hazel.vercel.app",
    art: "puzzld",
  },
  {
    number: "08",
    category: "AI research systems",
    name: "ResearchOS",
    description:
      "A research workspace that connects questions to source discovery, reviewable evidence, and writing with traceable claims.",
    stack: ["Next.js", "TypeScript", "Node.js", "PostgreSQL"],
    href: "https://research-os.org",
    art: "research",
  },
];

const experience = [
  {
    dates: "OCT 2026 — NOW",
    company: "Codefront Labs",
    role: "Co-founder & Software Engineer",
    href: "https://www.codefrontlabs.com",
    intro:
      "Building AI-enabled products from interface to infrastructure, with a focus on dependable workflows and clear human oversight.",
    highlights: [
      "Develop multi-tenant tools for source-backed AI proposals, role-based approval, and audit history.",
      "Ship invoice review, support triage, and investigation workflows supported by background jobs and deterministic checks.",
      "Pair structured extraction with precise validation, duplicate detection, and retained provenance.",
      "Build evidence-based review flows with explicit approvals and read-back verification.",
    ],
  },
  {
    dates: "OCT 2020 — OCT 2026",
    company: "Hooker Hill Studios",
    role: "Founder & Freelance Full-Stack Engineer",
    href: "https://www.hookerhillstudios.com",
    intro:
      "Designed and operated SaaS products, developer tools, and browser automation from early requirements through production support.",
    highlights: [
      "Built a payer-enrollment browser agent that checks actions against source records and records decisions in a hash-chained audit.",
      "Used write-ahead holds and locked queues to prevent duplicate work after crashes or concurrent runs.",
      "Kept credentials outside model context and enforced human approval at the point where actions are authorized.",
      "Ran self-hosted services with Docker, Cloudflare Tunnel, and push-triggered CI/CD deployments.",
      "Shipped React Native apps and mentored junior engineers and high school students.",
    ],
  },
];

const capabilities = [
  {
    title: "AI engineering",
    items: [
      "Claude API",
      "Claude Agent SDK",
      "MCP",
      "Tool calling",
      "Structured outputs",
      "Agent orchestration",
      "Codex",
    ],
  },
  {
    title: "Languages",
    items: ["TypeScript", "JavaScript", "Python", "Ruby", "Java", "Rust", "SQL"],
  },
  {
    title: "Frontend",
    items: ["React", "Next.js", "React Native", "Tailwind CSS", "Hotwire", "Electron"],
  },
  {
    title: "Backend & data",
    items: [
      "Ruby on Rails",
      "Node.js",
      "FastAPI",
      "Spring Boot",
      "GraphQL",
      "REST APIs",
      "PostgreSQL",
      "Redis",
      "Firebase",
      "SQLite",
    ],
  },
  {
    title: "Infrastructure & delivery",
    items: [
      "Docker",
      "Cloudflare Tunnel",
      "Linux",
      "AWS",
      "GitHub Actions",
      "CI/CD",
      "Vercel",
      "Playwright",
    ],
  },
];

const credentials = [
  {
    issuer: "ANTHROPIC · 2026",
    title: "Building with the Claude API",
    detail: "Application development with Claude",
    href: "https://verify.skilljar.com/c/gquy63a6nade",
  },
  {
    issuer: "ANTHROPIC · 2026",
    title: "Model Context Protocol: Advanced Topics",
    detail: "Advanced Model Context Protocol coursework",
    href: "https://verify.skilljar.com/c/5x5b7jqxeok6",
  },
  {
    issuer: "HARVARD CS50X · 2024",
    title: "Introduction to Computer Science",
    detail: "Algorithms, data structures, and computational thinking",
    href: "https://certificates.cs50.io/4c2951ed-e0aa-4cd9-aa51-8b8e1150fe9f.pdf?size=letter",
  },
];

const writing = [
  {
    date: "NOV 2026",
    title: "Parallel coding agents need more than separate terminals",
    summary:
      "Reliable parallel work depends on clear ownership of files, processes, shared services, and integration—not just more terminals.",
    readTime: "5 MIN",
  },
  {
    date: "OCT 2026",
    title: "The engineering decisions behind my portfolio",
    summary:
      "A look at how project boundaries, failure handling, and review shape software that is ready to ship.",
    readTime: "4 MIN",
  },
  {
    date: "SEP 2026",
    title: "Give every database a clear job",
    summary:
      "A practical way to reason about data ownership, recovery, and lifecycle when a product uses more than one store.",
    readTime: "3 MIN",
  },
];

function ArrowIcon() {
  return (
    <svg
      aria-hidden="true"
      className="arrow-icon"
      fill="none"
      viewBox="0 0 16 16"
    >
      <path d="M3.5 12.5 12 4m0 0H5m7 0v7" />
    </svg>
  );
}

function SectionHeading({
  id,
  eyebrow,
  title,
  aside,
}: {
  id: string;
  eyebrow: string;
  title: string;
  aside?: string;
}) {
  return (
    <div className="section-heading">
      <div>
        <p className="eyebrow">{eyebrow}</p>
        <h2 id={id}>{title}</h2>
      </div>
      {aside ? <p className="section-aside">{aside}</p> : null}
    </div>
  );
}

export default function Home() {
  return (
    <main id="top" className="site-shell mx-auto min-h-screen w-full">
      <a className="skip-link" href="#main-content">
        Skip to content
      </a>

      <header className="site-header">
        <a aria-label="Daniel Wilson home" className="wordmark" href="#top">
          <span className="wordmark-mark">DW</span>
          <span>Daniel Wilson</span>
        </a>
        <nav aria-label="Main navigation" className="main-nav">
          <a href="#work">Work</a>
          <a href="#experience">Experience</a>
          <a href="#about">About</a>
          <a href="#writing">Writing</a>
        </nav>
        <a className="header-contact" href="#contact">
          Let&apos;s talk <ArrowIcon />
        </a>
      </header>

      <div id="main-content">
        <section aria-labelledby="hero-title" className="hero section-wrap">
          <div className="hero-copy">
            <p className="availability">
              <span className="status-dot" />
              OPEN TO FULL-TIME ROLES
              <span className="availability-divider">/</span>
              REDLANDS, CA · REMOTE OR HYBRID
            </p>
            <h1 id="hero-title">
              AI &amp; full-stack
              <br />
              <span>software engineer.</span>
            </h1>
            <p className="hero-intro">
              I build AI products and agent systems that hold up in production.
              Over six years in professional engineering, I&apos;ve worked
              across TypeScript, Python, PostgreSQL, MCP, and self-hosted
              delivery.
            </p>
            <div className="hero-actions">
              <a className="button button-primary" href="#work">
                Explore selected work <ArrowIcon />
              </a>
              <a className="text-link" href="#experience">
                View experience <span aria-hidden="true">↓</span>
              </a>
            </div>
          </div>
          <aside aria-label="Profile overview" className="hero-card">
            <div className="hero-card-top">
              <span className="eyebrow">PROFILE / 2026</span>
              <span className="hero-card-index">01 — 04</span>
            </div>
            <p className="hero-quote">
              “Make the system
              <br />
              prove it worked.”
            </p>
            <div className="hero-card-rule" />
            <div className="hero-card-bottom">
              <span>AI systems · Full-stack products</span>
              <span className="hero-card-mark">DW</span>
            </div>
            <div aria-hidden="true" className="hero-orbit hero-orbit-one" />
            <div aria-hidden="true" className="hero-orbit hero-orbit-two" />
          </aside>
        </section>

        <section aria-label="Career snapshot" className="snapshot section-wrap">
          <div className="snapshot-label">
            <span className="eyebrow">AT A GLANCE</span>
            <span className="snapshot-hint">A few useful coordinates</span>
          </div>
          <div className="snapshot-item">
            <span className="snapshot-number">06<span>+</span></span>
            <span className="snapshot-caption">Years building software</span>
          </div>
          <div className="snapshot-item">
            <span className="snapshot-value">AI &amp; MCP</span>
            <span className="snapshot-caption">Agents, tools, production SaaS</span>
          </div>
          <div className="snapshot-item">
            <span className="snapshot-value">TypeScript · Python</span>
            <span className="snapshot-caption">React · PostgreSQL</span>
          </div>
          <div className="snapshot-item">
            <span className="snapshot-value">Rust · Java</span>
            <span className="snapshot-caption">FastAPI · Spring Boot · Docker</span>
          </div>
        </section>

        <section aria-labelledby="work-title" className="work-section section-wrap" id="work">
          <SectionHeading
            id="work-title"
            eyebrow="SELECTED SYSTEMS · 2023—2026"
            title="From first sketch to shipped product."
            aside="A selection of the tools and products I’ve helped bring into the world."
          />
          <div className="project-grid">
            {projects.map((project) => (
              <article className="project-card" key={project.name}>
                <a
                  aria-label={`Visit ${project.name}`}
                  className={`project-art art-${project.art}`}
                  href={project.href}
                  rel="noreferrer"
                  target="_blank"
                >
                  <div aria-hidden="true" className="art-window">
                    <div className="art-window-bar">
                      <span />
                      <span />
                      <span />
                      <i>{project.name.toLowerCase()}.app</i>
                    </div>
                    <div className="art-window-body">
                      <div className="art-sidebar">
                        <b />
                        <span />
                        <span />
                        <span />
                      </div>
                      <div className="art-content">
                        <div className="art-content-heading" />
                        <div className="art-content-row">
                          <span />
                          <span />
                          <span />
                        </div>
                        <div className="art-chart">
                          <span />
                          <span />
                          <span />
                          <span />
                          <span />
                          <span />
                          <span />
                        </div>
                      </div>
                    </div>
                  </div>
                  <span className="art-open">
                    <ArrowIcon />
                  </span>
                </a>
                <div className="project-meta">
                  <span className="project-category">{project.category}</span>
                  <span className="project-number">{project.number}</span>
                </div>
                <div className="project-title-row">
                  <h3>{project.name}</h3>
                  <a
                    aria-label={`Open ${project.name} website in a new tab`}
                    className="project-link"
                    href={project.href}
                    rel="noreferrer"
                    target="_blank"
                  >
                    <ArrowIcon />
                  </a>
                </div>
                <p className="project-description">{project.description}</p>
                <ul aria-label={`${project.name} technologies`} className="tag-list">
                  {project.stack.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
          <p className="all-work-link">All eight selected systems are shown above.</p>
        </section>

        <section aria-labelledby="experience-title" className="experience-section section-wrap" id="experience">
          <SectionHeading
            id="experience-title"
            eyebrow="EXPERIENCE · 2020—NOW"
            title="Production ownership, end to end."
            aside="From architecture and implementation to deployment, support, and the details in between."
          />
          <div className="experience-list">
            {experience.map((item, index) => (
              <article className="experience-item" key={item.company}>
                <div className="experience-date">
                  <span className="experience-dot" />
                  <span>{item.dates}</span>
                </div>
                <div className="experience-main">
                  <div className="experience-title-row">
                    <div>
                      <p className="eyebrow">0{index + 1} / EMPLOYMENT</p>
                      <h3>{item.company}</h3>
                      <p className="experience-role">{item.role}</p>
                    </div>
                    <a
                      className="experience-link"
                      href={item.href}
                      rel="noreferrer"
                      target="_blank"
                    >
                      Company site <ArrowIcon />
                    </a>
                  </div>
                  <p className="experience-intro">{item.intro}</p>
                  <ul className="highlight-list">
                    {item.highlights.map((highlight) => (
                      <li key={highlight}>{highlight}</li>
                    ))}
                  </ul>
                </div>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="about-title" className="about-section section-wrap" id="about">
          <div className="about-intro">
            <p className="eyebrow">CAPABILITIES &amp; CREDENTIALS</p>
            <h2 id="about-title">Tools are useful. Good judgment is the craft.</h2>
            <p>
              I work across product, application, and infrastructure layers,
              with a bias toward explainable systems and observable outcomes.
            </p>
            <span className="about-signature">Daniel Wilson <i>—</i> Engineer</span>
          </div>
          <div className="capability-list">
            {capabilities.map((group, index) => (
              <div className="capability-row" key={group.title}>
                <span className="capability-index">0{index + 1}</span>
                <h3>{group.title}</h3>
                <ul className="tag-list">
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <div className="credential-grid">
            {credentials.map((credential) => (
              <a
                className="credential-card"
                href={credential.href}
                key={credential.title}
                rel="noreferrer"
                target="_blank"
              >
                <span className="eyebrow">{credential.issuer}</span>
                <h3>{credential.title}</h3>
                <p>{credential.detail}</p>
                <span aria-hidden="true" className="credential-arrow">
                  <ArrowIcon />
                </span>
              </a>
            ))}
          </div>
        </section>

        <section aria-labelledby="writing-title" className="writing-section section-wrap" id="writing">
          <SectionHeading
            id="writing-title"
            eyebrow="ENGINEERING NOTES"
            title="Thinking out loud about the work."
            aside="Notes on building dependable products, useful systems, and better ways to collaborate."
          />
          <div className="writing-list">
            {writing.map((article, index) => (
              <article className="writing-card" key={article.title}>
                <span className="writing-number">0{index + 1}</span>
                <div className="writing-copy">
                  <div className="writing-meta">
                    <span>{article.date}</span>
                    <span>{article.readTime} READ</span>
                  </div>
                  <h3>{article.title}</h3>
                  <p>{article.summary}</p>
                </div>
                <span aria-hidden="true" className="writing-arrow">
                  <ArrowIcon />
                </span>
              </article>
            ))}
          </div>
        </section>

        <section aria-labelledby="contact-title" className="contact-section section-wrap" id="contact">
          <div className="contact-orb" aria-hidden="true" />
          <p className="eyebrow">NEXT STEP</p>
          <h2 id="contact-title">Building something that needs a steady hand?</h2>
          <p className="contact-copy">
            I&apos;m based in Redlands, California, and open to remote or hybrid
            full-time roles.
          </p>
          <a className="button button-light" href="mailto:hello@example.com">
            Start a conversation <ArrowIcon />
          </a>
          <span className="contact-note">Replace hello@example.com with your preferred contact email.</span>
        </section>
      </div>

      <footer className="site-footer section-wrap">
        <a className="wordmark" href="#top">
          <span className="wordmark-mark">DW</span>
          <span>Daniel Wilson</span>
        </a>
        <p>Designed with care. Built for the long run.</p>
        <a href="#top">Back to top ↑</a>
        <span className="footer-year">© 2026</span>
      </footer>
    </main>
  );
}
