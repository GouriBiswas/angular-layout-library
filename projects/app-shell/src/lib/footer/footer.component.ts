import { Component, Input } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FooterConfig, SeverityType } from './footer.models';
import { DEFAULT_FOOTER_CONFIG } from './footer.config';

@Component({
  selector: 'lib-footer',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './footer.component.html',
  styleUrls: ['./footer.component.css'],
})
export class FooterComponent {
  @Input() config: FooterConfig = DEFAULT_FOOTER_CONFIG;
  @Input() isExpanded: boolean = false;

  private ICON_BASE = 'assets/app-shell/static/icons';

  get severityIcon(): string {
    switch (this.config.severity) {
      case 'critical':
        return `${this.ICON_BASE}/critical.svg`;
      case 'minor':
        return `${this.ICON_BASE}/minor.svg`;
      case 'info':
      default:
        return `${this.ICON_BASE}/info.svg`;
    }
  }
}
