'use client';

import Dropdown from "@/components/ui/dropdown/dropdown";
import { Pencil, Trash, Ellipsis, LucideIcon } from 'lucide-react';

import { DropdownConfig } from "@/types/Dropdown";

import style from './assignmentDropdown.module.scss';
import IconButton from "@/components/ui/button/special/icon";
import { useAlertDialogContext } from "@/components/ui/alertDialog/AlertDialog";
import { ALERT_DIALOG_CONFIG } from "@/constants/dialog";
import { deleteAssignment } from "@/actions/assignment";
import { useRouter } from "next/navigation";
import { ROUTES } from "@/constants/app";
import { useSnackbarContext } from "@/components/ui/snackbar/snackbar";

function AssignmentEditOption({
  icon,
  label
}: {
  icon: LucideIcon,
  label: string
}) {
  const Icon = icon;

  return (
    <div className={style['assignment-edit-option']}>
      <Icon />
      <span>{ label }</span>
    </div>
  )
}

export default function AssignmentEditDropdown({ id }: { id: string }) {
  const { openAlert } = useAlertDialogContext();
  const { addSnackbar } = useSnackbarContext();
  const router = useRouter();

  const handleDelete = async (id: string) => {
    const res = await deleteAssignment({ id });
    if (!res.success) {
      addSnackbar({ text: res.message, state: 'error' });
      return
    }

    router.push(ROUTES.dashboard.base);
    addSnackbar({text: res.message, state: 'success'});

    console.log('a');
  }

  const AssignmentOptions: DropdownConfig = {
    edit: {
      label: <AssignmentEditOption icon={Pencil} label='Edit'/>,
      action: () => console.log('Assignment Edit'),
    },
    delete: {
      label: <AssignmentEditOption icon={Trash} label='Delete'/>,
      action: () => {
        openAlert({
          ...ALERT_DIALOG_CONFIG.assignment.delete,
          action: async () => await handleDelete(id)
        })
      },
      props: {
        style: { color: 'red' }
      }
    }
  }

  return (
    <>
      <Dropdown config={AssignmentOptions}>
        <Dropdown.Trigger>
          <IconButton 
            className={style['edit-button']}

            tooltip='Options'
            icon={Ellipsis}
          />
        </Dropdown.Trigger>
      </Dropdown>
    </>
  )
}