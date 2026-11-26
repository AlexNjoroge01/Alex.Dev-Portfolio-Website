
import { Project, Experience, ContactInfo, WritingPost } from './types';

export const HERO_CONTENT = `I build production ready systems with TypeScript, Next.js, Express.js, Python, LangChain, vLLM, and Ollama. I specialize in Software systems, AI agents, chatbots, and intelligent automation workflows that solve real business problems.`;

export const ABOUT_TEXT = `I build resilient, end-to-end systems that scale under real pressure. `;

export const EXPERIENCES: Experience[] = [
  {
    year: "Mar 2026 – August 2026",
    role: "Head of Technology and Engineering",
    company: "GoIP Limited - San Jose, California - Remote",
    description: `I lead system architecture and technical strategy, aligning engineering decisions with business goals while driving agile delivery across teams. I oversee code quality, database migration safety, CI/CD and DevOps infrastructure, and performance optimization to ensure reliable, maintainable systems and faster, higher-quality releases.`,
    technologies: [ "Next.js", "TypeScript", "Tailwind CSS", "Express.js", "Postgres", "REST API"]
  },
  {
    year: "March 2025 - December  31st 2025",
    role: "Lead Frontend Engineer",
    company: "E&M Technology House - Remote Contract",
    description: `Engineered dynamic, responsive web applications for finance and banking clients, delivering 40% faster load times through performance optimizations and modern UI/UX practices. Integrated secure REST APIs, reduced integration bugs by ~35%, and collaborated cross-functionally to ship scalable solutions that improved user satisfaction and transaction completion rates.`,
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "REST API"]
  },
  
  {
    year: "Jan 2024 - Dec 2024",
    role: "Full Stack Engineer",
    company: "Technology Associates Limited",
    description: `Revamped and maintained the company’s official website, implementing SEO best practices that boosted organic traffic by ~50% and improved page speed scores by 30+. Streamlined content updates (blogs, media, copy), cutting deployment time for new content from days to hours.`,
    technologies: ["HTML", "CSS", "React", "Javascript", "SEO"]
  },
    {
    year: "Jun 2023 - Aug 2023",
    role: "Fullstack Engineer (Contract)",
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
  title:"Simple Forms - Beautiful forms, ready in minutes.",
  image: "/simpleforms.png",
  description: " Share forms with customers, clients, friends and family to collect feedback and information. Can be used by businesses, churches, event planners, and hosts.Start blank or from a Kenyan template, share by link or QR code, and export every response to CSV. +254 phones, KES amounts and all 47 counties built in. ",
  technologies: ["TypeScript"," Next.js", "Tailwind CSS", "Drizzle", "PostgreSQL"],
  link: "https://simpleformske.vercel.app/"
},
  
{
  title: "Kenyan Conversation AI Engine",
  image: "/conversationalengine.png",
  
  description: "Built an experimental conversational AI system designed for Kenyan English, Kiswahili and code-switching. Combines self-hosted Qwen3.5-4B for language generation, Sauti V2 for speech synthesis and Whisper for speech-to-text. Engineered a distributed inference architecture with dedicated GPU workloads, FastAPI model-serving endpoints and a TypeScript API orchestration layer.",
  technologies: [
    "TypeScript",
    "Next.js",
    "Express.js",
    "Bun",
    "Python",
    "FastAPI",
    "PyTorch",
    "CUDA",
    "Qwen3.5-4B",
    "Sauti V2",
    "Whisper",
    "PostgreSQL"
  ],
  link: "https://kenyanconversationalaiengine.vercel.app/"
},

