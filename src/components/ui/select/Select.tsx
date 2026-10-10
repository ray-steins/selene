'use client'

import { Fragment } from "react";

import { CheckIcon, ChevronDownIcon, ChevronUpIcon } from "@radix-ui/react-icons";
import { Select as RadixSelect } from "radix-ui";
import { ComponentPropsWithoutRef } from "react";

import style from './select.module.scss';

type SelectOption = {
  value: string,
  label: string,
  disabled?: boolean
}

type TriggerProps = {
  label: string,
  placeholder?: React.ReactNode,
  classNames?: string,
  style?: React.CSSProperties
}

export type GroupedSelectOption = Record<string, SelectOption[]>

type SelectProps = ComponentPropsWithoutRef<typeof RadixSelect.Root> & {
  data: GroupedSelectOption,
  trigger: TriggerProps
  contentProps?: ComponentPropsWithoutRef<typeof RadixSelect.Content>
}

export default function Select({
  data,
  trigger,
  contentProps,
  ...rootProps
}: SelectProps) {
  return (
    <>
      <RadixSelect.Root {...rootProps}>
        <RadixSelect.Trigger
          className={`${trigger.classNames} ${style['trigger']}`}
          style={trigger.style}

          aria-label={trigger.label}
        >
          <RadixSelect.Value placeholder={trigger.placeholder}/>
          <RadixSelect.Icon>
            <ChevronDownIcon />
          </RadixSelect.Icon>
        </RadixSelect.Trigger>
        <RadixSelect.Portal>
          <RadixSelect.Content
            {...contentProps}
            className={[style['select-content'], contentProps?.className].filter(Boolean).join(' ')}
          >
            <RadixSelect.ScrollUpButton>
              <ChevronUpIcon />
            </RadixSelect.ScrollUpButton>
            <RadixSelect.Viewport className={style['select-content__viewport']}>
              {Object.entries(data).map(([group, options], i) => {
                return (
                  <Fragment key={`${group}-${i}`}>
                    {options.length >= 2 && i !== 1 ? <RadixSelect.Separator /> : <></>}
                    <RadixSelect.Group className={style['select-group']}>
                      <RadixSelect.Label className={style['select-group__label']}>{ group }</RadixSelect.Label>
                      {options.map((v, i) => {
                        return (
                          <SelectItem 
                            key={`${v.value}-${i}`}
                            disabled={v.disabled}

                            value={v.value}
                          >
                            { v.label }
                          </SelectItem>
                        )
                      })}
                    </RadixSelect.Group>
                  </Fragment>
                )
              })}
            </RadixSelect.Viewport>
            <RadixSelect.ScrollDownButton>
              <ChevronDownIcon />
            </RadixSelect.ScrollDownButton>
          </RadixSelect.Content>
        </RadixSelect.Portal>
      </RadixSelect.Root> 
    </>
  )
}

function SelectItem({
  children,
  className,
  ref,
  ...props
}: React.ComponentPropsWithoutRef<typeof RadixSelect.Item> & { ref?: React.Ref<HTMLDivElement> }) {

	return (
		<RadixSelect.Item
			className={`${className} ${style['select-group__item']}`}
			{...props}
			ref={ref}
		>
			<RadixSelect.ItemText>{children}</RadixSelect.ItemText>
			<RadixSelect.ItemIndicator className={style['select-group__item__indicator']}>
				<CheckIcon />
			</RadixSelect.ItemIndicator>
		</RadixSelect.Item>
	);
}