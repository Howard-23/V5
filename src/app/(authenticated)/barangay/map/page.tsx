'use client';

import BunguiaoLeafletMap from '@/components/maps/BunguiaoLeafletMap';
import { bunguiaoCenter, bunguiaoMarkers } from '@/lib/bunguiaoMapData';
import styles from './map.module.css';

export default function BarangayMapPage() {
  return (
    <section className={styles.page}>
      <div className={styles.header}>
        <h1 className={styles.title}>Barangay Map</h1>
        <p className={styles.subtitle}>
          Leaflet map focused on Barangay Bunguiao ({bunguiaoCenter[0]}, {bunguiaoCenter[1]}).
        </p>
      </div>

      <div className={styles.mapCard}>
        <BunguiaoLeafletMap className={styles.map} />
      </div>

      <div className={styles.legend}>
        {bunguiaoMarkers.map((marker) => (
          <div key={marker.name} className={styles.legendItem}>
            <span className={styles.dot} aria-hidden="true" />
            <span>{marker.name}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
