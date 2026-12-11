'use client';
import { PrimaryButton } from "@/components/ui/button";
import AuthForm from "../components/AuthForm";
import { Input } from "@/components/ui/input/Input";

import { AUTH_ERROR_MESSAGES } from "@/lib/errors/auth/errorMessages";
import { SignupSchema } from "@/lib/schemas/auth/SignupSchema";

import style from './signup.module.scss';
import Link from "next/link";
import { ROUTES } from "@/constants/app";
import { redirect } from 'next/navigation';

function submitSection(pending: boolean) {
  return (
    <div className={style['actions']}>
      <PrimaryButton 
        type='submit' 
        disabled={ pending }
        
        className={style['actions__submit']}
      >
        Create Account
      </PrimaryButton>
      <div className={style['actions__sign-in']}>
        <span>Already have an account? </span>
        <Link href={`${ROUTES.auth.signin}`} className={style['actions__sign-in__link']}>Sign In</Link>
      </div>
    </div>
  )
}

function SignupFields() {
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

        errorMessages={AUTH_ERROR_MESSAGES.password}
        fieldSchema={SignupSchema.shape.password}
      />    
    </div>
  )
}

export default function SignUpPageClient() {
  async function handleSubmit(_state: void, formData: FormData) {
    const payload = {
      email: formData.get('email'),
      password: formData.get('password')
    }

    const res = await fetch('/api/auth/signup', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      redirect(ROUTES.auth.signin);
    }
  }

  return (
    <div className={style['wrapper']}>
      <div className={style['wrapper__form-container']}>
        <div className={style['wrapper__form-container__contents']}>
          <div className={style['wrapper__form-container__contents__top']}>
            <h1 className={style['wrapper__form-container__contents__contents__top__title']}>Welcome to <span className={style['wrapper__form-container__contents__top__title--highlighted']}>Selene</span></h1>
            <span>Fill down the form below to get started.</span>
          </div>
          <AuthForm
            submitFunction={handleSubmit}
            submitSection={submitSection}
            className={style['form']}
          >
            <SignupFields />
          </AuthForm>
        </div>
      </div>
      <div className={style['wrapper__side']}/>
    </div>
  )
}