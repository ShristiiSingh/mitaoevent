import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Search,
  Calendar,
  MapPin,
  Sparkles,
  ArrowRight,
  ArrowUpRight,
  X,
  Bookmark,
  Check,
  Play,
  Menu,
  Trash2,
  Zap,
  Trophy,
  Music,
  Cpu,
  Users,
  Clock,
  Info,
  ChevronDown,
  Flame,
  Shield,
  Compass,
  Lightbulb,
  Palette,
  Code2,
} from 'lucide-react';

// ============================================================================
// DATA: CLUBS & COMMUNITIES (Custom SVG Emblems + Distinct Identities)
// ============================================================================
const CLUBS_DATA = [
  {
    id: 'gdg',
    name: 'GDG MITAOE',
    fullName: 'Google Developer Group on Campus',
    tagline: 'Build for the future with Cloud, AI & Web.',
    color: '#3b82f6',
    accent: '#06b6d4',
    gradient: 'from-blue-600/30 via-cyan-500/20 to-indigo-900/40',
    borderGlow: 'hover:border-cyan-400/60',
    members: '420+ Builders',
    description:
      'GDG MITAOE is the flagship developer community bringing together students passionate about Google technologies, generative AI, Android, Flutter, and scalable cloud architectures. We host hands-on study jams, hackathons, and devfests.',
    focus: ['Generative AI', 'Cloud & DevOps', 'Flutter & Android', 'Open Source'],
    activities: [
      'Google Cloud Study Jams & Certification Cohorts',
      'Annual DevFest & Solution Challenge Sprints',
      'Weekly Code Labs & System Design Clinics',
      'Industry Mentor Fireside Chats',
    ],
  },
  {
    id: 'cipher',
    name: 'CIPHER',
    fullName: "IT Students' Executive Council",
    tagline: 'Code. Secure. Lead the IT ecosystem.',
    color: '#d4af37',
    accent: '#38bdf8',
    gradient: 'from-blue-900/40 via-slate-800/30 to-amber-900/20',
    borderGlow: 'hover:border-amber-400/60',
    members: '310+ Coders',
    description:
      "CIPHER is the official IT Students' Executive Council of MIT Academy of Engineering—bringing together algorithmic problem solvers, ethical hackers, and software architects through flagship hackathons, CTFs, and coding ladders.",
    focus: ['Hackathons', 'Ethical Hacking & CTF', 'DSA & ICPC', 'Cloud Systems'],
    activities: [
      'CodeSprint 24H Flagship Hackathon',
      'Bi-weekly Midnight CTF Tournaments',
      'Competitive Programming Ladders & Mock Contests',
      'Alumni Tech Mentorship & Resume Reviews',
    ],
  },
  {
    id: 'vertex',
    name: 'VERTEX',
    fullName: 'Gaming, Esports & Interactive Tech Club',
    tagline: 'Play hard. Build worlds. Dominate the arena.',
    color: '#a855f7',
    accent: '#f472b6',
    gradient: 'from-pink-500/25 via-violet-600/25 to-blue-600/30',
    borderGlow: 'hover:border-fuchsia-400/60',
    members: '280+ Gamers & Devs',
    description:
      'VERTEX is MITAOE’s hub for competitive esports, game development, and interactive digital experiences. From high-stakes Valorant and BGMI LAN tournaments to Unity game jams, we turn play into craft.',
    focus: ['Esports Tournaments', 'Game Dev', 'Interactive Media', 'LAN Events'],
    activities: [
      'Nexus Gaming & Esports Open Championship',
      '48-Hour Game Jam & Shader Showcase',
      'Campus FIFA, Valorant & Chess Leagues',
      'Streaming & Shoutcasting Production Crew',
    ],
  },
  {
    id: 'ecell',
    name: 'E-Cell MITAOE',
    fullName: 'MITAOE Entrepreneurship Cell',
    tagline: 'Ideate boldly. Pitch relentlessly. Build ventures.',
    color: '#f59e0b',
    accent: '#e2e8f0',
    gradient: 'from-slate-700/35 via-amber-500/20 to-zinc-900/50',
    borderGlow: 'hover:border-slate-300/60',
    members: '360+ Founders',
    description:
      'E-Cell MITAOE nurtures the startup ecosystem across Alandi and Pune. We connect student founders with angel investors, product leaders, and incubation grants to transform dorm-room ideas into scalable companies.',
    focus: ['Venture Building', 'Product Strategy', 'Angel Pitching', 'Growth Hacking'],
    activities: [
      'Startup Pitch Arena & Seed Grant Challenge',
      'Founder-in-Residence Mentorship Hours',
      'Zero-to-One Product Ideation Bootcamps',
      'Annual Entrepreneurship Summit & Expo',
    ],
  },
  {
    id: 'artcircle',
    name: 'MAC',
    fullName: "MIT AOE's Art Circle",
    tagline: 'Theatre, rhythm, design & unfiltered expression.',
    color: '#ec4899',
    accent: '#3b82f6',
    gradient: 'from-blue-600/30 via-pink-500/25 to-amber-500/20',
    borderGlow: 'hover:border-pink-400/60',
    members: '500+ Artists',
    description:
      "MIT AOE's Art Circle (MAC) is the cultural heartbeat of campus. Uniting actors, vocalists, contemporary dancers, cinematographers, and visual designers, MAC powers Nakshatra and represents MITAOE at prestigious youth festivals.",
    focus: ['Stage Theatre', 'Music & Bands', 'Contemporary Dance', 'Visual Design'],
    activities: [
      'Nakshatra Mainstage Production & Choreography',
      'Rangmanch Theatre & Design Showcase',
      'Purushottam Karandak & Firodiya Prep',
      'Acoustic Jam Nights at the Amphitheatre',
    ],
  },
];

