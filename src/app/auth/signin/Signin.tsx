'use client';
import { PrimaryButton } from "@/components/ui/button";
import AuthForm from "../components/AuthForm";
import { Input } from "@/components/ui/input/Input";

function submitSection(pending: boolean) {
  return (
    <PrimaryButton type='submit' disabled={ pending }>Sign In</PrimaryButton>
  )
}

function SignupFields() {
  return (
    <>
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
    </>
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

    console.log(res);
  }

  return (
    <AuthForm
      submitFunction={handleSubmit}
      submitSection={submitSection}
    >
      <SignupFields />
    </AuthForm>
  )
}