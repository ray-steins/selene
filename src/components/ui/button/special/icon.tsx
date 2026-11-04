'use client';

import { Fragment } from "react";

import { LucideIcon } from "lucide-react";
import Tooltip from "../../tooltip/tooltip";
import { BlankButton, GhostButton } from "..";

import style from './button-icon.module.scss';

export default function IconButton({
  icon,
  tooltip,
  ref,
  className,
  ...props
}: {
  icon: LucideIcon,
  tooltip?: React.ReactNode
} & React.ComponentProps<'button'> ) {
  const Wrapper = tooltip ? Tooltip : Fragment;
  const Icon = icon;

  return (
    <Wrapper text={tooltip}>
      <BlankButton 
        className={`
          ${className}
          ${style['icon-button']}  
        `}

        ref={ref}
        {...props}
      >
        <Icon />
      </BlankButton>
    </Wrapper>
  )
}