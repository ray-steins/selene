import z from "zod";
import { ResourceIdOrShortSchema, ResourceIdSchema, ResourceNameSchema } from "../GlobalSchema";
import { GLOBAL_ERROR_MESSAGES, GLOBAL_REQUIREMENTS } from "@/lib/errors/global";

const requirements = GLOBAL_REQUIREMENTS;
const messages = GLOBAL_ERROR_MESSAGES;

export const ClassRoleCreateSchema = z.object({
  name: ResourceNameSchema
    .min(requirements.name.minLength, {
      error: messages.name.improperLength.error
    })
    .max(requirements.name.maxLength, {
      error: messages.name.improperLength.error
    }),
  classId: ResourceIdSchema,
  permissions: z.array(z.string())
});

export const ClassRolesGetSchema = ResourceIdOrShortSchema;