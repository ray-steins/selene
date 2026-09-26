'use client';

import { createContext, useContext, useRef, useState, useEffect } from 'react';

import { ButtonVariants } from '../../_button';
import _Button from '../../_button';
import Portal from '@/components/containers/Portal';

import style from './dropdown.module.scss';

type DropdownContextValue = {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  triggerRef: React.RefObject<HTMLButtonElement | null>;
};

export type DropdownItemProps = {
  icon?: React.ReactElement
  text: string
  action?: <T>(params: T) => void;
  link?: string
};

export type DropdownItems = DropdownItemProps[];

type TriggerProps = {
  children: React.ReactNode;
  variant?: ButtonVariants;
};

const DropdownContext = createContext<DropdownContextValue | null>(null);

function useDropdownContext() {
  const ctx = useContext(DropdownContext);
  if (!ctx) {
    throw new Error('Dropdown compound components must be used within <Dropdown>');
  }
  return ctx;
}

function Trigger({ children, variant = 'primary' }: TriggerProps) {
  const { isOpen, setIsOpen, triggerRef } = useDropdownContext();

  return (
    <_Button
      ref={triggerRef}
      variant={variant}
      onClick={() => setIsOpen(!isOpen)}
    >
      { children }
    </_Button>
  );
}

function Menu({
  children
}: {
  children: React.ReactNode
}) {
  const { isOpen, triggerRef } = useDropdownContext();
  const [pos, setPos] = useState<React.CSSProperties>({});

  useEffect(() => {
    if (!isOpen) return;

    const updatePosition = () => {
      const rect = triggerRef.current?.getBoundingClientRect();
      if (!rect) return;
      setPos({
        position: 'absolute',
        top: rect.bottom + window.scrollY,
        left: rect.left + window.scrollX,
      });
    };

    updatePosition();

    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition, true);

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition, true);
    };
  }, [isOpen, triggerRef]);

  if (!isOpen) return null;

  return (
    <Portal>
      <div 
        className={style['menu']} 
        style={pos}
      >
        { children }
      </div>
    </Portal>
  )
}

function Item({
  text,
  icon,
  action,
  link
}: DropdownItemProps) {
  const { setIsOpen } = useDropdownContext();

  const handleClick = (e: React.MouseEvent) => {
    action?.(e);
    setIsOpen(false);
  };

  const content = (
    <div 
      role="menuitem" 
      tabIndex={0} 
      onClick={handleClick}

      className={style['item']}
    >
      {icon}
      {text}
    </div>
  );

  return link ? <a href={link}>{content}</a> : content;
}

export default function Dropdown({
  children
}: {
  children: React.ReactNode
}) {
  const [isOpen, setIsOpen] = useState(false);
  const triggerRef = useRef<HTMLButtonElement>(null);

  return (
    <DropdownContext.Provider value={{ isOpen, setIsOpen, triggerRef }}>
      { children }
    </DropdownContext.Provider>
  )
}

Dropdown.Trigger = Trigger;
Dropdown.Menu = Menu;
Dropdown.Item = Item;