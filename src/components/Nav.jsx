import { NavLink } from 'react-router-dom'

const s = {
  nav: {
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'space-between',
    padding: '1.2rem 3rem',
    borderBottom: '1px solid rgba(26,23,20,0.08)',
    background: 'rgba(250,247,244,0.92)',
    backdropFilter: 'blur(12px)',
    WebkitBackdropFilter: 'blur(12px)',
    position: 'sticky',
    top: 0,
    zIndex: 100,
  },
  logoWrap: {
    display: 'flex',
    alignItems: 'center',
    gap: '10px',
    textDecoration: 'none',
  },
  logoBadge: {
    width: '34px',
    height: '34px',
    borderRadius: '10px',
    background: 'var(--accent)',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    color: '#fff',
    fontFamily: 'var(--font-serif)',
    fontWeight: 600,
    fontSize: '1rem',
    letterSpacing: '0.02em',
    flexShrink: 0,
  },
  links: {
    display: 'flex',
    gap: '0.25rem',
    alignItems: 'center',
  },
  resumeBtn: {
    fontSize: '13px',
    letterSpacing: '0.04em',
    color: 'var(--text-muted)',
    fontWeight: 400,
    padding: '6px 14px',
    borderRadius: 'var(--radius-pill)',
    background: 'transparent',
    border: '1px solid transparent',
    cursor: 'pointer',
    transition: 'all 0.2s',
    display: 'flex',
    alignItems: 'center',
    gap: '4px',
    fontFamily: 'var(--font-sans)',
  },
}

const linkStyle = ({ isActive }) => ({
  fontSize: '13px',
  letterSpacing: '0.04em',
  color: isActive ? 'var(--accent)' : 'var(--text-muted)',
  fontWeight: isActive ? 600 : 400,
  textDecoration: 'none',
  padding: '6px 14px',
  borderRadius: 'var(--radius-pill)',
  background: isActive ? 'var(--accent-light)' : 'transparent',
  border: isActive ? '1px solid var(--border-accent)' : '1px solid transparent',
  transition: 'all 0.2s',
})

export default function Nav() {
  return (
    <nav style={s.nav}>
      <NavLink to="/" style={s.logoWrap}>
        <div style={s.logoBadge}>MC</div>
      </NavLink>
      <div style={s.links}>
        <NavLink to="/" end style={linkStyle}>Home</NavLink>
        <NavLink to="/experience" style={linkStyle}>Experience</NavLink>
        <NavLink to="/engineering" style={linkStyle}>Projects</NavLink>
        <a
          href="/marie_cho_resume_swe.pdf"
          download="marie_cho_resume_swe.pdf"
          style={s.resumeBtn}
          onMouseEnter={e => {
            e.currentTarget.style.color = 'var(--accent)'
            e.currentTarget.style.background = 'var(--accent-light)'
            e.currentTarget.style.border = '1px solid var(--border-accent)'
          }}
          onMouseLeave={e => {
            e.currentTarget.style.color = 'var(--text-muted)'
            e.currentTarget.style.background = 'transparent'
            e.currentTarget.style.border = '1px solid transparent'
          }}
        >
          Resume ↓
        </a>
      </div>
    </nav>
  )
}
