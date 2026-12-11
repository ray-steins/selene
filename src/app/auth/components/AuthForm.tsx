'use client'

import Form from "@/components/ui/form/Form"

export default function AuthForm({
  children,
  submitSection,
  submitFunction,
  className,
}: {
  children: React.ReactNode,
  submitSection: (pending: boolean) => React.ReactNode,
  submitFunction: (_state: void, formData: FormData) => void,
  className?: string
}) {
  return (
    <>
      <Form handleSubmit={submitFunction} className={className}>
        <Form.InputSection>
          { children }
        </Form.InputSection>
        <Form.SubmitSection>
          { submitSection(false) }
        </Form.SubmitSection>
      </Form>
    </>
  )
}