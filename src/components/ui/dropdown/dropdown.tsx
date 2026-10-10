'use client';

import { DropdownMenu as RadixDropdown } from "radix-ui";

import style from './dropdown.module.scss';
import { CheckIcon, ChevronRightIcon, DotFilledIcon } from "@radix-ui/react-icons";
import { useState } from "react";
import { neutralizeString } from "@/lib/utils/stringUtils";
import { extreactRadioGroups, extractCheckboxes, countTypes } from "@/lib/utils/dropdown";

import { DropdownConfig, DropdownItemProps } from "@/types/Dropdown";

function DropdownItem({
  data,
  checklist,
  index,
  groupCount,
  toggledRadioList,
  setChecklist,
  setToggledRadioList
}: {
  data: DropdownItemProps,
  index: number,
  groupCount: number,
  checklist: Record<string, boolean>,
  toggledRadioList: Record<string, string>,
  setChecklist: React.Dispatch<React.SetStateAction<Record<string, boolean>>>,
  setToggledRadioList: React.Dispatch<React.SetStateAction<Record<string, string>>>
}) {
  const Item = ({ data }: { data: DropdownItemProps }) => {
    return (
      <DropdownItem 
        data={data}

        checklist={checklist}
        toggledRadioList={toggledRadioList}

        setChecklist={setChecklist}
        setToggledRadioList={setToggledRadioList}
        
        index={index}
        groupCount={groupCount}
      />
    )
  }

  switch (data.type) {
    case 'group': {
      console.log(data.label, index, groupCount);

      return (
        <>
          {
            groupCount >= 2 && index !== 0 ? 
            <RadixDropdown.Separator 
              style={{
                width: '100%', 
                height: '1px', 
                backgroundColor: 'var(--color-mute-half)'
              }}
            /> 
          :
            <></>
          }
          <div className={style['group']}>
            {data.label ? (
                <RadixDropdown.Label className={style['group__label']}>
                  { data.label }
                </RadixDropdown.Label>
              ): null 
            }
            <RadixDropdown.Group>
              {Object.entries(data.items).map(([key, item]) => {
                return (
                  <Item key={key} data={item}/>
                )
              })}
            </RadixDropdown.Group>
          </div>        
        </>
      )
    }
    case 'sub':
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
              {Object.entries(data.items).map(([key, item]) => (
                <Item key={key} data={item}/>
              ))}
            </RadixDropdown.SubContent>
          </RadixDropdown.Portal>
        </RadixDropdown.Sub>          
      );
    case 'radio-group':
      return (
        <div className={style['group']}>
          {data.label ? (
            <RadixDropdown.Label className={style['group__label']}>
              { data.label }
            </RadixDropdown.Label>
          ) : null}
          <RadixDropdown.RadioGroup
            value={toggledRadioList[data.id]}
            onValueChange={(value: string) => {
              setToggledRadioList(prev => ({...prev, [data.id]: value}))
            }}
          >
            {Object.entries(data.items).map(([key, item]) => {
              return item.value ? (
                <RadixDropdown.RadioItem 
                  key={key} 
                  value={item.value}

                  className={style['item']}
                >
                  <RadixDropdown.ItemIndicator>
                    <DotFilledIcon />
                  </RadixDropdown.ItemIndicator>
                  { item.label }
                </RadixDropdown.RadioItem>
              ) : null
            })}
          </RadixDropdown.RadioGroup>
        </div>
      );
    case 'checkbox':
      const id = data.id ?? neutralizeString(data.value)
      const checkedValue = checklist[id];

      return (
        <RadixDropdown.CheckboxItem 
          className={style['item']}

          checked={checkedValue}
          onCheckedChange={(checked: boolean) => {
            setChecklist(prev => ({ ...prev, [id]: checked }));
          }}
        >
          <RadixDropdown.ItemIndicator>
            <CheckIcon />
          </RadixDropdown.ItemIndicator>
          { data.label }
        </RadixDropdown.CheckboxItem>
      )
    default:
      return (
        <RadixDropdown.Item     
          onSelect={data.action}
          className={style['item']}

          {...data.props}
        >
          { data.label }
        </RadixDropdown.Item>
      );
  }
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
  config: DropdownConfig,
}) {
  const [checklist, setChecklist] = useState<Record<string, boolean>>(extractCheckboxes(config));
  const [toggledRadioList, setToggledRadioList] = useState<Record<string, string>>(extreactRadioGroups(config));

  const groupCount = countTypes(config, 'group');

  return (
    <>  
      <RadixDropdown.Root>
        { children }
        
        <RadixDropdown.Portal>
          <RadixDropdown.Content className={style['content']} sideOffset={6}>
            {config
              ? Object.values(config).map((v, i) => (
                  <DropdownItem 
                    key={`${v.label}${i}`} 
                    data={v}

                    checklist={checklist}
                    toggledRadioList={toggledRadioList}

                    setChecklist={setChecklist}
                    setToggledRadioList={setToggledRadioList}

                    index={i}
                    groupCount={groupCount}
                  />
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