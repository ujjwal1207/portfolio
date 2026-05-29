// Brand icons via simple-icons (bundled, offline). Custom SVGs for items without a brand logo.
import {
  siReact, siNodedotjs, siFastapi, siPostgresql, siMongodb, siPython,
  siDocker, siSocketdotio, siWebrtc, siTailwindcss, siTypescript, siLinux,
  siGooglegemini, siGooglemaps, siCplusplus, siExpress, siGo,
  siGithub, siInstagram, siLeetcode, siGmail, siCodechef, siCodeforces,
} from 'simple-icons'

// custom path-based icons (24x24 viewBox) for non-brand items
const CUSTOM = {
  aws:   'M3 13h18M5 13a3 3 0 0 1 0-6 4 4 0 0 1 7.5-1.5A3.5 3.5 0 0 1 19 9a2.5 2.5 0 0 1 0 5M7 17l-1 3M12 17v3M17 17l1 3',
  dsa:   'M12 3a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM5 14a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM19 14a2 2 0 1 1 0 4 2 2 0 0 1 0-4zM12 7l-5 6M12 7l5 6',
  asr:   'M12 2a3 3 0 0 0-3 3v6a3 3 0 0 0 6 0V5a3 3 0 0 0-3-3zM6 11a6 6 0 0 0 12 0M12 17v4',
  concurrency: 'M5 4v6a3 3 0 0 0 3 3h8M5 4h0M19 20v-6a3 3 0 0 0-3-3H8M19 20M3 4l2 0M3 4l2 2M16 10l3 0M16 13l3 0M16 13l-2 2M6 18l2 2M6 22l2-2',
  linkedin: 'M4 4h16v16H4zM8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 17v-7',
  phone: 'M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2z',
  mail: 'M3 5h18v14H3zM3 6l9 7 9-7',
  download: 'M12 3v12M7 11l5 5 5-5M5 21h14',
  eye: 'M2 12s4-7 10-7 10 7 10 7-4 7-10 7-10-7-10-7zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z',
}

// returns {path, stroke} — brand icons use fill, custom use stroke
export function getIcon(key) {
  const brand = {
    react: siReact, node: siNodedotjs, fastapi: siFastapi, postgresql: siPostgresql,
    mongodb: siMongodb, python: siPython, docker: siDocker, socketio: siSocketdotio,
    webrtc: siWebrtc, tailwind: siTailwindcss, typescript: siTypescript, linux: siLinux,
    gemini: siGooglegemini, gmaps: siGooglemaps, cpp: siCplusplus, express: siExpress,
    go: siGo,
    github: siGithub, instagram: siInstagram, leetcode: siLeetcode,
    gmail: siGmail, codechef: siCodechef, codeforces: siCodeforces,
  }[key]
  if (brand) return { path: brand.path, mode: 'fill' }
  if (CUSTOM[key]) return { path: CUSTOM[key], mode: 'stroke' }
  return null
}
