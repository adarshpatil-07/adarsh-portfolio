// src/data/portfolio.ts
// Edit any entry here to update your site without touching UI components.

export type ProjectCategory = "AI / ML" | "GenAI" | "Full Stack" | "Frontend" | "Other";
export type ProjectStatus = "Live" | "Pinned" | "Completed" | "Archived";

export interface SocialLink {
  label: string;
  href: string;
  icon: "github" | "linkedin" | "x" | "mail" | "code" | "terminal" | "medium";
}

export interface StatItem {
  value: string;
  label: string;
  highlight?: boolean;
}

export interface LanguageShare {
  name: string;
  percent: number;
  color: string;
}

export interface Project {
  id: string;
  num: string;
  title: string;
  status: ProjectStatus;
  featured: boolean; // true = appears in the 2x2 grid on the home page
  tagline: string;
  description: string;
  highlight: string;
  categories: ProjectCategory[];
  stack: string[];
  image: string | null; // path under /public/projects/...
  hoverGradient?: string;
  liveUrl: string | null;
  sourceUrl: string;
}

export interface OpenSourcePR {
  repo: string;
  prNumber: number;
  title: string;
  status: "Merged" | "Open";
  url: string;
}

export interface JourneyItem {
  title: string;
  subtitle: string;
  period: string;
  tone: "accent" | "emerald" | "muted";
}

export interface SkillGroup {
  group: string;
  items: string[];
}

export interface Article {
  title: string;
  platform: string;
  date: string;
  tags: string[];
  url: string;
}

export interface InterestItem {
  title: string;
  description: string;
  icon: "film" | "book-marked" | "sparkles" | "crown";
}

export interface PortfolioData {
  profile: {
    name: string;
    initials: string;
    handle: string;
    location: string;
    cohort: string;
    availability: string;
    roleLine: string;
    heroTagline: string;
    aboutHeading: string;
    aboutBio: string;
    rightNow: Array<{ label: string; value: string }>;
    email: string;
    resumeUrl: string;
    avatarImage: string;
    avatarAlternateImage: string;
    footerBannerImage: string;
    visitorsCount: string;
    year: number;
  };
  socials: SocialLink[];
  github: {
    profileUrl: string;
    allMergedPrsUrl: string;
    contributionsLastYear: number;
    contributionsSince2025: number;
    longestStreakDays: number;
    currentStreakDays: number;
    publicRepos: number;
    topLanguages: LanguageShare[];
  };
  stats: StatItem[];
  projects: Project[];
  openSource: OpenSourcePR[];
  journey: JourneyItem[];
  skills: SkillGroup[];
  articles: Article[];
  interests: InterestItem[];
  contact: {
    heading: string;
    subheading: string;
    ctaLabel: string;
    replyNote: string;
  };
}

