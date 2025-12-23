
import { Project, Experience, ContactInfo, WritingPost } from './types';

export const HERO_CONTENT = `I craft production ready systems with Next.js and React — blending functional code with problom solving..`;

export const ABOUT_TEXT = `I am a software developer creating efficient and user-friendly digital solutions. With hands-on experience in web design, software development, and IT support, I have worked with technologies such as JavaScript, React, Next.js, WordPress, Elixir, and PostgreSQL. I thrive in collaborative environments and enjoy solving complex problems to deliver high-quality solutions.`;

export const EXPERIENCES: Experience[] = [
  {
    year: "Feb 2025 - December  31st 2025",
    role: "Frontend Engineer",
    company: "E&M Technology House - Tatu City",
    description: `Designs and develops dynamic, responsive web applications in finance and banking. Implements modern UI/UX best practices, optimizes application performance, and integrates APIs for seamless functionality. Collaborates with backend engineers and stakeholders to deliver scalable, secure, and efficient solutions.`,
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Redux", "REST API"]
  },
  
  {
    year: "Jan 2024 - Dec 2024",
    role: "Frontend Engineer",
    company: "Technology Associates Limited",
    description: `Designed and maintained the official website for the company. Made regular updates, including adding blogs, images, and content. Managed domains and hosting plans.`,
    technologies: ["HTML", "CSS", "React", "Javascript", "SEO"]
  },
    {
    year: "Jun 2023 - Aug 2023",
    role: "Frontend and Apprentice Backend Developer (Contract)",
    company: "Pyraus Group (Remote)",
    description: `Contributed to the development of the company’s software using Elixir and the Phoenix framework. Designed, created, and managed relational databases for various application features.`,
    technologies: ["Elixir", "Phoenix", "PostgreSQL", "Git", "Agile Development"]
  },
  {
    year: "July 2022 - Nov 2022",
    role: "Frontend Developer",
    company: "Client Contract",
    description: `Lead a two man team to design and develop a modern responsive dashboard web app using React, Next.js, Tailwind CSS, and Shadcn for a client in the logistics industry. Developed a central system to manage resources, salaries, trucks, rent, and truck maintenance.`,
    technologies: ["React", "Next.js", "Tailwind CSS", "shadcn", "JavaScript"]
  },

  {
    year: "Jul 2021 - Feb 2022",
    role: "IT Assistant / License Officer (Intern)",
    company: "Nakuru County Government",
    description: `Processed license applications and ensured network uptime for office operations. Performed routine maintenance on office computers and provided technical support.`,
    technologies: ["Technical Support", "Network Maintenance", "Server Management"]
  }
];

export const PROJECTS: Project[] = [
   {
    title: "Comprehensive Business Management Platform",
    image: "https://plus.unsplash.com/premium_photo-1682146923556-45bd37c96264?auto=format&fit=crop&q=80&w=1600",
    description: "Business Management platform compromising of a front facing e-commerce shop, back office content management system, inventory management, fleet management, and Point of sale.",
    technologies: ["Typescript", "React", "Nextjs", "Tailwind CSS, tRPC, Prisma, Postgres"],
    link: "https://dukafiy.com"
  },
  {
    title: "E&M Tech Hub Landing Page",
    image: "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=1600",
    description: "Tailored landing page for E&M Tech Hub featuring their comprehensive services, innovative products, and core mission.",
    technologies: ["HTML", "React", "Nextjs", "Tailwind CSS"],
    link: "https://em-tech-house.vercel.app/"
  },
  {
    title: "Fintech-Pro",
    image: "https://images.unsplash.com/photo-1563986768609-322da13575f3?auto=format&fit=crop&q=80&w=1600",
    description: "FintechPro is a modern, user-friendly financial technology application designed to streamline management of customers, accounts, and transactions. Built with React Context API for robust state management.",
    technologies: ["React", "TailwindCSS"],
    link: "https://fintech-pro.vercel.app/"
  },
   {
    title: "React Jobs Board",
    image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?auto=format&fit=crop&q=80&w=1600",
    description: "Fully functional job application board with features like jobs listing, adding, editing, and deleting jobs. Backend integration using JSON Server.",
    technologies: ["HTML", "React", "Tailwind CSS", "JSON Server"],
    link: "https://github.com/TwinCity-1/React-Jobs-Board"
  },
  
  {
  title: "Miro - Real-Time Messaging App",
  image: "https://images.unsplash.com/photo-1516235328748-f58ef03d0aad?auto=format&fit=crop&q=80&w=1600",
  description: "Miro is a sleek real-time messaging app built with Flutter and Firebase, designed for seamless communication across devices. It allows users to post, view, and share messages instantly with cloud synchronization powered by Firebase Storage and Firebase Auth. Built with scalability and responsiveness in mind, Miro delivers a smooth chat experience with secure user authentication, media uploads, and real-time updates.",
  technologies: ["Flutter", "Firebase", "Firebase Auth", "Firebase Storage"],
  link: "https://github.com/TwinCity-1/MIRO-Social-App"
},
  {
    title: "Internet Banking System",
    image: "https://images.unsplash.com/photo-1563013544-824ae1b704d3?auto=format&fit=crop&q=80&w=1600",
    description: "This is an enterprise-grade Internet Banking solution for a Nairobi based corporate bank, focused on delivering a secure, reliable, and user-friendly digital banking experience. The platform supports core banking functionality such as authentication, account access, transaction visibility, and administrative operations, built on a modern full-stack architecture with strong emphasis on server-side security, access control, and data integrity.",
    technologies: ["Next.js", "Shadcn", "React", "Tailwind", "Node.js"],
    link: "https://github.com/TwinCity-1/Internet-Banking-Frontend/"
  },
  {
    title: "Torque Labs Admin Dashboard",
    image: "https://images.unsplash.com/photo-1492144534655-ae79c964c9d7?auto=format&fit=crop&q=80&w=1600",
    description: "A dashboard built to track the performance of a luxury car spare parts shop. Leveraging high-end Shadcn UI library and reusable component blocks for a sleek, modern UI.",
    technologies: ["Nextjs", "Shadcn", "React", "Tailwind"],
    link: "https://torque-labs-admin-dashboard.vercel.app/"
  },
  {
    title: "Financial Admin Dashboard",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=1600",
    description: "A financial SaaS product dashboard where admins can visualize transactions, cash balances, and user analytics with Recharts for clear data visualization.",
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
