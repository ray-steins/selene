import z from "zod";
import { ResourceIdOrSlugSchema, ResourceIdSchema, ResourceNameSchema, ResourceSlugSchema } from "../GlobalSchema";
import { GLOBAL_ERROR_MESSAGES, GLOBAL_REQUIREMENTS } from "@/lib/errors/global";

const requirements = GLOBAL_REQUIREMENTS;
const messages = GLOBAL_ERROR_MESSAGES;

const ClassNameSchmea = ResourceNameSchema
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

export const ClassGetSchema = ResourceIdOrSlugSchema.extend({
  userId: ResourceIdSchema.optional()
});

export const UserClassGetSchema = z.object({
  userId: ResourceIdSchema
})