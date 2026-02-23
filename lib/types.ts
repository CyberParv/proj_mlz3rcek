export interface NavItem {
  label: string;
  href: string;
}

export interface MediaImage {
  src: string;
  alt?: string;
  caption?: string;
  category?: string;
  title?: string;
  client?: string;
  aspectRatio?: string;
}

export interface TeamMember {
  name: string;
  role: string;
  image: string;
  bio?: string;
}

export interface ServiceItem {
  title: string;
  description: string;
  image: string;
  startingPrice?: string;
}

export interface Testimonial {
  quote: string;
  author: string;
  role?: string;
  company?: string;
  image?: string;
}

export interface ContactField {
  name: string;
  type: "text" | "email" | "select" | "textarea";
  placeholder: string;
  required?: boolean;
  options?: string[];
}

export interface ContactInfoLocation {
  city: string;
  address: string;
}

export interface ContactSocialLink {
  platform: string;
  handle: string;
  url: string;
}

export interface ContactInfo {
  email: string;
  phone: string;
  locations: ContactInfoLocation[];
  social: ContactSocialLink[];
}
