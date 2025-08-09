import { Routes } from '@angular/router';
import { UserOrdersComponent } from './features/user-orders/user-orders.component';

export const routes: Routes = [
  {
    path: '',
    redirectTo: 'orders',
    pathMatch: 'full'
  },
  {
    path: 'orders',
    component: UserOrdersComponent
  }
];
