import { redirect } from 'next/navigation';

import { requireUser } from '@/data/user';
import DashboardPageClient from './Dashboard';
import { getUserClasses } from '@/data/class';

export default async function Dashboard() {
  const currentUser = await requireUser();
    
  const classes = await getUserClasses({ userId: currentUser.id });
  if (!classes) redirect('/classes');

  const userAssignmentsFromClass = classes.data!.flatMap(v => v.assignments);

  return (
    <DashboardPageClient assignments={userAssignmentsFromClass} />
  )
}