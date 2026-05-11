import { Routes } from '@angular/router';
import { HomeComponent } from './pages/home/home.component';
import { LivresComponent } from './pages/livres/livres.component';
import { LivreDetailComponent } from './pages/livre-detail/livre-detail.component';
import { AdminLoginComponent } from './pages/admin-login/admin-login.component';
import { AdminDashboardComponent } from './pages/admin-dashboard/admin-dashboard.component';
import { AdminLivresComponent } from './pages/admin-livres/admin-livres.component';
import { AdminCategoriesComponent } from './pages/admin-categories/admin-categories.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'livres', component: LivresComponent },
  { path: 'livres/:id', component: LivreDetailComponent },
  { path: 'admin', component: AdminLoginComponent },
  { path: 'admin/dashboard', component: AdminDashboardComponent },
  { path: 'admin/livres', component: AdminLivresComponent },
  { path: 'admin/categories', component: AdminCategoriesComponent },
  { path: '**', redirectTo: '' }
];