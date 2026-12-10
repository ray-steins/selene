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
  },
  class: {
    create: {
      title: 'New class',
      description: 'Create a new class',
      actionText: 'Create'
    }
  },
  collection: {
    create: {
      title: 'New collection',
      description: 'Create a new collection to organise your things',
      actionText: 'Create'
    }
  }
} as const