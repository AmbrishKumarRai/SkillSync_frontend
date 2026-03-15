import { Routes } from '@angular/router';
import { HomeComponent } from './components/home/home.component';
import { LoginComponent } from './components/login/login.component';
import { AdminDashboardComponent } from './components/admin-dashboard/admin-dashboard.component';
import { HrDashboardComponent } from './components/hr-dashboard/hr-dashboard.component';
import { EmployeeDashboardComponent } from './components/employee-dashboard/employee-dashboard.component';
import { PmDashboardComponent } from './components/pm-dashboard/pm-dashboard.component';
import { authGuard } from './services/auth.service';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'login', component: LoginComponent },
  { 
    path: 'admin', 
    component: AdminDashboardComponent, 
    canActivate: [authGuard], 
    data: { role: 'ROLE_ADMIN' } 
  },
  { 
    path: 'hr', 
    component: HrDashboardComponent, 
    canActivate: [authGuard], 
    data: { role: 'ROLE_HR' } 
  },
  { 
    path: 'employee', 
    component: EmployeeDashboardComponent, 
    canActivate: [authGuard], 
    data: { role: 'ROLE_EMPLOYEE' } 
  },
  { 
    path: 'pm', 
    component: PmDashboardComponent, 
    canActivate: [authGuard], 
    data: { role: 'ROLE_PROJECT_MANAGER' } 
  },
  { path: '**', redirectTo: '' }
];
