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
  imageUrl: string;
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
    imageUrl: "/projects/rescrafted.png",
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
    imageUrl: "/projects/warmspace.png",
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
    imageUrl: "/projects/gniot-grievance.png",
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
    imageUrl: "/projects/dine-shop-ai.png",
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
  certificateUrl?: string;
  certificateType?: "pdf" | "image";
  linkUrl?: string;
  linkLabel?: string;
}

export const ACHIEVEMENTS: AchievementItem[] = [
  {
    id: "yukti-2024",
    title: "Yukti-NIR Start-up Challenge — 7th Position",
    organization: "Greater Noida Institute of Technology (GNIOT) · Team The Socio Patrols",
    period: "Apr 2025 (AY 2024–25)",
    badge: "7th / 500+ Teams",
    description:
      "Secured 7th position in the Yukti Start-up Challenge (Cert No. 27014). Contributed as a backend developer designing and building REST APIs.",
    certificateUrl: "/certificates/yukti-startup-challenge-2025.jpg",
    certificateType: "image",
  },
  {
    id: "techclasher-2025",
    title: "The TechClasher Hackathon — Top 50 Teams",
    organization: "GNIOT & MANAN · Team IntelliPath",
    period: "Oct 6–9, 2025",
    badge: "Top 50 Teams",
    description:
      "Recognized among the Top 50 teams at The TechClasher Hackathon organized by GNIOT Engineering College.",
    certificateUrl: "/certificates/techclasher-hackathon-2025.jpg",
    certificateType: "image",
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
    title: "NPTEL Online Certification — Data Structures and Algorithms Design",
    organization: "IIT Kanpur · Swayam (12-Week Proctored Course)",
    period: "Jul – Oct 2025",
    badge: "58% Consolidated",
    description:
      "Successfully completed the 12-week proctored course from IIT Kanpur (Roll No. NPTEL25CS81S361900181; Assignments 20.19/25, Proctored Exam 37.5/75).",
    certificateUrl: "/certificates/nptel-dsa-iit-kanpur.pdf",
    certificateType: "pdf",
  },
  {
    id: "eict-c-programming",
    title: "Student Development Program on C Programming",
    organization: "E&ICT Academy, IIT Kanpur (MeitY & IIT Kanpur)",
    period: "Sep 2024 – Jan 2025",
    badge: "IIT Kanpur",
    description:
      "Completed the structured Student Development Program on C Programming covering core syntax, memory fundamentals, and problem solving (Issued May 14, 2025).",
    certificateUrl: "/certificates/eict-iit-kanpur-c-programming.pdf",
    certificateType: "pdf",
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

export interface VerifiedCertificate {
  id: string;
  title: string;
  issuer: string;
  issuedOn: string;
  fileUrl: string;
  fileType: "pdf" | "image";
  credentialCode?: string;
  verifyUrl?: string;
}

/**
 * All 12 verified certificates permanently hosted under /certificates/
 * so every certificate opens reliably online without ephemeral disk loss.
 */
export const VERIFIED_CERTIFICATES: VerifiedCertificate[] = [
  {
    id: "cert-yukti-2025",
    title: "Yukti-NIR Start-up Challenge (7th Position)",
    issuer: "Greater Noida Institute of Technology (GNIOT)",
    issuedOn: "Apr 28, 2025",
    fileUrl: "/certificates/yukti-startup-challenge-2025.jpg",
    fileType: "image",
    credentialCode: "Cert No. 27014",
  },
  {
    id: "cert-techclasher-2025",
    title: "The TechClasher Hackathon — Top 50 Teams",
    issuer: "GNIOT & MANAN (Team IntelliPath)",
    issuedOn: "Oct 6–9, 2025",
    fileUrl: "/certificates/techclasher-hackathon-2025.jpg",
    fileType: "image",
  },
  {
    id: "cert-nptel-dsa-2025",
    title: "Data Structures and Algorithms Design",
    issuer: "NPTEL · IIT Kanpur",
    issuedOn: "Jul–Oct 2025",
    fileUrl: "/certificates/nptel-dsa-iit-kanpur.pdf",
    fileType: "pdf",
    credentialCode: "NPTEL25CS81S361900181",
  },
  {
    id: "cert-eict-c-2025",
    title: "Student Development Program on C Programming",
    issuer: "E&ICT Academy, IIT Kanpur",
    issuedOn: "May 14, 2025",
    fileUrl: "/certificates/eict-iit-kanpur-c-programming.pdf",
    fileType: "pdf",
  },
  {
    id: "cert-ncet-ds-python-2026",
    title: "NCET Plus — Data Scientist (Python) · Grade B+",
    issuer: "MyAnatomy / NCET Plus",
    issuedOn: "Oct 3, 2026",
    fileUrl: "/certificates/ncet-plus-data-scientist-python.pdf",
    fileType: "pdf",
    credentialCode: "59.52% · B+",
  },
  {
    id: "cert-gniot-peer-training",
    title: "Peer Training on Web Development",
    issuer: "GNIOT CSE-Tech Club & ACM",
    issuedOn: "Apr 21–25, 2025",
    fileUrl: "/certificates/gniot-peer-training-web-dev.pdf",
    fileType: "pdf",
    credentialCode: "GNIOT/CSE/TechClub/PT/013",
  },
  {
    id: "cert-simplilearn-web-dev",
    title: "Web Development for Beginners",
    issuer: "Simplilearn SkillUP",
    issuedOn: "Sep 11, 2025",
    fileUrl: "/certificates/simplilearn-web-development.pdf",
    fileType: "pdf",
    credentialCode: "Code: 8958954",
  },
  {
    id: "cert-simplilearn-js",
    title: "JavaScript for Beginners",
    issuer: "Simplilearn SkillUP",
    issuedOn: "Aug 30, 2025",
    fileUrl: "/certificates/simplilearn-javascript.pdf",
    fileType: "pdf",
    credentialCode: "Code: 8885510",
  },
  {
    id: "cert-simplilearn-frontend",
    title: "Introduction to Front End Development",
    issuer: "Simplilearn SkillUP",
    issuedOn: "Aug 29, 2025",
    fileUrl: "/certificates/simplilearn-intro-frontend.pdf",
    fileType: "pdf",
    credentialCode: "Code: 8878050",
  },
  {
    id: "cert-infosys-c",
    title: "Programming in C",
    issuer: "Infosys Springboard",
    issuedOn: "May 20, 2025",
    fileUrl: "/certificates/infosys-programming-in-c.pdf",
    fileType: "pdf",
    verifyUrl: "https://verify.onwingspan.com",
  },
  {
    id: "cert-infosys-next-gen",
    title: "Next Gen Technologies",
    issuer: "Infosys Springboard",
    issuedOn: "May 20, 2025",
    fileUrl: "/certificates/infosys-next-gen-technologies.pdf",
    fileType: "pdf",
    verifyUrl: "https://verify.onwingspan.com",
  },
  {
    id: "cert-infosys-python",
    title: "Programming Fundamentals using Python — Foundation Program",
    issuer: "Infosys Springboard",
    issuedOn: "Sep 25, 2024",
    fileUrl: "/certificates/infosys-python-fundamentals.pdf",
    fileType: "pdf",
    verifyUrl: "https://verify.onwingspan.com",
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
