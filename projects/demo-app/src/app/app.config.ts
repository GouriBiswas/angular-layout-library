// projects/demo-app/src/app/app.config.ts

// import { ApplicationConfig } from '@angular/core';

// export const appConfig: ApplicationConfig = {
//   providers: [],
// };

import { provideRouter } from '@angular/router';
import { ReportsComponent } from './reports/reports.component';
import { AdminComponent } from './admin/admin.component';

export const appConfig = {
  providers: [
    provideRouter([
      { path: 'reports', component: ReportsComponent },
      {path: 'admin-panel', component: AdminComponent}
    ]),
  ],
};
