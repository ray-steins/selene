'use client';

import { EyeClosedIcon, EyeOpenIcon } from "@radix-ui/react-icons";
import { unstable_PasswordToggleField as RadixPasswordField } from "radix-ui";

import style from './input.module.scss';

export default function _PasswordField({
  children,
  className
}: {
  children: React.ReactNode,
  className?: string
}) {
  return (
    <RadixPasswordField.Root>
      <div className={`${className} ${style['wrapper__p-root']}`}>
        <RadixPasswordField.Input asChild className={style['wrapper__p-root__input']}>
          { children }
        </RadixPasswordField.Input>
        <RadixPasswordField.Toggle className={style['wrapper__p-root__toggle']}>
          <RadixPasswordField.Icon 
            visible={<EyeOpenIcon />}
            hidden={<EyeClosedIcon />}
          />
        </RadixPasswordField.Toggle>
      </div>
    </RadixPasswordField.Root>
  )
}