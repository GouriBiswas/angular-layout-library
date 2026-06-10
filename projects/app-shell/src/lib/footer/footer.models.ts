export type SeverityType = 'critical' | 'minor' | 'info';

export interface FooterConfig {
  severity: SeverityType;
  dateTime: string;
  message: string;
}