// ============================================================================
// DATA: EVENTS (8 Rich Events matching the [Best UI] Campus Event & Club Hub brief)
// ============================================================================
const EVENTS_DATA = [
  {
    id: 'nakshatra-2026',
    title: 'Nakshatra 2026',
    subtitle: 'Annual Cultural & Performing Arts Festival',
    category: 'Cultural',
    tags: ['Cultural', 'Design'],
    date: 'Feb 19 – 21, 2027',
    time: '04:00 PM – 10:30 PM',
    venue: 'Main Amphitheatre & Central Lawn',
    clubId: 'artcircle',
    organizer: "MAC (MIT AOE's Art Circle)",
    shortDesc:
      'Three nights of electrifying live bands, pro-nites, theatrical masterpieces, fashion runways, and neon-lit street dance battles.',
    fullDesc:
      'Nakshatra is MITAOE’s crown-jewel cultural extravaganza drawing over 8,000 students from across Maharashtra. Expect immersive stage design, celebrity artist performances, inter-collegiate drama showcases, and late-night DJ arenas under the Alandi sky.',
    highlights: [
      'Celebrity Pro-Nite & EDM Finale',
      'Inter-College War of Bands & Rap Cypher',
      'VogueX Runway & Contemporary Choreography',
      'Food Street, Neon Art Installations & Film Fest',
    ],
    schedule: [
      { time: 'Day 1 • 05:00 PM', title: 'Grand Opening & Folk Fusion Showcase' },
      { time: 'Day 2 • 06:30 PM', title: 'Battle of Bands & Fashion Gala' },
      { time: 'Day 3 • 07:30 PM', title: 'Celebrity Concert & Laser Finale' },
    ],
    accent: 'from-fuchsia-600 via-pink-600 to-violet-700',
    glow: 'rgba(236, 72, 153, 0.35)',
    featured: true,
    pattern: 'aurora',
    baseInterested: 1248,
  },
  {
    id: 'singularity-2026',
    title: 'Singularity 2026',
    subtitle: 'Annual National Technical Festival',
    category: 'Tech',
    tags: ['Tech', 'Competitions'],
    date: 'Dec 28 – 29, 2026',
    time: '09:00 AM – 07:00 PM',
    venue: 'Innovation Hub & Main Auditorium',
    clubId: 'cipher',
    organizer: 'CIPHER × GDG On Campus',
    shortDesc:
      'The epicenter of engineering innovation—featuring ₹5L+ prize pools, robotics, AI sprints, keynote talks, and deep-tech expos.',
    fullDesc:
      'Singularity 2026 unites brilliant student engineers, researchers, and founders for 48 hours of radical creation. Witness high-voltage tech showcases, live prototype demos, and keynotes from pioneering technologists.',
    highlights: [
      '₹5,00,000+ Total Cash Prize Pool',
      'Autonomous Systems & Robotics Arena',
      'AI Innovation Track & Poster Expo',
      'Keynotes by Industry CTOs & Alumni',
    ],
    schedule: [
      { time: 'Day 1 • 09:30 AM', title: 'Keynote: Autonomous Systems in 2030' },
      { time: 'Day 1 • 02:00 PM', title: 'Tech Qualifiers & Hardware Trials' },
      { time: 'Day 2 • 04:00 PM', title: 'Grand Finals & Award Ceremony' },
    ],
    accent: 'from-cyan-500 via-blue-600 to-violet-700',
    glow: 'rgba(59, 130, 246, 0.38)',
    featured: true,
    pattern: 'grid',
    baseInterested: 984,
  },
  {
    id: 'inter-college-sports',
    title: 'Inter-College Sports Championship',
    subtitle: 'Football, Badminton & Athletics',
    category: 'Sports',
    tags: ['Sports', 'Competitions'],
    date: 'Jan 30 – 31, 2027',
    time: '04:00 PM – 10:00 PM',
    venue: 'MITAOE Turf & Indoor Sports Complex',
    clubId: 'vertex',
    organizer: 'Sports Council × VERTEX',
    shortDesc:
      'High-intensity floodlight 7-a-side football, indoor badminton singles/doubles, and track rivalries across 24 visiting colleges.',
    fullDesc:
      'Bringing stadium energy straight to Alandi. Fast-paced knockout brackets guarantee nonstop action, packed sidelines, live commentary, and championship trophies.',
    highlights: [
      'Floodlight 7-a-Side Artificial Turf Arena',
      'Synthetic Indoor Badminton Courts',
      'Golden Boot & Best Goalkeeper Trophies',
    ],
    schedule: [
      { time: 'Day 1 • 04:00 PM', title: 'Group Stage League Matches' },
      { time: 'Day 2 • 05:30 PM', title: 'Quarter & Semi Finals' },
      { time: 'Day 2 • 08:30 PM', title: 'Grand Finale Under Lights' },
    ],
    accent: 'from-sky-500 via-blue-600 to-emerald-500',
    glow: 'rgba(14, 165, 233, 0.32)',
    featured: false,
    pattern: 'grid',
    baseInterested: 526,
  },
  {
    id: 'codesprint-hackathon',
    title: 'CodeSprint Hackathon',
    subtitle: '24-Hour Overnight Coding Battle',
    category: 'Competitions',
    tags: ['Tech', 'Competitions'],
    date: 'Jan 16 – 17, 2027',
    time: '10:00 AM (Sat) – 10:00 AM (Sun)',
    venue: 'D-Wing Computing Labs & Atrium',
    clubId: 'cipher',
    organizer: 'CIPHER',
    shortDesc:
      '24 sleepless hours of caffeine, code, and breakthroughs. Build full-stack AI, FinTech, and CyberSecurity MVPs with mentor support.',
    fullDesc:
      'Form a squad of 2–4 builders and ship a working prototype in 24 hours. Industry mentors will be on the floor throughout the night to guide architecture, UI/UX, and your final jury pitch.',
    highlights: [
      '4 High-Impact Problem Tracks',
      'Midnight Pizza, Coffee Bar & Music',
      'Fast-track Internship Interviews for Finalists',
    ],
    schedule: [
      { time: '10:00 AM', title: 'Problem Reveal & Team Check-in' },
      { time: '09:00 PM', title: 'Midway Checkpoint & Mentor Feedback' },
      { time: '08:30 AM', title: 'Final Demo Expo & Jury Judging' },
    ],
    accent: 'from-blue-900 via-indigo-700 to-amber-500',
    glow: 'rgba(212, 175, 55, 0.3)',
    featured: false,
    pattern: 'circuit',
    baseInterested: 412,
  },
  {
    id: 'cloud-ai-devjam',
    title: 'Cloud & AI DevJam',
    subtitle: 'Hands-On Generative AI Workshop',
    category: 'Workshops',
    tags: ['Tech', 'Workshops'],
    date: 'Jan 09, 2027',
    time: '10:00 AM – 04:00 PM',
    venue: 'Seminar Hall 2, A-Wing',
    clubId: 'gdg',
    organizer: 'GDG On Campus • MITAOE',
    shortDesc:
      'Go from zero to deploying production RAG pipelines, serverless APIs, and scalable Gemini-powered web apps in one day.',
    fullDesc:
      'Bring your laptop and build alongside certified cloud architects. Every attendee leaves with a live deployed generative AI web app and an official GDG workshop completion badge.',
    highlights: [
      'Guided Live Coding & Cloud Sandbox',
      'Deploy a Full-Stack AI Copilot',
      'Google Cloud Swag & Digital Certificates',
    ],
    schedule: [
      { time: '10:00 AM', title: 'Modern Cloud Foundations & Containers' },
      { time: '01:00 PM', title: 'RAG Pipelines & Vector Databases' },
      { time: '03:00 PM', title: 'Live Deployment & Q&A Clinic' },
    ],
    accent: 'from-blue-500 via-emerald-500 to-amber-400',
    glow: 'rgba(59, 130, 246, 0.3)',
    featured: false,
    pattern: 'matrix',
    baseInterested: 368,
  },
  {
    id: 'startup-pitch-arena',
    title: 'Startup Pitch Arena',
    subtitle: 'Founder Showcase & Seed Grant Battle',
    category: 'Competitions',
    tags: ['Competitions', 'Workshops'],
    date: 'Feb 14, 2027',
    time: '02:00 PM – 06:30 PM',
    venue: 'Incubation Centre Auditorium',
    clubId: 'ecell',
    organizer: 'E-Cell MITAOE',
    shortDesc:
      'Pitch your venture in 5 minutes to real angel investors, startup founders, and incubation directors for seed grant consideration.',
    fullDesc:
      'Whether you have a napkin sketch or paying beta users, sharpen your business model, market sizing, and storytelling under live investor Q&A.',
    highlights: [
      'Direct Feedback from Pune Angel Network',
      'Incubation Desk & Cloud Credits for Top 3',
      'Networking Mixer with Alumni Founders',
    ],
    schedule: [
      { time: '02:00 PM', title: 'Deck Crafting Masterclass' },
      { time: '03:30 PM', title: '5-Minute Rapid Fire Pitches' },
      { time: '05:45 PM', title: 'Seed Grant Awards & Mixer' },
    ],
    accent: 'from-zinc-700 via-slate-600 to-amber-500',
    glow: 'rgba(245, 158, 11, 0.3)',
    featured: false,
    pattern: 'hex',
    baseInterested: 295,
  },
  {
    id: 'rangmanch-theatre-design',
    title: 'Rangmanch Theatre & Design Showcase',
    subtitle: 'One-Act Plays, Set Design & Illustration',
    category: 'Design',
    tags: ['Cultural', 'Design'],
    date: 'Feb 19, 2027',
    time: '03:00 PM – 07:00 PM',
    venue: 'Main Auditorium & Art Gallery',
    clubId: 'artcircle',
    organizer: "MAC (MIT AOE's Art Circle)",
    shortDesc:
      'A vibrant fusion of gripping one-act theatre, live mural painting, typography posters, and experimental stage design.',
    fullDesc:
      'Celebrating the intersection of storytelling and visual craft. Walk through the student-curated design gallery before taking a seat for acclaimed Marathi, Hindi, and English stage plays.',
    highlights: [
      'Multilingual One-Act Play Finals',
      'Live Digital Illustration & Poster Wall',
      'Best Script, Set Design & Direction Honours',
    ],
    schedule: [
      { time: '03:00 PM', title: 'Design Gallery Walkthrough' },
      { time: '04:15 PM', title: 'Mainstage One-Act Finals' },
      { time: '06:30 PM', title: 'Critique Session & Awards' },
    ],
    accent: 'from-pink-600 via-blue-600 to-amber-500',
    glow: 'rgba(236, 72, 153, 0.32)',
    featured: false,
    pattern: 'aurora',
    baseInterested: 319,
  },
  {
    id: 'nexus-gaming-open',
    title: 'Nexus Gaming & Esports Open',
    subtitle: 'Valorant, BGMI & FIFA LAN Arena',
    category: 'Sports',
    tags: ['Sports', 'Tech', 'Competitions'],
    date: 'Jan 24, 2027',
    time: '11:00 AM – 08:00 PM',
    venue: 'B-Wing Esports Arena',
    clubId: 'vertex',
    organizer: 'VERTEX',
    shortDesc:
      'High-refresh monitors, roaring crowd casts, and ₹75,000 in gaming gear up for grabs in the ultimate campus LAN showdown.',
    fullDesc:
      'Compete solo or with your 5-stack across Valorant, BGMI, and FC26. Featuring live stage casting, big-screen replay feeds, and side-stage retro console stations.',
    highlights: [
      '240Hz LAN Tournament Rigs',
      'Live Shoutcasting & Big Screen Feeds',
      'Cash Prizes & Custom VERTEX Merch',
    ],
    schedule: [
      { time: '11:00 AM', title: 'Team Check-in & Bracket Draw' },
      { time: '01:00 PM', title: 'Double-Elimination Qualifiers' },
      { time: '05:30 PM', title: 'Mainstage Grand Finals' },
    ],
    accent: 'from-pink-400 via-purple-600 to-blue-500',
    glow: 'rgba(168, 85, 247, 0.35)',
    featured: false,
    pattern: 'waves',
    baseInterested: 482,
  },
];

// ============================================================================
// BRAND EMBLEM: MITAOE LOGO
// ============================================================================
function MitaoeLogo({ className = 'w-9 h-9' }) {
  return (
    <svg viewBox="0 0 64 64" fill="none" className={className} aria-label="MITAOE Logo">
      <defs>
        <linearGradient id="mitaoeGrad" x1="0" y1="0" x2="64" y2="64" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="#8b5cf6" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#06b6d4" />
        </linearGradient>
      </defs>
      <rect width="64" height="64" rx="18" fill="url(#mitaoeGrad)" fillOpacity="0.18" stroke="url(#mitaoeGrad)" strokeWidth="2.5" />
      <path d="M16 44V20L32 34L48 20V44" stroke="url(#mitaoeGrad)" strokeWidth="4.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="32" cy="44" r="3" fill="#22d3ee" />
    </svg>
  );
}

