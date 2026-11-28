import { requireUser } from '@/data/user';
import { redirect } from 'next/navigation';

import Sidebar from './components/layout/sidebar/Sidebar';
import MainContents from './components/layout/mainContent/MainContents';

import style from './dashboard.module.scss';
import { getUserClasses } from '@/data/class/class';
import SidebarNavigation from './components/layout/sidebar/navigation/SidebarNavigation';

export default async function DashboardLayout({ children }: { children: React.ReactNode }) {
  const currentUser = await requireUser();

  const res = await getUserClasses({ userId: currentUser.id });
  if (!res.success) throw new Error(res.message);

  if (!res.data || res.data.length === 0) redirect('/classes');

  return (
    <section className={style['dashboard-wrapper']} >
      <SidebarNavigation />
      <MainContents>
        { children }
      </MainContents>
    </section>
  )
}