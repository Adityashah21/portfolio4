export const PROFILE = {
  name: "Aditya Shah",
  shortName: "AS",
  title: "Full Stack Developer | MERN Stack Developer",
  tagline:
    "I build scalable full-stack web applications, secure REST APIs, and real-time systems designed to solve real-world problems.",
  availability: "Open to Opportunities",
  location: "Greater Noida, India",
  phone: "+91 9219449155",
  email: "Adityashahofficial22@gmail.com",
  github: "https://github.com/Adityashah21",
  linkedin: "https://linkedin.com/in/aditya-shah-80040232a",
  leetcode: "https://leetcode.com/u/Adityacodes03/",
  portfolio: "https://portfolio4-nine.vercel.app/",
  educationShort: "B.Tech CSE · GNIOT (2023–2027)",
  cgpa: "6.9",
  dsaCount: "150+",
} as const;

export interface SkillCategory {
  id: string;
  label: string;
  description: string;
  skills: string[];
}

/**
 * Hardcoded technical skills directly from Aditya Shah's resume.
 * No progress bars or arbitrary percentages — clean categorized stack.
 */
export const SKILL_CATEGORIES: SkillCategory[] = [
  {
    id: "frontend",
    label: "Frontend",
    description: "Responsive interfaces and modern SPA architecture",
    skills: [
      "HTML5",
      "CSS3",
      "JavaScript",
      "React.js",
      "React Router",
      "Tailwind CSS",
      "Bootstrap",
    ],
  },
  {
    id: "backend",
    label: "Backend & Real-Time",
    description: "RESTful APIs, authentication, and live communication",
    skills: [
      "Node.js",
      "Express.js",
      "REST APIs",
      "JWT Authentication",
      "bcrypt",
      "Socket.IO",
    ],
  },
  {
    id: "database",
    label: "Databases",
    description: "Relational and document data modeling",
    skills: ["MongoDB", "Mongoose", "SQL"],
  },
  {
    id: "programming",
    label: "Programming Languages",
    description: "Core languages for software engineering and DSA",
    skills: ["Java", "JavaScript", "SQL"],
  },
  {
    id: "tools",
    label: "Tools & Deployment",
    description: "Developer workflow, testing, and cloud hosting",
    skills: [
      "Git",
      "GitHub",
      "Postman",
      "VS Code",
      "Vite",
      "Vercel",
      "Render",
      "MongoDB Atlas",
    ],
  },
  {
    id: "fundamentals",
    label: "CS Fundamentals",
    description: "Academic core powering reliable software design",
    skills: ["Data Structures & Algorithms", "OOP", "DBMS", "Operating Systems"],
  },
];

export interface FeaturedProject {
  id: string;
  title: string;
  subtitle: string;
  role: string;
  status: string;
  description: string;
  highlights: string[];
  tech: string[];
  liveUrl?: string;
  githubUrl?: string;
  secondaryGithubUrl?: string;
  secondaryGithubLabel?: string;
  visualType: "rescrafted" | "warmspace" | "grievance" | "dineshop";
}

export const FEATURED_PROJECTS: FeaturedProject[] = [
  {
    id: "rescrafted-mern-marketplace",
    title: "ResCrafted",
    subtitle: "Recycled Items Marketplace",
    role: "Backend Developer · Team of 4",
    status: "Deployed",
    description:
      "A full-stack MERN marketplace for buying and selling recycled and second-hand products, supporting 100+ listings across multiple categories with fast search, filtering, and secure user sessions.",
    highlights: [
      "100+ product listings across multiple categories",
      "Designed 10+ REST API endpoints for CRUD, search, filtering & image upload",
      "Secured user sessions with JWT-based authentication",
    ],
    tech: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Mongoose",
      "Tailwind CSS",
      "JWT",
    ],
    liveUrl: "https://rescrafted-frontend.vercel.app/",
    githubUrl: "https://github.com/Adityashah21/rescrafted_frontend",
    secondaryGithubUrl: "https://github.com/Adityashah21/rescrafted_backend",
    secondaryGithubLabel: "Backend Repo",
    visualType: "rescrafted",
  },
  {
    id: "warmspace-wellness-platform",
    title: "WarmSpace",
    subtitle: "Emotional Wellness Platform",
    role: "Solo Developer · End-to-End",
    status: "Deployed",
    description:
      "A wellness-focused MERN application built end to end with anonymous community interactions, digital journaling, a peer badge system, and real-time bidirectional chat.",
    highlights: [
      "Real-time two-way messaging powered by Socket.IO",
      "Anonymous community space, journaling & peer badge system",
      "REST APIs secured with JWT authentication across users and posts",
    ],
    tech: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Socket.IO",
      "JWT",
      "REST APIs",
    ],
    liveUrl: "https://warmspacefrontend.vercel.app/?v=1",
    visualType: "warmspace",
  },
  {
    id: "gniot-grievance-system",
    title: "GNIOT Grievance Redressal System",
    subtitle: "AI-Based Student Grievance Management",
    role: "MERN Stack Developer · Team of 5",
    status: "In Development",
    description:
      "A role-based grievance management platform connecting students, faculty/department officers, and administrators for transparent complaint submission, tracking, and resolution.",
    highlights: [
      "Role-based access workflows for students, officers, and administrators",
      "AI/NLP-assisted complaint analysis and intelligent routing suggestions",
      "Voice-based grievance reporting to simplify complaint submission",
    ],
    tech: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Machine Learning",
      "REST APIs",
    ],
    githubUrl: "https://github.com/Adityashah21/Gniot-grievance-system",
    visualType: "grievance",
  },
  {
    id: "dine-shop-ai",
    title: "Dine-Shop-AI",
    subtitle: "Multi-Tenant QR Ordering Platform",
    role: "MERN Stack Developer · Team of 5",
    status: "Deployed",
    description:
      "A QR-based digital café and restaurant SaaS platform where owners create customizable shop storefronts, generate unique QR codes, process payments, and monitor live orders.",
    highlights: [
      "Multi-tenant backend with shop-ID scoped data isolation",
      "ML model (Python, scikit-learn) predicting likely orders from order history",
      "Digital menu, customizable themes, Razorpay payments & real-time dashboard",
    ],
    tech: [
      "MongoDB",
      "Express.js",
      "React.js",
      "Node.js",
      "Python",
      "scikit-learn",
      "Razorpay",
      "JWT",
    ],
    liveUrl: "https://dine-shop-ai.vercel.app/",
    githubUrl: "https://github.com/Adityashah21/Dine-Shop-AI",
    visualType: "dineshop",
  },
];

