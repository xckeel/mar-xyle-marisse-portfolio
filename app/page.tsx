import Link from 'next/link';
import Image from 'next/image';

const resumeHref = '/Mar%20Xyle%20Marisse.pdf';

const softwareTools = [
  { name: 'Microsoft Office', src: '/logos/tools/microsoft-office.png' },
  { name: 'Microsoft Teams', src: '/logos/tools/microsoft-teams.png' },
  { name: 'Google Docs', src: '/logos/tools/google-docs.png' },
  { name: 'Google Slides', src: '/logos/tools/google-slides.png' },
  { name: 'Google Sheets', src: '/logos/tools/google-sheets.png' },
  { name: 'Google Meet', src: '/logos/tools/google-meet.png' },
  { name: 'Google Calendar', src: '/logos/tools/google-calendar.png' },
  { name: 'Microsoft 365', src: '/logos/tools/microsoft-365.png' },
  { name: 'Canva', src: '/logos/tools/canva.png' },
  { name: 'Zoom', src: '/logos/tools/zoom.png' },
  { name: 'Trello', src: '/logos/tools/trello.png' },
  { name: 'Slack', src: '/logos/tools/slack.png' },
];

const aiTools = [
  { name: 'ChatGPT', src: '/logos/tools/chatgpt.svg' },
  { name: 'Microsoft Copilot', src: '/logos/tools/microsoft-copilot.svg' },
  { name: 'Google Gemini', src: '/logos/tools/google-gemini.svg' },
  { name: 'Claude', src: '/logos/tools/claude.svg' },
];

const services = [
  {
    num: '01',
    title: 'Executive & Administrative Support',
    icon: (
      <>
        <rect x="3" y="5" width="18" height="16" rx="2" />
        <path d="M8 3v4M16 3v4M3 10h18M8 14h3M8 17h6" />
      </>
    ),
    items: [
      'Calendar and schedule management',
      'Meeting and appointment coordination',
      'Email and correspondence support',
      'Document preparation and formatting',
      'File and information organization',
      'Administrative task coordination',
      'Follow-up and task tracking',
    ],
  },
  {
    num: '02',
    title: 'Meeting & Event Coordination',
    icon: (
      <>
        <path d="M4 7h16v13H4zM9 7V4h6v3M4 12h16M9 12v3M15 12v3M9 19v-1h6v1" />
      </>
    ),
    items: [
      'Meeting scheduling and coordination',
      'Internal and external event support',
      'Venue and catering coordination',
      'Guest and RSVP management',
      'Preparation of agendas and presentations',
      'Event logistics and follow-up',
      'Post-event documentation and reporting',
    ],
  },
  {
    num: '03',
    title: 'Research & Data Support',
    icon: (
      <>
        <circle cx="10.5" cy="10.5" r="6.5" />
        <path d="M15.5 15.5 21 21M10.5 7v7M7 10.5h7" />
      </>
    ),
    items: [
      'Online research and information gathering',
      'Data collection and organization',
      'Spreadsheet tracking and database maintenance',
      'CRM data updating',
      'Research documentation',
      'Literature review and information summarization',
      'Report preparation and formatting',
    ],
  },
  {
    num: '04',
    title: 'Communication & Coordination',
    icon: (
      <>
        <path d="M4 5h16v11H9l-5 4V5z" />
        <path d="M8 9h8M8 12h5" />
      </>
    ),
    items: [
      'Professional email communication',
      'Stakeholder coordination',
      'Vendor and team communication',
      'Meeting follow-ups',
      'Progress updates',
      'Cross-functional coordination',
    ],
  },
];

const roles = [
  {
    start: 'January 2021',
    end: 'August 2026',
    context:
      'Provided administrative and coordination support in a board-level environment, handling schedules, meetings, documentation, communication, and follow-up activities.',
    title: 'Secretary to the Board of Directors',
    sub: 'Executive Support Strengths Demonstrated',
    responsibilities: [
      'Coordinated and maintained complex schedules involving individuals, teams, and departments.',
      'Arranged meetings, appointments, and business activities while ensuring schedules remained organized and conflict-free.',
      'Coordinated communication between stakeholders, team members, vendors, and other parties.',
      'Prepared professional meeting materials including agendas, presentations, and supporting documents.',
      'Organized and maintained administrative files, databases, and scheduling information.',
      'Managed event and meeting logistics from initial planning through execution.',
      'Coordinated venues, catering, guest lists, RSVPs, and other event requirements.',
      'Monitored timelines, responsibilities, and follow-up tasks to ensure activities remained on track.',
      'Prepared and organized post-event documentation and reports.',
      'Served as a reliable administrative point of contact for scheduling and coordination concerns.',
    ],
    chips: [
      'Calendar Management',
      'Meeting Coordination',
      'Documentation',
      'Stakeholder Communication',
      'Event Coordination',
      'Follow-Up Management',
      'Administrative Organization',
    ],
  },
  {
    start: 'March 2019',
    end: 'December 2019',
    context:
      'Provided remote research and administrative support for a Germany-based project, assisting with data gathering, documentation, reporting, and project coordination.',
    title: 'Virtual Research Assistant',
    sub: 'Research & Administrative Strengths Demonstrated',
    responsibilities: [
      'Collected, organized, and maintained research data.',
      'Conducted online research and gathered relevant information for project requirements.',
      'Reviewed and summarized research findings and literature.',
      'Assisted in drafting, organizing, and formatting reports and research papers.',
      'Maintained project files, schedules, correspondence, and supporting documentation.',
      'Assisted with project planning and timeline coordination.',
      'Communicated project updates and relevant information to the research team.',
      'Maintained organized records while supporting project and research activities.',
    ],
    chips: [
      'Online Research',
      'Data Organization',
      'Report Preparation',
      'Documentation',
      'Project Coordination',
      'Information Management',
      'Remote Collaboration',
    ],
  },
];

