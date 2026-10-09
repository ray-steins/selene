'use client';

import { DropdownMenu as RadixDropdown } from "radix-ui";

import style from './dropdown.module.scss';
import { ChevronRightIcon } from "@radix-ui/react-icons";

type DropdownItem = (DropdownActionItem | DropdownSubItem) & {
  label: string
  props?: React.ComponentPropsWithoutRef<typeof RadixDropdown.Item>
}

type DropdownActionItem = {
  action: () => void;
  items?: never;
}
type DropdownSubItem = {
  items: DropdownConfig
  action?: never
}

export type DropdownConfig = Record<string, DropdownItem>;

function DropdownItem({ data }: { data: DropdownItem }) {
  if (data.items) {
    return (
      <RadixDropdown.Sub>
        <RadixDropdown.SubTrigger className={style['sub-trigger']}>
          <span>{ data.label }</span>
          <div className={style['sub-trigger__right-slot']}>
            <ChevronRightIcon />
          </div>
        </RadixDropdown.SubTrigger>

        <RadixDropdown.Portal>
          <RadixDropdown.SubContent className={style['content']}>
            {Object.values(data.items).map((item, i) => (
              <DropdownItem
                key={`${item.label}${i}`}
                data={item}
              />
            ))}
          </RadixDropdown.SubContent>
        </RadixDropdown.Portal>
      </RadixDropdown.Sub>
    );
  }

  return (
    <RadixDropdown.Item     
      onClick={data.action}
      className={style['item']}

      {...data.props}
    >
      { data.label }
    </RadixDropdown.Item>
  );
}

function Trigger({ children }: { children: React.ReactNode }) {
  return (
    <RadixDropdown.Trigger asChild>
      { children }
    </RadixDropdown.Trigger>
  )
}
 
export default function Dropdown({
  children,
  config
}: {
  children: React.ReactNode,
  config: DropdownConfig
}) {
  return (
    <>  
      <RadixDropdown.Root>
        { children }
        
        <RadixDropdown.Portal>
          <RadixDropdown.Content className={style['content']} sideOffset={6}>
            {config
              ? Object.values(config).map((v, i) => (
                  <DropdownItem key={`${v.label}${i}`} data={v} />
                ))
              : null}
            <RadixDropdown.Arrow className={style['arrow']}/>
          </RadixDropdown.Content>
        </RadixDropdown.Portal>
      </RadixDropdown.Root>
    </>
  )
}

Dropdown.Trigger = Trigger;