import { groq } from "next-sanity";

export const siteSettingsQuery = groq`*[_type == "siteSettings"][0]{
  title,
  claim,
  inhaberin,
  address,
  phone,
  whatsapp,
  email,
  googleRating,
  googleReviewCount,
  googleMapsUrl,
  openingHours,
  socialLinks,
  seoDescription
}`;

export const servicesQuery = groq`*[_type == "service"] | order(category asc, order asc){
  _id,
  title,
  description,
  price,
  category,
  order
}`;

export const teamMembersQuery = groq`*[_type == "teamMember"] | order(order asc){
  _id,
  name,
  role,
  photo,
  bio
}`;

export const testimonialsQuery = groq`*[_type == "testimonial"] | order(order asc){
  _id,
  name,
  text,
  rating
}`;

export const galleryImagesQuery = groq`*[_type == "galleryImage"] | order(order asc){
  _id,
  image,
  alt,
  category
}`;
