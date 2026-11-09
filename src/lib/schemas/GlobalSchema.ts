import z from "zod";

export const ResourceIdSchema = z.uuid();
export const ResourceSlugSchema = z.string().trim()
  .min(1, "Slug cannot be empty")
  .toLowerCase()
  .regex(/^[a-z0-9-]+$/, "Invalid slug format");