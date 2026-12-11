'use client';

import { Dialog as RadixDialog } from "radix-ui";
import { X } from "lucide-react";

import { DialogContextType, DialogData } from "@/types/Dialog";
import { createContext, useContext, useState } from "react";

import style from '../alertDialog/dialog.module.scss';
import IconButton from "../button/special/icon";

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
          <RadixDialog.Overlay className={style['overlay']}>
            {data && (
              <RadixDialog.Content 
                className={style['overlay__container']}

                {...(data.strict && {
                  onEscapeKeyDown: (e) => e.preventDefault(),
                  onPointerDownOutside: (e) => e.preventDefault()
                })}
              >
                <div className={style['overlay__container__contents']}>
                  <div className={style['overlay__container__contents__head']}>
                    <div className={style['overlay__container__contents__head__title']}>
                      {(data.title || data.description) && (
                        <div className={style['overlay__container__contents__details']}>
                          {data.title && (
                            <RadixDialog.Title 
                              className={style['overlay__container__contents__details__title']}
                            >
                              { data.title }
                            </RadixDialog.Title>
                          )}
                          {data.description && (
                            <RadixDialog.Description 
                              className={style['overlay__container__contents__details__description']}
                            >
                              { data.description }
                            </RadixDialog.Description>
                          )}
                        </div>                    
                      )}
                    </div>
                    <div className={style['overlay__container__contents__head__close']}>
                      <RadixDialog.Close asChild>
                        <IconButton 
                          icon={X}
                          tooltip='Close'
                        />
                      </RadixDialog.Close> 
                    </div>
                  </div>
                  <div className={style['overlay__container__contents__main']}>
                    { data.dialogContents }
                  </div>
                </div>
              </RadixDialog.Content>
            )}            
          </RadixDialog.Overlay>
        </RadixDialog.Portal>
      </RadixDialog.Root>
    </>
  )
}