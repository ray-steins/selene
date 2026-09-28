import { DialogConfig } from "@/types/Dialog";

export const ALERT_DIALOG_CONFIG = {
  assignment: {
    delete: {
      title: 'Are you sure?',
      description: 'This assignment will be deleted forever and can not be undone',
      cancelText: 'Cancel',
      actionText: 'Confirm'
    }
  }
} as const;

export const DIALOG_CONFIG = {
  assignment: {
    create: {
      title: 'Create Assignment',
      description: 'Add an assignment to a class',
      cancelText: 'Cancel',
      actionText: 'Create'
    }
  }
} as const