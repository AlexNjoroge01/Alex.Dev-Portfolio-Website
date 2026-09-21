
export interface Project {
  title: string;
  image: string;
  video?: string;
  description: string;
  technologies: string[];
  link: string;
}

export interface Experience {
  year: string;
  role: string;
  company: string;
  description: string;
  technologies: string[];
}

export interface ContactInfo {
  address: string;
  phoneNo: string;
  email: string;
}

// Added WritingPost interface to support the Writing component
export interface WritingPost {
  id: number;
  date: string;
  title: string;
  category: string;
}