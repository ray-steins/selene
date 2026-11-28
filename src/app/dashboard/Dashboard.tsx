'use client';

import { AssignmentWithClass } from "@/lib/assignments";

import { Tab } from "@/components/containers/tab/Tab";
import { TabProps } from "@/types/Tab";

import DashboardAssignments from "./components/tabs/assignment/Assignment";
import DashboardClasses from "./components/tabs/classes/Classes";

import style from './dashboard.module.scss';
import { WholeButtons } from "@/components/containers/tab/styles/tabStyles";

export default function DashboardPageClient({ assignments }: { assignments: AssignmentWithClass[] }) {
  const DashboardTabs: TabProps = {
    label: 'Dashboard Tabs',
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
    styles: WholeButtons
  }

  return (
    <Tab data={DashboardTabs} />
  )
}