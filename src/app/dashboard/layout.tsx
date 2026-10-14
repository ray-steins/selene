import { getCurrentUserFromServer, getUserClasses } from '@/data/user';
import { redirect } from 'next/navigation';

import Sidebar from './components/layout/sidebar/Sidebar';
import MainContents from './components/layout/mainContent/MainContents';

import style from './dashboard.module.scss';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const currentUser = await getCurrentUserFromServer();
    
  const classes = await getUserClasses(currentUser!.id);
  if (!classes) redirect('/classes');

  return (
    <section className={style['dashboard-wrapper']} >
      <Sidebar userClasses={classes}/>
      <MainContents>
        { children }
      </MainContents>
    </section>
  )
}