import { getCurrentUserFromServer, getUserClasses } from '@/data/user';
import { redirect } from 'next/navigation';

import Headbar from './components/layout/headbar/Headbar';
import Sidebar from './components/layout/sidebar/Sidebar';
import MainContents from './components/layout/mainContent/MainContents';

import style from './components/dashboard.module.scss';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const currentUser = await getCurrentUserFromServer();
    
  const classes = await getUserClasses(currentUser!.id);
  if (!classes) redirect('/classes');

  return (
    <div className={style['dashboard-wrapper']}>
      <Headbar />
      <section className={style['main-dashboard-contents-wrapper']} >
        <Sidebar userClasses={classes}/>
        <MainContents>
          { children }
        </MainContents>
      </section>
    </div>
  )
}