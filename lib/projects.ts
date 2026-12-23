export interface Project {
  id: number;
  title: string;
  description: string;
  /** The real-world problem this project solves */
  problem: string;
  /** How the project solves that problem */
  solution: string;
  /** Extra detail shown in the More info expansion */
  details: string;
  /** Technologies shown as the cover art (max 3 rendered) */
  coverTech: string[];
  technologies: string[];
  liveUrl?: string;
  /** Omit for private / client projects with no public repository */
  githubUrl?: string;
  /** Extra repo link, e.g. a separate backend repository */
  secondaryGithubUrl?: { label: string; url: string };
  featured: boolean;
  priority?: boolean;
}

export const projects: Project[] = [
  {
    id: 1,
    title: "HealthSpace Job Portal",
    description:
      "A comprehensive job portal platform for healthcare professionals, featuring job listings, user authentication, application management, and a fully responsive design.",
    problem:
      "Healthcare professionals lose hours hunting through generic job boards where relevant roles are buried among unrelated listings.",
    solution:
      "HealthSpace is a dedicated healthcare job portal with secure sign-in, role-based dashboards, and a full application-tracking workflow so seekers can find and apply for relevant roles in one place.",
    details:
      "I owned the product end to end, from data modeling in MongoDB to a type-safe Next.js frontend deployed on Vercel. It now serves real job seekers in the healthcare sector.",
    coverTech: ["Next.js", "TypeScript", "MongoDB"],
    technologies: ["React", "Next.js", "TypeScript", "TailwindCSS", "Node.js", "MongoDB"],
    liveUrl: "https://healthspacejob-portral-frontend.vercel.app",
    githubUrl: "https://github.com/tshepang-hub/Healthspacejob-portral-frontend",
    featured: true,
    priority: true,
  },
  {
    id: 10,
    title: "Busamed App",
    description:
      "A healthcare application built for Busamed, the South African private hospital group, streamlining how patients and hospital staff interact with hospital services.",
    problem:
      "Hospital groups run on slow, paper-heavy processes: finding the right facility, booking appointments, and accessing patient information all create friction for patients and staff.",
    solution:
      "The Busamed app digitizes those workflows into one mobile-friendly platform, so patients and staff can handle hospital services without the paper trail.",
    details:
      "This was built in a real healthcare environment with strict requirements around patient data. The work cut administrative overhead and shows I can deliver software in a regulated, high-stakes industry.",
    coverTech: ["React", "Next.js", "TypeScript"],
    technologies: ["React", "Next.js", "TypeScript", "TailwindCSS", "Node.js"],
    featured: true,
  },
  {
    id: 11,
    title: "Doc On Tap",
    description:
      "An on-demand healthcare app that connects patients with doctors, allowing them to find available practitioners, book consultations, and manage appointments from their phone.",
    problem:
      "Seeing a doctor usually means phoning around during office hours with zero visibility of who is actually available.",
    solution:
      "Doc On Tap turns that into a short digital flow: patients find an available practitioner and book instantly, while doctors manage schedules and bookings in real time.",
    details:
      "Building it meant solving the hard parts of marketplace apps, including two-sided user flows, availability logic, and booking state management across the full stack.",
    coverTech: ["React", "Node.js", "MongoDB"],
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "TailwindCSS"],
    featured: true,
  },
  {
    id: 2,
    title: "Airbnb Clone (Capstone)",
    description:
      "A full-stack property booking platform with a React frontend and a Node.js/Express REST API, covering listings, search, reservations, and host management.",
    problem:
      "Accommodation platforms have to coordinate listings, availability, pricing, and reservations across two kinds of users at once.",
    solution:
      "This booking platform gives hosts listing tools and guests a complete search-and-reserve flow, backed by a modular API with authentication and protected routes.",
    details:
      "I architected and shipped it end to end: JWT authentication, structured MongoDB models, drag-and-drop image uploads for hosts, and independently deployed frontend and backend. I went beyond the capstone requirements with an architecture diagram and ERD.",
    coverTech: ["React", "Node.js", "MongoDB"],
    technologies: ["React", "Node.js", "Express.js", "MongoDB", "JavaScript"],
    githubUrl: "https://github.com/tshepang-hub/capestone-airbnb-frontend",
    secondaryGithubUrl: {
      label: "Backend Code",
      url: "https://github.com/tshepang-hub/capstone--airbnb-backend",
    },
    featured: true,
  },
  {
    id: 3,
    title: "Blog System",
    description:
      "A lightweight blog platform built with vanilla JavaScript where users can create, edit, delete, and view posts dynamically in the browser.",
    problem:
      "Most publishing tools bury a simple need — write, edit, publish — under a heavy CMS.",
    solution:
      "This blog system keeps publishing to the essentials: create, edit, delete, and view posts in the browser, with no framework setup required.",
    details:
      "I built the full CRUD flow in vanilla JavaScript to show that my fundamentals do not depend on libraries: DOM manipulation, state handling, and data persistence, all written from scratch.",
    coverTech: ["JavaScript", "HTML5", "CSS3"],
    technologies: ["JavaScript", "HTML5", "CSS3", "Local Storage"],
    githubUrl: "https://github.com/tshepang-hub/blogsystem",
    featured: true,
  },
  {
    id: 4,
    title: "Google Keep Clone (React)",
    description:
      "A note-taking app rebuilt in React with component state management, featuring note creation, editing, deletion, and persistence.",
    problem:
      "Ideas get lost when capturing them takes too long, so notes need an instant, distraction-free interface.",
    solution:
      "The Keep clone lets people create, edit, delete, and keep notes immediately, with a React UI that stays out of the way.",
    details:
      "I first built this in vanilla JavaScript, then re-architected it in React to compare the approaches hands-on: component-driven UI, clean state management, and persistence.",
    coverTech: ["React", "JavaScript", "CSS3"],
    technologies: ["React", "JavaScript", "CSS3", "Local Storage"],
    liveUrl: "https://tshepang-keep-clone.netlify.app",
    githubUrl: "https://github.com/tshepang-hub/google-keep-react",
    featured: true,
  },
  {
    id: 5,
    title: "Netflix Landing Page Clone",
    description:
      "A responsive recreation of Netflix's homepage with hero sections, interactive elements, and a mobile-first approach.",
    problem:
      "A streaming site has seconds to convert a visitor into a subscriber, and any layout glitch kills that trust.",
    solution:
      "This landing page recreates Netflix's high-converting homepage across phone, tablet, and desktop, with a mobile-first layout that stays intact.",
    details:
      "I rebuilt the page pixel by pixel against a world-class design system. Recreating professional-grade UI from scratch is how I trained the attention to detail that shows up across the rest of my work.",
    coverTech: ["HTML5", "CSS3", "JavaScript"],
    technologies: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
    liveUrl: "https://tshepang-netflix-clone.netlify.app",
    githubUrl: "https://github.com/tshepang-hub/netflix-landing-page",
    featured: true,
  },
  {
    id: 6,
    title: "Tesla Landing Page",
    description:
      "A sleek landing page inspired by Tesla's design language, showcasing clean aesthetics and smooth scrolling interactions.",
    problem:
      "Premium brands live or die by how premium their pages feel, and clutter destroys that instantly.",
    solution:
      "This landing page recreates Tesla's minimalist, scroll-driven experience with full-screen imagery and restrained motion.",
    details:
      "I used GSAP-powered animations and a demanding design language where restraint and polish matter more than feature count.",
    coverTech: ["HTML5", "CSS3", "JavaScript"],
    technologies: ["HTML5", "CSS3", "JavaScript", "GSAP"],
    liveUrl: "https://tshepang-tesla-landing.netlify.app",
    githubUrl: "https://github.com/tshepang-hub/Tesla-landingpage",
    featured: true,
  },
  {
    id: 7,
    title: "YouTube Clone Interface",
    description:
      "A functional YouTube interface clone featuring video listings, responsive grid layouts, and interactive navigation components.",
    problem:
      "Presenting hundreds of videos without overwhelming the user is a genuinely hard layout problem.",
    solution:
      "The YouTube clone uses a collapsible sidebar, filter chips, and a video grid that reflows from a widescreen monitor down to a phone.",
    details:
      "I engineered the interface with CSS Grid and Flexbox, without a UI framework, to show framework-independent command of modern CSS.",
    coverTech: ["HTML5", "CSS3", "JavaScript"],
    technologies: ["HTML5", "CSS3", "JavaScript", "Flexbox", "Grid"],
    liveUrl: "https://tshepang-youtube-clone.netlify.app",
    githubUrl: "https://github.com/tshepang-hub/youtube-clone",
    featured: false,
  },
  {
    id: 8,
    title: "Twitter Interface Clone",
    description:
      "A modern Twitter-like interface with responsive design, featuring tweet composition, a timeline, and social interaction elements.",
    problem:
      "Social feeds juggle three information streams at once — navigation, timeline, and trends — and must stay usable on every screen size.",
    solution:
      "This interface keeps the familiar three-column layout on desktop and collapses it cleanly for mobile, so composing, reading, and scanning trends still works.",
    details:
      "I built it with Bootstrap's grid system to show I can work productively inside an established component framework and ship consistent, responsive UI quickly.",
    coverTech: ["Bootstrap", "HTML5", "CSS3"],
    technologies: ["HTML5", "CSS3", "JavaScript", "Bootstrap"],
    liveUrl: "https://tshepang-twitter-clone.netlify.app",
    githubUrl: "https://github.com/tshepang-hub/twitter-clone",
    featured: false,
  },
  {
    id: 9,
    title: "Tic Tac Toe Game",
    description:
      "An interactive tic-tac-toe game with a clean UI, win detection, and restart functionality built with vanilla JavaScript.",
    problem:
      "Game logic is where state management skills get exposed: every edge case is immediately visible to the player.",
    solution:
      "The game tracks turns, detects wins and draws, and resets the board cleanly, so every rule is visible and reliable.",
    details:
      "I implemented the logic in vanilla JavaScript with zero libraries. Clean algorithmic thinking and exhaustive edge-case handling in a small codebase is the same discipline I bring to larger ones.",
    coverTech: ["JavaScript", "HTML5", "CSS3"],
    technologies: ["HTML5", "CSS3", "JavaScript", "Game Logic"],
    liveUrl: "https://tshepang-tictactoe.netlify.app",
    githubUrl: "https://github.com/tshepang-hub/tic-tac-toe-clone",
    featured: false,
  },
];

export function getSortedProjects(): Project[] {
  return [...projects].sort((a, b) => {
    if (a.priority && !b.priority) return -1;
    if (!a.priority && b.priority) return 1;
    return Number(b.featured) - Number(a.featured);
  });
}