// ============================================================================
// CLUB EMBLEMS
// ============================================================================
function ClubEmblem({ clubId, color = '#fff', size = 56 }) {
  switch (clubId) {
    case 'gdg':
      // Official Google Developer Groups On Campus • MITAOE circular badge
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-label="GDG On Campus MITAOE">
          <circle cx="50" cy="50" r="48" fill="#ffffff" stroke="rgba(255,255,255,0.4)" strokeWidth="1.5" />
          {/* Left bracket < (red top, blue bottom) */}
          <path d="M44 26L28 36L44 46" stroke="#EA4335" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M28 36L44 46" stroke="#4285F4" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M44 26L34 32.3" stroke="#EA4335" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M34 39.7L44 46" stroke="#4285F4" strokeWidth="5.5" strokeLinecap="round" />
          {/* Right bracket > (green top, yellow bottom) */}
          <path d="M56 26L72 36L56 46" stroke="#34A853" strokeWidth="5.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M72 36L56 46" stroke="#FBBC04" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M56 26L66 32.3" stroke="#34A853" strokeWidth="5.5" strokeLinecap="round" />
          <path d="M66 39.7L56 46" stroke="#FBBC04" strokeWidth="5.5" strokeLinecap="round" />
          <text x="50" y="62" textAnchor="middle" fill="#4b5563" fontSize="6.6" fontWeight="700" fontFamily="Inter, sans-serif">
            Google Developer Groups
          </text>
          <text x="50" y="72" textAnchor="middle" fill="#4285F4" fontSize="5.2" fontWeight="600" fontFamily="Inter, sans-serif">
            On Campus <tspan fill="#6b7280">• MITAOE</tspan>
          </text>
        </svg>
      );

    case 'cipher':
      // Deep navy circular seal with gold geometric stag/antler emblem
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-label="CIPHER MITAOE">
          <defs>
            <linearGradient id="cipherGold" x1="20" y1="20" x2="80" y2="80" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="50%" stopColor="#d4af37" />
              <stop offset="100%" stopColor="#a16207" />
            </linearGradient>
            <path id="cipherTopArc" d="M 16,50 A 34,34 0 1,1 84,50" />
            <path id="cipherBotArc" d="M 15,50 A 35,35 0 0,0 85,50" />
          </defs>
          <circle cx="50" cy="50" r="48" fill="#102a49" stroke="#e2e8f0" strokeWidth="1.5" />
          <circle cx="50" cy="50" r="44" fill="none" stroke="rgba(212,175,55,0.45)" strokeWidth="0.8" />
          {/* Curved text */}
          <text fill="#f8fafc" fontSize="6.1" fontWeight="700" letterSpacing="0.8" fontFamily="Inter, sans-serif">
            <textPath href="#cipherTopArc" startOffset="50%" textAnchor="middle">
              ★ MIT ACADEMY OF ENGINEERING ★
            </textPath>
          </text>
          <text fill="#f8fafc" fontSize="5.4" fontWeight="600" letterSpacing="0.6" fontFamily="Inter, sans-serif">
            <textPath href="#cipherBotArc" startOffset="50%" textAnchor="middle">
              IT STUDENTS&apos; EXECUTIVE COUNCIL
            </textPath>
          </text>
          {/* Gold Stag / Antler geometric mark */}
          <path d="M50 76 L45 58 L50 53 L55 58 Z" fill="url(#cipherGold)" />
          <path d="M46 56 L36 46 C31 41 30 33 35 28 M35 42 C29 40 27 35 29 31 M38 38 C36 33 38 29 40 27" stroke="url(#cipherGold)" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <path d="M54 56 L64 46 C69 41 70 33 65 28 M65 42 C71 40 73 35 71 31 M62 38 C64 33 62 29 60 27" stroke="url(#cipherGold)" strokeWidth="3.2" strokeLinecap="round" fill="none" />
          <text x="50" y="38" textAnchor="middle" fill="#f8fafc" fontSize="7.2" fontWeight="700" letterSpacing="0.8" fontFamily="Space Grotesk, sans-serif">
            CIPHER
          </text>
        </svg>
      );

    case 'vertex':
      // Soft pink -> violet -> electric blue gradient with cream V/M controller emblem (× and ÷)
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-label="VERTEX MITAOE">
          <defs>
            <linearGradient id="vertexBg" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#f5c6d6" />
              <stop offset="48%" stopColor="#8b5cf6" />
              <stop offset="100%" stopColor="#2563eb" />
            </linearGradient>
          </defs>
          <circle cx="50" cy="50" r="48" fill="url(#vertexBg)" />
          {/* Left grip with × */}
          <path d="M22 44 L34 38 L42 66 L32 76 L20 62 Z" fill="#ecfccb" opacity="0.95" />
          <path d="M26 52 L34 60 M34 52 L26 60" stroke="#7c3aed" strokeWidth="3.2" strokeLinecap="round" />
          {/* Right grip with ÷ */}
          <path d="M78 44 L66 38 L58 66 L68 76 L80 62 Z" fill="#ecfccb" opacity="0.95" />
          <path d="M66 56 H74" stroke="#4f46e5" strokeWidth="3.2" strokeLinecap="round" />
          <circle cx="70" cy="50.5" r="2" fill="#4f46e5" />
          <circle cx="70" cy="61.5" r="2" fill="#4f46e5" />
          {/* Central bold V/M */}
          <path d="M30 28 L50 66 L70 28 L61 28 L50 49 L39 28 Z" fill="#ecfccb" />
        </svg>
      );

    case 'ecell':
      // Crisp white circle with bold stacked black E (curved right cutout) + e-cell MITAOE
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-label="e-cell MITAOE">
          <circle cx="50" cy="50" r="48" fill="#ffffff" />
          {/* Stacked E bars with curved right cutout */}
          <path d="M34 18 H66 A22 22 0 0 0 60 28 H34 Z" fill="#09090b" />
          <rect x="34" y="32" width="23" height="10" fill="#09090b" />
          <path d="M34 46 H60 A22 22 0 0 0 66 56 H34 Z" fill="#09090b" />
          <text x="50" y="72" textAnchor="middle" fill="#09090b" fontSize="14.5" fontWeight="600" fontFamily="Inter, sans-serif">
            e-cell
          </text>
          <text x="50" y="83" textAnchor="middle" fill="#09090b" fontSize="6.5" fontWeight="700" letterSpacing="2.4" fontFamily="Inter, sans-serif">
            MITAOE
          </text>
        </svg>
      );

    case 'artcircle':
      // Vibrant paint-splash circle with white ring, tilted white banner "MAC", theatre mask & trophy
      return (
        <svg width={size} height={size} viewBox="0 0 100 100" fill="none" aria-label="MAC MIT AOE Art Circle">
          <defs>
            <linearGradient id="macSplash" x1="0" y1="0" x2="100" y2="100" gradientUnits="userSpaceOnUse">
              <stop offset="0%" stopColor="#1d4ed8" />
              <stop offset="40%" stopColor="#ec4899" />
              <stop offset="72%" stopColor="#f97316" />
              <stop offset="100%" stopColor="#facc15" />
            </linearGradient>
            <path id="macTopArc" d="M 22,50 A 28,28 0 0,1 78,50" />
            <path id="macBotArc" d="M 20,52 A 30,30 0 0,0 80,52" />
          </defs>
          <circle cx="50" cy="50" r="48" fill="url(#macSplash)" />
          <circle cx="24" cy="30" r="14" fill="#2563eb" opacity="0.65" />
          <circle cx="76" cy="70" r="16" fill="#06b6d4" opacity="0.55" />
          <circle cx="74" cy="24" r="12" fill="#f43f5e" opacity="0.65" />
          <circle cx="50" cy="50" r="36" fill="rgba(29,78,216,0.75)" stroke="#ffffff" strokeWidth="2.2" />
          <text fill="#ffffff" fontSize="6.5" fontWeight="700" letterSpacing="1" fontFamily="Inter, sans-serif">
            <textPath href="#macTopArc" startOffset="52%" textAnchor="middle">
              MIT AOE&apos;S
            </textPath>
          </text>
          {/* Theatre mask icon */}
          <path d="M44 33 C44 39 48 42 50 42 C52 42 56 39 56 33 Z" fill="#ffffff" opacity="0.95" />
          <circle cx="47.5" cy="36" r="1" fill="#1d4ed8" />
          <circle cx="52.5" cy="36" r="1" fill="#1d4ed8" />
          {/* Tilted white ribbon banner */}
          <g transform="rotate(14 50 50)">
            <rect x="14" y="40" width="72" height="20" rx="2" fill="#ffffff" />
            <text x="50" y="55" textAnchor="middle" fill="#1e3a8a" fontSize="14.5" fontWeight="800" letterSpacing="3" fontFamily="Syne, sans-serif">
              MAC
            </text>
          </g>
          {/* Small trophy icon */}
          <path d="M46 65 H54 V68 C54 70.5 52 72 50 72 C48 72 46 70.5 46 68 Z" fill="#ffffff" />
          <rect x="49" y="72" width="2" height="3" fill="#ffffff" />
          <rect x="47" y="75" width="6" height="1.5" fill="#ffffff" />
          <text fill="#ffffff" fontSize="6.8" fontWeight="700" letterSpacing="0.8" fontFamily="Inter, sans-serif">
            <textPath href="#macBotArc" startOffset="50%" textAnchor="middle">
              Art Circle
            </textPath>
          </text>
        </svg>
      );

    default:
      return <Sparkles color={color} size={size * 0.7} />;
  }
}

// ============================================================================
// GENERATIVE HERO CANVAS (Interactive Starfield + Glowing Energy Waves)
// ============================================================================
function CinematicHeroCanvas() {
  const canvasRef = useRef(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    let animId;
    let width = (canvas.width = window.innerWidth);
    let height = (canvas.height = window.innerHeight);

    const mouse = { x: width * 0.5, y: height * 0.5, tx: width * 0.5, ty: height * 0.5 };

    const particles = Array.from({ length: 85 }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      r: Math.random() * 1.8 + 0.4,
      vx: (Math.random() - 0.5) * 0.35,
      vy: (Math.random() - 0.5) * 0.35,
      hue: Math.random() > 0.5 ? 255 : 198,
      alpha: Math.random() * 0.6 + 0.2,
    }));

    const handleResize = () => {
      width = canvas.width = window.innerWidth;
      height = canvas.height = window.innerHeight;
    };
    const handleMouse = (e) => {
      mouse.tx = e.clientX;
      mouse.ty = e.clientY;
    };

    window.addEventListener('resize', handleResize);
    window.addEventListener('mousemove', handleMouse);

    let t = 0;
    const draw = () => {
      t += 0.008;
      mouse.x += (mouse.tx - mouse.x) * 0.04;
      mouse.y += (mouse.ty - mouse.y) * 0.04;

      ctx.fillStyle = '#050508';
      ctx.fillRect(0, 0, width, height);

      // Ambient nebula blobs
      const g1 = ctx.createRadialGradient(
        width * 0.25 + Math.sin(t) * 60,
        height * 0.3 + Math.cos(t * 0.8) * 40,
        10,
        width * 0.25,
        height * 0.3,
        width * 0.48
      );
      g1.addColorStop(0, 'rgba(124, 58, 237, 0.24)');
      g1.addColorStop(1, 'rgba(5, 5, 8, 0)');
      ctx.fillStyle = g1;
      ctx.fillRect(0, 0, width, height);

      const g2 = ctx.createRadialGradient(
        width * 0.78 + Math.cos(t * 0.9) * 50,
        height * 0.62 + Math.sin(t * 0.7) * 50,
        10,
        width * 0.78,
        height * 0.62,
        width * 0.45
      );
      g2.addColorStop(0, 'rgba(14, 165, 233, 0.2)');
      g2.addColorStop(1, 'rgba(5, 5, 8, 0)');
      ctx.fillStyle = g2;
      ctx.fillRect(0, 0, width, height);

      // Mouse interactive spotlight
      const gm = ctx.createRadialGradient(mouse.x, mouse.y, 0, mouse.x, mouse.y, 320);
      gm.addColorStop(0, 'rgba(139, 92, 246, 0.14)');
      gm.addColorStop(1, 'rgba(5, 5, 8, 0)');
      ctx.fillStyle = gm;
      ctx.fillRect(0, 0, width, height);

      // Subtle futuristic perspective grid at bottom
      ctx.save();
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.08)';
      ctx.lineWidth = 1;
      const horizon = height * 0.68;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(width * 0.5 + i * 55, horizon);
        ctx.lineTo(width * 0.5 + i * 240, height + 40);
        ctx.stroke();
      }
      for (let j = 0; j < 7; j++) {
        const y = horizon + Math.pow((j + ((t * 1.4) % 1)) / 7, 1.9) * (height - horizon + 40);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(width, y);
        ctx.stroke();
      }
      ctx.restore();

      // Flowing wave ribbons
      for (let w = 0; w < 2; w++) {
        ctx.beginPath();
        ctx.strokeStyle = w === 0 ? 'rgba(139, 92, 246, 0.18)' : 'rgba(14, 165, 233, 0.15)';
        ctx.lineWidth = 1.5;
        for (let x = 0; x <= width; x += 18) {
          const y =
            height * 0.54 +
            Math.sin(x * 0.004 + t * (1.2 + w * 0.5) + w * 2) * (42 + w * 20) +
            Math.cos(x * 0.002 - t) * 20;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.stroke();
      }

      // Starfield & subtle constellation lines
      particles.forEach((p, idx) => {
        p.x += p.vx;
        p.y += p.vy;
        if (p.x < 0) p.x = width;
        if (p.x > width) p.x = 0;
        if (p.y < 0) p.y = height;
        if (p.y > height) p.y = 0;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
        ctx.fillStyle = `hsla(${p.hue}, 90%, 72%, ${p.alpha})`;
        ctx.fill();

        for (let j = idx + 1; j < particles.length; j++) {
          const q = particles[j];
          const dx = p.x - q.x;
          const dy = p.y - q.y;
          const dist = dx * dx + dy * dy;
          if (dist < 13000) {
            ctx.beginPath();
            ctx.strokeStyle = `rgba(129, 140, 248, ${(1 - dist / 13000) * 0.1})`;
            ctx.lineWidth = 0.7;
            ctx.moveTo(p.x, p.y);
            ctx.lineTo(q.x, q.y);
            ctx.stroke();
          }
        }
      });

      animId = requestAnimationFrame(draw);
    };
    draw();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', handleResize);
      window.removeEventListener('mousemove', handleMouse);
    };
  }, []);

  return <canvas ref={canvasRef} className="absolute inset-0 w-full h-full pointer-events-none" />;
}

