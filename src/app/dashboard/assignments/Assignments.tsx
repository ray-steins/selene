'use client';

import SearchBar from '@/components/misc/searchbar/Searchbar';
import style from './dashboard-assignments.module.scss';
import { useMemo, useState } from 'react';
import { AssignmentWithClass } from '@/lib/assignments';
import { AssignmentStatusMap } from '@/constants/assignments';
import { TabProps } from '@/types/Tab';
import AssignmentList from '../components/ui/assignmentList/assignmentList';
import { Tab } from '@/components/containers/tab/Tab';
import { WholeButtons } from '@/components/containers/tab/styles/tabStyles';
import IconButton from '@/components/ui/button/special/icon';
import { Filter, Icon, SortDesc } from 'lucide-react';

function NoAssignments() {
  return (
    <h1>You don't have any assignments yet!</h1>
  )
}

export default function AssingmentPageClient({ assignments }: { assignments: AssignmentWithClass[] }) {
  const [searchValue, setSearchValue] = useState('');
  const [filters, setFilters] = useState();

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

  const filteredAssignmentsOnStatus: Record<keyof typeof AssignmentStatusFilters, AssignmentWithClass[]> = Object.fromEntries(
    Object.keys(AssignmentStatusFilters).map(status => {
      const filtered = status !== 'ALL' ? assignments.filter(v => v.status === status) : assignments;

      return [status, filtered];
    })
  ) as Record<keyof typeof AssignmentStatusFilters, AssignmentWithClass[]>;

  const StatusTabs: TabProps = {
    label: 'Assignments list',
    tabs: Object.entries(AssignmentStatusFilters).map(([key, { label }]) => {
      const mappedAssignment = filteredAssignmentsOnStatus[key as keyof typeof AssignmentStatusFilters];

      const searchedAssignments = useMemo(() => {
        if (!searchValue) return mappedAssignment;
        return mappedAssignment.filter(c => 
          c.title.toLowerCase().includes(searchValue.toLowerCase())
        );
      }, [mappedAssignment, searchValue]); 

      return {
        name: label,
        component: <AssignmentList assignments={searchedAssignments} type='block'/>
      }
    }),
    styles: WholeButtons
  };

  return (
    <>
      {assignments ? (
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
      ) : (
        <NoAssignments />
      )}
    </>
  )
}