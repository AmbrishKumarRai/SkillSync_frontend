import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-admin-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './admin-dashboard.component.html',
  styleUrls: ['./admin-dashboard.component.css']
})
export class AdminDashboardComponent implements OnInit {
  activeTab = 'employees';

  // Employee Form
  empName = '';
  empId = '';
  empPassword = '';
  empRole = 'EMPLOYEE';

  // Skill Form
  skillName = '';
  skillTestRequired = false;

  // Project Form
  projName = '';
  projDesc = '';
  projSkills = '';
  projExp = null;
  projDuration = '';

  users: any[] = [];
  skills: any[] = [];
  projects: any[] = [];

  // Allocation Matches
  currentProject: any = null;
  matchingProfiles: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadData();
  }

  setTab(tab: string) {
    this.activeTab = tab;
    this.currentProject = null;
  }

  loadData() {
    this.http.get<any[]>('http://localhost:8080/api/admin/users').subscribe(res => this.users = res);
    this.http.get<any[]>('http://localhost:8080/api/admin/skills').subscribe(res => this.skills = res);
    this.http.get<any[]>('http://localhost:8080/api/admin/projects').subscribe(res => this.projects = res);
  }

  createEmployee() {
    this.http.post('http://localhost:8080/api/admin/users', {
      name: this.empName,
      employeeId: this.empId,
      password: this.empPassword,
      role: this.empRole
    }, { responseType: 'text' }).subscribe({
      next: (res) => {
        alert('User created successfully');
        this.loadData();
        this.empName = ''; this.empId = ''; this.empPassword = '';
      },
      error: (err) => alert(err.error || 'Failed to create user')
    });
  }

  createSkill() {
    this.http.post('http://localhost:8080/api/admin/skills', {
      name: this.skillName,
      testRequired: this.skillTestRequired
    }, { responseType: 'text' }).subscribe({
      next: (res) => {
        alert('Skill added successfully');
        this.loadData();
        this.skillName = ''; this.skillTestRequired = false;
      },
      error: (err) => alert(err.error || 'Failed to add skill')
    });
  }

  createProject() {
    this.http.post('http://localhost:8080/api/admin/projects', {
      name: this.projName,
      description: this.projDesc,
      requiredSkills: this.projSkills,
      requiredExperience: this.projExp,
      duration: this.projDuration
    }, { responseType: 'text' }).subscribe({
      next: (res) => {
        alert('Project created successfully');
        this.loadData();
        this.projName = ''; this.projDesc = ''; this.projSkills = ''; this.projExp = null; this.projDuration = '';
      },
      error: (err) => alert(err.error || 'Failed to create project')
    });
  }

  viewMatches(project: any) {
    this.currentProject = project;
    this.http.get<any[]>('http://localhost:8080/api/projects/' + project.id + '/matches').subscribe(res => {
      this.matchingProfiles = res;
    });
  }

  allocateUser(profileId: number) {
    this.http.post('http://localhost:8080/api/projects/' + this.currentProject.id + '/allocate/' + profileId, {}, { responseType: 'text' })
      .subscribe({
        next: (res) => {
          alert('Allocated successfully.');
          this.currentProject = null;
        },
        error: () => alert('Failed to allocate.')
      });
  }
}
