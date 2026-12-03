// All the text on the site lives here. Edit this file to update your portfolio.
// Everything below comes from your CV, plus the Gym project we built together.
import gymImage from "./assets/gym-project.jpg";

export const PROFILE = {
  name: "Gikara James Ng'ang'a",
  initials: "GJ",
  role: "Full-stack & mobile developer",
  status: "Open to internships and entry-level roles",
  tagline:
    "Final-year Applied Computer Technology student building full-stack web and mobile apps, and AI-powered tools that solve real problems.",
  location: "Nairobi, Kenya",
  email: "jamesnganga1199@gmail.com",
  github: "https://github.com/jamesgikara",
  githubHandle: "jamesgikara",
  cv: "/Gikara-James-Nganga-CV.pdf"
};

export const ABOUT = {
  paragraphs: [
    "I'm a final-year Applied Computer Technology student at USIU-Africa (graduating 2027) and a Mastercard Foundation Scholar. I have hands-on experience across the software lifecycle: full-stack web and mobile development, relational database design, REST API integration and AI-powered tools.",
    "I work comfortably in Git-based team workflows, learn new technologies quickly and stay calm under pressure. I'm looking for an internship or entry-level role in software development, web or mobile development, database administration, systems analysis or IT support, where I can apply my skills and grow within a collaborative team."
  ],
  facts: [
    { label: "Studying", value: "Applied Computer Technology" },
    { label: "University", value: "USIU-Africa" },
    { label: "Graduating", value: "2027" },
    { label: "Scholarship", value: "Mastercard Foundation Scholar" }
  ],
  strengths: [
    {
      title: "Calm under pressure",
      text: "Quick, clear decisions in live situations, from first-aid duty at large events to debugging."
    },
    {
      title: "Teamwork",
      text: "Contributed to a multi-part project and club activities, working with officers, teammates and end users."
    },
    {
      title: "Self-learner",
      text: "Picks up new tools independently, from React Native to AI integration and WordPress."
    },
    {
      title: "User focused",
      text: "Turns the needs of real users, such as farmers and students, into practical, easy-to-use software."
    }
  ]
};

export const SKILLS = [
  { group: "Languages", items: ["JavaScript", "TypeScript", "Python", "Java", "HTML"] },
  { group: "Frontend", items: ["React", "React Native"] },
  { group: "Backend & APIs", items: ["Node.js", "RESTful API design", "API integration"] },
  { group: "Databases", items: ["MySQL", "SQL Server", "Relational database design"] },
  { group: "AI & emerging tech", items: ["Chatbots", "In-app AI assistants", "AI integration"] },
  {
    group: "Tools & practices",
    items: ["Git & GitHub", "VS Code", "Postman", "Android Studio", "Figma (basic)", "Microsoft Excel"]
  },
  { group: "Currently learning", items: ["WordPress", "Web development"] }
];

