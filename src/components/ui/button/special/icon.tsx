'use client';

import { Fragment } from "react";

import { LucideIcon } from "lucide-react";
import Tooltip from "../../tooltip/tooltip";
import { BlankButton, GhostButton } from "..";

import style from './button-icon.module.scss';

type IconButtonHoverBehaviors = 'circle' | 'opacity'

export default function IconButton({
  icon,
  tooltip,
  ref,
  className,
  hover = 'circle',
  ...props
}: {
  icon: LucideIcon,
  tooltip?: React.ReactNode,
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
      <Icon />
    </BlankButton>
  );

  return tooltip ? <Tooltip text={tooltip}>{button}</Tooltip> : <Fragment>{button}</Fragment>;
}