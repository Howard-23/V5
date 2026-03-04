export type NavItem = {
  title: string;
  href: string;
  icon: string;
};

export type NavGroup = {
  title?: string;
  items: NavItem[];
};

export const navGroups: NavGroup[] = [
  {
    title: 'Constituents',
    items: [
      { title: 'Residents', href: '/constituents/residents', icon: 'residents' },
      { title: 'Establishments', href: '/constituents/establishments', icon: 'establishments' },
      { title: 'Lot/Buildings', href: '/constituents/buildings', icon: 'buildings' },
    ],
  },
  {
    title: 'Judicial',
    items: [
      { title: 'Case Records', href: '/judicial/cases', icon: 'cases' },
      { title: 'Blotter Records', href: '/judicial/blotter', icon: 'blotter' },
      { title: 'VAWC Records', href: '/judicial/vawc', icon: 'vawc' },
    ],
  },
  {
    title: 'Documents',
    items: [
      { title: 'Generated', href: '/documents/generated', icon: 'generated' },
      { title: 'Request', href: '/documents/request', icon: 'request' },
    ],
  },
  {
    items: [{ title: 'Reports', href: '/reports', icon: 'reports' }],
  },
  {
    title: 'Barangay',
    items: [
      { title: 'Dashboard', href: '/barangay/dashboard', icon: 'dashboard' },
      { title: 'Map', href: '/barangay/map', icon: 'map' },
      { title: 'Prime AI', href: '/barangay/prime-ai', icon: 'prime' },
      { title: 'Barangay Wiki', href: '/barangay/wiki', icon: 'wiki' },
      { title: 'Drive', href: '/barangay/drive', icon: 'folder' },
      { title: 'Calendar', href: '/barangay/calendar', icon: 'calendar' },
      { title: 'Voters', href: '/barangay/voters', icon: 'users' },
      { title: 'Settings', href: '/barangay/settings', icon: 'settings' },
    ],
  },
];
