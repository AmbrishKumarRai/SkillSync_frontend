import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient } from '@angular/common/http';

@Component({
  selector: 'app-hr-dashboard',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './hr-dashboard.component.html',
  styleUrls: ['./hr-dashboard.component.css']
})
export class HrDashboardComponent implements OnInit {
  activeTab = 'profiles';

  pendingProfiles: any[] = [];
  pendingSkills: any[] = [];

  constructor(private http: HttpClient) {}

  ngOnInit() {
    this.loadData();
  }

  setTab(tab: string) {
    this.activeTab = tab;
  }

  loadData() {
    this.http.get<any[]>('http://localhost:8080/api/hr/profiles/pending').subscribe(res => this.pendingProfiles = res);
    this.http.get<any[]>('http://localhost:8080/api/hr/skills/pending').subscribe(res => this.pendingSkills = res);
  }

  verifyProfile(id: number, approve: boolean) {
    this.http.post('http://localhost:8080/api/hr/profiles/' + id + '/verify?approve=' + approve, {}, { responseType: 'text' })
      .subscribe({
        next: () => { alert('Profile verification updated.'); this.loadData(); },
        error: () => alert('Error verifying profile.')
      });
  }

  verifySkill(esId: number, approve: boolean) {
    this.http.post('http://localhost:8080/api/hr/skills/' + esId + '/verify?approve=' + approve, {}, { responseType: 'text' })
      .subscribe({
        next: () => { alert('Skill verification updated.'); this.loadData(); },
        error: () => alert('Error verifying skill.')
      });
  }
}
