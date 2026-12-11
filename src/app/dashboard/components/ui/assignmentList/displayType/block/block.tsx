'use client';

import style from './block.module.scss';
import { AssignmentWithClass } from '@/lib/assignments';
import Link from 'next/link';
import { ROUTES } from '@/constants/app';
import { fixDate } from '@/lib/utils/dateUtils';
import { AssignmentStatusMap } from '@/constants/assignments';

function Block({ data }: { data: AssignmentWithClass }) {
  const classes = data.classes.map((v, i) => `${v.name}${(i + 1) !== data.classes.length ? ', ' : ''}`);
  const status = AssignmentStatusMap[data.status].label;

  return (
    <li className={style['block-wrapper']}>
      <Link href={`${ROUTES.dashboard.assignments}/${data.shortId}`} className={style['block']}>
        <div className={style['block__left']}>
          <div className={style['block__left__head']}>
            <span className={style['title']}>{ data.title }</span>
            <div>
              {classes.map((v, i) => (
                <span key={`${v}-${i}`}>{ v }</span>
              ))}
            </div>
          </div>
          <div className={style['block__left__foot']}>
            <span className={style['minor']}>Due date</span>
            <span className={style['title-2']}>{ fixDate(data.submissionDate) }</span>
          </div>
        </div>
        <div className={style['block__right']}>
          <span className={style['minor']}>Status</span>
          <span className={style['title-2']}>{ status }</span>
        </div>
      </Link>
    </li>
  )
}

export default function BlockAssignmentList({ assignments }: { assignments: AssignmentWithClass[] }) {
  return (
    <ul className={style['block-list']}>
      {assignments.map(v => {
        return (
          <Block
            key={v.shortId} 
            data={v}
          />
        )
      })}
    </ul>
  )
}