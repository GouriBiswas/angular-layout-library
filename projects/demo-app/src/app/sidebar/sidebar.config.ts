// projects/demo-app/src/app/sidebar/sidebar.config.ts

export const SIDEBAR_MENU = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: 'assets/icons/dashboard.svg',
    hasDropdown: true,
    dropdownItems: [
      { id: 'reports', label: 'Reports' },
      { id: 'admin-panel', label: 'Admin Panel' },
    ],
  },
  {
    id: 'yard-info',
    label: 'Yard Information',
    icon: 'assets/icons/yard-information.svg',
    hasDropdown: true,
    dropdownItems: [
      { id: 'yard-location', label: 'Yard Location' },
      { id: 'stacking-rules', label: 'Stacking Rules' },
    ],
  },
  {
    id: 'slab-governance',
    label: 'Slab Governance',
    icon: 'assets/icons/slab-governance.svg',
    hasDropdown: true,
    dropdownItems: [
      { id: 'slab-info', label: 'Slab Information' },
    ],
  },
  {
    id: 'logistic-governance',
    label: 'Logistic Governance',
    icon: 'assets/icons/logistic-governance.svg',
    hasDropdown: true,
    dropdownItems: [
      { id: 'material-log', label: 'Material Movement Log' },
    ],
  },
  {
    id: 'telegram-governance',
    label: 'Telegram Governance',
    icon: 'assets/icons/telegram-governance.svg',
    hasDropdown: true,
    dropdownItems: [
      { id: 'telegram-log', label: 'Telegram Log' },
    ],
  },
];
