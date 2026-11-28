'use client';

import { AssignmentWithClass } from '@/lib/assignments';
import { titleCase } from '@/lib/utils/stringUtils';

import style from './assignment-tooltip.module.scss';
import { ROUTES } from '@/constants/app';
import Link from 'next/link';
import { fixDate } from '@/lib/utils/dateUtils';

export function AssignmentTooltip({
  data
}: {
  data: AssignmentWithClass
}) {
  return (
    <div className={style['assignment-tooltip']}>
      <div className={style['assignment-tooltip__body']}>
        <div className={style['assignment-tooltip__body__head']}>
          <span className={style['title']}>
            { data.title }
          </span>
          <span className={style['sub-title']}>
            {data.classes.map((v, i) => { 
              const display = `${v.name}${(i + 1) !== data.classes.length ? ',' : ''}`

              return (
                <Link 
                  key={v.shortId}
                  href={`${ROUTES.dashboard.classes}/${v.shortId}`}
                >
                  { display }
                </Link>
              ) 
            })}
          </span>
        </div>
        <div className={style['assignment-tooltip__body__main']}>
          <span className={style['title-3']}>Description</span>
          <span className={style['sub-title']}>
            { !data.description || data.description === '' ? 'None' : data.description}
          </span>
        </div>
      </div>
      <div className={style['assignment-tooltip__foot']}>
        <div className={style['assignment-tooltip__foot__left']}>
            <span className={style['sub-title']}>Due Date</span>
            <span className={style['title-2']}>{ fixDate(data.submissionDate) }</span>
        </div>
        <div className={style['assignment-tooltip__foot__right']}>
          <span className={style['sub-title']}>Status</span>
          <span className={style['title-2']}>{ titleCase(data.status) }</span>
        </div>
      </div>
    </div>
  )
}