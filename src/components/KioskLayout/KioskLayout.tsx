import { useCallback, useRef, useEffect } from 'react';
import { Outlet, useLocation, useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import StatusBar from '../StatusBar/StatusBar';
import Stepper from '../Stepper/Stepper';
import KioskFooter from '../KioskFooter/KioskFooter';
import { useInactivityTimer } from '../../hooks/useInactivityTimer';
import { useReservation } from '../../context/ReservationContext';
import styles from './KioskLayout.module.css';

const INACTIVITY_TIMEOUT = 30;

export default function KioskLayout() {
  const navigate  = useNavigate();
  const location  = useLocation();
  const outletRef = useRef<HTMLDivElement>(null);
  const { state, reset } = useReservation();

  const isWelcome  = location.pathname === '/';
  const isPayment  = location.pathname === '/betaling';
  const isTicket   = location.pathname === '/ticket';


  const timerEnabled = !isWelcome && !isPayment && (!isTicket || state.ticketReady);

  const handleTimeout = useCallback(() => {
    reset();
    navigate('/');
  }, [navigate, reset]);

  const remaining = useInactivityTimer(INACTIVITY_TIMEOUT, handleTimeout, timerEnabled);


  useEffect(() => {
    if (!outletRef.current) return;
    gsap.fromTo(
      outletRef.current,
      { opacity: 0, y: 18 },
      { opacity: 1, y: 0, duration: 0.4, ease: 'power2.out' },
    );
  }, [location.pathname]);

  return (
    <>
      <div className={styles.scanlines} aria-hidden="true" />
      <main className={styles.kiosk}>
        <StatusBar remaining={remaining} timerActive={timerEnabled} />
        <Stepper currentPath={location.pathname} />

        <div className={styles.pageContent} ref={outletRef}>
          <Outlet />
        </div>

        <KioskFooter />
      </main>
    </>
  );
}
