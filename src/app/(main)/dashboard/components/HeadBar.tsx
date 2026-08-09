import style from './dashboard-components.module.scss';

import TimeCounter from './ui/Time';

export default function HeadBar() {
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