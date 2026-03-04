'use client';

import { useEffect, useRef } from 'react';
import type { Map as LeafletMap } from 'leaflet';
import { bunguiaoBoundary, bunguiaoCenter, bunguiaoMarkers } from '@/lib/bunguiaoMapData';
import styles from './BunguiaoLeafletMap.module.css';

type BunguiaoLeafletMapProps = {
  className?: string;
};

export default function BunguiaoLeafletMap({ className }: BunguiaoLeafletMapProps) {
  const mapContainerRef = useRef<HTMLDivElement | null>(null);
  const mapRef = useRef<LeafletMap | null>(null);

  useEffect(() => {
    let isMounted = true;

    const initMap = async () => {
      if (!mapContainerRef.current || mapRef.current) {
        return;
      }

      const L = await import('leaflet');
      if (!isMounted || !mapContainerRef.current || mapRef.current) {
        return;
      }

      const map = L.map(mapContainerRef.current, {
        zoomControl: true,
      }).setView(bunguiaoCenter, 14);

      L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        maxZoom: 19,
        attribution: '&copy; OpenStreetMap contributors',
      }).addTo(map);

      const boundaryLayer = L.polygon(bunguiaoBoundary, {
        color: '#2848b8',
        fillColor: '#5f88ee',
        fillOpacity: 0.22,
        weight: 2,
      })
        .addTo(map)
        .bindPopup('<strong>Barangay Bunguiao</strong><br/>Zamboanga City');

      bunguiaoMarkers.forEach((marker) => {
        L.circleMarker(marker.position, {
          radius: 7,
          color: '#ffffff',
          weight: 2,
          fillColor: '#2e53c8',
          fillOpacity: 1,
        })
          .addTo(map)
          .bindPopup(`<strong>${marker.name}</strong>`);
      });

      map.fitBounds(boundaryLayer.getBounds(), {
        padding: [18, 18],
      });

      setTimeout(() => {
        map.invalidateSize();
      }, 0);

      mapRef.current = map;
    };

    initMap();

    return () => {
      isMounted = false;
      if (mapRef.current) {
        mapRef.current.remove();
        mapRef.current = null;
      }
    };
  }, []);

  return (
    <div className={`${styles.root}${className ? ` ${className}` : ''}`}>
      <div ref={mapContainerRef} className={styles.canvas} />
    </div>
  );
}
