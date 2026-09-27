import { ReactNode } from 'react';
import { Container } from './Container';

interface SectionProps {
  id?: string;
  children: ReactNode;
  className?: string;
  bordered?: boolean;
}

export function Section({
  id,
  children,
  className = '',
  bordered = true,
}: SectionProps) {
  return (
    <section
      id={id}
      className={`relative py-28 md:py-40 ${bordered ? 'border-t border-line' : ''} ${className}`}
    >
      <Container>{children}</Container>
    </section>
  );
}