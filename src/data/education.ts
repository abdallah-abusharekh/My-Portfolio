export type EducationItem = {
  id: string;
  category: "degree" | "training" | "bootcamp" | "awards" | "ai" | "language";
  title: string;
  issuer?: string;
  location?: string;
  date?: string;
  image?: string;
  imageAlt?: string;
  credentialUrl?: string;
  pdfUrl?: string;
  credentialType?: "verify" | "file";
  grade?: string;
};

export const education: EducationItem[] = [
  {
    id: "degree", category: "degree", title: "Computer Engineering",
    issuer: "Islamic University of Gaza · Faculty of Engineering", location: "Gaza",
    image: "/certificates/computer-engineering-degree.webp",
    imageAlt: "Bachelor degree certificate in Computer Engineering, Islamic University of Gaza",
    pdfUrl: "/certificates/pdf/computer-engineering-degree.pdf", credentialType: "file",
  },
  {
    id: "codemap",
    category: "training",
    title: "CodeMap Training Program",
    issuer: "Taqat",
    date: "Nov 2026",
    image: "/certificates/taqat-codemap.webp",
    imageAlt:
      "Certificate of completion, Taqat CodeMap Training Program, Nov 2026",
    pdfUrl: "/certificates/pdf/taqat-codemap.pdf",
    credentialType: "file",
  },
  {
    id: "startup-mvp",
    category: "bootcamp",
    title: "Startup MVP Bootcamp",
    issuer: "Masar",
    date: "Oct 2026",
    image: "/certificates/masar-startup-mvp.webp",
    imageAlt: "Certificate of completion, Masar Startup MVP Bootcamp, Oct 2026",
    pdfUrl: "/certificates/pdf/masar-startup-mvp.pdf",
    credentialType: "file",
  },
  {
    id: "code2career",
    category: "training",
    title: "Code2Career",
    issuer: "Gaza Sky Geeks",
    date: "Mar 2026",
    image: "/certificates/gaza-sky-geeks-code2career.webp",
    imageAlt: "Certificate of completion, Gaza Sky Geeks Code2Career, Mar 2026",
    pdfUrl: "/certificates/pdf/gaza-sky-geeks-code2career.pdf",
    credentialType: "file",
  },
  {
    id: "khireej-qader",
    category: "training",
    title: "Khireej Qader Program",
    issuer: "Areisto Software",
    date: "Feb 2026",
    image: "/certificates/areisto-khireej-qader.webp",
    imageAlt:
      "Certificate of completion, Areisto Software Khireej Qader Program, Feb 2026",
    pdfUrl: "/certificates/pdf/areisto-khireej-qader.pdf",
    credentialType: "file",
  },
  {
    id: "advanced-react",
    category: "bootcamp",
    title: "Advanced React Bootcamp",
    issuer: "Gaza Sky Geeks",
    date: "Jan 2026",
    image: "/certificates/gaza-sky-geeks-advanced-react.webp",
    imageAlt:
      "Certificate of completion, Gaza Sky Geeks Advanced React Bootcamp, Jan 2026",
    pdfUrl: "/certificates/pdf/gaza-sky-geeks-advanced-react.pdf",
    credentialType: "file",
  },
  {
    id: "aspire-leaders-program",
    category: "awards",
    title: "2026 Aspire Leaders Program",
    issuer: "Aspire Institute",
    date: "Dec 2026",
    image: "/certificates/aspire-leaders-program.webp",
    imageAlt:
      "Aspire Institute certificate for Abdallah Abusharekh completing the 2026 Aspire Leaders Program",
    credentialUrl:
      "https://engage.aspireleaders.org/share/certificate/did:rcw:62f2799a-3197-4fe7-8139-7b60f7d5855a",
    credentialType: "verify",
  },
  {
    id: "claude-code-action",
    category: "ai",
    title: "Claude Code in Action",
    issuer: "Anthropic",
    date: "Aug 2026",
    image: "/certificates/anthropic-claude-code-in-action.webp",
    imageAlt:
      "Certificate of completion, Anthropic Claude Code in Action, Aug 2026",
    credentialUrl: "https://verify.skilljar.com/c/vtbzwdsmhh7c",
    credentialType: "verify",
  },
  {
    id: "claude-code-101",
    category: "ai",
    title: "Claude Code 101",
    issuer: "Anthropic",
    date: "Jul 2026",
    image: "/certificates/anthropic-claude-code-101.webp",
    imageAlt: "Certificate of completion, Anthropic Claude Code 101, Jul 2026",
    credentialUrl: "https://verify.skilljar.com/c/eufamtw4ioc4",
    credentialType: "verify",
  },
  {
    id: "ai-fluency",
    category: "ai",
    title: "AI Fluency: Foundations",
    issuer: "Anthropic",
    date: "Jul 2026",
    image: "/certificates/anthropic-ai-fluency-foundations.webp",
    imageAlt:
      "Certificate of completion, Anthropic AI Fluency: Foundations, Jul 2026",
    credentialUrl: "https://verify.skilljar.com/c/nr8k36cthd7d",
    credentialType: "verify",
  },
  {
    id: "efset-c1",
    category: "language",
    title: "C1 Advanced",
    issuer: "EF SET",
    image: "/certificates/efset-c1-advanced.webp",
    imageAlt: "EF SET English certificate showing C1 Advanced",
    credentialUrl: "https://cert.efset.org/en/XrEeB8",
    credentialType: "verify",
  },
];
