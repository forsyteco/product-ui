import { type ReactNode } from 'react';
import { Transition as HeadlessTransition } from '@headlessui/react';
import { cn } from '../utils/tailwind';

export type TransitionProps = Readonly<{
  show?: boolean;
  children: ReactNode;
  className?: string;
  enter?: string;
  enterFrom?: string;
  enterTo?: string;
  leave?: string;
  leaveFrom?: string;
  leaveTo?: string;
}>;

function Transition({
  show,
  children,
  className,
  enter = 'transition ease-out duration-200',
  enterFrom = 'opacity-0',
  enterTo = 'opacity-100',
  leave = 'transition ease-in duration-150',
  leaveFrom = 'opacity-100',
  leaveTo = 'opacity-0',
}: TransitionProps) {
  return (
    <HeadlessTransition
      show={show}
      enter={cn(enter)}
      enterFrom={cn(enterFrom)}
      enterTo={cn(enterTo)}
      leave={cn(leave)}
      leaveFrom={cn(leaveFrom)}
      leaveTo={cn(leaveTo)}
    >
      <div className={cn(className)}>{children}</div>
    </HeadlessTransition>
  );
}

export { Transition };