// ============================================================================
// REUSABLE: GENERATIVE EVENT POSTER ARTWORK
// ============================================================================
function EventPoster({ event, className = 'h-56' }) {
  return (
    <div className={`relative overflow-hidden bg-[#0a0a12] ${className}`}>
      {/* Layered animated mesh gradient */}
      <div
        className={`absolute inset-0 bg-gradient-to-br ${event.accent} opacity-75 transition-transform duration-700 group-hover:scale-110`}
      />
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_30%_20%,rgba(255,255,255,0.22),transparent_55%)]" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#07070c] via-[#07070c]/35 to-transparent" />

      {/* Geometric SVG Texture Overlay */}
      <svg className="absolute inset-0 w-full h-full opacity-25 mix-blend-overlay" xmlns="http://www.w3.org/2000/svg">
        {event.pattern === 'grid' && (
          <defs>
            <pattern id={`p-${event.id}`} width="28" height="28" patternUnits="userSpaceOnUse">
              <path d="M28 0H0V28" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
        )}
        {event.pattern === 'hex' && (
          <defs>
            <pattern id={`p-${event.id}`} width="40" height="40" patternUnits="userSpaceOnUse">
              <circle cx="20" cy="20" r="14" fill="none" stroke="white" strokeWidth="1" />
            </pattern>
          </defs>
        )}
        {event.pattern === 'circuit' && (
          <defs>
            <pattern id={`p-${event.id}`} width="36" height="36" patternUnits="userSpaceOnUse">
              <path d="M0 18H12L18 12H36M18 0V12" fill="none" stroke="white" strokeWidth="1" />
              <circle cx="18" cy="12" r="2" fill="white" />
            </pattern>
          </defs>
        )}
        {event.pattern === 'waves' && (
          <defs>
            <pattern id={`p-${event.id}`} width="60" height="24" patternUnits="userSpaceOnUse">
              <path d="M0 12 Q15 0 30 12 T60 12" fill="none" stroke="white" strokeWidth="1.2" />
            </pattern>
          </defs>
        )}
        {event.pattern === 'matrix' && (
          <defs>
            <pattern id={`p-${event.id}`} width="22" height="22" patternUnits="userSpaceOnUse">
              <circle cx="11" cy="11" r="1.4" fill="white" />
            </pattern>
          </defs>
        )}
        {event.pattern === 'aurora' && (
          <defs>
            <pattern id={`p-${event.id}`} width="80" height="80" patternUnits="userSpaceOnUse">
              <path d="M0 80L80 0" stroke="white" strokeWidth="0.8" />
            </pattern>
          </defs>
        )}
        <rect width="100%" height="100%" fill={`url(#p-${event.id})`} />
      </svg>

      {/* Oversized watermark typography */}
      <div className="absolute -bottom-3 -right-2 font-syne font-extrabold text-6xl sm:text-7xl text-white/[0.07] tracking-tighter select-none pointer-events-none leading-none">
        {event.title.split(' ')[0].toUpperCase()}
      </div>

      {/* Category Pill */}
      <div className="absolute top-4 left-4 flex items-center gap-2">
        <span className="px-3 py-1 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-black/45 backdrop-blur-md border border-white/20 text-white">
          {event.category}
        </span>
        {event.featured && (
          <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold uppercase tracking-wider bg-violet-500/35 backdrop-blur-md border border-violet-300/40 text-violet-100 flex items-center gap-1">
            <Flame size={11} /> Flagship
          </span>
        )}
      </div>

      {/* Date pill top right */}
      <div className="absolute top-4 right-4 px-2.5 py-1 rounded-full text-[11px] font-medium bg-black/45 backdrop-blur-md border border-white/15 text-slate-100">
        {event.date.split(',')[0]}
      </div>
    </div>
  );
}