export const portfolio: PortfolioData = {
  profile: {
    name: "Adarsh Patil",
    initials: "AP",
    handle: "adarshpatil-07",
    location: "Nagpur, India",
    cohort: "CSE ’29",
    availability: "Available for internships & OSS",
    roleLine: "Computer Engineering Undergrad · Full-Stack Developer · AI / ML Systems",
heroTagline:
  "Building full-stack products and AI tools,from FastAPI backends and React interfaces to RAG pipelines and autonomous agents. Learning in public through open source.",
    aboutHeading: "Turning ideas into shippable software.",
    aboutBio:
      "I’m Adarsh, a full-stack developer who builds AI-powered products—from FastAPI backends and React interfaces to RAG pipelines on top of LLMs. I like shipping things people can actually use, and I contribute to open source to learn in public.",
    rightNow: [
      { label: "Building", value: "AI full-stack products" },
      { label: "Learning", value: "AI agents & LangChain" },
      { label: "Exploring", value: "Open-source PRs" },
      { label: "Practising", value: "DSA on LeetCode" },
    ],
    email: "adarshpatil.tech07@gmail.com",
    resumeUrl: "https://adarshpatil.runs-on.dev/assets/resume-CMbiZQyw.pdf",
    avatarImage: "hero.png",
    avatarAlternateImage: "hero2.png",
    footerBannerImage: "/images/footer-horizon.png",
    visitorsCount: "1,999",
    year: 2026,
  },

  socials: [
    { label: "GitHub", href: "https://github.com/adarshpatil-07", icon: "github" },
    // Verify slug: GitHub links /in/adarshpatil07/ | old portfolio linked /in/adarsh-patil-bb0335375/
    { label: "LinkedIn", href: "https://www.linkedin.com/in/adarshpatil07/", icon: "linkedin" },
    { label: "X", href: "https://x.com/AdarshBuilds07", icon: "x" },
    { label: "LeetCode", href: "https://leetcode.com/u/adarshpatil07/", icon: "code" },
    { label: "Codeforces", href: "https://codeforces.com/profile/adarshpatil.tech07", icon: "terminal" },
    { label: "Medium", href: "https://adarshpatil07.medium.com/", icon: "medium" },
    { label: "Email", href: "mailto:adarshpatil.tech07@gmail.com", icon: "mail" },
  ],

  github: {
    profileUrl: "https://github.com/adarshpatil-07",
    allMergedPrsUrl:
      "https://github.com/pulls/search?q=is:pr+is:merged+author:adarshpatil-07+-user:adarshpatil-07",
    contributionsLastYear: 609,
    contributionsSince2025: 610,
    longestStreakDays: 51,
    currentStreakDays: 2,
    publicRepos: 36,
    topLanguages: [
      { name: "TS", percent: 35, color: "#3178C6" },
      { name: "Python", percent: 34, color: "#3572A5" },
      { name: "CSS", percent: 16, color: "#563D7C" },
      { name: "Other", percent: 15, color: "#9A9891" },
    ],
  },

  stats: [
    { value: "609", label: "Contribs (1 yr)" },
    { value: "51d", label: "Longest streak" },
    { value: "36", label: "Public repos" },
    { value: "3", label: "Merged OSS PRs", highlight: true },
  ],

  projects: [
    {
      id: "selfheal-agent",
      num: "01",
      title: "SelfHeal Agent",
      status: "Pinned",
      featured: true,
      tagline:
        "Agentic recovery system for a simulated ticketing service. Detects failed checkouts, requests operator approval for risky fixes, and verifies recovery.",
      description:
        "Autonomous agent that investigates a failing ticketing service, applies authorised fixes after human-in-the-loop approval, and verifies full user-journey recovery by rerunning the checkout.",
      highlight: "Built by Team Skynet | Agentic Arena, Technex’26 (INFRA-01).",
      categories: ["AI / ML", "GenAI", "Full Stack"],
      stack: ["Python", "FastAPI", "LangGraph", "React", "Docker"],
      image: "/projects/selfheal-agent.png",
      hoverGradient:
        "radial-gradient(circle at 20% 20%, rgba(59,130,246,0.22), transparent 55%), radial-gradient(circle at 80% 30%, rgba(16,185,129,0.20), transparent 55%)",
      liveUrl: null,
      sourceUrl: "https://github.com/adarshpatil-07/selfheal-agent",
    },
    {
      id: "dependency-risk-analyzer",
      num: "02",
      title: "Dependency Risk Analyzer",
      status: "Pinned",
      featured: true,
      tagline:
        "An npm dependency analysis tool for exploring dependency graphs, identifying vulnerabilities, and understanding structural risks across packages.",
      description:
        "An npm dependency analysis tool built to explore transitive dependency graphs, surface known vulnerabilities, and clarify structural supply-chain risks.",
      highlight: "Pinned repository on GitHub.",
      categories: ["Full Stack", "Other"],
      stack: ["Python", "Graphs", "Security"],
      image: "/projects/dependency-risk-analyzer.png",
      hoverGradient:
        "radial-gradient(circle at 25% 15%, rgba(245,158,11,0.24), transparent 55%), radial-gradient(circle at 80% 25%, rgba(59,130,246,0.22), transparent 55%)",
      liveUrl: null,
      sourceUrl: "https://github.com/adarshpatil-07/dependency-risk-analyzer",
    },
    {
      id: "nutriscan",
      num: "03",
      title: "NutriScan",
      status: "Live",
      featured: true,
      tagline:
        "AI-assisted food label scanner that reads nutrition labels with OCR and explains them in plain language, with scan history and a dietary profile.",
      description:
        "Reads packaged food nutrition labels via client-side OCR (Tesseract.js) and translates ingredients into plain language with scan history and a personalized dietary profile.",
      highlight: "Live deployed web application.",
      categories: ["Full Stack", "AI / ML", "Frontend"],
      stack: ["Next.js", "TypeScript", "Tailwind CSS", "Tesseract.js"],
      image: "/projects/nutriscan.png",
      hoverGradient:
        "radial-gradient(circle at 20% 25%, rgba(16,185,129,0.24), transparent 55%), radial-gradient(circle at 80% 15%, rgba(45,212,191,0.20), transparent 55%)",
      liveUrl: "https://getnutriscan.vercel.app/",
      sourceUrl:
        "https://github.com/adarshpatil-07/NutriScan-An-AI-Assisted-Smart-Food-Label-Scanner",
    },
    {
      id: "philosopher-ai",
      num: "04",
      title: "Philosopher AI",
      status: "Pinned",
      featured: true,
      tagline:
        "Chat with Kafka, Dostoevsky, or Marcus Aurelius in their own voice, grounded in books you upload with FastAPI, ChromaDB, and Gemini citations.",
      description:
        "Upload literary works and hold conversations with classic thinkers grounded in the actual text via ChromaDB embeddings, FastAPI, and Gemini citations.",
      highlight: "Pinned repository on GitHub · End-to-end RAG architecture.",
      categories: ["AI / ML", "GenAI", "Full Stack"],
      stack: ["Python", "FastAPI", "ChromaDB", "Gemini", "React"],
      image: "/projects/philosopher-ai.png",
      hoverGradient:
        "radial-gradient(circle at 20% 20%, rgba(139,92,246,0.24), transparent 55%), radial-gradient(circle at 85% 25%, rgba(236,72,153,0.18), transparent 55%)",
      liveUrl: null,
      sourceUrl: "https://github.com/adarshpatil-07/philosopher-ai",
    },
    {
      id: "rag-chatbot",
      num: "05",
      title: "RAG Document Q&A Chatbot",
      status: "Live",
      featured: false,
      tagline:
        "Ask questions across PDFs using RAG, ChromaDB embeddings, and Gemini citations.",
      description:
        "Interactive Streamlit app enabling grounded Q&A across uploaded PDFs using LangChain orchestration, ChromaDB vector storage, and Gemini responses with inline citations.",
      highlight:
        "Live Streamlit deployment built during the Datheon Python Generative AI & LangChain Internship.",
      categories: ["AI / ML", "GenAI"],
      stack: ["Python", "LangChain", "ChromaDB", "Streamlit"],
      image: null,
      liveUrl: "https://adarsh-rag-chatbot.streamlit.app/",
      sourceUrl:
        "https://github.com/adarshpatil-07/Datheon_Python_Generative_AI_LangChain_Internship",
    },
    {
      id: "absolute-cinema",
      num: "06",
      title: "AbsoluteCinema",
      status: "Live",
      featured: false,
      tagline:
        "Discover and explore movies with IMDb and Letterboxd watchlists and reviews.",
      description:
        "Discover and explore films with clean curation workflows connecting IMDb and Letterboxd watchlists and reviews.",
      highlight: "Full-stack React + TypeScript frontend paired with a FastAPI backend.",
      categories: ["Full Stack", "Frontend"],
      stack: ["React", "TypeScript", "FastAPI"],
      image: null,
      liveUrl: "https://absolute-cinema-coral.vercel.app/",
      sourceUrl: "https://github.com/adarshpatil-07/absolute-cinema",
    },
    {
      id: "miyuki",
      num: "07",
      title: "Miyuki (美雪)",
      status: "Live",
      featured: false,
      tagline:
        "Japanese winter village experience with dynamic snowfall and ambient audio.",
      description:
        "Atmospheric web experience featuring dynamic snowfall animation and curated ambient soundscapes crafted with React, TypeScript, and Vite.",
      highlight: "Live interactive frontend experience.",
      categories: ["Frontend"],
      stack: ["React", "TypeScript", "Vite"],
      image: "/projects/miyuki.png",
      liveUrl: "https://miyuki-one.vercel.app/",
      sourceUrl: "https://github.com/adarshpatil-07/miyuki",
    },
    {
      id: "tf-cv",
      num: "08",
      title: "TensorFlow Computer Vision",
      status: "Completed",
      featured: false,
      tagline:
        "Image classification model classifying 70,000 Fashion MNIST apparel images across 10 categories (~88% accuracy).",
      description:
        "Computer vision pipeline built with TensorFlow and Keras to train, evaluate, and visualize image classification across 10 Fashion MNIST apparel categories.",
      highlight:
        "Achieves ~88% classification accuracy with training curve visualizations.",
      categories: ["AI / ML"],
      stack: ["Python", "TensorFlow", "Keras", "NumPy"],
      image: null,
      liveUrl: null,
      sourceUrl: "https://github.com/adarshpatil-07/tensorflow-computer-vision",
    },
    {
      id: "portfolio",
      num: "09",
      title: "Personal Portfolio Website",
      status: "Live",
      featured: false,
      tagline:
        "Responsive portfolio showcasing engineering projects, technical skills, and open-source work.",
      description:
        "Responsive developer portfolio built with React 19, TypeScript, TanStack Start, and Tailwind CSS.",
      highlight: "1 star on GitHub · Live at adarshpatil.runs-on.dev.",
      categories: ["Frontend", "Full Stack"],
      stack: ["TypeScript", "React 19", "TanStack Start", "Vite"],
      image: "/projects/portfolio-website.png",
      liveUrl: "https://adarshpatil.runs-on.dev/",
      sourceUrl: "https://github.com/adarshpatil-07/adarshpatil-dev",
    },
  ],

  openSource: [
    {
      repo: "Egonex-AI/Understand-Anything",
      prNumber: 756,
      title: "Added GitHub Copilot installation instructions across 9 README files.",
      status: "Merged",
      url: "https://github.com/Egonex-AI/Understand-Anything/pull/756",
    },
    {
      repo: "ramazon07-cmd/django-csv-preflight",
      prNumber: 16,
      title: "Added CSV validation example files and documented commands with expected outputs in the README.",
      status: "Merged",
      url: "https://github.com/ramazon07-cmd/django-csv-preflight/pull/16",
    },
    {
      repo: "Kuldeeep18/gitcompare",
      prNumber: 68,
      title:
        "Improved search input accessibility with ARIA labels, descriptive clear-button labels, and visible keyboard focus indicators.",
      status: "Merged",
      url: "https://github.com/Kuldeeep18/gitcompare/pull/68",
    },
    {
      repo: "lingdojo/kana-dojo",
      prNumber: 34256,
      title: "Added a Japanese fact and a Kansai dialect entry to the learning content.",
      status: "Merged",
      url: "https://github.com/lingdojo/kana-dojo/pull/34256",
    },
  ],

  journey: [
    {
      title: "B.Tech in Computer Engineering",
      subtitle: "Suryodaya College of Engineering & Technology, Nagpur",
      period: "2025 – 2029",
      tone: "accent",
    },
    {
      title: "Ongoing Exploration",
      subtitle:
        "AI agents, LangChain/LangGraph, full-stack systems, open source & computer architecture.",
      period: "Current",
      tone: "muted",
    },
  ],

  skills: [
    { group: "Languages", items: ["Python", "TypeScript", "JavaScript", "C++", "C", "SQL"] },
    { group: "Frontend", items: ["React", "Next.js", "Tailwind CSS", "Vite"] },
    {
      group: "Backend & Data",
      items: ["FastAPI", "Django", "Node.js", "PostgreSQL", "MongoDB", "MySQL"],
    },
    {
      group: "AI / ML & Tools",
      items: ["LangChain", "LangGraph", "ChromaDB", "TensorFlow", "Docker", "Git", "Linux"],
    },
  ],

  articles: [
    {
      title: "4 Easy GitHub Achievements You Can Earn as a Beginner",
      platform: "Medium",
      date: "Nov 2026",
      tags: ["GitHub", "Open Source", "Beginner"],
      url: "https://adarshpatil07.medium.com/4-easy-github-achievements-you-can-earn-as-a-beginner-6dfe7cd5b91b?sharedUserId=adarshpatil07",
    },
  ],

  interests: [
    {
      title: "Cinema",
      description: "Stories, plot twists & the occasional existential crisis.",
      icon: "film",
    },
    {
      title: "Books & philosophy",
      description: "The more I read, the less I know. Character development.",
      icon: "book-marked",
    },
    {
      title: "Anime & manga",
      description: "Watchlist longer than the average shonen training arc.",
      icon: "sparkles",
    },
    {
      title: "Chess",
      description: "Aura +1000, Elo -500.",
      icon: "crown",
    },
  ],

  contact: {
    heading: "Let’s build something useful.",
    subheading:
      "Have a project in mind, an internship opportunity, or just want to say hi? Feel free to reach out.",
    ctaLabel: "Let’s talk",
    replyNote: "Usually replies within a day.",
  },
};
