import { PrimaryButton } from "@/components/ui/button";
import Form from "@/components/ui/form/Form";
import { Input } from "@/components/ui/input/Input";
import { DIALOG_CONFIG } from "@/constants/dialog";
import { PrefixProvider, usePrefix } from "@/contexts/Prefix";
import { DialogData } from "@/types/Dialog";

import dialogStyle from '../dashboardDialogs.module.scss';
import { useSnackbarContext } from "@/components/ui/snackbar/snackbar";
import { sortPrefixMapArray } from "@/lib/utils/prefix";
import { createClass } from "@/actions/class/class";
import { useDialogContext } from "@/components/ui/dialog/Dialog";
import { ROUTES } from "@/constants/app";
import { useRouter } from "next/router";

function CreateClassForm() {
  const { closeDialog } = useDialogContext();
  const { addSnackbar } = useSnackbarContext();

  const handleCreateClass = async (_state: void, formData: FormData) => {
    const entries = [...formData.entries()];
    const payload = sortPrefixMapArray(entries);

    const res = await createClass(payload);
    if (!res.success) {
      addSnackbar({ text: res.message, state: 'error' });

      return;
    }

    const { data } = res;
    const link = `${ROUTES.dashboard.classes}/${data.shortId}`;

    addSnackbar({
      text: res.message,
      action: { text: 'View', link }
    })
    closeDialog();
  }

  return (
    <>
      <Form handleSubmit={handleCreateClass}>
        <Form.InputSection>
          <Input 
            label='Name'
            name='name'
          />
        </Form.InputSection>
        <Form.SubmitSection className={dialogStyle['dialog-form__actions']}>
          <PrimaryButton type='submit'>{DIALOG_CONFIG.class.create.actionText}</PrimaryButton>
        </Form.SubmitSection>
      </Form>
    </>
  )
}

const dialogConfig = DIALOG_CONFIG.class.create ;

export const CreateClassDialog: DialogData = {
  ...dialogConfig,
  dialogContents: (
    <PrefixProvider>
      <CreateClassForm />
    </PrefixProvider>
  ) 
}