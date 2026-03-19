export interface SiteSettings {
  title: string;
  description?: string;
  heroTitle?: string;
  heroSubtitle?: string;
  heroCta?: string;
  contactHeading?: string;
  contactSubtext?: string;
}

export interface SkillGroup {
  category: string;
  items: string[];
}

export interface Social {
  email?: string;
  github?: string;
  linkedin?: string;
  twitter?: string;
}

export interface About {
  name: string;
  headline: string;
  bio?: unknown[];
  avatar?: SanityImage;
  skills?: SkillGroup[];
  social?: Social;
}

export interface SanityImage {
  _type: 'image';
  asset: {
    _ref: string;
    _type: 'reference';
  };
  hotspot?: {
    x: number;
    y: number;
  };
}

export interface SanitySlug {
  current: string;
  _type: 'slug';
}

export interface Project {
  _id: string;
  title: string;
  slug: SanitySlug;
  featured?: boolean;
  description: string;
  image?: SanityImage;
  tags?: string[];
  url?: string;
  githubUrl?: string;
  order?: number;
}
