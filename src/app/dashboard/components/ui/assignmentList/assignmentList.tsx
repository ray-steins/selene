'use client';

import { Assignment } from '@/generated/prisma';
import style from './assignment-list.module.scss';

export default function AssignmentList({
  assignments
}: {
  assignments: Assignment[]
}) {
  return (
    <div className={style['container']}>
      {!assignments || assignments.length === 0 ? 
        (
          <div>
            <span>No assignments</span>
          </div>
        ) 
      : 
        (
          <ol>
            {assignments.map(v => {
              return (
                <li key={v.id}>
                  {v.title}
                </li>
              )
            })}
          </ol>
        )
      }
    </div>
  )
}