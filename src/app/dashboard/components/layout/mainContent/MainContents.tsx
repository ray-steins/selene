import style from './main-content.module.scss';

export default function MainContents({ children }: { children: React.ReactNode }) {
  return (
    <main className={style['main-contents-container']}>
      <div className={style['main-contents-wrapper']}>
        { children }
      </div>
    </main>
  )
}