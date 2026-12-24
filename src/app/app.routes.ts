import { Routes } from '@angular/router';
import { ShellComponent } from './layout/shell.component';

export const routes: Routes = [
  {
    path: '',
    component: ShellComponent,
    children: [
      { path: '', pathMatch: 'full', redirectTo: 'dashboard' },
      {
        path: 'dashboard',
        loadComponent: () => import('./features/dashboard/dashboard.component').then((m) => m.DashboardComponent),
        data: { title: 'Dashboard', subtitle: 'Welcome back, here is what is happening today.' },
      },
      {
        path: 'orders',
        loadComponent: () => import('./features/orders/orders.component').then((m) => m.OrdersComponent),
        data: { title: 'Orders', subtitle: 'Track and manage every customer order.' },
      },
      {
        path: 'products',
        loadComponent: () => import('./features/products/products.component').then((m) => m.ProductsComponent),
        data: { title: 'Products', subtitle: 'Manage your catalog and inventory.' },
      },
      {
        path: 'customers',
        loadComponent: () => import('./features/customers/customers.component').then((m) => m.CustomersComponent),
        data: { title: 'Customers', subtitle: 'See who is shopping at your store.' },
      },
      {
        path: 'settings',
        loadComponent: () => import('./features/settings/settings.component').then((m) => m.SettingsComponent),
        data: { title: 'Settings', subtitle: 'Manage your account and preferences.' },
      },
    ],
  },
  { path: '**', redirectTo: 'dashboard' },
];
