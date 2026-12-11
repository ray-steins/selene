import { LucideIcon } from 'lucide-react';
import style from './dashboard-container.module.scss';

type DashboardContainerProps = {
  title?: React.ReactNode
} & React.ComponentProps<'div'>

export default function DashboardContainer({
  children,
  className,
  title,
  ...props
}: DashboardContainerProps) {
  return (
    <div
      {...props}
      className={`${style['dashboard-container']} ${className}`}
    >
      {title && (
        <div>
          <h1 className={style['dashboard-container__title']}>{ title }</h1>
        </div>        
      )}
      { children }
    </div>
  )
}

export function DashboardMinorContainer({
  children,
  className,
  title,
  icon,
  ...props
}: { icon?: LucideIcon } & DashboardContainerProps) {
  const Icon = icon;

  return (
    <div
      className={`${style['dashboard-container--minor']} ${className}`}
      {...props}
    >
      <div className={style['dashboard-container--minor__title']}>
        {Icon && (
          <Icon className={style['dashboard-container--minor__title__icon']}/>
        )}
        <h1 className={style['dashboard-container--minor__title__text']}>{ title }</h1>
      </div>
      { children }
    </div>
  )
}

export function DashboardPercentageContainer({
  title,
  value,
  max,
  ...props
}: {
  value: number,
  max: number
} & DashboardContainerProps) {
  const percentage = (value / max) * 100;
  const barLength = '20vw';

  return (
    <DashboardMinorContainer
      title={title}
      {...props}
    >
      <div
        className={style['dashboard-percentage-container-wrapper']}
      >
        {!Number.isNaN(percentage) ? (
          <>
            <span className={style['dashboard-percentage-container-wrapper__ratio']}>         
              <span className={style['dashboard-percentage-container-wrapper__ratio__value']}>{value}</span>
              /{max}
            </span>
            <div className={style['dashboard-percentage-container-wrapper__progress']}>
              <div
                style={{
                  width: `${barLength}`,
                  height: '15px',
                  borderRadius: '999px',
                  backgroundColor: 'var(--color-foreground-inverse)'
                }}
              >
                <div
                  style={{
                    width: `calc(${barLength} * (${ percentage / 100 }))`,
                    height: '15px',
                    borderRadius: '999px',
                    backgroundColor: 'var(--color-primary)',
                  }}
                />
              </div>
              <span className={style['dashboard-percentage-container-wrapper__progress-bar__percentage']}>{ Math.round(percentage) }%</span>
            </div>
          </>
        ): (
          <span
            className={style['dashboard-percentage-container-wrapper__ratio__value']}
          >
            No assignments
          </span>
        )}
      </div>
    </DashboardMinorContainer>
  )
}