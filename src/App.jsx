import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence, useInView } from 'framer-motion'
import Wizard from './Wizard.jsx'
import Icon from './Icon.jsx'
import {
  CARDS, LEVELS, ITEMS, RARITY, DIALOGUE, CONTACT,
  NAV, HERO_STATS, RESUMES,
} from './data.js'
import './App.css'

export default function App() {
  const [section, setSection] = useState('hero')

  return (
    <>
      <div className="stars" />
      <div className="scan" />

      <Nav section={section} />

      <div className="wrap">
        <HeroWatcher onEnter={setSection} />
        <Hero />
        <Watch id="work" onEnter={setSection}><Work /></Watch>
        <Watch id="map" onEnter={setSection}><WorldMap /></Watch>
        <Watch id="skills" onEnter={setSection}><Inventory /></Watch>
        <Watch id="about" onEnter={setSection}><About /></Watch>
        <Watch id="contact" onEnter={setSection}><Contact /></Watch>
        <div className="footer">// built with react + too much caffeine · © 2026 ujjwal sharma</div>
      </div>

      <Wizard section={section} />
    </>
  )
}

function HeroWatcher({ onEnter }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4 })
  useEffect(() => { if (inView) onEnter('hero') }, [inView, onEnter])
  return <div ref={ref} style={{ position: 'absolute', top: 90, height: 1, width: 1 }} />
}

function Watch({ id, onEnter, children }) {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.3 })
  useEffect(() => { if (inView) onEnter(id) }, [inView, id, onEnter])
  return <section id={id} className="sec" ref={ref}>{children}</section>
}

function SectionHead({ title, sub }) {
  return (
    <>
      <div className="shead press">{title}</div>
      <div className="ssub">{sub}</div>
    </>
  )
}

