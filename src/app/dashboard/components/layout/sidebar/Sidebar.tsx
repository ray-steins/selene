'use client';

import { usePathname } from "next/navigation";
import type { Class } from "@/generated/prisma/client";

import { APP_NAVIGATION_ROUTES, ROUTES } from "@/constants/app";

import style from './sidebar.module.scss';
import { EllipsisVertical, LucideIcon, Plus } from "lucide-react";
import { BlankButton, PrimaryButton } from "@/components/ui/button";

import Image from "next/image";
import Link from "next/link";
import Tooltip from "@/components/ui/tooltip/tooltip";

function Item({
  children,
  active,
  icon,
  link
}: {
  children: React.ReactNode,
  active?: boolean,
  icon: LucideIcon
  link: string
} & React.ComponentProps<'li'>) {
  const Icon = icon;
  const iconFill = active ? 'var(--color-foreground)' : 'none';

  return (
    <li>
      <Link href={link}
        className={`
          ${style[`link`]}
          ${active ? `${style['link--active']}`: ''}
        `}
      >
        <div className={style['link__content-wrapper']}>
          <Icon fill={iconFill} />
          <span>{ children }</span>
        </div>
      </Link>
    </li>
  )
}

export default function Sidebar({ userClasses }: { userClasses: Class[] }) {
  const currentPath = usePathname();

  const isActive = (path: string) => {
    if (path === '/') return currentPath === '/';
    return currentPath === path || currentPath.startsWith(`${path}/`);
  }; 

  return (
    <nav className={style['sidebar-wrapper']}>
      <div className={style['sidebar']}>
        <div className={style['sidebar__head']}>
          <Link href={ROUTES.dashboard.base}>
            <Image 
              src='/images/brand/Selene.svg'
              alt='Selene Word Logo'
              
              width={0}
              height={0}

              className={style['sidebar__head__logo']}
            />
          </Link>
        </div>
        <div className={style['sidebar__body']}>
          <div className={style['sidebar__body__main']}>
            <div className={style['sidebar__body__main__new-item']}>
              <Tooltip text='New'>
                <PrimaryButton>
                  <Plus />
                </PrimaryButton>
              </Tooltip>
            </div>
            <ul className={style['sidebar__body__main__nav-list']}>
              {Object.values(APP_NAVIGATION_ROUTES.dashboard).map((v, i) => {
                const activePath = Object.values(APP_NAVIGATION_ROUTES.dashboard)
                  .map(v => v.path)
                  .filter(p => isActive(p))
                  .sort((a, b) => b.length - a.length)[0];

                return (
                  <Item
                    key={`${v.name}-${i}`} 
                    link={v.path}
                    active={v.path === activePath}
                    icon={v.icon}
                  >
                    { v.name }
                  </Item>
                )
              })}
            </ul>
          </div>
          <div className={style['sidebar__body__foot']}>
            <div className={style['sidebar__body__foot__account']}>
              
            </div>
            <div className={style['sidebar__body__foot__settings']}>
              <BlankButton>
                <EllipsisVertical className={style['sidebar__body__foot__settings__icon']} />
              </BlankButton>
            </div>
          </div>
        </div>
      </div>
    </nav>
  )
}