export const PROJECTS = [
  {
    title: "Farmer E-Learning Platform",
    kind: "Final-year project · Mobile app, admin dashboard and API",
    icon: "book",
    description:
      "A mobile e-learning platform for small-scale farmers: a React Native Android app, a React admin dashboard and a Node.js REST API on a MySQL database, built as my APT4900 final class project at USIU-Africa.",
    highlights: [
      "Mobile app with a module library, progress tracking, downloads, profiles, offline SQLite caching and an \"Ask AI\" farming assistant powered by the Anthropic API.",
      "Role-based access for farmers, extension officers and administrators, with JWT and bcrypt authentication and express-validator input checks.",
      "Admin dashboard to upload and manage modules and users, and to view reports on completion and category engagement.",
      "Normalised (3NF) schema with 21 REST endpoints; media hosted on Cloudinary; API on Render, database on Railway and dashboard on Vercel."
    ],
    stack: ["React Native", "React (Vite)", "Node.js", "Express", "MySQL", "SQLite", "JWT", "Cloudinary"],
    links: [
      { label: "Live dashboard", href: "https://farmer-elearning.vercel.app" },
      { label: "View code", href: "https://github.com/jngikara/mobile-elearning-farmers" }
    ]
  },
  {
    title: "USIU Student Support Chatbot",
    kind: "Full-stack web app · FAQ chatbot with admin dashboard",
    icon: "chat",
    description:
      "A chatbot that answers common USIU-Africa student questions from a managed knowledge base, with separate student and administrator portals.",
    highlights: [
      "Answers questions across six categories (admissions, academics, finance, registration, campus life, library and IT) using MongoDB full-text search with a keyword fallback, and suggests related questions.",
      "Students sign in to see their query history and rate answers; administrators manage FAQs, users and roles, and view usage statistics.",
      "TypeScript end to end, with JWT cookie authentication and Zod validation."
    ],
    stack: ["TypeScript", "React", "Express", "MongoDB", "Tailwind CSS", "JWT"],
    links: []
  },
  {
    title: "Student Consultation Booking System",
    kind: "Group design project · SFE4020 Software Design & Architecture",
    icon: "calendar",
    description:
      "A client-server system design for scheduling consultation appointments between students and lecturers, with separate student and lecturer clients and a central server that is the single source of truth.",
    highlights: [
      "Team of four. Wrote functional and non-functional requirements and modelled the system with a use case diagram, level 0 and level 1 data flow diagrams, a sequence diagram and an ER diagram.",
      "Designed to prevent double bookings: one appointment per slot, server-side slot locking and token-based authentication."
    ],
    stack: ["Software design", "UML & DFDs", "ER modelling", "Client-server"],
    links: []
  },
  {
    title: "Iron Yard Gym: Class Booking Platform",
    kind: "Full-stack web app",
    image: gymImage,
    description:
      "A gym website where members sign up, log in, book classes and see who else is training, with a dashboard that shows live data from MongoDB.",
    highlights: [
      "Express API with JWT authentication, validated inputs and a protected dashboard.",
      "Create, edit and cancel bookings, with search, filters and a class popularity chart.",
      "Responsive React interface with a custom dark theme."
    ],
    stack: ["React", "Vite", "Node.js", "Express", "MongoDB", "JWT"],
    links: []
  }
];

// Early coursework (first year), shown as a short list under the main projects.
export const EARLIER_WORK = [
  { title: "Login application", note: "Group project. I built the front-end interface in HTML, CSS and JavaScript.", stack: "HTML · CSS · JavaScript" },
  { title: "Family tree program", note: "Logic programming exercise modelling family relationships.", stack: "Prolog" },
  { title: "Grade calculator", note: "Calculates grades using the USIU grading scale, with loops and conditionals.", stack: "Programming fundamentals" },
  { title: "Area of shapes", note: "Group project. I built the front-end for calculating areas of common shapes.", stack: "HTML · CSS · JavaScript" }
];

export const EXPERIENCE = [
  {
    title: "Remote IT Support & Data Entry Attachment",
    org: "Independent / Online",
    period: "Sep 2024 – Dec 2024",
    points: [
      "Provided remote IT support services as part of an online attachment during my second year of study.",
      "Carried out data entry remotely using Microsoft Excel, capturing and updating records accurately and on time."
    ]
  }
];

export const EDUCATION = [
  {
    title: "Bachelor's Degree, Applied Computer Technology",
    org: "United States International University of Africa (USIU-Africa)",
    period: "Expected 2027 · Final semester",
    points: ["Coursework: Database Systems, Web Development, Mobile Application Development, Systems Analysis & Design, Computer Networks."]
  },
  {
    title: "Kenya Certificate of Secondary Education (KCSE)",
    org: "Moi High School Mbiruri",
    period: "2022",
    points: ["Mean grade: B+"]
  }
];

export const HIGHLIGHTS = [
  {
    title: "Mastercard Foundation Scholarship",
    meta: "2023",
    text: "Awarded a scholarship for my undergraduate degree in recognition of strong high school academic performance."
  },
  {
    title: "TLT Leadership Training",
    meta: "Mastercard Foundation Scholars Program · 2024",
    text: "Completed the leadership training and earned a certificate of completion."
  },
  {
    title: "AI Learning",
    meta: "IBM",
    text: "Certification in AI fundamentals."
  },
  {
    title: "USIU Red Cross Club",
    meta: "Active member",
    text: "Volunteer first aider at the USIU-Africa Half Marathon, providing on-site first aid to participants, and support during school games."
  }
];

export const NAV = [
  { id: "about", label: "About" },
  { id: "skills", label: "Skills" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "contact", label: "Contact" }
];
