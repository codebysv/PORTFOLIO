
import { useState } from 'react'
import {
  ArrowDown, ArrowUpRight, Menu, X, Github, Linkedin, Mail,
  Cpu, CircuitBoard, Layers3, Microchip, Terminal, Code2,
  ExternalLink, Download, MoveUpRight
} from 'lucide-react'

const projects = [
  {
    number: '01',
    category: 'RTL DESIGN · SoC',
    title: 'NEXcore',
    description: 'A modular and configurable SoC peripheral subsystem designed to simplify industrial-control hardware integration through reusable RTL architecture.',
    tags: ['Verilog / SystemVerilog', 'GPIO', 'UART', 'Timer', 'PWM'],
    status: 'IN DEVELOPMENT',
    detail: 'The planned architecture integrates GPIO, UART, programmable timers, PWM generation and a memory-mapped register interface, with scope for future interrupt-controller and SPI/I2C extensions.'
  },
  {
    number: '02',
    category: 'SEMICONDUCTOR · RESEARCH',
    title: 'FinFET Inverse Design',
    description: 'Research exploration into constraint-aware, AI-assisted FinFET parameter optimization for ultra-low-power Edge AI applications.',
    tags: ['7 nm study', 'BSIM-CMG', 'HSPICE', 'Device modeling'],
    status: 'RESEARCH / EXPLORATION',
    detail: 'The proposed workflow explores device parameters, compact-model constraints and simulation-driven evaluation. Results and validated model data will be added as the research progresses.'
  },
  {
    number: '03',
    category: 'EMBEDDED · INDUSTRIAL',
    title: 'Tiny SCADA',
    description: 'A compact industrial monitoring concept combining microcontroller-based sensing with Linux-side data handling and visualization.',
    tags: ['STM8', 'Sensors', 'Python', 'Linux'],
    status: 'PROTOTYPE / SIMULATION',
    detail: 'The system concept brings together temperature and current monitoring, motor-control elements, data acquisition and a Linux visualization layer.'
  },
  {
    number: '04',
    category: 'SOFTWARE · SYSTEMS',
    title: 'Ticket Aging & Breach Management',
    description: 'A full-stack application for tracking support tickets, SLA deadlines, ticket status and potential service-level breaches.',
    tags: ['React', 'Node.js', 'Express', 'MongoDB'],
    status: 'IMPLEMENTED',
    detail: 'Includes authentication, role-based workflows, ticket creation, SLA rule handling and periodic monitoring.'
  }
]

const expertise = [
  {
    icon: Cpu,
    title: 'Digital & RTL Design',
    desc: 'Digital logic, Verilog fundamentals, RTL architecture and FPGA design workflows.',
    skills: ['Digital Logic', 'Verilog', 'RTL Concepts', 'Vivado']
  },
  {
    icon: Microchip,
    title: 'Semiconductor Devices',
    desc: 'CMOS fundamentals, FinFET device concepts and compact-model exploration.',
    skills: ['CMOS', 'FinFET', 'BSIM-CMG', 'HSPICE exploration']
  },
  {
    icon: CircuitBoard,
    title: 'Embedded Systems',
    desc: 'Microcontroller-oriented development, interfacing, Linux and system-level thinking.',
    skills: ['C', 'Python', 'Linux', 'Sensors']
  },
  {
    icon: Layers3,
    title: 'SoC Architecture',
    desc: 'Peripheral integration, register interfaces and RISC-V-based system concepts.',
    skills: ['RISC-V', 'SoC Concepts', 'UART', 'GPIO / PWM']
  }
]

