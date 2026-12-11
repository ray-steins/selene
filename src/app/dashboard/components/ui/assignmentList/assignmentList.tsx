'use client';

import { Assignment } from '@/generated/prisma';
import style from './assignment-list.module.scss';
import TableAssignmentList from './displayType/table/table';
import { JSX } from 'react';
import BlockAssignmentList from './displayType/block/block';
import { AssignmentWithClass } from '@/lib/assignments';

type AssignmentListDisplayTypes = 'table' | 'block';

const AssignmentListDisplayComponents: Record<AssignmentListDisplayTypes, 
  ({ assignments }: { assignments: AssignmentWithClass[] }) => JSX.Element
> = {
  table: TableAssignmentList,
  block: BlockAssignmentList
}

export default function AssignmentList({
  assignments,
  type = 'table',
}: {
  assignments: AssignmentWithClass[]
  type?: AssignmentListDisplayTypes
}) {
  const Component = AssignmentListDisplayComponents[type];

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
          <Component assignments={assignments}/>
        )
      }
    </div>
  )
}