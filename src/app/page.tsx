import Image from "next/image";

type ProjectArt =
  | "faultline"
  | "mallace"
  | "forgeloop"
  | "truss"
  | "hive"
  | "pinleads"
  | "puzzld"
  | "research";

const projects: {
  number: string;
  category: string;
  name: string;
  description: string;
  stack: string[];
  href: string;
  art: ProjectArt;
}[] = [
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

function ProjectPreview({ art }: { art: ProjectArt }) {
  switch (art) {
    case "faultline":
      return (
        <div className="art-window preview-faultline">
          <div className="preview-topbar">
            <b>faultline</b>
            <span>Incidents</span>
            <span>Services</span>
            <i>DW</i>
          </div>
          <div className="preview-layout">
            <aside className="preview-rail">
              <b>Workspace</b>
              <span>Overview</span>
              <strong>Incidents <em>3</em></strong>
              <span>Runbooks</span>
              <span>Services</span>
            </aside>
            <div className="preview-main">
              <span className="preview-kicker">INCIDENT / INC-284</span>
              <h4>Checkout latency elevated</h4>
              <div className="preview-alert">
                <b>SEV 2</b>
                <span>Investigating · 12 min</span>
                <span>● Live</span>
              </div>
              <div className="preview-columns">
                <div className="preview-panel">
                  <b>Evidence timeline</b>
                  <span>
                    Deploy <strong>api v2.18.0</strong>
                    <small>4 min ago</small>
                  </span>
                  <span>
                    p95 latency <strong>1,842 ms</strong>
                    <small>6 min ago</small>
                  </span>
                </div>
                <div className="preview-panel">
                  <b>Verified sources</b>
                  <span>✓ <strong>3 logs linked</strong></span>
                  <span>✓ <strong>2 commits checked</strong></span>
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    case "mallace":
      return (
        <div className="art-window preview-mallace">
          <div className="preview-topbar">
            <b>mallace <i>SECURITY</i></b>
            <span>Overview</span>
            <strong>Findings</strong>
            <span>Projects</span>
            <em>DW</em>
          </div>
          <div className="preview-main">
            <span className="preview-kicker">REPOSITORY / CHECKOUT-API</span>
            <h4>Security findings</h4>
            <div className="preview-columns">
              <div className="preview-panel preview-score">
                <span>SECURITY SCORE</span>
                <b>92<small>/100</small></b>
                <em>↑ 14 this week</em>
                <div className="preview-meter"><i /></div>
              </div>
              <div className="preview-panel preview-findings">
                <b>Needs attention <small>3 findings</small></b>
                <span>
                  <i>CRITICAL</i>
                  <strong>SQL injection in search</strong>
                  <small>src/search.py · line 84</small>
                </span>
                <span>
                  <i>HIGH</i>
                  <strong>Unvalidated redirect</strong>
                  <small>src/auth.py · line 39</small>
                </span>
              </div>
            </div>
            <div className="preview-review">
              ✓ <b>Patch ready for review</b>
              <span>2 regression tests passing</span>
              <em>Review diff →</em>
            </div>
          </div>
        </div>
      );
    case "forgeloop":
      return (
        <div className="art-window preview-forgeloop">
          <div className="preview-topbar">
            <b>ForgeLoop</b>
            <span>Projects</span>
            <strong>Runs</strong>
            <span>Agents</span>
            <em>+ New run</em>
          </div>
          <div className="preview-main">
            <div className="preview-titleline">
              <div>
                <span className="preview-kicker">CHECKOUT API / RUN #128</span>
                <h4>Improve checkout reliability</h4>
              </div>
              <b className="preview-status">● IN PROGRESS</b>
            </div>
            <div className="preview-board">
              <section>
                <b>QUEUED <i>1</i></b>
                <article>
                  <small>PLANNER</small>
                  <strong>Map payment flow</strong>
                  <span>Waiting for runner</span>
                </article>
              </section>
              <section>
                <b>RUNNING <i>2</i></b>
                <article>
                  <small>AGENT 01 · BACKEND</small>
                  <strong>Add retry guard</strong>
                  <span>Working · 03:42</span>
                </article>
                <article>
                  <small>AGENT 02 · TESTS</small>
                  <strong>Cover timeout case</strong>
                  <span>Working · 02:18</span>
                </article>
              </section>
              <section>
                <b>REVIEW <i>1</i></b>
                <article>
                  <small>HUMAN CHECK</small>
                  <strong>Validate patch</strong>
                  <span>Evidence attached</span>
                </article>
              </section>
            </div>
          </div>
        </div>
      );
    case "truss":
      return (
        <div className="art-window preview-truss">
          <div className="preview-topbar">
            <b>truss <i>AGENT RUNTIME</i></b>
            <span>Workspace</span>
            <strong>Providers</strong>
            <span>Tools</span>
            <em>● Runtime online</em>
          </div>
          <div className="preview-layout">
            <aside className="preview-rail">
              <b>CONFIGURATION</b>
              <strong>Model providers</strong>
              <span>Tool permissions</span>
              <span>Workspace</span>
              <span>Activity log</span>
            </aside>
            <div className="preview-main">
              <span className="preview-kicker">PROVIDERS / 03 CONNECTED</span>
              <h4>Choose a model provider</h4>
              <div className="preview-provider">
                <b>✳</b>
                <span><strong>Anthropic</strong><small>Claude Sonnet 4.5</small></span>
                <em>● Connected</em>
              </div>
              <div className="preview-provider">
                <b>◈</b>
                <span><strong>OpenAI</strong><small>GPT-5 · API key saved</small></span>
                <em>● Connected</em>
              </div>
              <div className="preview-provider">
                <b>⌘</b>
                <span><strong>Ollama</strong><small>Local models · localhost:11434</small></span>
                <em>● Local</em>
              </div>
            </div>
          </div>
        </div>
      );
    case "hive":
      return (
        <div className="art-window preview-hive">
          <div className="preview-terminalbar">
            <span>hive</span>
            <span>sessions / checkout-api</span>
            <i>− □ ×</i>
          </div>
          <div className="preview-terminal">
            <aside>
              <b>SESSIONS <i>3</i></b>
              <span>◉ <strong>fix-payment-retry</strong><small>working · 2m</small></span>
              <span>◌ <strong>add-timeout-tests</strong><small>review ready</small></span>
              <span>◉ <strong>update-readme</strong><small>working · 5m</small></span>
              <div>+ new session</div>
            </aside>
            <div className="preview-console">
              <span><i>~/checkout-api</i> git status</span>
              <b>On branch <strong>fix/payment-retry</strong></b>
              <span><i>~/checkout-api</i> cargo test</span>
              <b>running 18 tests...</b>
              <b className="terminal-success">test result: <strong>18 passed</strong> ✓</b>
              <span className="terminal-prompt">❯ <i> _</i></span>
            </div>
          </div>
        </div>
      );
    case "pinleads":
      return (
        <div className="art-window preview-pinleads">
          <div className="preview-topbar">
            <b>pinleads</b>
            <span>Discover</span>
            <strong>My leads</strong>
            <span>Campaigns</span>
            <em>JD</em>
          </div>
          <div className="preview-main">
            <div className="preview-titleline">
              <div>
                <span className="preview-kicker">LEAD WORKSPACE</span>
                <h4>Local businesses</h4>
              </div>
              <em className="preview-export">↓ Export CSV</em>
            </div>
            <div className="preview-stats">
              <span><small>TOTAL LEADS</small><b>2,481</b></span>
              <span><small>NEW THIS WEEK</small><b>+184</b></span>
              <span><small>IN CAMPAIGN</small><b>326</b></span>
            </div>
            <div className="preview-table">
              <div>
                <b>BUSINESS</b><b>CATEGORY</b><b>LOCATION</b><b>STATUS</b>
              </div>
              <span>
                <strong>Juniper &amp; Co.</strong><i>Restaurant</i>
                <i>Redlands, CA</i><em>New</em>
              </span>
              <span>
                <strong>Fieldwork Studio</strong><i>Design</i>
                <i>Riverside, CA</i><em>Contacted</em>
              </span>
              <span>
                <strong>Goodwin Dental</strong><i>Healthcare</i>
                <i>Ontario, CA</i><em>New</em>
              </span>
            </div>
          </div>
        </div>
      );
    case "puzzld":
      return (
        <div className="art-window preview-puzzld">
          <div className="preview-topbar">
            <b>puzzld <i>LEARNING STUDIO</i></b>
            <span>My activities</span>
            <strong>Worksheet maker</strong>
            <em>Save draft</em>
          </div>
          <div className="preview-worksheet">
            <div>
              <span className="preview-kicker">GRADE 4 · SCIENCE</span>
              <h4>Our solar system</h4>
              <p>Crossword puzzle · 12 words</p>
              <div className="preview-puzzle-grid">
                <i> P </i><i> L </i><i> A </i><i> N </i><i> E </i><i> T </i><i />
                <i /><i> O </i><i> R </i><i> B </i><i> I </i><i> T </i><i />
                <i /><i /><i> S </i><i> U </i><i> N </i><i /><i />
                <i /><i /><i /><i> M </i><i> O </i><i> O </i><i> N </i>
                <i /><i /><i /><i /><i /><i /><i />
                <i> S </i><i> T </i><i> A </i><i> R </i><i /><i /><i />
              </div>
            </div>
            <aside>
              <b>CLUES</b>
              <strong>Across</strong>
              <span>1. A large object that orbits a star</span>
              <span>4. The path an object takes in space</span>
              <strong>Down</strong>
              <span>2. Earth&apos;s natural satellite</span>
              <span>3. A glowing ball of gas in space</span>
              <em>✦ Ready to print</em>
            </aside>
          </div>
        </div>
      );
    case "research":
      return (
        <div className="art-window preview-research">
          <div className="preview-topbar">
            <b>ResearchOS</b>
            <span>Library</span>
            <strong>Projects</strong>
            <span>Writing</span>
            <em>＋ New project</em>
          </div>
          <div className="preview-layout">
            <aside className="preview-rail">
              <b>RESEARCH PROJECT</b>
              <strong>AI in clinical care</strong>
              <span>Questions</span>
              <span>Sources <i>12</i></span>
              <span>Evidence map</span>
              <span>Draft</span>
            </aside>
            <div className="preview-main">
              <span className="preview-kicker">RESEARCH QUESTION / 01</span>
              <h4>How does AI affect clinical decisions?</h4>
              <div className="preview-research-note">
                <b>Current synthesis</b>
                <p>
                  Decision-support systems improve consistency when clinicians
                  can inspect the evidence behind each recommendation.
                </p>
                <span>2 claims · 4 sources linked</span>
              </div>
              <div className="preview-citation">
                <b>[01]</b>
                <span>
                  <strong>Clinical decision support and trust</strong>
                  <small>Journal of Medical Systems · 2025</small>
                </span>
                <em>✓ Reviewed</em>
              </div>
              <div className="preview-citation">
                <b>[02]</b>
                <span>
                  <strong>Human oversight in medical AI</strong>
                  <small>Nature Digital Medicine · 2024</small>
                </span>
                <em>✓ Reviewed</em>
              </div>
            </div>
          </div>
        </div>
      );
  }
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
          <aside aria-label="Profile portrait" className="hero-portrait">
            <Image
              alt="Illustrated portrait of Daniel Wilson"
              className="hero-photo"
              fill
              sizes="(max-width: 640px) 82vw, (max-width: 900px) 32vw, 380px"
              src="/daniel-wilson.png"
            />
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
                  <ProjectPreview art={project.art} />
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
          <span className="contact-note">danielwilson99992026@outlook.com</span>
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
