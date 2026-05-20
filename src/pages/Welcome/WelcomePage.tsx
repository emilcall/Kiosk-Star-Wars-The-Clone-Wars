import { useNavigate } from 'react-router-dom';
import ScreenWrapper from '../../components/ScreenWrapper/ScreenWrapper';
import styles from './WelcomePage.module.css';

export default function WelcomePage() {
  const navigate = useNavigate();

  return (
    <ScreenWrapper>
      <div className={styles.layout}>
        
        <div className={styles.content}>
          <div className={styles.badge}>
            <img
              src="/afbeeldingen/Emblem_of_the_Galactic_Republic.svg"
              alt=""
              aria-hidden="true"
              className={styles.badgeImg}
            />
          </div>

          <p className="eyebrow">Republic HoloNet Broadcast · Classified</p>

          <h1 className={styles.title}>
            Clone Wars<br />
            <span className="text-accent">Marathon</span>
          </h1>

          <p className={styles.lead}>
            Alle 7 seizoenen op het grote scherm. Selecteer je vertoning, kies
            je stoelen en ontvang je holoticket.
          </p>

          <p className={styles.slogan}>For the Republic!</p>

          <div className={styles.actions}>
            <button
              type="button"
              className="btn btn--primary btn--lg btn--glow"
              onClick={() => navigate('/overzicht')}
            >
              <span aria-hidden="true">▶</span>
              Start Missie
            </button>
          </div>

          <div className={styles.langSwitcher}>
            <button className={`${styles.langBtn} ${styles.langBtnActive}`} type="button">
              🇳🇱 Nederlands
            </button>
            <button className={styles.langBtn} type="button">
              🇬🇧 English
            </button>
          </div>
        </div>

        
        <aside className={styles.visual} aria-hidden="true">
          <img
            src="/afbeeldingen/compose.webp"
            alt="Clone Wars"
            className={styles.poster}
          />

          <div className={styles.holoCard}>
            <div className={styles.holoCardScanline} />
            <div className={styles.holoCardContent}>
              <p className={styles.holoCardEyebrow}>▸ Première Vertoning</p>
              <h3 className={styles.holoCardTitle}>De Slechte Batch</h3>
              <p className={styles.holoCardMeta}>Seizoen VII · 30.05.2026 · 19:00 · Zaal 2</p>
              <div className={styles.holoCardDivider} />
              <div className={styles.holoCardFooter}>
                <span className="pill pill--success">
                  <span className="pill__dot" />
                  Nog 46/60
                </span>
                <span className={styles.holoCardPrice}>€18</span>
              </div>
            </div>
            <div className={styles.republicCrest}>
              <img
                src="/afbeeldingen/Emblem_of_the_Galactic_Republic.svg"
                alt=""
                className={styles.republicCrestImg}
              />
            </div>
          </div>
        </aside>
      </div>
    </ScreenWrapper>
  );
}
