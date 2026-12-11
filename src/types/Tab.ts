type TabItem = {
  name: string,
  component: React.ReactNode,
  force?: boolean  
}

export type TabProps = {
  label: string,
  tabs: TabItem[],
  styles?: TabStyles
}

export type TabStyles = {
  root?: TabStyleTypes,
  list?: TabStyleTypes,
  trigger?: TabStyleTypes,
  contents?: TabStyleTypes
}
export type TabStyleTypes = React.CSSProperties | string | undefined;
export type TabStyleTypesSlugs = 'css' | 'class' | undefined; 