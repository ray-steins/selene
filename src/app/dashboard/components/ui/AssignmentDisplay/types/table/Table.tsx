import { AssignmentListProps } from "../../AssignmentDisplay";
import Link from "next/link";

import { fixDate } from "@/lib/utils/dateUtils";
import { capitalize } from "@/lib/utils/stringUtils";
import { ROUTES } from "@/constants/app";
import { AssignmentMappedTypes, AssignmentStatusColors } from "@/lib/assignments";

import style from './table.module.scss';
import assignmentDisplayStyle from '../../assignment-display.module.scss';

export function AssignmentListTable({
  assignments,
  limit,
  showStatus,
}: AssignmentListProps) {
  return (
    <>
      {assignments.length >= 1 ? (
        <table className={style['assignment-table']}>
          <thead>
            <tr>
              <th>#</th>
              <th>Title</th>
              <th>Class(es)</th>
              <th>Type</th>
              <th>Submission Date</th>
              { showStatus && <th>Status</th> }
            </tr>
          </thead>
          <tbody>
            {assignments.map((v, i) => {
              if (limit && limit <= i) return;

              const index = i + 1;
              const submissionDate = v.submissionDate ? fixDate(v.submissionDate) : 'Unspecified.';
              const classes = v.classes ? v.classes.map(c => `${c.name}${v.classes.length <= 1 ? '' : ', '}`) : 'Unspecified';
              const link = `${ROUTES.dashboard.assignments}/${v.slug}`;

              const Row = () => (
                <tr>
                  <td>{ index }</td>
                  <td>{ v.title }</td>
                  <td>{ classes }</td>
                  <td>{ AssignmentMappedTypes[v.type] }</td>
                  <td>{ submissionDate }</td>
                  { showStatus && 
                    <td>
                      <div
                        style={{
                          display: 'flex',
                          alignItems: 'center',
                          gap: 'var(--unit-4px)'
                        }}
                      >
                        <div
                          style={{
                            width: '1em',
                            aspectRatio: 1,

                            backgroundColor: `${AssignmentStatusColors[v.status]}`,
                            borderRadius: '999px'
                          }}
                        />
                        <span> { capitalize(v.status) }</span>
                      </div>
                      
                    </td> 
                  }
                  <td className={style['row-link-wrapper']}>
                    <Link href={link} className={style['row-link']}/>
                  </td>
                </tr>
              )

              return (
                <Row key={`${v}-${i}`}/>
              )
            })}   
          </tbody>
        </table>
      ): (
        <div 
          className={assignmentDisplayStyle['assignment-display-container__wrapper__no-assignment']}
        >
          <span 
            className={assignmentDisplayStyle['assignment-display-container__wrapper__no-assignment__text']}
          >
            No assignments.
          </span>
        </div>
      )}
    </>
  )  
}