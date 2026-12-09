'use client';

import { Form as RadixForm } from "radix-ui";
import { 
  ComponentPropsWithoutRef,
  createContext,
  startTransition,
  isValidElement,
  ReactElement,
  cloneElement,
  useActionState,
  useContext,
} from "react";

import style from './form.module.scss';

type FormProps = ComponentPropsWithoutRef<typeof RadixForm.Root> & {
  handleSubmit: (_state: void, formData: FormData) => void,
  persist?: boolean
};

type FormContextValue = {
  state: void | undefined,
  action: (payload: FormData) => void,
  pending: boolean,
};

const FormContext = createContext<FormContextValue | null>(null);

function useFormContext() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("Form compound components must be rendered within a <Form> provider.");
  }
  return context;
}

function SubmitSection({ 
  children,
  ...props
}: {
  children?: React.ReactNode
} & React.ComponentPropsWithRef<'div'>) {
  const { pending } = useFormContext();

  if (!isValidElement(children)) {
    return <>{ children }</>;
  }

  const child = children as ReactElement<{ disabled: boolean }>;

  return (
    <div {...props}>
      {cloneElement(child, {
        disabled: pending
      })}   
    </div>
  )
}

function InputSection({ 
  children,
  ...props
}: {
  children?: React.ReactNode
} & React.ComponentPropsWithRef<'div'>) {
  if (!isValidElement(children)) {
    return <>{ children }</>;
  }

  return (
    <div {...props}>
      { children }      
    </div>
  );
}

export default function Form({ 
  children,
  handleSubmit,
  persist,
  ...props 
}: FormProps) {
  const [state, action, pending] = useActionState(handleSubmit, undefined);

  const submitHandler = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.stopPropagation(); 
    startTransition(async () => {
      e.preventDefault();
      action(new FormData(e.target.value));
    });
  }

  return (
    <FormContext.Provider value={{ state, action, pending }}>
      <div className={style['form-wrapper']}>
        <RadixForm.Root
          className={style['form-wrapper__form']}
          onSubmit={persist ? submitHandler : undefined }
          action={action}

          { ...props }
        >
          { children }
        </RadixForm.Root>
      </div>
    </FormContext.Provider>
  )
}

Form.SubmitSection = SubmitSection;
Form.InputSection = InputSection;