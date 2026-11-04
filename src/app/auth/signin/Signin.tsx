'use client';

import { PrimaryButton } from "@/components/ui/button";
import AuthForm from "../components/AuthForm";
import { Input } from "@/components/ui/input/Input";
import { redirect } from "next/navigation";
import Link from "next/link";
import Image from "next/image";

import { ROUTES } from "@/constants/app";

import style from './signin.module.scss';

function submitSection(pending: boolean) {
  return (
    <div className={style['actions']}>
      <PrimaryButton 
        type='submit' 
        disabled={ pending }
        
        className={style['actions__submit']}
      >
        Sign In
      </PrimaryButton>
      <div className={style['actions__sign-up']}>
        <span>Don't have an account yet? </span>
        <Link 
          href={`${ROUTES.auth.signup}`} 
          className={style['actions__sign-up__link']}
        >
          Create Account
        </Link>
      </div>
    </div>
  )
}

function SigninFields() {
  return (
    <div className={style['form__fields']}>
      <Input 
        label='Email'
        name='email'
        type='email'

        placeholder="example@gmail.com"
      />
      <Input
        label='Password'
        name='password'
        type='password'
      />    
    </div>
  )
}

export default function SignInPageClient() {
  async function handleSubmit(_state: void, formData: FormData) {
    const payload = {
      email: formData.get('email'),
      password: formData.get('password')
    }

    const res = await fetch('/api/auth/signin', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      redirect(ROUTES.dashboard.base);
    }    
  }

  return (
    <div className={style['wrapper']}>
      <Image 
        src='/images/DualGradientOrbBackground.webp'
        alt='Background'
        style={{ zIndex: '-1' }}
        fill
        priority
      />
      <div className={style['wrapper__form-container']}>
        <div className={style['wrapper__form-container__contents']}>
          <div className={style['wrapper__form-container__contents__top']}>
            <h1 className={style['wrapper__form-container__contents__contents__top__title']}>Welcome back to <span className={style['wrapper__form-container__contents__top__title--highlighted']}>Selene</span></h1>
            <span>Fill down the form below to get back.</span>
          </div>
          <AuthForm
            submitFunction={handleSubmit}
            submitSection={submitSection}
            className={style['form']}
          >
            <SigninFields />
          </AuthForm>
        </div>
      </div>
    </div>
  )
}