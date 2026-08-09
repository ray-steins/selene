'use client'

import { useEffect, useRef } from 'react';
import { fixDate } from '@/lib/utils/dateUtils';

import style from './dashboard-ui-components.module.scss';

const TIME_FORMAT: Intl.DateTimeFormatOptions = {
  hour: '2-digit',
  minute: '2-digit',
};

export default function TimeCounter({
  includeDate
}: {
  includeDate?: boolean
}) {
  const timeRef = useRef<HTMLSpanElement>(null);
  const dateRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const update = () => {
      const now = new Date();
      if (timeRef.current) {
        timeRef.current.textContent = now.toLocaleTimeString([], TIME_FORMAT);
      }
      if (includeDate && dateRef.current) {
        dateRef.current.textContent = fixDate(now);
      }
    };

    update();
    const timer = setInterval(update, 10_000);

    return () => clearInterval(timer);
  }, [includeDate]);

  return (
    <div className={style['time-wrapper']}>
      {includeDate && <span ref={dateRef}>{fixDate(new Date())}</span>}
      <span ref={timeRef}>{new Date().toLocaleTimeString([], TIME_FORMAT)}</span>
    </div>
  );
}