export interface AchievementItem {
  id: string;
  title: string;
  organization: string;
  period: string;
  badge: string;
  description: string;
  linkUrl?: string;
  linkLabel?: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "yukti-2024",
    title: "Yukti Startup Hackathon 2024 — Top 7 Finalist",
    organization: "Yukti Innovation Initiative",
    period: "2024",
    badge: "7th / 500+ Teams",
    description:
      "Secured 7th position among 500+ competing teams with project DigiShakti. Contributed as a backend developer designing and building REST APIs.",
  },
  {
    id: "sih-2024-2025",
    title: "Smart India Hackathon — Internal College Round Qualifier",
    organization: "Ministry of Education / AICTE",
    period: "2024 & 2025",
    badge: "2× Qualifier",
    description:
      "Qualified for the internal college rounds of Smart India Hackathon in two consecutive years (2024 and 2025).",
  },
  {
    id: "nptel-dsa",
    title: "NPTEL Elite + Silver — Data Structures and Algorithms",
    organization: "IIT Kanpur",
    period: "Jul – Oct 2023",
    badge: "Elite Silver",
    description:
      "Completed the proctored Data Structures and Algorithms certification from IIT Kanpur with Elite + Silver standing.",
  },
  {
    id: "eict-c-programming",
    title: "C Programming Certification",
    organization: "E&ICT Academy, IIT Kanpur",
    period: "Certification",
    badge: "Certified",
    description:
      "Completed structured programming coursework in C covering core syntax, memory fundamentals, and algorithmic problem solving.",
  },
  {
    id: "leetcode-dsa",
    title: "150+ Data Structures & Algorithms Problems Solved",
    organization: "LeetCode",
    period: "Ongoing",
    badge: "150+ Solved",
    description:
      "Consistent algorithmic practice covering arrays, trees, graphs, dynamic programming, recursion, and greedy strategies.",
    linkUrl: "https://leetcode.com/u/Adityacodes03/",
    linkLabel: "View LeetCode Profile",
  },
];

export interface EducationItem {
  id: string;
  degree: string;
  institution: string;
  location: string;
  period: string;
  meta: string;
  highlights?: string[];
}

export const EDUCATION: EducationItem[] = [
  {
    id: "gniot-btech",
    degree: "Bachelor of Technology (B.Tech), Computer Science and Engineering",
    institution: "Greater Noida Institute of Technology (GNIOT)",
    location: "Greater Noida, Uttar Pradesh",
    period: "2023 – 2027",
    meta: "CGPA: 6.9",
    highlights: [
      "Specialization in Full Stack Development (MERN stack)",
      "Core coursework: Data Structures & Algorithms, OOP, DBMS, Operating Systems",
      "Active builder across hackathons and peer technical training",
    ],
  },
  {
    id: "cbse-xii",
    degree: "CBSE Class XII (Senior Secondary)",
    institution: "Kunwar Convent School",
    location: "Ballia, Uttar Pradesh",
    period: "2021 – 2022",
    meta: "CBSE Board",
  },
  {
    id: "cbse-x",
    degree: "CBSE Class X (Secondary)",
    institution: "Kunwar Convent School",
    location: "Ballia, Uttar Pradesh",
    period: "2019 – 2020",
    meta: "CBSE Board",
  },
];
