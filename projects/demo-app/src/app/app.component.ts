// projects/demo-app/src/app/app.component.ts

import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { RouterOutlet } from '@angular/router';
import { HeaderComponent, SidebarComponent, FooterComponent, FooterConfig } from 'app-shell';

import { SIDEBAR_MENU } from './sidebar/sidebar.config';
import { SIDEBAR_BRAND } from './sidebar/sidebar.branding';
import { PROFILE_DROPDOWN_CONFIG } from './header/profile.config';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SidebarComponent, HeaderComponent, FooterComponent, RouterOutlet],
  templateUrl: './app.component.html',
})
export class AppComponent {
  // =========================
  // Layout Config
  // =========================

  menuItems = SIDEBAR_MENU;
  appLogo = SIDEBAR_BRAND.appLogo;
  appName = SIDEBAR_BRAND.appName;
  expandedLogo = SIDEBAR_BRAND.expandedLogo;

  sidebarExpanded: boolean = false;

  profileDropdownItems = PROFILE_DROPDOWN_CONFIG;
  notificationCount = 0;

  // =========================
  // Theme State
  // =========================

  isDark = false;

  constructor(private router: Router) {
    this.initializeTheme();

    (window as any).app = this;
  }

  // testUpdateCount(): void {
  //   this.notificationService.updateCount(75);
  // }

  // =========================
  // Theme Initialization
  // =========================

  private initializeTheme(): void {
    try {
      const saved = localStorage.getItem('theme');

      if (saved === 'dark') {
        document.documentElement.classList.add('dark');
        this.isDark = true;
      } else {
        document.documentElement.classList.remove('dark');
        this.isDark = false;
      }
    } catch {}
  }

  toggleTheme(): void {
    const html = document.documentElement;
    html.classList.toggle('dark');
    this.isDark = html.classList.contains('dark');
  }

  // =========================
  // Notification Handling
  // =========================

  handleNotificationClick(): void {
    console.log('Bell clicked — consumer handling logic');

    this.notificationCount = Math.floor(Math.random() * 1000);

    // this.updateNotificationCount(Math.floor(Math.random() * 1000));

    // Consumer decides what to do:
    // - Open notification drawer
    // - Navigate to /notifications
    // - Trigger API refresh
    // - Open modal
  }

  // This will be called when API returns count
  updateNotificationCount(count: number): void {
    this.notificationCount = count;
  }

  // =========================
  // Footer Config
  // =========================

  footerConfig: FooterConfig = {
    severity: 'info',
    dateTime: '12/12/2025 09:18:36 AM',
    message: 'Center line speed is zero. Line stopped.',
  };

  // =========================
  // Profile & Navigation
  // =========================

  handleProfileAction(action: string): void {
    if (action === 'change-password') {
      console.log('Open change password modal');
    }

    if (action === 'logout') {
      console.log('Perform logout');
    }
  }

  handleNavigation(id: string): void {
    if (id === 'reports') {
      this.router.navigateByUrl('/reports');
    }

    if (id === 'admin-panel') {
      this.router.navigateByUrl('/admin-panel');
    }
  }
}
