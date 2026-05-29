// ===== NAV =====
export const NAV = [
  { label: 'WORK', id: 'work' },
  { label: 'JOURNEY', id: 'map' },
  { label: 'SKILLS', id: 'skills' },
  { label: 'ABOUT', id: 'about' },
  { label: 'CONTACT', id: 'contact' },
]

// ===== HERO STATS =====
export const HERO_STATS = [
  { n: 'FULL-STACK' },
  { n: 'FOUNDER' },
  { n: 'BUILDER' },
]

// ===== RESUMES =====
export const RESUMES = [
  { label: '📄 GENERAL', url: '/ujjwal-sharma-resume.pdf' },
  { label: '🏢 BIG TECH', url: '/ujjwal-sharma-resume-bigtech.pdf' },
]

// ===== WORK / TRADING CARDS =====
export const CARDS = [
  {
    name: 'CKRIPT', rarity: 'legendary', accent: 'var(--yellow)', emblem: 'gmaps',
    rarityLabel: '★ LEGENDARY', type: 'FilmTech · AI · Startup',
    stats: [{ k: 'IMPACT', v: 95 }, { k: 'AI', v: 90 }],
    desc: 'Turns raw screenplays into 30-sec AI trailers, then matches writers with producers & investors — cutting the gatekeepers between a great story and funding.',
    stack: ['React', 'AI Video', 'Node.js', 'SaaS'],
    links: [{ label: 'VISIT ↗', url: 'https://ckript.com' }],
    featured: true,
  },
  {
    name: 'LISTENLINK', rarity: 'epic', accent: 'var(--green)', emblem: 'fastapi',
    rarityLabel: '◆ EPIC', type: 'AI · Real-Time · Live',
    stats: [{ k: 'SPEED', v: 88 }, { k: 'SCALE', v: 80 }],
    desc: 'Peer support community app — the live Synchrone.AI platform. Cut API latency 85% and saved $150/mo in cloud costs via query + infra fixes.',
    stack: ['FastAPI', 'PostgreSQL', 'Gemini AI', 'Agora'],
    links: [{ label: 'LIVE APP ↗', url: 'https://www.listenlink.app/' }],
  },
  {
    name: 'VAANI', rarity: 'epic', accent: 'var(--cyan)', emblem: 'webrtc',
    rarityLabel: '◆ EPIC', type: 'AI · Real-Time',
    stats: [{ k: 'SPEED', v: 92 }, { k: 'IMPACT', v: 85 }],
    desc: 'Real-time voice/video translation across Indian regional languages for users with hearing & speech impairments. Cut latency 85% (7s → 1.2s).',
    stack: ['MERN', 'WebRTC', 'Socket.IO', 'Azure AI'],
    links: [{ label: 'GITHUB ↗', url: 'https://github.com/ujjwal1207/Vaani' }],
  },
  {
    name: 'ZIPRIDE', rarity: 'rare', accent: 'var(--pink)', emblem: 'gmaps',
    rarityLabel: '● RARE', type: 'Maps · Full-Stack',
    stats: [{ k: 'BUILD', v: 78 }, { k: 'SCALE', v: 72 }],
    desc: 'Production ride-hailing app with instant booking, live GPS tracking & a dynamic fare engine. Three core modules: customer, driver, admin.',
    stack: ['React', 'Node.js', 'MongoDB', 'Google Maps'],
    links: [
      { label: 'GITHUB ↗', url: 'https://github.com/ujjwal1207/Zipride' },
      { label: 'LIVE ↗', url: 'https://zipride.onrender.com/' },
    ],
  },
]

