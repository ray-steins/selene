'use client';

import Tooltip from '@/components/ui/tooltip/tooltip';
import style from './table.module.scss';
import { AssignmentWithClass } from '@/lib/assignments';
import { fixDate } from '@/lib/utils/dateUtils';
import Link from 'next/link';
import { ROUTES } from '@/constants/app';

export default function TableAssignmentList({
  assignments
}: {
  assignments: AssignmentWithClass[]
}) {
  const AssignmentDetails = {
    title: 'Title',
    class: 'Class',
    submissionDate: 'Submission Date',
  } satisfies Record<keyof AssignmentWithClass & { class: string }, string>;

  return (
    <>
      <table className={style['table']}>
        <thead className={style['table__head']}>
          <tr className={style['table__head__row']}>
            {/** This specfic <th /> is for the link wrapper */}
            <th style={{ width: '0%' }}/>
            <th className={style['index']}>#</th>
            {Object.values(AssignmentDetails).map((v, i) => {
              return (
                <th key={`${i}`}>
                  { v }
                </th>
              )
            })}
          </tr>
        </thead>
        <tbody className={style['table__body']}>
          {assignments.map((data, assignmentIndex) => {
            const parsedClass = `${data.classes[0].name ?? 'Unknown class'}`;

            const parsedData: Record<keyof typeof AssignmentDetails, string> = {
              title: data.title,
              class: parsedClass,
              submissionDate: fixDate(data.submissionDate)
            }

            return (
              <Tooltip
                key={`${data.slug}`}
                text='Test'
              >
                <tr className={style['table__body__row']}>
                  <td className={style['table__body__row__link-wrapper']}>
                    <Link 
                      href={`${ROUTES.dashboard.assignments}/${data.slug}`} 

                      className={style['table__body__row__link-wrapper__link']}
                    />
                  </td>                  
                  <td className={style['index']}>{ assignmentIndex + 1 }</td>
                  {Object.keys(AssignmentDetails).map((v, i) => {
                    const value = parsedData[v as keyof typeof AssignmentDetails];

                    return (
                      <td 
                        key={`${v}-${i}`}

                        className={style['tabe__body__row__main-data']}
                      >
                        { value }
                      </td>
                    )
                  })}
                </tr>
              </Tooltip>
            )
          })}
        </tbody>
      </table>
    </>
  )
}