// Central Configuration for Gaurav Sharma — Netflix-Inspired Portfolio
// Edit this file to update any text, link, project or timeline entry on the site.

export const siteConfig = {
  seriesMeta: {
    brandName: "GAURAV",
    tagline: "Every profile watches the same true story of Gaurav Sharma — it only changes what plays first.",
    yearRange: "Class of 2030",
    rating: "U/A 16+",
    seasonsLabel: "3 Seasons"
  },

  personalInfo: {
    name: "Gaurav Sharma",
    firstName: "GAURAV",
    title: "Frontend Developer",
    subtitleLine: "FRONTEND DEVELOPER • FREELANCER • B.TECH CSE • REACT & AI",
    education: "B.Tech CSE",
    university: "KR Mangalam University",
    educationPeriod: "Expected Graduation: 2030",
    location: "New Delhi, India",
    availability: "Open to Internships & Freelance Projects",
    heroDescription:
      "Frontend-focused Computer Science undergraduate and freelance web developer. I build responsive, user-friendly websites for small businesses and AI-powered web apps with React, TypeScript, Tailwind CSS, and the Google Gemini API — with clean UI, SEO fundamentals, and reliable deployment built in.",
    aboutStory: [
      "I am Gaurav Sharma, a B.Tech Computer Science and Engineering student at KR Mangalam University, based in New Delhi, India.",
      "As a freelance frontend web developer, I build and customize web pages for small businesses — helping them present their services and strengthen their online presence through responsive layouts, clear navigation, and on-page SEO.",
      "Alongside freelancing, I lead digital marketing at Eozka as Digital Marketing Head Intern, represent student communities as a Google Student Ambassador and IIT Roorkee Ambassador, and build AI-powered products like Feedora AI and PathFinder AI with the Google Gemini API."
    ],
    learningGoals:
      "Going deeper into React, TypeScript, and AI-integrated web apps while sharpening UI design, SEO, and deployment skills — preparing for frontend internships and bigger freelance projects.",
    email: "rs741059@gmail.com",
    phone: "+91 93117 47339",
    // Add your profile URLs here. Empty links are hidden automatically.
    github: "",
    linkedin: "",
    instagram: "",
    resumeUrl: "/resume.pdf",
    resumeFileName: "Gaurav_Sharma_Resume.pdf",
    profileImage: "/profile.jpg"
  },

  // Right-hand panel of "The Full Story"
  dossier: [
    { label: "Primary Focus", value: "Frontend Development, UI & SEO" },
    { label: "Languages", value: "Python, JavaScript, TypeScript, HTML5, CSS3" },
    { label: "Data & Visualization", value: "NumPy, Pandas, Matplotlib, Seaborn" },
    { label: "Deployment", value: "Vercel, Hostinger, Git & GitHub" },
    { label: "Availability", value: "Open to Internships & Freelance Projects", highlight: true }
  ],

  experience: [
    {
      role: "Digital Marketing Head Intern",
      org: "Eozka",
      url: "https://www.eozka.com/",
      points: [
        "Leading digital marketing initiatives and online brand visibility strategies for Eozka.",
        "Aligning web presence, on-page SEO fundamentals, and digital campaigns to strengthen audience engagement and reach."
      ]
    },
    {
      role: "Freelance Frontend Web Developer",
      org: "Independent",
      points: [
        "Build and customize web pages for small businesses, helping them present their services and strengthen their online presence.",
        "Focus on responsive layouts, clear navigation, user-friendly interfaces, and basic on-page SEO practices."
      ]
    },
    {
      role: "Google Student Ambassador",
      org: "Student Ambassador Program",
      points: [
        "Participating in student-focused ambassador activities and helping increase awareness of learning opportunities and initiatives."
      ]
    },
    {
      role: "IIT Roorkee Ambassador",
      org: "Student Ambassador",
      points: [
        "Representing student opportunities and sharing relevant academic, technical, and community initiatives with peers."
      ]
    }
  ],

  certifications: [
    "Certificate of Participation — Hacksphere 3.0, Unstop (Nov 2026)",
    "Certificate of Participation — HackIIITD at ESYA'26, Unstop (Oct 2026)",
    "Certificate of Participation — Aarambhathon 2026"
  ],

  profiles: [
    {
      id: "developer",
      name: "Developer",
      subtitle: "The full series, in order",
      targetSection: "home",
      gradient: "from-red-600 to-rose-800",
      badge: "MAIN"
    },
    {
      id: "designer",
      name: "Designer",
      subtitle: "UI craft, Figma & layout",
      targetSection: "projects",
      gradient: "from-purple-600 to-indigo-800",
      badge: "UI/UX"
    },
    {
      id: "programmer",
      name: "Programmer",
      subtitle: "Tech stack, Python & code",
      targetSection: "skills",
      gradient: "from-emerald-600 to-teal-800",
      badge: "CODE"
    },
    {
      id: "explorer",
      name: "Explorer",
      subtitle: "Journey & top moments",
      targetSection: "journey",
      gradient: "from-amber-500 to-orange-700",
      badge: "STORY"
    }
  ],

  continueExploring: [
    {
      id: "ce-story",
      tag: "EPISODE 01",
      title: "THE FULL STORY",
      description: "Resume dossier, experience & education.",
      targetId: "full-story",
      progress: 90,
      accent: "from-red-900/60 to-zinc-900"
    },
    {
      id: "ce-moments",
      tag: "HIGHLIGHTS",
      title: "TOP MOMENTS",
      description: "Internship, ambassador roles & hackathons.",
      targetId: "top-moments",
      progress: 80,
      accent: "from-purple-900/60 to-zinc-900"
    },
    {
      id: "ce-skills",
      tag: "UNIVERSE",
      title: "MY SKILL UNIVERSE",
      description: "Programming, Frontend, Data, Tools & Concepts.",
      targetId: "skills",
      progress: 85,
      accent: "from-sky-900/60 to-zinc-900"
    },
    {
      id: "ce-projects",
      tag: "ORIGINALS",
      title: "PROJECT SHOWCASE",
      description: "Feedora AI, PathFinder AI & this Portfolio.",
      targetId: "projects",
      progress: 95,
      accent: "from-emerald-900/60 to-zinc-900"
    },
    {
      id: "ce-journey",
      tag: "SEASONS",
      title: "MY JOURNEY",
      description: "From B.Tech CSE to freelancing & leadership.",
      targetId: "journey",
      progress: 75,
      accent: "from-amber-900/60 to-zinc-900"
    },
    {
      id: "ce-about",
      tag: "PROFILE",
      title: "ABOUT ME",
      description: "Background, focus & learning goals.",
      targetId: "about",
      progress: 70,
      accent: "from-rose-900/60 to-zinc-900"
    }
  ],

  topMoments: [
    {
      badge: "EDUCATION",
      title: "B.Tech CSE — KR Mangalam University",
      period: "Expected Graduation: 2030",
      detail: "Pursuing B.Tech in Computer Science and Engineering with a focus on frontend development and modern web technologies.",
      glow: "border-red-500/30 hover:border-red-500/70"
    },
    {
      badge: "INTERNSHIP",
      title: "Digital Marketing Head Intern at Eozka",
      period: "Present",
      detail: "Leading digital marketing initiatives, online brand visibility, and on-page SEO strategy for Eozka.",
      glow: "border-purple-500/30 hover:border-purple-500/70"
    },
    {
      badge: "AMBASSADOR",
      title: "Google Student & IIT Roorkee Ambassador",
      period: "Student Programs",
      detail: "Representing student opportunities and spreading awareness of academic, technical, and community initiatives.",
      glow: "border-emerald-500/30 hover:border-emerald-500/70"
    },
    {
      badge: "HACKATHONS",
      title: "3 Hackathons Participated",
      period: "Oct – Nov 2026",
      detail: "HackIIITD at ESYA'26 (Unstop), Hacksphere 3.0 (Unstop), and Aarambhathon 2026.",
      glow: "border-sky-500/30 hover:border-sky-500/70"
    }
  ],

  skillUniverse: [
    {
      id: "programming",
      label: "PROGRAMMING",
      subtitle: "Core languages & web fundamentals",
      skills: [
        { name: "Python", tag: "Scripting & Data", code: "Py" },
        { name: "JavaScript", tag: "ES6+, DOM & Async", code: "JS" },
        { name: "TypeScript", tag: "Typed JavaScript", code: "TS" },
        { name: "HTML5", tag: "Semantic Markup", code: "H5" },
        { name: "CSS3", tag: "Flexbox, Grid & Styling", code: "C3" }
      ]
    },
    {
      id: "frontend",
      label: "FRONTEND & DESIGN",
      subtitle: "User interfaces & responsive web design",
      skills: [
        { name: "React.js", tag: "Components & Hooks", code: "Re" },
        { name: "Tailwind CSS", tag: "Utility-First Styling", code: "TW" },
        { name: "Responsive Web Design", tag: "Mobile-First Layouts", code: "RWD" },
        { name: "Figma", tag: "UI Design & Prototyping", code: "Fg" },
        { name: "UI Development", tag: "Clean, Usable Interfaces", code: "UI" }
      ]
    },
    {
      id: "data",
      label: "DATA & VISUALIZATION",
      subtitle: "Analysis & charts with Python",
      skills: [
        { name: "NumPy", tag: "Numerical Computing", code: "Np" },
        { name: "Pandas", tag: "Data Wrangling", code: "Pd" },
        { name: "Matplotlib", tag: "Plotting & Charts", code: "Mp" },
        { name: "Seaborn", tag: "Statistical Visuals", code: "Sb" }
      ]
    },
    {
      id: "tools",
      label: "TOOLS & PLATFORMS",
      subtitle: "Workflow, hosting & deployment",
      skills: [
        { name: "Git", tag: "Version Control", code: "Git" },
        { name: "GitHub", tag: "Repositories & Collaboration", code: "GH" },
        { name: "VS Code", tag: "Primary Code Editor", code: "VS" },
        { name: "Google Colab", tag: "Python Notebooks", code: "Co" },
        { name: "Vercel", tag: "Frontend Deployment", code: "Vc" },
        { name: "Hostinger", tag: "Web Hosting", code: "Hs" }
      ]
    },
    {
      id: "concepts",
      label: "CONCEPTS",
      subtitle: "Engineering & web fundamentals",
      skills: [
        { name: "SEO Fundamentals", tag: "On-Page Optimization", code: "SEO" },
        { name: "Web Hosting & Deployment", tag: "Domains, Builds & CI", code: "Dep" },
        { name: "OOP", tag: "Object-Oriented Design", code: "OOP" },
        { name: "REST API Integration", tag: "Fetching & JSON", code: "API" }
      ]
    }
  ],

  projects: [
    {
      id: "feedora-ai",
      rank: "01",
      featured: true,
      title: "Feedora AI",
      tagline: "AI-Assisted Opportunity Discovery Platform.",
      category: "AI Web App",
      badge: "TOP PICK #1",
      year: "2026",
      description:
        "An AI-assisted platform that uses Google Gemini to extract user requests and review-derived features, then ranks demand opportunities with a custom Demand Radar scoring engine.",
      highlights: [
        "Uses the Gemini API to extract requests and review-derived features to identify demand opportunities.",
        "Rule-based Demand Radar scoring engine using a weighted heuristic formula to rank opportunities.",
        "Fast, responsive interface built with Vite and Tailwind CSS."
      ],
      tech: ["JavaScript", "Vite", "Tailwind CSS", "Google Gemini API"],
      liveUrl: "",
      githubUrl: "",
      posterGradient: "from-emerald-950 via-teal-950/60 to-[#0d0d12]",
      accentHex: "#10B981"
    },
    {
      id: "pathfinder-ai",
      rank: "02",
      featured: true,
      title: "PathFinder AI",
      tagline: "AI-Powered Career Guidance Platform.",
      category: "AI Web App",
      badge: "TOP PICK #2",
      year: "2026",
      description:
        "A platform that helps students explore academic and career paths based on their interests, education, skills, and budget — with Gemini-powered conversational mentoring.",
      highlights: [
        "Gemini API integration for conversational career mentoring and personalized course, exam, and career recommendations.",
        "Career roadmaps with milestones to guide students step by step.",
        "Course comparison, scholarship, internship, and skills exploration modules."
      ],
      tech: ["TypeScript", "JavaScript", "Tailwind CSS", "Google Gemini API"],
      liveUrl: "",
      githubUrl: "",
      posterGradient: "from-sky-950 via-slate-900 to-[#0d0d12]",
      accentHex: "#38BDF8"
    },
    {
      id: "developer-portfolio",
      rank: "03",
      featured: true,
      title: "Portfolio: The Series",
      tagline: "My Personal Developer Portfolio Website.",
      category: "Frontend",
      badge: "TOP PICK #3",
      year: "2026",
      description:
        "This Netflix-inspired developer portfolio, built with React, Vite, Tailwind CSS, Framer Motion, and a Supabase PostgreSQL contact backend.",
      highlights: [
        "Cinematic opening intro, profile selector, Skill Universe, and Season/Episode journey.",
        "Responsive across desktop, tablet, and mobile with reduced-motion support.",
        "Validated contact form saved to Supabase PostgreSQL, with an email fallback."
      ],
      tech: ["React", "Vite", "Tailwind CSS", "Framer Motion", "Supabase"],
      liveUrl: "https://portfolio-main-eight-woad.vercel.app/",
      githubUrl: "",
      posterGradient: "from-red-950 via-purple-950/60 to-[#0d0d12]",
      accentHex: "#E50914"
    }
  ],

  journeySeasons: [
    {
      season: "01",
      title: "SEASON 01 — FOUNDATIONS",
      subtitle: "B.Tech CSE, Programming & Data",
      episodes: [
        {
          ep: "E01",
          title: "B.Tech CSE — KR Mangalam University",
          period: "Expected 2030",
          description:
            "Began my B.Tech in Computer Science and Engineering, building strong foundations in programming, OOP, and problem solving."
        },
        {
          ep: "E02",
          title: "Programming & Data Foundations",
          period: "Ongoing",
          description:
            "Learning Python, JavaScript, and TypeScript, and exploring data analysis and visualization with NumPy, Pandas, Matplotlib, and Seaborn in Google Colab."
        }
      ]
    },
    {
      season: "02",
      title: "SEASON 02 — BUILDING FOR THE WEB",
      subtitle: "Freelancing & AI-Powered Projects",
      episodes: [
        {
          ep: "E01",
          title: "Freelance Frontend Web Developer",
          period: "Independent",
          description:
            "Building and customizing web pages for small businesses with responsive layouts, clear navigation, user-friendly interfaces, and on-page SEO."
        },
        {
          ep: "E02",
          title: "Feedora AI",
          period: "AI Project",
          description:
            "Built an AI-assisted opportunity discovery platform with the Gemini API and a weighted Demand Radar scoring engine."
        },
        {
          ep: "E03",
          title: "PathFinder AI",
          period: "AI Project",
          description:
            "Built an AI-powered career guidance platform with conversational mentoring, career roadmaps, and course, scholarship, and internship exploration."
        }
      ]
    },
    {
      season: "03",
      title: "SEASON 03 — LEADERSHIP & COMMUNITY",
      subtitle: "Internship, Ambassador Programs & Hackathons",
      episodes: [
        {
          ep: "E01",
          title: "Digital Marketing Head Intern — Eozka",
          period: "Present",
          description:
            "Leading digital marketing initiatives and online brand visibility, aligning web presence, on-page SEO, and digital campaigns."
        },
        {
          ep: "E02",
          title: "Google Student Ambassador",
          period: "Ambassador Program",
          description:
            "Participating in student-focused ambassador activities and increasing awareness of learning opportunities and initiatives."
        },
        {
          ep: "E03",
          title: "IIT Roorkee Ambassador",
          period: "Student Ambassador",
          description:
            "Representing student opportunities and sharing academic, technical, and community initiatives with peers."
        },
        {
          ep: "E04",
          title: "Hackathons",
          period: "Oct – Nov 2026",
          description:
            "Participated in HackIIITD at ESYA'26 and Hacksphere 3.0 on Unstop, and Aarambhathon 2026."
        }
      ]
    }
  ]
};