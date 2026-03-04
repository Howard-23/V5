import React from 'react';
import BunguiaoLeafletMap from '@/components/maps/BunguiaoLeafletMap';
import styles from './dashboard.module.css';

const statCards = [
  { label: 'RESIDENTS', value: '8', monthValue: '0', tone: 'indigo' },
  { label: 'ESTABLISHMENTS', value: '9', monthValue: '0', tone: 'green' },
  { label: 'LOT/BUILDINGS', value: '2', monthValue: '0', tone: 'gold' },
  { label: 'HEAD OF HOUSEHOLD', value: '4', monthValue: '0', tone: 'pink' },
  { label: 'DOCUMENTS', value: '50', monthValue: '0', tone: 'violet' },
  { label: 'BLOTTER CASES', value: '4', monthValue: '0', tone: 'red' },
] as const;

const generatedDocs = [
  { name: 'RESIDENCY', value: '29' },
  { name: 'CLEARANCE', value: '9' },
  { name: 'BUSINESS NEW', value: '3' },
  { name: 'BUSINESS RENEWAL', value: '8' },
  { name: 'LOT/BUILDING CLEARANCE', value: '1' },
];

const events = [
  {
    name: 'Maundy Thursday',
    start: 'Thu, Apr 2, 2026, 12:00 AM',
    end: 'Fri, Apr 3, 2026, 12:00 AM',
    description: 'Public holiday',
  },
  {
    name: 'Good Friday',
    start: 'Fri, Apr 3, 2026, 12:00 AM',
    end: 'Sat, Apr 4, 2026, 12:00 AM',
    description: 'Public holiday',
  },
  {
    name: 'Black Saturday',
    start: 'Sat, Apr 4, 2026, 12:00 AM',
    end: 'Sun, Apr 5, 2026, 12:00 AM',
    description: 'Public holiday',
  },
];

const storageBreakdown = [
  { name: 'Photos', files: '36 file(s)', size: '2.92 MB' },
  { name: 'Documents', files: '117 file(s)', size: '12.94 MB' },
  { name: 'Database', files: '1 file(s)', size: '0.57 MB' },
  { name: 'External Docs', files: '4 file(s)', size: '0.5 MB' },
];

const residents = [
  'GABRIEL, DOMINGO (30 y/o)',
  'AME, DARWIN DIAZ (29 y/o)',
  'TESTING, TEST (25 y/o)',
  'ODOM, ALANA EZEKIEL CHANEY (15 y/o)',
  'BERNARD, FRITZ DRISCOLL CHAN (6 y/o)',
];

function TinyIcon({ kind }: { kind: 'user' | 'building' | 'lot' | 'house' | 'doc' | 'folder' }) {
  const base = {
    width: 24,
    height: 24,
    viewBox: '0 0 24 24',
    fill: 'none',
    stroke: 'currentColor',
    strokeWidth: 2,
    strokeLinecap: 'round' as const,
    strokeLinejoin: 'round' as const,
  };

  if (kind === 'user') {
    return (
      <svg {...base}>
        <circle cx="12" cy="8" r="3.2" />
        <path d="M5 20c1.8-3.8 4.2-5.2 7-5.2S17.2 16.2 19 20" />
      </svg>
    );
  }

  if (kind === 'building') {
    return (
      <svg {...base}>
        <rect x="4" y="5" width="16" height="15" rx="2" />
        <path d="M8 9h.01" />
        <path d="M12 9h.01" />
        <path d="M16 9h.01" />
        <path d="M8 13h.01" />
        <path d="M12 13h.01" />
        <path d="M16 13h.01" />
      </svg>
    );
  }

  if (kind === 'lot') {
    return (
      <svg {...base}>
        <rect x="4" y="4" width="7" height="16" />
        <rect x="13" y="8" width="7" height="12" />
      </svg>
    );
  }

  if (kind === 'house') {
    return (
      <svg {...base}>
        <path d="M3 10.5 12 3l9 7.5" />
        <path d="M6.5 10V20h11V10" />
      </svg>
    );
  }

  if (kind === 'doc') {
    return (
      <svg {...base}>
        <path d="M7 3h8l4 4v14H7V3Z" />
        <path d="M15 3v4h4" />
        <path d="M10 12h6" />
        <path d="M10 16h5" />
      </svg>
    );
  }

  return (
    <svg {...base}>
      <path d="M3 7a2 2 0 0 1 2-2h5l2 2h7a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7Z" />
    </svg>
  );
}

