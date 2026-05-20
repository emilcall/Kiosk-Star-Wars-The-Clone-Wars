import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { gsap } from 'gsap';
import ScreenWrapper from '../../components/ScreenWrapper/ScreenWrapper';
import styles from './PaymentPage.module.css';

const PAYMENT_DURATION = 3500;

const STATUS_MESSAGES = [
  'Verbinding met Republic Treasury…',
  'Identiteit verificatie…',
  'Credits transfereren…',
  'Bevestiging ontvangen!',
];

export default function PaymentPage() {
  const navigate       = useNavigate();
  const progressRef    = useRef<HTMLDivElement>(null);
  const statusRef      = useRef<HTMLParagraphElement>(null);
  const outerRingRef   = useRef<HTMLDivElement>(null);
  const innerRingRef   = useRef<HTMLDivElement>(null);
  const emblemRef      = useRef<HTMLImageElement>(null);
  const successRef     = useRef<HTMLDivElement>(null);
  const headingRef     = useRef<HTMLHeadingElement>(null);
  const [done, setDone] = useState(false);

  useEffect(() => {
    let msgIdx = 0;
    const interval = setInterval(() => {
      msgIdx++;
      if (statusRef.current && STATUS_MESSAGES[msgIdx]) {
        statusRef.current.textContent = STATUS_MESSAGES[msgIdx];
      }
      if (msgIdx >= STATUS_MESSAGES.length - 1) clearInterval(interval);
    }, PAYMENT_DURATION / STATUS_MESSAGES.length);


    if (progressRef.current) {
      gsap.fromTo(
        progressRef.current,
        { width: '0%' },
        {
          width: '100%',
          duration: PAYMENT_DURATION / 1000,
          ease: 'power1.inOut',
          onComplete: () => setDone(true),
        },
      );
    }

    return () => clearInterval(interval);
  }, []);


  useEffect(() => {
    if (!done) return;
    if (!outerRingRef.current || !innerRingRef.current || !emblemRef.current || !successRef.current) return;

    outerRingRef.current.style.animationPlayState = 'paused';
    innerRingRef.current.style.animationPlayState = 'paused';
    emblemRef.current.style.animation = 'none';

    const tl = gsap.timeline();

    tl.to([outerRingRef.current, innerRingRef.current], {
      opacity: 0,
      duration: 0.35,
      ease: 'power2.out',
    });

    tl.fromTo(
      successRef.current,
      { scale: 0 },
      { scale: 1, duration: 0.55, ease: 'back.out(1.7)' },
      '-=0.05',
    );

    tl.to(
      emblemRef.current,
      {
        scale: 2.2,
        filter: 'brightness(0) invert(1) sepia(1) hue-rotate(85deg) saturate(4) brightness(1.3)',
        duration: 0.6,
        ease: 'back.out(1.4)',
      },
      '-=0.45',
    );

    if (headingRef.current) {
      headingRef.current.textContent = 'Betaling geslaagd!';
      tl.to(headingRef.current, { color: '#22c55e', duration: 0.4, ease: 'power1.out' }, '-=0.5');
    }
  }, [done]);

  return (
    <ScreenWrapper>
      <img
        src="/afbeeldingen/Clone_trooper_squad.webp"
        alt=""
        aria-hidden="true"
        className={styles.deco}
      />

      <header className={styles.header}>
        <p className="eyebrow">▸ Stap 4 · Credits Transfer</p>
        <h2 className={styles.heading} ref={headingRef}>Betaling wordt verwerkt…</h2>
      </header>

      <div className={styles.loader}>
        
        <div className={styles.ringWrap}>
          <div className={styles.successCircle} ref={successRef} />
          <div className={styles.ring} ref={outerRingRef} />
          <div className={`${styles.ring} ${styles.ringInner}`} ref={innerRingRef} />
          <img
            ref={emblemRef}
            src="/afbeeldingen/Emblem_of_the_Galactic_Republic.svg"
            alt=""
            aria-hidden="true"
            className={styles.emblem}
          />
        </div>

        
        <div className={styles.progressTrack} role="progressbar" aria-valuemin={0} aria-valuemax={100}>
          <div className={styles.progressBar} ref={progressRef} />
        </div>

        <p className={styles.status} ref={statusRef}>
          {STATUS_MESSAGES[0]}
        </p>
      </div>

      <p className={styles.notice}>Sluit dit scherm niet af tijdens de transactie.</p>

      {done && (
        <footer className={styles.footer}>
          <button
            type="button"
            className="btn btn--primary btn--lg btn--glow"
            onClick={() => navigate('/ticket')}
            autoFocus
          >
            Betaling geslaagd - Bekijk ticket
          </button>
        </footer>
      )}
    </ScreenWrapper>
  );
}
