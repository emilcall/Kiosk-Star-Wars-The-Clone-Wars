import { NavLink } from 'react-router-dom';
import type { Step } from '../../types';
import styles from './Stepper.module.css';

const STEPS: Step[] = [
  { id: 'welkom',      label: 'Welkom',    path: '/' },
  { id: 'overzicht',   label: 'Overzicht', path: '/overzicht' },
  { id: 'stoelen',     label: 'Stoelen',   path: '/stoelen' },
  { id: 'bevestiging', label: 'Bevestig',  path: '/bevestiging' },
  { id: 'betaling',    label: 'Betaling',  path: '/betaling' },
  { id: 'ticket',      label: 'Ticket',    path: '/ticket' },
];

interface StepperProps {
  currentPath: string;
}

export default function Stepper({ currentPath }: StepperProps) {
  const currentIndex = STEPS.findIndex(
    (s) =>
      s.path === currentPath ||
      (s.path === '/stoelen' && currentPath.startsWith('/stoelen')),
  );

  return (
    <nav className={styles.stepper} aria-label="Reservatie flow">
      {STEPS.map((step, i) => {
        const isDone   = i < currentIndex;
        const isActive = i === currentIndex;

        const stepClass = [
          styles.step,
          isDone   ? styles.stepDone   : '',
          isActive ? styles.stepActive : '',
          i === 0              ? styles.stepFirst : '',
          i === STEPS.length - 1 ? styles.stepLast  : '',
        ]
          .filter(Boolean)
          .join(' ');

        return (
          <NavLink
            key={step.id}
            to={step.path}
            className={stepClass}
            aria-current={isActive ? 'step' : undefined}
          >
            <span className={styles.icon}>⬢</span>
            <span className={styles.label}>{step.label}</span>
          </NavLink>
        );
      })}
    </nav>
  );
}
