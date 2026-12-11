'use client';

import { UIComponentSizes, ButtonVariants } from "@/types/UI"
import btnStyle from './button.module.scss';

export type ButtonProps = {
  variant: ButtonVariants
  interactive?: boolean,
  size?: UIComponentSizes,
  ref?: React.Ref<HTMLButtonElement>
} & React.ComponentProps<'button'>;

export default function Button({
  className,
  size = 'm',
  variant,
  children,
  interactive = true,
  ref,
  ...props
}: ButtonProps) {
  const classes = [
    btnStyle['btn'],
    btnStyle[`btn--${size}`],
    btnStyle[`btn--${variant}`],
    btnStyle[`btn--${variant}${interactive ? '--interactive' : ''}`],
    className
  ].filter(Boolean).join(' ');

  return (
    <button 
      ref={ref}
      className={classes}
      {...props}
    >
      { children }
    </button>
  )
}