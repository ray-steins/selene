import { requireUser } from '@/data/user';
import { redirect } from 'next/navigation';

import Sidebar from './components/layout/sidebar/Sidebar';
import MainContents from './components/layout/mainContent/MainContents';

import style from './dashboard.module.scss';
import { getUserClasses } from '@/data/class';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const currentUser = await requireUser();
    
  const classes = await getUserClasses({ userId: currentUser.id });
  if (!classes) redirect('/classes');

  return (
    <section className={style['dashboard-wrapper']} >
      <Sidebar userClasses={classes.data!}/>
      <MainContents>
        { children }
      </MainContents>
    </section>
  )
}