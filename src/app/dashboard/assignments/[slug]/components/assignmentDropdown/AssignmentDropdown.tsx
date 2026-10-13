'use client';

import Dropdown from "@/components/ui/dropdown/dropdown";
import { BlankButton } from "@/components/ui/button";
import { Pencil, Trash, Ellipsis } from 'lucide-react';

import { DropdownConfig } from "@/types/Dropdown";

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
    label: <AssignmentEditOption icon={<Pencil />} label='Edit'/>,
    action: () => console.log('Assignment Edit'),
  },
  delete: {
    label: <AssignmentEditOption icon={<Trash />} label='Delete'/>,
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
            <Ellipsis />
          </BlankButton>
        </Dropdown.Trigger>
      </Dropdown>
    </>
  )
}