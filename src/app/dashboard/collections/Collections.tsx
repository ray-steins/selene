'use client';

import { createClass } from "@/actions/class/class";
import { PrimaryButton } from "@/components/ui/button"
import { useDialogContext } from "@/components/ui/dialog/Dialog";
import Dropdown from "@/components/ui/dropdown/dropdown";
import { useSnackbarContext } from "@/components/ui/snackbar/snackbar";
import { Class, ClassCollection } from "@/generated/prisma/client"
import { capitalize, generateShortId, neutralizeString } from "@/lib/utils/stringUtils"
import { DatabaseAction } from "@/types/Database"
import { DropdownConfig } from "@/types/Dropdown";
import { startTransition, Suspense, use, useEffect, useOptimistic, useState } from "react"
import { flushSync } from "react-dom";

import style from './collections.module.scss';
import Link from "next/link";
import { TabProps } from "@/types/Tab";
import { Tab } from "@/components/containers/tab/Tab";
import { WholeButtons } from "@/components/containers/tab/styles/tabStyles";
import { LucideIcon } from "lucide-react";
import Loading from "../loading";

function NoCollections() {
  return (
    <h3>You don't have any collections or classes yet</h3>
  )
}

function ItemCard({
  data,
  icon,
}: {
  data: Class | ClassCollection,
  icon: LucideIcon
}) {
  return (
    <div className={style['card']}>
      <div>

      </div>
      <div>
        
      </div>
    </div>
  )
}

function CollectionSection({
  items,
}: {
  items: {
    name: string,
    id: string,
  }[]
}) {
  return (
    <div className={style['section']}>
      <div className={style['section__body']}>
        <ul className={style['section__body__list']}>
          {items.map(item => {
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

function CollectionResponseSection({
  response,
}: {
  response: DatabaseAction<{ id: string; name: string }[]>,
}) {
  const result = use(response);

  if (!result.success) {
    return <div>{result.message}</div>;
  }

  return <CollectionSection items={result.data} />;
}

export default function CollectionsPageClient({
  res
}: {
  res: Record<string, DatabaseAction<{ id: string; name: string }[]>>
}) {
  const CollectionTabs: TabProps = {
    label: 'Collections',
    tabs: Object.entries(res).map(([resource, response]) => ({
      name: capitalize(resource),
      component: (
        <Suspense fallback={<Loading />}>
          <CollectionResponseSection response={response} />
        </Suspense>
      )
    })),
    styles: WholeButtons    
  }

  return (
    <>
      <Tab data={CollectionTabs} />
    </>
  )
}