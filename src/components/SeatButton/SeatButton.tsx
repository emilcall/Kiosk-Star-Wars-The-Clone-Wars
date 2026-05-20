import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import type { SeatStatus } from '../../types';
import styles from './SeatButton.module.css';

interface SeatButtonProps {
  seatId:   string;
  number:   number;
  status:   SeatStatus;
  onToggle: (seatId: string) => void;
}

export default function SeatButton({ seatId, number, status, onToggle }: SeatButtonProps) {
  const ref  = useRef<HTMLButtonElement>(null);
  const prev = useRef<SeatStatus>(status);


  useEffect(() => {
    if (!ref.current) return;
    if (status === prev.current) return;
    prev.current = status;

    if (status === 'selected') {
      gsap.fromTo(
        ref.current,
        { scale: 0.85 },
        { scale: 1, duration: 0.25, ease: 'back.out(2)' },
      );
    } else if (status === 'free') {
      gsap.fromTo(
        ref.current,
        { scale: 1.1 },
        { scale: 1, duration: 0.2, ease: 'power2.out' },
      );
    }
  }, [status]);

  const isTaken = status === 'taken';

  return (
    <button
      ref={ref}
      type="button"
      className={`${styles.seat} ${styles[`seat--${status}`]}`}
      aria-label={`${seatId}${isTaken ? ' bezet' : status === 'selected' ? ' geselecteerd' : ''}`}
      aria-pressed={status === 'selected' ? true : undefined}
      disabled={isTaken}
      onClick={() => !isTaken && onToggle(seatId)}
    >
      {number}
    </button>
  );
}
