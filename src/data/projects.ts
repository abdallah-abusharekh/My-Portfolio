export type Project = {
  id: string;
  title: string;
  subtitle: string;
  year: number;
  image: string;
  imageWidth: number;
  imageHeight: number;
  bullets: string[];
  tags: string[];
  links: { demo?: string; github?: string };
};

export const projects: Project[] = [
  {
    id: "meethaq",
    title: "Meethaq",
    subtitle: "Milestone contracts and delivery platform for freelancers",
    year: 2026,
    image: "/projects/meethaq.webp",
    imageWidth: 1500,
    imageHeight: 712,
    bullets: [
      "Built the Next.js frontend for a freelancer-client platform where a milestone's payment only becomes due after the client accepts the work, covering contracts, deliveries, disputes, change requests, and per-project chat.",
      "Proxied all API calls through server-side route handlers with HTTP-only cookie auth, added real-time notifications with SignalR, and shipped full English/Arabic support with RTL via next-intl, backed by CI (lint, type-check, build).",
    ],
    tags: ["Next.js", "React", "TypeScript", "TanStack Query", "Tailwind CSS", "React Hook Form", "Zod", "next-intl", "SignalR", "Recharts"],
    links: {},
  },
  {
    id: "academix",
    title: "Academix",
    subtitle: "Multi-Tenant School Management Platform",
    year: 2026,
    image: "/projects/academix.webp",
    imageWidth: 1500,
    imageHeight: 712,
    bullets: [
      "Architected an 18-module multi-tenant SaaS platform using Next.js Server Actions to eliminate separate API layers, streamline mutations, and enhance server rendering security.",
      "Secured Admin, Teacher, and Student workflows using Clerk authentication, protected routes, and Zod schema validation via React Hook Form.",
    ],
    tags: ["Next.js", "React", "TypeScript", "Prisma", "PostgreSQL", "Clerk Auth"],
    links: {
      demo: "https://academix-edu.vercel.app",
      github: "https://github.com/academix-platform/academix",
    },
  },
  {
    id: "cure-way",
    title: "Cure-Way",
    subtitle: "Multi-Vendor Pharmacy Delivery Platform",
    year: 2026,
    image: "/projects/cure-way.webp",
    imageWidth: 1280,
    imageHeight: 607,
    bullets: [
      "Developed the Pharmacy vendor dashboard across 10+ responsive routes from Figma designs, consuming 20+ REST API endpoints via TanStack Query and Axios with cross-browser testing.",
      "Built an accessible, reusable data-table system with server-state sorting and pagination under senior code reviews, cutting repetitive code by 45% across 10+ data-heavy administrative views.",
    ],
    tags: ["Next.js", "React", "TypeScript", "TanStack Query", "Axios", "Tailwind CSS"],
    links: {
      demo: "https://cure-way.vercel.app",
      github: "https://github.com/cure-way/cureway-platform",
    },
  },
  {
    id: "client-portal",
    title: "Client Portal",
    subtitle: "Role-based SaaS project management dashboard",
    year: 2025,
    image: "/projects/client-portal.webp",
    imageWidth: 1500,
    imageHeight: 710,
    bullets: [
      "Built a frontend-only SaaS dashboard with separate Freelancer, Client, and Admin experiences covering projects, drag-and-drop task tracking, file management, per-project chat, and analytics widgets.",
      "Implemented a full meetings calendar (month, week, day, list), skeleton loading states, and a fully responsive layout on a feature-based structure with shared reusable components.",
    ],
    tags: ["Next.js", "React", "TypeScript", "Tailwind CSS", "TanStack Query", "Framer Motion", "FullCalendar", "dnd kit", "Recharts"],
    links: {
      demo: "https://client-portal-hub.vercel.app",
      github: "https://github.com/abdallah-abusharekh/client-portal",
    },
  },
  {
    id: "pizzana",
    title: "Pizzana",
    subtitle: "Responsive restaurant landing page",
    year: 2026,
    image: "/projects/pizzana.webp",
    imageWidth: 1500,
    imageHeight: 716,
    bullets: [
      "Built a responsive restaurant site with an interactive hero, menu highlights, and locations and hours, using Framer Motion for page animations across desktop, tablet, and mobile.",
      "Structured the app by feature with Redux Toolkit for state and React Router for navigation, with ESLint and Prettier enforcing code quality.",
    ],
    tags: ["React", "Vite", "Redux Toolkit", "React Router", "Framer Motion", "Tailwind CSS"],
    links: {
      demo: "https://pizzana-app.vercel.app/",
      github: "https://github.com/abdallah-abusharekh/Pizzana",
    },
  },
];
