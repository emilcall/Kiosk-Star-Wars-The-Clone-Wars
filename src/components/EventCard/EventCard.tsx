import { useNavigate } from 'react-router-dom';
import type { Screening } from '../../types';
import { useReservation } from '../../context/ReservationContext';
import styles from './EventCard.module.css';

interface EventCardProps {
  screening: Screening;
}

function formatDateTime(iso: string): string {
  const d = new Date(iso);
  return d.toLocaleDateString('nl-BE', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  }) + ` · ${d.toLocaleTimeString('nl-BE', { hour: '2-digit', minute: '2-digit' })}`;
}

const CATEGORY_LABELS: Record<string, string> = {
  premiere: 'Première',
  marathon: 'Marathon',
  special:  'Special',
};

export default function EventCard({ screening }: EventCardProps) {
  const navigate        = useNavigate();
  const { selectScreening } = useReservation();

  const available = screening.totalSeats - screening.takenSeats.length;
  const isAlmostFull = available / screening.totalSeats < 0.25;

  const pillClass = isAlmostFull ? 'pill pill--warning' : 'pill pill--success';
  const dotClass  = isAlmostFull ? 'pill__dot pill__dot--blink' : 'pill__dot';

  const handleBook = () => {
    selectScreening(screening);
    navigate(`/stoelen/${screening.id}`);
  };

  return (
    <article className={styles.card}>
      <div className={styles.posterWrap}>
        <img
          src={screening.posterUrl}
          alt={`Poster voor ${screening.title}`}
          className={styles.poster}
          loading="lazy"
        />
        <span className={`${styles.badge} ${styles[`badge--${screening.category}`]}`}>
          {CATEGORY_LABELS[screening.category]}
        </span>
      </div>

      <div className={styles.body}>
        <p className="eyebrow">Seizoen {screening.season}</p>
        <h3 className={styles.title}>{screening.title}</h3>
        <p className={styles.subtitle}>{screening.subtitle}</p>

        <dl className={styles.meta}>
          <div className={styles.metaRow}>
            <dt className={styles.metaLabel}>Datum</dt>
            <dd className={styles.metaValue}>{formatDateTime(screening.dateTime)}</dd>
          </div>
          <div className={styles.metaRow}>
            <dt className={styles.metaLabel}>Beschikbaar</dt>
            <dd className={styles.metaValue}>
              <span className={pillClass}>
                <span className={dotClass} />
                Nog {available}/{screening.totalSeats}
              </span>
            </dd>
          </div>
          <div className={styles.metaRow}>
            <dt className={styles.metaLabel}>Prijs</dt>
            <dd className={styles.metaValue}>
              <strong>€{screening.price}</strong> / stoel
            </dd>
          </div>
        </dl>

        <button
          type="button"
          className="btn btn--primary btn--glow"
          onClick={handleBook}
          aria-label={`Reserveer voor ${screening.title}`}
        >
          Stoelen kiezen →
        </button>
      </div>
    </article>
  );
}
