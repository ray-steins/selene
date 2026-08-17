'use client';

import style from './searchbar.module.scss';

import { Input } from '@/components/ui/inputs/Input';

type SearchBarProps = {
  searchValue: string,
  setSearchValue: React.Dispatch<React.SetStateAction<string>>  
} & React.ComponentProps<'div'>

export default function SearchBar({
  searchValue,
  setSearchValue,
  className,
  ...props
}: SearchBarProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setSearchValue(e.target.value);
  }

  return (
    <div 
      className={`${className} ${style['search-bar-wrapper']}`}
      {...props}
    >
      <Input 
        className={style['search-bar-wrapper__bar']}
        placeholder='Search...'

        value={searchValue}
        onChange={handleChange}
      />
    </div>
  )
}