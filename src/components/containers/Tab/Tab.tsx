'use client'

import { neutralizeString } from "@/lib/utils/stringUtils";
import { Fragment, useState } from "react"
import { Tabs } from 'radix-ui';

import style from './tab.module.scss';

export type TabProps = Record<string, {
  label: string,
  data: {
    name: string,
    component: React.ReactNode,
    force?: boolean
  }[]
}>

function getFirstTabValue(data: TabProps): string | undefined {
  const firstGroup = Object.values(data)[0];
  const firstTab = firstGroup?.data?.[0];
  return firstTab ? neutralizeString(firstTab.name) : undefined;
}

export function Tab({ data }: { data: TabProps }) {
  const dataValues = Object.values(data);
  const defaultTabValue = getFirstTabValue(data);

  const [active, setActive] = useState(defaultTabValue);

  return (
    <>
      <Tabs.Root 
        value={active} 
        onValueChange={setActive}

        style={{
          height: '100%',
          overflow: 'hidden'
        }}
      >
        {dataValues.map((v, i) => {
          return (
            <Fragment key={`${v.label}-${i}`}>
              <Tabs.List 
                key={`${v.label}-${i}`} 
                aria-label={v.label}

                className={style['tab-trigger-list']}
              >
                {v.data.map((data, i) => {
                  return (
                    <Tabs.Trigger 
                      key={`${data.name}-${i}`}

                      value={neutralizeString(data.name)}
                      className={style['tab-trigger']}
                    >
                      { data.name }
                    </Tabs.Trigger>
                  )
                }) }
              </Tabs.List>
              {v.data.map((data, i) => {
                const neutralizedValue = neutralizeString(data.name);

                return (
                  <Tabs.Content 
                    key={`${data.name}-${i}`} 
                    value={neutralizedValue}

                    className={style['tab-content']}
                    {...(data.force && { 
                      forceMount: true,
                      style: {display: `${active === neutralizedValue ? 'block' : 'none'}`}
                    })}
                  >
                    { data.component }
                  </Tabs.Content>
                )
              })}
            </Fragment>
          )
        })}
      </Tabs.Root>
    </>
  )
}