import style from './headbar.module.scss';

import TimeCounter from '@/components/misc/time/Time';

export default function Headbar() {
  return (
    <header className={style['head']}>
      <div className={style['head__left']}>

      </div>
      <div className={style['head__right']}>
        <TimeCounter includeDate/>
      </div>
    </header>
  )
}