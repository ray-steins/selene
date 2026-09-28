'use client';

import { Dialog as RadixDialog } from "radix-ui";
import { Cross2Icon } from "@radix-ui/react-icons";

import { DialogContextType, DialogData } from "@/types/Dialog";
import { createContext, useContext, useState } from "react";

import style from '../alertDialog/dialog.module.scss';

const DialogContext = createContext<DialogContextType | null>(null);

export function useDialogContext() {
  const ctx = useContext(DialogContext);
  if (!ctx) {
    throw new Error('Dialog must be used inside <Dialog>');
  }

  return ctx;
}

export function DialogProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [dialogData, setDialogData] = useState<DialogData | null>(null);

  const open = (newData: DialogData) => {
    setDialogData(newData);
    setIsOpen(true);
  }
  const close = () => {
    setIsOpen(false);
  }

  return (
    <>
      <DialogContext.Provider value={{
        openDialog: open,
        closeDialog: close,
        data: dialogData,
        isOpen,
        setIsOpen
      }}>
        { children }
      </DialogContext.Provider>
    </>    
  )
}

export default function Dialog({ children }: { children: React.ReactNode }) {
  const { isOpen, setIsOpen, data } = useDialogContext();

  return (
    <>
      { children }

      <RadixDialog.Root open={isOpen} onOpenChange={setIsOpen}>
        <RadixDialog.Portal>
          <RadixDialog.Overlay className={style['overlay']}
            style={{overflow: 'auto'}}
          >
            <RadixDialog.Content className={style['overlay__content']}
              style={{
                width: 'fit-content',
                height: 'fit-content',
                maxHeight: 'none',
                maxWidth: 'none',
              }}
            >
              {data && (
                <div className={style['overlay__content__contents']}>
                  <div className={style['overlay__content__contents__details']}>
                    <RadixDialog.Title 
                      className={style['overlay__content__contents__details__title']}
                    >
                      { data.title }
                    </RadixDialog.Title>
                    <RadixDialog.Description 
                      className={style['overlay__content__contents__details__description']}
                    >
                      { data.description }
                    </RadixDialog.Description>
                  </div>
                  <div>
                    { data.dialogContents }
                  </div>
                </div>
              )}
              <RadixDialog.Close asChild className={style['close-button']}>
                <button aria-label="Close">
                  <Cross2Icon />
                </button>
              </RadixDialog.Close>
            </RadixDialog.Content>
          </RadixDialog.Overlay>
        </RadixDialog.Portal>
      </RadixDialog.Root>
    </>
  )
}