import styles from './StatusBar.module.css';

interface StatusBarProps {
  remaining: number;
  timerActive?: boolean;
}

function formatTime(seconds: number): string {
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export default function StatusBar({ remaining, timerActive = true }: StatusBarProps) {
  const isLow = timerActive && remaining <= 10;

  return (
    <header className={styles.statusBar}>
      <div className={styles.brand}>
        <div className={styles.emblem}>
          <img
            src="/afbeeldingen/Emblem_of_the_Galactic_Republic.svg"
            alt="Republic Emblem"
            className={styles.emblemImg}
          />
        </div>
        <div className={styles.brandText}>
          <span className={styles.title}>Galactic Republic Cinema</span>
          <span className={styles.subtitle}>Clone Trooper Command · Coruscant Sector</span>
        </div>
      </div>

      <div className={styles.info}>
        <span className="pill pill--ghost">
          <span className="pill__dot pill__dot--blink" />
          LIVE
        </span>
        <span className={`pill pill--accent ${isLow ? styles.timerLow : ''}`}>
          {timerActive ? `Inactiviteit: ${formatTime(remaining)}` : 'Sessie actief'}
        </span>
      </div>
    </header>
  );
}
