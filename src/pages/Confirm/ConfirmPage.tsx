import { useNavigate } from 'react-router-dom';
import { useReservation } from '../../context/ReservationContext';
import ScreenWrapper from '../../components/ScreenWrapper/ScreenWrapper';
import styles from './ConfirmPage.module.css';

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return (
    d.toLocaleDateString('nl-BE', { day: 'numeric', month: 'long', year: 'numeric' }) +
    ` · ${d.toLocaleTimeString('nl-BE', { hour: '2-digit', minute: '2-digit' })}`
  );
}

export default function ConfirmPage() {
  const navigate = useNavigate();
  const { state } = useReservation();

  if (!state.selectedScreening || state.selectedSeats.length === 0) {
    return (
      <ScreenWrapper>
        <p className={styles.empty}>Geen reservering gevonden.</p>
        <button type="button" className="btn btn--ghost" onClick={() => navigate('/overzicht')}>
          ← Terug naar overzicht
        </button>
      </ScreenWrapper>
    );
  }

  const { selectedScreening: s, selectedSeats } = state;
  const totalPrice = selectedSeats.length * s.price;

  return (
    <ScreenWrapper>
      <img
        src="/afbeeldingen/Rex_relationship.webp"
        alt=""
        aria-hidden="true"
        className={styles.deco}
      />

      <header className={styles.header}>
        <p className="eyebrow">▸ Stap 3 · Missie Bevestiging</p>
        <h2 className={styles.heading}>Controleer je reservering</h2>
      </header>

      <dl className={styles.summary}>
        <div className={styles.row}>
          <dt className={styles.label}>Evenement</dt>
          <dd className={styles.value}>{s.title}</dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.label}>Reeks</dt>
          <dd className={styles.value}>{s.subtitle}</dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.label}>Datum &amp; Tijd</dt>
          <dd className={styles.value}>{formatDateTime(s.dateTime)}</dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.label}>Zaal</dt>
          <dd className={styles.value}>{s.hallId.replace('-', ' ').replace(/\b\w/g, (c) => c.toUpperCase())}</dd>
        </div>
        <div className={styles.row}>
          <dt className={styles.label}>Stoelen</dt>
          <dd className={styles.value}>{selectedSeats.join(', ')}</dd>
        </div>
        <div className={`${styles.row} ${styles.rowTotal}`}>
          <dt className={styles.label}>Totaalbedrag</dt>
          <dd className={`${styles.value} ${styles.valueTotal}`}>€{totalPrice}</dd>
        </div>
      </dl>

      <div className={styles.notice}>
        <p>Je gegevens worden versleuteld via Republic HoloNet Protocol v4.2</p>
      </div>

      <footer className={styles.footer}>
        <button
          type="button"
          className="btn btn--ghost"
          onClick={() => navigate(-1)}
        >
          ← Vorige
        </button>
        <button
          type="button"
          className="btn btn--primary btn--lg btn--glow"
          onClick={() => navigate('/betaling')}
        >
          Bevestig &amp; Betaal
        </button>
      </footer>
    </ScreenWrapper>
  );
}
