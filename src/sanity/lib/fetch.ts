import { client } from "./client";
import {
  fallbackServices,
  fallbackSiteSettings,
  fallbackTeam,
  fallbackTestimonials,
} from "./fallback-data";
import {
  galleryImagesQuery,
  servicesQuery,
  siteSettingsQuery,
  teamMembersQuery,
  testimonialsQuery,
} from "./queries";
import type {
  GalleryImage,
  Service,
  SiteSettings,
  TeamMember,
  Testimonial,
} from "./types";

const revalidate = 60;

export async function getSiteSettings(): Promise<SiteSettings> {
  if (!client) return fallbackSiteSettings;
  const data = await client.fetch<SiteSettings | null>(
    siteSettingsQuery,
    {},
    { next: { revalidate } }
  );
  return data ?? fallbackSiteSettings;
}

export async function getServices(): Promise<Service[]> {
  if (!client) return fallbackServices;
  const data = await client.fetch<Service[]>(
    servicesQuery,
    {},
    { next: { revalidate } }
  );
  return data && data.length > 0 ? data : fallbackServices;
}

export async function getTeamMembers(): Promise<TeamMember[]> {
  if (!client) return fallbackTeam;
  const data = await client.fetch<TeamMember[]>(
    teamMembersQuery,
    {},
    { next: { revalidate } }
  );
  return data && data.length > 0 ? data : fallbackTeam;
}

export async function getTestimonials(): Promise<Testimonial[]> {
  if (!client) return fallbackTestimonials;
  const data = await client.fetch<Testimonial[]>(
    testimonialsQuery,
    {},
    { next: { revalidate } }
  );
  return data && data.length > 0 ? data : fallbackTestimonials;
}

export async function getGalleryImages(): Promise<GalleryImage[]> {
  if (!client) return [];
  const data = await client.fetch<GalleryImage[]>(
    galleryImagesQuery,
    {},
    { next: { revalidate } }
  );
  return data ?? [];
}
