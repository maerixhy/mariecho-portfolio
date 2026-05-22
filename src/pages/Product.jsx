const projects = [
  {
    name: 'Amazon: 90-Day HR Navigator Intervention',
    date: 'Spring 2026',
    stack: ['Product Strategy', 'Python/NLP', 'Data Analysis', 'User Research', 'GTM Strategy'],
    bullets: [
      'Synthesized 135+ employee reviews and transcripts using Python NLP, identifying 3 attrition themes driving 150% annual turnover',
      'Mapped friction across 2 data sources and 3 workforce themes via root cause analysis, tracing HR system failures to operating model gaps',
      'Segmented 5 workforce cohorts via priority scoring, pinpointing highest-risk group and designing a 90-day pilot rollout intervention',
      'Delivered executive pitch recommending HR Navigator program targeting the $4K-per-hire replacement cost across 175 US FCs',
    ],
    metrics: [
      { val: '135+', label: 'Reviews analyzed' },
      { val: '150%', label: 'Annual turnover' },
      { val: '5', label: 'Cohorts segmented' },
      { val: '175', label: 'US FCs targeted' },
    ],
    github: 'https://docs.google.com/document/d/1MiOLYfPvoXjh48SMEQ_Ds3FnhTByvXRVxKh4ZBSD9Dc/edit?usp=sharing',
    linkLabel: 'Case Study ↗',
  },
  {
    name: 'BeReal: Real Challenge Feature Proposal',
    date: 'Spring 2026',
    stack: ['Product Strategy', 'User Research', 'Competitive Analysis', 'Figma', 'PRD'],
    bullets: [
      'Mapped a 6-stage user journey and benchmarked 4 competitors, identifying retention gaps behind a 60% MAU decline',
      'Produced a PRD, 10-screen prototype, and RICE-scored roadmap across 7 feature ideas to address content fatigue for 40M+ users',
      'Facilitated a 7-person focus group, analyzing 35+ quotes to deliver a report backed by a 3.9/5 authenticity and 80% retention signal',
      'Pitched a data-backed feature recommendation synthesizing user research, competitive benchmarking, and focus group findings to a product team audience',
    ],
    metrics: [
      { val: '40M+', label: 'Users targeted' },
      { val: '80%', label: 'Retention signal' },
      { val: '7', label: 'Features RICE-scored' },
      { val: '3.9/5', label: 'Authenticity score' },
    ],
    github: 'https://docs.google.com/document/d/1g7C0Jw-drpAed0UI-KJ3DdHBBcn-kHn4Uso34Gqsswg/edit?usp=sharing',
    linkLabel: 'Case Study ↗',
  },
  {
    name: 'iDetect',
    date: 'Spring 2026',
    stack: ['Product Strategy', 'Figma', 'User Research', 'Agile/Scrum', 'Healthcare Tech'],
    bullets: [
      'Conducted 8 user interviews with nurses and clinicians to surface key workflow pain points, synthesizing findings into 3 core personas',
      'Performed competitive analysis across 5 remote patient monitoring platforms, identifying differentiation opportunities in wound-specific AI detection',
      'Authored a full PRD with 30+ user stories across imaging, patient tracking, provider alerts, and data export, aligning 14 cross-functional contributors',
      'Collaborated closely with engineering and design to scope MVP, define Bluetooth VNA integration requirements, and validate HIPAA-compliant cloud storage architecture',
    ],
    metrics: [
      { val: '8', label: 'User interviews' },
      { val: '5', label: 'Competitors benchmarked' },
      { val: '30+', label: 'User stories' },
      { val: '14', label: 'Team members' },
    ],
    github: 'https://github.com/AshwinP10/LLS',
  },
  {
    name: 'UT Marketplace',
    date: 'Fall 2025 – Present',
    stack: ['Product Strategy', 'Agile/Scrum', 'Figma', 'Roadmapping', 'User Research'],
    bullets: [
      'Drove a team of 12 to build a UT-backed marketplace platform for 40K+ students supporting listing, search, and messaging services',
      'Launched website reaching 1.2K+ listings, 3.5K+ buyer–seller messages, and 65% successful transactions in the first three months',
      'Defined product requirements and prioritized 60+ user stories across 20+ features, balancing scalability, feasibility, and impact',
      'Shaped platform architecture across three core databases and 20+ API endpoints to support six backend services and operations',
    ],
    metrics: [
      { val: '1.2K+', label: 'Listings' },
      { val: '65%', label: 'Transactions' },
      { val: '40K+', label: 'Students' },
      { val: '3.5K+', label: 'Messages' },
    ],
    github: 'https://github.com/maerixhy',
  },
]

