export type DialogConfig = {
  title: React.ReactNode,
  description: React.ReactNode,
  cancelText?: string,
  actionText?: string,
}

export type AlertDialogData = DialogConfig & {
  action?: () => void | Promise<void>,  
}

export type DialogData = DialogConfig & {
  dialogContents: React.ReactNode,
  strict?: boolean
}

export type AlertDialogContextType = {
  isOpen: boolean,
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
  data: AlertDialogData | null,
  openAlert: (config: AlertDialogData) => void,
  closeAlert: () => void,
};

export type DialogContextType = {
  isOpen: boolean,
  setIsOpen: React.Dispatch<React.SetStateAction<boolean>>
  data: DialogData | null,
  openDialog: (config: DialogData) => void,
  closeDialog: () => void,
};