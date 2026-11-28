'use client';

import { ComponentPropsWithoutRef, Fragment } from "react";

import { LucideIcon, LucideProps } from "lucide-react";
import Tooltip from "../../tooltip/tooltip";
import { BlankButton, GhostButton } from "..";

import style from './button-icon.module.scss';
import { Tooltip as RadixTooltip } from "radix-ui";

type IconButtonHoverBehaviors = 'circle' | 'opacity'

export default function IconButton({
  icon,
  iconProps,
  tooltip,
  tooltipContentProps,
  ref,
  className,
  hover = 'circle',
  ...props
}: {
  icon: LucideIcon,
  iconProps?: LucideProps,
  tooltip?: React.ReactNode,
  tooltipContentProps?: ComponentPropsWithoutRef<typeof RadixTooltip.Content>
  hover?: IconButtonHoverBehaviors
} & React.ComponentProps<'button'> ) {
  const Icon = icon;

  const button = (
    <BlankButton
      className={`
        ${className}
        ${style[`icon-button--${hover}`]}
      `}
      ref={ref}
      
      {...props}
    >
      <Icon {...iconProps}/>
    </BlankButton>
  );

  return tooltip ? 
    <Tooltip 
      text={tooltip}
      contentProps={{...tooltipContentProps}}
    >
      { button }
    </Tooltip>
  : 
    <Fragment>{button}</Fragment>;
}