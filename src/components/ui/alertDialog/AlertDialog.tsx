'use client';

import { AlertDialog as RadixAlertDialog } from "radix-ui";
import { BlankButton, PrimaryButton } from "../button";
import { createContext, useContext, useState } from "react";
import { AlertDialogData, AlertDialogContextType } from "@/types/Dialog";

import style from './dialog.module.scss';

const AlertDialogContext = createContext<AlertDialogContextType | null>(null);

export function useAlertDialogContext() {
  const ctx = useContext(AlertDialogContext);
  if (!ctx) {
    throw new Error('AlertDialog components must be used inside of <AlertDialog>');
  }

  return ctx;
}

export function AlertDialogProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [dialogData, setDialogData] = useState<AlertDialogData | null>(null);

  const open = (newData: AlertDialogData) => {
    setDialogData(newData);
    setIsOpen(true);
  }
  const close = () => {
    setIsOpen(false);
  }

  return (
    <>
      <AlertDialogContext.Provider value={{
        openAlert: open,
        closeAlert: close,
        data: dialogData,
        isOpen,
        setIsOpen
      }}>
        { children }
      </AlertDialogContext.Provider>
    </>    
  )
}

export default function AlertDialog({
  children
}: {
  children: React.ReactNode
}) {
  const { isOpen, setIsOpen, data } = useAlertDialogContext();

  return (
    <>
      { children }

      <RadixAlertDialog.Root open={isOpen} onOpenChange={setIsOpen}>
        <RadixAlertDialog.Portal>
          <RadixAlertDialog.Overlay className={style['overlay']}>
            <RadixAlertDialog.Content className={style['overlay__container']}>
              {data && (
                <div className={style['overlay__container__contents']}>
                  <div className={style['overlay__container__contents__details']}>
                    <RadixAlertDialog.Title 
                      className={style['overlay__container__contents__details__title']}
                    >
                      { data.title }
                    </RadixAlertDialog.Title>
                    <RadixAlertDialog.Description 
                      className={style['overlay__container__contents__details__description']}
                    >
                        { data.description }
                    </RadixAlertDialog.Description>
                  </div>
                  <div className={style['overlay__container__contents__main']}/>
                  <div className={style['overlay__container__contents__buttons']}>
                    <RadixAlertDialog.Cancel asChild>
                      <BlankButton>{ data.cancelText || 'Cancel' } </BlankButton>
                    </RadixAlertDialog.Cancel>
                    <RadixAlertDialog.Action asChild>
                      <PrimaryButton 
                        onClick={data.action}
                        style={{
                          backgroundColor: 'var(--color-semantic-danger)',
                          color: 'var(--color-foreground-inverse)'
                        }}
                      >
                        { data.actionText || 'Confirm' }
                      </PrimaryButton>
                    </RadixAlertDialog.Action>
                  </div>
                </div>
              )}
            </RadixAlertDialog.Content>
          </RadixAlertDialog.Overlay>
        </RadixAlertDialog.Portal>
      </RadixAlertDialog.Root>  
    </>
  )
}