import { groq } from 'next-sanity';

export const siteSettingsQuery = groq`
  *[_type == "siteSettings"][0] {
    title,
    description,
    heroTitle,
    heroSubtitle,
    heroCta,
    contactHeading,
    contactSubtext
  }
`;

export const aboutQuery = groq`
  *[_type == "about"][0] {
    name,
    headline,
    bio,
    avatar,
    skills[] {
      category,
      items
    },
    social {
      email,
      github,
      linkedin,
      twitter
    }
  }
`;

export const projectsQuery = groq`
  *[_type == "project"] | order(order asc, _createdAt desc) {
    _id,
    title,
    slug,
    featured,
    description,
    image,
    tags,
    url,
    githubUrl,
    order
  }
`;

export const featuredProjectsQuery = groq`
  *[_type == "project" && featured == true] | order(order asc) {
    _id,
    title,
    slug,
    featured,
    description,
    image,
    tags,
    url,
    githubUrl
  }
`;
