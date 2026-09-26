'use client'

import { Tooltip as RadixTooltip } from "radix-ui";
import { ComponentPropsWithoutRef } from 'react';

type TooltipProps = ComponentPropsWithoutRef<typeof RadixTooltip.Root> & {
  children: React.ReactNode;
  text: React.ReactNode;
  contentProps?: ComponentPropsWithoutRef<typeof RadixTooltip.Content>;
  ref?: React.Ref<HTMLButtonElement>
};

import style from './tooltip.module.scss';

export default function Tooltip({
  children,
  text,
  contentProps,
  ref,
  ...props
}: TooltipProps) {
  return (
    <>
      <RadixTooltip.Root>
        <RadixTooltip.Trigger asChild ref={ ref } { ...props }>
          { children }
        </RadixTooltip.Trigger>
        <RadixTooltip.Portal>
          <RadixTooltip.Content 
            className={style['tooltip-content']}
            sideOffset={5} 

            {...contentProps}
          >
            { text }
            <RadixTooltip.Arrow className={style['tooltip-content__arrow']} />
          </RadixTooltip.Content>
        </RadixTooltip.Portal>
      </RadixTooltip.Root>
    </>
  )
}