'use client';

import { DashboardMinorContainer } from "../../ui/dashboardContainer/DashboardContainer";

import { AssignmentWithClass, filterAssignmentOnDue, filterAssignmentOnStatus } from "@/lib/assignments";

import style from './assignment.module.scss';
import { AssignmentStatus } from "@/generated/prisma";
import { AssignmentStatusMap } from "@/constants/assignments";

function AssignmentStatusCount({
  assignments,
  status
}: {
  assignments: AssignmentWithClass[],
  status: AssignmentStatus
}) {
  const statusData = AssignmentStatusMap[status];
  const filtered = assignments.filter(v => v.status === status);

  return (
    <DashboardMinorContainer
      title={statusData.label}
      icon={statusData.icon}
    >
      <div className={style['data']}>
        { !filtered || filtered.length !== 0 ?
          (
            <>
              <span className={style['data__main']}>{ filtered.length }</span>/                
              <span>{ assignments.length }</span>
            </>
          )
            :
          (
            <>
              <span className={style['data__main']}>None</span>                  
            </>
          )
        }              
      </div>
    </DashboardMinorContainer>
  )
}

export default function DashboardAssignments({
  assignments,
}: {
  assignments: AssignmentWithClass[]
}) {
  const sortedAssignments = assignments.sort((a, b) => a.submissionDate.getTime() - b.submissionDate.getTime());

  const filteredAssignmentsOnStatus = {
    recent: filterAssignmentOnStatus(sortedAssignments, 'recent'),
    pastdue: filterAssignmentOnStatus(sortedAssignments, 'past-due'),
    completed: filterAssignmentOnStatus(sortedAssignments, 'completed')
  }

  const filteredAssignmentsOnDate = {
    today: filterAssignmentOnDue(sortedAssignments, 'day'),
    tomorrow: filterAssignmentOnDue(sortedAssignments, 'tomorrow'),
    week: filterAssignmentOnDue(sortedAssignments, 'week'),
    month: filterAssignmentOnDue(sortedAssignments, 'month'),
  }

  return (
    <div className={style['assignment-lists-wrapper']}>
      <div className={`${style['assignment-lists-wrapper__main']} ${style['section']}`}>
        <section className={style['assignment-lists-wrapper__main__upper']}>
          {(Object.keys(AssignmentStatusMap) as AssignmentStatus[]).map((v, i) => {
            return (
              <AssignmentStatusCount
                key={`${v}-${i}`}

                assignments={sortedAssignments} 
                status={v}
              />
            )
          })}                   
        </section>
      </div>
    </div>
  )
}