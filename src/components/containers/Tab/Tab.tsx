'use client'

import { TabStyleTypes, TabStyleTypesSlugs, TabProps, TabStyles } from "@/types/Tab";

import { neutralizeString } from "@/lib/utils/stringUtils";

import { CSSProperties, Fragment, useState } from "react";
import { Tabs } from 'radix-ui';

import style from './tab.module.scss';

function getStyleType(value: TabStyleTypes): TabStyleTypesSlugs {
  if (!value) return;
  return typeof value === 'string' ? 'class' : 'css';
}

export function Tab({ data }: { data: TabProps }) {
  const tabs = data.tabs;
  if (!tabs[0]) return;

  const firstTab = neutralizeString(tabs[0].name);

  const [active, setActive] = useState(firstTab);

  const styleTypes: Record<keyof TabStyles, TabStyleTypesSlugs> = {
    root: getStyleType(data.styles?.root),
    list: getStyleType(data.styles?.list),
    trigger: getStyleType(data.styles?.trigger),
    contents: getStyleType(data.styles?.contents),
  }

  return (
    <>
      <Tabs.Root 
        value={active} 
        onValueChange={setActive}

        className={`${style['tab-root']} ${styleTypes.root === 'class' ? data.styles?.root : ''}`}
        style={{
          height: '100%',
          overflow: 'hidden',
          ...(styleTypes.root === 'css' ? data.styles?.root as CSSProperties : undefined)
        }}
      >
        <Fragment>
          <Tabs.List
            aria-label={data.label}

            className={`
              ${style['tab-trigger-list']}
              ${styleTypes.list === 'class' ? data.styles?.list : ''}  
            `}

            style={styleTypes.list === 'css' ? data.styles?.list as CSSProperties : undefined}
          >
            {tabs.map((item, i) => {
              return (
                <Tabs.Trigger 
                  key={`${item.name}-${i}`}

                  value={neutralizeString(item.name)}
                  className={`
                    ${style['tab-trigger']}
                    ${styleTypes.trigger === 'class' ? data.styles?.trigger : ''}  
                  `}

                  style={styleTypes.trigger === 'css' ? data.styles?.trigger as CSSProperties : undefined}
                >
                  { item.name }
                </Tabs.Trigger>
              )
            })}            
          </Tabs.List>
          {tabs.map((item, i) => {
            const neutralizedValue = neutralizeString(item.name);

            const styles = {
              ...(styleTypes.contents === 'css' ? data.styles?.contents as CSSProperties : undefined)
            }

            return (
              <Tabs.Content 
                key={`${item.name}-${i}`} 
                value={neutralizedValue}

                className={`
                  ${style['tab-content']}
                  ${styleTypes.contents === 'class' ? data.styles?.contents : ''}  
                `}

                style={styles}
                {...(item.force && { 
                  forceMount: true,
                  style: {
                    ...styles,
                    display: `${active === neutralizedValue ? 'block' : 'none'}`,
                  }
                })}
              >
                { item.component }
              </Tabs.Content>
            )
          })}          
        </Fragment>
      </Tabs.Root>
    </>
  )
}