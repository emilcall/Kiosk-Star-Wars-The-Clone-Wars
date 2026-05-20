import { useParams, useNavigate } from 'react-router-dom';
import eventsData from '../../data/events.json';
import type { Screening, Hall, SeatStatus } from '../../types';
import { useReservation } from '../../context/ReservationContext';
import SeatButton from '../../components/SeatButton/SeatButton';
import ScreenWrapper from '../../components/ScreenWrapper/ScreenWrapper';
import styles from './SeatsPage.module.css';

export default function SeatsPage() {
  const { screeningId } = useParams<{ screeningId: string }>();
  const navigate         = useNavigate();
  const { state, selectScreening, toggleSeat } = useReservation();

  const screening = (eventsData.screenings as Screening[]).find(
    (s) => s.id === screeningId,
  );
  const hall = (eventsData.halls as Hall[]).find(
    (h) => h.id === screening?.hallId,
  );


  if (screening && state.selectedScreening?.id !== screening.id) {
    selectScreening(screening);
  }

  if (!screening || !hall) {
    return (
      <ScreenWrapper>
        <p className={styles.error}>Vertoning niet gevonden.</p>
        <button type="button" className="btn btn--ghost" onClick={() => navigate('/overzicht')}>
          ← Terug naar overzicht
        </button>
      </ScreenWrapper>
    );
  }

  const getSeatStatus = (seatId: string): SeatStatus => {
    if (state.selectedSeats.includes(seatId)) return 'selected';
    if (screening.takenSeats.includes(seatId))  return 'taken';
    return 'free';
  };

  const totalPrice = state.selectedSeats.length * screening.price;

  return (
    <ScreenWrapper>
      
      <header className={styles.header}>
        <div>
          <p className="eyebrow">▸ Stap 2 · Stoelselectie</p>
          <h2 className={styles.heading}>{hall.name} · {screening.title}</h2>
          <p className="text-muted">{hall.type} · Toegang 30 min voor aanvang</p>
        </div>

        
        <div className={styles.legend} aria-label="Legenda">
          <span className={styles.legendItem}>
            <span className={`${styles.legendSeat} ${styles['legendSeat--free']}`} />
            Beschikbaar
          </span>
          <span className={styles.legendItem}>
            <span className={`${styles.legendSeat} ${styles['legendSeat--selected']}`} />
            Geselecteerd
          </span>
          <span className={styles.legendItem}>
            <span className={`${styles.legendSeat} ${styles['legendSeat--taken']}`} />
            Bezet
          </span>
        </div>
      </header>

      
      <div className={styles.seatMap}>
        <div className={styles.screenLabel}>
          <span className={styles.screenLine} />
          <span className={styles.screenText}>HOLO-PROJECTIESCHERM</span>
          <span className={styles.screenLine} />
        </div>

        <div
          className={styles.grid}
          role="grid"
          aria-label={`Stoelen ${hall.name}`}
          style={{
            gridTemplateColumns: `2rem repeat(${hall.rows[0].slots.length}, 2.2rem)`,
          }}
        >
          {hall.rows.map((row) => (
            <>
              <span key={`label-${row.label}`} className={styles.rowLabel} role="rowheader">
                {row.label}
              </span>
              {row.slots.map((slot, idx) =>
                slot === 0 ? (
                  <span
                    key={`aisle-${row.label}-${idx}`}
                    className={styles.aisle}
                    aria-hidden="true"
                  />
                ) : (
                  <SeatButton
                    key={`${row.label}${slot}`}
                    seatId={`${row.label}${slot}`}
                    number={slot}
                    status={getSeatStatus(`${row.label}${slot}`)}
                    onToggle={toggleSeat}
                  />
                ),
              )}
            </>
          ))}
        </div>
      </div>

      
      <aside className={styles.selectionPanel}>
        <div className={styles.selectionSummary}>
          <div>
            <p className="eyebrow">Geselecteerd</p>
            <p className={styles.selectedSeats}>
              {state.selectedSeats.length > 0
                ? state.selectedSeats.join(', ')
                : '-'}
            </p>
          </div>
          <div>
            <p className="eyebrow">Totaal</p>
            <p className="price-large">€{totalPrice}</p>
          </div>
        </div>

        <div className={styles.selectionActions}>
          <button
            type="button"
            className="btn btn--ghost"
            onClick={() => navigate('/overzicht')}
          >
            ← Vorige
          </button>
          <button
            type="button"
            className="btn btn--primary btn--glow"
            disabled={state.selectedSeats.length === 0}
            onClick={() => navigate('/bevestiging')}
          >
            Verder →
          </button>
        </div>
      </aside>
    </ScreenWrapper>
  );
}