export default function BarangayDashboardPage() {
  const now = new Date();
  const statIcons = ['user', 'building', 'lot', 'house', 'doc', 'folder'] as const;

  return (
    <div className={styles.page}>
      <section className={styles.breadcrumbs}>
        <div className={styles.crumbs}>
          <span>Back</span>
          <span>|</span>
          <strong>Dashboard</strong>
          <span>/</span>
          <span className={styles.active}>Dashboard</span>
        </div>
        <div className={styles.clock}>
          <div>
            {now.toLocaleDateString('en-US', {
              weekday: 'short',
              month: 'short',
              day: '2-digit',
              year: 'numeric',
            })}
          </div>
          <div className={styles.clockTime}>
            {now.toLocaleTimeString('en-US')}
          </div>
        </div>
      </section>

      <section className={styles.overview}>
        <article className={styles.barangayCard}>
          <div className={styles.barangayBody}>
            <div className={styles.doubleLogo}>
              <span className={`${styles.logoCircle} ${styles.logoLeft}`}>Off.</span>
              <span className={`${styles.logoCircle} ${styles.logoRight}`}>BRGY</span>
            </div>
            <h2 className={styles.barangayName}>BRGY BUNGUIAO</h2>
            <p className={styles.barangayCity}>ZAMBOANGA CITY, ZAMBOANGA DEL SUR</p>
            <button className={styles.infoButton}>
              View Full Info
            </button>
          </div>
        </article>

        <div className={styles.statsWrap}>
          <h3 className={styles.statsTitle}>Statistical Report</h3>
          <div className={styles.statsGrid}>
            {statCards.map((card, index) => (
              <article key={card.label} className={styles.statCard}>
                <span className={`${styles.statIcon} ${styles[`icon${card.tone.charAt(0).toUpperCase()}${card.tone.slice(1)}`]}`}>
                  <TinyIcon kind={statIcons[index]} />
                </span>
                <div>
                  <h4 className={styles.statLabel}>{card.label}</h4>
                  <p className={styles.statValue}>{card.value}</p>
                  <p className={styles.statMeta}>This month: {card.monthValue}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className={styles.filterRow}>
        <div className={styles.chipGroup}>
          <button className={`${styles.chip} ${styles.chipActive}`}>DAY</button>
          <button className={styles.chip}>WEEK</button>
          <button className={styles.chip}>MONTH</button>
          <button className={styles.chip}>YEAR</button>
        </div>
        <div className={styles.chipGroup}>
          <button className={`${styles.chip} ${styles.chipActive}`}>AGE GROUP</button>
          <button className={styles.chip}>GENDER</button>
          <button className={styles.chip}>CIVIL STATUS</button>
          <button className={styles.chip}>PUROK</button>
          <button className={styles.chip}>TYPE OF RESIDENT</button>
          <button className={styles.chip}>STREET</button>
        </div>
      </section>

      <section className={styles.chartsGrid}>
        <article className={styles.panel}>
          <h3 className={styles.panelTitle}>Residents (DAY)</h3>
          <div className={styles.lineChart}>
            <div className={styles.yLabels}>
              <span>6</span>
              <span>5</span>
              <span>4</span>
              <span>3</span>
              <span>2</span>
              <span>1</span>
              <span>0</span>
            </div>
            <div className={styles.lineStroke} />
          </div>
        </article>

        <article className={styles.panel}>
          <h3 className={styles.panelTitle}>Residents Distribution (by Age Group (Minors / Adults / Seniors))</h3>
          <div className={styles.pieSection}>
            <div className={styles.pieBadge}>Adult: 6 Residents</div>
            <div className={styles.pieChart} />
            <div className={styles.legend}>
              <span><i className={styles.legendDot} style={{ background: '#649ce2' }} />Minor</span>
              <span><i className={styles.legendDot} style={{ background: '#3fc79a' }} />Adult</span>
              <span><i className={styles.legendDot} style={{ background: '#f3bf2f' }} />Senior Citizen</span>
            </div>
          </div>
        </article>
      </section>

      <section className={styles.eventsMapGrid}>
        <article className={styles.eventsCard}>
          <div className={styles.eventsHeader}>
            <h3 className={styles.panelTitle}>Upcoming Events</h3>
          </div>
          <div className={styles.eventsList}>
            {events.map((event) => (
              <div key={event.name} className={styles.eventItem}>
                <div className={styles.eventTop}>
                  <span className={styles.eventName}>{event.name}</span>
                  <span className={styles.tag}>National Holiday</span>
                </div>
                <div className={styles.eventMeta}>
                  <span>Starts: {event.start}</span>
                  <span>Ends: {event.end}</span>
                  <span>{event.description}</span>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className={styles.mapCard}>
          <BunguiaoLeafletMap className={styles.dashboardMap} />
        </article>
      </section>

      <section className={styles.generatedSection}>
        <h3 className={styles.generatedHeader}>GENERATED DOCUMENTS</h3>
        <div className={styles.generatedGrid}>
          {generatedDocs.map((doc) => (
            <article key={doc.name} className={styles.generatedCard}>
              <span className={styles.generatedArrow} aria-hidden="true">
                {'<-'}
              </span>
              <p className={styles.generatedName}>{doc.name}</p>
              <p className={styles.generatedValue}>{doc.value}</p>
            </article>
          ))}
        </div>
        <p className={styles.showAll}>Show all</p>
      </section>

      <section className={styles.bottomGrid}>
        <article className={styles.panel}>
          <div className={styles.serverTop}>
            <h3 className={styles.subTitle}>Server Capacity</h3>
            <span>10.00 GB</span>
          </div>
          <div className={styles.progressTrack}>
            <div className={styles.progressBar} />
          </div>
          <p className={styles.used}>0.57% used</p>
          <div className={styles.fileList}>
            {storageBreakdown.map((item) => (
              <div key={item.name} className={styles.fileItem}>
                <div className={styles.fileMeta}>
                  <strong>{item.name}</strong>
                  <span>{item.files}</span>
                </div>
                <strong>{item.size}</strong>
              </div>
            ))}
          </div>
        </article>

        <article className={styles.panel}>
          <h3 className={styles.subTitle}>Recently Added Residents</h3>
          <div className={styles.residentList}>
            {residents.map((resident) => (
              <div key={resident} className={styles.residentItem}>
                <span className={styles.residentAvatar}>{resident.charAt(0)}</span>
                <div>
                  <div className={styles.residentName}>{resident}</div>
                  <p className={styles.residentText}>Added on 5 months ago</p>
                  <p className={styles.residentText}>Encoded by: De Ocampo, Jon Arbell Donor</p>
                </div>
              </div>
            ))}
          </div>
        </article>

        <article className={styles.panel}>
          <h3 className={styles.subTitle}>System Updates</h3>
          <div className={styles.updatesEmpty}>
            <p>No system updates yet. Stay tuned!</p>
          </div>
        </article>
      </section>
    </div>
  );
}
