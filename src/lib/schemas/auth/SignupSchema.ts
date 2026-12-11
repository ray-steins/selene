import { z } from 'zod';
import { prisma } from '../../prisma';
import { AUTH_REQUIREMENTS } from '../../errors/auth/requirements';
import { AUTH_ERROR_MESSAGES } from '../../errors/auth/errorMessages';

const requirements = AUTH_REQUIREMENTS;
const messages = AUTH_ERROR_MESSAGES;

export const SignupSchema = z.object({
  email: z.email(({
    error: messages.email.invalid.error,
  })).trim(),
  password: z
    .string()
    .min(requirements.password.minLength, {
      error: messages.password.improperLength.error
    })
    .max(requirements.password.maxLength, {
      error: messages.password.improperLength.error
    })
    .regex(/[0-9]/, {
      error: messages.password.missing.error
    })
    .trim(),
})