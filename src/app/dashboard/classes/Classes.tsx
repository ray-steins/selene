'use client'
import { useContext, useMemo, useRef } from "react";
import { useState, useOptimistic, startTransition } from "react";

import { createClass, updateClassName } from "@/actions/class/class";
import { removeUserFromClass } from "@/actions/user";
import { ClassType } from "./page";
import { ROUTES } from "@/constants/app";

import { PrimaryButton } from "@/components/ui/button";
import SearchBar from "@/components/misc/searchbar/Searchbar";

import style from './dashboard-classes.module.scss';
import { useSnackbarContext } from "@/components/ui/snackbar/snackbar";
import { redirect } from "next/navigation";
import { useSession } from "@/lib/auth-client";
import { useRouter } from "next/router";

function ClassCard({
  data,
  onRename,
  link
}: {
  data: ClassType
  onRename: (slug: string, name: string) => void
  link: string
}) {
  const [editing, setEditing] = useState(false);
  const [value, setValue] = useState(data.name);
  const inputRef = useRef<HTMLInputElement>(null);

  function commit() {
    setEditing(false);
    if (value.trim() && value !== data.name) {
      onRename(data.slug, value.trim());
    } else {
      setValue(data.name);
    }
  }

  return (
    <div className={style['class-card-container']}>
      <a href={link} className={style['class-card-container__wrapper-link']}>
        <div
          className={style['class-card-container__wrapper-link__box']}
        />      
      </a>
      <div className={style['class-card-container__class-name-wrapper']}>
        {editing ? (
          <input 
            className={`${style['class-card-container__class-name-wrapper__input']} ${style['class-name-edit']}`}
            value={value}
            ref={inputRef}
            onChange={(e) => setValue(e.target.value)}
            onBlur={commit}
            onKeyDown={(e) => {
              if (e.key === 'Enter') commit();
              if (e.key === 'Escape') {
                setValue(data.name);
                setEditing(false);
              }
            }}        
          />
        ): (
          <span 
            onDoubleClick={() => setEditing(true)}

            className={`${style['class-card-container__class-name-wrapper__name']} ${style['class-name-edit']}`}
          >
            { data.name}
          </span>
        )}
      </div>
    </div>
  )
}

export default function ClassesPageClient({
  classList,
  currentUserId
}: {
  classList: ClassType[],
  currentUserId: string
}) {
  const { addSnackbar } = useSnackbarContext();

  const [classes, setClasses] = useState(classList);
  const [searchValue, setSearchValue] = useState('');

  const [optimisticClass, applyOptimistic] = useOptimistic(classes,
    (state, action:
      | { type: 'add', class: ClassType }
      | { type: 'resolve', slug: string, class: ClassType }
      | { type: 'rename', slug: string, name: string }
      | { type: 'remove', slug: string }
    ) => {
      if (action.type === 'add') return [...state, action.class];
      if (action.type === 'rename')
        return state.map((i) => (i.slug === action.slug ? { ...i, name: action.name } : i));
      if (action.type === 'remove')
        return state.filter(c => c.slug !== action.slug);
      return state;
    } 
  )

  const filteredClasses = useMemo(() => {
    if (!searchValue) return classes;
    return optimisticClass.filter(c => 
      c.name.toLowerCase().includes(searchValue.toLowerCase())
    );
  }, [classes, searchValue]);

  function addClass() {
    const tempClass: ClassType = { slug: `new-class-${optimisticClass.length}`, name: `New Class ${optimisticClass.length}` }

    startTransition(async () => {
      applyOptimistic({ type: 'add', class: tempClass });
      try {
        const r = await createClass({ name: undefined });
        if (!r.success) { 
          addSnackbar({ text: 'Could not create class', state: 'error' });

          return;
        };
        
        setClasses(prev => [...prev, { name: r.data.name, slug: r.data.slug }]);
      } catch (error) {
        alert('Failed to create class instance')
      }
    })
  }

  function removeClass(slug: string) {
    startTransition(async () => {
      applyOptimistic({ type: 'remove', slug });
      try {
        await removeUserFromClass({
          userId: currentUserId,
          classSlug: slug
        });
        setClasses(prev => prev.filter(c => c.slug !== slug))
      } catch (error) {
        alert(`Failed to remove class ${slug}`)
      }
    })
  }

  function handleRename(slug: string, name: string) {
    startTransition(async () => {
      applyOptimistic({ type: 'rename', slug, name });
      await updateClassName(slug, name);
      setClasses((prev) => prev.map((v) => (v.slug === slug ? { ...v, name } : v)));
    });
  }

  const ClassListComponent = () => {
    return (
      <div className={style['classes-container__class-list']}>
        {filteredClasses.map((v, i) => {
          const link = `${ROUTES.dashboard.classes}/${v.slug}`;

          return (
            <div key={`${v}-${i}`} className={style['classes-container__class-wrapper']}>
              <ClassCard data={v} onRename={handleRename} link={link} />
              <button type='button' onClick={() => removeClass(v.slug)}>Remove</button>              
            </div>
          )
        })}
      </div>
    )
  }

  const NoResults = () => {
    return (
      <div className={style['classes-container__class-list__no-result']}>
        <span className={style['classes-container__class-list__no-result__title']}>No results for</span>
        <span className={style['classes-container__class-list__no-result__search-value']}>
          "{ searchValue }".
        </span>
      </div>
    )
  }

  return (
    <div className={style['classes-container']}>
      <div className={style['classes-container__search']}>
        <SearchBar 
          className={style['casses-container__search__search-bar']}
        
          searchValue={searchValue}
          setSearchValue={setSearchValue}
        />
        <PrimaryButton 
          type='button' 
          onClick={addClass}
          className={style['classes-container__search__button']}
        >
          Add Class
        </PrimaryButton>
      </div>
      {filteredClasses.length <= 0 ? <NoResults /> : <ClassListComponent />}
    </div>
  )
}