const s = {
  page: { padding: '4rem 5vw 6rem', minHeight: 'calc(100vh - 65px)' },
  header: { marginBottom: '3rem', textAlign: 'center' },
  title: {
    fontFamily: 'var(--font-serif)',
    fontSize: 'clamp(2.4rem, 5vw, 3.4rem)',
    fontWeight: 600,
    lineHeight: 1.05,
    marginBottom: '0.5rem',
    color: 'var(--text)',
  },
  titleAccent: { color: 'var(--accent)', fontStyle: 'italic', fontWeight: 400 },
  sub: { fontSize: '14px', color: 'var(--text-light)', letterSpacing: '0.02em' },
  list: {
    display: 'flex',
    flexDirection: 'column',
    gap: '1.25rem',
    maxWidth: '760px',
    margin: '0 auto',
  },
  card: {
    padding: '1.75rem',
    border: '1px solid var(--border)',
    borderRadius: 'var(--radius)',
    background: 'var(--bg-card)',
    boxShadow: 'var(--shadow-sm)',
    display: 'flex',
    flexDirection: 'column',
    gap: '1rem',
    transition: 'box-shadow 0.2s, border-color 0.2s, transform 0.2s',
  },
  cardHeader: {
    display: 'flex',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: '0.75rem',
  },
  cardName: {
    fontFamily: 'var(--font-sans)',
    fontSize: '1rem',
    fontWeight: 700,
    color: 'var(--text)',
    lineHeight: 1.25,
    flex: 1,
  },
  dateBadge: {
    fontSize: '11px',
    color: 'var(--accent)',
    fontWeight: 600,
    letterSpacing: '0.04em',
    background: 'var(--accent-light)',
    padding: '3px 10px',
    borderRadius: 'var(--radius-pill)',
    border: '1px solid var(--border-accent)',
    whiteSpace: 'nowrap',
    flexShrink: 0,
  },
  bullets: { margin: 0, padding: 0, listStyle: 'none', flex: 1 },
  bullet: {
    fontSize: '13px',
    lineHeight: 1.7,
    color: 'var(--text-muted)',
    paddingLeft: '1.1rem',
    position: 'relative',
    marginBottom: '0.2rem',
  },
  bulletDot: {
    position: 'absolute',
    left: 0,
    top: '8px',
    width: '5px',
    height: '5px',
    borderRadius: '50%',
    background: 'var(--accent)',
    opacity: 0.5,
  },
  cardFooter: {
    display: 'flex',
    flexDirection: 'column',
    gap: '0.75rem',
    paddingTop: '0.75rem',
    borderTop: '1px solid var(--border)',
    marginTop: 'auto',
  },
  metricsRow: {
    display: 'flex',
    gap: '1.25rem',
    flexWrap: 'wrap',
  },
  metric: { display: 'flex', flexDirection: 'column', gap: '2px' },
  metricVal: {
    fontFamily: 'var(--font-serif)',
    fontSize: '1.35rem',
    fontWeight: 600,
    color: 'var(--accent)',
    lineHeight: 1.1,
  },
  metricLabel: {
    fontSize: '10px',
    color: 'var(--text-light)',
    textTransform: 'uppercase',
    letterSpacing: '0.07em',
    fontWeight: 500,
  },
  tagsGithubRow: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: '0.5rem',
    flexWrap: 'wrap',
  },
  stack: { display: 'flex', flexWrap: 'wrap', gap: '0.4rem' },
  stackTag: {
    fontSize: '11px',
    padding: '3px 10px',
    background: 'rgba(26,23,20,0.05)',
    borderRadius: 'var(--radius-pill)',
    color: 'var(--text-light)',
    fontWeight: 500,
  },
  githubLink: {
    display: 'inline-flex',
    alignItems: 'center',
    gap: '4px',
    fontSize: '12px',
    fontWeight: 600,
    color: 'var(--accent)',
    border: '1.5px solid var(--border-accent)',
    padding: '5px 13px',
    borderRadius: 'var(--radius-pill)',
    textDecoration: 'none',
    background: 'transparent',
    transition: 'background 0.15s',
    whiteSpace: 'nowrap',
  },
}

