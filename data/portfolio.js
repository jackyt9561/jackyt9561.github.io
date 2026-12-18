/**
 * ============================================================================
 * JACKY TAM PORTFOLIO DATA
 * ============================================================================
 * Classic script (no ES module export) so the site works both over HTTP and
 * when opened directly via file:// in a browser.
 *
 * HOW TO EDIT OR ADD CONTENT:
 * - Update personal details in `profile`
 * - Add a new project object inside `projects` (set `featured: true` for a
 *   full-width spotlight card, or `false` for the 2-column grid)
 * - Add skills to an existing tray in `skillGroups` or add a new tray
 * - Add career/education milestones to `journey`
 * - Add certificates to `certifications`
 * - Update contact handles/URLs in `socials`
 * ============================================================================
 */
window.PORTFOLIO_DATA = {
  // Page metadata (also mirrored in index.html <head> for static scrapers)
  meta: {
    title: "Jacky Tam | HKBU BCDA · LEGO Lover · Gamer",
    description:
      "Portfolio of Jacky Tam — HKBU Business Computing & Data Analytics student, AI & UX builder, LEGO lover, and content creator.",
    siteUrl: "https://jackyt9561.github.io/",
    ogImage: "https://jackyt9561.github.io/assets/images/jacky-portrait.png"
  },

  // Hero / About section content
  profile: {
    name: "Jacky Tam",
    headline: "HKBU BCDA Student · LEGO Lover · Passionate Gamer",
    tagline: "Building thoughtful AI & UX experiences, brick by brick.",
    bio: "I am Jacky from Hong Kong, currently studying Business Computing and Data Analytics at HKBU. I love technology and AI—especially helping people solve user experience issues—and I enjoy LEGO because it unleashes boundless creativity.",
    status: "Open to Internships & Freelance",
    location: "Hong Kong",
    timezone: "Asia/Hong_Kong",
    timezoneLabel: "UTC+8",
    portrait: "assets/images/jacky-portrait.png",
    portraitAlt: "LEGO-style portrait of Jacky Tam",
    highlights: [
      "J.P. Morgan Tech Apprentice ('25–'26)",
      "HKBU Business Computing & Data Analytics",
      "AI · UX · Video & LEGO Builder"
    ]
  },

  // Section navigation (used by the right-hand vertical LEGO sidebar & mobile drawer)
  navigation: [
    { id: "about", label: "About", code: "01" },
    { id: "projects", label: "Projects", code: "02" },
    { id: "skills", label: "Skills", code: "03" },
    { id: "journey", label: "Journey", code: "04" },
    { id: "connect", label: "Connect", code: "05" }
  ],

  // Projects in exact display order: WiseSpend (#1 Featured), JackyT (#2), Moodi (#3)
  projects: [
    {
      id: "wisespend",
      setCode: "SET 01 · FEATURED",
      featured: true,
      title: "WiseSpend",
      subtitle: "Uni Survival Guide · Interactive Financial Literacy Game",
      role: "Project Leader · Developer · Collaborator",
      description:
        "An interactive game created as part of an HKBU General Education project to help university freshmen improve their money-spending behaviour across 10 campus scenarios.",
      highlights: [
        "10 interactive campus financial scenarios",
        "Real-time cash, reserve & pressure index tracking",
        "Personalised financial character & reference booklet"
      ],
      tools: ["Codex (Vibe-Coding)", "Vercel", "Canva", "GitHub"],
      images: [
        {
          src: "assets/images/wisespend-home.png",
          label: "Overview",
          alt: "WiseSpend start screen and mission overview"
        },
        {
          src: "assets/images/wisespend-game.png",
          label: "Gameplay",
          alt: "WiseSpend scenario 1 interactive gameplay"
        }
      ],
      links: [
        {
          label: "Play Live Game",
          url: "https://wise-spend-game.vercel.app",
          primary: true
        },
        {
          label: "View on GitHub",
          url: "https://github.com/jackyt9561/wise-spend-game",
          primary: false
        }
      ]
    },
    {
      id: "jackyt-youtube",
      setCode: "SET 02 · CREATIVE",
      featured: false,
      title: "YouTube Channel: JackyT",
      subtitle: "Gaming, Podcast & Non-JUPAS Sharing",
      role: "Creator · Video Editor · Host",
      description:
        "My personal YouTube channel featuring gaming content (NBA 2K, Genshin Impact), Chit Chat Guy podcast episodes, and honest thoughts on the Non-JUPAS pathway in Hong Kong.",
      highlights: [
        "NBA 2K & Genshin Impact gameplay series",
        "Chit Chat Guy podcast episodes",
        "Non-JUPAS admissions & student life insights"
      ],
      tools: ["CapCut", "DaVinci Resolve"],
      images: [
        {
          src: "assets/images/jackyt-youtube.png",
          label: "Channel",
          alt: "YouTube Channel JackyT overview"
        }
      ],
      links: [
        {
          label: "Visit YouTube Channel",
          url: "https://www.youtube.com/@jackyt538",
          primary: true
        }
      ]
    },
    {
      id: "moodi",
      setCode: "SET 03 · WELLNESS",
      featured: false,
      title: "Moodi",
      subtitle: "Student Stress-Relief Interactive Companion",
      role: "User Researcher · Core Task Brainstormer",
      description:
        "An interactive wellness game designed to help students reduce daily stress through gentle mood check-ins, study planning, a virtual Mochi companion, and guided breathing resets.",
      highlights: [
        "Daily mood & sleep check-in flow",
        "Student-centric task horizon & breaks",
        "Mochi companion XP & breathing reset"
      ],
      tools: ["Codex (Vibe-Coding)", "Canva", "GitHub"],
      images: [
        {
          src: "assets/images/moodi-app.png",
          label: "App UI",
          alt: "Moodi interactive student stress-relief dashboard"
        }
      ],
      links: [
        {
          label: "View on GitHub",
          url: "https://github.com/jackyt9561/moodi",
          primary: false
        }
      ]
    }
  ],

  // Skill trays
  skillGroups: [
    {
      id: "creativity",
      setCode: "TRAY A",
      title: "Creativity & Media",
      description: "Crafting engaging stories, visuals, and polished decks.",
      skills: [
        { name: "Video Editing", detail: "CapCut · DaVinci Resolve" },
        { name: "Presentation Design", detail: "Canva" }
      ]
    },
    {
      id: "office",
      setCode: "TRAY B",
      title: "Office & Collaboration",
      description: "Keeping teams aligned, structured, and moving forward.",
      skills: [
        { name: "Microsoft Office", detail: "Docs, Decks & Analysis" },
        { name: "Communication", detail: "Cross-team & Student Outreach" },
        { name: "Project Coordination", detail: "Planning & Delivery" },
        { name: "Event Collaborating", detail: "Workshops & Campus Activities" }
      ]
    },
    {
      id: "technology",
      setCode: "TRAY C",
      title: "Technology & AI",
      description: "Rapidly prototyping user-centric ideas with modern AI coding tools.",
      skills: [
        { name: "Vibe-Coding", detail: "Codex · Antigravity · GitHub Copilot" },
        { name: "Data & Computing", detail: "HKBU BCDA Foundation" }
      ]
    }
  ],

  // Experience & Education timeline
  journey: [
    {
      type: "Experience",
      period: "Aug 2025 – Jul 2026",
      role: "Technology Apprentice",
      org: "J.P. Morgan",
      description:
        "Gaining hands-on enterprise technology experience, collaborating with engineering teams on real-world systems and workflows."
    },
    {
      type: "Experience",
      period: "Freelance",
      role: "Freelance AI STEM Tutor",
      org: "Una Technology Limited",
      description:
        "Teaching AI and STEM concepts to students, making emerging technologies approachable and interactive."
    },
    {
      type: "Education",
      period: "Current",
      role: "BSc in Business Computing and Data Analytics",
      org: "Hong Kong Baptist University (HKBU)",
      description:
        "Bridging business analytics, computing, and user experience design to solve practical problems."
    },
    {
      type: "Education",
      period: "Completed",
      role: "Associate in Information Technology",
      org: "Hong Kong Community College (HKCC)",
      description:
        "Built core software, IT, and analytical foundations before articulating via Non-JUPAS."
    }
  ],

  // Certifications
  certifications: [
    {
      name: "AI Fundamentals",
      issuer: "DataCamp",
      badgeCode: "CERT · AI"
    }
  ],

  // Social & contact details
  socials: {
    linkedin: {
      label: "LinkedIn",
      handle: "in/jackytam538",
      url: "https://www.linkedin.com/in/jackytam538/"
    },
    discord: {
      label: "Discord",
      username: "jackytam538",
      url: "https://discord.com/users/578939178449109036"
    },
    email: {
      label: "Email",
      address: "jackytam538@gmail.com"
    },
    github: {
      label: "GitHub",
      handle: "@jackyt9561",
      url: "https://github.com/jackyt9561"
    },
    youtube: {
      label: "YouTube",
      handle: "@jackyt538",
      url: "https://www.youtube.com/@jackyt538"
    }
  }
};
