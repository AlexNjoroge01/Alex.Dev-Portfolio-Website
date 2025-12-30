
import { Project, Experience, ContactInfo, WritingPost } from './types';

export const HERO_CONTENT = `I build production ready systems with Typescript, Next.js and React — creating solutions that make an impact.`;

export const ABOUT_TEXT = `I thrive in collaborative environments and enjoy solving complex problems to deliver high-quality solutions.`;

export const EXPERIENCES: Experience[] = [
  {
    year: "Feb 2025 - December  31st 2025",
    role: "Frontend Engineer",
    company: "E&M Technology House - Tatu City",
    description: `Engineered dynamic, responsive web applications for finance and banking clients, delivering 40% faster load times through performance optimizations and modern UI/UX practices. Integrated secure REST APIs, reduced integration bugs by ~35%, and collaborated cross-functionally to ship scalable solutions that improved user satisfaction and transaction completion rates.`,
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "REST API"]
  },
  
  {
    year: "Jan 2024 - Dec 2024",
    role: "Frontend Engineer",
    company: "Technology Associates Limited",
    description: `Revamped and maintained the company’s official website, implementing SEO best practices that boosted organic traffic by ~50% and improved page speed scores by 30+. Streamlined content updates (blogs, media, copy), cutting deployment time for new content from days to hours.`,
    technologies: ["HTML", "CSS", "React", "Javascript", "SEO"]
  },
    {
    year: "Jun 2023 - Aug 2023",
    role: "Frontend and Apprentice Backend Developer (Contract)",
    company: "Pyraus Group (Remote)",
    description: `Built scalable features in Elixir/Phoenix, designed and optimized relational PostgreSQL databases that reduced query response times by ~45%. Eliminated data inconsistency pain points across application modules, enabling faster feature delivery in an Agile environment.`,
    technologies: ["Elixir", "Phoenix", "PostgreSQL", "Git", "Agile Development"]
  },
  {
    year: "July 2022 - Nov 2022",
    role: "Frontend Developer",
    company: "Client Contract",
    description: `Led a two-person team to deliver a modern, responsive logistics dashboard in React/Next.js, centralizing resource, salary, fleet, and maintenance tracking. Reduced manual data entry errors by ~60%, saved managers hours of weekly reporting time, and provided real-time visibility that improved operational decision-making.`,
    technologies: ["React", "Next.js", "Tailwind CSS", "shadcn", "JavaScript"]
  },

  {
    year: "Jul 2021 - Feb 2022",
    role: "IT Assistant / License Officer (Intern)",
    company: "Nakuru County Government",
    description: `Streamlined license application processing, cutting average approval time by 40% through workflow improvements. Maintained 99% network uptime, performed preventive maintenance on office systems, and resolved technical issues quickly, minimizing downtime and boosting departmental productivity.`,
    technologies: ["Technical Support", "Network Maintenance", "Server Management"]
  }
];