function SectionHeading({ eyebrow, title, text }) {
  return (
    <div className="section-heading">
      <span className="eyebrow">{eyebrow}</span>
      <h2>{title}</h2>
      {text && <p>{text}</p>}
    </div>
  )
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeProject, setActiveProject] = useState(null)

  const links = [
    ['About', '#about'],
    ['Expertise', '#expertise'],
    ['Projects', '#projects'],
    ['Research', '#research'],
    ['Experience', '#experience'],
    ['Contact', '#contact']
  ]

  const closeMenu = () => setMenuOpen(false)

  return (
    <>
      <div className="ambient ambient-one" />
      <div className="ambient ambient-two" />

      <header className="navbar">
        <a className="brand" href="#home" onClick={closeMenu}>
          <span className="brand-mark">SV<span>.</span></span>
          <span className="brand-label">ENGINEERING PORTFOLIO</span>
        </a>

        <button
          className="menu-toggle"
          aria-label="Toggle navigation"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          {menuOpen ? <X /> : <Menu />}
        </button>

        <nav className={menuOpen ? 'nav-links open' : 'nav-links'}>
          {links.map(([name, href]) => (
            <a key={name} href={href} onClick={closeMenu}>
              {name}
            </a>
          ))}
          <a className="nav-cta" href="#contact" onClick={closeMenu}>
            Let's connect <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <main>
        {/* HERO SECTION */}
        <section className="hero section-wrap" id="home">
          <div className="hero-copy">
            <div className="availability">
              <span className="pulse" />
              OPEN TO LEARNING · COLLABORATION · OPPORTUNITIES
            </div>

            <p className="hero-kicker">HELLO, I'M</p>

            <h1>Swathi <span>V.</span></h1>

            <h2>
              Building towards<br />
              <em>silicon-level</em> thinking.
            </h2>

            <p className="hero-description">
              Electronics & Communication Engineering student exploring
              the intersection of semiconductor technology, digital
              hardware design and embedded computing.
            </p>

            <div className="hero-actions">
              <a className="button button-primary" href="#projects">
                Explore my work <ArrowUpRight size={17} />
              </a>
              <a className="button button-ghost" href="#about">
                More about me <ArrowDown size={16} />
              </a>
            </div>

            {/* UPDATED LINKEDIN PROFILE */}
            <div className="hero-socials">
              <a
                href="https://github.com/codebysv"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Github size={17} /> GitHub
              </a>

              <a
                href="https://www.linkedin.com/in/swathi-v-ece-chennai"
                target="_blank"
                rel="noopener noreferrer"
              >
                <Linkedin size={17} /> LinkedIn
              </a>
            </div>
          </div>

          <div
            className="hero-visual"
            aria-label="Abstract semiconductor chip illustration"
          >
            <div className="visual-grid" />
            <div className="orbit orbit-a" />
            <div className="orbit orbit-b" />

            <div className="chip-wrap">
              <div className="chip-pins" />
              <div className="chip-core">
                <span className="chip-label">SV / CORE</span>
                <Microchip size={90} strokeWidth={1} />
                <span className="chip-sub">ENGINEERING THE FUTURE</span>
              </div>
            </div>

            <div className="float-tag tag-top">
              <span className="tag-dot cyan" /> RTL DESIGN
            </div>

            <div className="float-tag tag-bottom">
              <span className="tag-dot violet" /> SEMICONDUCTOR
            </div>

            <div className="coordinate">
              13°03' N&nbsp; 80°17' E<br />
              ECE · 2028
            </div>
          </div>

          <div className="hero-bottom">
            <span>01 / 07</span>
            <span className="hero-bottom-line" />
            <span>SCROLL TO EXPLORE</span>
          </div>
        </section>

        {/* FOCUS STRIP */}
        <section className="intro-strip">
          <div className="section-wrap strip-inner">
            <span>FOCUSED ON</span>
            <div>
              RTL DESIGN <i>✳</i> VLSI <i>✳</i> RISC-V <i>✳</i>
              EMBEDDED SYSTEMS <i>✳</i> SoC ARCHITECTURE
            </div>
          </div>
        </section>

        {/* ABOUT SECTION */}
        <section className="section-wrap section-block" id="about">
          <SectionHeading
            eyebrow="01 — THE ENGINEER"
            title="Curiosity, translated into circuits."
            text="An engineering journey driven by fundamentals, experimentation and the ambition to build technology from the ground up."
          />

          <div className="about-grid">
            <div className="about-main">
              <p className="lead">
                I am an Electronics and Communication Engineering student at
                <strong> Sathyabama Institute of Science and Technology</strong>,
                Chennai, with a growing focus on semiconductor and hardware engineering.
              </p>

              <p>
                My interests span digital logic, RTL design, VLSI fundamentals,
                RISC-V architecture and embedded systems. I enjoy understanding
                how individual components come together to form reliable,
                efficient systems — from device behaviour to system-level integration.
              </p>

              <p>
                Alongside technical development, I contribute to startup
                operations and product coordination at Astrixcore Semiconductors.
                I value structured problem-solving, independent learning and
                turning concepts into working prototypes.
              </p>

              <div className="about-facts">
                <div><strong>2028</strong><span>EXPECTED GRADUATION</span></div>
                <div><strong>ECE</strong><span>ENGINEERING DISCIPLINE</span></div>
                <div><strong>CHENNAI</strong><span>INDIA</span></div>
              </div>
            </div>

            <aside className="about-aside">
              <span className="mono-label">CURRENT DIRECTION</span>

              <div className="direction-line">
                <Cpu />
                <div>
                  <strong>Hardware-first mindset</strong>
                  <span>Learning the foundations of digital systems and silicon.</span>
                </div>
              </div>

              <div className="direction-line">
                <Terminal />
                <div>
                  <strong>Build, test, refine</strong>
                  <span>Connecting theory with implementation and simulation.</span>
                </div>
              </div>

              <div className="direction-line">
                <Layers3 />
                <div>
                  <strong>Systems perspective</strong>
                  <span>Exploring how architecture, hardware and software meet.</span>
                </div>
              </div>

              <div className="aside-index">SV / 001</div>
            </aside>
          </div>
        </section>

        {/* EXPERTISE SECTION */}
        <section className="section-block section-tinted" id="expertise">
          <div className="section-wrap">
            <SectionHeading
              eyebrow="02 — TECHNICAL EXPERTISE"
              title="The layers I'm exploring."
              text="A developing toolkit across digital hardware, semiconductor devices and embedded computing. Skill labels reflect current learning and practical exposure."
            />

            <div className="expertise-grid">
              {expertise.map(({ icon: Icon, title, desc, skills }, i) => (
                <article className="expertise-card" key={title}>
                  <div className="card-top">
                    <span>0{i + 1}</span>
                    <Icon size={24} />
                  </div>
                  <h3>{title}</h3>
                  <p>{desc}</p>
                  <div className="tag-list">
                    {skills.map(s => <span key={s}>{s}</span>)}
                  </div>
                </article>
              ))}
            </div>

            <div className="tools-row">
              <span className="mono-label">TOOLS & TECHNOLOGIES</span>
              <div>
                {[
                  'Xilinx Vivado', 'Linux', 'Git / GitHub', 'VS Code',
                  'HSPICE*', 'C', 'Python', 'React'
                ].map(t => <span key={t}>{t}</span>)}
              </div>
            </div>

            <p className="fine-print">
              *HSPICE and compact-model workflows are listed as areas of
              exploration; specific proficiency should be updated as experience grows.
            </p>
          </div>
        </section>

        {/* PROJECTS SECTION */}
        <section className="section-wrap section-block" id="projects">
          <SectionHeading
            eyebrow="03 — SELECTED WORK"
            title="Projects in progress. Ideas in motion."
            text="A selection of engineering and software projects. Each entry identifies its current stage so the work is represented accurately."
          />

          <div className="projects-list">
            {projects.map(p => (
              <article className="project-row" key={p.number}>
                <div className="project-number">{p.number}</div>

                <div className="project-content">
                  <div className="project-meta">
                    {p.category}
                    <span>{p.status}</span>
                  </div>

                  <h3>{p.title}</h3>
                  <p>{p.description}</p>

                  <div className="tag-list">
                    {p.tags.map(t => <span key={t}>{t}</span>)}
                  </div>

                  {activeProject === p.number && (
                    <div className="project-detail">{p.detail}</div>
                  )}
                </div>

                <button
                  className="project-open"
                  aria-label={`Toggle details for ${p.title}`}
                  onClick={() =>
                    setActiveProject(
                      activeProject === p.number ? null : p.number
                    )
                  }
                >
                  {activeProject === p.number ? <X /> : <MoveUpRight />}
                </button>
              </article>
            ))}
          </div>
        </section>

        {/* RESEARCH SECTION */}
        <section className="research-section section-block" id="research">
          <div className="section-wrap research-grid">
            <div>
              <SectionHeading
                eyebrow="04 — RESEARCH INTEREST"
                title="Exploring the device beneath the design."
                text="Semiconductor research is where device physics, compact modeling and circuit-level performance meet."
              />

              <p className="research-copy">
                My current research direction investigates constraint-aware,
                generative-AI-assisted inverse design of FinFET parameters for
                ultra-low-power Edge AI applications. The study is centred on
                understanding parameter sensitivity, model validity and
                simulation-based evaluation.
              </p>

              <a className="text-link" href="#contact">
                Discuss research collaboration <ArrowUpRight size={16} />
              </a>
            </div>

            <div className="research-panel">
              <div className="panel-header">
                <span>RESEARCH / FOCUS AREAS</span>
                <span className="panel-live"><i /> EXPLORING</span>
              </div>

              <div className="device-visual">
                <div className="device-fin fin-one" />
                <div className="device-fin fin-two" />
                <div className="device-fin fin-three" />
                <div className="device-gate" />
                <div className="device-base" />
                <span className="device-caption">FINFET / CONCEPTUAL DEVICE VIEW</span>
              </div>

              <div className="research-parameters">
                <div>
                  <span>01</span>
                  <strong>Device parameters</strong>
                  <small>Geometry & electrical characteristics</small>
                </div>
                <div>
                  <span>02</span>
                  <strong>Compact modeling</strong>
                  <small>BSIM-CMG model exploration</small>
                </div>
                <div>
                  <span>03</span>
                  <strong>Simulation workflow</strong>
                  <small>HSPICE-based evaluation</small>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* EXPERIENCE SECTION */}
        <section className="section-wrap section-block" id="experience">
          <SectionHeading
            eyebrow="05 — LEADERSHIP & EXPERIENCE"
            title="Engineering is also execution."
            text="Contributing to the coordination and operational side of a semiconductor startup while developing technical depth."
          />

          <div className="experience-card">
            <div className="experience-date">STARTUP · SEMICONDUCTOR</div>

            <div className="experience-body">
              <span className="experience-label">
                ASTRIXCORE SEMICONDUCTORS PRIVATE LIMITED
              </span>

              <h3>Director – Production & External Affairs</h3>

              <p>
                Contributing to operational planning, engineering-team
                coordination, documentation and external communication in a
                startup working towards customizable RISC-V-based SoC solutions
                for industrial applications.
              </p>

              <ul>
                <li>Coordinate team activities, timelines and project execution.</li>
                <li>Support product-development planning and operational documentation.</li>
                <li>Facilitate external communication and collaboration initiatives.</li>
              </ul>
            </div>

            <div className="experience-mark">A<span>.</span></div>
          </div>
        </section>

        {/* EDUCATION SECTION */}
        <section className="education-band">
          <div className="section-wrap education-inner">
            <div>
              <span className="eyebrow">06 — EDUCATION</span>
              <h2>Grounded in engineering fundamentals.</h2>
            </div>

            <div className="education-detail">
              <span className="mono-label">2024 — 2028 · EXPECTED</span>
              <h3>Bachelor of Engineering</h3>
              <p>Electronics and Communication Engineering</p>
              <strong>Sathyabama Institute of Science and Technology</strong>
              <span>Chennai, India</span>
            </div>
          </div>
        </section>

        {/* CONTACT SECTION */}
       
