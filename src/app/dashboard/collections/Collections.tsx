'use client';

import { createClass } from "@/actions/class/class";
import { PrimaryButton } from "@/components/ui/button"
import { useDialogContext } from "@/components/ui/dialog/Dialog";
import Dropdown from "@/components/ui/dropdown/dropdown";
import Form from "@/components/ui/form/Form";
import { Input } from "@/components/ui/input/Input";
import { useSnackbarContext } from "@/components/ui/snackbar/snackbar";
import { Class, ClassCollection } from "@/generated/prisma"
import { capitalize, generateShortId, neutralizeString } from "@/lib/utils/stringUtils"
import { DatabaseAction } from "@/types/Database"
import { DropdownConfig } from "@/types/Dropdown";
import { startTransition, useEffect, useOptimistic, useState } from "react"
import { flushSync } from "react-dom";

import style from './collections.module.scss';
import Link from "next/link";
import { TabProps } from "@/types/Tab";
import { Tab } from "@/components/containers/tab/Tab";
import { WholeButtons } from "@/components/containers/tab/styles/tabStyles";

type Resources = {
  classes: Class[],
  collections: ClassCollection[]
}

type TempItem = {
  id: string,
  shortId: string
  name: string,
}

type OptimisticResourceAction =
  | { type: 'add-item', key: keyof Resources, item: TempItem }
  | { type: 'resolve-class', id: string, item: Class }
  ``
function optimisticResourceReducer(
  state: Resources,
  action: OptimisticResourceAction
): Resources {
  if (action.type === 'add-item') {
    return {...state, [action.key]: [...state[action.key], action.item]}
  }

  return {
    ...state,
    classes: [
      ...state.classes.filter(item => item.id !== action.id && item.id !== action.item.id),
      action.item
    ]
  }
}

function NoCollections() {
  return (
    <h3>You don't have any collections or classes yet</h3>
  )
}

function CollectionSection({
  data,
  title,
}: {
  data: (Class | ClassCollection)[],
  title: string
}) {
  return (
    <div className={style['section']}>
      <div className={style['section__head']}>
        <h1 className={style['section__head__title']}>{ title }</h1>
      </div>
      <div className={style['section__body']}>
        <ul className={style['section__body__list']}>
          {data.map(item => {
            return (
              <li
                key={item.id}

                className={style['section__body__list__item']}
              >
                <div className={style['section__body__list__item__card']}>
                  <Link href='/' className={style['section__body__list__item__card__link-wrapper']}>
                    <div className={style['section__body__list__item__card__link-wrapper__box']} />
                  </Link>
                  <div className={style['section__body__list__item__card__text-wrapper']}>
                    <span className={style['section__body__list__item__card__text-wrapper__text']}>
                      { item.name }
                    </span>
                  </div>
                </div>
              </li>
            )
          })}
        </ul>
      </div>
    </div>
  )
}

function AddItemDropdown({
  items
}: {
  items: {
    label: string,
    action: (args: any[]) => void;
  }[]
}) {
  const AddItemDropdown = Object.fromEntries(
    items.map(item => {
      const key = neutralizeString(item.label);

      return [key, {
        label: item.label,
        action: item.action
      }]
    })
  ) as DropdownConfig;

  return (
    <>
      <Dropdown config={AddItemDropdown as DropdownConfig}>
        <Dropdown.Trigger>
          <PrimaryButton>Add</PrimaryButton>
        </Dropdown.Trigger>
      </Dropdown>
    </>
  )
}

export default function CollectionsPageClient({
  res
}: {
  res: {
    classes: DatabaseAction<Class[]>
    collections: DatabaseAction<ClassCollection[]>
  }
}) {
  const { addSnackbar } = useSnackbarContext();
  const { openDialog, closeDialog } = useDialogContext();
  
  const [resources, setResources] = useState<Resources>({
    classes: [],
    collections: []
  });

  useEffect(() => {
    Object.entries(res).forEach(([key, promise]) => {
      promise.then((response) => {
        setResources((prev) => ({
          ...prev,
          [key]: response.data
        }));
      });
    });
  }, [res]);

  const [optimisticResources, applyOptimisticResources] = useOptimistic(
    resources,
    optimisticResourceReducer
  )

  const handleCreateClass = (name: string) => {
    const tempId = generateShortId();
    const tempClass: Class = {
      id: tempId,
      shortId: `${neutralizeString(name)}-${optimisticResources.classes.length}`,
      name
    }

    flushSync(() => {
      closeDialog();
    });

    startTransition(async () => {
      applyOptimisticResources({ type: 'add-item', key: 'classes', item: tempClass });

      const res = await createClass({ name });
      if (!res.success) {
        addSnackbar({ text: res.message, state: 'error' });
        return;
      }

      applyOptimisticResources({ type: 'resolve-class', id: tempId, item: res.data });
      setResources(prev => prev.classes.some(item => item.id === res.data.id)
        ? prev
        : { ...prev, classes: [...prev.classes, res.data] }
      );
      addSnackbar({ text: 'Class added' });
    });
  }

  const handleCreateCollection = (name: string) => {
    const tempId = generateShortId();
    const tempCollection = {
      path: '/',
      name
    }
  }

  const AddItems = [
    {
      label: 'Class',
      action: () => {
        openDialog({
          title: 'Enter name',
          description: 'Enter the class name',
          dialogContents: (
            <div>
              <Form handleSubmit={(_state: void, formData: FormData) => {
                const nameEntry = formData.get('className');

                const name = nameEntry ? nameEntry.toString() : 'New Class'
                handleCreateClass(name);
              }}>
                <Form.InputSection>
                  <Input 
                    name='className'
                  />
                </Form.InputSection>
                <Form.SubmitSection>
                  <PrimaryButton>
                    Add
                  </PrimaryButton>
                </Form.SubmitSection>
              </Form>
            </div>
          )
        });
      }
    },
    {
      label: 'Collection',
      action: () => {
        addSnackbar({ text: 'Collection added', state: 'success' })
      }
    }
  ];

  const CollectionTabs: TabProps = {
    label: 'Collection Tabs',
    tabs: Object.entries(optimisticResources).map(([key, items]) => {
      const name = capitalize(key);

      return {
        name,
        component: <CollectionSection key={name} title={name} data={items}/>
      }
    }),
    styles: WholeButtons
  }

  return (
    <div style={{ height: '100%' }}>
      <div>
        <AddItemDropdown items={AddItems}/>
      </div>
      <Tab data={CollectionTabs}/>
    </div>
  )
}