export const PROJECTS: Project[] = [
   {
    title: "Comprehensive Business Management Platform",
    image: "https://plus.unsplash.com/premium_photo-1682146923556-45bd37c96264?auto=format&fit=crop&q=80&w=1600",
    description: "Built a full-stack business management suite (e-commerce storefront, CMS, inventory, fleet tracking, and POS) that reduced operational overhead by ~50% for small-to-medium retailers. Enabled real-time stock updates, streamlined order fulfillment, and cut manual reconciliation time from hours to minutes.",
    technologies: ["Typescript", "React", "Nextjs", "Tailwind CSS, tRPC, Prisma, Postgres"],
    link: "https://dukafiy.com"
  },
   {
    title: "My Developer Jobs",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1600",
    description: "Developed a fully functional developers-only job board using React, Vercel Serverless Functions, and Upstash Redis, with full CRUD operations for job listings, eliminating reliance on third-party platforms. This platform streamlines hiring by connecting employers directly with qualified talent, saving time and reducing noise from generic boards, while its scalable, low-maintenance architecture and fast, seamless interactions improve recruiter efficiency by ~40%, demonstrating end-to-end modern full-stack capabilities..",
    technologies: ["React", "Tailwind CSS", "Vercel Serverless Functions", "Upstash Redis"],
    link: "https://react-jobs-board-beta.vercel.app/"
  },
  {
  title: "KPLC Token Checker",
  image: "https://images.unsplash.com/photo-1597502310092-31cdaa35b46d?auto=format&fit=crop&q=80&w=1600",
  description: "Built a real-world utility web application with Next.js (App Router) that helps Kenyan households and small businesses understand their KPLC prepaid electricity spending. The app allows users to instantly retrieve and visualize token purchase history, clearly showing amounts paid, units received, and transaction details that are often difficult to track or interpret from standard receipts. To handle the unreliable nature of external infrastructure APIs, I implemented retry logic with exponential backoff, enabling the app to automatically recover from transient server failures and fail gracefully when necessary. By turning raw electricity transaction data into clear, exportable insights (PDF reports), this project improves transparency, record-keeping, and trust in everyday infrastructure systems while demonstrating production-grade frontend resilience without relying on a backend or database.",
  technologies: [
    "Next.js (App Router)",
    "React",
    "TypeScript",
    "Tailwind CSS",
  
  ],
  link: "https://kplc-token-checker.vercel.app/"
},

  {
    title: "Internet Banking System",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=1600",
    description: "Was part of a team that engineered a secure enterprise-grade internet banking frontend for a corporate bank, prioritizing data integrity and access control. Reduced authentication failures by 55%, delivered intuitive transaction visibility, and enabled admins to manage operations efficiently, solving critical security and usability pain points in digital banking.",
    technologies: ["Next.js", "Shadcn", "React", "Tailwind", "Node.js"],
    link: "https://github.com/TwinCity-1/Internet-Banking-Frontend/"
  },
  
    {
  title: "Miro - Real-Time Messaging App",
  image: "https://images.unsplash.com/photo-1516235328748-f58ef03d0aad?auto=format&fit=crop&q=80&w=1600",
  description: "Created a cross-platform real-time messaging app with Flutter and Firebase, achieving instant message delivery. Cut synchronization delays to near-zero, implemented secure authentication, and provided a scalable chat experience that handles thousands of concurrent updates reliably.",
  technologies: ["Flutter", "Firebase", "Firebase Auth", "Firebase Storage"],
  link: "https://github.com/TwinCity-1/MIRO-Social-App"
},

  
  {
    title: "Torque Labs Admin Dashboard",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1600",
    description: "Designed and built a high-performance admin dashboard for a luxury auto parts retailer using Shadcn components, delivering 45% faster load times and real-time sales/ inventory insights. Empowered managers to make data-driven decisions quickly, reducing stock-out incidents significantly.",
    technologies: ["Nextjs", "Shadcn", "React", "Tailwind"],
    link: "https://torque-labs-admin-dashboard.vercel.app/"
  },
  {
    title: "Fintech-Pro",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1600",
    description: "Developed a responsive fintech application that streamlined customer, account, and transaction management. Leveraged React Context for efficient state handling, reduced data fetch latency by ~40%, and provided admins with clear oversight—solving fragmentation issues common in financial operations.",
    technologies: ["React", "TailwindCSS"],
    link: "https://fintech-pro.vercel.app/"
  },
 
  {
    title: "Financial Admin Dashboard",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600",
    description: "Built a SaaS financial dashboard with interactive Recharts visualizations, enabling admins to monitor transactions, balances, and user analytics in real time. Reduced reporting time by ~70% and empowered data-driven decisions that improved financial oversight and risk management.",
    technologies: ["Nextjs", "React", "TailwindCSS", "Recharts"],
    link: "https://financial-admin-dashboard-hmjp.vercel.app/"
  },
 
];

export const CONTACT: ContactInfo = {
  address: "Nairobi, Kenya",
  phoneNo: "+254 716836186",
  email: "alexnjoroge102@gmail.com",
};

export const WRITING_POSTS: WritingPost[] = [
  { id: 1, date: "2024", title: "The Intersection of Aesthetics and Performance", category: "Design" },
  { id: 2, date: "2023", title: "Scaling React Applications: Beyond Basics", category: "Architecture" },
  { id: 3, date: "2023", title: "Why Elixir is the Secret Weapon", category: "Backend" }
];
