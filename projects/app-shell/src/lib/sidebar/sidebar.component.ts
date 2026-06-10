import { Component, Input, OnInit, Output, EventEmitter } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

import { MenuItem, DropdownItem } from './sidebar.models';
import { DEFAULT_SIDEBAR_MENU } from './sidebar.config';

@Component({
  selector: 'lib-sidebar',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './sidebar.component.html',
  styleUrls: ['./sidebar.component.css'],
})
export class SidebarComponent implements OnInit {
  /* ===== INPUTS FROM CONSUMER ===== */
  @Input() menuItems: MenuItem[] = [];
  @Input() appLogo!: string;
  @Input() appName!: string;
  @Input() expandedLogo?: string;

  @Input() companyLogo: string = 'assets/app-shell/static/icons/hitachi.svg';
  @Input() companyName: string = 'Hitachi';

  @Output() navigate = new EventEmitter<string>();
  @Output() expandChange = new EventEmitter<boolean>();

  /* ===== STORAGE KEYS ===== */
  private readonly FAV_KEY = 'app-shell:favourites';
  private readonly RECENT_KEY = 'app-shell:recent-searches';

  /* ===== SIDEBAR STATE ===== */
  isExpanded = false;
  openDropdowns = new Set<string>();

  /* ===== FAVOURITES (LIBRARY OWNED) ===== */
  favourites = new Set<string>();

  /* ===== SEARCH ===== */
  isSearchActive = false;
  searchTerm = '';
  recentSearches: string[] = [];

  /* ===== LIFECYCLE ===== */
  ngOnInit(): void {
    const favStored = localStorage.getItem(this.FAV_KEY);
    if (favStored) {
      try {
        this.favourites = new Set<string>(JSON.parse(favStored));
      } catch {
        this.favourites = new Set<string>();
      }
    }

    const recentStored = localStorage.getItem(this.RECENT_KEY);
    if (recentStored) {
      try {
        this.recentSearches = JSON.parse(recentStored);
      } catch {
        this.recentSearches = [];
      }
    }
  }

  /* ===== MERGED MENU (FAVOURITES + CONSUMER) ===== */
  get resolvedMenuItems(): MenuItem[] {
    return [...DEFAULT_SIDEBAR_MENU, ...this.menuItems];
  }

  /* ===== SIDEBAR ===== */
  onMouseEnter() {
    this.isExpanded = true;
  }

  onMouseLeave() {
    this.isExpanded = false;
    this.isSearchActive = false;
  }

  toggleDropdown(id: string) {
    this.openDropdowns.has(id) ? this.openDropdowns.delete(id) : this.openDropdowns.add(id);
  }

  /* ===============================
     NAVIGATION EMITTER
  =============================== */

  onNavigate(item: DropdownItem) {
    this.navigate.emit(item.id);
  }
  /* ===== FAVOURITES ===== */
  toggleFavourite(item: DropdownItem) {
    this.favourites.has(item.id) ? this.favourites.delete(item.id) : this.favourites.add(item.id);

    localStorage.setItem(this.FAV_KEY, JSON.stringify(Array.from(this.favourites)));
  }

  isFavourite(id: string): boolean {
    return this.favourites.has(id);
  }

  getFavouriteItems(): DropdownItem[] {
    const items: DropdownItem[] = [];

    this.resolvedMenuItems.forEach((menu) => {
      menu.dropdownItems?.forEach((d) => {
        if (this.favourites.has(d.id)) {
          items.push(d);
        }
      });
    });

    return items;
  }

  /* ===== SEARCH ===== */
  onSearchFocus() {
    this.isSearchActive = true;
  }

  onSearchChange(value: string) {
    this.searchTerm = value;
  }

  clearSearch() {
    this.searchTerm = '';
    this.isSearchActive = false;
  }

  addRecentSearch(label: string) {
    this.recentSearches = [label, ...this.recentSearches.filter((r) => r !== label)].slice(0, 5);

    localStorage.setItem(this.RECENT_KEY, JSON.stringify(this.recentSearches));
  }

  removeRecentSearch(label: string) {
    this.recentSearches = this.recentSearches.filter((r) => r !== label);
    localStorage.setItem(this.RECENT_KEY, JSON.stringify(this.recentSearches));
  }

  getSearchResults(): DropdownItem[] {
    const results: DropdownItem[] = [];

    this.resolvedMenuItems.forEach((menu) => {
      menu.dropdownItems?.forEach((d) => {
        if (d.label.toLowerCase().includes(this.searchTerm.toLowerCase())) {
          results.push(d);
        }
      });
    });

    return results.sort((a, b) => a.label.localeCompare(b.label));
  }

  /* ===== DROPDOWN ITEMS ===== */
  getDropdownItems(item: MenuItem): DropdownItem[] {
    if (item.id === 'favourites') {
      return this.getFavouriteItems();
    }
    return item.dropdownItems || [];
  }
}
