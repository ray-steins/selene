'use client';

import { AssignmentExtended } from "@/data/assignment";
import { fixDate } from "@/lib/utils/dateUtils";
import { notFound } from "next/navigation";

import style from './assignment-info.module.scss';
import { GhostButton, PrimaryButton } from "@/components/ui/button";
import { startTransition, useOptimistic, useState } from "react";
import { markCompleteAssignmentForUser, unmarkCompleteAssignmentForUser } from "@/actions/user";
import AssignmentEditDropdown from "./components/assignmentDropdown/AssignmentDropdown";
import Link from "next/link";
import { ROUTES } from "@/constants/app";
import { neutralizeString } from "@/lib/utils/stringUtils";
import { TabProps } from "@/types/Tab";
import { Tab } from "@/components/containers/tab/Tab";
import { Separator } from "radix-ui";
import { useSnackbarContext } from "@/components/ui/snackbar/snackbar";

function MarkCompleteButton({
  id,
  isCompleted,
  setIsCompleted
}: {
  id: string,
  isCompleted: boolean,
  setIsCompleted: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const { addSnackbar } = useSnackbarContext();

  const [optimisticMark, applyOptimisticMark] = useOptimistic(isCompleted,
    (state, action: 'mark' | 'unmark') => {
      if (action === 'mark') return true;
      if (action === 'unmark') return false;

      return state;
    }
  );

  function markComplete() {
    startTransition(async () => {
      applyOptimisticMark('mark');
      try {
        const res = await markCompleteAssignmentForUser({ id });
        if (!res.success) {
          addSnackbar({ text: res.message, state: 'error' });

          return;
        }

        addSnackbar({ text: res.message, state: 'success' });
        setIsCompleted(true);
      } catch (error) {
        alert('Failed to mark assignment as complete') 
      }
    });
  }
  function unmarkComplete() {
    startTransition(async () => {
      applyOptimisticMark('unmark');
      try {
        const res = await unmarkCompleteAssignmentForUser({ id });
        if (!res.success) {
          addSnackbar({ text: res.message, state: 'error' });

          return;
        }

        addSnackbar({ text: res.message, state: 'success' });        

        setIsCompleted(false);
      } catch (error) {
        alert('Failed to unmark assignment')
      }
    });
  }

  return optimisticMark ? (
    <GhostButton onClick={unmarkComplete} >Mark as uncompleted</GhostButton>
  ) : (
    <PrimaryButton onClick={markComplete}>Mark as completed</PrimaryButton>
  )
}

function SubInformation({
  data
}: {
  data: {
    description: string,
    classes: {
      id: string,
      name: string,
      slug: string
    }[]
  }
}) {
  return (
    <div className={`${style['sub-information']} ${style['body-tab']}`}>
      <div className={style['sub-information__container']}>
        <span className={style['minor']}>Class(es)</span>
        <div className={style['sub-information__container__data']}>
          <ul className={style['sub-information__container__data__class-list']}>
            {data.classes.map((v, i) => {
              return (
                <li key={`${neutralizeString(v.name)}-${i}`}>
                  <Link href={`${ROUTES.dashboard.classes}/${v.slug}`}>
                    <span className={style['sub-information__data']}>{ v.name }</span>
                  </Link>
                  {data.classes.length >= 1 && (i + 1) !== data.classes.length ? 
                    <span className={style['sub-information__data']}>,&nbsp;</span> 
                  : 
                    <></>
                  }
                </li>
              )
            })}
          </ul>
        </div>
      </div>
      <div className={style['sub-information__container']}>
        <span className={style['minor']}>Description</span>
        <div className={style['sub-information__container__data']}>
          <p className={style['sub-information__data']}>
            {`${data.description && data.description !== '' ? data.description : 'No description'}`}
          </p>
        </div>
      </div>
    </div>
  )
}

export default function AssignmentSlugClient({ data }: { data?: AssignmentExtended }) {
  if (!data) notFound();
  
  const [completed, setCompleted] = useState(data.status === 'COMPLETED');

  const submissionDate = data.submissionDate ? fixDate(data.submissionDate) : 'unspecified.';
  const remainingDays = Math.round(
    (data.submissionDate.getTime() - new Date().getTime()) 
    / (1000 * 60 * 60 * 24)
  );

  const InformationTabs: TabProps = {
    label: 'Assignment Information Tabs',
    tabs: [
      {
        name: 'Information',
        component: <SubInformation data={{...data}}/>
      }
    ],
    styles: {
      list: style['body-navigation-list'],
      trigger: style['body-navigation-list__triggers'],
      contents: {
        position: 'relative',
        top: '-1px'
      }
    }
  }

  return (
    <div className={style['assignment-info']}>
      <div className={style['assignment-info__head']}>
        <div className={style['assignment-info__head__details']}>
          <div className={style['assignment-info__head__details__upper']}>
            <span className={style['title']}>{ data.title }</span>
            <div className={style['assignment-info__head__details__upper__due']}>
              <div className={style['assignment-info__head__details__upper__due__date']}>
                <span className={style['sub-title']}>
                  { submissionDate ? `Due on ` : `Due date `}
                </span>
                <span className={style['sub-title--emphasis']}>
                  { submissionDate }
                </span>
              </div>
              <Separator.Root className={style['assignment-info__head__details__upper__due__separator']} />
              <div className={style['assignment-info__head__details__upper__due__remaining']}>
                <span className={style['sub-title']}>
                  {
                    remainingDays > 0 ? `${remainingDays} days until due date`
                    : remainingDays === 0 ? 'Due tomorrow'
                    : remainingDays === 1 ? 'Due today'
                    : remainingDays < 0 ? `Due ${Math.abs(remainingDays)} days ago`
                    : ''
                  }
                </span>
              </div>
            </div>
          </div>
          <div className={style['assignment-info__head__details__mark-button']}>
            <MarkCompleteButton 
              id={data.id} 
              isCompleted={completed} 
              setIsCompleted={setCompleted} 
            />
          </div>
        </div>
        <div className={style['assignment-info__head__options']}>
          <AssignmentEditDropdown id={data.id} />
        </div>
      </div>
      <div className={style['assignment-info__body']}>        
        <Tab data={InformationTabs}/>
      </div>
    </div>
  )
} 