// ===== EXPERIENCE / WORLD MAP =====
export const LEVELS = [
  {
    lv: 'LVL 4', icon: 'fastapi', accent: 'var(--green)', status: 'ACTIVE',
    role: 'Full-Stack Engineer', org: 'SYNCHRONE.AI', date: 'Nov 2025 → now',
    objectives: [
      'Fixed N+1 with SQLAlchemy Eager Loading + PostgreSQL B-Tree indexes',
      'Killed OOM crashes via Gunicorn + connection pooling on a 1GB EC2',
      'Integrated Gemini AI + Agora for real-time community features',
    ],
    rewards: ['⚡ 85% latency cut', '💰 $150/mo saved'],
  },
  {
    lv: 'LVL 3', icon: 'python', accent: 'var(--cyan)', status: 'CLEARED',
    role: 'MERN Developer', org: 'KAUTILYA EDUCATION', date: 'Sep – Nov 2025',
    objectives: [
      'Migrated Puppeteer → Playwright w/ browser pooling (10–30% faster)',
      'Async DB writes removed user-facing wait time',
      'Integrated IIIT ASR API for an internal speech data platform',
    ],
    rewards: ['🎯 TTS/STT shipped'],
  },
  {
    lv: 'LVL 2', icon: 'node', accent: 'var(--yellow)', status: 'CLEARED',
    role: 'MERN Intern', org: 'FUTURE FINDERS', date: 'Jun – Jul 2025',
    objectives: [
      'Built RESTful APIs in Node/Express with async I/O',
      'Dynamic React UIs + MongoDB schemas with indexing',
    ],
    rewards: ['⚙️ first pro shipping'],
  },
  {
    lv: 'LVL 1', icon: 'react', accent: 'var(--pink)', status: 'ORIGIN',
    role: 'Co-Founder & Tech Lead', org: 'YATUMART', date: 'Oct 2023 – Mar 2024',
    objectives: [
      'Built the full MERN platform solo — live tracking + logistics dashboard',
      'Ran product, vendor ops & infra simultaneously',
    ],
    rewards: ['🚀 1,500+ orders', '⭐ 98% satisfaction'],
  },
]

// ===== SKILLS / INVENTORY =====
// rarity: legendary=Expert, epic=Advanced, rare=Proficient
export const ITEMS = [
  { key: 'react', name: 'REACT', rarity: 'legendary', prof: 'Expert · core of every project', used: 'all 4 builds' },
  { key: 'node', name: 'NODE.JS', rarity: 'legendary', prof: 'Expert · backend workhorse', used: 'ZipRide, Vaani' },
  { key: 'fastapi', name: 'FASTAPI', rarity: 'legendary', prof: 'Expert · ListenLink backend', used: '85% latency cut' },
  { key: 'postgresql', name: 'POSTGRESQL', rarity: 'legendary', prof: 'Expert · query optimization', used: 'N+1 + indexing' },
  { key: 'mongodb', name: 'MONGODB', rarity: 'epic', prof: 'Advanced · schema design', used: '3 projects' },
  { key: 'python', name: 'PYTHON', rarity: 'epic', prof: 'Advanced · APIs + scripting', used: '' },
  { key: 'go', name: 'GO', rarity: 'epic', prof: 'Advanced · high-concurrency backends', used: 'real-time systems' },
  { key: 'concurrency', name: 'CONCURRENCY', rarity: 'epic', prof: 'Goroutines, channels & networking', used: 'scalable services' },
  { key: 'aws', name: 'AWS', rarity: 'epic', prof: 'Advanced · EC2/RDS/S3', used: '$150/mo saved' },
  { key: 'docker', name: 'DOCKER', rarity: 'epic', prof: 'Proficient · deployment', used: '' },
  { key: 'socketio', name: 'SOCKET.IO', rarity: 'epic', prof: 'Advanced · real-time sync', used: 'Vaani, ZipRide' },
  { key: 'webrtc', name: 'WEBRTC', rarity: 'epic', prof: 'Advanced · P2P streaming', used: 'Vaani' },
  { key: 'tailwind', name: 'TAILWIND', rarity: 'rare', prof: 'Advanced · UI styling', used: '' },
  { key: 'typescript', name: 'TYPESCRIPT', rarity: 'rare', prof: 'Proficient', used: '' },
  { key: 'dsa', name: 'DSA', rarity: 'legendary', prof: '500+ problems solved', used: 'LeetCode/CF/CC' },
  { key: 'cpp', name: 'C / C++', rarity: 'legendary', prof: 'Expert · CS fundamentals', used: '' },
  { key: 'linux', name: 'LINUX', rarity: 'rare', prof: 'Proficient · shell scripting', used: '' },
  { key: 'gemini', name: 'GEMINI AI', rarity: 'rare', prof: 'bio gen + chat support', used: 'ListenLink' },
  { key: 'asr', name: 'IIIT ASR', rarity: 'rare', prof: 'TTS / STT integration', used: 'Kautilya' },
  { key: 'gmaps', name: 'GOOGLE MAPS', rarity: 'rare', prof: 'live GPS + routing', used: 'ZipRide' },
]

export const RARITY = {
  legendary: { label: '★ LEGENDARY', color: 'var(--yellow)', tip: 'r-leg' },
  epic: { label: '◆ EPIC', color: 'var(--purple)', tip: 'r-epic' },
  rare: { label: '● RARE', color: 'var(--cyan)', tip: 'r-rare' },
}

