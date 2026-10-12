import { redirect } from 'next/navigation';

import { getCurrentUserFromServer, getUserClasses } from '@/data/user';
import DashboardPageClient from './Dashboard';

export default async function Dashboard() {
  const currentUser = await getCurrentUserFromServer();
    
  const classes = await getUserClasses(currentUser!.id);
  if (!classes) redirect('/classes');

  const userAssignmentsFromClass = classes.flatMap(v => v.assignments);

  return (
    <DashboardPageClient assignments={userAssignmentsFromClass} />
  )
}