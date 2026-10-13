'use client';

import { AssignmentComplete } from "@/data/assignments";
import { fixDate } from "@/lib/utils/dateUtils";
import { notFound } from "next/navigation";

import style from './assignment-info.module.scss';
import { GhostButton, PrimaryButton } from "@/components/ui/button";
import { startTransition, useContext, useOptimistic, useState } from "react";
import { markCompleteAssignmentForUser, unmarkCompleteAssignmentForUser } from "@/actions/user";
import { UserContext } from "@/contexts/UserContex";
import { AssignmentMappedTypes } from "@/lib/assignments";
import DashboardContainer from "../../components/ui/dashboardContainer/DashboardContainer";
import AssignmentEditDropdown from "./components/assignmentDropdown/AssignmentDropdown";

function MarkCompleteButton({
  slug,
  isCompleted,
  setIsCompleted
}: {
  slug: string,
  isCompleted: boolean,
  setIsCompleted: React.Dispatch<React.SetStateAction<boolean>>
}) {
  const user = useContext(UserContext);
  const currentUser = user?.user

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
        markCompleteAssignmentForUser(currentUser?.id!, slug);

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
        unmarkCompleteAssignmentForUser(currentUser?.id!, slug);

        setIsCompleted(false);
      } catch (error) {
        alert('Failed to unmark assignment')
      }
    });
  }

  return optimisticMark ? (
    <GhostButton onClick={unmarkComplete} >Mark as Uncompleted</GhostButton>
  ) : (
    <PrimaryButton onClick={markComplete}>Mark as Completed</PrimaryButton>
  )
}

export default function AssignmentSlugClient({ data }: { data: AssignmentComplete }) {
  if (!data) notFound();
  
  const [completed, setCompleted] = useState(data.status === 'COMPLETED');

  const submissionDate = data.submissionDate ? fixDate(data.submissionDate) : 'Unspecified.';
  const classes = data.classes ? data.classes.map(c => `${c.name}${data.classes.length <= 1 ? '' : ', '}`) : 'Unspecified';

  return (
    <div className={style['assignment-info-wrapper']}>
      <DashboardContainer className={style['assignment-info-wrapper__info-container']}>
        <AssignmentEditDropdown />
        <div className={style['assignment-info-wrapper__info-container__title']}>
          <div className={style['assignment-info-wrapper__info-container__title__main']}>
            <div className={style['assignment-info-wrapper__info-container__title__main__upper']}>
              <span className={style['minor-1']}>{ AssignmentMappedTypes[data.type] }</span>
              <span className={style['title']}>{ data.title }</span>
            </div>
            <span>{ classes }</span>
          </div>
          <div className={style['assignment-info-wrapper__info-container__title__submission-details']}>
            <span className={style['minor-2']}>To be submitted on <i>{ submissionDate }</i></span>
            <div>
              <MarkCompleteButton 
                slug={data.slug}
                isCompleted={completed}
                setIsCompleted={setCompleted}
              />
            </div>
          </div>
        </div>
        <div className={style['assignment-info-wrapper__info-container__lower']}>
          <div>
            {data.description ? (
              <p style={{
                whiteSpace: 'pre-line'
              }}>
                { data.description }
              </p>
            ) : (
              <div>
                <span>No description.</span>
              </div>
            )}
          </div>
        </div>
      </DashboardContainer>
      <DashboardContainer 
        title="Assignments from the same class"
        className={style['assignment-info-wrapper__similar-assignments']}>
      </DashboardContainer>
    </div>
  )
} 