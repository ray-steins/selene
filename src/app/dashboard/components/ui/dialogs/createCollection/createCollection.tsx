import { PrimaryButton } from "@/components/ui/button";
import Form from "@/components/ui/form/Form";
import { Input } from "@/components/ui/input/Input";
import { DIALOG_CONFIG } from "@/constants/dialog";
import { sortPrefixMapArray } from "@/lib/utils/prefix";

import dialogStyle from '../dashboardDialogs.module.scss';
import { DialogData } from "@/types/Dialog";
import { PrefixProvider } from "@/contexts/Prefix";
import { addClassCollection } from "@/actions/class/collection";
import { useSnackbarContext } from "@/components/ui/snackbar/snackbar";
import { useDialogContext } from "@/components/ui/dialog/Dialog";
import { ROUTES } from "@/constants/app";
import { usePathname } from "next/navigation";
import { CollectionType } from "@/generated/prisma/client";

function CreateCollectionForm() {
  const currentPath = usePathname();

  const { addSnackbar } = useSnackbarContext();
  const { closeDialog } = useDialogContext();

  const getClassShortId = (path: string): string => {
    const tree = path.split(ROUTES.dashboard.base);
    const inClassesPath = path === ROUTES.dashboard.classes;

    if (!inClassesPath || tree.length === 2) undefined;

    return tree[2];
  }

  const handleCreateForm = async (_state: void, formData: FormData) => {
    const entries = [...formData.entries()];
    const payload = sortPrefixMapArray(entries);

    const classShortId = getClassShortId(currentPath);
    
    const res = await addClassCollection({...payload, classShortId} as any);
    if (!res.success) {
      addSnackbar({ text: res.message, state: 'error' });

      return;
    }

    const { data } = res;
    const link = `${ROUTES.dashboard.collections}/${data.shortId}`;

    addSnackbar({
      text: res.message,
      action: { text: 'View', link }
    });
    closeDialog();
  }

  return (
    <>
      <Form handleSubmit={handleCreateForm}>
        <Form.InputSection>
          <Input 
            name='name'
            label='Name'
          />
        </Form.InputSection>
        <Form.SubmitSection className={dialogStyle['dialog-form__actions']}>
          <PrimaryButton type='submit'>{DIALOG_CONFIG.collection.create.actionText}</PrimaryButton>
        </Form.SubmitSection>
      </Form>
    </>
  )
}

const dialogConfig = DIALOG_CONFIG.collection.create ;

export const CreateCollectionDialog: DialogData = {
  ...dialogConfig,
  dialogContents: (
    <PrefixProvider>
      <CreateCollectionForm />
    </PrefixProvider>
  ) 
}