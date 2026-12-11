'use client';

import {
  ComponentPropsWithoutRef, 
  createContext, 
  useContext, 
  useState, 
  useCallback 
} from "react";

import { Toast as RadixToast } from "radix-ui";
import { X } from "lucide-react";

import style from './toast.module.scss';
import IconButton from "../button/special/icon";
interface ToastAction {
  altText: string,
  component: React.ReactNode
}

export type ToastData = {
  title: React.ReactNode,
  content: React.ReactNode,
  action?: ToastAction
}

type ToastEntry = {
  id: string;
  data: ToastData
}

type ToastContextValue = {
  toasts: ToastEntry[];
  addToast: (data: ToastData) => void;
  removeToast: (id: string) => void;
}

type ToastProps = ComponentPropsWithoutRef<typeof RadixToast.Root> & {
  entry: ToastEntry,
}

const ToastContext = createContext<ToastContextValue | null>(null);

export function useToastContext() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('Toast components must be used inside of <Toast>')
  }

  return ctx;
}

function ToastComponent({
  entry,
  ...props
}: ToastProps) {
  const { title, content, action } = entry.data;

  return (
    <>
      <RadixToast.Root className={style['toast-root']} {...props}>
        <RadixToast.Title 
          asChild 
          className={style['toast-root__title']}
        >
          <div>
            { title }
          </div>
        </RadixToast.Title>
        <RadixToast.Description 
          asChild 
          className={style['toast-root__description']}
        >
          <div>
            { content }
          </div>
        </RadixToast.Description>
        {action && (
          <RadixToast.Action 
            altText={action.altText}
            className={style['toast-root__action']}
            asChild
          >
            { action.component }
          </RadixToast.Action>
        )}
        {!action && (
          <RadixToast.Close asChild>
            <IconButton 
              icon={X}
              tooltip='Close'
            />
          </RadixToast.Close>
        )}
      </RadixToast.Root>
    </>
  )
}

export function ToastProvider({
  children
}: {
  children: React.ReactNode
}) {
  const [toasts, setToasts] = useState<ToastEntry[]>([]);

  const addToast = useCallback((data: ToastData) => {
    const id = crypto.randomUUID();
    setToasts((prev) => [...prev, { data, id }]);
  }, []);

  const removeToast = useCallback((id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <>
      <ToastContext.Provider value={{ toasts, addToast, removeToast }}>
        { children }
      </ToastContext.Provider>
    </>
  )
}

export default function Toast({
  children
}: {
  children: React.ReactNode
}) {
  const { toasts, removeToast } = useToastContext();

  return (
    <RadixToast.Provider>
      { children }

      {toasts.map((entry) => (
        <ToastComponent
          key={entry.id}
          entry={entry}
          onOpenChange={(open) => !open && removeToast(entry.id)}
        />
      ))}

      <RadixToast.Viewport className={style['toast-viewport']} />
    </RadixToast.Provider>
  );
}