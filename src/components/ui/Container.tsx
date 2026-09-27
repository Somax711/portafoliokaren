import { ReactNode } from 'react';

interface ContainerProps {
  children: ReactNode;
  className?: string;
}

export function Container({ children, className = '' }: ContainerProps) {
  return (
    <div
      className={`mx-auto w-full max-w-6xl px-6 sm:px-10 md:px-14 lg:px-20 ${className}`}
    >
      {children}
    </div>
  );
}