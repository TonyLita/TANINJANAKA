/**
 * Types TypeScript pour l'application vitrine
 */

export interface Language {
  code: string;
  name: string;
  flag: string;
}

export interface NavigationItem {
  key: string;
  href: string;
}

export interface Content {
  [key: string]: {
    [lang: string]: string;
  };
}

export interface Project {
  id: string;
  title: string;
  description: string;
  image: string;
  category: string;
}

export interface Service {
  id: string;
  title: string;
  description: string;
  icon: string;
}

export interface Testimonial {
  id: string;
  name: string;
  role: string;
  content: string;
  avatar: string;
}