{/* CONTACT SECTION */}
<section className="section-wrap contact-section" id="contact">
  <div className="contact-glow" />

  <span className="eyebrow">07 — CONTACT</span>

  <h2>
    Let's build what<br />
    <em>comes next.</em>
  </h2>

  <p>
    Open to meaningful conversations around semiconductor engineering,
    RTL design, embedded systems, research and technical collaboration.
  </p>

  <div className="contact-actions">
    <a
      className="button button-primary"
      href="mailto:swathi.ecestudent@gmail.com"
    >
      <Mail size={17} /> Email me <ArrowUpRight size={16} />
    </a>

    <a
      className="button button-ghost"
      href="https://github.com/codebysv"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Github size={17} /> GitHub <ExternalLink size={14} />
    </a>
  </div>

  <div className="contact-links">
    <a href="mailto:swathi.ecestudent@gmail.com">
      <Mail /> swathi.ecestudent@gmail.com
    </a>

    <a
      href="https://github.com/codebysv"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Github /> github.com/codebysv
    </a>

    <a
      href="https://www.linkedin.com/in/swathi-v-ece-chennai"
      target="_blank"
      rel="noopener noreferrer"
    >
      <Linkedin /> linkedin.com/in/swathi-v-ece-chennai
    </a>
  </div>
</section>

      </main>

      {/* FOOTER */}
      <footer className="footer">
        <div className="section-wrap footer-inner">
          <a className="brand" href="#home">
            <span className="brand-mark">SV<span>.</span></span>
          </a>

          <span>DESIGNED TO LEARN. BUILT TO ENGINEER.</span>
          <span>© {new Date().getFullYear()} SWATHI V</span>
        </div>
      </footer>
    </>
  )
}

export default App
