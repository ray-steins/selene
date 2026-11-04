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
  if (!isValidElement(children)) {
    return <>{ children }</>;
  }

  const child = children as ReactElement<{ name?: string }>;

  return cloneElement(child);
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
      <RadixForm.Root 
        onSubmit={persist ? submitHandler : undefined }
        action={action}

        { ...props }
      >
        { children }
      </RadixForm.Root>
    </FormContext.Provider>
  )
}

Form.SubmitSection = SubmitSection;
Form.InputSection = InputSection;