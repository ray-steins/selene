import { DropdownMenu as RadixDropdown } from "radix-ui"

type DropdownItemBase = {
  label?: React.ReactNode,
  props?: React.ComponentPropsWithoutRef<typeof RadixDropdown.Item>,
}

type DropdownActionItem = DropdownItemBase & {
  type?: 'default',
  action: () => void,
  value?: string,
  items?: never,
  id?: never,
}

type DropdownCheckboxItem = DropdownItemBase & {
  type: 'checkbox'
  action: () => void,
  value: string,
  id?: string,
  items?: never,
}

type DropdownRadioItem = DropdownItemBase & {
  action: () => void,
  value: string,
  id?: string,
  items?: never
}

type DropdownSubItem = DropdownItemBase & {
  type: 'sub' | 'group',
  items: Record<string, DropdownItemProps>,
  action?: never,
  value?: never,
  id?: never,
}

type DropdownRadioGroup = DropdownItemBase & {
  type: 'radio-group',
  items: Record<string, DropdownRadioItem>,
  id: string
  action?: never,
  value?: never,
}

export type DropdownItemProps =
  | DropdownActionItem
  | DropdownCheckboxItem
  | DropdownSubItem
  | DropdownRadioGroup

export type DropdownConfig = Record<string, DropdownItemProps>;