const trainings = [
  { num: '01', title: 'Basic Virtual Assistant Training' },
  { num: '02', title: 'English Language Proficiency Training' },
  { num: '03', title: 'Online Bookkeeping Training using QuickBooks' },
];

const helpItems = [
  'Manage your calendar and appointments',
  'Coordinate meetings and schedules',
  'Organize files, documents, and information',
  'Prepare presentations, reports, and business documents',
  'Conduct online research and compile findings',
  'Maintain spreadsheets, databases, and CRM information',
  'Coordinate events, meetings, and logistics',
  'Handle follow-ups and administrative tasks',
  'Communicate with clients, vendors, and team members',
  'Keep daily administrative operations organized',
];

const contactCards = [
  {
    label: 'Email',
    value: 'xylemarisse@gmail.com',
    href: 'mailto:xylemarisse@gmail.com',
    external: false,
  },
  {
    label: 'Phone / WhatsApp',
    value: '+63 975 283 8940',
    href: 'tel:+639752838940',
    external: false,
  },
  {
    label: 'LinkedIn',
    value: '/mar-xyle-marisse-valenton-347a91160/',
    href: 'https://www.linkedin.com/in/mar-xyle-marisse-valenton-347a91160/',
    external: true,
  },
];

export default function Home() {
  return (
    <main id="main">
      {/* ================= HERO ================= */}
      <section className="hero" id="home">
        <div className="hero__grid" aria-hidden="true" />
        <div className="container hero__inner">
          <div className="hero__copy">
            <p className="eyebrow">
              <span className="eyebrow__dot" /> Administrative &amp; Operations Support{' '}
              <span className="eyebrow__sep">/</span> Remote · Philippines
            </p>

            <h1 className="hero__title">
              <span>Running the details.</span>
              <span className="hero__title--italic">Protecting your focus.</span>
            </h1>

            <p className="hero__lead">
              I&apos;m Mar Xyle Marisse Bacas - Valenton— a Virtual Executive Assistant who keeps schedules, documents,
              communication and follow-ups in perfect order, so the people I support can give their
              attention to the decisions that matter.
            </p>

            <div className="hero__actions">
              <Link href="#contact" className="btn btn--dark">
                Start a conversation <span aria-hidden="true">↗</span>
              </Link>
              <a href={resumeHref} target="_blank" rel="noopener" className="btn btn--ghost">
                View résumé <span aria-hidden="true">↓</span>
              </a>
            </div>

            <ul className="hero__meta" aria-label="At a glance">
              <li>
                <strong>2021—2026</strong>
                <span>Board-level support</span>
              </li>
              <li>
                <strong>2019</strong>
                <span>Research &amp; admin</span>
              </li>
              <li>
                <strong>03</strong>
                <span>Professional trainings</span>
              </li>
            </ul>
          </div>

          <aside className="hero__card" aria-label="Professional profile card">
            <div className="card__corner card__corner--tl" aria-hidden="true" />
            <div className="card__corner card__corner--br" aria-hidden="true" />
            <div className="card__top">
              <span className="card__label">PROFILE / 001</span>
              <span className="card__status">
                <i /> Open to engagements
              </span>
            </div>

            <div className="card__portrait">
              <Image
                src="/profile-photo.jpg"
                alt="Mar Xyle Marisse"
                fill
                sizes="112px"
                priority
                style={{ objectFit: 'cover', objectPosition: '50% 20%' }}
              />
              <span className="card__portrait-ring" aria-hidden="true" />
            </div>

            <p className="card__name">Mar Xyle Marisse Bacas - Valenton</p>
            <p className="card__title">
              Virtual Executive Assistant
              <br />
              Administrative &amp; Operations Support
            </p>

            <div className="card__rule" />

            <dl className="card__facts">
              <div>
                <dt>Focus</dt>
                <dd>Executive &amp; administrative support</dd>
              </div>
              <div>
                <dt>Strengths</dt>
                <dd>Organization · Discretion · Follow-through</dd>
              </div>
              <div>
                <dt>Toolsets</dt>
                <dd>Software Tools · AI Tools · Logistics</dd>
              </div>
            </dl>

            <div className="card__bottom">
              <span>xylemarisse@gmail.com</span>
              <span>+63 975 283 8940</span>
            </div>
          </aside>
        </div>

        <Link href="#profile" className="scroll-hint" aria-label="Scroll to profile">
          <span>Scroll</span>
          <span className="scroll-hint__line" />
        </Link>
      </section>

      {/* ================= PROFILE ================= */}
      <section className="section section--paper" id="profile">
        <div className="container">
          <div className="section-head reveal">
            <span className="section-head__num">01</span>
            <div>
              <p className="section-kicker">The professional behind the work</p>
              <h2 className="section-title">
                A steady hand
                <br />
                <em>behind the scenes.</em>
              </h2>
            </div>
          </div>

          <div className="profile-grid">
            <div className="profile-aside reveal">
              <div className="pull-mark" aria-hidden="true">
                “
              </div>
              <p className="profile-aside__quote">
                Reliable support is not about being seen. It&apos;s about everything running smoothly
                because someone was paying attention.
              </p>
              <div className="sig" aria-hidden="true">
                Mar Xyle Marisse
              </div>
            </div>

            <div className="profile-body reveal">
              <p className="lead">
                Detail-oriented and highly organized Virtual Executive Assistant with professional
                experience supporting senior leadership, coordinating schedules and meetings, managing
                documents and administrative workflows, conducting research, and maintaining accurate
                records.
              </p>
              <p>
                Experienced in serving as a reliable point of contact between executives, teams,
                stakeholders, and external partners. Skilled at handling multiple priorities,
                coordinating time-sensitive activities, preparing professional documents, and keeping
                information organized and accessible.
              </p>
              <p>
                With experience as a Secretary to the Board of Directors and Virtual Research Assistant,
                I bring a combination of executive support, research, communication, documentation, and
                project coordination skills to help clients stay organized, productive, and focused on
                high-priority work.
              </p>

              <div className="values" role="list" aria-label="Core values">
                <span role="listitem">Organized</span>
                <span role="listitem">Reliable</span>
                <span role="listitem">Proactive</span>
                <span role="listitem">Detail-Oriented</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= SERVICES ================= */}
      <section className="section section--ink" id="services">
        <div className="container">
          <div className="section-head section-head--light reveal">
            <span className="section-head__num">02</span>
            <div>
              <p className="section-kicker">Core executive assistant services</p>
              <h2 className="section-title">
                What I take
                <br />
                <em>off your plate.</em>
              </h2>
            </div>
            <p className="section-head__note">Four disciplines, one standard: calm, accurate, and on time.</p>
          </div>

          <div className="services-grid">
            {services.map((service) => (
              <article className="service reveal" key={service.num}>
                <div className="service__top">
                  <span className="service__num">{service.num}</span>
                  <svg viewBox="0 0 24 24" aria-hidden="true">
                    {service.icon}
                  </svg>
                </div>
                <h3>{service.title}</h3>
                <ul>
                  {service.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>

          <div className="toolbelt reveal">
            <span className="toolbelt__label">Working toolkit</span>
            <div className="toolbelt__content">
              <div className="toolbelt__group">
                <h3 className="toolbelt__heading">Software tools</h3>
                <ul className="toolbelt__logos" aria-label="Software tools">
                  {softwareTools.map((tool) => (
                    <li className="toolbelt__logo" key={tool.name}>
                      <span className="toolbelt__mark">
                        <Image src={tool.src} alt="" fill sizes="100px" unoptimized />
                      </span>
                      <span className="toolbelt__name">{tool.name}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="toolbelt__group">
                <h3 className="toolbelt__heading">AI tools</h3>
                <ul className="toolbelt__logos" aria-label="AI tools">
                  {aiTools.map((tool) => (
                    <li className="toolbelt__logo" key={tool.name}>
                      <span className="toolbelt__mark">
                        <Image src={tool.src} alt="" fill sizes="100px" unoptimized />
                      </span>
                      <span className="toolbelt__name">{tool.name}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="toolbelt__tags" aria-label="Additional skills">
                <span>Logistics</span>
                <span>Documentation</span>
                <span>CRM Maintenance</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= EXPERIENCE ================= */}
      <section className="section section--paper" id="experience">
        <div className="container">
          <div className="section-head reveal">
            <span className="section-head__num">03</span>
            <div>
              <p className="section-kicker">Professional experience</p>
              <h2 className="section-title">
                Where I&apos;ve made
                <br />
                <em>an impact.</em>
              </h2>
            </div>
          </div>

          <div className="timeline">
            {roles.map((role) => (
              <article className="role reveal" key={role.title}>
                <div className="role__date">
                  <span>{role.start}</span>
                  <span className="role__dash" />
                  <span>{role.end}</span>
                </div>
                <div className="role__body">
                  <p className="role__context">{role.context}</p>
                  <h3>{role.title}</h3>
                  <p className="role__sub">{role.sub}</p>
                  <ul className="role__list">
                    {role.responsibilities.map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                  <div className="chips">
                    {role.chips.map((chip) => (
                      <span key={chip}>{chip}</span>
                    ))}
                  </div>
                </div>
              </article>
            ))}
          </div>

          <div className="org-band reveal">
            <span className="org-band__label">Organizations</span>
            <div className="org-band__logos">
              <div className="org-logo org-logo--forest">
                <Image
                  src="/logos/forest-foundation.png"
                  alt="Forest Foundation Philippines"
                  fill
                  sizes="240px"
                  style={{ objectFit: 'contain' }}
                />
              </div>
              <div className="org-logo org-logo--oic">
                <Image
                  src="/logos/oic-logo.png"
                  alt="Oro Integrated Cooperative"
                  fill
                  sizes="240px"
                  style={{ objectFit: 'cover', objectPosition: '50% 52%' }}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ================= TRAINING ================= */}
      <section className="section section--tint" id="training">
        <div className="container">
          <div className="section-head reveal">
            <span className="section-head__num">04</span>
            <div>
              <p className="section-kicker">Professional development</p>
              <h2 className="section-title">
                Sharpening
                <br />
                <em>the craft.</em>
              </h2>
            </div>
            <p className="section-head__note">Continuous learning, applied to the work that matters.</p>
          </div>

          <div className="training-grid">
            {trainings.map((training) => (
              <article className="training reveal" key={training.num}>
                <span className="training__num">{training.num}</span>
                <h3>{training.title}</h3>
                <p className="training__provider">Clairvoyance Virtual Training</p>
                <p className="training__date">February 2026</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ================= VALUE ================= */}
      <section className="value" aria-label="Professional value">
        <div className="container value__inner reveal">
          <span className="value__quote" aria-hidden="true">
            “
          </span>
          <p className="value__text">
            I help executives and businesses reduce administrative workload by keeping schedules,
            information, documents, communications, and follow-up tasks organized —{' '}
            <em>
              allowing them to spend more time focusing on important business decisions and priorities.
            </em>
          </p>
          <div className="value__foot">
            <span>Professional Value</span>
            <span className="value__line" />
            <span>Organized · Reliable · Proactive · Detail-Oriented</span>
          </div>
        </div>
      </section>

      {/* ================= PARTNERSHIP ================= */}
      <section className="section section--paper" id="partnership">
        <div className="container">
          <div className="section-head reveal">
            <span className="section-head__num">05</span>
            <div>
              <p className="section-kicker">What I can help your business with</p>
              <h2 className="section-title">
                A partner for
                <br />
                <em>the everyday.</em>
              </h2>
            </div>
          </div>

          <ol className="help-list">
            {helpItems.map((item, index) => (
              <li className="reveal" key={item}>
                <span>{String(index + 1).padStart(2, '0')}</span> {item}
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* ================= CONTACT ================= */}
      <section className="section contact" id="contact">
        <div className="container contact__inner">
          <div className="contact__head reveal">
            <p className="section-kicker section-kicker--light">06 / Get in touch</p>
            <h2 className="contact__title">
              Let&apos;s make the day
              <br />
              <em>run smoother.</em>
            </h2>
            <p className="contact__lead">
              If you need organized, reliable executive support — thoughtful planning, clear
              communication, and consistent follow-through — I&apos;d be glad to hear from you.
            </p>
          </div>

          <div className="contact__cards">
            {contactCards.map((card) => (
              <a
                key={card.label}
                href={card.href}
                className="contact-card reveal"
                target={card.external ? '_blank' : undefined}
                rel={card.external ? 'noopener' : undefined}
              >
                <span className="contact-card__label">{card.label}</span>
                <span className="contact-card__value">{card.value}</span>
                <span className="contact-card__arrow" aria-hidden="true">
                  ↗
                </span>
              </a>
            ))}
          </div>

          <a href="mailto:xylemarisse@gmail.com" className="btn btn--light contact__cta reveal">
            Send me a message <span aria-hidden="true">→</span>
          </a>
        </div>
      </section>
    </main>
  );
}