function ProjectCard({ p }) {
  return (
    <div
      style={s.card}
      onMouseEnter={e => {
        e.currentTarget.style.boxShadow = 'var(--shadow-hover)'
        e.currentTarget.style.borderColor = 'var(--border-accent)'
        e.currentTarget.style.transform = 'translateY(-3px)'
      }}
      onMouseLeave={e => {
        e.currentTarget.style.boxShadow = 'var(--shadow-sm)'
        e.currentTarget.style.borderColor = 'var(--border)'
        e.currentTarget.style.transform = 'translateY(0)'
      }}
    >
      <div style={s.cardHeader}>
        <span style={s.cardName}>{p.name}</span>
        <span style={s.dateBadge}>{p.date}</span>
      </div>

      <ul style={s.bullets}>
        {p.bullets.map((b, i) => (
          <li key={i} style={s.bullet}>
            <span style={s.bulletDot} />
            {b}
          </li>
        ))}
      </ul>

      <div style={s.cardFooter}>
        <div style={s.metricsRow}>
          {p.metrics.map((m, i) => (
            <div key={i} style={s.metric}>
              <span style={s.metricVal}>{m.val}</span>
              <span style={s.metricLabel}>{m.label}</span>
            </div>
          ))}
        </div>
        <div style={s.tagsGithubRow}>
          <div style={s.stack}>
            {p.stack.map(t => <span key={t} style={s.stackTag}>{t}</span>)}
          </div>
          {p.github && (
            <a
              href={p.github}
              target="_blank"
              rel="noreferrer"
              style={s.githubLink}
              onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent-light)' }}
              onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
            >
              {p.linkLabel || 'GitHub ↗'}
            </a>
          )}
        </div>
      </div>
    </div>
  )
}

export default function Product() {
  return (
    <div style={s.page}>
      <div style={s.header}>
        <h2 style={s.title}>
          Problems I've <em style={s.titleAccent}>solved</em>
        </h2>
        <p style={s.sub}>Roadmaps, strategy, and products shipped end to end.</p>
        <a
          href="/marie_cho_resume_pm.pdf"
          download="marie_cho_resume_pm.pdf"
          style={{
            display: 'inline-flex',
            alignItems: 'center',
            gap: '6px',
            marginTop: '1rem',
            fontSize: '13px',
            fontWeight: 600,
            color: 'var(--accent)',
            border: '1.5px solid var(--border-accent)',
            padding: '7px 18px',
            borderRadius: 'var(--radius-pill)',
            textDecoration: 'none',
            background: 'transparent',
            transition: 'background 0.15s',
          }}
          onMouseEnter={e => { e.currentTarget.style.background = 'var(--accent-light)' }}
          onMouseLeave={e => { e.currentTarget.style.background = 'transparent' }}
        >
          PM Resume ↓
        </a>
      </div>
      <div style={s.list}>
        {projects.map((p, i) => <ProjectCard key={i} p={p} />)}
      </div>
    </div>
  )
}
