import { useState, useMemo } from 'react';
import eventsData from '../../data/events.json';
import type { Screening, ScreeningCategory } from '../../types';
import EventCard from '../../components/EventCard/EventCard';
import ScreenWrapper from '../../components/ScreenWrapper/ScreenWrapper';
import styles from './OverviewPage.module.css';

const categories: { value: ScreeningCategory | 'all'; label: string }[] = [
  { value: 'all',      label: 'Alle' },
  { value: 'premiere', label: 'Première' },
  { value: 'marathon', label: 'Marathon' },
  { value: 'special',  label: 'Special' },
];

export default function OverviewPage() {
  const [activeCategory, setActiveCategory] = useState<ScreeningCategory | 'all'>('all');
  const [search, setSearch] = useState('');

  const screenings: Screening[] = eventsData.screenings as Screening[];

  const now = new Date();

  const filtered = useMemo(() => {
    return screenings.filter((s) => {
      const isFuture = new Date(s.dateTime) > now;
      if (!isFuture) return false;
      if (activeCategory !== 'all' && s.category !== activeCategory) return false;
      if (search.trim()) {
        const q = search.toLowerCase();
        if (
          !s.title.toLowerCase().includes(q) &&
          !s.subtitle.toLowerCase().includes(q)
        ) {
          return false;
        }
      }
      return true;
    });
  }, [screenings, activeCategory, search, now]);

  return (
    <ScreenWrapper>
      <header className={styles.header}>
        <div>
          <p className="eyebrow">▸ Stap 1 · Selecteer je vertoning</p>
          <h2 className={styles.heading}>Clone Wars Marathon</h2>
        </div>
      </header>

      
      <div className={styles.filterBar} role="toolbar" aria-label="Filters">
        <div className={styles.categories} role="group" aria-label="Categorie filter">
          {categories.map((cat) => (
            <button
              key={cat.value}
              type="button"
              className={[
                styles.catBtn,
                activeCategory === cat.value ? styles.catBtnActive : '',
              ]
                .filter(Boolean)
                .join(' ')}
              onClick={() => setActiveCategory(cat.value)}
              aria-pressed={activeCategory === cat.value}
            >
              {cat.label}
            </button>
          ))}
        </div>

        <label className={styles.searchWrap}>
          <span className={styles.searchIcon} aria-hidden="true">⌕</span>
          <input
            type="search"
            placeholder="Zoek vertoning…"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className={styles.searchInput}
            aria-label="Zoek vertoning"
          />
        </label>
      </div>

      
      <div className={styles.list} role="list" aria-label="Vertoningen">
        {filtered.length === 0 ? (
          <p className={styles.empty}>Geen vertoningen gevonden.</p>
        ) : (
          filtered.map((s) => (
            <div key={s.id} role="listitem">
              <EventCard screening={s} />
            </div>
          ))
        )}
      </div>
    </ScreenWrapper>
  );
}
