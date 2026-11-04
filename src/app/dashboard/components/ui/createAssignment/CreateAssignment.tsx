import { useState } from "react";
import { X } from "lucide-react";
import type { Class } from "@/generated/prisma/client";

import TextArea from "@/components/ui/textarea/Textarea";
import Form from "@/components/ui/form/Form"

import { BlankButton, GhostButton, PrimaryButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input/Input";
import Select, { GroupedSelectOption } from "@/components/ui/select/Select";

import { assignmentPrefixGenerator } from "@/lib/prefixes";
import { sortPrefixMapArray } from "@/lib/utils/stringUtils";

import { ToastData, useToastContext } from "@/components/ui/toast/Toast";
import { useDialogContext } from "@/components/ui/dialog/Dialog";
import { TOAST_MESSAGES } from "@/constants/toast"
import { DIALOG_CONFIG } from "@/constants/dialog";
import { DialogData } from "@/types/Dialog";

import style from './create-assignment.module.scss';
import IconButton from "@/components/ui/button/special/icon";

function ClassSelect({ 
  classes,
  selectedClasses,
  setSelectedClasses,
  prefixes
}: { 
  classes: Class[],
  selectedClasses: Record<string, string>
  setSelectedClasses: React.Dispatch<React.SetStateAction<Record<string, string>>> 
  prefixes: Record<string, string>
}) {
  const classLimit = classes.length;

  const addClass = () => {
    if (Object.keys(selectedClasses).length >= classLimit) return;
    const currentIndex = Object.keys(selectedClasses).length

    setSelectedClasses(prev => ({ ...prev, [currentIndex]: undefined }));

    console.log(selectedClasses);
  }

  const updateSelectedClasses = (key: number, value: string) => {
    setSelectedClasses(prev => ({...prev, [key]: value}));
  };

  const removeClass = (key: number) => {
    if (Object.keys(selectedClasses).length <= 1) return;

    setSelectedClasses(prev => {
      const { [key]: _, ...rest } = prev;
      return rest;
  });
  }

  const ClassSelectData: GroupedSelectOption = {
    'Classes': classes.map(v => { return {
      value: v.id,
      label: v.name,
      disabled: Object.values(selectedClasses).includes(v.id)
    }})
  }

  return (
    <div className={style['selected-class-container']}>
      <div className={style['selected-class-container__list']}>
        {Object.entries(selectedClasses).map(([key, value]) => {
          const index = Number(key);
          const prefix = prefixes[`classes${index}`];

          return (
            <div
              key={key}
              className={style['selected-class-container__list__select-wrapper']}
            >
              <Select
                name={`${prefix}classId`}
                value={ value }

                data={ ClassSelectData }
                trigger={{
                  label: 'Class',
                  placeholder: 'Select a class...',
                  style: { width: '100%' }
                }}

                onValueChange={(selectedValue) => updateSelectedClasses(index, selectedValue)}
                contentProps={{ className: `${style['selected-class-container__list__select-wrapper__select']}` }}
              />
              <IconButton 
                icon={X}
                tooltip='Remove'

                onClick={() => removeClass(index)}
                type='button'

                className={style['selected-class-container__list__select-wrapper__remove-button']}
              />
            </div>
          );
        })}
      </div>
      <GhostButton
        className={style['selected-class-container__add-btn']}
        onClick={addClass}
        type='button'
      >
        +
      </GhostButton>
    </div>
  );
}

function CreateAssignmentForm({ 
  classes, 
}: {
  classes: Class[],
}) {
  const [selectedClasses, setSelectedClasses] = useState<Record<string, string>>({});
  const prefixes = assignmentPrefixGenerator(Object.keys(selectedClasses).length);

  const { addToast } = useToastContext();
  const { closeDialog } = useDialogContext();

  const toastSucess: ToastData = {
    title: TOAST_MESSAGES.assignment.create.sucessful.title,
    content: TOAST_MESSAGES.assignment.create.sucessful.description
  }
  const toastFail: ToastData = {
    title: TOAST_MESSAGES.assignment.create.fail.title,
    content: TOAST_MESSAGES.assignment.create.fail.description
  }

  async function handleSubmit(_state: void, formData: FormData) {
    const entries = [...formData.entries()];
    const payload = sortPrefixMapArray(entries);

    const res = await fetch('/api/assignment', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify(payload),
    });

    if (res.ok) {
      addToast(toastSucess);

      closeDialog();
    } else {
      addToast(toastFail);
    }
  }

  return (
    <div className={style['form-wrapper']}>
      <Form
        handleSubmit={handleSubmit}
      >
        <Form.InputSection>
          <fieldset>
            <legend>Main Information</legend>
            <Input
              label='Title'
              name={`${prefixes.main}title`}
            />
            <Input 
              label='Submission Date'
              name={`${prefixes.main}submissionDate`}
              type='date'
            />
            <Input 
              label='Total Score'
              name={`${prefixes.main}totalScore`}
              type='number'
            />
            <TextArea 
              label='Description'
              name={`${prefixes.main}description`}
            />
          </fieldset>
          <fieldset>
            <legend>Classes</legend>
            <ClassSelect 
              classes={classes}
              
              selectedClasses={selectedClasses}
              setSelectedClasses={setSelectedClasses}

              prefixes={prefixes}
            />
          </fieldset>
        </Form.InputSection>
        <Form.SubmitSection>
          <PrimaryButton type='submit'>Create</PrimaryButton>
        </Form.SubmitSection>
      </Form>
    </div>    
  )  
}

export default function CreateAssignmentModal({ 
  classes, 
  openMessage 
}: {
  classes: Class[], 
  openMessage?: string
}) {
  const { openDialog } = useDialogContext();

  const dialogConfig = DIALOG_CONFIG.assignment.create;
  const dialogData: DialogData = {
    ...dialogConfig,
    dialogContents: <CreateAssignmentForm classes={classes} /> 
  }

  return (
    <PrimaryButton onClick={() => openDialog(dialogData)}>
      { openMessage }
    </PrimaryButton>
  )
}