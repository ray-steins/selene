'use client';

import DashboardContainer, { DashboardMinorContainer } from "../../ui/dashboardContainer/DashboardContainer";

import { AssignmentWithClass, filterAssignmentOnDue } from "@/lib/assignments";

import style from './assignment.module.scss';
import { AssignmentStatus } from "@/generated/prisma/client";
import { AssignmentStatusMap } from "@/constants/assignments";
import AssignmentList from "../../ui/assignmentList/assignmentList";
import { convertCamel } from "@/lib/utils/stringUtils";
import { TabProps } from "@/types/Tab";
import { Tab } from "@/components/containers/tab/Tab";
import { WholeButtons } from "@/components/containers/tab/styles/tabStyles";
import { Months } from "@/constants/date";
import { CartesianGrid, Line, LineChart, Pie, PieChart, Tooltip, XAxis, YAxis } from 'recharts';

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

function AssignmentDonutChart({ assignments }: { assignments: AssignmentWithClass[] }) {
  const StatusData = (Object.keys(AssignmentStatusMap) as AssignmentStatus[]).map(status => ({
    name: AssignmentStatusMap[status].label,
    amt: assignments.filter(assignment => assignment.status === status).length,
    fill: AssignmentStatusMap[status].color
  }));

  return (
    <div className={style['assignment-chart']}>
      <PieChart style={{ width: '100%', height: '100%' }}>
        <Pie 
          data={StatusData}
          dataKey='amt'

          innerRadius={20}
          paddingAngle={0}

          stroke="none"
        />
        <Tooltip />
      </PieChart>
    </div>
  )
}

function AssignmentGraph({ assignments }: { assignments: AssignmentWithClass[] }) {
  const GraphMonths = Months.map(v => v.slice(0, 3));

  const GraphDataMonths = GraphMonths.map((month, monthIndex) => {
    const filteredAssignments = assignments.filter(v => v.submissionDate.getMonth() === monthIndex)

    return { name: month, amt: filteredAssignments.length };
  });  

  return (
    <div className={style['assignment-graph']}>
      <LineChart 
        style={{ 
          width: '100%', 
          height: '100%', 
          maxWidth: 600 
        }}
        data={GraphDataMonths}

        responsive 
      >
        <CartesianGrid strokeDasharray="4 4" />
        <Line 
          dataKey='amt' 
          strokeWidth={2}
          stroke='var(--color-primary)'
          dot={{ fill: 'var(--color-primary)', r: 1.5 }} 
        />
        <XAxis dataKey="name" />
        <YAxis />
        <Tooltip />
      </LineChart>
    </div>
  )
}

export default function DashboardAssignments({
  assignments,
}: {
  assignments: AssignmentWithClass[]
}) {
  const sortedAssignments = assignments.sort((a, b) => a.submissionDate.getTime() - b.submissionDate.getTime());
  
  const filteredAssignmentsOnDate = {
    today: filterAssignmentOnDue(sortedAssignments, 'day'),
    tomorrow: filterAssignmentOnDue(sortedAssignments, 'tomorrow'),
    week: filterAssignmentOnDue(sortedAssignments, 'week'),
    month: filterAssignmentOnDue(sortedAssignments, 'month'),
  }

  const UpcomingAssignmentsTabs: TabProps = {
    label: 'Upcoming assignments',
    tabs: Object.entries(filteredAssignmentsOnDate).map(([k, assignments]) => {
      const tabName = convertCamel(k);
      
      return {
        name: tabName,
        component: <AssignmentList assignments={assignments}/>
      }
    }),
    styles: WholeButtons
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
        <section className={style['assignment-lists-wrapper__main__body']}>
          <div className={style['assignment-lists-wrapper__main__body__minor-grids']}>
            <div className={style['assignment-lists-wrapper__main__body__minor-grids__head']}>
              <DashboardMinorContainer title='Assignments chart'>
                <AssignmentDonutChart assignments={assignments}/>
              </DashboardMinorContainer>
              <DashboardMinorContainer title='Assignment'>

              </DashboardMinorContainer>
            </div>
            <DashboardMinorContainer 
              title='Assignments graph'
              className={style['assignment-lists-wrapper__main__body__minor-grids__foot']} 
            >
              <AssignmentGraph assignments={assignments}/>
            </DashboardMinorContainer>
          </div>
          <DashboardContainer title='Upcoming assignments'>
            <Tab data={UpcomingAssignmentsTabs}/>
          </DashboardContainer>
        </section>
      </div>
    </div>
  )
}