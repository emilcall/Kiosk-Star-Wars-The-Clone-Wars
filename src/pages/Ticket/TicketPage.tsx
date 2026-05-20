import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { QRCodeSVG } from 'qrcode.react';
import { gsap } from 'gsap';
import { useReservation } from '../../context/ReservationContext';
import ScreenWrapper from '../../components/ScreenWrapper/ScreenWrapper';
import styles from './TicketPage.module.css';

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return (
    d.toLocaleDateString('nl-BE', { day: 'numeric', month: 'long', year: 'numeric' }) +
    ` · ${d.toLocaleTimeString('nl-BE', { hour: '2-digit', minute: '2-digit' })}`
  );
}

function generateOrderId(): string {
  return `RC-${Math.floor(1000 + Math.random() * 9000)}`;
}

export default function TicketPage() {
  const navigate   = useNavigate();
  const { state, reset, markTicketReady, clearTicketReady } = useReservation();
  const ticketRef  = useRef<HTMLElement>(null);
  const orderId    = useRef(generateOrderId());

  useEffect(() => {
    clearTicketReady();
  }, []);

  useEffect(() => {
    if (!ticketRef.current) return;
    gsap.fromTo(
      ticketRef.current,
      { y: -30, opacity: 0, scaleY: 0.6 },
      { y: 0, opacity: 1, scaleY: 1, duration: 0.6, ease: 'back.out(1.4)', delay: 0.2 },
    );
  }, []);

  const hasBooking =
    state.selectedScreening && state.selectedSeats.length > 0;

  const screening = state.selectedScreening;
  const seats     = state.selectedSeats;
  const total     = screening ? seats.length * screening.price : 0;

  const qrValue = screening
    ? JSON.stringify({
        order: orderId.current,
        event: screening.title,
        seats: seats.join(','),
        total: `€${total}`,
      })
    : orderId.current;

  const handleNewReservation = () => {
    reset();
    navigate('/overzicht');
  };

  return (
    <ScreenWrapper>
      <img
        src="/afbeeldingen/PhaseIICloneTrooper-TVE.webp"
        alt=""
        aria-hidden="true"
        className={styles.trooper}
      />

      <header className={styles.header}>
        <p className="eyebrow">▸ Stap 5 · Missie Voltooid</p>
        <h2 className={styles.heading}>Jouw ticket is klaar, trooper</h2>
      </header>

      {hasBooking && screening ? (
        <article className={styles.ticket} ref={ticketRef}>
          
          <div className={styles.ticketLeft}>
            <img
              src="/afbeeldingen/Emblem_of_the_Galactic_Republic.svg"
              alt=""
              className={styles.ticketEmblem}
            />
            <p className={styles.ticketEvent}>{screening.title}</p>
            <p className={styles.ticketSubtitle}>{screening.subtitle}</p>
            <p className={styles.ticketMeta}>{formatDateTime(screening.dateTime)}</p>
            <p className={styles.ticketMeta}>
              {screening.hallId.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}
            </p>
            <p className={styles.ticketSeats}>🪑 {seats.join(', ')}</p>
            <p className={styles.ticketPrice}>€{total}</p>
          </div>

          <div className={styles.ticketDivider} aria-hidden="true">
            {Array.from({ length: 12 }).map((_, i) => (
              <span key={i} className={styles.ticketNotch} />
            ))}
          </div>

          <div className={styles.ticketRight}>
            <div
              className={styles.qrWrap}
              aria-label="QR-code voor ticket"
              onClick={markTicketReady}
              style={{ cursor: 'pointer' }}
              title="Scan om timer te starten"
            >
              <QRCodeSVG
                value={qrValue}
                size={110}
                bgColor="transparent"
                fgColor="var(--shadow-wash)"
                level="M"
              />
            </div>
            <p className={styles.orderId}>Order #{orderId.current}</p>
          </div>
        </article>
      ) : (
        <p className={styles.empty}>Geen reservering gevonden.</p>
      )}

      <footer className={styles.footer}>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={handleNewReservation}
        >
          Nieuwe Reservering
        </button>
        <button
          type="button"
          className="btn btn--primary btn--lg btn--glow"
          onClick={() => { markTicketReady(); window.print(); }}
        >
          Print Ticket 🖨
        </button>
      </footer>
    </ScreenWrapper>
  );
}
