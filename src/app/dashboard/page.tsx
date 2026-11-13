import { redirect } from 'next/navigation';

import { requireUser } from '@/data/user';
import DashboardPageClient from './Dashboard';
import { getUserClasses } from '@/data/class/class';
import { ExpectedError } from '@/lib/errors';

export default async function Dashboard() {
  const currentUser = await requireUser();
    
  const res = await getUserClasses({ userId: currentUser.id });
  if (!res.success) throw new ExpectedError(res.message);

  const classes = res.data;
  if (!classes) redirect('/classes');

  const userAssignmentsFromClass = classes.flatMap(v => v.assignments);

  return (
    <DashboardPageClient 
      assignments={userAssignmentsFromClass}
    />
  )
}