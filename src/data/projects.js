/**
 * The single source of truth for the projects section.
 *
 * The DOM copy, the hash routes, and the procedural planets in the shared
 * canvas all read from here — nothing about a project is defined anywhere
 * else. Adding a project means adding an entry to this array and nothing
 * more: the section renders one panel and one planet per entry.
 *
 * ------------------------------------------------------------ the copy
 *
 * The project and experience copy comes from the December 2026 CV
 * (cv_nour_eddine_chairet_en.pdf). Internships and freelance work are planets
 * too. Gaya Coffee is retained at the owner’s request.
 *
 *   kind        the CV's role or project type ("Software Engineering Intern",
 *               "Freelance project", "Academic project"), or '' where the CV
 *               gives none
 *   period      the CV's date, as written there
 *   title       the bold name on the CV line
 *   tagline     the CV's one-line context, where it has one; optional
 *   highlights  the CV's bullets, verbatim
 *   tech        the stack the CV lists (or bolds) for the entry
 *   link        a public URL, or '' — client and internal work has none
 *
 * ids are URLs (`#project/<id>`), so an existing one never changes when its
 * title does: the chess game is still `chessiworld`.
 *
 * ------------------------------------------------------------ the planet
 *
 * planet.palette feeds the fbm shader in scene/Planet.jsx:
 *   deep   the low ground / ocean colour
 *   mid    the dominant band colour
 *   high   the peaks / continents, brightest
 *   glow   the fresnel atmosphere rim, which is what Bloom picks up
 * planet.seed shifts the noise field so no two planets share a surface.
 *
 * The FIRST planet is also the one visible from the hero, small and far off
 * beside the character, and the hero's composition was tuned around it being
 * purple (ProjectPlanets, HERO_NUDGE_PX). Whatever project is first keeps that
 * palette and seed.
 *
 * screenshots hold only the semantic half — which image, and its alt text. The
 * technical half (available widths, intrinsic dimensions) is build output in
 * src/generated/screenshots.js, produced by `npm run assets:screenshots` and
 * imported ONLY by the lazily-loaded gallery, so no image data reaches the
 * main bundle. An empty list simply hides the Screenshots button.
 *
 * Palettes stay in the site's cosmic family (see CLAUDE.md "Visual identity"):
 * each one is keyed to its project but none of them is a large flat fill of
 * the violet/magenta accents.
 */

