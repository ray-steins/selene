export const ALERT_DIALOG_CONFIG = {
  assignment: {
    delete: {
      title: 'Are you sure you want to delete this assignment?',
      description: 'This assignment will be deleted forever and cannot be restored.'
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