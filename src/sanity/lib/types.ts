import type { Image } from "sanity";

export interface OpeningHoursRow {
  days: string;
  hours: string;
}

export interface SocialLink {
  platform: string;
  url: string;
}

export interface SiteSettings {
  title: string;
  claim?: string;
  inhaberin?: string;
  address?: {
    street?: string;
    zip?: string;
    city?: string;
    district?: string;
  };
  phone?: string;
  whatsapp?: string;
  email?: string;
  googleRating?: number;
  googleReviewCount?: number;
  googleMapsUrl?: string;
  openingHours?: OpeningHoursRow[];
  socialLinks?: SocialLink[];
  seoDescription?: string;
}

export type ServiceCategory = "damen" | "herren" | "farbe" | "pflege";

export interface Service {
  _id: string;
  title: string;
  description?: string;
  price: string;
  category: ServiceCategory;
  order?: number;
}

export interface TeamMember {
  _id: string;
  name: string;
  role?: string;
  photo?: Image & { alt?: string };
  bio?: string;
}

export interface Testimonial {
  _id: string;
  name: string;
  text: string;
  rating: number;
}

export type GalleryCategory = "salon" | "frisuren" | "team";

export interface GalleryImage {
  _id: string;
  image: Image;
  alt: string;
  category?: GalleryCategory;
}
