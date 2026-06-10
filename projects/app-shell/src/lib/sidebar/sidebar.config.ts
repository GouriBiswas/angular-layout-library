import { MenuItem } from './sidebar.models';

const ICONS = 'assets/app-shell/static/icons';

export const DEFAULT_SIDEBAR_MENU: MenuItem[] = [
  {
    id: 'favourites',
    label: 'Favourites',
    icon: `${ICONS}/favourites-icon.svg`,
    hasDropdown: true,
    dropdownItems: [],
  },
  // {
  //   id: 'dashboard',
  //   label: 'Dashboard',
  //   icon: `${ICONS}/dashboard.svg`,
  //   hasDropdown: true,
  //   dropdownItems: [
  //     { id: 'report-config', label: 'Report Configuration' },
  //     { id: 'reports', label: 'Reports' },
  //     { id: 'column-config', label: 'Column Configuration' },
  //     { id: 'admin-panel', label: 'Admin Panel' },
  //   ],
  // },
  // {
  //   id: 'yard-info',
  //   label: 'Yard Information',
  //   icon: `${ICONS}/yard-information.svg`,
  //   hasDropdown: true,
  //   dropdownItems: [
  //     { id: 'yard-location', label: 'Yard Location' },
  //     { id: 'yard-location-config', label: 'Yard Location Configuration' },
  //     { id: 'stacking-rules', label: 'Stacking Rules' },
  //     { id: 'crane-info', label: 'Crane Information' },
  //   ],
  // },
  // {
  //   id: 'slab-governance',
  //   label: 'Slab Governance',
  //   icon: `${ICONS}/slab-governance.svg`,
  //   hasDropdown: true,
  //   dropdownItems: [
  //     { id: 'slab-information', label: 'Slab Information' },
  //     { id: 'wagon-info', label: 'Wagon Information' },
  //     { id: 'slab-yard-map', label: 'Slab Yard Map' },
  //     { id: 'instruction-management', label: 'Instruction Management' },
  //     { id: 'crane-hmi', label: 'Crane HMI' },
  //     { id: 'production-schedule', label: 'Production Schedule' },
  //   ],
  // },
  // {
  //   id: 'logistic-governance',
  //   label: 'Logistic Governance',
  //   icon: `${ICONS}/logistic-governance.svg`,
  //   hasDropdown: true,
  //   dropdownItems: [
  //     { id: 'material-movement-log', label: 'Material Movement Log' },
  //     { id: 'stock-info', label: 'Stock Information' },
  //   ],
  // },
  // {
  //   id: 'telegram-governance',
  //   label: 'Telegram Governance',
  //   icon: `${ICONS}/telegram-governance.svg`,
  //   hasDropdown: true,
  //   dropdownItems: [{ id: 'logs', label: 'Telegram Logs' }],
  // },
];