{
  title: "Sheria Bot - RAG Legal AI Assistant",
  image: "/Sheriabot.png",
  
  description: "Built an AI-powered legal research assistant that helps Kenyans ask questions in plain language and receive answers grounded in Kenyan legislation. Implements a RAG pipeline using document ingestion, Gemini embeddings and PostgreSQL with pgvector for semantic retrieval, alongside Groq-powered answer generation with structured outputs and legal source citations. Includes authentication, streaming responses and an admin dashboard for managing legal documents.",
  technologies: [
    "TypeScript",
    "Next.js 16",
    "React",
    "Tailwind CSS",
    "PostgreSQL",
    "pgvector",
    "Gemini Embeddings",
    "Groq",
    "RAG",
    "Zod"
  ],
  link: "https://github.com/AlexNjoroge01/Sheria-Bot"
},


  {
  title: "AI Voice-Controlled POS & Inventory System",
  image: "",
  video: "/videos/pos-system-walkthrough.mp4",
  description: "Built a point-of-sale system reimagined around voice, not screens or buttons. Powered by ElevenLabs conversational AI, users simply talk to the system to pull up dashboard analytics, add products to inventory, process sales, and take M-Pesa payments — no manual navigation required. This hands-free approach speeds up service during busy hours, lowers the learning curve for new staff, and reduces input errors from manual entry. By turning routine POS actions into natural conversation, the system makes running a business faster, more accessible, and less dependent on technical know-how.",
  technologies: ["Typescript", "React", "Nextjs", "Tailwind CSS", "Prisma", "Postgres", "ElevenLabs Conversational AI"],
  link: "https://baselinepos.vercel.app/"
},
  {
  title: "Lucy – An AI Powered Marketing Agent for Busy Professionals",
  image: "https://plus.unsplash.com/premium_photo-1725985758331-e1b46919d8cf?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  description: "Built an autonomous AI marketing agent that eliminates the daily grind of content creation for busy founders, marketers, and agencies where hours lost to brainstorming, inconsistent brand messaging across platforms, and the constant pressure to stay active on social media were draining productivity and stalling growth. Lucy automates the entire content workflow: daily AI-generated posts tailored to each brand's unique voice, a multi-platform content calendar covering Twitter, LinkedIn, and Instagram, data-driven weekly analytics to optimize strategy, and a structured approval pipeline that keeps teams in control without slowing them down. By replacing manual content creation with intelligent automation, Lucy saves users 10+ hours every week, maintains consistent brand messaging across all channels, and delivers measurable results. Active users report up to 30% growth in social media engagement giving marketing teams and solo founders the capacity to focus on strategy and growth instead of daily execution.",
  technologies: ["TypeScript", "AI SDK", "Groq", "Ollama", "Next.js", "Tailwind CSS", "Prisma", "PostgreSQL"],
  link: "https://lucyaimarketing.vercel.app/"
},
  {
  title: "PesaVision – AI-Powered M-Pesa Business Analytics",
  image: "https://plus.unsplash.com/premium_photo-1672997189763-7002561b5e29?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  description: "Built an AI-powered financial analytics platform that solves the problem of Kenyan SMEs flying blind on their own finances. Most are stuck with raw M-Pesa PDFs and no clear picture of income, expenses, or customer patterns. Business owners were spending hours manually reviewing statements or paying accountants for basic insights. PesaVision eliminates that friction entirely: upload an M-Pesa statement and get an instant business intelligence dashboard with cash flow trends, top customers by revenue, AI-generated recommendations, a business health score, and KRA-ready exports for tax filing. By turning unstructured transaction data into actionable insights, the platform empowers Kenyan entrepreneurs to make confident financial decisions, reduce tax compliance overhead, and identify growth opportunities all without needing an accountant.",
  technologies: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Prisma", "PostgreSQL", "AI/LLM"],
  link: "https://pesavision.vercel.app/"
},
  {
  title: "ShiftSync – Multi-Location Restaurant Staff Scheduling",
  image: "https://plus.unsplash.com/premium_photo-1705310031361-01787e099f9d?q=80&w=870&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D",
  description: "Built a smart staff scheduling platform that solves the chaos of managing shifts across multiple restaurant locations where spreadsheets, missed double-bookings, surprise overtime costs, and swap requests lost in text threads were draining manager time and blowing labor budgets. ShiftSync centralizes the entire scheduling operation into one unified dashboard: automatic conflict detection catches double-bookings before they go live, real-time overtime tracking prevents budget overruns, certification expiry reminders eliminate compliance gaps, and a structured swap approval workflow replaces back-and-forth messaging. By replacing fragmented manual processes with intelligent automation, the platform gives restaurant managers full operational visibility, reduces scheduling errors to near zero, and frees up hours every week that were previously spent firefighting directly improving staff reliability, labor cost control, and day-to-day operational efficiency across all locations.",
  technologies: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Prisma", "PostgreSQL"],
  link: "https://shift-sync-lime.vercel.app/"
},

  {
  title: "Subscription Monitoring & Financial Visibility App",
  image: "https://images.unsplash.com/photo-1762330469789-cab18158504f?auto=format&fit=crop&q=80&w=1600",
  description: "Built a subscription monitoring app that solves the problem of forgotten renewals, surprise charges, and fragmented financial visibility. The app helps busy professionals track all their subscriptions in one place showing costs, renewal dates, and category-level spending. It eliminates mental overhead, prevents unexpected service interruptions, and exposes silent money leaks. By centralizing recurring expenses, users gain clarity, spot waste, and make confident decisions about what to keep, cut, or consolidate.",
  technologies: ["Typescript", "React", "Nextjs", "Tailwind CSS", "Prisma", "Postgres"],
  link: "https://mysubscriptionmonitor.vercel.app/"
}
,
  
 { title: "AssetTrack – QR-Powered Asset Tracking & Recovery", image: "https://images.unsplash.com/photo-1625217527288-93919c99650a?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=3000", description: "Built a QR-powered asset tracking and recovery platform that helps organizations prevent equipment loss, locate misplaced assets, and identify the people using them when assets go missing. Each physical asset is assigned a unique QR code that can be scanned from a mobile device, automatically capturing GPS coordinates, scan time, user identity, and device information. A centralized dashboard provides a live map of asset locations alongside asset registers, scan histories, status tracking, QR generation, filtering, and detailed audit trails. The system turns fragmented asset management into a location-aware accountability platform, making it faster to determine where an asset was last seen, who was using it, and when it was recorded, while supporting 30-second dashboard updates and significantly reducing the manual effort required to track and recover company equipment.", technologies: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Prisma", "PostgreSQL"], link: "https://atlaslabsassettracker.vercel.app/" },

   {
    title: "My Developer Jobs",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1600",
    description: "Developed a fully functional developers-only job board using React, Vercel Serverless Functions, and Upstash Redis, with full CRUD operations for job listings, eliminating reliance on third-party platforms. This platform streamlines hiring by connecting employers directly with qualified talent, saving time and reducing noise from generic boards, while its scalable, low-maintenance architecture and fast, seamless interactions improve recruiter efficiency by ~40%, demonstrating end-to-end modern full-stack capabilities..",
    technologies: ["React", "Tailwind CSS", "Vercel Serverless Functions", "Upstash Redis"],
    link: "https://react-jobs-board-beta.vercel.app/"
  },
  {
title: "Deepspace Atlas – Immersive Digital Space Museum",
image: "https://images.unsplash.com/photo-1462332420958-a05d1e002413?auto=format&fit=crop&fm=jpg&ixlib=rb-4.1.0&q=80&w=3000",
description: "Built a cinematic digital space museum designed to make exploring the universe feel like an experience rather than browsing a website. Deepspace Atlas organizes the cosmos into immersive museum wings covering planets, stars, black holes, galaxies, nebulae, space exploration, moons, and exoplanets, with each exhibit presented through full-screen imagery, rich scientific content, interactive statistics, galleries, and related discoveries. The experience combines scroll-driven storytelling, parallax imagery, animated transitions, interactive starfields, floating facts, exhibit tracking, responsive galleries, themed badges, skeleton loading states, graceful error handling, and cinematic micro-interactions to create a polished, museum-like journey through space.",
technologies: ["TypeScript", "React", "Next.js", "Tailwind CSS", "Prisma", "PostgreSQL"],
link: "https://deepspace-atlas.vercel.app/"
},
 {
    title: "Ecommerce Plaform for SMEs",
    image: "https://plus.unsplash.com/premium_photo-1682146923556-45bd37c96264?auto=format&fit=crop&q=80&w=1600",
    description: "Built a full-stack business management suite (e-commerce storefront, CMS, inventory, fleet tracking, and POS) that reduced operational overhead by ~50% for small-to-medium retailers. Enabled real-time stock updates, streamlined order fulfillment, and cut manual reconciliation time from hours to minutes.",
    technologies: ["Typescript", "React", "Nextjs", "Tailwind CSS, tRPC, Prisma, Postgres"],
    link: "https://dukafiy.com"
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