function Nav({ section }) {
  const [open, setOpen] = useState(false)
  return (
    <nav className="nav">
      <a href="#top" className="nav-logo press" onClick={() => setOpen(false)}>UJJWAL<span>.dev</span></a>
      <button className="nav-burger press" onClick={() => setOpen(o => !o)} aria-label="menu">
        {open ? '✕' : '☰'}
      </button>
      <div className={'nav-links' + (open ? ' open' : '')}>
        {NAV.map(n => (
          <a key={n.id} href={'#' + n.id}
            className={'nav-link press' + (section === n.id ? ' active' : '')}
            onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
      </div>
    </nav>
  )
}

/* ---------- HERO ---------- */
function Hero() {
  return (
    <section className="hero" id="top">
      <img className="hero-photo" src="/ujjwal-pixel.png" alt="Ujjwal Sharma" />
      <div className="greet">hi, i'm</div>
      <h1 className="press">UJJWAL <span className="y">SHARMA</span></h1>
      <div className="tag">full-stack engineer &amp; <b>founder</b></div>
      <div className="hero-stats">
        {HERO_STATS.map((s, i) => (
          <span key={s.n} className="hero-chip press">{s.n}{i < HERO_STATS.length - 1 && <span className="chip-dot">·</span>}</span>
        ))}
      </div>
      <div className="hero-cta">
        <a href="#work" className="pbtn go">▶ SEE MY WORK</a>
        <a href="#contact" className="pbtn">⤓ RESUME</a>
      </div>
      <div className="scrollhint">▼ scroll to explore ▼</div>
    </section>
  )
}

/* ---------- WORK / TRADING CARDS ---------- */
function Work() {
  return (
    <>
      <SectionHead title="WORK / COLLECTIBLE CARDS" sub="click a card to flip → full details on the back" />
      <div className="cardgrid">
        {CARDS.map((c, i) => <TradingCard key={c.name} c={c} i={i} />)}
      </div>
    </>
  )
}

function TradingCard({ c, i }) {
  const [flip, setFlip] = useState(false)
  const ref = useRef(null)
  const seen = useInView(ref, { amount: 0.4, once: true })
  return (
    <motion.div className="tcard" ref={ref}
      initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }} transition={{ duration: .4, delay: i * .08 }}
      onClick={() => setFlip(f => !f)}>
      <div className={'tinner' + (flip ? ' flip' : '')} style={{ '--accent': c.accent }}>
        <div className="tface tfront">
          {c.featured && <span className="tc-badge press">★ STARTUP</span>}
          <div className="tc-top">
            <span className="tc-name">{c.name}</span>
            <span className="tc-rar">{c.rarityLabel}</span>
          </div>
          <div className="tc-art"><Icon name={c.emblem} color={c.accent} size={70} /></div>
          <div className="tc-type">{c.type}</div>
          <div className="tc-stats">
            {c.stats.map(s => (
              <div className="tc-stat" key={s.k}>
                <span className="k">{s.k}</span>
                <div className="bar"><i style={{ width: seen ? s.v + '%' : 0 }} /></div>
              </div>
            ))}
          </div>
          <div className="tc-foot">▶ click to flip</div>
        </div>
        <div className="tface tback">
          <div className="tc-name">{c.name}</div>
          <div className="tb-desc">{c.desc}</div>
          <div className="tb-chips">{c.stack.map(s => <span key={s}>{s}</span>)}</div>
          <div className="tb-links">
            {c.links.map(l => (
              <a key={l.label} href={l.url} target="_blank" rel="noreferrer"
                onClick={e => e.stopPropagation()}>{l.label}</a>
            ))}
          </div>
          <div className="tb-flip">◀ click to flip back</div>
        </div>
      </div>
    </motion.div>
  )
}

/* ---------- EXPERIENCE / WORLD MAP ---------- */
function WorldMap() {
  const [open, setOpen] = useState(0)
  return (
    <>
      <SectionHead title="THE JOURNEY SO FAR" sub="click a level node to see what went down ↓" />
      <div className="map">
        {LEVELS.map((lvl, i) => (
          <div key={lvl.org}>
            <motion.div className={'level' + (i % 2 ? ' rev' : '')}
              initial={{ opacity: 0, x: i % 2 ? 20 : -20 }} whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, amount: 0.5 }} transition={{ duration: .4 }}
              style={{ '--accent': lvl.accent }}>
              <div className={'node' + (open === i ? ' active' : '')}
                onClick={() => setOpen(open === i ? -1 : i)}>
                <Icon name={lvl.icon} color={open === i ? '#0c0e16' : lvl.accent} size={28} />
                <span className="lv">{lvl.lv}</span>
                {i < LEVELS.length - 1 && <span className="connector" />}
              </div>
              <div className="level-info">
                <span className="r">{lvl.role}</span>
                <span className="o">{lvl.org}</span>
                <span className="d">{lvl.date}</span>
              </div>
            </motion.div>
            <AnimatePresence>
              {open === i && (
                <motion.div className="level-detail" style={{ '--accent': lvl.accent }}
                  initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }} transition={{ duration: .3 }}>
                  <div className="ld-pad">
                    <ul>{lvl.objectives.map((o, j) => <li key={j}>{o}</li>)}</ul>
                    <div className="rewards">{lvl.rewards.map(r => <span className="reward" key={r}>{r}</span>)}</div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        ))}
      </div>
    </>
  )
}

/* ---------- SKILLS / INVENTORY ---------- */
function Inventory() {
  const total = 24
  return (
    <>
      <SectionHead title="SKILLS / INVENTORY" sub="rarity = proficiency · hover an item for details" />
      <div className="bag">
        <div className="bag-top">
          <span className="bag-title press">INVENTORY</span>
          <span className="bag-count">{ITEMS.length} / {total} slots</span>
        </div>
        <div className="grid">
          {ITEMS.map(it => {
            const r = RARITY[it.rarity]
            return (
              <div className={'slot ' + it.rarity} key={it.key}>
                <Icon name={it.key} color={r.color} size={30} />
                <div className="tip">
                  <div className="t-name">{it.name}</div>
                  <span className={'t-rar ' + r.tip}>{r.label}</span>
                  <div className="t-prof">{it.prof}</div>
                  {it.used && <div className="t-used">used in: {it.used}</div>}
                </div>
              </div>
            )
          })}
          {Array.from({ length: total - ITEMS.length }).map((_, i) => (
            <div className="slot empty" key={'e' + i} />
          ))}
        </div>
        <div className="legend">
          <span><i className="li-leg" />Legendary = Expert</span>
          <span><i className="li-epic" />Epic = Advanced</span>
          <span><i className="li-rare" />Rare = Proficient</span>
        </div>
      </div>
    </>
  )
}

