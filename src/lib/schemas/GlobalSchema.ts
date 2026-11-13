import z from "zod";
import { GLOBAL_ERROR_MESSAGES, GLOBAL_REQUIREMENTS } from "../errors/global";

const requirements = GLOBAL_REQUIREMENTS;
const messages = GLOBAL_ERROR_MESSAGES

export const ResourceIdSchema = z.uuid({ error: 'Invalid ID' });

export const ResourceNameSchema = z.string().trim()
  .min(requirements.name.minLength, {
    error: messages.name.improperLength.error
  })
  .max(requirements.name.maxLength, {
    error: messages.name.improperLength.error
  })
  .regex(requirements.name.pattern, {
    error: messages.name.invalidChar.error
  });

export const ResourceSlugSchema = z.string().trim()
  .min(requirements.slug.minLength, {
    error: messages.slug.invalidChar.error
  })
  .max(requirements.slug.maxLength, {
    error: messages.slug.invalidChar.error
  })
  .toLowerCase()
  .regex(requirements.slug.pattern, {
    error: messages.slug.invalidChar.error
  });

export const ResourcePathSchema = z.string().trim()
  .regex(requirements.path.pattern, {
    error: messages.path.invalidChar.message
  });

export const ResourceIdOrSlugSchema = z
  .object({
    id: ResourceIdSchema.optional(),
    shortId: ResourceSlugSchema.optional(),
    slug: ResourceSlugSchema.optional()
  })
  .refine(({ id, slug, shortId }) => (
    (id !== undefined) !== (slug !== undefined) ||
    (slug !== undefined) !== (shortId !== undefined) ||
    (id !== undefined) !== (shortId !== undefined)), {
    error: 'Either id, or slug, or shortId can only be present'
  });