// ============================================================================
// MAIN APPLICATION
// ============================================================================
export default function App() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedEvent, setSelectedEvent] = useState(null);
  const [selectedClub, setSelectedClub] = useState(null);
  const [myEventsOpen, setMyEventsOpen] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const [toast, setToast] = useState(null);
  const [myEventsTab, setMyEventsTab] = useState('registered');
  const [cursorPos, setCursorPos] = useState({ x: -100, y: -100 });
  const [activeChapter, setActiveChapter] = useState(0);

  // Persisted demo registrations & saved events
  const [registeredIds, setRegisteredIds] = useState(() => {
    try {
      const saved = localStorage.getItem('mitaoe_registered_ids');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  const [savedIds, setSavedIds] = useState(() => {
    try {
      const saved = localStorage.getItem('mitaoe_saved_ids');
      return saved ? JSON.parse(saved) : [];
    } catch {
      return [];
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('mitaoe_registered_ids', JSON.stringify(registeredIds));
    } catch {
      // ignore storage errors
    }
  }, [registeredIds]);

  useEffect(() => {
    try {
      localStorage.setItem('mitaoe_saved_ids', JSON.stringify(savedIds));
    } catch {
      // ignore storage errors
    }
  }, [savedIds]);

  // Scroll-spy for cinematic chapter dots
  useEffect(() => {
    const ids = ['hero', 'chapter-cultural', 'chapter-tech', 'chapter-sports', 'events', 'clubs'];
    const handleChapterScroll = () => {
      const mid = window.scrollY + window.innerHeight * 0.45;
      for (let i = ids.length - 1; i >= 0; i--) {
        const el = document.getElementById(ids[i]);
        if (el && el.offsetTop <= mid) {
          setActiveChapter(i);
          break;
        }
      }
    };
    window.addEventListener('scroll', handleChapterScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleChapterScroll);
  }, []);

  // Scroll state & subtle magnetic cursor glow
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    const onMouseMove = (e) => setCursorPos({ x: e.clientX, y: e.clientY });
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('mousemove', onMouseMove, { passive: true });
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, []);

  // Intersection Observer for scroll-reveal animations
  useEffect(() => {
    const els = document.querySelectorAll('.reveal');
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('reveal-visible');
          }
        });
      },
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, [activeCategory, searchQuery]);

  // Escape key closes modals/drawers
  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        setSelectedEvent(null);
        setSelectedClub(null);
        setMyEventsOpen(false);
        setReelOpen(false);
        setMobileMenuOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, []);

  const showToast = (msg) => {
    setToast(msg);
    setTimeout(() => setToast(null), 2600);
  };

  const toggleRegister = (event) => {
    if (registeredIds.includes(event.id)) {
      setRegisteredIds((prev) => prev.filter((id) => id !== event.id));
      showToast(`Removed registration for ${event.title}`);
    } else {
      setRegisteredIds((prev) => [...prev, event.id]);
      showToast(`Registered for ${event.title} (Demo saved locally)`);
    }
  };

  const toggleSave = (event) => {
    if (savedIds.includes(event.id)) {
      setSavedIds((prev) => prev.filter((id) => id !== event.id));
      showToast(`Removed ${event.title} from Saved`);
    } else {
      setSavedIds((prev) => [...prev, event.id]);
      showToast(`Saved ${event.title} to My Events`);
    }
  };

  const categories = ['All', 'Tech', 'Design', 'Cultural', 'Sports', 'Workshops', 'Competitions'];

  const featuredEvent = useMemo(
    () => EVENTS_DATA.find((e) => e.id === 'nakshatra-2026') || EVENTS_DATA[0],
    []
  );

  const getInterestedCount = (ev) =>
    ev.baseInterested + (registeredIds.includes(ev.id) ? 1 : 0) + (savedIds.includes(ev.id) ? 1 : 0);

  const filteredEvents = useMemo(() => {
    return EVENTS_DATA.filter((ev) => {
      const matchesCat =
        activeCategory === 'All' ||
        ev.category === activeCategory ||
        ev.tags.includes(activeCategory);
      const q = searchQuery.trim().toLowerCase();
      const matchesSearch =
        !q ||
        ev.title.toLowerCase().includes(q) ||
        ev.subtitle.toLowerCase().includes(q) ||
        ev.shortDesc.toLowerCase().includes(q) ||
        ev.organizer.toLowerCase().includes(q) ||
        ev.category.toLowerCase().includes(q);
      return matchesCat && matchesSearch;
    });
  }, [activeCategory, searchQuery]);

  const totalMyCount = new Set([...registeredIds, ...savedIds]).size;

  const scrollTo = (id) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <div className="min-h-screen bg-[#050508] text-slate-100 font-inter selection:bg-violet-500/40 selection:text-white overflow-x-clip relative">
      {/* Custom Styles & Animations */}
      <style>{`
        .font-syne { font-family: 'Syne', sans-serif; }
        .font-grotesk { font-family: 'Space Grotesk', sans-serif; }
        .font-inter { font-family: 'Inter', sans-serif; }

        .reveal {
          opacity: 0;
          transform: translateY(28px);
          transition: opacity 0.8s cubic-bezier(0.22, 1, 0.36, 1), transform 0.8s cubic-bezier(0.22, 1, 0.36, 1);
        }
        .reveal-visible {
          opacity: 1;
          transform: translateY(0);
        }

        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          display: flex;
          width: max-content;
          animation: marquee 28s linear infinite;
        }
        .animate-marquee:hover {
          animation-play-state: paused;
        }

        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px); }
          50% { transform: translateY(-10px); }
        }
        .animate-float { animation: floatSlow 5s ease-in-out infinite; }

        @keyframes textReveal {
          0% { opacity: 0; transform: translateY(42px) skewY(2deg); filter: blur(8px); }
          100% { opacity: 1; transform: translateY(0) skewY(0deg); filter: blur(0); }
        }
        .hero-word {
          display: inline-block;
          opacity: 0;
          animation: textReveal 0.9s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .glass {
          background: rgba(15, 15, 24, 0.58);
          backdrop-filter: blur(18px);
          -webkit-backdrop-filter: blur(18px);
          border: 1px solid rgba(255, 255, 255, 0.09);
        }
        .noise-overlay {
          background-image: radial-gradient(rgba(255,255,255,0.03) 1px, transparent 0);
          background-size: 24px 24px;
        }
        .glow-text {
          text-shadow: 0 0 38px rgba(139, 92, 246, 0.45), 0 0 80px rgba(14, 165, 233, 0.25);
        }
      `}</style>

      {/* Subtle desktop cursor glow */}
      <div
        className="hidden lg:block fixed w-72 h-72 rounded-full pointer-events-none z-40 transition-transform duration-150 ease-out"
        style={{
          left: cursorPos.x - 144,
          top: cursorPos.y - 144,
          background: 'radial-gradient(circle, rgba(124,58,237,0.09) 0%, rgba(14,165,233,0.04) 40%, transparent 70%)',
        }}
      />

      {/* Right-side Minimal Chapter Progress Rail (inspired by luxury editorial scroll sites) */}
      <div className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-40 flex-col items-end gap-3.5">
        {[
          { id: 'hero', label: '01 • Campus' },
          { id: 'chapter-cultural', label: '02 • Nakshatra' },
          { id: 'chapter-tech', label: '03 • Singularity' },
          { id: 'chapter-sports', label: '04 • Arenas' },
          { id: 'events', label: '05 • Events' },
          { id: 'clubs', label: '06 • Clubs' },
        ].map((ch, idx) => (
          <button
            key={ch.id}
            onClick={() => scrollTo(ch.id)}
            className="group flex items-center gap-2.5 focus:outline-none"
          >
            <span
              className={`text-[10px] font-grotesk uppercase tracking-[0.2em] transition-all duration-300 ${
                activeChapter === idx
                  ? 'text-white opacity-100 translate-x-0'
                  : 'text-slate-400 opacity-0 translate-x-2 group-hover:opacity-100 group-hover:translate-x-0'
              }`}
            >
              {ch.label}
            </span>
            <span
              className={`rounded-full transition-all duration-300 ${
                activeChapter === idx
                  ? 'w-2.5 h-2.5 bg-gradient-to-r from-violet-400 to-cyan-300 shadow-[0_0_12px_rgba(34,211,238,0.8)]'
                  : 'w-1.5 h-1.5 bg-white/30 group-hover:bg-white/70'
              }`}
            />
          </button>
        ))}
      </div>

      {/* ====================================================================
          TOP NAVIGATION BAR
      ==================================================================== */}
      <header
        className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 px-4 sm:px-6 ${
          scrolled ? 'py-3' : 'py-5'
        }`}
      >
        <nav
          className={`max-w-7xl mx-auto rounded-2xl px-4 sm:px-6 py-3 flex items-center justify-between transition-all duration-300 ${
            scrolled
              ? 'glass shadow-[0_12px_40px_rgba(0,0,0,0.45)] border-white/15'
              : 'bg-black/20 backdrop-blur-md border border-white/10'
          }`}
        >
          {/* Brand */}
          <button
            onClick={() => scrollTo('hero')}
            className="flex items-center gap-3 text-left group"
          >
            <MitaoeLogo className="w-9 h-9 group-hover:scale-105 transition-transform" />
            <div>
              <div className="font-syne font-extrabold text-sm sm:text-base text-white tracking-wide leading-none">
                MITAOE
              </div>
              <div className="text-[10px] font-grotesk uppercase tracking-[0.2em] text-cyan-300/80 mt-0.5">
                Alandi • Pune
              </div>
            </div>
          </button>

          {/* Desktop Links */}
          <div className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-300">
            {[
              { label: 'Discover', id: 'discover' },
              { label: 'Festivals', id: 'festivals' },
              { label: 'Events', id: 'events' },
              { label: 'Clubs', id: 'clubs' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="hover:text-white transition-colors relative group"
              >
                {item.label}
                <span className="absolute -bottom-1 left-0 w-0 h-[2px] bg-gradient-to-r from-violet-400 to-cyan-400 transition-all duration-300 group-hover:w-full" />
              </button>
            ))}
          </div>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setMyEventsOpen(true)}
              className="flex items-center gap-2 px-3.5 sm:px-4 py-2 rounded-xl text-xs sm:text-sm font-semibold bg-gradient-to-r from-violet-600/90 to-blue-600/90 hover:from-violet-500 hover:to-cyan-500 text-white shadow-[0_0_25px_rgba(124,58,237,0.35)] transition-all"
            >
              <Bookmark size={15} />
              <span className="hidden sm:inline">My Events</span>
              <span className="px-1.5 py-0.5 rounded-md bg-black/30 text-[11px] font-bold">
                {totalMyCount}
              </span>
            </button>

            <button
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="md:hidden p-2 rounded-xl bg-white/5 border border-white/10 text-white"
              aria-label="Toggle Menu"
            >
              {mobileMenuOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-2 max-w-7xl mx-auto rounded-2xl glass p-4 flex flex-col gap-2 border border-white/15 animate-fadeIn">
            {[
              { label: 'Discover Campus', id: 'discover' },
              { label: 'Festivals & Arenas', id: 'festivals' },
              { label: 'Upcoming Events', id: 'events' },
              { label: 'Clubs & Communities', id: 'clubs' },
            ].map((item) => (
              <button
                key={item.id}
                onClick={() => scrollTo(item.id)}
                className="w-full text-left px-4 py-3 rounded-xl text-sm font-medium text-slate-200 hover:bg-white/10 hover:text-white transition"
              >
                {item.label}
              </button>
            ))}
          </div>
        )}
      </header>

      {/* ====================================================================
          HERO: FULL-SCREEN CINEMATIC OPENING EXPERIENCE
      ==================================================================== */}
      <section
        id="hero"
        className="relative min-h-screen flex flex-col items-center justify-center px-4 sm:px-6 pt-28 pb-16 overflow-hidden"
      >
        <CinematicHeroCanvas />
        <div className="absolute inset-0 noise-overlay pointer-events-none opacity-60" />

        {/* Content */}
        <div className="relative z-10 max-w-6xl mx-auto text-center">
          {/* Eyebrow */}
          <div
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass border border-violet-400/30 text-xs sm:text-sm font-grotesk text-violet-200 mb-8 hero-word"
            style={{ animationDelay: '0.1s' }}
          >
            <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
            MIT Academy of Engineering • Alandi, Pune
          </div>

          {/* Oversized Animated Headline */}
          <h1 className="font-syne font-extrabold tracking-[-0.04em] leading-[0.95] text-5xl sm:text-7xl md:text-8xl lg:text-[7.2rem] mb-7">
            <span
              className="hero-word bg-gradient-to-b from-white via-white to-slate-400 bg-clip-text text-transparent block sm:inline"
              style={{ animationDelay: '0.25s' }}
            >
              DISCOVER.
            </span>{' '}
            <span
              className="hero-word bg-gradient-to-r from-violet-400 via-fuchsia-300 to-cyan-300 bg-clip-text text-transparent glow-text block sm:inline"
              style={{ animationDelay: '0.45s' }}
            >
              CONNECT.
            </span>
            <br className="hidden md:block" />
            <span
              className="hero-word bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent block mt-1 sm:mt-2"
              style={{ animationDelay: '0.65s' }}
            >
              EXPERIENCE.
            </span>
          </h1>

          {/* Subtitle */}
          <p
            className="max-w-2xl mx-auto text-base sm:text-lg text-slate-300/90 font-inter leading-relaxed mb-10 hero-word"
            style={{ animationDelay: '0.85s' }}
          >
            Your cinematic gateway to MITAOE’s flagship festivals, midnight hackathons,
            inter-college sports arenas, and student-led innovation communities.
          </p>

          {/* CTAs */}
          <div
            className="flex flex-col sm:flex-row items-center justify-center gap-4 hero-word"
            style={{ animationDelay: '1.05s' }}
          >
            <button
              onClick={() => scrollTo('events')}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl bg-gradient-to-r from-violet-600 via-purple-600 to-blue-600 hover:from-violet-500 hover:to-cyan-500 text-white font-grotesk font-semibold text-base shadow-[0_0_40px_rgba(124,58,237,0.45)] transition-all duration-300 flex items-center justify-center gap-2 group"
            >
              Explore Events
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-1" />
            </button>
            <button
              onClick={() => setReelOpen(true)}
              className="w-full sm:w-auto px-8 py-4 rounded-2xl glass border border-white/15 hover:border-cyan-400/50 text-white font-grotesk font-semibold text-base flex items-center justify-center gap-2.5 transition-all group"
            >
              <span className="w-7 h-7 rounded-full bg-white/10 group-hover:bg-cyan-400/20 flex items-center justify-center transition">
                <Play size={13} className="fill-white ml-0.5" />
              </span>
              Watch Reel
            </button>
          </div>
        </div>

        {/* Scroll Indicator */}
        <button
          onClick={() => scrollTo('discover')}
          className="relative z-10 mt-16 flex flex-col items-center gap-2 text-slate-400 hover:text-cyan-300 transition animate-float"
          aria-label="Scroll to Discover"
        >
          <span className="text-[11px] font-grotesk uppercase tracking-[0.25em]">
            Scroll to Explore
          </span>
          <div className="w-6 h-10 rounded-full border border-white/25 flex justify-center pt-2">
            <div className="w-1 h-2.5 rounded-full bg-cyan-400 animate-bounce" />
          </div>
        </button>
      </section>

      {/* ====================================================================
          SCENE 1: DISCOVER MITAOE CAMPUS
      ==================================================================== */}
      <section id="discover" className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
        <div className="absolute top-1/2 left-0 w-[500px] h-[500px] bg-violet-700/15 blur-[140px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="grid lg:grid-cols-12 gap-10 lg:gap-14 items-end">
            <div className="lg:col-span-7 reveal">
              <div className="text-xs font-grotesk uppercase tracking-[0.28em] text-cyan-400 mb-4 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-cyan-400" /> Scene 01 — The Campus
              </div>
              <h2 className="font-syne font-extrabold text-4xl sm:text-5xl lg:text-6xl leading-[1.03] text-white mb-6">
                Where Alandi Heritage Meets{' '}
                <span className="bg-gradient-to-r from-violet-400 to-cyan-300 bg-clip-text text-transparent">
                  Futuristic Engineering.
                </span>
              </h2>
              <p className="text-slate-300/90 text-base sm:text-lg leading-relaxed max-w-2xl">
                Nestled on the serene banks of Indrayani in Alandi, Pune, MIT Academy of Engineering
                is an autonomous powerhouse of curiosity. When the lecture halls dim, the campus
                transforms—amphitheatres erupt with music, robotics arenas spark to life, and
                founders pitch the next wave of deep tech.
              </p>
            </div>

            <div className="lg:col-span-5 reveal">
              <div className="glass rounded-3xl p-6 sm:p-8 border border-white/10 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-40 h-40 bg-blue-500/20 blur-3xl pointer-events-none" />
                <div className="flex items-center justify-between mb-4">
                  <span className="text-xs font-grotesk uppercase tracking-widest text-slate-400">
                    Campus Pulse • 2026–27
                  </span>
                  <span className="px-2.5 py-1 rounded-full text-[10px] font-semibold bg-emerald-500/15 text-emerald-300 border border-emerald-400/30">
                    Season Live
                  </span>
                </div>
                <div className="text-sm text-slate-300 leading-relaxed mb-5">
                  Explore <span className="text-white font-semibold">13 curated flagship, technical, cultural, sports & workshop events</span> happening across our innovation hubs, turf arenas, and main amphitheatre.
                </div>
                <button
                  onClick={() => scrollTo('events')}
                  className="text-sm font-semibold text-cyan-300 hover:text-white flex items-center gap-1.5 transition"
                >
                  Jump to live calendar <ArrowUpRight size={16} />
                </button>
              </div>
            </div>
          </div>

          {/* Animated Stats Bento */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-14 reveal">
            {[
              { value: '40+', label: 'Student Clubs & Chapters', accent: 'from-violet-400 to-fuchsia-400', icon: Users },
              { value: '120+', label: 'Annual Campus Events', accent: 'from-cyan-300 to-blue-400', icon: Calendar },
              { value: '15K+', label: 'Festival Footfall', accent: 'from-pink-400 to-rose-400', icon: Flame },
              { value: '8', label: 'Innovation & Design Labs', accent: 'from-emerald-300 to-teal-400', icon: Cpu },
            ].map((stat, i) => {
              const Icon = stat.icon;
              return (
                <div
                  key={i}
                  className="glass rounded-3xl p-6 sm:p-7 border border-white/10 hover:border-violet-400/40 transition-all duration-300 group hover:-translate-y-1"
                >
                  <div className="flex items-center justify-between mb-5">
                    <Icon size={20} className="text-slate-400 group-hover:text-white transition" />
                    <span className="w-2 h-2 rounded-full bg-white/15 group-hover:bg-cyan-400 transition" />
                  </div>
                  <div
                    className={`font-syne font-extrabold text-3xl sm:text-5xl bg-gradient-to-r ${stat.accent} bg-clip-text text-transparent`}
                  >
                    {stat.value}
                  </div>
                  <div className="text-xs sm:text-sm text-slate-400 mt-2 font-medium">
                    {stat.label}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          SCENE 2: KINETIC COMMUNITIES TICKER
      ==================================================================== */}
      <div className="py-5 border-y border-white/10 bg-white/[0.02] overflow-hidden select-none">
        <div className="animate-marquee flex items-center gap-10">
          {[
            'NAKSHATRA 2027',
            'SINGULARITY 2026',
            'GDG MITAOE',
            'CIPHER',
            'VERTEX ROBOTICS',
            'E-CELL',
            'ART CIRCLE',
            'MAC ADVENTURE',
            'NAKSHATRA 2027',
            'SINGULARITY 2026',
            'GDG MITAOE',
            'CIPHER',
            'VERTEX ROBOTICS',
            'E-CELL',
            'ART CIRCLE',
            'MAC ADVENTURE',
          ].map((item, idx) => (
            <span
              key={idx}
              className="font-syne font-bold text-lg sm:text-2xl tracking-wider text-white/40 hover:text-cyan-300 transition flex items-center gap-10"
            >
              {item}
              <Sparkles size={16} className="text-violet-400/70" />
            </span>
          ))}
        </div>
      </div>

      {/* ====================================================================
          SCENE 3: FESTIVALS, TECHNICAL EVENTS & SPORTS SHOWCASE
      ==================================================================== */}
      <section id="festivals" className="relative overflow-hidden">
        {/* CHAPTER 02: NAKSHATRA — Full-Bleed Cinema Frame */}
        <div
          id="chapter-cultural"
          className="relative min-h-[88vh] flex items-end px-5 sm:px-10 lg:px-16 pb-16 sm:pb-24 pt-28 overflow-hidden border-b border-white/10"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-fuchsia-950 via-[#0b0618] to-[#050508]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_70%_25%,rgba(236,72,153,0.38),transparent_60%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_20%_80%,rgba(124,58,237,0.3),transparent_55%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/25 to-transparent" />
          {/* Oversized background ghost title */}
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 text-center font-syne font-extrabold text-[18vw] leading-none text-white/[0.03] select-none pointer-events-none tracking-tighter">
            CULTURE
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col lg:flex-row lg:items-end justify-between gap-10 reveal">
            <div className="max-w-2xl">
              <div className="text-[11px] font-grotesk uppercase tracking-[0.35em] text-fuchsia-300 mb-4 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-fuchsia-400" /> 02 — Cultural Flagship • Feb 2027
              </div>
              <h2 className="font-syne font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-[-0.04em] leading-[0.95] text-white mb-5">
                Nakshatra
              </h2>
              <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-xl">
                Three electric nights of celebrity pro-nites, indie bands, VogueX runway,
                theatre, and neon-lit street dance across the Main Amphitheatre.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => setSelectedEvent(EVENTS_DATA.find((e) => e.id === 'nakshatra-2026'))}
                className="px-7 py-4 rounded-full bg-white text-black hover:bg-fuchsia-200 font-grotesk font-semibold text-sm flex items-center gap-2 transition-all shadow-[0_0_40px_rgba(236,72,153,0.35)]"
              >
                Explore Nakshatra <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* CHAPTER 03: SINGULARITY 2026 — Full-Bleed Cinema Frame */}
        <div
          id="chapter-tech"
          className="relative min-h-[88vh] flex items-end px-5 sm:px-10 lg:px-16 pb-16 sm:pb-24 pt-28 overflow-hidden border-b border-white/10"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#06152b] via-[#070a18] to-[#050508]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_75%_30%,rgba(14,165,233,0.32),transparent_58%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_15%_75%,rgba(109,40,217,0.3),transparent_55%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/25 to-transparent" />
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 text-center font-syne font-extrabold text-[17vw] leading-none text-white/[0.03] select-none pointer-events-none tracking-tighter">
            SCIENCE
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col lg:flex-row lg:items-end justify-between gap-10 reveal">
            <div className="max-w-2xl">
              <div className="text-[11px] font-grotesk uppercase tracking-[0.35em] text-cyan-300 mb-4 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-cyan-400" /> 03 — Technical Flagship • Dec 2026
              </div>
              <h2 className="font-syne font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-[-0.04em] leading-[0.95] text-white mb-5">
                Singularity
              </h2>
              <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-xl">
                Autonomous robotics, AI sprints, 24-hour hackathons, and ₹5L+ prize pools
                uniting India’s sharpest student engineers under one roof.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => setSelectedEvent(EVENTS_DATA.find((e) => e.id === 'singularity-2026'))}
                className="px-7 py-4 rounded-full bg-white text-black hover:bg-cyan-200 font-grotesk font-semibold text-sm flex items-center gap-2 transition-all shadow-[0_0_40px_rgba(14,165,233,0.35)]"
              >
                Explore Singularity <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        </div>

        {/* CHAPTER 04: ALANDI ARENAS (Sports) — Full-Bleed Cinema Frame */}
        <div
          id="chapter-sports"
          className="relative min-h-[82vh] flex items-end px-5 sm:px-10 lg:px-16 pb-16 sm:pb-24 pt-28 overflow-hidden border-b border-white/10"
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#06201f] via-[#071018] to-[#050508]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_68%_28%,rgba(16,185,129,0.28),transparent_58%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_25%_80%,rgba(59,130,246,0.28),transparent_55%)]" />
          <div className="absolute inset-0 bg-gradient-to-t from-[#050508] via-[#050508]/25 to-transparent" />
          <div className="absolute top-1/2 -translate-y-1/2 left-0 right-0 text-center font-syne font-extrabold text-[18vw] leading-none text-white/[0.03] select-none pointer-events-none tracking-tighter">
            ARENAS
          </div>

          <div className="relative z-10 max-w-7xl mx-auto w-full flex flex-col lg:flex-row lg:items-end justify-between gap-10 reveal">
            <div className="max-w-2xl">
              <div className="text-[11px] font-grotesk uppercase tracking-[0.35em] text-emerald-300 mb-4 flex items-center gap-3">
                <span className="w-8 h-[1px] bg-emerald-400" /> 04 — Inter-College Sports • Jan 2027
              </div>
              <h2 className="font-syne font-extrabold text-5xl sm:text-7xl lg:text-8xl tracking-[-0.04em] leading-[0.95] text-white mb-5">
                Arenas
              </h2>
              <p className="text-base sm:text-lg text-slate-300/90 leading-relaxed max-w-xl">
                Floodlight 7-a-side football, indoor badminton, esports LAN finals, and
                high-intensity rivalries across 24 visiting colleges.
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-4">
              <button
                onClick={() => {
                  setActiveCategory('Sports');
                  scrollTo('events');
                }}
                className="px-7 py-4 rounded-full bg-white text-black hover:bg-emerald-200 font-grotesk font-semibold text-sm flex items-center gap-2 transition-all shadow-[0_0_40px_rgba(16,185,129,0.3)]"
              >
                View Sports Events <ArrowUpRight size={17} />
              </button>
            </div>
          </div>
        </div>
      </section>

      {/* ====================================================================
          SCENE 4: INTERACTIVE EVENTS DISCOVERY HUB
      ==================================================================== */}
      <section id="events" className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
        <div className="absolute top-20 right-0 w-[450px] h-[450px] bg-blue-600/12 blur-[140px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          {/* Header */}
          <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 reveal">
            <div>
              <div className="text-xs font-grotesk uppercase tracking-[0.28em] text-cyan-400 mb-3 flex items-center gap-2">
                <span className="w-8 h-[1px] bg-cyan-400" /> Scene 04 — Live Discovery
              </div>
              <h2 className="font-syne font-extrabold text-4xl sm:text-6xl text-white">
                Upcoming Events
              </h2>
            </div>

            {/* Search bar */}
            <div className="relative w-full lg:w-96">
              <Search
                size={18}
                className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 pointer-events-none"
              />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search hackathons, Nakshatra, clubs..."
                className="w-full pl-11 pr-10 py-3.5 rounded-2xl bg-white/[0.04] border border-white/12 focus:border-violet-400/70 focus:outline-none text-sm text-white placeholder:text-slate-500 backdrop-blur-md transition"
              />
              {searchQuery && (
                <button
                  onClick={() => setSearchQuery('')}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-slate-400 hover:text-white"
                  aria-label="Clear search"
                >
                  <X size={16} />
                </button>
              )}
            </div>
          </div>

          {/* Highlighted Featured Event Hero Card */}
          <div className="mb-12 reveal">
            <div className="group relative rounded-3xl overflow-hidden border border-violet-400/35 bg-[#090912] shadow-[0_20px_70px_rgba(109,40,217,0.22)]">
              <div className="grid lg:grid-cols-12">
                <div className="lg:col-span-6 relative">
                  <EventPoster event={featuredEvent} className="h-64 sm:h-80 lg:h-full min-h-[280px]" />
                </div>
                <div className="lg:col-span-6 p-7 sm:p-10 flex flex-col justify-between relative">
                  <div className="absolute -right-20 -bottom-20 w-72 h-72 rounded-full bg-fuchsia-600/15 blur-3xl pointer-events-none" />
                  <div className="relative z-10">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-fuchsia-500/20 border border-fuchsia-400/40 text-fuchsia-200 text-xs font-semibold uppercase tracking-wider mb-4">
                      <Flame size={13} /> Featured Event
                    </div>
                    <h3 className="font-syne font-extrabold text-3xl sm:text-5xl text-white mb-2">
                      {featuredEvent.title}
                    </h3>
                    <p className="text-sm font-medium text-cyan-300 mb-4">
                      {featuredEvent.organizer} • {featuredEvent.date}
                    </p>
                    <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                      {featuredEvent.fullDesc}
                    </p>
                    <div className="flex flex-wrap items-center gap-4 text-xs text-slate-300 mb-7">
                      <span className="flex items-center gap-1.5">
                        <Clock size={14} className="text-violet-400" /> {featuredEvent.time}
                      </span>
                      <span className="flex items-center gap-1.5">
                        <MapPin size={14} className="text-cyan-400" /> {featuredEvent.venue}
                      </span>
                      <span className="flex items-center gap-1.5 text-emerald-300 font-semibold">
                        <Users size={14} /> {getInterestedCount(featuredEvent).toLocaleString()} interested
                      </span>
                    </div>
                  </div>
                  <div className="relative z-10 flex flex-col sm:flex-row gap-3">
                    <button
                      onClick={() => setSelectedEvent(featuredEvent)}
                      className="px-7 py-3.5 rounded-2xl bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-cyan-500 text-white font-grotesk font-semibold text-sm flex items-center justify-center gap-2 shadow-[0_0_25px_rgba(124,58,237,0.4)] transition"
                    >
                      Explore Event <ArrowRight size={16} />
                    </button>
                    <button
                      onClick={() => toggleRegister(featuredEvent)}
                      className={`px-7 py-3.5 rounded-2xl font-grotesk font-semibold text-sm border flex items-center justify-center gap-2 transition ${
                        registeredIds.includes(featuredEvent.id)
                          ? 'bg-emerald-500/20 border-emerald-400/50 text-emerald-300'
                          : 'bg-white/5 border-white/15 text-white hover:bg-white/10'
                      }`}
                    >
                      {registeredIds.includes(featuredEvent.id) ? (
                        <>
                          <Check size={16} /> Registered
                        </>
                      ) : (
                        'Register Now'
                      )}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Filter Pills */}
          <div className="flex flex-wrap items-center gap-2.5 mb-12 reveal">
            {categories.map((cat) => {
              const active = activeCategory === cat;
              return (
                <button
                  key={cat}
                  onClick={() => setActiveCategory(cat)}
                  className={`px-5 py-2.5 rounded-full text-xs sm:text-sm font-grotesk font-semibold transition-all duration-300 ${
                    active
                      ? 'bg-gradient-to-r from-violet-600 to-blue-600 text-white shadow-[0_0_24px_rgba(124,58,237,0.45)] scale-[1.03]'
                      : 'bg-white/[0.04] text-slate-300 border border-white/10 hover:border-white/25 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              );
            })}
            <span className="ml-auto text-xs text-slate-400 font-grotesk">
              Showing <span className="text-white font-semibold">{filteredEvents.length}</span>{' '}
              events
            </span>
          </div>

          {/* Asymmetrical Bento Grid */}
          {filteredEvents.length === 0 ? (
            <div className="glass rounded-3xl p-12 text-center border border-white/10">
              <Search size={36} className="mx-auto text-slate-500 mb-4" />
              <h3 className="font-syne font-bold text-xl text-white mb-2">No events found</h3>
              <p className="text-sm text-slate-400 mb-6">
                Try clearing your search or switching to another category filter.
              </p>
              <button
                onClick={() => {
                  setSearchQuery('');
                  setActiveCategory('All');
                }}
                className="px-6 py-2.5 rounded-xl bg-violet-600 hover:bg-violet-500 text-sm font-semibold text-white transition"
              >
                Reset Filters
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredEvents.map((ev, index) => {
                const isRegistered = registeredIds.includes(ev.id);
                const isSaved = savedIds.includes(ev.id);
                const spanWide =
                  activeCategory === 'All' &&
                  !searchQuery &&
                  (index === 0 || index === 1);

                return (
                  <article
                    key={ev.id}
                    className={`group rounded-3xl overflow-hidden bg-[#0a0a12] border border-white/10 hover:border-violet-400/50 transition-all duration-500 flex flex-col hover:-translate-y-1.5 shadow-[0_12px_40px_rgba(0,0,0,0.45)] ${
                      spanWide ? 'lg:col-span-2' : ''
                    }`}
                  >
                    <div
                      onClick={() => setSelectedEvent(ev)}
                      className="cursor-pointer"
                    >
                      <EventPoster event={ev} className={spanWide ? 'h-60 sm:h-72' : 'h-52'} />
                    </div>

                    <div className="p-6 flex flex-col flex-1 justify-between">
                      <div>
                        <div className="flex items-center justify-between gap-2 text-xs text-slate-400 mb-2">
                          <span className="flex items-center gap-1.5 text-cyan-300/90 font-medium">
                            <MapPin size={13} /> {ev.venue.split(',')[0]}
                          </span>
                          <span className="text-emerald-300/90 font-medium">
                            {getInterestedCount(ev).toLocaleString()} interested
                          </span>
                        </div>

                        <h3
                          onClick={() => setSelectedEvent(ev)}
                          className="font-syne font-bold text-xl sm:text-2xl text-white group-hover:text-violet-200 transition cursor-pointer mb-2"
                        >
                          {ev.title}
                        </h3>
                        <p className="text-sm text-slate-400 leading-relaxed line-clamp-2 mb-5">
                          {ev.shortDesc}
                        </p>
                      </div>

                      <div className="flex items-center justify-between gap-3 pt-4 border-t border-white/10">
                        <button
                          onClick={() => setSelectedEvent(ev)}
                          className="flex-1 py-2.5 px-4 rounded-xl bg-white/[0.06] hover:bg-gradient-to-r hover:from-violet-600 hover:to-blue-600 text-white text-xs sm:text-sm font-semibold transition-all flex items-center justify-center gap-1.5"
                        >
                          Explore Event <ArrowUpRight size={15} />
                        </button>

                        <button
                          onClick={() => toggleSave(ev)}
                          className={`p-2.5 rounded-xl border transition ${
                            isSaved
                              ? 'bg-violet-500/25 border-violet-400/50 text-violet-200'
                              : 'bg-white/[0.04] border-white/10 text-slate-400 hover:text-white'
                          }`}
                          title={isSaved ? 'Saved' : 'Save Interest'}
                        >
                          <Bookmark size={16} className={isSaved ? 'fill-violet-300' : ''} />
                        </button>

                        {isRegistered && (
                          <span
                            className="px-2.5 py-2 rounded-xl bg-emerald-500/15 border border-emerald-400/35 text-emerald-300 text-xs font-semibold flex items-center gap-1"
                            title="Registered"
                          >
                            <Check size={14} />
                          </span>
                        )}
                      </div>
                    </div>
                  </article>
                );
              })}
            </div>
          )}
        </div>
      </section>

      {/* ====================================================================
          CLUBS & COMMUNITIES
      ==================================================================== */}
      <section id="clubs" className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden">
        <div className="absolute bottom-0 left-1/3 w-[520px] h-[520px] bg-violet-700/15 blur-[150px] rounded-full pointer-events-none" />
        <div className="max-w-7xl mx-auto">
          <div className="mb-14 reveal">
            <div className="text-xs font-grotesk uppercase tracking-[0.28em] text-fuchsia-400 mb-3 flex items-center gap-2">
              <span className="w-8 h-[1px] bg-fuchsia-400" /> Student Communities
            </div>
            <h2 className="font-syne font-extrabold text-4xl sm:text-6xl text-white">
              Clubs That Drive the{' '}
              <span className="bg-gradient-to-r from-cyan-300 via-blue-400 to-violet-400 bg-clip-text text-transparent">
                Culture.
              </span>
            </h2>
            <p className="text-slate-400 text-base sm:text-lg max-w-2xl mt-4">
              Click any club to uncover their mission, flagship activities, and upcoming campus events.
            </p>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 reveal">
            {CLUBS_DATA.map((club) => {
              const linkedCount = EVENTS_DATA.filter((e) => e.clubId === club.id).length;
              return (
                <button
                  key={club.id}
                  onClick={() => setSelectedClub(club)}
                  className={`text-left group relative rounded-3xl p-7 glass border border-white/10 ${club.borderGlow} transition-all duration-500 hover:-translate-y-2 overflow-hidden`}
                >
                  <div
                    className={`absolute inset-0 bg-gradient-to-br ${club.gradient} opacity-0 group-hover:opacity-100 transition-opacity duration-500`}
                  />

                  <div className="relative z-10 flex items-start justify-between mb-6">
                    <div className="w-16 h-16 rounded-2xl bg-black/45 border border-white/12 flex items-center justify-center shadow-lg group-hover:scale-110 transition-transform duration-300">
                      <ClubEmblem clubId={club.id} color={club.color} size={40} />
                    </div>
                    <span className="px-3 py-1 rounded-full text-[11px] font-semibold bg-white/5 border border-white/10 text-slate-300">
                      {linkedCount} Events
                    </span>
                  </div>

                  <div className="relative z-10">
                    <h3 className="font-syne font-extrabold text-2xl text-white mb-1">
                      {club.name}
                    </h3>
                    <div className="text-xs font-grotesk text-slate-400 mb-3">
                      {club.fullName}
                    </div>
                    <p className="text-sm text-slate-300/90 leading-relaxed mb-5">
                      {club.tagline}
                    </p>
                    <div className="flex items-center justify-between pt-4 border-t border-white/10 text-xs font-semibold text-white/80 group-hover:text-white">
                      <span>{club.members}</span>
                      <span className="flex items-center gap-1 text-cyan-300">
                        Explore Club <ArrowRight size={14} className="group-hover:translate-x-1 transition" />
                      </span>
                    </div>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>

      {/* ====================================================================
          FOOTER
      ==================================================================== */}
      <footer className="border-t border-white/10 bg-[#040407] py-14 px-4 sm:px-6">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
          <div>
            <div className="flex items-center gap-3 mb-3">
              <MitaoeLogo className="w-8 h-8" />
              <span className="font-syne font-extrabold text-xl text-white">MITAOE Events</span>
            </div>
            <p className="text-sm text-slate-400 max-w-md">
              MIT Academy of Engineering, Dehu Phata, Alandi (D), Pune, Maharashtra 412105.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4">
            <div className="px-4 py-2 rounded-xl bg-violet-500/10 border border-violet-400/25 text-xs text-violet-200 flex items-center gap-2">
              <Info size={14} />
              Frontend Demo • Registrations persist locally
            </div>
            <button
              onClick={() => scrollTo('hero')}
              className="px-4 py-2 rounded-xl bg-white/5 hover:bg-white/10 border border-white/10 text-xs font-semibold text-white transition"
            >
              Back to Top ↑
            </button>
          </div>
        </div>
      </footer>

      {/* ====================================================================
          MODAL: EVENT DETAIL
      ==================================================================== */}
      {selectedEvent && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setSelectedEvent(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0b0b14] border border-white/15 shadow-2xl"
          >
            <div className="relative">
              <EventPoster event={selectedEvent} className="h-56 sm:h-64" />
              <button
                onClick={() => setSelectedEvent(null)}
                className="absolute top-4 right-4 p-2 rounded-full bg-black/60 backdrop-blur-md border border-white/20 text-white hover:bg-white/20 transition"
                aria-label="Close"
              >
                <X size={20} />
              </button>
            </div>

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-3 text-xs font-grotesk text-cyan-300 mb-3">
                <span className="flex items-center gap-1.5">
                  <Calendar size={14} /> {selectedEvent.date}
                </span>
                <span>•</span>
                <span className="flex items-center gap-1.5">
                  <Clock size={14} /> {selectedEvent.time}
                </span>
              </div>

              <h2 className="font-syne font-extrabold text-3xl sm:text-4xl text-white mb-2">
                {selectedEvent.title}
              </h2>
              <p className="text-sm text-violet-300 font-medium mb-5">
                {selectedEvent.subtitle} • Hosted by {selectedEvent.organizer}
              </p>

              <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
                {selectedEvent.fullDesc}
              </p>

              {/* Venue */}
              <div className="rounded-2xl bg-white/[0.04] border border-white/10 p-4 mb-6 flex items-center gap-3">
                <MapPin size={18} className="text-cyan-400 shrink-0" />
                <div>
                  <div className="text-xs uppercase tracking-wider text-slate-400">Venue</div>
                  <div className="text-sm font-medium text-white">{selectedEvent.venue}</div>
                </div>
              </div>

              {/* Highlights & Schedule */}
              <div className="grid sm:grid-cols-2 gap-6 mb-8">
                <div>
                  <h4 className="font-grotesk font-bold text-sm uppercase tracking-wider text-white mb-3">
                    Highlights
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedEvent.highlights.map((h, i) => (
                      <li key={i} className="text-sm text-slate-300 flex items-start gap-2">
                        <Sparkles size={14} className="text-violet-400 mt-0.5 shrink-0" />
                        {h}
                      </li>
                    ))}
                  </ul>
                </div>

                <div>
                  <h4 className="font-grotesk font-bold text-sm uppercase tracking-wider text-white mb-3">
                    Schedule
                  </h4>
                  <div className="space-y-3">
                    {selectedEvent.schedule.map((s, i) => (
                      <div key={i} className="pl-3 border-l-2 border-violet-500/50">
                        <div className="text-xs font-semibold text-cyan-300">{s.time}</div>
                        <div className="text-sm text-slate-200">{s.title}</div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-3 pt-4 border-t border-white/10">
                <button
                  onClick={() => toggleRegister(selectedEvent)}
                  className={`flex-1 py-3.5 px-6 rounded-2xl font-grotesk font-semibold text-sm flex items-center justify-center gap-2 transition ${
                    registeredIds.includes(selectedEvent.id)
                      ? 'bg-emerald-500/20 border border-emerald-400/50 text-emerald-300'
                      : 'bg-gradient-to-r from-violet-600 to-blue-600 hover:from-violet-500 hover:to-cyan-500 text-white shadow-[0_0_25px_rgba(124,58,237,0.4)]'
                  }`}
                >
                  {registeredIds.includes(selectedEvent.id) ? (
                    <>
                      <Check size={17} /> Registered (Click to Cancel)
                    </>
                  ) : (
                    <>
                      Register Now <ArrowRight size={17} />
                    </>
                  )}
                </button>
                <button
                  onClick={() => toggleSave(selectedEvent)}
                  className={`py-3.5 px-6 rounded-2xl font-grotesk font-semibold text-sm border flex items-center justify-center gap-2 transition ${
                    savedIds.includes(selectedEvent.id)
                      ? 'bg-violet-500/20 border-violet-400/50 text-violet-200'
                      : 'bg-white/5 border-white/15 text-white hover:bg-white/10'
                  }`}
                >
                  <Bookmark
                    size={16}
                    className={savedIds.includes(selectedEvent.id) ? 'fill-violet-300' : ''}
                  />
                  {savedIds.includes(selectedEvent.id) ? 'Saved' : 'Save Interest'}
                </button>
              </div>
              <p className="text-[11px] text-slate-500 text-center mt-3">
                Frontend demo mode: registrations are saved to your browser’s localStorage only.
              </p>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL: CLUB DETAIL
      ==================================================================== */}
      {selectedClub && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-md"
          onClick={() => setSelectedClub(null)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-3xl bg-[#0b0b14] border border-white/15 p-6 sm:p-8 relative shadow-2xl"
          >
            <button
              onClick={() => setSelectedClub(null)}
              className="absolute top-5 right-5 p-2 rounded-full bg-white/10 text-white hover:bg-white/20 transition"
              aria-label="Close"
            >
              <X size={18} />
            </button>

            <div className="flex items-center gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-black/50 border border-white/15 flex items-center justify-center">
                <ClubEmblem clubId={selectedClub.id} color={selectedClub.color} size={42} />
              </div>
              <div>
                <h2 className="font-syne font-extrabold text-3xl text-white">
                  {selectedClub.name}
                </h2>
                <div className="text-sm text-slate-400">{selectedClub.fullName}</div>
              </div>
            </div>

            <p className="text-sm sm:text-base text-slate-300 leading-relaxed mb-6">
              {selectedClub.description}
            </p>

            {/* Focus Pills */}
            <div className="flex flex-wrap gap-2 mb-6">
              {selectedClub.focus.map((f, i) => (
                <span
                  key={i}
                  className="px-3 py-1 rounded-full text-xs font-medium bg-white/5 border border-white/10 text-cyan-200"
                >
                  {f}
                </span>
              ))}
            </div>

            {/* Activities */}
            <h4 className="font-grotesk font-bold text-xs uppercase tracking-widest text-slate-400 mb-3">
              Key Activities
            </h4>
            <ul className="space-y-2 mb-8">
              {selectedClub.activities.map((a, i) => (
                <li key={i} className="text-sm text-slate-200 flex items-center gap-2.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-violet-400" />
                  {a}
                </li>
              ))}
            </ul>

            {/* Linked Events */}
            <h4 className="font-grotesk font-bold text-xs uppercase tracking-widest text-slate-400 mb-3">
              Upcoming Club Events
            </h4>
            <div className="space-y-3">
              {EVENTS_DATA.filter((e) => e.clubId === selectedClub.id).map((ev) => (
                <div
                  key={ev.id}
                  onClick={() => {
                    setSelectedClub(null);
                    setSelectedEvent(ev);
                  }}
                  className="cursor-pointer rounded-2xl p-4 bg-white/[0.04] hover:bg-white/[0.08] border border-white/10 flex items-center justify-between transition"
                >
                  <div>
                    <div className="font-syne font-bold text-white">{ev.title}</div>
                    <div className="text-xs text-slate-400">{ev.date} • {ev.venue.split(',')[0]}</div>
                  </div>
                  <ArrowUpRight size={18} className="text-cyan-300" />
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          SLIDE-OVER DRAWER: MY EVENTS
      ==================================================================== */}
      {myEventsOpen && (
        <div
          className="fixed inset-0 z-50 flex justify-end bg-black/75 backdrop-blur-sm"
          onClick={() => setMyEventsOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-md h-full bg-[#090912] border-l border-white/15 flex flex-col shadow-2xl"
          >
            <div className="p-6 border-b border-white/10 flex items-center justify-between">
              <div>
                <h2 className="font-syne font-extrabold text-2xl text-white">My Events</h2>
                <p className="text-xs text-slate-400 mt-0.5">Demo • Saved in localStorage</p>
              </div>
              <button
                onClick={() => setMyEventsOpen(false)}
                className="p-2 rounded-xl bg-white/5 hover:bg-white/15 text-white"
              >
                <X size={20} />
              </button>
            </div>

            {/* Tabs */}
            <div className="p-4 flex gap-2 border-b border-white/10">
              <button
                onClick={() => setMyEventsTab('registered')}
                className={`flex-1 py-2 rounded-xl text-xs font-semibold transition ${
                  myEventsTab === 'registered'
                    ? 'bg-violet-600 text-white'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                Registered ({registeredIds.length})
              </button>
              <button
                onClick={() => setMyEventsTab('saved')}
                className={`flex-1 py-2 rounded-xl text-xs font-semibold transition ${
                  myEventsTab === 'saved'
                    ? 'bg-violet-600 text-white'
                    : 'bg-white/5 text-slate-400 hover:text-white'
                }`}
              >
                Saved ({savedIds.length})
              </button>
            </div>

            <div className="flex-1 overflow-y-auto p-4 space-y-3">
              {(myEventsTab === 'registered' ? registeredIds : savedIds).length === 0 ? (
                <div className="text-center py-16 text-slate-500 text-sm">
                  No events in this list yet. Explore upcoming events to add some!
                </div>
              ) : (
                (myEventsTab === 'registered' ? registeredIds : savedIds).map((id) => {
                  const ev = EVENTS_DATA.find((e) => e.id === id);
                  if (!ev) return null;
                  return (
                    <div
                      key={ev.id}
                      className="rounded-2xl p-4 bg-white/[0.04] border border-white/10 flex items-center justify-between gap-3"
                    >
                      <div
                        className="cursor-pointer flex-1"
                        onClick={() => {
                          setMyEventsOpen(false);
                          setSelectedEvent(ev);
                        }}
                      >
                        <div className="text-[11px] text-cyan-300 font-medium">{ev.date}</div>
                        <div className="font-syne font-bold text-white text-base">{ev.title}</div>
                        <div className="text-xs text-slate-400 truncate">{ev.venue}</div>
                      </div>
                      <button
                        onClick={() =>
                          myEventsTab === 'registered' ? toggleRegister(ev) : toggleSave(ev)
                        }
                        className="p-2 rounded-lg text-slate-400 hover:text-rose-400 hover:bg-rose-500/10 transition"
                        title="Remove"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  );
                })
              )}
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          MODAL: WATCH REEL (Cinematic Visual Preview)
      ==================================================================== */}
      {reelOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/90 backdrop-blur-lg"
          onClick={() => setReelOpen(false)}
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-4xl rounded-3xl overflow-hidden bg-[#07070d] border border-white/15 relative shadow-2xl"
          >
            <button
              onClick={() => setReelOpen(false)}
              className="absolute top-4 right-4 z-20 p-2 rounded-full bg-black/60 text-white hover:bg-white/20"
            >
              <X size={20} />
            </button>
            <div className="relative h-80 sm:h-[440px] flex flex-col items-center justify-center text-center px-6 overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-br from-violet-900/60 via-[#06060b] to-cyan-900/50 animate-pulse" />
              <div className="relative z-10">
                <MitaoeLogo className="w-16 h-16 mx-auto mb-5" />
                <div className="text-xs font-grotesk uppercase tracking-[0.35em] text-cyan-300 mb-3">
                  MITAOE 2026–27 Aftermovie Preview
                </div>
                <h3 className="font-syne font-extrabold text-3xl sm:text-5xl text-white mb-4 glow-text">
                  DISCOVER. CONNECT. EXPERIENCE.
                </h3>
                <p className="text-sm text-slate-300 max-w-lg mx-auto mb-6">
                  From Nakshatra’s roaring amphitheatre to Singularity’s high-voltage combat arena—this is the pulse of Alandi.
                </p>
                <span className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/15 text-xs text-slate-200">
                  <Sparkles size={14} className="text-violet-400" /> Generative Preview Reel (No external video file)
                </span>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* ====================================================================
          TOAST NOTIFICATION
      ==================================================================== */}
      {toast && (
        <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-5 py-3 rounded-2xl bg-[#111120]/95 backdrop-blur-xl border border-violet-400/40 text-white text-xs sm:text-sm font-medium shadow-[0_10px_35px_rgba(0,0,0,0.6)] flex items-center gap-2">
          <Sparkles size={15} className="text-cyan-400" />
          {toast}
        </div>
      )}
    </div>
  );
}
