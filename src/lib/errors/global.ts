import { ErrorEntry, ErrorGroup } from "@/types/FieldErrors";

export const GLOBAL_REQUIREMENTS = {
  name: {
    minLength: 3,
    maxLength: 128,
    pattern: /^[a-zA-Z0-9][a-zA-Z0-9 _-]*[a-zA-Z0-9]$|^[a-zA-Z0-9]$/    
  },
  slug: {
    minLength: 3,
    maxLength: 128,
    pattern: /^[a-z0-9-]+$/    
  },
  path: {
    minLength: 1,
    pattern: /^[^<>:"|?*]+$/
  }
}

export const GLOBAL_ERROR_MESSAGES = {
  name: {
    improperLength: {
      error: `NAME_IMPROPER_LENGTH`,
      message: `Class name must be ${GLOBAL_REQUIREMENTS.name.minLength}-${GLOBAL_REQUIREMENTS.name.maxLength} characters long`
    },
    invalidChar: {
      error: `NAME_INVALID_CHAR`,
      message: 'Class name can only contain letters, numbers, spaces, hyphens (-), and underscores (_).'
    }
  },
  slug: {
    improperLength: {
      error: `SLUG_IMPROPER_LENGTH`,
      message: `Slug must be ${GLOBAL_REQUIREMENTS.name.minLength}-${GLOBAL_REQUIREMENTS.name.maxLength} characters long`
    },
    invalidChar: {
      error: `SLUG_INVALID_CHAR`,
      message: 'Slug can only contain letters, numbers, and hyphens (-)'
    }    
  },
  path: {
    empty: {
      error: 'PATH_EMPTY',
      message: 'Path can not be empty'
    },
    invalidChar: {
      error: `PATH_INVALID_CHAR`,
      message: 'Path can only contain letters, numbers, hyphens (-), underscores (_), periods (.), and forward slashes (/).',
    }
  }
} as const satisfies ErrorGroup