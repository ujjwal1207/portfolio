import { useEffect, useRef, useState, useCallback } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  WIZARD_TIPS, POKE_LINES, ANNOYED_LINES, RAGE_LINES, MELTDOWN_LINES,
  RESPAWN_LINE, IDLE_QUIPS, SLEEPY_LINES, WAKE_LINE, EXCITED_LINE,
} from './data.js'

const rand = arr => arr[Math.floor(Math.random() * arr.length)]

// Pixl the mage — autonomous companion with moods, expressions & idle quirks.
export default function Wizard({ section }) {
  const ref = useRef(null)
  const [pupil, setPupil] = useState({ x: 0, y: 0 })
  const [tilt, setTilt] = useState(0)
  const [mood, setMood] = useState('happy')      // happy | sleepy | annoyed | excited | curious
  const [quirk, setQuirk] = useState(null)        // wink | spin | cast | lookaround
  const [bubble, setBubble] = useState('')
  const [burst, setBurst] = useState([])
  const [trail, setTrail] = useState([])
  const [screenShake, setScreenShake] = useState(false)
  const [dead, setDead] = useState(false)        // meltdown exploded
  const [glitch, setGlitch] = useState(false)     // full-screen glitch overlay
  const [pokeCount, setPokeCount] = useState(0)   // visible counter during escalation

  const trailRef = useRef([])
  const idRef = useRef(0)
  const lastMove = useRef(Date.now())
  const pokeTotal = useRef(0)          // cumulative poke count, resets after idle
  const pokeResetTimer = useRef(null)  // timer to reset pokes after idle gap
  const tipIdx = useRef(0)
  const lastScroll = useRef({ y: 0, t: Date.now() })
  const tempUntil = useRef(0)   // when a temp bubble (poke/quip) expires
  const moodRef = useRef('happy')
  moodRef.current = mood

  // helper: show a temporary bubble for `ms`, overriding section tip
  const say = useCallback((text, ms = 2200) => {
    setBubble(text)
    tempUntil.current = Date.now() + ms
  }, [])

  // ---- cursor tracking + sparkle trail + wake from sleep ----
  useEffect(() => {
    let last = 0
    function onMove(e) {
      lastMove.current = Date.now()
      if (moodRef.current === 'sleepy') {
        setMood('happy'); say(WAKE_LINE, 1800)
      }
      const el = ref.current
      if (el) {
        const r = el.getBoundingClientRect()
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2
        const dx = e.clientX - cx, dy = e.clientY - cy
        const d = Math.max(1, Math.hypot(dx, dy))
        setPupil({ x: Math.max(-1.4, Math.min(1.4, (dx / d) * 1.4)), y: Math.max(-1.4, Math.min(1.4, (dy / d) * 1.4)) })
        setTilt(Math.max(-8, Math.min(8, dx / 45)))
      }
      const now = performance.now()
      if (now - last > 38) {
        last = now
        const id = idRef.current++
        const colors = ['#ffd25a', '#6fdcff', '#ff7eb6', '#b78cff', '#7fe787']
        trailRef.current = [...trailRef.current, { id, x: e.clientX, y: e.clientY, c: colors[id % colors.length] }].slice(-14)
        setTrail(trailRef.current)
        setTimeout(() => { trailRef.current = trailRef.current.filter(t => t.id !== id); setTrail(trailRef.current) }, 650)
      }
    }
    window.addEventListener('mousemove', onMove)
    return () => window.removeEventListener('mousemove', onMove)
  }, [say])

  // ---- fast-scroll excitement ----
  useEffect(() => {
    function onScroll() {
      const now = Date.now(), y = window.scrollY
      const dt = now - lastScroll.current.t
      const dy = Math.abs(y - lastScroll.current.y)
      if (dt > 0 && dy / dt > 2.2 && moodRef.current === 'happy') {
        setMood('excited'); say(EXCITED_LINE, 1600)
        setTimeout(() => setMood(m => m === 'excited' ? 'happy' : m), 1600)
      }
      lastScroll.current = { y, t: now }
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [say])

  // ---- idle → bored quips → sleep ----
  useEffect(() => {
    const t = setInterval(() => {
      const idle = Date.now() - lastMove.current
      if (idle > 16000 && moodRef.current !== 'sleepy') {
        setMood('sleepy'); say(rand(SLEEPY_LINES), 4000)
      } else if (idle > 6500 && moodRef.current === 'happy' && Date.now() > tempUntil.current) {
        // occasional bored quip + small quirk
        say(rand(IDLE_QUIPS), 2600)
        setQuirk(rand(['wink', 'spin', 'cast', 'lookaround']))
        setTimeout(() => setQuirk(null), 1100)
      }
    }, 2500)
    return () => clearInterval(t)
  }, [say])

  // ---- random autonomous quirks even while active ----
  useEffect(() => {
    const t = setInterval(() => {
      if (moodRef.current === 'happy' && !quirk && Math.random() < 0.5) {
        setQuirk(rand(['wink', 'spin', 'cast', 'lookaround']))
        setTimeout(() => setQuirk(null), 1000)
      }
    }, 5200)
    return () => clearInterval(t)
  }, [quirk])

  // ---- blink ----
  const [blink, setBlink] = useState(false)
  useEffect(() => {
    const t = setInterval(() => { setBlink(true); setTimeout(() => setBlink(false), 140) }, 3200 + Math.random() * 2000)
    return () => clearInterval(t)
  }, [])

  // ---- section tip rotation (default bubble when no temp override) ----
  useEffect(() => {
    tipIdx.current = 0
    setBubble(WIZARD_TIPS[section]?.lines[0] || '')
    const t = setInterval(() => {
      if (Date.now() < tempUntil.current) return  // don't stomp temp bubbles
      if (moodRef.current === 'sleepy') return
      const lines = WIZARD_TIPS[section]?.lines || []
      if (lines.length < 2) return
      tipIdx.current = (tipIdx.current + 1) % lines.length
      setBubble(lines[tipIdx.current])
    }, 3800)
    return () => clearInterval(t)
  }, [section])

  // ---- poke handling with escalation ----
  const handlePoke = useCallback((e) => {
    e?.stopPropagation?.()
    if (dead) return

    // cumulative counter — resets after 3s of no clicks
    clearTimeout(pokeResetTimer.current)
    pokeTotal.current += 1
    const rapid = pokeTotal.current
    setPokeCount(rapid)
    lastMove.current = Date.now()

    // schedule reset if they stop clicking
    pokeResetTimer.current = setTimeout(() => {
      pokeTotal.current = 0
      setPokeCount(0)
    }, 3000)

    // === MELTDOWN: 10+ pokes ===
    if (rapid >= 10) {
      clearTimeout(pokeResetTimer.current)
      say(rand(MELTDOWN_LINES), 4000)
      setMood('annoyed')
      setScreenShake(true)
      setGlitch(true)

      // massive explosion burst — 40 particles, varied sizes
      const n = 40
      const colors = ['#ff5a5a', '#ffd25a', '#ff7eb6', '#fff', '#6fdcff', '#ff3333', '#ffaa00']
      setBurst(Array.from({ length: n }).map((_, i) => {
        const ang = (Math.PI * 2 * i) / n + (Math.random() - .5) * .4
        const dist = 50 + Math.random() * 80
        return {
          id: idRef.current++,
          dx: Math.cos(ang) * dist,
          dy: Math.sin(ang) * dist,
          c: colors[i % colors.length],
          size: 4 + Math.random() * 10,
        }
      }))

      // wizard dies after explosion
      setTimeout(() => {
        setDead(true)
        setBurst([])
        setScreenShake(false)
      }, 900)
      // glitch persists
      setTimeout(() => setGlitch(false), 2500)
      // respawn after dramatic pause
      setTimeout(() => {
        setDead(false)
        setMood('happy')
        setPokeCount(0)
        pokeTotal.current = 0
        say(RESPAWN_LINE, 3500)
      }, 4500)
      return
    }

    // === RAGE: 6+ pokes ===
    if (rapid >= 6) {
      setMood('annoyed')
      say(rand(RAGE_LINES), 2200)
      setScreenShake(true)
      setTimeout(() => setScreenShake(false), 500)
      setTimeout(() => setMood(m => m === 'annoyed' ? 'happy' : m), 2400)
      const n = 20
      const colors = ['#ff5a5a', '#ff3333', '#ffd25a', '#ff7eb6']
      setBurst(Array.from({ length: n }).map((_, i) => {
        const ang = (Math.PI * 2 * i) / n
        return { id: idRef.current++, dx: Math.cos(ang) * 55, dy: Math.sin(ang) * 55, c: colors[i % colors.length], size: 7 }
      }))
      setTimeout(() => setBurst([]), 700)
      return
    }

    // === ANNOYED: 3+ pokes ===
    if (rapid >= 3) {
      setMood('annoyed')
      say(rand(ANNOYED_LINES), 2000)
      setTimeout(() => setMood(m => m === 'annoyed' ? 'happy' : m), 2200)
      const n = 14
      const colors = ['#ff7eb6', '#ff5a5a', '#ffd25a']
      setBurst(Array.from({ length: n }).map((_, i) => {
        const ang = (Math.PI * 2 * i) / n
        return { id: idRef.current++, dx: Math.cos(ang) * 48, dy: Math.sin(ang) * 48, c: colors[i % colors.length], size: 7 }
      }))
      setTimeout(() => setBurst([]), 600)
      return
    }

    // === NORMAL poke ===
    say(rand(POKE_LINES), 1800)
    const n = 10
    const colors = ['#ffd25a', '#6fdcff', '#ff7eb6', '#b78cff', '#7fe787']
    setBurst(Array.from({ length: n }).map((_, i) => {
      const ang = (Math.PI * 2 * i) / n
      return { id: idRef.current++, dx: Math.cos(ang) * 48, dy: Math.sin(ang) * 48, c: colors[i % colors.length], size: 7 }
    }))
    setTimeout(() => setBurst([]), 600)
  }, [say, dead])

  // animation per mood/quirk
  const isRaging = pokeCount >= 6 && pokeCount < 10 && mood === 'annoyed'
  const anim = (() => {
    if (isRaging) return { x: [0, -5, 5, -5, 5, -3, 3, 0], transition: { duration: .3, repeat: Infinity } }
    if (mood === 'annoyed') return { x: [0, -3, 3, -3, 3, 0], transition: { duration: .4 } }
    if (mood === 'sleepy') return { y: [0, -1.5, 0], rotate: 4, transition: { y: { repeat: Infinity, duration: 3 } } }
    if (mood === 'excited') return { y: [0, -10, 0], transition: { y: { repeat: Infinity, duration: .4 } } }
    if (quirk === 'spin') return { rotate: [0, 360], transition: { duration: 1 } }
    if (quirk === 'jump') return { y: [0, -22, 0], transition: { duration: .5 } }
    return { y: [0, -4, 0], rotate: tilt, transition: { y: { repeat: Infinity, duration: 1.7 }, rotate: { duration: .3 } } }
  })()

  const casting = quirk === 'cast' || section === 'work' || section === 'skills'

  return (
    <>
      {/* === SCREEN SHAKE — more violent during meltdown === */}
      {screenShake && (
        <style>{`
          html {
            animation: screenShake ${glitch ? '.08s' : '.15s'} infinite;
          }
          @keyframes screenShake {
            0%,100%{transform:translate(0,0)}
            10%{transform:translate(${glitch ? '-8px,5px' : '-4px,2px'})}
            30%{transform:translate(${glitch ? '6px,-7px' : '3px,-3px'})}
            50%{transform:translate(${glitch ? '-5px,8px' : '-2px,4px'})}
            70%{transform:translate(${glitch ? '9px,-4px' : '2px,-2px'})}
            90%{transform:translate(${glitch ? '-7px,3px' : '-1px,1px'})}
          }
        `}</style>
      )}

      {/* === WHITE FLASH on meltdown === */}
      <AnimatePresence>
        {glitch && (
          <motion.div
            initial={{ opacity: 1 }} animate={{ opacity: 0 }}
            transition={{ duration: 0.4 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 200, pointerEvents: 'none',
              background: '#fff',
            }} />
        )}
      </AnimatePresence>

      {/* === GLITCH OVERLAY — chromatic aberration + scanlines + red border === */}
      <AnimatePresence>
        {glitch && (
          <motion.div
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}
            transition={{ duration: 0.15 }}
            style={{
              position: 'fixed', inset: 0, zIndex: 150, pointerEvents: 'none',
              border: '4px solid #ff5a5a',
              boxShadow: 'inset 0 0 80px rgba(255,90,90,.3), inset 0 0 200px rgba(255,90,90,.1)',
              background: 'repeating-linear-gradient(0deg, rgba(255,90,90,.06) 0px, transparent 1px, transparent 3px)',
            }}>
            {/* horizontal glitch bars */}
            {[15, 28, 42, 55, 68, 78, 88].map((top, i) => (
              <motion.div key={i}
                animate={{ x: [i % 2 ? -300 : 300, i % 2 ? 300 : -300], opacity: [0, .7, 0] }}
                transition={{ duration: .2 + i * .05, repeat: Infinity, repeatType: 'reverse' }}
                style={{
                  position: 'absolute', top: top + '%', left: 0, right: 0,
                  height: 2 + (i % 3), background: ['#ff5a5a', '#6fdcff', '#ffd25a', '#ff7eb6'][i % 4],
                }} />
            ))}
            {/* chromatic offset blocks */}
            <motion.div animate={{ opacity: [0, .15, 0], x: [0, 8, -5, 0] }}
              transition={{ duration: .3, repeat: Infinity }}
              style={{ position: 'absolute', inset: 0, background: '#ff0000', mixBlendMode: 'multiply' }} />
            <motion.div animate={{ opacity: [0, .1, 0], x: [0, -6, 4, 0] }}
              transition={{ duration: .25, repeat: Infinity, delay: .05 }}
              style={{ position: 'absolute', inset: 0, background: '#0000ff', mixBlendMode: 'multiply' }} />
            {/* SYSTEM ERROR text */}
            <motion.div
              animate={{ opacity: [0, 1, 0, 1, 0, 0, 1, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              style={{
                position: 'absolute', top: '45%', left: '50%', transform: 'translate(-50%,-50%)',
                fontFamily: "'Press Start 2P',monospace", fontSize: 18, color: '#ff5a5a',
                textShadow: '2px 2px 0 #000, -1px 0 #6fdcff, 1px 0 #ff7eb6',
                whiteSpace: 'nowrap', letterSpacing: 4,
              }}>
              ⚠ SYSTEM ERROR ⚠
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="companion">
        {/* sparkle trail */}
        <div style={{ position: 'fixed', inset: 0, pointerEvents: 'none', zIndex: 70 }}>
          {trail.map(t => (
            <motion.div key={t.id} initial={{ opacity: .9, scale: 1 }} animate={{ opacity: 0, scale: 0 }} transition={{ duration: .65 }}
              style={{ position: 'absolute', left: t.x - 3, top: t.y - 3, width: 6, height: 6, background: t.c, boxShadow: `0 0 6px ${t.c}` }} />
          ))}
        </div>

        {/* poke counter badge */}
        <AnimatePresence>
          {pokeCount >= 3 && !dead && (
            <motion.div
              initial={{ scale: 0, opacity: 0 }}
              animate={{ scale: pokeCount >= 8 ? [1, 1.2, 1] : 1, opacity: 1 }}
              exit={{ scale: 0, opacity: 0 }}
              transition={pokeCount >= 8 ? { scale: { repeat: Infinity, duration: .3 } } : {}}
              style={{
                position: 'absolute', top: -16, right: -8, zIndex: 12,
                fontFamily: "'Press Start 2P',monospace", fontSize: pokeCount >= 8 ? 11 : 9,
                background: pokeCount >= 10 ? '#ff5a5a' : pokeCount >= 6 ? '#ff7eb6' : '#ffd25a',
                color: '#10121d', padding: '4px 7px',
                border: '2px solid #000', boxShadow: '2px 2px 0 #000',
              }}>
              {pokeCount >= 10 ? '💀' : pokeCount >= 8 ? '☠️' : pokeCount >= 6 ? '🔥' : '😤'} ×{pokeCount}
            </motion.div>
          )}
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.div key={bubble} className="bubble"
            initial={{ opacity: 0, y: 8, scale: .9 }}
            animate={{ opacity: 1, y: 0, scale: pokeCount >= 8 ? [1, 1.05, 1] : 1 }}
            exit={{ opacity: 0, y: -6 }}
            transition={{ duration: .2, scale: pokeCount >= 8 ? { repeat: Infinity, duration: .4 } : {} }}
            style={{
              borderColor: pokeCount >= 6 ? '#ff5a5a' : undefined,
              color: pokeCount >= 6 ? '#ff5a5a' : undefined,
              background: pokeCount >= 8 ? '#1a0000' : undefined,
            }}>
            {bubble}
          </motion.div>
        </AnimatePresence>

        <div ref={ref} onClick={handlePoke} style={{ cursor: dead ? 'default' : 'pointer', userSelect: 'none', position: 'relative' }} title={dead ? 'R.I.P.' : 'poke me!'}>
          {/* Zzz when sleeping */}
          {mood === 'sleepy' && !dead && (
            <motion.div animate={{ y: [-2, -10], opacity: [0, 1, 0] }} transition={{ duration: 2, repeat: Infinity }}
              style={{ position: 'absolute', right: -4, top: -6, color: '#6fdcff', fontSize: 16, fontFamily: "'Press Start 2P',monospace" }}>z</motion.div>
          )}
          {/* burst particles — varied sizes */}
          {burst.map(p => (
            <motion.div key={p.id}
              initial={{ x: 0, y: 0, opacity: 1, scale: 1 }}
              animate={{ x: p.dx, y: p.dy, opacity: 0, scale: 0 }}
              transition={{ duration: .65, ease: 'easeOut' }}
              style={{
                position: 'absolute', left: '50%', top: '40%',
                width: p.size || 7, height: p.size || 7,
                background: p.c,
                boxShadow: `0 0 ${(p.size || 7) + 4}px ${p.c}`,
                borderRadius: p.size > 10 ? '50%' : 0,
                zIndex: 5,
              }} />
          ))}

          {/* wizard sprite or ghost */}
          <AnimatePresence mode="wait">
            {dead ? (
              <motion.div
                key="ghost"
                initial={{ opacity: 1, scale: 1.5, rotate: 0 }}
                animate={{ opacity: [1, .8, .4, 0], y: -80, scale: [1.5, 1, .3], rotate: [0, 20, -20, 360] }}
                transition={{ duration: 3, ease: 'easeOut' }}
                style={{
                  fontFamily: "'Press Start 2P',monospace", fontSize: 42,
                  color: '#6fdcff', textAlign: 'center', width: 108,
                  textShadow: '0 0 20px #6fdcff, 0 0 40px #ff7eb6',
                  filter: 'drop-shadow(0 0 12px #6fdcff)',
                }}>
                👻
              </motion.div>
            ) : (
              <motion.div key="alive" initial={{ opacity: 1, scale: 1 }} animate={{ opacity: 1, scale: 1 }}>
                <WizardSVG pupil={pupil} mood={mood} quirk={quirk} blink={blink} casting={casting} isRaging={isRaging} animProps={anim} />
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </>
  )
}

function WizardSVG({ pupil, mood, quirk, blink, casting, isRaging, animProps }) {
  const sleeping = mood === 'sleepy'
  const annoyed = mood === 'annoyed'
  const excited = mood === 'excited'
  const winking = quirk === 'wink'
  const eyesClosed = sleeping || blink

  // staff orb color: rage > annoyed > casting > default
  const staffColor = isRaging ? '#ff3333' : annoyed ? '#ff5a5a' : casting ? '#ff7eb6' : '#7fe787'
  const staffAnim = isRaging
    ? { fill: ['#ff3333', '#ff8800', '#ffd25a', '#ff3333'], scale: [1, 1.3, 1] }
    : casting
      ? { fill: ['#ff7eb6', '#6fdcff', '#ffd25a', '#ff7eb6'] }
      : { opacity: [1, .7, 1] }

  return (
    <motion.svg animate={animProps} width="108" height="122" viewBox="0 0 23 26"
      xmlns="http://www.w3.org/2000/svg" shapeRendering="crispEdges"
      style={{ imageRendering: 'pixelated', filter: isRaging ? 'drop-shadow(3px 5px 0 rgba(255,50,50,.55))' : 'drop-shadow(3px 5px 0 rgba(0,0,0,.55))', overflow: 'visible' }}>

      {/* aura */}
      <motion.ellipse cx="11.5" cy="22" rx="9" ry="2.4" fill="none"
        stroke={isRaging ? '#ff5a5a' : '#6fdcff'} strokeWidth="0.3" opacity="0.35"
        animate={{ rx: [9, 10, 9], opacity: [0.35, 0.15, 0.35] }} transition={{ duration: 2, repeat: Infinity }} />

      {/* ambient sparkles */}
      <motion.rect x="1" y="7" width="1" height="1" fill={isRaging ? '#ff5a5a' : '#ffd25a'} animate={{ opacity: casting || isRaging ? [0,1,0] : [0,.6,0] }} transition={{ duration: isRaging ? .3 : .6, repeat: Infinity }} />
      <motion.rect x="21" y="10" width="1" height="1" fill={isRaging ? '#ff8800' : '#6fdcff'} animate={{ opacity: casting || isRaging ? [0,1,0] : [0,.5,0] }} transition={{ duration: isRaging ? .25 : .8, repeat: Infinity, delay: .2 }} />
      <motion.rect x="2" y="14" width="1" height="1" fill={isRaging ? '#ffd25a' : '#ff7eb6'} animate={{ opacity: casting || isRaging ? [0,1,0] : [0,.5,0] }} transition={{ duration: isRaging ? .35 : .7, repeat: Infinity, delay: .4 }} />

      {/* hat */}
      <rect x="10" y="0" width="3" height="1" fill="#7a5cff"/>
      <rect x="9" y="1" width="5" height="1" fill="#8c6bff"/>
      <rect x="8" y="2" width="7" height="1" fill="#8c6bff"/>
      <rect x="7" y="3" width="9" height="2" fill="#9a7bff"/>
      <rect x="5" y="5" width="13" height="1" fill="#b78cff"/>
      <motion.rect x="11" y="2" width="1" height="1" fill={isRaging ? '#ff5a5a' : '#ffd25a'} animate={{ opacity: [1,.3,1] }} transition={{ duration: isRaging ? .4 : 1.5, repeat: Infinity }}/>

      {/* face */}
      <rect x="7" y="6" width="9" height="5" fill={isRaging ? '#ffccaa' : '#ffd9b3'}/>

      {/* angry brows when annoyed */}
      {annoyed && (
        <>
          <rect x="8" y="6" width="3" height="1" fill={isRaging ? '#ff0000' : '#a33'} transform="rotate(12 9 6)"/>
          <rect x="12" y="6" width="3" height="1" fill={isRaging ? '#ff0000' : '#a33'} transform="rotate(-12 14 6)"/>
        </>
      )}

      {/* eyes */}
      {eyesClosed ? (
        <>
          <rect x="8" y="8" width="3" height="1" fill="#10121d"/>
          <rect x="12" y="8" width="3" height="1" fill="#10121d"/>
        </>
      ) : winking ? (
        <>
          <rect x="8" y="8" width="3" height="1" fill="#10121d"/>
          <rect x="12" y="7" width="3" height="2" fill="#fff"/>
          <rect x={13 + pupil.x} y={7.5 + pupil.y} width="1" height="1" fill="#10121d"/>
        </>
      ) : excited ? (
        <>
          <rect x="8" y="7" width="3" height="3" fill="#fff"/>
          <rect x="12" y="7" width="3" height="3" fill="#fff"/>
          <rect x={9 + pupil.x} y={8 + pupil.y} width="1" height="1" fill="#10121d"/>
          <rect x={13 + pupil.x} y={8 + pupil.y} width="1" height="1" fill="#10121d"/>
        </>
      ) : isRaging ? (
        /* rage eyes: red with small pupils */
        <>
          <rect x="8" y="7" width="3" height="2" fill="#ff5a5a"/>
          <rect x="12" y="7" width="3" height="2" fill="#ff5a5a"/>
          <rect x={9 + pupil.x * .5} y={7.5 + pupil.y * .5} width="1" height="1" fill="#10121d"/>
          <rect x={13 + pupil.x * .5} y={7.5 + pupil.y * .5} width="1" height="1" fill="#10121d"/>
        </>
      ) : (
        <>
          <rect x="8" y="7" width="3" height="2" fill="#fff"/>
          <rect x="12" y="7" width="3" height="2" fill="#fff"/>
          <rect x={9 + pupil.x} y={7.5 + pupil.y} width="1" height="1" fill="#10121d"/>
          <rect x={13 + pupil.x} y={7.5 + pupil.y} width="1" height="1" fill="#10121d"/>
        </>
      )}

      {/* mouth/expression */}
      {annoyed ? (
        <rect x="9" y="10" width="5" height="1" fill={isRaging ? '#ff3333' : '#b5563f'}/>
      ) : excited ? (
        <rect x="10" y="10" width="3" height="1" fill="#b5563f"/>
      ) : null}

      {/* beard */}
      <rect x="7" y="11" width="9" height="1" fill="#e8e6d5"/>
      <rect x="8" y="12" width="7" height="2" fill="#f4f2e6"/>
      <rect x="9" y="14" width="5" height="1" fill="#e8e6d5"/>

      {/* robe */}
      <rect x="6" y="13" width="11" height="8" fill={isRaging ? '#ff6666' : '#6fdcff'}/>
      <rect x="6" y="13" width="11" height="1" fill={isRaging ? '#ff8888' : '#8be7ff'}/>
      <rect x="6" y="20" width="11" height="1" fill={isRaging ? '#cc3333' : '#3aa9cc'}/>
      <rect x="6" y="17" width="11" height="1" fill={isRaging ? '#ff3333' : '#ffd25a'}/>

      {/* arms */}
      <rect x="4" y="14" width="2" height="4" fill="#ffd9b3"/>
      <rect x="17" y="14" width="2" height="4" fill="#ffd9b3"/>

      {/* staff */}
      <rect x="19" y="8" width="1" height="12" fill="#8a5a2b"/>
      <motion.rect x="18" y="6" width="3" height="3"
        fill={staffColor}
        animate={staffAnim}
        transition={{ duration: isRaging ? .5 : casting ? 1 : 2, repeat: Infinity }} />
      <rect x="19" y="6" width="1" height="1" fill="#fff"/>

      {/* feet */}
      <rect x="7" y="21" width="3" height="2" fill="#23273d"/>
      <rect x="13" y="21" width="3" height="2" fill="#23273d"/>
    </motion.svg>
  )
}
