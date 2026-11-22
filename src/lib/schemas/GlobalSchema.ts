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

export const ResourceShortIdSchema = z.string().trim()
  .length(requirements.shortId.length, {
    error: messages.shortId.improperLength.error
  })
  .toLowerCase()
  .regex(requirements.shortId.pattern, {
    error: messages.shortId.invalidChar.error
  });

export const ResourcePathSchema = z.string().trim()
  .regex(requirements.path.pattern, {
    error: messages.path.invalidChar.message
  });

export const ResourceIdOrShortSchema = z
  .object({
    id: ResourceIdSchema.optional(),
    shortId: ResourceShortIdSchema.optional()
  })
  .refine(({ id, shortId }) => (
    (id !== undefined) !== (shortId !== undefined)), {
    error: 'Either id, or slug, or shortId can only be present'
  });