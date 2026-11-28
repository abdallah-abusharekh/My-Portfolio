export type Experience = {
  id: string;
  title: string;
  company: string;
  location: string;
  dateRange: string;
  bullets: string[];
};

export const experiences: Experience[] = [
  {
    id: "taqat-software-engineering-intern",
    title: "Software Engineering Intern",
    company: "Taqat – CodeMap Training Program",
    location: "Onsite",
    dateRange: "Sep 2026 – Nov 2026",
    bullets: [
      "Led a 7-member cross-functional team (AI, backend, frontend); authored the technical SRS, managed Agile sprints, and conducted code reviews.",
      "Owned frontend engineering in Next.js, delivering accessible interfaces integrated with Nest.js APIs and Python/FastAPI AI guidance services.",
    ],
  },
  {
    id: "masar-frontend-developer",
    title: "Frontend Developer",
    company: "Masar - Startup MVP Bootcamp",
    location: "Remote",
    dateRange: "Aug 2026 – Sep 2026",
    bullets: [
      "Built and shipped a production-ready MVP in 8 weeks with a four-person cross-functional team. Worked in weekly delivery cycles with team reviews, aligning design and engineering and cutting scope to ship the core flow first.",
      "Owned the front-end of Meethaq, designing a scalable, feature-based architecture with clean separation of concerns and efficient data handling, and building against API contracts agreed with the backend team.",
    ],
  },
  {
    id: "areisto-full-stack-intern",
    title: "Full-Stack Intern",
    company: "Areisto Software",
    location: "Hybrid",
    dateRange: "Dec 2025 – Feb 2026",
    bullets: [
      "Contributed to an internal management system in Next.js, using both SSR and CSR strategies to optimize data fetching and page performance across 10+ application modules.",
      "Kept UI components, data-fetching logic, and business rules strictly separated, keeping the codebase maintainable and scalable.",
    ],
  },
  {
    id: "gaza-sky-geeks-react-developer",
    title: "React Developer",
    company: "Gaza Sky Geeks - Advanced React Bootcamp",
    location: "",
    dateRange: "Jan 2026 – Feb 2026",
    bullets: [
      "Led a team of 4 in an advanced React deep-dive covering feature-based architecture, TanStack Query, and performance techniques like lazy loading and code splitting, in a shared branch-and-PR workflow.",
    ],
  },
  {
    id: "gaza-sky-geeks-frontend-engineer",
    title: "Frontend Engineer",
    company: "Gaza Sky Geeks - Code2Career",
    location: "Remote",
    dateRange: "Jun 2025 – Mar 2026",
    bullets: [
      "Shipped responsive, pixel-perfect dashboard pages from Figma, applying composition patterns and server-state management, with weekly code reviews and mentorship from senior developers.",
      "Participated in weekly code reviews and technical mentorship with senior developers, strengthening component architecture and maintaining clean code quality through a shared, review-driven Git workflow.",
    ],
  },
];
