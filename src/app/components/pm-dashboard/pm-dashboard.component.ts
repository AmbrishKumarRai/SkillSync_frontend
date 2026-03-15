import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-pm-dashboard',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './pm-dashboard.component.html',
  styleUrls: ['./pm-dashboard.component.css']
})
export class PmDashboardComponent implements OnInit {
  activeTab = 'projects';

  // Project Form
  projName = '';
  projDesc = '';
  projSkills = '';
  projExp = null;
  projDuration = '';

  projects: any[] = [];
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
    this.http.get<any[]>('http://localhost:8080/api/pm/projects').subscribe({
      next: (res) => this.projects = res,
      error: () => console.error('Failed to load projects')
    });
  }

  createProject() {
    this.http.post('http://localhost:8080/api/pm/projects', {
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
