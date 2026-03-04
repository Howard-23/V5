'use client';

import React from 'react';
import styles from './Topbar.module.css';

type QuickChip = {
  key: string;
  label: string;
  tone?: 'cool' | 'warm';
  icon: React.ReactNode;
};

const Topbar: React.FC = () => {
  const iconProps = {
    width: 16,
    height: 16,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  const chips: QuickChip[] = [
    {
      key: 'loc',
      label: 'Barangay Hall',
      tone: 'cool',
      icon: (
        <svg {...iconProps}>
          <path d="M12 22s7-5.5 7-12a7 7 0 1 0-14 0c0 6.5 7 12 7 12Z" />
          <circle cx="12" cy="10" r="2.4" />
        </svg>
      ),
    },
    {
      key: 'cal',
      label: 'Calendar',
      tone: 'warm',
      icon: (
        <svg {...iconProps}>
          <rect x="3.5" y="4.5" width="17" height="16" rx="2" />
          <path d="M8 2.5v4" />
          <path d="M16 2.5v4" />
          <path d="M3.5 10h17" />
        </svg>
      ),
    },
    {
      key: 'msg',
      label: 'Messages',
      tone: 'cool',
      icon: (
        <svg {...iconProps}>
          <path d="M4 5h16v11H7l-3 3V5Z" />
          <path d="M8 9h8" />
          <path d="M8 12h6" />
        </svg>
      ),
    },
    {
      key: 'tel',
      label: 'Hotline',
      tone: 'cool',
      icon: (
        <svg {...iconProps}>
          <path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.7 19.7 0 0 1-8.6-3.1 19.2 19.2 0 0 1-6-6 19.7 19.7 0 0 1-3.1-8.7A2 2 0 0 1 4 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.7.7 2.5a2 2 0 0 1-.5 2.1L8 9.5a16 16 0 0 0 6.5 6.5l1.2-1.2a2 2 0 0 1 2.1-.5c.8.3 1.6.6 2.5.7A2 2 0 0 1 22 16.9Z" />
        </svg>
      ),
    },
  ];

  return (
    <header className={styles.topbar}>
      <div className={styles.left}>
        <button aria-label="Toggle menu" className={styles.closeButton}>
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <path d="M4 7h16" />
            <path d="M4 12h16" />
            <path d="M4 17h16" />
          </svg>
        </button>
      </div>

      <div className={styles.right}>
        {chips.map((chip) => (
          <div
            key={chip.key}
            className={`${styles.chip} ${chip.tone === 'warm' ? styles.chipWarm : ''}`}
          >
            <span className={styles.chipIcon}>{chip.icon}</span>
            <span>{chip.label}</span>
          </div>
        ))}

        <button className={styles.bellButton} aria-label="Notifications">
          <svg
            width="20"
            height="20"
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
            <path d="M13.7 21a2 2 0 0 1-3.4 0" />
          </svg>
        </button>

        <div className={styles.avatarWrap}>
          <div className={styles.avatar} />
          <span className={styles.status} />
        </div>
      </div>
    </header>
  );
};

export default Topbar;
