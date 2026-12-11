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

import IconButton from "@/components/ui/button/special/icon";
import { PrefixProvider, usePrefix } from "@/contexts/Prefix";
import { useSnackbarContext } from "@/components/ui/snackbar/snackbar";
import { createAssignment } from "@/actions/assignment";

import style from './createAssignment.module.scss';
import dialogStyle from '../dashboardDialogs.module.scss';
import { useMyClasses } from "@/hooks/data/class/useMyClasses";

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

function CreateAssignmentForm() {
  const { addSnackbar } = useSnackbarContext();
  const { closeDialog } = useDialogContext();

  const query = useMyClasses();
  const userClasses = query.data;

  const [selectedClasses, setSelectedClasses] = useState<string[]>([]);
  const { fieldNames } = usePrefix();

  const handleSubmit = async (_state: void, formData: FormData) => {
    const entries = [...formData.entries()];
    const payload = sortPrefixMapArray(entries);

    const res = await createAssignment(payload as any);
    if (!res.success) {
      addSnackbar({ text: res.message, state: 'error' });

      return;
    }

    addSnackbar({ text: res.message, state: 'success' });
    closeDialog();
  }

  return (
    <>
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
              classes={userClasses || []}

              selectedClasses={selectedClasses}
              setSelectedClasses={setSelectedClasses}
            />
          </fieldset>
        </Form.InputSection>
        <Form.SubmitSection className={dialogStyle['dialog-form__actions']}>
          <PrimaryButton type='submit'>{DIALOG_CONFIG.assignment.create.actionText}</PrimaryButton>
        </Form.SubmitSection>
      </Form>
    </>    
  )  
}

const dialogConfig = DIALOG_CONFIG.assignment.create;

export const CreateAssignmentDialog: DialogData = {
  ...dialogConfig,
  dialogContents: (
    <PrefixProvider>
      <CreateAssignmentForm />
    </PrefixProvider>
  ) 
}