export type LatLngTuple = [number, number];

export const bunguiaoCenter: LatLngTuple = [7.1042, 122.1963];

export const bunguiaoBoundary: LatLngTuple[] = [
  [7.1112, 122.1867],
  [7.1121, 122.2038],
  [7.1037, 122.2092],
  [7.0958, 122.2016],
  [7.0974, 122.1884],
];

export const bunguiaoMarkers = [
  { name: 'Barangay Bunguiao Hall', position: [7.1042, 122.1963] as LatLngTuple },
  { name: 'Zone 1', position: [7.1072, 122.1918] as LatLngTuple },
  { name: 'Zone 3', position: [7.1026, 122.2014] as LatLngTuple },
  { name: 'Zone 5', position: [7.0993, 122.1947] as LatLngTuple },
];
