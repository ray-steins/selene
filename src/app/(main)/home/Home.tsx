'use client';

import Image from 'next/image';

import { PrimaryButton } from '@/components/ui/button';
import style from './home.module.scss';
import { ArrowRightIcon } from '@radix-ui/react-icons';
import Link from 'next/link';
import { ROUTES } from '@/configs/app';

export default function HomePageClient() {
  return (
    <div className={style['section-container']}>
      <section 
        id='hero'
        className={style['section-container__hero']}
      >
        <div className={style['section-container__hero__welcome']}>
          <div className={style['section-container__hero__welcome__message']}>
            <div className={style['section-container__hero__welcome__message__title']}>
              <span
                className={style['section-container__hero__welcome__message__title__sub']}
              >
                Welcome to
              </span>
              <div className={style['section-container__hero__welcome__message__title__primary']}>
                <Image 
                  src='/images/brand/Selene.svg'
                  alt='Selene Title'
                  width={0}
                  height={0}

                  quality={100}

                  className={style['section-container__hero__welcome__message__title__primary__logo']}
                />
              </div>
            </div>
            <div className={style['section-container__hero__welcome__message__caption']}>
              <p>
                Never miss another deadline. Organize assignments, manage projects, and keep your semester under control.
              </p>
            </div>
          </div>
          <div className={style['section-container__hero__welcome__cta']}>
            <Link href={ROUTES.auth.signup}>
              <PrimaryButton 
                className={style['section-container__hero__welcome__cta__button']}
              >
                <div className={style['section-container__hero__welcome__cta__button__contents']}>
                  Get Started
                  <ArrowRightIcon 
                    className={style['section-container__hero__welcome__cta__button__contents__arrow']}
                    style={{ strokeWidth: '50px' }}
                  />
                </div>
              </PrimaryButton>       
            </Link>
          </div>
        </div>
        <div className={style['section-container__hero__graphics']}>
          <Image 
            src='/images/Graphics.webp'
            alt='Notebook with a purple circle at the back'

            width={0}
            height={0}

            sizes='100vw'

            className={style['section-container__hero__graphics__image']}
          />
        </div>
      </section>
      <section className={style['section-container__2']}>Section 2</section>
      <section className={style['section-container__3']}>Section 3</section>
    </div>
  )
}