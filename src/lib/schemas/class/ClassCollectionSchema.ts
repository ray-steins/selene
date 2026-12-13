import z from "zod";
import { ResourceIdSchema, ResourceNameSchema, ResourcePathSchema, ResourceShortIdSchema } from "../GlobalSchema";
import { CollectionTypes } from "@/lib/collections";

export const ClassCollectionCreateSchema = z.object({
  name: ResourceNameSchema,
  classShortId: ResourceShortIdSchema.optional(),
  path: ResourcePathSchema.optional()
});

export const ClassCollectionGetSchema = z
  .object({
    id: ResourceIdSchema.optional(),
    shortId: ResourceShortIdSchema.optional(),
    path: ResourcePathSchema.optional()
  })
  .refine(({ id, shortId, path }) => (
    (id !== undefined) !== (shortId !== undefined) ||
    (shortId !== undefined) !== (path !== undefined) ||
    (id !== undefined) !== (path !== undefined)), {
    error: 'Either id, or shortId, or path can only be present'
  });

export const UserClassCollectionGetSchema = z.object({
  userId: ResourceIdSchema.optional()
});