'use client';

import Tooltip from '@/components/ui/tooltip/tooltip';
import style from './addItemDropdown.module.scss';
import Dropdown from '@/components/ui/dropdown/dropdown';
import { PrimaryButton } from '@/components/ui/button';
import { LucideIcon, Plus } from 'lucide-react';
import { DropdownConfig } from '@/types/Dropdown';
import { useDialogContext } from '@/components/ui/dialog/Dialog';
import { RESOURCE_ICONS } from '@/constants/icons';
import { CreateAssignmentDialog } from '@/app/dashboard/components/ui/dialogs/createAssignment/CreateAssignment';
import { CreateClassDialog } from '@/app/dashboard/components/ui/dialogs/createClass/createClass';
import { CreateCollectionDialog } from '@/app/dashboard/components/ui/dialogs/createCollection/createCollection';

type Resource = {
  label: string,
  icon: LucideIcon,
  action: () => void;
}

function DropdownLabel({
  label,
  icon
}: {
  label: string,
  icon: LucideIcon
}) {
  const Icon = icon;

  return (
    <div className={style['dropdown-label']}>
      <Icon />
      { label }
    </div>
  )
}

export default function AddItemDropdown() {
  const { openDialog } = useDialogContext();

  const handleAddAssignment = () => {
    openDialog(CreateAssignmentDialog);
  }
  const handleAddClass = () => {
    openDialog(CreateClassDialog);
  }
  const handleAddCollection = () => {
    openDialog(CreateCollectionDialog);
  }

  const Resources = {
    assignment: {
      label: 'Assignment',
      icon: RESOURCE_ICONS.assignment,
      action: handleAddAssignment
    },
    class: {
      label: 'Class',
      icon: RESOURCE_ICONS.class,
      action: handleAddClass
    },
    collection: {
      label: 'Collection',
      icon: RESOURCE_ICONS.collection,
      action: handleAddCollection
    }
  } satisfies Record<string, Resource>

  const AddItemDropdown: DropdownConfig = {
    add: {
      label: 'Add',
      type: 'group',
      items: Object.fromEntries(
        Object.entries(Resources).map(([resource, data]) => {
          const { label, icon, action } = data;

          return [resource, {
            label: <DropdownLabel label={label} icon={icon} />,
            action
          }]
        })
      )
    }
  }

  return (
    <Tooltip text='Add' contentProps={{ side: 'right' }}>
      <Dropdown config={AddItemDropdown}>
        <Dropdown.Trigger>
          <PrimaryButton className={style['add-button']}>
            <Plus className={style['add-button__icon']} />
          </PrimaryButton>          
        </Dropdown.Trigger>
      </Dropdown>
    </Tooltip>
  )
}