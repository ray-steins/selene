'use client';

import { Toast as RadixToast } from "radix-ui";
import Link from "next/link";

import style from './snackbar.module.scss';
import { ComponentPropsWithoutRef, createContext, useCallback, useContext, useState } from "react";
import { CircleAlert, CircleCheck, LucideIcon, TriangleAlert, X } from "lucide-react";
import { BlankButton } from "../button";
import IconButton from "../button/special/icon";

type SnackbarStates = 'neutral' | 'success' | 'warning' | 'error';
export type SnackbarData = {
  state?: SnackbarStates,
  action?: ({
    text: string,
    fn: (...args: any[]) => void;
    link?: never;
  } | {
    text: string,
    link: string,
    fn?: never;
  })
  text: string
}

type SnackbarEntry = {
  id: string,
  data: SnackbarData
}

type SnackbarContextValue = {
  snackbars: SnackbarEntry[];
  addSnackbar: (data: SnackbarData) => void;
  removeSnackbar: (id: string) => void;
}

const SnackbarContext = createContext<SnackbarContextValue | null>(null);

export function useSnackbarContext() {
  const ctx = useContext(SnackbarContext);
  if (!ctx) {
    throw new Error('Snackbar components must be used inside of <Snackbar>')
  }

  return ctx;
}

type SnackbarProps = ComponentPropsWithoutRef<typeof RadixToast.Root> & {
  entry: SnackbarEntry,
}

const SnackbarStateIcons: Record<Exclude<SnackbarStates, 'neutral'>, LucideIcon> = {
  success: CircleCheck,
  warning: TriangleAlert,
  error: CircleAlert
}
const SnackbarStateAccents: Record<Exclude<SnackbarStates, 'neutral'>, string> = {
  success: 'var(--color-semantic-sucess)',
  warning: 'var(--color-semantic-warning)',
  error: 'var(--color-semantic-danger)'
}

function SnackbarComponent({ entry, ...props }: SnackbarProps) {
  const { state, text, action } = entry.data;
  const assignedState: SnackbarStates = state ?? 'neutral'

  const Icon = assignedState !== 'neutral' ? SnackbarStateIcons[assignedState] : undefined
  const Accent = assignedState !== 'neutral' ? SnackbarStateAccents[assignedState] : 'var(--color-foreground)'

  return (
    <>
      <RadixToast.Root className={style['snackbar-root']} {...props}>
        <RadixToast.Title 
          asChild 
        >
          <div className={style['snackbar-root__title']}>
            {Icon  && (
              <div
                className={style['snackbar-root__title__state']}
              >
                <Icon color={Accent}/>
              </div>
            )}
            <span
              style={{
                color: `${
                  assignedState === 'error' ? Accent : 'var(--color-foreground)'
                }`
              }}

              className={style['snackbar-root__title__text']}
            >
              { text }
            </span>
          </div>
        </RadixToast.Title>
        <div className={style['snackbar-root__action-container']}>
          {action && (
            <RadixToast.Action asChild altText={action.text}>
              {action.link
                ? <Link className={style['snackbar-root__action-container__link']} href={action.link}>{ action.text }</Link>
                : <BlankButton onClick={action.fn}>{ action.text }</BlankButton>}
            </RadixToast.Action>
          )}
          {!action && (
            <RadixToast.Close asChild>
              <IconButton icon={X} tooltip='Close' />
            </RadixToast.Close>
          )}
        </div>        
      </RadixToast.Root>
    </>
  )
}

export function SnackbarProvider({
  children
}: {
  children: React.ReactNode
}) {
  const [snackbars, setSnackbars] = useState<SnackbarEntry[]>([]);

  const addSnackbar = useCallback((data: SnackbarData) => {
    const id = crypto.randomUUID();
    setSnackbars((prev) => [...prev, { data, id }]);
  }, []);

  const removeSnackbar = useCallback((id: string) => {
    setSnackbars((prev) => prev.filter((t) => t.id !== id));
  }, []);

  return (
    <>
      <SnackbarContext.Provider value={{ snackbars, addSnackbar, removeSnackbar }}>
        { children }
      </SnackbarContext.Provider>
    </>
  )
}
export default function Snackbar({
  children
}: {
  children: React.ReactNode
}) {
  const { snackbars, removeSnackbar } = useSnackbarContext();

  return (
    <RadixToast.Provider>
      { children }

      {snackbars.map((entry) => (
        <SnackbarComponent
          key={entry.id}
          entry={entry}
          onOpenChange={(open) => !open && removeSnackbar(entry.id)}
        />
      ))}

      <RadixToast.Viewport className={style['snackbar-viewport']} />
    </RadixToast.Provider>
  );
}