// Live projects first, then the remaining entries in CV order. Gaya Coffee
// is the deliberate exception and stays last. A relinked Chess goes second.
export const PROJECTS = [
  {
    id: 'langscrim',
    kind: '',
    period: '2026',
    title: 'LangScrim',
    tagline: 'Language-learning studio',
    highlights: [
      'Built a lesson player: teachers record narration synced with live edits, students pause and answer inline.',
      'Designed an event-sourced replay engine with snapshots every 5 s for fast seeking.',
      'Added LLM rubric grading (Gemini, Groq fallback) with teacher review when the AI output is invalid.',
      'Clean Architecture, ASP.NET Identity roles, tests; deployed via Docker Compose on an Oracle Cloud VPS.',
    ],
    tech: ['Blazor', '.NET 10', 'ASP.NET Core', 'EF Core', 'PostgreSQL', 'Docker', 'Gemini', 'Groq'],
    link: 'https://langscrim.duckdns.org/',
    screenshots: [],
    planet: {
      seed: 11.3,
      palette: { deep: '#1b1147', mid: '#4b2ea8', high: '#9b40fc', glow: '#c340da' },
    },
  },
  {
    id: 'garden-coffee',
    kind: 'Freelance Full-Stack Developer',
    period: 'Aug 2026 – Sep 2026',
    title: 'Coffee Ecosystem for Garden Coffee',
    tagline: '',
    highlights: [
      'Built a QR ordering platform for a 50-table café: customer web app, waiter app, admin panel.',
      'Deployed in production with real users, handling around 60 orders per day.',
      'Bridged the Pro Resto POS via a Windows service: two-way SQL Server sync, offline queue.',
      'Added shift-based push notifications, row-level security roles, and SQL sales analytics.',
    ],
    tech: ['Next.js', 'React Native (Expo)', 'Supabase', 'PostgreSQL', 'TypeScript', 'SQL Server', 'ESC/POS', 'Vercel'],
    link: '',
    screenshots: [],
    planet: {
      seed: 47.9,
      palette: { deep: '#2a1206', mid: '#8a3f14', high: '#ffab5e', glow: '#ff8a3d' },
    },
  },
  {
    id: 'digilife',
    kind: 'Software Engineering Intern',
    period: 'Jun 2026 – Jul 2026',
    title: 'Digilife',
    tagline: '',
    highlights: [
      'Built an Electron retail POS with a local SQLite database and 80 mm receipt printing.',
      'Shipped a React Native scanner app with an admin dashboard of synced POS data.',
      'Designed offline-first sync between the POS and the mobile app through Supabase.',
      'Protected sensitive actions with email OTP and 6-digit backup admin keys.',
    ],
    tech: ['Electron.js', 'React Native', 'SQLite', 'Supabase'],
    link: '',
    screenshots: [],
    planet: {
      seed: 88.1,
      palette: { deep: '#04262b', mid: '#0e6d6b', high: '#5fe3c8', glow: '#3ef3ff' },
    },
  },
  {
    id: 'smooth-algo',
    kind: 'Software Engineering Intern',
    period: 'Jun 2025 – Jul 2025',
    title: 'Smooth Algo',
    tagline: '',
    highlights: [
      'Built WebRTC audio/video calls, screen sharing, and meeting-admin roles for an internal app.',
      'Implemented email OTP authentication (NodeMailer) and media storage on Google Cloud Storage.',
      'Cut the app size from 248 to 153 MB (−38%) by switching to Android App Bundle (AAB).',
    ],
    tech: ['React', 'React Native', 'WebRTC', 'WebSocket', 'Node.js', 'Google Cloud Storage'],
    link: '',
    screenshots: [],
    planet: {
      seed: 64.2,
      palette: { deep: '#06163d', mid: '#1c4fb0', high: '#6fb6ff', glow: '#4fd2ff' },
    },
  },
  {
    id: 'course-rag',
    kind: '',
    period: '2026',
    title: 'Course RAG Assistant',
    tagline: 'Q&A over university course PDFs',
    highlights: [
      'Designed hybrid retrieval (pgvector + French full-text search, RRF fusion) with LLM reranking.',
      'Generates answers with source citations; a relevance gate refuses out-of-scope questions.',
      'Hybrid search hit Recall@5 on 37/40 test questions vs 29/40 for full-text search alone.',
    ],
    tech: ['Python', 'FastAPI', 'Streamlit', 'PostgreSQL/pgvector', 'Gemini', 'Groq'],
    link: '',
    screenshots: [],
    planet: {
      seed: 31.4,
      palette: { deep: '#2a0716', mid: '#8c1d4a', high: '#ff7aa8', glow: '#ff5c8a' },
    },
  },
  {
    id: 'chessiworld',
    kind: '',
    period: '2024',
    title: 'Multiplayer Chess Game',
    tagline: '',
    highlights: [
      'Implemented chess rules from scratch, with real-time online matches over WebSocket.',
      'Built a Minimax bot with a search depth of 5 moves.',
    ],
    tech: ['React', 'Express.js', 'MongoDB', 'WebSocket'],
    link: '',
    screenshots: [{ id: 'chess', alt: 'The chess game mid-game, rendered in 3D' }],
    planet: {
      seed: 5.7,
      palette: { deep: '#111427', mid: '#4b5275', high: '#e9edf7', glow: '#aebeff' },
    },
  },
  // The owner chose to retain Gaya Coffee alongside the CV entries.
  {
    id: 'gaya-coffee',
    kind: 'Freelance project',
    period: '2026',
    title: 'Gaya Coffee',
    tagline: 'Menu Website with Admin Panel',
    highlights: [
      'Built a mobile-first menu site with category navigation and item detail views.',
      'Delivered an admin interface for staff to edit the menu; deployed on Vercel with Supabase as data source.',
    ],
    tech: ['Next.js', 'TypeScript', 'Supabase', 'Vercel'],
    link: 'https://gaya-menu.vercel.app/',
    screenshots: [],
    planet: {
      seed: 23.6,
      // Leaf green — the coffee plant, not the cup.
      palette: {
        deep: '#0c2112',
        mid: '#2c6a38',
        high: '#9fdc7c',
        glow: '#7dffa8',
      },
    },
  },
];

export const hasLiveLink = (project) => Boolean(project?.link);

/** The CV's date line for a project: "Freelance project · 2026". */
export function projectMeta(project) {
  return [project.kind, project.period].filter(Boolean).join(' · ');
}

/** Hash for the section as a whole. */
export const PROJECTS_HASH = '#projects';

/** Hash for one project, e.g. `#project/chessiworld`. */
export function projectHash(id) {
  return `#project/${id}`;
}

/** Parse a location hash back to a project id, or null. */
export function projectIdFromHash(hash) {
  const match = /^#project\/(.+)$/.exec(hash || '');
  if (!match) return null;
  try {
    const id = decodeURIComponent(match[1]);
    return projectById(id) ? id : null;
  } catch {
    return null;
  }
}

export function projectById(id) {
  return PROJECTS.find((p) => p.id === id) ?? null;
}

export default PROJECTS;
