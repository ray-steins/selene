'use client';

import { AssignmentWithClass } from "@/lib/assignments";

import { Tab } from "@/components/containers/tab/Tab";
import { TabProps } from "@/types/Tab";

import DashboardAssignments from "./components/tabs/assignment/Assignment";
import DashboardClasses from "./components/tabs/classes/Classes";

import style from './dashboard.module.scss';

export default function DashboardPageClient({ assignments }: { assignments: AssignmentWithClass[] }) {
  const DashboardTabs: TabProps = {
    label: 'dashboard',
    tabs: [
      {
        name: 'Assignments',
        component: <DashboardAssignments assignments={assignments} />
      },
      {
        name: 'Classes',
        component: <DashboardClasses />
      }
    ],
    styles: {
      list: style['dashboard-tab-list'],
      root: style['dashboard-tab-container'],
      trigger: style['dashboard-tab-trigger']
    }
  }

  return (
    <Tab data={DashboardTabs} />
  )
}