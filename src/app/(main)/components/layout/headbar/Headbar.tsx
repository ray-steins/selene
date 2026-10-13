'use client';

import { BlankButton, PrimaryButton } from '@/components/ui/button';
import Image from 'next/image';
import style from './headbar.module.scss';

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

            quality={100}

            className={style['base__left__app_title__logo']}
          />
        </div>
      </div>
      <div className={style['base__right']}>
        <div className={style['base__right__actions']}>
          <BlankButton>Log in</BlankButton>
          <PrimaryButton>Get Started</PrimaryButton>
        </div>
      </div>
    </header>
  )
}