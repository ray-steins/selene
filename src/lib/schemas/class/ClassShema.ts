import { CLASS_ERROR_MESSAGES } from "@/lib/errors/class/errorMessages";
import { CLASS_REQUIREMENTS } from "@/lib/errors/class/requirements";
import z from "zod";
import { ResourceIdSchema, ResourceSlugSchema } from "../GlobalSchema";

const requirements = CLASS_REQUIREMENTS;
const messages = CLASS_ERROR_MESSAGES;

const ClassNameSchmea = z.string().trim()
  .min(requirements.name.minLength, {
    error: messages.name.improperLength.error
  })
  .max(requirements.name.maxLength, {
    error: messages.name.improperLength.error
  })
  .regex(requirements.name.pattern, {
    error: messages.name.invalidChar.error
  });

export const ClassCreateSchema = z.object({
  name: ClassNameSchmea,
  userId: ResourceIdSchema.exactOptional()
});

export const ClassUpdateSchema = z.object({
  id: ResourceIdSchema,
  name: ClassNameSchmea
});

export const ClassDeleteSchema = z.object({
  id: ResourceIdSchema
})

export const ClassAddUserSchema = z.object({
  id: ResourceIdSchema,
  userId: ResourceIdSchema,
})

export const ClassRemoveUserSchema = z.object({
  id: ResourceIdSchema,
  userId: ResourceIdSchema,
});