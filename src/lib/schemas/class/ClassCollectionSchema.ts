import z from "zod";
import { ResourceIdSchema, ResourceNameSchema, ResourcePathSchema, ResourceSlugSchema } from "../GlobalSchema";
import { CollectionTypes } from "@/lib/collections";

export const ClassCollectionCreateSchema = z.object({
  name: ResourceNameSchema,
  type: z.enum(CollectionTypes),  
  path: ResourcePathSchema.optional()
});

export const ClassCollectionGetSchema = z
  .object({
    id: ResourceIdSchema.optional(),
    slug: ResourceSlugSchema.optional(),
    path: ResourcePathSchema.optional()
  })
  .refine(({ id, slug, path }) => (
    (id !== undefined) !== (slug !== undefined) ||
    (slug !== undefined) !== (path !== undefined) ||
    (id !== undefined) !== (path !== undefined)), {
    error: 'Either id, or slug, or path can only be present'
  });

/**
 * if slug is defined, if id is defined
 * if slug is defined, if path is defined
 * if id is defined, if path is defined
 */