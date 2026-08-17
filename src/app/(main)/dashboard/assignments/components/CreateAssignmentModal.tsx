import Modal from "@/components/containers/Modal";
import { BlankButton, GhostButton, PrimaryButton } from "@/components/ui/buttons";
import ActionStateForm from "@/components/ui/forms/ActionStateForm";
import { Input } from "@/components/ui/inputs/Input";
import { assignmentPrefixGenerator } from "@/lib/prefixes";
import { sortPrefixMapArray } from "@/lib/utils/stringUtils";
import type { Class } from "@/generated/prisma/client";
import { useState } from "react";

import style from './assignment-components.module.scss';
import TextArea from "@/components/ui/inputs/textarea";
import Select from "@/components/ui/select/Select";

function SubmitForm(pending: boolean) {
  return (
    <>
      <PrimaryButton type='submit' disabled={pending}>Add</PrimaryButton>
    </>
  )
}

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

  /** TODO
   * implement your own select element, so that it can be implemented with a search bar, and custom stylings.
   */

  return (
    <div className={style['selected-class-container']}>
      <div className={style['selected-class-container__list']}>
        {selectedClasses.map((v, i) => {
          const prefix = prefixes[`classes${i}`];

          return (
            <div key={`${v}-${i}`} className={style['selected-class-container__list__select-wrapper']}>
              <Select defaultValue={classes[0].slug} name={`${prefix}classId`}>
                {classes.map((v, i) => {
                  return (
                    <option key={`${v}-${i}`} value={v.id}>{ v.name }</option>
                  )
                })}
              </Select>
              <BlankButton style={{color: 'var(--color-mute-parital)'}} onClick={() => removeClass(i)} type='button'>X</BlankButton>            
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
  }

  return (
    <Modal openMessage={openMessage ?? '+'}>
      <div className={style['form-wrapper']}>
        <div className={style['form-wrapper__title-wrapper']}>
          <h1 className={style['form-wrapper__title-wrapper__title']}>Create Assignment</h1>
        </div>
        <ActionStateForm
          submitFunction={handleSubmit}
          submitSection={SubmitForm}
        >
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
        </ActionStateForm>
      </div>
    </Modal>
  )
}