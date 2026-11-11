import z from "zod";
import { ResourceIdSchema, ResourceNameSchema, ResourcePathSchema, ResourceSlugSchema } from "../GlobalSchema";
import { CollectionTypes } from "@/lib/collections";

export const CreateClassCollectionSchema = z.object({
  type: z.enum(CollectionTypes),
  name: ResourceNameSchema,
  path: ResourcePathSchema.optional()
});

export const GetClassCollectionSchema = z
  .object({
    slug: ResourceSlugSchema.optional(),
    id: ResourceIdSchema.optional(),
    path: ResourcePathSchema.optional()
  })
  .refine(({ slug, id, path }) => (
    (slug !== undefined) !== (id !== undefined) ||
    (slug !== undefined) !== (path !== undefined) ||
    (id !== undefined) !== (path !== undefined)), {
    error: 'Either slug, or id, or path can only be present'
  });

/**
 * if slug is defined, if id is defined
 * if slug is defined, if path is defined
 * if id is defined, if path is defined
 */