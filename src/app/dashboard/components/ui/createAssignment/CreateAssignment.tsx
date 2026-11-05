import { useState } from "react";
import { X } from "lucide-react";
import type { Class } from "@/generated/prisma/client";

import TextArea from "@/components/ui/textarea/Textarea";
import Form from "@/components/ui/form/Form"

import { GhostButton, PrimaryButton } from "@/components/ui/button";
import { Input } from "@/components/ui/input/Input";
import Select, { GroupedSelectOption } from "@/components/ui/select/Select";

import { sortPrefixMapArray } from "@/lib/utils/prefix";

import { useDialogContext } from "@/components/ui/dialog/Dialog";
import { DIALOG_CONFIG } from "@/constants/dialog";
import { DialogData } from "@/types/Dialog";

import style from './create-assignment.module.scss';
import IconButton from "@/components/ui/button/special/icon";
import { PrefixProvider, usePrefix } from "@/contexts/Prefix";
import { useSnackbarContext } from "@/components/ui/snackbar/snackbar";

function ClassSelect({ 
  classes,
  selectedClasses,
  setSelectedClasses,
}: { 
  classes: Class[],
  selectedClasses: string[],
  setSelectedClasses: React.Dispatch<React.SetStateAction<string[]>>
}) {
  const { fieldNames } = usePrefix();
  const classLimit = classes.length;

  const addClass = () => {
    if (Object.keys(selectedClasses).length >= classLimit) return;

    setSelectedClasses(prev => [...prev, '']);
  }

  const updateSelectedClasses = (index: number, value: string) => {
    setSelectedClasses(prev => prev.with(index, value));
  };

  const removeClass = (index: number) => {
    if (Object.keys(selectedClasses).length <= 1) return;

    setSelectedClasses(prev => prev.toSpliced(index, 1));
  }

  return (
    <div className={style['selected-class-container']}>
      <div className={style['selected-class-container__list']}>
        {selectedClasses.map((value, index) => {
          const classSelectData: GroupedSelectOption = {
            Classes: classes.map(v => { return {
              value: v.id,
              label: v.name,
              disabled: selectedClasses.some(
                (selected, selectedIndex) => selectedIndex !== index && selected === v.id
              )
            }})
          }

          return (
            <div
              key={index}
              className={style['selected-class-container__list__select-wrapper']}
            >
              <Select
                name={`${fieldNames.classes}${index}.classId`}
                value={ value }

                data={ classSelectData }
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
  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);
  const { fieldNames } = usePrefix();

  const { addSnackbar } = useSnackbarContext();
  const { closeDialog } = useDialogContext();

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
      addSnackbar({ text: 'Added assignment', state: 'success' });

      closeDialog();
    } else {
      addSnackbar({ text: "Could not add assignment", state: 'error' });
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
              name={`${fieldNames.main}title`}
            />
            <Input 
              label='Submission Date'
              name={`${fieldNames.main}submissionDate`}
              type='date'
            />
            <Input 
              label='Total Score'
              name={`${fieldNames.main}totalScore`}
              type='number'
            />
            <TextArea 
              label='Description'
              name={`${fieldNames.main}description`}
            />
          </fieldset>
          <fieldset>
            <legend>Classes</legend>
            <ClassSelect 
              classes={classes}
              
              selectedClasses={selectedClasses}
              setSelectedClasses={setSelectedClasses}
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
    dialogContents: (
      <PrefixProvider>
        <CreateAssignmentForm classes={ classes }/>
      </PrefixProvider>
    ) 
  }

  return (
    <PrimaryButton onClick={() => openDialog(dialogData)}>
      { openMessage }
    </PrimaryButton>
  )
}