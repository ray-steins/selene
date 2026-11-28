'use client';

import { BlankButton, GhostButton, PrimaryButton } from '@/components/ui/button';
import style from './navigation.module.scss';
import { LucideIcon, Plus, Settings } from 'lucide-react';
import { APP_NAVIGATION_ROUTES } from '@/constants/app';
import Tooltip from '@/components/ui/tooltip/tooltip';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import IconButton from '@/components/ui/button/special/icon';

function NavigationItem({
  link,
  active,
  icon,
  children
}: {
  link: string,
  active: boolean,
  icon: LucideIcon,
  children: React.ReactNode
}) {
  const iconFill = active ? 'var(--color-foreground)' : 'none';

  return (
    <li>
      <Tooltip text={children} contentProps={{ side: 'right' }}>
        <Link 
          href={link}
          className={`
            ${style[`link`]}
            ${active ? `${style['link--active']}`: ''}
          `}          
        >
          <IconButton
            icon={icon}
            iconProps={{ fill: iconFill }}
            className={`
              ${style['nav-button']}
              ${active ? `${style['nav-button--active']}` : ''}
            `}
          />
        </Link>
      </Tooltip>
    </li>
  )
}

export default function SidebarNavigation() {
  const currentPath = usePathname();

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  }; 

  return (
    <nav className={style['base']}>
      <div className={style['head']}>
        <Tooltip text='Add' contentProps={{ side: 'right' }}>
          <PrimaryButton className={style['head__add-button']}>
            <Plus className={style['head__add-button__icon']} />
          </PrimaryButton>          
        </Tooltip>
      </div>
      <div className={style['body']}>
        <ul className={style['body__nav-list']}>
          {Object.values(APP_NAVIGATION_ROUTES.dashboard).map((v, i) => {
            const activePath = Object.values(APP_NAVIGATION_ROUTES.dashboard)
              .map(v => v.path)
              .filter(p => isActive(p))
              .sort((a, b) => b.length - a.length)[0];

            return (
              <NavigationItem
                key={`${v.name}-${i}`} 
                link={v.path}
                active={v.path === activePath}
                icon={v.icon}
              >
                { v.name }
              </NavigationItem>
            )
          })}
        </ul>
      </div>
      <div className={style['foot']}>
        <IconButton 
          icon={Settings}
          tooltip='Settings'

          tooltipContentProps={{ side: 'right' }}

          className={style['nav-button']}
        />
      </div>
    </nav>
  )
}