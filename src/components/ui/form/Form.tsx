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
  persist?: boolean,
  formPrefix?: string
};

type FormContextValue = {
  state: void | undefined,
  action: (payload: FormData) => void,
  pending: boolean,
  prefix?: string,
};

const FormContext = createContext<FormContextValue | null>(null);

function useFormContext() {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("Form compound components must be rendered within a <Form> provider.");
  }
  return context;
}

function SubmitSection({ children }: { children?: React.ReactNode }) {
  const { pending } = useFormContext();

  if (!isValidElement(children)) {
    return <>{ children }</>;
  }

  const child = children as ReactElement<{ disabled: boolean }>;

  return cloneElement(child, {
    disabled: pending
  });
}

function InputSection({ children }: { children?: React.ReactNode }) {
  const { prefix } = useFormContext();

  if (!isValidElement(children)) {
    return <>{ children }</>;
  }

  const child = children as ReactElement<{ name?: string }>;

  return cloneElement(child, {
    name: `${prefix ?? ''}${child.props.name}`
  });
}

export default function Form({ 
  children,
  handleSubmit,
  persist,
  formPrefix,
  className,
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
    <FormContext.Provider value={{ state, action, pending, prefix: formPrefix }}>
      <RadixForm.Root 
        onSubmit={persist ? submitHandler : undefined }
        action={action}

        className={`${className} ${style['form']}`}

        { ...props }
      >
        { children }
      </RadixForm.Root>
    </FormContext.Provider>
  )
}

Form.SubmitSection = SubmitSection;
Form.InputSection = InputSection;