'use client'

import { TabStyleTypes, TabStyleTypesSlugs, TabProps, TabStyles } from "@/types/Tab";

import { neutralizeString } from "@/lib/utils/stringUtils";

import { CSSProperties, Fragment, useState } from "react";
import { Tabs } from 'radix-ui';
import { TabsList } from "radix-ui/tabs";

import style from './tab.module.scss';

function getStyleType(value: TabStyleTypes): TabStyleTypesSlugs {
  if (!value) return;
  return typeof value === 'string' ? 'class' : 'css';
}

export function Tab({ data }: { data: TabProps }) {
  const tabs = data.tabs;
  const firstTab = neutralizeString(tabs[0].name);

  const [active, setActive] = useState(firstTab);

  const styleTypes: Record<keyof TabStyles, TabStyleTypesSlugs> = {
    root: getStyleType(data.styles?.root),
    list: getStyleType(data.styles?.list)
  }

  return (
    <>
      <Tabs.Root 
        value={active} 
        onValueChange={setActive}

        className={`${styleTypes.root === 'class' ? data.styles?.root : ''}`}
        style={{
          height: '100%',
          overflow: 'hidden',
          ...(styleTypes.root === 'css' ? data.styles?.root as CSSProperties : undefined)
        }}
      >
        <Fragment>
          <TabsList
            aria-label={data.label}

            className={`
              ${style['tab-trigger-list']}
              ${styleTypes.list === 'class' ? data.styles?.list : ''}  
            `}

            style={styleTypes.list === 'css' ? data.styles?.list as CSSProperties : undefined}
          >
            {tabs.map((data, i) => {
              return (
                <Tabs.Trigger 
                  key={`${data.name}-${i}`}

                  value={neutralizeString(data.name)}
                  className={style['tab-trigger']}
                >
                  { data.name }
                </Tabs.Trigger>
              )
            })}            
          </TabsList>
          {tabs.map((data, i) => {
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
      </Tabs.Root>
    </>
  )
}