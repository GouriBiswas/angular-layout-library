import { Component, EventEmitter, Input, OnInit, Output, effect, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HeaderConfig, ProfileDropdownItem } from './header.models';
import { DEFAULT_HEADER_CONFIG } from './header.config';
import { DEFAULT_PROFILE_DROPDOWN } from './header.config';
import * as htmlToImage from 'html-to-image';

@Component({
  selector: 'lib-header',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './header.component.html',
  styleUrls: ['./header.component.css'],
})
export class HeaderComponent implements OnInit {
  @Input() config: HeaderConfig = DEFAULT_HEADER_CONFIG;
  @Input() isExpanded: boolean = false;
  @Input() profileDropdownItems: ProfileDropdownItem[] = [];
  private _notificationCount = signal<number>(0);
  @Input()
  set notificationCount(value: number | null | undefined) {
    this._notificationCount.set(value ?? 0);
  }

  @Output() notificationClick = new EventEmitter<void>();
  @Output() profileAction = new EventEmitter<string>();

  isDarkMode = true;
  isProfileOpen = false;

  currentTime: string = '';
  currentDate: string = '';
  shiftCode: string = '';
  displayNotificationCount: string = '';

  // =========================
  // LIFECYCLE
  // =========================
  get resolvedProfileDropdown(): ProfileDropdownItem[] {
    return [...DEFAULT_PROFILE_DROPDOWN, ...this.profileDropdownItems];
  }

  get notificationCount(): number {
    return this._notificationCount();
  }

  get formattedNotificationCount(): string {
    const count = this._notificationCount();
    return count > 999 ? '999+' : count.toString();
  }
  private applyTheme(theme: 'dark' | 'light'): void {
    const html = document.documentElement;

    if (theme === 'dark') {
      html.classList.add('dark');
    } else {
      html.classList.remove('dark');
    }

    localStorage.setItem('theme', theme);
    this.isDarkMode = theme === 'dark';
  }

  ngOnInit(): void {
    const savedTheme = localStorage.getItem('theme') as 'dark' | 'light' | null;
    this.applyTheme(savedTheme ?? 'dark');

    if (this.config.shiftEnabled) {
      this.updateTimeAndShift();
      setInterval(() => {
        this.updateTimeAndShift();
      }, 60000);
    }
  }

  toggleTheme(): void {
    this.applyTheme(this.isDarkMode ? 'light' : 'dark');
  }

  // =========================
  // PRINT (SCREENSHOT)
  // =========================

  captureAndPrint(): void {
    const node = document.body;

    htmlToImage
      .toPng(node, {
        cacheBust: true,
        pixelRatio: 2,
      })
      .then((dataUrl) => {
        const printWindow = window.open('', '_blank');

        if (!printWindow) return;

        printWindow.document.write(`
      <html>
        <head>
          <title>Print</title>
          <style>
            body {
              margin: 0;
              display: flex;
              justify-content: center;
              align-items: center;
            }
            img {
              width: 100%;
              height: auto;
            }
          </style>
        </head>
        <body>
          <img src="${dataUrl}" />
          <script>
            window.onload = function() {
              window.print();
              window.onafterprint = function() {
                window.close();
              }
            }
          </script>
        </body>
      </html>
    `);

        printWindow.document.close();
      })
      .catch((error) => {
        console.error('Print failed:', error);
      });
  }

  onProfileAction(id: string) {
    this.profileAction.emit(id);
    this.isProfileOpen = false;
  }

  onChangePassword() {
    console.log('Change Password clicked');
  }

  onLogout() {
    console.log('Logout clicked');
  }

  onBellClick(): void {
    this.notificationClick.emit();
  }

  // =========================
  // SHIFT LOGIC
  // =========================

  private updateTimeAndShift(): void {
    const now = new Date();
    const hours = now.getHours();

    this.currentTime = now.toLocaleTimeString([], {
      hour: '2-digit',
      minute: '2-digit',
    });

    this.currentDate = now.toLocaleDateString([], {
      day: '2-digit',
      month: 'short',
      year: 'numeric',
    });

    if (hours >= 6 && hours < 14) this.shiftCode = 'A';
    else if (hours >= 14 && hours < 22) this.shiftCode = 'B';
    else this.shiftCode = 'C';
  }
}
