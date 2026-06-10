import { Routes } from '@angular/router';
import { ReportsComponent } from './pages/reports/reports.component';

export const routes: Routes = [
  {
    path: 'dashboard',
    children: [
      {
        path: 'reports',
        component: ReportsComponent,
      },
    ],
  },
];
