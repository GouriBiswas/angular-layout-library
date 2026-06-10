import { HeaderConfig } from './header.models';
import { ProfileDropdownItem } from './header.models';

const ICON_BASE = 'assets/app-shell/static/icons';

export const DEFAULT_HEADER_CONFIG: HeaderConfig = {
  shiftEnabled: true,
  icons: [
    `${ICON_BASE}/bell.svg`,
    `${ICON_BASE}/settings.svg`,
    `${ICON_BASE}/refresh.svg`,
    `${ICON_BASE}/sun.svg`,
    `${ICON_BASE}/printer.svg`,
  ],
  profile: {
    initials: 'GB',
    name: 'Gouri Biswas',
    role: 'Admin',
  },
};

export const DEFAULT_PROFILE_DROPDOWN: ProfileDropdownItem[] = [
  {
    id: 'change-password',
    label: 'Change Password',
  },
  {
    id: 'logout',
    label: 'Logout',
    danger: true,
  },
];
