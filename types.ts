export interface Project {
  id: string;
  title: string;
  category: string;
  description: string;
  imageUrl: string;
  readTime: string;
  date: string;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface Certificate {
  id: string;
  title: string;
  issuer: string;
  date: string;
  credentialUrl: string;
  imageUrl?: string;
}

export interface PortfolioData {
  name: string;
  role: string;
  tagline: string;
  about: string;
  profileImage: string;
  projects: Project[];
  certificates: Certificate[];
  socials: SocialLink[];
}

export interface AIState {
  isLoading: boolean;
  error: string | null;
  data: PortfolioData | null;
}