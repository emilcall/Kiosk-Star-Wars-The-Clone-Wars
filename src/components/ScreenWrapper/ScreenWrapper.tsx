import type { ReactNode } from 'react';
import styles from './ScreenWrapper.module.css';

interface ScreenWrapperProps {
  children: ReactNode;
  className?: string;
  modifier?: string;
}

export default function ScreenWrapper({
  children,
  className = '',
  modifier = '',
}: ScreenWrapperProps) {
  return (
    <section
      className={[styles.screen, modifier ? styles[modifier] : '', className]
        .filter(Boolean)
        .join(' ')}
    >
      <span className={`${styles.corner} ${styles.cornerTl}`} aria-hidden="true" />
      <span className={`${styles.corner} ${styles.cornerTr}`} aria-hidden="true" />
      <span className={`${styles.corner} ${styles.cornerBl}`} aria-hidden="true" />
      <span className={`${styles.corner} ${styles.cornerBr}`} aria-hidden="true" />
      {children}
    </section>
  );
}
