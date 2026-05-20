import styles from './KioskFooter.module.css';

export default function KioskFooter() {
  return (
    <footer className={styles.footer}>
      <img
        className={styles.emblem}
        src="/afbeeldingen/Emblem_of_the_Galactic_Republic.svg"
        alt=""
        aria-hidden="true"
      />
      <p>Republic HoloNet Terminal v4.2 · Galactic Senate Approved</p>
      <p className={styles.small}>© 19 BBY · Coruscant Entertainment District</p>
    </footer>
  );
}
