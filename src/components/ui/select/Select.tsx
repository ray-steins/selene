'use client';

import style from './select.module.scss';

type SelectProps = {} & React.ComponentProps<'select'>

export default function Select({
  children,
  className,
  ...props
}: SelectProps) {
  return (
    <select
      {...props}

      className={`${className} ${style['select']}`}
    >
      { children }
    </select>
  )
}