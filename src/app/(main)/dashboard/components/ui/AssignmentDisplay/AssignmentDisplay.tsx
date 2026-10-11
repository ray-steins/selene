import style from './assignment-display.module.scss'; 

import { DashboardItemListDisplayType } from "@/types/UI";
import { Tab, TabProps } from '@/components/containers/tab/Tab';
import { AssignmentWithClass } from '@/lib/assignments';
import DashboardContainer from '../dashboardContainer/DashboardContainer';

import { AssignmentListTable } from './types/table/Table';

export type AssignmentListProps = {
  assignments: AssignmentWithClass[],
  title?: string,
  limit?: number,
  showStatus?: boolean
}

export type AssignmentTabData = {
  name: string,
  assignments: AssignmentWithClass[]
}

type WithTab = {
  tab: boolean
  assignmentTabs: AssignmentTabData[]
  assignments?: never
}

type WithoutTab = {
  tab?: never,
  assignmentTabs?: never,
  assignments: AssignmentWithClass[]
}

export type AssignmentDisplayProps = (WithTab | WithoutTab) & {
  limit?: number,
  displayType?: DashboardItemListDisplayType
  tab?: boolean
  title?: string
  showStatus?: boolean
  contain?: boolean
}

export function AssignmentDisplay({ 
  assignments,
  tab,
  limit,
  assignmentTabs,
  showStatus,
  displayType = 'table',
  title,
  contain=true
}: AssignmentDisplayProps) {
  const componentDisplay: Record<DashboardItemListDisplayType, React.ComponentType<AssignmentListProps>> = {
    table: AssignmentListTable
  }

  const Comp = componentDisplay[displayType];

  const DisplayComponent = ({ assignments }: AssignmentListProps) => {
    if (contain) {
      return (
        <div className={style['assignment-display-container__wrapper']}>
          <Comp 
            assignments={assignments}
            title={title}
            limit={limit}
            showStatus={showStatus}
          />
        </div>
      )
    }

    return (
      <Comp 
        assignments={assignments}
        title={title}
        limit={limit}
        showStatus={showStatus}
      />
    )
  };

  const ComponentToDisplay = () => {
    if (tab && assignmentTabs) {
      const AssignmentTabData = assignmentTabs!.map(v => {
        return {
          name: v.name,
          component: <DisplayComponent assignments={v.assignments} showStatus={showStatus}/>
        }
      });

      const TabsData: TabProps = {
        assignments: {
          label: 'Assignments',
          data: AssignmentTabData
        }
      }

      return <Tab data={TabsData}/>
    } else {
      return (
        <DisplayComponent 
          title={title}
          assignments={assignments!}
        />
      )
    }
  }

  return (
    <DashboardContainer title={title} className={style['assignment-display-container']}>
      <ComponentToDisplay />
    </DashboardContainer>
  )
}