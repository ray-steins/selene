'use client';

import { PrimaryButton } from '@/components/ui/button';
import Image from 'next/image';
import style from './headbar.module.scss';
import { ROUTES } from '@/constants/app';
import Link from 'next/link';

export default function Headbar() {
  return (
    <header className={style['base']}>
      <div className={style['base__left']}>
        <div className={style['base__left__app_title']}>
          <Image 
            src='/images/brand/Selene.svg'
            alt='Selene Word Logo'
            
            width={0}
            height={0}

            className={style['base__left__app_title__logo']}
          />
        </div>
      </div>
      <div className={style['base__right']}>
        <div className={style['base__right__actions']}>
          <Link href={ROUTES.auth.signin}>Log In</Link>
          <Link href={ROUTES.auth.signup}>
            <PrimaryButton >Get Started</PrimaryButton>
          </Link>
        </div>
      </div>
    </header>
  )
}