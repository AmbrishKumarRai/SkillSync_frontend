import { Injectable } from '@angular/core';
import { inject } from '@angular/core';
import { Router, ActivatedRouteSnapshot, RouterStateSnapshot, CanActivateFn } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class AuthService {
  constructor(private router: Router) {}

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getRole(): string | null {
    return localStorage.getItem('role');
  }

  isLoggedIn(): boolean {
    return !!this.getToken();
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('role');
    localStorage.removeItem('employeeId');
    localStorage.removeItem('id');
    this.router.navigate(['/login']);
  }
}

export const authGuard: CanActivateFn = (route: ActivatedRouteSnapshot, state: RouterStateSnapshot) => {
  const authService = inject(AuthService);
  const router = inject(Router);

  if (!authService.isLoggedIn()) {
    router.navigate(['/login']);
    return false;
  }

  const role = authService.getRole();
  const expectedRole = route.data['role'];

  if (expectedRole && role !== expectedRole) {
    // Redirect based on role if trying to access unauthorized route
    if (role === 'ROLE_ADMIN') router.navigate(['/admin']);
    else if (role === 'ROLE_HR') router.navigate(['/hr']);
    else if (role === 'ROLE_EMPLOYEE') router.navigate(['/employee']);
    return false;
  }

  return true;
};
