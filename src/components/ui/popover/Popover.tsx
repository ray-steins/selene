'use client';

import * as RadixPopover from '@radix-ui/react-popover';
import { X } from 'lucide-react';
import { ComponentPropsWithoutRef } from 'react';

import style from './popover.module.scss';

type PopoverProps = ComponentPropsWithoutRef<typeof RadixPopover.Content> & {
  trigger: React.ReactNode,
  rootProps?: ComponentPropsWithoutRef<typeof RadixPopover.Root>,
  showClose?: boolean,
  ref?: React.Ref<HTMLDivElement>
};

export const Popover = ({
  children,
  trigger,
  rootProps,
  showClose = false,
  className,
  sideOffset = 5,
  ref,
  ...contentProps
}: PopoverProps) => {
  return (
    <RadixPopover.Root {...rootProps}>
      <RadixPopover.Trigger asChild>
        { trigger }
      </RadixPopover.Trigger>

      <RadixPopover.Portal>
        <RadixPopover.Content
          ref={ref}
          className={`${style['popover-content']} ${className || ''}`}
          sideOffset={sideOffset}
          {...contentProps}

          onPointerMove={(e) => e.stopPropagation()}
        >
          <div className={style['popover-content__contents']}>
            { children }
          </div>
          {showClose && (
            <RadixPopover.Close aria-label="Close" className={style['popover-content__close']}>
              <X />
            </RadixPopover.Close>
          )}
          <RadixPopover.Arrow className={style['popover-content__arrow']} />
        </RadixPopover.Content>
      </RadixPopover.Portal>
    </RadixPopover.Root>
  );
};

Popover.displayName = 'Popover';