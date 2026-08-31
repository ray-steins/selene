'use client'

import { neutralizeString } from "@/lib/utils/stringUtils";
import React, { useState } from "react"
import { BlankButton } from "../ui/buttons";
import { Tabs } from 'radix-ui';

import style from './container.module.scss'

export type TabProps = Record<string, {
  label: string,
  data: {
    name: string,
    component: React.ReactNode,
    preload?: boolean      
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

  return (
    <>
      <Tabs.Root defaultValue={defaultTabValue} 
        style={{
          height: '100%',
          overflow: 'hidden'
        }}
      >
        {dataValues.map((v, i) => {
          return (
            <React.Fragment key={`${v.label}-${i}`}>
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
                return (
                  <Tabs.Content 
                    key={`${data.name}-${i}`} 
                    value={neutralizeString(data.name)}

                    className={style['tab-content']}
                  >
                    { data.component }
                  </Tabs.Content>
                )
              })}
            </React.Fragment>
          )
        })}
      </Tabs.Root>
    </>
  )
}

// export type TabSwitchProps = {
//   name: string,
//   component: React.ReactNode,
//   preload?: boolean
// }[]

// export default function TabSwitch({
//   data
// }: {
//   data: TabSwitchProps
// }) {
//   const preloaded = [] as number[];
//   data.map((v, i) => {
//     if (v.preload) {
//       preloaded.push(i);
//     }
//   });

//   const [activeIndex, setActiveIndex] = useState(0);
//   const [visted, setVisited] = useState<Set<number>>(new Set([0, ...preloaded]));
  
//   const switchDiv = (i: number) => {
//     setActiveIndex(i);
//     setVisited(prev => new Set(prev).add(i))
//   }

//   return (
//     <>
//       <div>
//         {data.map((v, i) => (
//           <BlankButton
//             key={neutralizeString(v.name)}
//             onClick={() => switchDiv(i)}
//             aria-selected={i === activeIndex}

//             className={style['tab-trigger']}

//             type='button'
//           >
//             { v.name }
//           </BlankButton>
//         ))}
//       </div>
//       <>
//         {data.map((v, i) => (
//           visted.has(i) &&
//           <div
//             key={neutralizeString(v.name)}
//             className={style['tab-content']}
//             hidden={i !== activeIndex}
//           >
//             { v.component }
//           </div>
//         ))}
//       </>
//     </>
//   )
// }