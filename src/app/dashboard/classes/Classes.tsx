'use client'
import { useMemo, useRef } from "react";
import { useState, useOptimistic, startTransition } from "react";

import { createClass, updateClassName } from "@/actions/class/class";
import { APP_CONFIGS, ROUTES } from "@/constants/app";

import { PrimaryButton } from "@/components/ui/button";
import SearchBar from "@/components/misc/searchbar/Searchbar";

import style from './dashboard-classes.module.scss';
import { useSnackbarContext } from "@/components/ui/snackbar/snackbar";
import { Class } from "@/generated/prisma";

import { customAlphabet } from 'nanoid' 

function ClassCard({
  data,
  onRename,
  link
}: {
  data: Class
  onRename: (id: string, name: string) => void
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
}: {
  classList: Class[]
}) {
  const { addSnackbar } = useSnackbarContext();

  const [classes, setClasses] = useState(classList);
  const [searchValue, setSearchValue] = useState('');

  const [optimisticClass, applyOptimistic] = useOptimistic(classes,
    (state, action:
      | { type: 'add', class: Class }
      | { type: 'resolve', id: string, class: Class }
      | { type: 'rename', id: string, name: string }
      | { type: 'remove', id: string }
    ) => {
      if (action.type === 'add') return [...state, action.class];
      if (action.type === 'rename')
        return state.map((i) => (i.id === action.id ? { ...i, name: action.name } : i));
      if (action.type === 'remove')
        return state.filter(c => c.id !== action.id);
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
    const generateId = customAlphabet(
      APP_CONFIGS.nanoid.CHARS,
      APP_CONFIGS.nanoid.LENGTH
    );

    const tempUUID = generateId();
    const tempClass: Class = { 
      id: tempUUID,
      slug: `new-class-${optimisticClass.length}`, 
      name: `New Class ${optimisticClass.length}`,
    }

    startTransition(async () => {
      applyOptimistic({ type: 'add', class: tempClass });
      const res = await createClass({ name: undefined });
      if (!res.success) { 
        addSnackbar({ text: res.message, state: 'error' });

        return;
      };
      
      setClasses(prev => [...prev, { ...res.data }]);
    })
  }

  function handleRename(id: string, name: string) {
    startTransition(async () => {
      applyOptimistic({ type: 'rename', id, name });
      
      await updateClassName({ id, name });
      setClasses((prev) => prev.map((v) => (v.id === id ? { ...v, name } : v)));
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