// ===== ABOUT / DIALOGUE =====
export const DIALOGUE = [
  "So you want to know about Ujjwal, traveler?",
  "He's a CS student who'd rather SHIP than wait around.",
  "He fixes slow systems, slashes cloud bills, and builds products people actually use.",
  "500+ DSA problems deep. Four internships. One food-delivery startup with 1,500+ orders.",
  "Right now? He's building Ckript — turning scripts into films.",
  "Pretty solid hero, if you ask me. ✦",
]

// ===== CONTACT / PROFILES =====
export const CONTACT = [
  { label: 'Email', value: 'Sharmaujjwal2019@gmail.com', icon: 'mail', url: 'mailto:Sharmaujjwal2019@gmail.com', accent: 'var(--green)' },
  { label: 'Phone', value: '+91-7042793445', icon: 'phone', url: 'tel:+917042793445', accent: 'var(--cyan)' },
  { label: 'GitHub', value: 'ujjwal1207', icon: 'github', url: 'https://github.com/ujjwal1207', accent: 'var(--ink)' },
  { label: 'LinkedIn', value: 'in/ujjwal1207', icon: 'linkedin', url: 'https://linkedin.com/in/ujjwal1207', accent: 'var(--cyan)' },
  { label: 'Instagram', value: 'looking4ujjwal', icon: 'instagram', url: 'https://instagram.com/looking4ujjwal', accent: 'var(--pink)' },
  { label: 'LeetCode', value: 'Ujjwal1207', icon: 'leetcode', url: 'https://leetcode.com/u/Ujjwal1207/', accent: 'var(--yellow)' },
]

// ===== WIZARD per-section dialogue =====
export const WIZARD_TIPS = {
  hero:    { emote: 'wave',  lines: ["Greetings! I'm Pixl — poke me anytime!", "Scroll down to explore the world →", "My magic follows your cursor ✦"] },
  work:    { emote: 'cast',  lines: ["Collectible cards! Click one to flip it.", "Each card holds a real shipped product.", "Ckript's a Legendary, naturally."] },
  map:     { emote: 'idle',  lines: ["The hero's journey — level by level.", "Click a node to see what went down.", "LVL 1 is where it all began."] },
  skills:  { emote: 'think', lines: ["The inventory! Hover any item.", "Rarity = proficiency, traveler.", "Legendary gear = maxed skills."] },
  about:   { emote: 'wave',  lines: ["Let me tell you his tale...", "*clears throat dramatically*"] },
  contact: { emote: 'wave',  lines: ["You reached the end, hero!", "Summon him with these scrolls below.", "Farewell — may your builds never break!"] },
}

export const POKE_LINES = [
  "Ouch! Watch the hat.", "Hey! I'm fragile pixels.", "Poke me again, I dare you.",
  "+1 mischief XP for you.", "That tickles, traveler.", "🪄 *casts mild annoyance*",
]

// escalates if poked rapidly many times
export const ANNOYED_LINES = [
  "Okay, that's enough.", "Seriously? Again?!", "I WILL hex you.",
  "*eye twitch* ...", "You're lucky I like you.", "🔥 ONE more time. I dare you.",
]

// rage mode — 6+ rapid pokes
export const RAGE_LINES = [
  "🔥🔥🔥 YOU ASKED FOR IT!!", "I'M LITERALLY ON FIRE.",
  "MY STAFF IS OVERHEATING!", "STOP. POKING. THE WIZARD.",
  "I will CRASH this portfolio!", "UNLIMITED POWER!!!",
]

// meltdown — 10+ rapid pokes
export const MELTDOWN_LINES = [
  "THAT'S IT. I'M DONE.", "you broke me... *bzzt*",
  "SYSTEM OVERL—*static*", "💀 fatality... self-destruct...",
]

// respawn after meltdown
export const RESPAWN_LINE = "...okay I'm back. Please don't do that again. 😵‍💫"

// autonomous thoughts when idle/bored
export const IDLE_QUIPS = [
  "*hums a wizard tune*", "Nice weather for coding.", "Did you see the trading cards yet?",
  "I could conjure snacks...", "*polishes staff*", "Ujjwal ships fast, huh?",
  "Bored? Poke me.", "*practices a spell*", "This robe is itchy.",
]

export const SLEEPY_LINES = ["*yawn* ...zzz", "so... sleepy...", "wake me if you need magic"]
export const WAKE_LINE = "Wha—! I'm awake! I'm awake."
export const EXCITED_LINE = "Whoaa, slow down, speedrunner!"
