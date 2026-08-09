import { ASSIGNMENT_REQUIREMENTS } from './requirements';
import { ErrorGroup } from '@/types/FieldErrors';

export const ASSIGNMENT_ERROR_MESSAGES = {
  title: {
    improperLength: {
      error: 'TITLE_IMPROPER_LENGTH',
      shorthand: `Contain at least ${ASSIGNMENT_REQUIREMENTS.title.minLength}-${ASSIGNMENT_REQUIREMENTS.title.maxLength} characters`,
    },
  },
  description: {
    improperLength: {
      error: 'DESCRIPTION_IMPROPER_LENGTH',
      message: `Description must contain less than ${ASSIGNMENT_REQUIREMENTS.description.maxLength} characters`
    }
  }
} as const satisfies ErrorGroup;