/* ---------- ABOUT / DIALOGUE ---------- */
function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { amount: 0.4, once: true })
  const [done, setDone] = useState([])   // completed lines
  const [typed, setTyped] = useState('') // current typing line
  const [idx, setIdx] = useState(0)
  const [finished, setFinished] = useState(false)

  // auto-play: type each line, pause, advance to next
  useEffect(() => {
    if (!inView || finished) return
    if (idx >= DIALOGUE.length) { setFinished(true); return }
    const line = DIALOGUE[idx]
    setTyped('')
    let i = 0
    const typer = setInterval(() => {
      setTyped(line.slice(0, ++i))
      if (i >= line.length) {
        clearInterval(typer)
        // hold the finished line, then commit it and move on
        setTimeout(() => {
          setDone(d => [...d, line])
          setTyped('')
          setIdx(n => n + 1)
        }, 900)
      }
    }, 26)
    return () => clearInterval(typer)
  }, [idx, inView, finished])

  function replay() {
    setDone([]); setTyped(''); setIdx(0); setFinished(false)
  }

  return (
    <>
      <SectionHead title="ABOUT / DIALOGUE" sub="Pixl tells your tale…" />
      <div className="dialogue" ref={ref}>
        <div className="dlg-top">
          <span className="dlg-portrait"><Icon name="react" color="var(--purple)" size={28} /></span>
          <span className="dlg-name press">PIXL</span>
        </div>
        <div className="dlg-text">
          {done.map((l, i) => <div key={i} className="dlg-line">{l}</div>)}
          {!finished && <div className="dlg-line">{typed}<span className="dlg-cursor">▋</span></div>}
        </div>
        {finished && (
          <div className="dlg-hint" onClick={replay} style={{ cursor: 'pointer' }}>↺ click to replay</div>
        )}
      </div>
    </>
  )
}

/* ---------- CONTACT ---------- */
function Contact() {
  const [activeResume, setActiveResume] = useState(0)
  const [iframeError, setIframeError] = useState(false)
  const resumeUrl = RESUMES[activeResume].url

  return (
    <>
      <SectionHead title="CONTACT / SAVE POINT" sub="summon me through any of these scrolls" />

      <div className="contact-grid">
        {CONTACT.map((c, i) => (
          <motion.a key={c.label} className="contact-card" href={c.url}
            target={c.url.startsWith('http') ? '_blank' : undefined}
            rel={c.url.startsWith('http') ? 'noreferrer' : undefined}
            style={{ '--accent': c.accent }}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.35, delay: i * 0.07 }}>
            <span className="cc-glow" />
            <span className="cc-icon">
              <Icon name={c.icon} color={c.accent} size={26} />
            </span>
            <span className="cc-text">
              <span className="cc-label">{c.label}</span>
              <span className="cc-value">{c.value}</span>
            </span>
            <span className="cc-arrow">→</span>
          </motion.a>
        ))}
      </div>

      <div className="resume-section">
        <div className="resume-head press">
          <Icon name="eye" color="var(--yellow)" size={18} /> THE RESUME SCROLL
        </div>

        {RESUMES.length > 1 && (
          <div className="resume-tabs">
            {RESUMES.map((r, i) => (
              <button key={r.url}
                className={'resume-tab press' + (activeResume === i ? ' active' : '')}
                onClick={() => { setActiveResume(i); setIframeError(false) }}>
                {r.label}
              </button>
            ))}
          </div>
        )}

        <div className="resume-viewer">
          {!iframeError ? (
            <iframe
              key={resumeUrl}
              src={resumeUrl + '#toolbar=0&navpanes=0&view=FitH'}
              className="resume-frame"
              title="Resume"
              onError={() => setIframeError(true)}
            />
          ) : (
            <div className="resume-fallback">
              <Icon name="eye" color="var(--dim)" size={40} />
              <p>Your browser can't preview PDFs inline.</p>
              <a href={resumeUrl} target="_blank" rel="noreferrer" className="pbtn go" style={{ marginTop: 14 }}>OPEN RESUME ↗</a>
            </div>
          )}
        </div>
        <div className="resume-actions">
          <a className="pbtn" href={resumeUrl} target="_blank" rel="noreferrer">
            <Icon name="eye" color="currentColor" size={14} /> OPEN FULL
          </a>
          <a className="pbtn go" href={resumeUrl} download>
            <Icon name="download" color="currentColor" size={14} /> DOWNLOAD
          </a>
        </div>
      </div>
    </>
  )
}
