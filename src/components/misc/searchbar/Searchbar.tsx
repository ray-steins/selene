'use client';

import { Search } from 'lucide-react';
import style from './searchbar.module.scss';

import { Input } from '@/components/ui/input/Input';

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
      <Search className={style['search-bar-wrapper__icon']} />
      <Input 
        className={style['search-bar-wrapper__input']}
        placeholder='Search...'

        value={searchValue}
        onChange={handleChange}
      />
    </div>
  )
}