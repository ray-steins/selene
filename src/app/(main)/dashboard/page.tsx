import { Tab, TabProps } from '@/components/containers/tab/Tab';
import DashboardAssignments from './components/tabs/assignment/Assignment';
import DashboardClasses from './components/tabs/classes/Classes';

import { redirect } from 'next/navigation';

import { getCurrentUserFromServer, getUserClasses } from '@/data/user';

export default async function Dashboard() {
  const currentUser = await getCurrentUserFromServer();
    
  const classes = await getUserClasses(currentUser!.id);
  if (!classes) redirect('/classes');

  const userAssignmentsFromClass = classes.flatMap(v => v.assignments);

  const DashboardTabs: TabProps = {
    dashboard: {
      label: 'dashboard',
      data: [
        {
          name: 'Assignments',
          component: <DashboardAssignments assignments={userAssignmentsFromClass} />
        },
        {
          name: 'Classes',
          component: <DashboardClasses />
        }
      ]
    }
  }

  return (
    <>
      <Tab data={DashboardTabs} />
    </>
  )
}