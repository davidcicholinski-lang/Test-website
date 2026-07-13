import { type SchemaTypeDefinition } from "sanity";

import siteSettings from "./siteSettings";
import service from "./service";
import teamMember from "./teamMember";
import testimonial from "./testimonial";
import galleryImage from "./galleryImage";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [siteSettings, service, teamMember, testimonial, galleryImage],
};
