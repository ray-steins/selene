'use client';

import Dropdown, { DropdownConfig } from "@/components/ui/dropdown/dropdown";
import { BlankButton } from "@/components/ui/button";
import { Pencil1Icon, TrashIcon, DotsHorizontalIcon } from "@radix-ui/react-icons";

import style from './assignmentDropdown.module.scss';

function AssignmentEditOption({
  icon,
  label
}: {
  icon: React.ReactNode,
  label: string
}) {
  return (
    <div className={style['assignment-edit-option']}>
      { icon }
      <span>{ label }</span>
    </div>
  )
}

const AssignmentOptions: DropdownConfig = {
  edit: {
    label: <AssignmentEditOption icon={<Pencil1Icon />} label='Edit'/>,
    action: () => console.log('Assignment Edit'),
  },
  delete: {
    label: <AssignmentEditOption icon={<TrashIcon />} label='Delete'/>,
    action: () => console.log('Assignment Deleted'),
    props: {
      style: {
        color: 'red'
      }
    }
  }
}

export default function AssignmentEditDropdown() {
  return (
    <>
      <Dropdown config={AssignmentOptions}>
        <Dropdown.Trigger>
          <BlankButton 
            className={style['edit-button']}
          >
            <DotsHorizontalIcon />
          </BlankButton>
        </Dropdown.Trigger>
      </Dropdown>
    </>
  )
}