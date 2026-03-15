import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-employee-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './employee-dashboard.component.html',
  styleUrls: ['./employee-dashboard.component.css']
})
export class EmployeeDashboardComponent implements OnInit {
  activeTab = 'profile';

  profile: any = {};
  mySkills: any[] = [];
  allSkills: any[] = [];
  allocations: any[] = [];
  
  // Profile Form
  email = ''; department = ''; designation = ''; experience = 0; location = ''; phone = '';
  
  // Test Form Modal
  currentSkillTestId: number | null = null;
  testScore: number = 0;

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadData();
  }

  setTab(tab: string) {
    this.activeTab = tab;
  }

  loadData() {
    this.http.get<any>('http://localhost:8080/api/employee/profile').subscribe(res => {
      this.profile = res;
      this.email = res.email; this.department = res.department; this.designation = res.designation;
      this.experience = res.experience; this.location = res.location; this.phone = res.phone;
    });

    this.http.get<any[]>('http://localhost:8080/api/employee/skills').subscribe(res => this.mySkills = res);
    this.http.get<any[]>('http://localhost:8080/api/employee/allocations').subscribe(res => this.allocations = res);
    this.http.get<any[]>('http://localhost:8080/api/admin/skills').subscribe(res => this.allSkills = res);
  }

  updateProfile() {
    this.http.put('http://localhost:8080/api/employee/profile', {
      email: this.email, department: this.department, designation: this.designation,
      experience: this.experience, location: this.location, phone: this.phone
    }, { responseType: 'text' }).subscribe({
      next: () => { alert('Profile updated!'); this.loadData(); },
      error: () => alert('Failed to update profile')
    });
  }

  addSkill(skillId: number) {
    this.http.post('http://localhost:8080/api/employee/skills/' + skillId, {}, { responseType: 'text' }).subscribe({
      next: () => { alert('Skill added!'); this.loadData(); },
      error: (err) => alert('Error adding skill: ' + err.error)
    });
  }

  uploadCertificate(event: any, esId: number) {
    const file = event.target.files[0];
    if(!file) return;

    const fd = new FormData();
    fd.append('file', file);
    this.http.post('http://localhost:8080/api/employee/certificate/' + esId, fd, { responseType: 'text' }).subscribe({
      next: () => { alert('Uploaded successfully'); this.loadData(); },
      error: () => alert('Upload failed')
    });
  }

  uploadResume(event: any) {
    const file = event.target.files[0];
    if(!file) return;

    const fd = new FormData();
    fd.append('file', file);
    this.http.post('http://localhost:8080/api/employee/resume', fd, { responseType: 'text' }).subscribe({
      next: () => { alert('Resume uploaded successfully'); this.loadData(); },
      error: () => alert('Upload failed')
    });
  }

  openTestModal(esId: number) {
    this.currentSkillTestId = esId;
    this.testScore = 0;
  }

  submitTest() {
    if(this.currentSkillTestId) {
      this.http.post('http://localhost:8080/api/employee/test/' + this.currentSkillTestId + '?score=' + this.testScore, {}, { responseType: 'text' }).subscribe({
        next: (res) => { alert(res); this.currentSkillTestId = null; this.loadData(); },
        error: () => alert('Test submission failed')
      });
    }
  }
}
