'use client';

import React from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { navGroups } from '@/lib/constants';
import styles from './Sidebar.module.css';

type IconName =
  | 'reports'
  | 'dashboard'
  | 'map'
  | 'prime'
  | 'wiki'
  | 'folder'
  | 'calendar'
  | 'users'
  | 'settings'
  | 'residents'
  | 'establishments'
  | 'buildings'
  | 'cases'
  | 'blotter'
  | 'vawc'
  | 'generated'
  | 'request';

function NavIcon({ name }: { name: IconName }) {
  const common = {
    width: 22,
    height: 22,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 1.9,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  const icons: Record<IconName, React.ReactElement> = {
    reports: (
      <svg {...common}>
        <path d="M4 20V10" />
        <path d="M10 20V4" />
        <path d="M16 20v-6" />
        <path d="M3 20h18" />
      </svg>
    ),
    dashboard: (
      <svg {...common}>
        <rect x="3.5" y="3.5" width="17" height="17" rx="2" />
        <path d="M8.5 7.5h7" />
        <path d="M8.5 12h7" />
        <path d="M8.5 16.5h4.5" />
      </svg>
    ),
    map: (
      <svg {...common}>
        <path d="M12 22s7-5.5 7-12a7 7 0 1 0-14 0c0 6.5 7 12 7 12Z" />
        <circle cx="12" cy="10" r="2.3" />
      </svg>
    ),
    prime: (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="16" rx="2" />
        <path d="M8 2v4" />
        <path d="M16 2v4" />
        <path d="M3 10h18" />
      </svg>
    ),
    wiki: (
      <svg {...common}>
        <path d="M4 4h8a3 3 0 0 1 3 3v13H7a3 3 0 0 0-3 3V4Z" />
        <path d="M20 4h-8a3 3 0 0 0-3 3v13h8a3 3 0 0 1 3 3V4Z" />
      </svg>
    ),
    folder: (
      <svg {...common}>
        <path d="M4.5 17.5a3 3 0 0 1 3-3h9.2a2.8 2.8 0 1 0-.3-5.6A4.8 4.8 0 0 0 6.9 8a3.8 3.8 0 0 0-2.4 6.8" />
        <path d="M7.5 17.5h9" />
      </svg>
    ),
    calendar: (
      <svg {...common}>
        <rect x="3" y="4" width="18" height="18" rx="2" />
        <path d="M16 2v4" />
        <path d="M8 2v4" />
        <path d="M3 10h18" />
      </svg>
    ),
    users: (
      <svg {...common}>
        <rect x="2.5" y="6" width="19" height="12.5" rx="2" />
        <circle cx="9" cy="11" r="2.2" />
        <path d="M6.8 15.4h4.5" />
        <path d="M14.5 10h4.2" />
        <path d="M14.5 13.5h4.2" />
      </svg>
    ),
    settings: (
      <svg {...common}>
        <circle cx="12" cy="12" r="3.5" />
        <path d="M19.4 15a1 1 0 0 0 .2 1.1l.1.1a1.8 1.8 0 1 1-2.6 2.6l-.1-.1a1 1 0 0 0-1.1-.2 1 1 0 0 0-.6.9V20a1.8 1.8 0 1 1-3.6 0v-.1a1 1 0 0 0-.6-.9 1 1 0 0 0-1.1.2l-.1.1a1.8 1.8 0 0 1-2.6-2.6l.1-.1a1 1 0 0 0 .2-1.1 1 1 0 0 0-.9-.6H4a1.8 1.8 0 1 1 0-3.6h.1a1 1 0 0 0 .9-.6 1 1 0 0 0-.2-1.1l-.1-.1a1.8 1.8 0 0 1 2.6-2.6l.1.1a1 1 0 0 0 1.1.2h.1a1 1 0 0 0 .6-.9V4a1.8 1.8 0 1 1 3.6 0v.1a1 1 0 0 0 .6.9 1 1 0 0 0 1.1-.2l.1-.1a1.8 1.8 0 1 1 2.6 2.6l-.1.1a1 1 0 0 0-.2 1.1v.1a1 1 0 0 0 .9.6H20a1.8 1.8 0 1 1 0 3.6h-.1a1 1 0 0 0-.9.6V15Z" />
      </svg>
    ),
    residents: (
      <svg {...common}>
        <circle cx="12" cy="8.3" r="3.2" />
        <path d="M5.2 19.5c1.8-3.8 4.2-5.2 6.8-5.2s5 1.4 6.8 5.2" />
      </svg>
    ),
    establishments: (
      <svg {...common}>
        <path d="M4 9.5h16v10a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-10Z" />
        <path d="M3 9.5 4.7 4h14.6L21 9.5" />
        <path d="M9 14h6" />
      </svg>
    ),
    buildings: (
      <svg {...common}>
        <rect x="4" y="4" width="7" height="16" rx="1.5" />
        <rect x="13" y="8" width="7" height="12" rx="1.5" />
      </svg>
    ),
    cases: (
      <svg {...common}>
        <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7Z" />
      </svg>
    ),
    blotter: (
      <svg {...common}>
        <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v7a3 3 0 0 1-3 3H6a3 3 0 0 1-3-3V7Z" />
      </svg>
    ),
    vawc: (
      <svg {...common}>
        <path d="M12 21s7-3.5 7-9V6l-7-3-7 3v6c0 5.5 7 9 7 9Z" />
      </svg>
    ),
    generated: (
      <svg {...common}>
        <circle cx="12" cy="12" r="9" />
        <path d="m8.6 12.2 2.2 2.3 4.8-4.9" />
      </svg>
    ),
    request: (
      <svg {...common}>
        <path d="M4 15.5V19a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-3.5" />
        <path d="M12 3v12" />
        <path d="m7.5 8.5 4.5-4.5 4.5 4.5" />
      </svg>
    ),
  };

  return icons[name];
}

const Sidebar: React.FC = () => {
  const pathname = usePathname();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.brand}>
        <div className={styles.logo} aria-hidden="true">
          <span className={styles.logoCore} />
          <span className={styles.logoArc} />
        </div>
        <div className={styles.brandText}>
          <span className={styles.brandTitle}>BRGY</span>
          <span className={styles.brandSubtitle}>BUNGUIAO</span>
        </div>
      </div>

      <nav className={styles.scrollArea}>
        {navGroups.map((group) => (
          <div key={group.title || group.items[0]?.title} className={styles.group}>
            {group.title ? <h3 className={styles.groupTitle}>{group.title}</h3> : null}
            <ul className={styles.list}>
              {group.items.map((item) => (
                <li key={item.href}>
                  <Link
                    prefetch={false}
                    href={item.href}
                    className={`${styles.itemLink} ${pathname === item.href ? styles.itemActive : ''}`}
                  >
                    <span className={styles.iconWrap}>
                      <NavIcon name={item.icon as IconName} />
                    </span>
                    <span className={styles.label}>{item.title}</span>
                    {item.icon === 'settings' ? (
                      <span className={styles.settingsCaret}>
                        <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                          <path d="m6 9 6 6 6-6" />
                        </svg>
                      </span>
                    ) : null}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
};

export default Sidebar;
