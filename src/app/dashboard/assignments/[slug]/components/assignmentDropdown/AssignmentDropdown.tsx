'use client';

import Dropdown from "@/components/ui/dropdown/dropdown";
import { BlankButton } from "@/components/ui/button";
import { Pencil, Trash, Ellipsis, LucideIcon } from 'lucide-react';

import { DropdownConfig } from "@/types/Dropdown";

import style from './assignmentDropdown.module.scss';
import Tooltip from "@/components/ui/tooltip/tooltip";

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

const AssignmentOptions: DropdownConfig = {
  edit: {
    label: <AssignmentEditOption icon={Pencil} label='Edit'/>,
    action: () => console.log('Assignment Edit'),
  },
  delete: {
    label: <AssignmentEditOption icon={Trash} label='Delete'/>,
    action: () => console.log('Assignment Deleted'),
    props: {
      style: { color: 'red' }
    }
  }
}

export default function AssignmentEditDropdown() {
  return (
    <>
      <Dropdown config={AssignmentOptions}>
        <Tooltip text='Options'>
          <Dropdown.Trigger>
            <BlankButton 
              className={style['edit-button']}
            >
              <Ellipsis />
            </BlankButton>
          </Dropdown.Trigger>
        </Tooltip>
      </Dropdown>
    </>
  )
}