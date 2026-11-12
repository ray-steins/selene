'use client';

import SearchBar from '@/components/misc/searchbar/Searchbar';
import style from './dashboard-assignments.module.scss';
import { Suspense, use, useState } from 'react';
import { AssignmentWithClass } from '@/lib/assignments';
import { AssignmentStatusMap } from '@/constants/assignments';
import { TabProps } from '@/types/Tab';
import AssignmentList from '../components/ui/assignmentList/assignmentList';
import { Tab } from '@/components/containers/tab/Tab';
import { WholeButtons } from '@/components/containers/tab/styles/tabStyles';
import IconButton from '@/components/ui/button/special/icon';
import { Filter, Icon, SortDesc } from 'lucide-react';
import Loading from '../loading';

type AssignmentStatusFilter = keyof typeof AssignmentStatusMap | 'ALL';

function AssignmentListForStatus({
  assignmentsPromise,
  status,
  searchValue,
}: {
  assignmentsPromise: Promise<AssignmentWithClass[]>;
  status: AssignmentStatusFilter;
  searchValue: string;
}) {
  const assignments = use(assignmentsPromise);
  const filteredAssignments = status === 'ALL'
    ? assignments
    : assignments.filter(assignment => assignment.status === status);
  const searchedAssignments = searchValue
    ? filteredAssignments.filter(assignment =>
        assignment.title.toLowerCase().includes(searchValue.toLowerCase())
      )
    : filteredAssignments;

  return <AssignmentList assignments={searchedAssignments} type='block' />;
}

export default function AssingmentPageClient({
  assignments,
}: {
  assignments: Promise<AssignmentWithClass[]>;
}) {
  const [searchValue, setSearchValue] = useState('');

  const AssignmentStatusFilters = {
    ALL: {
      label: 'All'
    },
    ...Object.fromEntries(
      Object.entries(AssignmentStatusMap).map(([k, v]) => {
        return [k, { label: v.label }];
      })
    )
  } as Record<keyof typeof AssignmentStatusMap | 'ALL', { label: string }>

  const StatusTabs: TabProps = {
    label: 'Assignments list',
    tabs: Object.entries(AssignmentStatusFilters).map(([key, { label }]) => {
      return {
        name: label,
        component: (
          <Suspense fallback={<Loading />}>
            <AssignmentListForStatus
              assignmentsPromise={assignments}
              status={key as AssignmentStatusFilter}
              searchValue={searchValue}
            />
          </Suspense>
        )
      }
    }),
    styles: WholeButtons
  };

  return (
    <div className={style['main']}>
      <div className={style['main__header']}>
        <div className={style['main__header__filters']}>
          <div className={style['main__header__filters__actions']}>
            <IconButton 
              className={style['main__header__filters__actions__button']}

              tooltip='Filter'
              icon={Filter}
              hover='opacity'
            />
            <IconButton 
              className={style['main__header__filters__actions__button']}

              tooltip='Sort'
              icon={SortDesc}
              hover='opacity'
            />
          </div>
          <SearchBar
            className={style['main__header__filters__searchbar']}

            searchValue={searchValue}
            setSearchValue={setSearchValue}
          />              
        </div>
      </div>
      <div className={style['main__body']}>
        <Tab data={StatusTabs}/>
      </div>
    </div>
  )
}