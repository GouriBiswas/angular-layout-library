export interface HeaderProfile {
  initials: string;
  name: string;
  role: string;
}

export interface HeaderConfig {
  shiftEnabled?: boolean;
  icons?: string[];
  profile: HeaderProfile;
}

// profile-dropdown.model.ts

export interface ProfileDropdownItem {
  id: string;
  label: string;
  icon?: string; // optional
  danger?: boolean; // for logout styling
}

// export interface NotificationItem {
//   id: string;
//   title: string;
//   message: string;
//   time?: string;
// }
