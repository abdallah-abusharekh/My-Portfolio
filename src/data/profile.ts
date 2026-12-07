type Service = {
  number: string;
  title: string;
  description: string;
  bullets: string[];
};

export const profile = {
  name: "Abdallah Abusharekh",
  initials: "AA",
  role: "Software Engineer",
  location: "Palestine, PS",
  year: 2027,
  createdSince: 2023,
  email: "abdallahabusharekh66@gmail.com",
  availability: "Available for new opportunities",
  availabilityQuarter: "Q3 2026",
  headline: "I build interfaces that transform complexity into clarity",
  bio: [
    "I'm a front-end focused engineer who's just as comfortable owning the full stack when a project needs it. I build fast, accessible web apps with React, Next.js, and TypeScript.",
    "Over the past year I've led a 7-person team through an SRS-to-delivery sprint cycle, shipped a startup MVP in 8 weeks, and built multi-tenant and role-based platforms. I judge my work by how little explanation an interface needs, even when the product behind it is complicated.",
  ],
  services: [
    {
      number: "01",
      title: "Frontend Development",
      description:
        "Production-ready interfaces in React, Next.js, and TypeScript, built to stay fast and maintainable as the product grows.",
      bullets: [
        "Feature-based architecture and reusable components a team can extend",
        "Hands-on with SSR/CSR trade-offs and server state management",
      ],
    },
    {
      number: "02",
      title: "Design-to-Code",
      description:
        "Accurate Figma implementations with responsive behavior and accessibility built in, true to the design on every screen.",
      bullets: [
        "Pixel-accurate spacing, type, and layout that holds up from phone to widescreen",
        "Empty, loading, and error states designed in from the start, not patched in later",
      ],
    },
    {
      number: "03",
      title: "Product-minded engineering",
      description:
        "Interfaces designed around the person using them, especially in role-based, workflow-heavy products.",
      bullets: [
        "Role-based experiences where each user type sees exactly what they need",
        "Integrates with REST APIs and builds full-stack features when a project needs it",
      ],
    },
  ] satisfies Service[],
};
