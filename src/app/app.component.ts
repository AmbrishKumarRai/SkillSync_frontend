import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterOutlet, RouterLink, Router } from '@angular/router';
import { AuthService } from './services/auth.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, RouterOutlet, RouterLink],
  templateUrl: './app.component.html',
  styleUrls: ['./app.component.css']
})
export class AppComponent {
  title = 'SkillSync Frontend';

  constructor(public authService: AuthService, private router: Router) {}

  logout() {
    this.authService.logout();
  }

  getDashboardLink(): string {
    const role = this.authService.getRole();
    if (role === 'ROLE_ADMIN') return 'admin';
    if (role === 'ROLE_HR') return 'hr';
    if (role === 'ROLE_PROJECT_MANAGER') return 'pm';
    return 'employee';
  }
}
