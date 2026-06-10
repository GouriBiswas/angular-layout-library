export interface DropdownItem {
  id: string;
  icon?: string;
  label: string;

}

export interface MenuItem {
  id: string;
  icon: string;
  label: string;
  hasDropdown?: boolean;
  dropdownItems?: DropdownItem[];
}
