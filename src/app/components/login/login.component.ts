import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  standalone: true,
  imports: [CommonModule, FormsModule, HttpClientModule],
  templateUrl: './login.component.html',
  styleUrls: ['./login.component.css']
})
export class LoginComponent {
  employeeId = '';
  password = '';
  errorMessage = '';

  constructor(private http: HttpClient, private router: Router) {}

  onSubmit() {
    this.http.post<any>('http://localhost:8080/api/auth/login', {
      employeeId: this.employeeId,
      password: this.password
    }).subscribe({
      next: (res) => {
        localStorage.setItem('token', res.token);
        localStorage.setItem('role', res.role);
        localStorage.setItem('id', res.id);
        localStorage.setItem('employeeId', res.employeeId);
        
        if (res.role === 'ROLE_ADMIN') this.router.navigate(['/admin']);
        else if (res.role === 'ROLE_HR') this.router.navigate(['/hr']);
        else if (res.role === 'ROLE_EMPLOYEE') this.router.navigate(['/employee']);
      },
      error: (err) => {
        this.errorMessage = 'Invalid Employee ID or Password';
      }
    });
  }
}
