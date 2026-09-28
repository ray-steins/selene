import { useState } from "react";
import { Cross2Icon } from "@radix-ui/react-icons";
import type { Class } from "@/generated/prisma/client";

import TextArea from "@/components/ui/textarea/Textarea";
import Form from "@/components/ui/form/Form"
import Modal from "@/components/containers/Modal";

import { BlankButton, GhostButton, PrimaryButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input/Input";
import Select, { GroupedSelectOption } from "@/components/ui/select/Select";

import { assignmentPrefixGenerator } from "@/lib/prefixes";
import { sortPrefixMapArray } from "@/lib/utils/stringUtils";

import style from './assignment-components.module.scss';
import { ToastData, useToastContext } from "@/components/ui/toast/Toast";
import { useDialogContext } from "@/components/ui/dialog/Dialog";
import { TOAST_MESSAGES } from "@/configs/toast";

function ClassSelect({ 
  classes,
  selectedClasses,
  setSelectedClasses,
  prefixes
}: { 
  classes: Class[],
  selectedClasses: string[],
  setSelectedClasses: React.Dispatch<React.SetStateAction<string[]>> 
  prefixes: Record<string, string>
}) {
  const classLimit = classes.length;

  const addClass = () => {
    if (selectedClasses.length >= classLimit) return;

    setSelectedClasses(prev => [...prev, classes[0].slug]);
  }

  const removeClass = (index: number) => {
    if (selectedClasses.length <= 1) return;

    setSelectedClasses(prev => prev.filter((_, i) => i !== index))
  }

  const ClassSelectData: GroupedSelectOption = {
    'Classes': classes.map(v => { return {
      value: v.id,
      label: v.name
    }})
  }

  return (
    <div className={style['selected-class-container']}>
      <div className={style['selected-class-container__list']}>
        {selectedClasses.map((v, i) => {
          const prefix = prefixes[`classes${i}`];

          return (
            <div key={`${v}-${i}`} className={style['selected-class-container__list__select-wrapper']}>
              <Select 
                name={`${prefix}classId`} 
                data={ClassSelectData}

                trigger={{
                  label: 'Class',
                  placeholder: 'Select a class...'
                }}

                contentProps={{ className: `${style['selected-class-container__list__select-wrapper__select']}` }}
              />
              <BlankButton 
                onClick={() => removeClass(i)} 
                type='button'
              >
                <Cross2Icon fill='var(--color-mute-parital)'/>
              </BlankButton>            
            </div>
          )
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
  )  
}

export default function CreateAssignmentModal({ 
  classes, 
  openMessage 
}: {
  classes: Class[], 
  openMessage?: string
}) {
  const [selectedClasses, setSelectedClasses] = useState<string[]>([classes[0].id]);
  const prefixes = assignmentPrefixGenerator(selectedClasses.length);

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

    if(res.ok) {
      addToast(toastSucess);

      closeDialog();
    } else {
      addToast(toastFail);
    }
  }

  return (
    <Modal openMessage={openMessage ?? '+'}>
      <div className={style['form-wrapper']}>
        <div className={style['form-wrapper__title-wrapper']}>
          <h1 className={style['form-wrapper__title-wrapper__title']}>Create Assignment</h1>
        </div>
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
    </Modal>
  )
}